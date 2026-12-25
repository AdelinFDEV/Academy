"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { createPortal, flushSync } from "react-dom";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CornerDownLeft, Search, X } from "lucide-react";
import { bloquearScroll } from "@/lib/bloquearScroll";
import { sonar } from "@/lib/sonidos";
import { CLASE_TEMA, type Tema, type TerminoListado } from "./tipos";
import "./buscador.css";

/**
 * El buscador del diccionario: en el hero, una barra grande; al pulsarla se
 * abre en el centro de la pantalla la ventana con el campo y los resultados
 * al vuelo. Es el mismo gesto que el buscador de guías de la portada
 * (`BuscadorGuias`), que el admin pidió así: una ventana en mitad de la
 * pantalla, con la página quieta detrás.
 *
 * - Busca sin tildes ni mayúsculas («abstraccion» encuentra «Abstracción»), y
 *   ordena: primero los que EMPIEZAN por lo escrito, luego los que lo llevan en
 *   el nombre y al final los que solo lo llevan en la definición.
 * - Sin escribir nada enseña cinco términos para empezar. Son reales: llegan
 *   de la página.
 * - Lo encontrado va marcado en el nombre.
 * - Flechas para moverse, Intro para abrir, Esc o pulsar fuera para cerrar.
 * - Es un <dialog> de verdad: el foco no se escapa. Va al <body> con un portal
 *   para no heredar el `zoom` de `.pb-in` en los monitores grandes.
 * - Solo salen los términos con ficha: el resultado lleva a ella.
 */

/** Quita tildes y mayúsculas SIN cambiar la longitud: así las posiciones sirven para resaltar. */
function plano(s: string): string {
  return Array.from(s, (c) => c.normalize("NFD").charAt(0).toLowerCase()).join("");
}

/** Lo que se ve de la definición: su primera frase. */
function primeraFrase(def: string): string {
  const corte = def.indexOf(". ");
  return corte === -1 ? def : def.slice(0, corte + 1);
}

/** El texto con lo buscado envuelto en <mark>. */
function Resaltado({ texto, q }: { texto: string; q: string }) {
  if (!q) return <>{texto}</>;
  const i = plano(texto).indexOf(q);
  if (i === -1) return <>{texto}</>;
  return (
    <>
      {texto.slice(0, i)}
      <mark>{texto.slice(i, i + q.length)}</mark>
      {texto.slice(i + q.length)}
    </>
  );
}

