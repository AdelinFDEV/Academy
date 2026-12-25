"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ListTree, X } from "lucide-react";
import { bloquearScroll } from "@/lib/bloquearScroll";
import { sonar } from "@/lib/sonidos";

/**
 * El índice del curso: el botón «Temario» de la barra y el panel que abre por
 * la derecha, a cualquier ancho. Se abre también con la tecla «T» y se cierra
 * con ella, con Escape, pulsando fuera o al ir a otra página (sin sonido: no lo
 * ha cerrado la persona). Es un <dialog>: el foco se queda dentro y, al cerrar,
 * vuelve al botón. El contenido llega ya pintado del servidor.
 */
export default function TemarioAula({ children }: { children: React.ReactNode }) {
  const panel = useRef<HTMLDialogElement>(null);
  const [abierto, setAbierto] = useState(false);
  const ruta = usePathname();

  const abrir = useCallback(() => {
    sonar("abrir");
    panel.current?.showModal();
    setAbierto(true);
    panel.current?.querySelector(".is-activa")?.scrollIntoView({ block: "center" });
  }, []);
  const cerrar = useCallback(() => {
    sonar("cerrar");
    panel.current?.close();
  }, []);

  useEffect(() => {
    panel.current?.close();
  }, [ruta]);

  useEffect(() => {
    if (abierto) return bloquearScroll();
  }, [abierto]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable)) return;
      if (e.metaKey || e.ctrlKey || e.altKey || e.repeat || e.key.toLowerCase() !== "t") return;
      if (panel.current?.open) return cerrar();
      // Con otra ventana abierta encima, la «T» no hace nada.
      if (!document.querySelector('[aria-modal="true"]')) abrir();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [abrir, cerrar]);

  return (
    <>
      <button type="button" className="au-barra-boton au-barra-temario" onClick={abrir} aria-haspopup="dialog" aria-expanded={abierto} title="Abrir el temario (tecla T)">
        <ListTree size={18} strokeWidth={2.4} aria-hidden="true" /> Temario
      </button>
      <dialog
        ref={panel}
        className="au-panel"
        aria-label="Temario del curso"
        aria-modal={abierto || undefined}
        onClose={() => setAbierto(false)}
        onCancel={() => sonar("cerrar")}
        onClick={(e) => {
          if (e.target === e.currentTarget) cerrar();
        }}
      >
        <div className="au-panel-in">
          <button type="button" className="dn-icono au-panel-x" onClick={cerrar} aria-label="Cerrar el temario">
            <X size={20} strokeWidth={2.6} aria-hidden="true" />
          </button>
          {children}
        </div>
      </dialog>
    </>
  );
}
