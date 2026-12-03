"use client";

import { useCallback, useRef, useState } from "react";
import FichaTermino, { type TerminoCorto } from "@/components/FichaTermino";
import { sonar } from "@/lib/sonidos";

/**
 * Los términos del diccionario, sin salir de la lección (08-11-2026, pedido por
 * el admin).
 *
 * Envuelve el cuerpo de una lección. Al pulsar un enlace a `/glosario/<slug>`,
 * en vez de navegar abre un popup en el centro de la pantalla con la
 * definición corta del término y dos salidas: «Cerrar» y «Ver explicación
 * detallada», que abre la ficha completa del diccionario en otra pestaña para
 * que el alumno no pierda su sitio en la lección.
 *
 * Las definiciones las manda el servidor, y solo las de los términos que esa
 * lección enlaza (ver la página de la lección). Un enlace a un término que no
 * esté en `terminos` se comporta como un enlace normal.
 *
 * La ficha es `FichaTermino`, la misma de toda la web: aquí solo se decide
 * cuándo se abre. Suena al abrirse (`abrir`) y al cerrarse (`cerrar`).
 */

export type { TerminoCorto };

export default function GlosarioPopup({
  terminos,
  children,
}: {
  terminos: Record<string, TerminoCorto>;
  children: React.ReactNode;
}) {
  const [abierto, setAbierto] = useState<{ slug: string; t: TerminoCorto } | null>(null);
  const origenRef = useRef<HTMLElement | null>(null);

  const cerrar = useCallback(() => {
    sonar("cerrar");
    setAbierto(null);
    // Devuelve el foco al enlace que lo abrió: quien navega con teclado sigue donde estaba.
    origenRef.current?.focus();
  }, []);

  const alPulsar = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    const enlace = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="/glosario/"]');
    if (!enlace) return;
    const slug = enlace.getAttribute("href")!.slice("/glosario/".length).split(/[?#]/)[0];
    const t = terminos[slug];
    if (!t) return;
    e.preventDefault();
    origenRef.current = enlace;
    sonar("abrir");
    setAbierto({ slug, t });
  };

  return (
    <div className="aula-glosario" onClick={alPulsar}>
      {children}

      {abierto && (
        <FichaTermino
          slug={abierto.slug}
          termino={abierto.t}
          onCerrar={cerrar}
          onAbrirFicha={() => setAbierto(null)}
          nota="Se abre en otra pestaña: tu lección sigue aquí."
        />
      )}
    </div>
  );
}
