"use client";

import { useRef, useState, type ReactNode } from "react";

/** Cursos por página en el móvil: una larga, dos cortas y otra larga. */
const POR_PAGINA = 4;

/**
 * La lista de cursos de la portada. En PC y tableta es el mosaico entero; en
 * el móvil, páginas de cuatro que se pasan con el dedo; debajo, un punto
 * por página, que también se puede tocar (24-12-2026, pedido por el admin). El CSS, en cursos-inicio.css.
 */
export default function PaginasCursos({ total, children }: { total: number; children: ReactNode }) {
  const lista = useRef<HTMLUListElement>(null);
  const [pagina, setPagina] = useState(0);
  const paginas = Math.ceil(total / POR_PAGINA);

  /** Dónde empieza cada página, medido en su primera tarjeta. */
  const inicio = (p: number) => {
    const tarjetas = lista.current?.children;
    const primera = tarjetas?.[0] as HTMLElement | undefined;
    const suya = tarjetas?.[p * POR_PAGINA] as HTMLElement | undefined;
    return primera && suya ? suya.offsetLeft - primera.offsetLeft : 0;
  };

  const alDeslizar = () => {
    const x = lista.current?.scrollLeft ?? 0;
    let cerca = 0;
    for (let p = 1; p < paginas; p++) {
      if (Math.abs(inicio(p) - x) < Math.abs(inicio(cerca) - x)) cerca = p;
    }
    setPagina(cerca);
  };

  const irA = (p: number) => {
    const quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    lista.current?.scrollTo({ left: inicio(p), behavior: quieto ? "instant" : "smooth" });
  };

  return (
    <>
      <ul ref={lista} className="ci-lista" onScroll={alDeslizar}>{children}</ul>
      {paginas > 1 && (
        <div className="ci-paginas">
          {Array.from({ length: paginas }, (_, p) => (
            <button
              key={p}
              type="button"
              className="ci-punto"
              aria-label={`Cursos, página ${p + 1} de ${paginas}`}
              aria-current={p === pagina ? "true" : undefined}
              onClick={() => irA(p)}
            />
          ))}
        </div>
      )}
    </>
  );
}
