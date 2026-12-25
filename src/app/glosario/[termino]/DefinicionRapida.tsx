"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import Tecla from "@/components/cuaderno/Tecla";
import { bloquearScroll } from "@/lib/bloquearScroll";
import { sonar } from "@/lib/sonidos";

/**
 * La definición corta de un término enlazado desde el texto, sin salir de la
 * ficha que se está leyendo: se pulsa «cold wallet» en mitad de un párrafo, se
 * lee qué es y se sigue leyendo.
 *
 * ── Por qué hay una propia, si la web ya tiene `FichaTermino` ──────────────
 *
 * La de toda la web (`GlosarioPopupGlobal`) es del estilo «Cuaderno de
 * estudio»: cartulina amarilla girada, etiqueta a mano y rotulador. Encima de
 * una página pública desentona, y aquí no se rediseña una pieza que también
 * usan el aula y las guías (ESTILO-PUBLICO.md). Esta hace lo mismo con el
 * aspecto de las páginas públicas, solo para los enlaces de `.tf-cuerpo`.
 *
 * Escucha en `window`, en fase de captura: le llega el clic antes que a la
 * global (que escucha en `document`) y lo cancela, así que la otra no se abre.
 * Lo que no está en `terminos` —o lleva `data-sin-popup`— navega como siempre.
 *
 * Es un `<dialog>` nativo: el foco queda dentro, Escape lo cierra y, al
 * cerrarse, el foco vuelve al enlace. La página no se desplaza detrás
 * (`bloquearScroll`, como el resto de ventanas de la web). Suenan `abrir` y
 * `cerrar`. Los estilos, en la hoja de la ficha (`.tf-pop`).
 */

export interface TerminoEnlazado {
  term: string;
  definition: string;
  /** El nombre del tema («Básicos») y su clase de color (`basicos`). */
  tema: string;
  clase: string;
}

export default function DefinicionRapida({ terminos }: { terminos: Record<string, TerminoEnlazado> }) {
  const dialogo = useRef<HTMLDialogElement>(null);
  const soltar = useRef<(() => void) | null>(null);
  // Lo último que se abrió. No se vacía al cerrar: la ventana se va con su texto.
  const [visto, setVisto] = useState<{ slug: string; t: TerminoEnlazado } | null>(null);

  useEffect(() => {
    const alPulsar = (e: MouseEvent) => {
      // Con Ctrl, Cmd o Mayús, o con el botón central, se abre en otra pestaña como siempre.
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      if (!(e.target instanceof Element)) return;
      const enlace = e.target.closest<HTMLAnchorElement>('.tf-cuerpo a[href^="/glosario/"]');
      if (!enlace || enlace.hasAttribute("data-sin-popup")) return;
      const slug = (enlace.getAttribute("href") ?? "").slice("/glosario/".length).split(/[?#]/)[0];
      const t = terminos[slug];
      if (!t) return;
      e.preventDefault();
      sonar("abrir");
      setVisto({ slug, t });
    };
    window.addEventListener("click", alPulsar, true);
    return () => window.removeEventListener("click", alPulsar, true);
  }, [terminos]);

  // Se abre DESPUÉS de pintar su texto: así el foco entra en una ventana ya llena.
  useEffect(() => {
    const d = dialogo.current;
    if (!visto || !d || d.open) return;
    d.showModal();
    soltar.current = bloquearScroll();
  }, [visto]);

  // Si se sale de la página con la ventana abierta, la página vuelve a moverse.
  useEffect(() => () => soltar.current?.(), []);

  const cerrar = useCallback(() => {
    sonar("cerrar");
    dialogo.current?.close();
  }, []);

  return (
    <dialog
      ref={dialogo}
      className="tf-pop"
      aria-labelledby="tf-pop-titulo"
      // Escape: el navegador la cierra solo; aquí, el sonido.
      onCancel={() => sonar("cerrar")}
      // Se cierre como se cierre (botón, Escape, fuera), se suelta la página.
      onClose={() => { soltar.current?.(); soltar.current = null; }}
      // Pulsar fuera: el clic cae en el propio <dialog> (su velo), no en la tarjeta.
      onClick={(e) => { if (e.target === e.currentTarget) cerrar(); }}
    >
      {visto && (
        <div className="tf-pop-in">
          <div className="tf-pop-cab">
            <span className={`tf-tema tf-tema--${visto.t.clase}`}>{visto.t.tema}</span>
            <button type="button" className="tf-pop-x" onClick={cerrar} aria-label="Cerrar">
              <X size={20} strokeWidth={2.6} aria-hidden="true" />
            </button>
          </div>
          <h2 id="tf-pop-titulo" className="tf-pop-nombre">{visto.t.term}</h2>
          <p className="tf-pop-def">{visto.t.definition}</p>
          <div className="tf-pop-botones">
            {/* En otra pestaña, como en el resto de la web: la ficha que se
                estaba leyendo sigue donde estaba. */}
            <Tecla
              href={`/glosario/${visto.slug}`}
              target="_blank"
              rel="noopener"
              color="amarillo"
              prefetch={false}
              data-sin-popup
              onClick={() => dialogo.current?.close()}
            >
              Leer la ficha completa
            </Tecla>
            <Tecla color="blanca" className="pb-tecla-linea" onClick={cerrar}>Seguir leyendo</Tecla>
          </div>
          <p className="tf-pop-nota">Se abre en otra pestaña: esta página sigue aquí.</p>
        </div>
      )}
    </dialog>
  );
}
