"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import Tecla from "@/components/cuaderno/Tecla";
import { bloquearScroll } from "@/lib/bloquearScroll";
import "./glosario-popup.css";

/**
 * La ficha de un término del diccionario: lo que se ve al pulsar una palabra
 * enlazada a `/glosario/<slug>`, en cualquier parte de la web.
 *
 * Es UNA sola pieza para toda la web: la abren `GlosarioPopupGlobal` y, en las
 * lecciones, `aula/GlosarioPopup`, que solo deciden CUÁNDO. Desde el 25-12-2026
 * va en el estilo de las páginas públicas (ESTILO-PUBLICO.md): una tarjeta
 * blanca con el término, su definición y dos botones, abrir la ficha completa
 * en otra pestaña o seguir leyendo.
 */

export type TerminoCorto = { term: string; definition: string };

export default function FichaTermino({
  slug,
  termino,
  onCerrar,
  onAbrirFicha,
  nota = "Se abre en otra pestaña: esta página sigue aquí.",
}: {
  slug: string;
  termino: TerminoCorto;
  /** Cerrar la ficha y volver al texto (la equis, «Cerrar», Escape o pulsar fuera). */
  onCerrar: () => void;
  /** Tras pulsar «Ver ficha completa»: la ficha se quita sin sonido de cierre. */
  onAbrirFicha: () => void;
  /** La línea bajo los botones. */
  nota?: string;
}) {
  const tarjetaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    tarjetaRef.current?.querySelector<HTMLButtonElement>(".gpop-x")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return onCerrar();
      if (e.key !== "Tab") return;
      // El foco da la vuelta dentro de la ventana.
      const focos = tarjetaRef.current?.querySelectorAll<HTMLElement>("a[href], button");
      if (!focos?.length) return;
      const [primero, ultimo] = [focos[0], focos[focos.length - 1]];
      if (e.shiftKey && document.activeElement === primero) { e.preventDefault(); ultimo.focus(); }
      else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primero.focus(); }
    };
    window.addEventListener("keydown", onKey);
    // La página no se desplaza detrás de la ficha (bloqueo común, con contador).
    const soltar = bloquearScroll();
    return () => {
      window.removeEventListener("keydown", onKey);
      soltar();
    };
  }, [onCerrar]);

  return (
    <div className="gpop-velo" onClick={onCerrar}>
      <div
        ref={tarjetaRef}
        className="gpop-tarjeta"
        role="dialog"
        aria-modal="true"
        aria-labelledby="gpop-titulo"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="gpop-cab">
          <span className="gpop-rotulo">Diccionario</span>
          <button type="button" className="gpop-x" onClick={onCerrar} aria-label="Cerrar">
            <X size={20} strokeWidth={2.6} aria-hidden="true" />
          </button>
        </div>
        <h2 id="gpop-titulo" className="gpop-termino">{termino.term}</h2>
        <p className="gpop-def">{termino.definition}</p>
        <div className="gpop-acciones">
          <Tecla
            href={`/glosario/${slug}`}
            target="_blank"
            rel="noopener"
            color="amarillo"
            prefetch={false}
            data-sin-popup
            onClick={onAbrirFicha}
          >
            Leer la ficha completa
          </Tecla>
          <Tecla color="blanca" onClick={onCerrar}>Seguir leyendo</Tecla>
        </div>
        <p className="gpop-nota">{nota}</p>
      </div>
    </div>
  );
}
