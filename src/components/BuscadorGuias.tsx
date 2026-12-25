"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal, flushSync } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { buscarGuias, plano } from "@/lib/buscarGuias";
import { bloquearScroll } from "@/lib/bloquearScroll";
import { sonar } from "@/lib/sonidos";
import "./buscador-guias.css";

/**
 * El buscador de guías de la portada (24-12-2026, pedido por el admin: «al
 * hacer clic, una animación smooth que abra un popup en medio de la pantalla»).
 *
 * En la sección es un botón con aspecto de buscador. Al pulsarlo, ESA MISMA
 * caja viaja al centro de la pantalla, crece y se abre hacia abajo con las
 * guías; al cerrar, hace el camino de vuelta hasta su sitio. La página se
 * oscurece y no se mueve mientras tanto.
 *
 * · Es un <dialog> de verdad: el foco no se escapa y Escape lo cierra.
 * · Con el teclado: flechas para moverse, Intro para abrir.
 * · Sin escribir nada enseña todas las guías, de la más nueva a la más antigua.
 *   En el móvil, solo las `EN_MOVIL` últimas: 25 filas abrumaban (pedido por
 *   el admin). Llegan de la página, ya publicadas: no pide nada al servidor.
 * · Con «reducir movimiento», aparece y desaparece sin viaje.
 */

export interface GuiaEnBuscador {
  slug: string;
  title: string;
  shortTitle: string;
  /** Su frase corta. */
  frase: string;
  /** «Básico · 15 min», y la clase del nivel para el color. */
  datos: string;
  nivel: string;
  portada?: string;
  /** Sus temas, juntos: también se busca en ellos. */
  temas: string;
}

/** Arranca despacio, coge velocidad y se posa: nada de salir disparada. */
const SUAVE = "cubic-bezier(0.5, 0.05, 0.15, 1)";
/**
 * En dos tiempos que se solapan, sin prisa (pedido por el admin: «que se vea
 * muy bien cómo se va adaptando»). Al abrir, la caja viaja y crece; antes de
 * llegar, empieza a desplegarse. Al cerrar, al revés y algo más ligero.
 */
const ABRIR = { viaje: { duration: 850, delay: 0 }, despliegue: { duration: 750, delay: 550 } };
const CERRAR = { viaje: { duration: 620, delay: 260 }, despliegue: { duration: 460, delay: 0 } };

/** La misma en la caja y en la ventana: al viajar, el texto no cambia. */
const PREGUNTA = "¿Qué criptomoneda quieres entender?";
/** La del móvil, que entra entera hasta en 320 px (buscador-guias.css). */
const PREGUNTA_CORTA = "Busca una criptomoneda";

/** Las que enseña el móvil sin escribir nada: las que caben en su hoja. */
const EN_MOVIL = 4;

const esMovil = () => window.matchMedia("(max-width: 719px)").matches;

