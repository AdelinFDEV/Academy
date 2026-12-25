"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";
import { ChevronDown, X } from "lucide-react";
import { sonar } from "@/lib/sonidos";

/**
 * Las piezas que comparten los pasos de «Apuntar una operación»:
 *
 *   · `TjVentanita`: la ventana pequeña que se abre sobre el formulario para
 *     elegir el par, la fecha, un importe, la estrategia o escribir la nota.
 *     Escape y pulsar fuera la cierran a ella, no a la operación, y al cerrarse
 *     el foco vuelve al campo que la abrió.
 *   · `TjCampoBoton`: el campo que la abre, con su valor a la vista.
 */
export default function TjVentanita({
  titulo, pista, onCerrar, children, pie,
}: {
  titulo: string;
  pista?: ReactNode;
  onCerrar: () => void;
  children: ReactNode;
  pie?: ReactNode;
}) {
  const id = useId();
  const caja = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // `autoFocus` ya ha movido el foco dentro: el campo que la abrió se conoce
    // por su `aria-expanded`, puesto mientras la ventana sigue abierta.
    const origen = caja.current?.closest(".djf")?.querySelector<HTMLElement>('[aria-haspopup="dialog"][aria-expanded="true"]');
    if (caja.current && !caja.current.contains(document.activeElement)) caja.current.focus({ preventScroll: true });
    return () => origen?.focus({ preventScroll: true });
  }, []);

  return (
    <div className="djf-velo2" onClick={onCerrar}>
      <div
        ref={caja} tabIndex={-1} className="djf-ventanita" role="dialog" aria-modal="true" aria-labelledby={id}
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => { if (e.key === "Escape") { e.stopPropagation(); onCerrar(); } }}
      >
        <header className="dn-ventana-cab">
          <div>
            <h3 className="dn-h3" id={id}>{titulo}</h3>
            {pista && <p className="djf-ayuda">{pista}</p>}
          </div>
          <button type="button" className="dn-icono" onClick={onCerrar} aria-label="Cerrar">
            <X size={20} aria-hidden="true" />
          </button>
        </header>
        {children}
        {pie && <div className="djf-ventanita-pie">{pie}</div>}
      </div>
    </div>
  );
}

/** Un campo que se rellena en su ventanita: el rótulo, el valor y una ayuda. */
export function TjCampoBoton({
  rotulo, valor, vacio, detalle, ayuda, cifra = false, abierto, onAbrir,
}: {
  rotulo: string;
  /** Lo elegido; sin nada, se lee `vacio`. */
  valor?: ReactNode;
  vacio: string;
  /** Un dato corto a la derecha del valor (el % de la cuenta, el ratio…). */
  detalle?: ReactNode;
  ayuda?: ReactNode;
  /** El valor es una cifra: en grande. */
  cifra?: boolean;
  abierto: boolean;
  onAbrir: () => void;
}) {
  const id = useId();
  return (
    <div className="dn-campo">
      <span className="dn-campo-rotulo" id={`${id}r`}>{rotulo}</span>
      <button
        type="button" id={`${id}b`} className={`djf-boton${cifra ? " is-cifra" : ""}${valor ? "" : " is-vacio"}`}
        onClick={() => { sonar("pestana"); onAbrir(); }}
        aria-haspopup="dialog" aria-expanded={abierto} aria-labelledby={`${id}r ${id}b`}
      >
        <span className="djf-boton-valor">{valor || vacio}</span>
        {valor && detalle && <small>{detalle}</small>}
        <ChevronDown size={18} aria-hidden="true" />
      </button>
      {ayuda && <small>{ayuda}</small>}
    </div>
  );
}
