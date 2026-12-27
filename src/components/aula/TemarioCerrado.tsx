"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Lock } from "lucide-react";
import { sonar } from "@/lib/sonidos";

/**
 * El botón «Temario» mientras hay un examen empezado y sin entregar: cerrado
 * con candado (27-12-2026, pedido por el admin: «que durante el examen no
 * pueda volver al temario»). No abre nada: al pulsarlo —o al pulsar la tecla
 * T, que es la que lo abre el resto del tiempo— el candado se sacude y debajo
 * sale, unos segundos, por qué está cerrado.
 *
 * Quien cierra de verdad es el servidor (`examenEnCurso`): las páginas de las
 * lecciones no se abren aunque se escriba su dirección. Este botón solo lo dice.
 */
export default function TemarioCerrado() {
  // Cada pulsación cambia la clave del botón: así la sacudida vuelve a empezar.
  const [veces, setVeces] = useState(0);
  const [aviso, setAviso] = useState(false);
  const reloj = useRef<ReturnType<typeof setTimeout> | null>(null);

  const negar = useCallback(() => {
    sonar("error");
    setVeces((v) => v + 1);
    setAviso(true);
    if (reloj.current) clearTimeout(reloj.current);
    reloj.current = setTimeout(() => setAviso(false), 4200);
  }, []);

  useEffect(() => () => {
    if (reloj.current) clearTimeout(reloj.current);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable)) return;
      if (e.metaKey || e.ctrlKey || e.altKey || e.repeat || e.key.toLowerCase() !== "t") return;
      if (!document.querySelector('[aria-modal="true"]')) negar();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [negar]);

  return (
    <span className="au-cerrado">
      <button
        key={veces}
        type="button"
        className={`au-barra-boton au-barra-temario is-cerrado${veces ? " is-negado" : ""}`}
        onClick={negar}
        aria-describedby="au-cerrado-aviso"
        title="El temario está cerrado mientras haces el examen"
      >
        <Lock size={17} strokeWidth={2.6} aria-hidden="true" /> Temario
      </button>
      <span id="au-cerrado-aviso" role="status" className={`au-cerrado-aviso${aviso ? " is-visible" : ""}`}>
        {aviso ? "El temario se abre cuando entregues el examen." : ""}
      </span>
    </span>
  );
}
