"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight, BookA, X } from "lucide-react";
import Tecla from "@/components/cuaderno/Tecla";
import { bloquearScroll } from "@/lib/bloquearScroll";
import "./glosario-popup.css";

/**
 * La ficha de un término del diccionario: lo que se ve al pulsar una palabra
 * enlazada a `/glosario/<slug>`, en cualquier parte de la web.
 *
 * Es UNA sola pieza (03-12-2026, pedido por el admin: «mejóralo en diseño y
 * aplícalo a todos»). Antes había dos fichas casi iguales, la de toda la web y
 * la de las lecciones, cada una con su CSS. Ahora las dos (`GlosarioPopupGlobal`
 * y `aula/GlosarioPopup`) solo deciden CUÁNDO se abre; cómo se ve vive aquí y
 * en `glosario-popup.css`.
 *
 * Habla el mismo idioma que «En una línea» de las guías, que es la pieza que
 * el admin dio por buena: una ficha en pastel amarillo con borde y canto, la
 * etiqueta «Diccionario» a mano montada sobre el borde, el término repasado a
 * rotulador y dos teclas: la coral abre la ficha completa en otra pestaña
 * y la amarilla cierra.
 * Siempre una al lado de la otra, también en el móvil, y ninguna en blanco
 * (pedido por el admin el 03-12-2026).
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
  /** La línea a mano bajo los botones. */
  nota?: string;
}) {
  const tarjetaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    tarjetaRef.current?.querySelector<HTMLButtonElement>(".gpop-x")?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onCerrar();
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
        <span className="gpop-kicker"><BookA size={18} strokeWidth={2.6} aria-hidden="true" /> Diccionario</span>
        <Tecla icono tamano="peq" color="tinta" className="gpop-x" onClick={onCerrar} aria-label="Cerrar">
          <X size={18} strokeWidth={3} aria-hidden="true" />
        </Tecla>
        <div className="gpop-cuerpo">
          <h2 id="gpop-titulo" className="gpop-termino"><span>{termino.term}</span></h2>
          <p className="gpop-def">{termino.definition}</p>
          <div className="gpop-acciones">
            <Tecla
              href={`/glosario/${slug}`}
              target="_blank"
              rel="noopener"
              color="coral"
              className="gpop-ir"
              prefetch={false}
              data-sin-popup
              onClick={onAbrirFicha}
            >
              Ver ficha completa <ArrowUpRight size={18} strokeWidth={3} aria-hidden="true" />
            </Tecla>
            <Tecla color="amarillo" className="gpop-seguir" onClick={onCerrar}>Cerrar</Tecla>
          </div>
          <p className="gpop-nota">{nota}</p>
        </div>
      </div>
    </div>
  );
}