const sinMovimiento = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function BuscadorGuias({ guias }: { guias: GuiaEnBuscador[] }) {
  const router = useRouter();
  const id = useId();
  const [abierto, setAbierto] = useState(false);
  const [texto, setTexto] = useState("");
  const [activa, setActiva] = useState(0);
  const caja = useRef<HTMLButtonElement>(null);
  const dialogo = useRef<HTMLDialogElement>(null);
  const hoja = useRef<HTMLDivElement>(null);
  const campo = useRef<HTMLDivElement>(null);
  const lista = useRef<HTMLUListElement>(null);
  const cerrando = useRef(false);

  const q = plano(texto.trim());
  const movil = abierto && esMovil();
  const resultados = q ? buscarGuias(guias, q) : movil ? guias.slice(0, EN_MOVIL) : guias;

  // La página, quieta mientras esté abierto (también si se cambia de página).
  useEffect(() => {
    if (!abierto) return;
    return bloquearScroll();
  }, [abierto]);

  // Con el dedo, solo se mueve la lista, y solo si tiene más de lo que se ve:
  // en el iPhone, arrastrar el velo, el campo o una lista corta empuja la
  // página de detrás aunque esté bloqueada. Con dos dedos es el zoom.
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

  // El teclado del iPhone tapa la página en vez de encogerla: la hoja se centra
  // en lo que queda a la vista y no mide más, así se llega a la última guía.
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

  /**
   * Del hueco del buscador en la página a la ventana del centro, o al revés.
   * `viaje`: dónde empieza la hoja, cuánto se encoge y cuánto se recorta a lo
   * ancho para calcar la caja, tenga las proporciones que tenga (la del menú es
   * más corta que la de la portada). `despliegue`: el recorte de abajo, que al
   * principio solo deja ver el campo de texto.
   * Los recortes son las variables de `.bg-hoja` (buscador-guias.css).
   */
  function animar(sentido: "abrir" | "cerrar"): Promise<unknown> {
    const de = caja.current?.getBoundingClientRect();
    if (!de || !caja.current || !hoja.current || sinMovimiento()) return Promise.resolve();
    // Hasta la tableta, el campo mide lo mismo que la caja de la que sale (la del
    // menú es más baja que la de la portada): así el texto no salta al llegar.
    hoja.current.style.setProperty("--alto-caja", `${de.height}px`);
    const a = hoja.current.getBoundingClientRect();
    const alto = campo.current?.offsetHeight;
    if (!a.width || !alto) return Promise.resolve();
    // La escala iguala el alto (y con él la letra); lo que sobre de ancho, se recorta.
    const escala = Math.max(de.height / alto, de.width / a.width);
    // Las esquinas, las de la caja: en proporción a su alto, por si lleva `zoom`,
    // y sin la escala de la hoja, que las encogería.
    const suyo = getComputedStyle(caja.current);
    const redondeo = (parseFloat(suyo.borderTopLeftRadius) / parseFloat(suyo.height)) * de.height / escala;
    const viaje: Keyframe[] = [
      {
        transform: `translate(${de.left - a.left}px, ${de.top - a.top}px) scale(${escala})`,
        "--corte-derecha": `${a.width - de.width / escala}px`,
      },
      { transform: "none", "--corte-derecha": "0px" },
    ];
    const despliegue: Keyframe[] = [
      { "--corte-abajo": `${a.height - de.height / escala}px`, "--redondeo": `${redondeo}px` },
      { "--corte-abajo": "0px", "--redondeo": "22px" },
    ];
    if (sentido === "cerrar") { viaje.reverse(); despliegue.reverse(); }
    const t = sentido === "abrir" ? ABRIR : CERRAR;
    const comun = { easing: SUAVE, fill: "both" } as const;
    const pasos = [
      hoja.current.animate(viaje, { ...t.viaje, ...comun }),
      hoja.current.animate(despliegue, { ...t.despliegue, ...comun }),
    ];
    // Abierta del todo, sin restos: que la hoja vuelva a mandar sobre su tamaño.
    return Promise.all(pasos.map((x) => x.finished))
      .then(() => { if (!cerrando.current) pasos.forEach((x) => x.cancel()); })
      .catch(() => {});
  }

  function abrir() {
    if (abierto) return;
    // Ya en la página y con el foco dentro del mismo clic.
    flushSync(() => { setAbierto(true); setTexto(""); setActiva(0); });
    dialogo.current?.showModal();
    sonar("abrir");
    animar("abrir");
  }

  async function cerrar(conTeclado = false) {
    if (cerrando.current || !dialogo.current || !hoja.current) return;
    cerrando.current = true;
    sonar("cerrar");
    dialogo.current.dataset.cerrando = "";
    // Si aún se estaba abriendo, desanda el camino desde donde iba.
    const aMedias = hoja.current.getAnimations();
    if (aMedias.length) {
      // Lo que aún no había arrancado se queda en su salida: `reverse()` desde
      // cero lo reproduciría entero, del final al principio.
      const enMarcha = aMedias.filter((x) => Number(x.currentTime ?? 0) > 0);
      aMedias.forEach((x) => (enMarcha.includes(x) ? x.reverse() : x.pause()));
      await Promise.all(enMarcha.map((x) => x.finished)).catch(() => {});
    } else {
      await animar("cerrar");
    }
    cerrando.current = false;
    dialogo.current?.close();
    // La caja vuelve a verse y recoge el foco: escondida no podía.
    flushSync(() => setAbierto(false));
    // Con el dedo o el ratón, sin su aro: aparecía de golpe al terminar el viaje.
    if (caja.current && !conTeclado) caja.current.dataset.sinAro = "";
    caja.current?.focus({ preventScroll: true });
  }

  function mover(a: number) {
    const total = resultados.length;
    if (!total) return;
    const n = (a + total) % total;
    setActiva(n);
    lista.current?.children[n]?.scrollIntoView({ block: "nearest" });
  }

  function alTeclear(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") { e.preventDefault(); mover(activa + 1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); mover(activa - 1); }
    else if (e.key === "Enter" && resultados[activa]) {
      e.preventDefault();
      router.push(`/guias/${resultados[activa].slug}`);
    }
  }

  return (
    <>
      <button
        ref={caja}
        type="button"
        className="bg-caja"
        aria-haspopup="dialog"
        style={abierto ? { visibility: "hidden" } : undefined}
        onClick={abrir}
        onBlur={(e) => { delete e.currentTarget.dataset.sinAro; }}
        onKeyDown={(e) => { delete e.currentTarget.dataset.sinAro; }}
      >
        <Search size={20} strokeWidth={2.4} aria-hidden="true" />
        <span className="bg-larga">{PREGUNTA}</span>
        <span className="bg-corta">{PREGUNTA_CORTA}</span>
      </button>

      {abierto && createPortal(
        <dialog
          ref={dialogo}
          className="bg-dialogo"
          aria-label="Buscar una guía"
          onCancel={(e) => { e.preventDefault(); cerrar(true); }}
          // Solo el velo: lo de dentro para el clic en la hoja.
          onClick={(e) => { if (e.target === e.currentTarget) cerrar(); }}
        >
          <div ref={hoja} className="bg-hoja">
            <div ref={campo} className="bg-campo">
              <Search size={29} strokeWidth={2.4} aria-hidden="true" />
              <input
                autoFocus
                type="text"
                role="combobox"
                aria-expanded="true"
                aria-controls={`${id}-lista`}
                aria-activedescendant={resultados.length ? `${id}-${activa}` : undefined}
                aria-label={PREGUNTA}
                placeholder={movil ? PREGUNTA_CORTA : PREGUNTA}
                autoComplete="off"
                spellCheck={false}
                enterKeyHint="go"
                value={texto}
                onChange={(e) => { setTexto(e.target.value); setActiva(0); lista.current?.scrollTo({ top: 0 }); }}
                onKeyDown={alTeclear}
              />
              <button type="button" className="bg-cerrar" aria-label="Cerrar el buscador" onClick={(e) => cerrar(e.detail === 0)}>
                <X size={20} strokeWidth={2.6} aria-hidden="true" />
              </button>
            </div>

            <div className="bg-cuerpo">
              <p className="bg-cuenta" aria-live="polite">
                {!q
                  ? movil ? "Las últimas guías" : `Las ${guias.length} guías, de la más nueva a la más antigua`
                  : resultados.length === 1 ? "1 guía" : `${resultados.length} guías`}
              </p>
              {resultados.length ? (
                <ul ref={lista} id={`${id}-lista`} className="bg-lista" role="listbox" aria-label="Guías">
                  {resultados.map((g, i) => (
                    <li key={g.slug} id={`${id}-${i}`} role="option" aria-selected={i === activa}>
                      <Link
                        href={`/guias/${g.slug}`}
                        tabIndex={-1}
                        className={`bg-guia${i === activa ? " es-activa" : ""}`}
                        onPointerMove={() => { if (i !== activa) setActiva(i); }}
                      >
                        <span className="bg-dibujo">
                          {g.portada && <Image src={g.portada} alt="" fill sizes="160px" />}
                        </span>
                        <span className="bg-texto">
                          <strong>{g.shortTitle}</strong>
                          <span>{g.frase}</span>
                        </span>
                        <span className={`bg-datos bg-datos--${g.nivel}`}>{g.datos}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="bg-vacio">
                  <p>Todavía no hay guía de «{texto.trim()}».</p>
                  <button type="button" onClick={() => { setTexto(""); setActiva(0); campo.current?.querySelector("input")?.focus(); }}>
                    {movil ? "Ver las últimas guías" : "Ver todas las que hay"}
                  </button>
                </div>
              )}
            </div>
          </div>
        </dialog>,
        document.body,
      )}
    </>
  );
}
