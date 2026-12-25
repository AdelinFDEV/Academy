"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import Tecla from "@/components/cuaderno/Tecla";
import { bloquearScroll } from "@/lib/bloquearScroll";

/**
 * La ventana de los formularios del admin (una posición o una compra del DCA).
 *
 * Se monta solo mientras está abierta. Lleva el foco al primer campo (sin
 * campos, al primer botón del pie), lo
 * mantiene dentro, se cierra con Escape y lo devuelve al botón que la abrió.
 * Un toque en el velo no la cierra: se perdería lo escrito. Va en <body>
 * porque `.pb-in` es un contenedor y encerraría su posición fija.
 */
export default function VentanaCartera({ titulo, papel = "dialog", onCerrar, children }: {
  titulo: string;
  papel?: "dialog" | "alertdialog";
  onCerrar: () => void;
  children: ReactNode;
}) {
  const id = useId();
  const caja = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const abridor = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const soltar = bloquearScroll();
    caja.current?.querySelector<HTMLElement>("input, .dn-ventana-pie button")?.focus();
    return () => {
      soltar();
      abridor?.focus();
    };
  }, []);

  function teclado(e: KeyboardEvent<HTMLDivElement>) {
    if (e.key === "Escape") {
      e.stopPropagation();
      onCerrar();
      return;
    }
    if (e.key !== "Tab" || !caja.current) return;
    const dentro = [...caja.current.querySelectorAll<HTMLElement>("button:not(:disabled), input")];
    const primero = dentro[0];
    const ultimo = dentro[dentro.length - 1];
    if (e.shiftKey && document.activeElement === primero) {
      e.preventDefault();
      ultimo.focus();
    } else if (!e.shiftKey && document.activeElement === ultimo) {
      e.preventDefault();
      primero.focus();
    }
  }

  return createPortal(
    <div className="dn-velo" onKeyDown={teclado}>
      <div className="dn-ventana pv-ventana" ref={caja} role={papel} aria-modal="true" aria-labelledby={id}>
        <div className="dn-ventana-cab">
          <h2 id={id} className="dn-h2">{titulo}</h2>
          <button type="button" className="dn-icono" aria-label="Cerrar" onClick={onCerrar}>
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        {children}
      </div>
    </div>,
    document.body,
  );
}

/**
 * La pregunta antes de borrar una posición o una compra. `onBorrar` devuelve el
 * error, o "" si se borró: con error, la ventana sigue abierta y lo explica.
 */
export function VentanaBorrar({ titulo, texto, onBorrar, onCerrar }: {
  titulo: string;
  texto: string;
  onBorrar: () => Promise<string>;
  onCerrar: () => void;
}) {
  const [borrando, setBorrando] = useState(false);
  const [error, setError] = useState("");

  async function borrar() {
    setBorrando(true);
    setError("");
    const fallo = await onBorrar();
    if (!fallo) return onCerrar();
    setError(fallo);
    setBorrando(false);
  }

  return (
    <VentanaCartera titulo={titulo} papel="alertdialog" onCerrar={() => { if (!borrando) onCerrar(); }}>
      <p>{texto}</p>
      {error && (
        <p className="dn-aviso dn-aviso--error pv-aviso" role="alert">
          <span><b>No se pudo borrar.</b> {error}</span>
        </p>
      )}
      <div className="dn-ventana-pie">
        <Tecla color="blanca" className="pb-tecla-linea" onClick={onCerrar} disabled={borrando}>Cancelar</Tecla>
        <Tecla color="coral" className="pv-borrar" onClick={borrar} disabled={borrando}>{borrando ? "Borrando…" : "Sí, borrar"}</Tecla>
      </div>
    </VentanaCartera>
  );
}