export default function BuscadorPopup({ terminos, temas, sugeridos }: {
  terminos: TerminoListado[];
  temas: Tema[];
  /** Lo que se enseña antes de escribir nada. */
  sugeridos: TerminoListado[];
}) {
  const router = useRouter();
  const id = useId();
  const [abierto, setAbierto] = useState(false);
  const [texto, setTexto] = useState("");
  const [activo, setActivo] = useState(0);
  const caja = useRef<HTMLButtonElement>(null);
  const dialogo = useRef<HTMLDialogElement>(null);
  const campo = useRef<HTMLInputElement>(null);
  const lista = useRef<HTMLUListElement>(null);

  const nombreTema = useMemo(() => new Map(temas.map((t) => [t.id, t.label])), [temas]);

  /** Los términos con ficha, con su nombre y su definición ya en plano. */
  const indice = useMemo(
    () => terminos.filter((t) => t.ficha).map((t) => ({ t, nombre: plano(t.term), def: plano(t.def) })),
    [terminos],
  );

  const q = plano(texto.trim());

  const resultados = useMemo(() => {
    if (!q) return sugeridos;
    const empiezan = indice.filter((x) => x.nombre.startsWith(q));
    const nombre = indice.filter((x) => !x.nombre.startsWith(q) && x.nombre.includes(q));
    const definicion = indice.filter((x) => !x.nombre.includes(q) && x.def.includes(q));
    return [...empiezan, ...nombre, ...definicion].map((x) => x.t);
  }, [q, indice, sugeridos]);

  // La página, quieta mientras esté abierto (regla del admin para toda ventana).
  useEffect(() => {
    if (!abierto) return;
    return bloquearScroll();
  }, [abierto]);

  // Con el dedo solo se mueve la lista, y solo si tiene más de lo que se ve: en
  // el iPhone, arrastrar el velo o el campo empuja la página de detrás aunque
  // esté bloqueada (lo mismo que resuelve BuscadorGuias). Con dos dedos es el zoom.
  useEffect(() => {
    const d = dialogo.current;
    if (!abierto || !d) return;
    const frenar = (e: TouchEvent) => {
      const l = lista.current;
      const suya = l && e.target instanceof Node && l.contains(e.target) && l.scrollHeight > l.clientHeight + 1;
      if (e.touches.length === 1 && e.cancelable && !suya) e.preventDefault();
    };
    d.addEventListener("touchmove", frenar, { passive: false });
    return () => d.removeEventListener("touchmove", frenar);
  }, [abierto]);

  // El teclado del iPhone tapa la página en vez de encogerla: la hoja mide lo
  // que queda a la vista, y así se llega al último resultado (buscador.css).
  useEffect(() => {
    const vista = window.visualViewport;
    if (!abierto || !vista) return;
    const medir = () => {
      dialogo.current?.style.setProperty("--a-la-vista", `${Math.round(vista.height)}px`);
      dialogo.current?.style.setProperty("--vista-arriba", `${Math.round(vista.offsetTop)}px`);
    };
    medir();
    vista.addEventListener("resize", medir);
    vista.addEventListener("scroll", medir);
    return () => {
      vista.removeEventListener("resize", medir);
      vista.removeEventListener("scroll", medir);
    };
  }, [abierto]);

  function abrir() {
    if (abierto) return;
    // Ya en la página y con el foco dentro del mismo clic: en el móvil, así
    // sale el teclado.
    flushSync(() => { setAbierto(true); setTexto(""); setActivo(0); });
    dialogo.current?.showModal();
    sonar("abrir");
  }

  function cerrar() {
    sonar("cerrar");
    dialogo.current?.close();
    setAbierto(false);
    // El foco vuelve a la barra: quien va con el teclado sigue donde estaba.
    caja.current?.focus({ preventScroll: true });
  }

  function escribir(v: string) {
    setTexto(v);
    setActivo(0);
    lista.current?.scrollTo({ top: 0 });
  }

  function mover(a: number) {
    const total = resultados.length;
    if (!total) return;
    const n = (a + total) % total;
    setActivo(n);
    lista.current?.children[n]?.scrollIntoView({ block: "nearest" });
  }

  function alTeclear(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.nativeEvent.isComposing) return;
    if (e.key === "ArrowDown") { e.preventDefault(); mover(activo + 1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); mover(activo - 1); }
    else if (e.key === "Enter" && resultados[activo]) {
      e.preventDefault();
      router.push(`/glosario/${resultados[activo].slug}`);
    }
  }

  return (
    <>
      {/* La barra del hero: parece un campo, pero es un botón que abre la ventana. */}
      <button ref={caja} type="button" className="db-caja" aria-haspopup="dialog" onClick={abrir}>
        <Search size={22} strokeWidth={2.6} aria-hidden="true" />
        <span className="db-caja-texto">
          Busca un término<span className="db-caja-ejemplos">: halving, staking, wallet…</span>
        </span>
        {/* Va pintado: la barra entera es el botón. */}
        <span className="db-caja-boton" aria-hidden="true">Buscar</span>
      </button>

      {abierto && createPortal(
        <dialog
          ref={dialogo}
          className="db-dialogo"
          aria-label="Buscar en el diccionario"
          onCancel={(e) => { e.preventDefault(); cerrar(); }}
          // Solo el velo: lo de dentro para el clic en la hoja.
          onClick={(e) => { if (e.target === e.currentTarget) cerrar(); }}
        >
          <div className="db-hoja">
            <div className="db-campo">
              <Search size={26} strokeWidth={2.6} aria-hidden="true" />
              <input
                ref={campo}
                autoFocus
                type="text"
                role="combobox"
                // Sin resultados no hay lista que señalar.
                aria-expanded={resultados.length > 0}
                aria-controls={resultados.length ? `${id}-lista` : undefined}
                aria-activedescendant={resultados.length ? `${id}-${activo}` : undefined}
                aria-label="Buscar en el diccionario"
                placeholder="halving, staking, wallet…"
                autoComplete="off"
                autoCorrect="off"
                spellCheck={false}
                enterKeyHint="go"
                value={texto}
                onChange={(e) => escribir(e.target.value)}
                onKeyDown={alTeclear}
              />
              <button type="button" className="db-cerrar" aria-label="Cerrar el buscador" onClick={cerrar}>
                <X size={20} strokeWidth={2.6} aria-hidden="true" />
              </button>
            </div>

            <div className="db-cuerpo">
              <p className="db-cuenta" aria-live="polite">
                {!q ? "Para empezar" : resultados.length === 1 ? "1 término" : `${resultados.length} términos`}
              </p>
              {resultados.length ? (
                <ul ref={lista} id={`${id}-lista`} className="db-lista" role="listbox" aria-label="Términos">
                  {resultados.map((t, i) => (
                    <li key={t.slug} id={`${id}-${i}`} role="option" aria-selected={i === activo}>
                      {/* `data-sin-popup`: va directo a la ficha, sin la
                          ventanita de la definición (GlosarioPopupGlobal). */}
                      <Link
                        href={`/glosario/${t.slug}`}
                        tabIndex={-1}
                        className={`db-res${i === activo ? " es-activo" : ""}`}
                        onPointerMove={() => { if (i !== activo) setActivo(i); }}
                        data-sin-popup
                      >
                        <span className="db-res-texto">
                          <strong><Resaltado texto={t.term} q={q} /></strong>
                          <span>{primeraFrase(t.def)}</span>
                        </span>
                        <span className={`dc-tema dc-tema--${CLASE_TEMA[t.tema]}`}>{nombreTema.get(t.tema) ?? t.tema}</span>
                        <CornerDownLeft className="db-res-intro" size={18} strokeWidth={2.6} aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="db-vacio">
                  <p>«{texto.trim()}» no está en el diccionario… todavía.</p>
                  <button type="button" onClick={() => { escribir(""); campo.current?.focus(); }}>
                    Borrar y probar otra palabra
                  </button>
                </div>
              )}
              {/* Solo con teclado delante (buscador.css). */}
              <p className="db-pie" aria-hidden="true">
                <span><kbd>↑</kbd><kbd>↓</kbd> para moverte</span>
                <span><kbd>Intro</kbd> para abrir la ficha</span>
                <span><kbd>Esc</kbd> para cerrar</span>
              </p>
            </div>
          </div>
        </dialog>,
        document.body,
      )}
    </>
  );
}
