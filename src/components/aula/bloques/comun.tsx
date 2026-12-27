"use client";

import { createContext, useContext, useEffect, useRef, useState, type ComponentPropsWithoutRef, type ReactNode, type RefObject } from "react";
import Link from "next/link";
import { Calculator, ChartNoAxesColumn, Check, CircleQuestionMark, Compass, PenLine, Puzzle, RotateCcw, X } from "lucide-react";
import { sonar } from "@/lib/sonidos";
import { useLeccion } from "../LeccionContexto";

/**
 * Piezas compartidas por todos los bloques del aula: el marco, las respuestas
 * con su letra, la corrección, las letras del teclado físico, el «¿está a la
 * vista?» de los gráficos y los formatos de número.
 *
 * Lo que se toca va en una caja teñida con el color del curso, para
 * distinguirlo del texto, y cada familia lleva su etiqueta con su icono y su
 * color (comprobar, practicar, calcular, escribir); un gráfico, que solo se
 * mira, va en una tarjeta blanca con su rótulo.
 */

export type Clase = "grafico" | "juego" | "pregunta" | "calculadora" | "cuaderno";

const ETIQUETA: Record<Clase, string> = {
  grafico: "Gráfico",
  juego: "Practica",
  pregunta: "Comprueba",
  calculadora: "Calcula",
  cuaderno: "Escribe",
};

const ICONO: Record<Clase, typeof Check> = {
  grafico: ChartNoAxesColumn,
  juego: Puzzle,
  pregunta: CircleQuestionMark,
  calculadora: Calculator,
  cuaderno: PenLine,
};

/**
 * Lo que un bloque dice de sí mismo en su JSON, además de sus datos (CURSOS.md
 * § 5): `"repasa": "<slug>"` en el que abre la lección preguntando por una
 * anterior, y `"diagnostico": true` en las afirmaciones del primer día, que la
 * última lección repite. Lo lee `Bloque` y lo pinta `Marco`, así ningún bloque
 * tiene que saber nada de esto.
 */
export type Marca = { tipo: "repaso"; leccion: string } | { tipo: "diagnostico" };

export function marcaDe(datos: unknown): Marca | null {
  const d = datos as { repasa?: unknown; diagnostico?: unknown } | null;
  if (d && typeof d.repasa === "string" && d.repasa) return { tipo: "repaso", leccion: d.repasa };
  if (d?.diagnostico === true) return { tipo: "diagnostico" };
  return null;
}

export const MarcaBloque = createContext<Marca | null>(null);

/**
 * El «Repaso:» que las lecciones escriben al principio del enunciado desde
 * antes de que existiera la etiqueta. Con la etiqueta puesta sobra, y se quita
 * al pintar para no tener que tocar ninguna lección.
 */
function sinPrefijo(titulo: string): string {
  const resto = titulo.replace(/^\s*Repaso\s*:\s*/i, "");
  // La mayúscula va en la primera letra, que puede venir detrás de «¿» o «¡».
  return resto === titulo ? titulo : resto.replace(/\p{L}/u, (letra) => letra.toUpperCase());
}

export function Marco({ clase, titulo, subtitulo, children }: {
  clase: Clase;
  titulo?: string;
  subtitulo?: string;
  children: ReactNode;
}) {
  const marca = useContext(MarcaBloque);
  const leccion = useLeccion();
  const repasada = marca?.tipo === "repaso" ? leccion?.titulos[marca.leccion] : undefined;

  let Icono = ICONO[clase];
  let etiqueta = ETIQUETA[clase];
  if (marca?.tipo === "repaso") {
    Icono = RotateCcw;
    etiqueta = "Repaso";
  } else if (marca?.tipo === "diagnostico") {
    Icono = Compass;
    etiqueta = leccion?.lugar === "ultima" ? "Lo que creías al empezar" : "Antes de empezar";
  }

  return (
    <section className={`au-bloque au-bloque--${clase}${marca ? ` is-${marca.tipo}` : ""}`}>
      <header className="au-bloque-cab">
        <p className="au-bloque-tipo"><Icono size={16} strokeWidth={2.6} aria-hidden="true" /> {etiqueta}</p>
        {marca?.tipo === "repaso" && repasada && leccion && (
          <p className="au-bloque-de">
            de <Link href={`/aula/${leccion.curso}/${marca.leccion}`}>{repasada}</Link>
          </p>
        )}
        {titulo && <h3 className="au-bloque-titulo">{marca?.tipo === "repaso" ? sinPrefijo(titulo) : titulo}</h3>}
        {subtitulo && <p className="au-bloque-sub">{subtitulo}</p>}
      </header>
      {children}
    </section>
  );
}

// ── Las respuestas ───────────────────────────────────────────────────────────

export type EstadoOpcion = "buena" | "mala" | "neutra" | "elegida" | undefined;

/** La letra de una opción: A, B, C, D… */
export const letra = (i: number) => String.fromCharCode(65 + i);

/**
 * Una respuesta: una fila grande con su letra. Al contestar, la buena se marca
 * en verde y la fallada en coral; las demás se quedan legibles (`neutra`),
 * nunca transparentes. El clic lo pone SonidosGlobales.
 */
export function Opcion({ marca, estado, pulsada, children, ...boton }: {
  marca: string;
  estado?: EstadoOpcion;
  pulsada?: boolean;
  children: ReactNode;
} & Omit<ComponentPropsWithoutRef<"button">, "className" | "children" | "color">) {
  return (
    <button type="button" className={`au-opcion${estado ? ` is-${estado}` : ""}${pulsada ? " is-pulsada" : ""}`} {...boton}>
      <span className="au-opcion-letra" aria-hidden="true">
        {estado === "buena" ? <Check size={17} strokeWidth={3.2} /> : estado === "mala" ? <X size={17} strokeWidth={3.2} /> : marca}
      </span>
      <span>{children}</span>
    </button>
  );
}

/** La corrección: si está bien o mal, y por qué. */
export function Correccion({ bien, titulo, children }: { bien: boolean; titulo: string; children?: ReactNode }) {
  return (
    <div className={`au-correccion ${bien ? "is-buena" : "is-mala"}`} role="status">
      <p className="au-correccion-titulo">
        {bien ? <Check size={18} strokeWidth={3.2} aria-hidden="true" /> : <X size={18} strokeWidth={3.2} aria-hidden="true" />} {titulo}
      </p>
      {children}
    </div>
  );
}

/** Los resultados de una calculadora: un rótulo y su cifra. */
export function Resultados({ datos }: { datos: { rotulo: string; valor: string; signo?: "sube" | "baja" }[] }) {
  return (
    <dl className="au-resultados">
      {datos.map((d) => (
        <div key={d.rotulo}>
          <dt>{d.rotulo}</dt>
          <dd className={d.signo && `dn-${d.signo}`}>{d.valor}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Un campo numérico de una calculadora. */
export function Campo({ rotulo, ...input }: { rotulo: string } & Omit<ComponentPropsWithoutRef<"input">, "className" | "type">) {
  return (
    <label className="dn-campo">
      <span className="dn-campo-rotulo">{rotulo}</span>
      <input type="number" inputMode="decimal" min={0} className="dn-entrada" {...input} />
    </label>
  );
}

// ── El teclado físico ────────────────────────────────────────────────────────

/**
 * Los bloques que escuchan letras ahora mismo. Con varias preguntas en una
 * lección, la letra va a la que tiene el foco dentro o, si no lo tiene
 * ninguna, a la que está más cerca del centro de la pantalla.
 */
const oyentes = new Set<HTMLElement>();

function duenoDeLaLetra(): HTMLElement | null {
  const foco = document.activeElement;
  if (foco && foco !== document.body) {
    for (const el of oyentes) if (el.contains(foco)) return el;
  }
  const centro = window.innerHeight / 2;
  let mejor: HTMLElement | null = null;
  let distancia = Infinity;
  for (const el of oyentes) {
    const r = el.getBoundingClientRect();
    if (r.bottom <= 0 || r.top >= window.innerHeight) continue;
    const d = Math.abs((r.top + r.bottom) / 2 - centro);
    if (d < distancia) {
      distancia = d;
      mejor = el;
    }
  }
  return mejor;
}

/**
 * Las respuestas se pulsan también con el teclado físico: cada
 * tecla de `teclas` («A», «B»… o «V», «F») elige su opción. La opción se hunde
 * un instante, como si se hubiera pulsado con el dedo, y suena.
 *
 * No escucha mientras se escribe en un campo, con Ctrl/Cmd/Alt, ni con una
 * ventana abierta encima (el diccionario, la confirmación del examen).
 */
export function useLetras<T extends HTMLElement>(
  ref: RefObject<T | null>,
  teclas: string[],
  alElegir: (i: number) => void,
  activo = true,
) {
  const [pulsada, setPulsada] = useState<number | null>(null);
  const espera = useRef(0);
  const elegir = useRef(alElegir);
  useEffect(() => {
    elegir.current = alElegir;
  });
  const clave = teclas.join("");

  useEffect(() => {
    const el = ref.current;
    if (!el || !activo) return;
    oyentes.add(el);
    const lista = clave.split("");
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.repeat || e.key.length !== 1) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable)) return;
      const i = lista.indexOf(e.key.toUpperCase());
      if (i < 0) return;
      const modal = document.querySelector('[aria-modal="true"]');
      if (modal && !el.contains(modal)) return;
      if (duenoDeLaLetra() !== el) return;
      e.preventDefault();
      sonar("tecla");
      setPulsada(i);
      window.clearTimeout(espera.current);
      espera.current = window.setTimeout(() => setPulsada(null), 140);
      elegir.current(i);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      oyentes.delete(el);
      window.removeEventListener("keydown", onKey);
      window.clearTimeout(espera.current);
    };
  }, [ref, clave, activo]);

  return pulsada;
}

// ── Utilidades ───────────────────────────────────────────────────────────────

/** `true` en cuanto el elemento entra en pantalla, y ya no vuelve a `false`. */
export function useEnVista<T extends Element>() {
  const ref = useRef<T>(null);
  const [visto, setVisto] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || visto) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisto(true);
          obs.disconnect();
        }
      },
      { rootMargin: "-40px" },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [visto]);
  return { ref, visto };
}

export type Formato = "eur" | "pct" | "num";

export function formatear(valor: number, formato: Formato = "num"): string {
  if (formato === "eur") {
    return new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR", maximumFractionDigits: valor % 1 ? 2 : 0 }).format(valor);
  }
  if (formato === "pct") return `${new Intl.NumberFormat("es-ES", { maximumFractionDigits: 2 }).format(valor)} %`;
  return new Intl.NumberFormat("es-ES", { maximumFractionDigits: 8 }).format(valor);
}

/**
 * Baraja SIEMPRE igual para la misma semilla. Con `Math.random` el servidor y
 * el navegador pintarían órdenes distintos y React se quejaría al hidratar.
 */
export function barajarFijo<T>(lista: T[], semilla: string): T[] {
  let h = 2166136261;
  for (let i = 0; i < semilla.length; i++) h = Math.imul(h ^ semilla.charCodeAt(i), 16777619);
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0;
    const j = h % (i + 1);
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

/** Recuadro que ve el admin cuando un bloque está mal escrito. El alumno no lo ve. */
export function BloqueRoto({ bloque, motivo, esAdmin }: { bloque: string; motivo: string; esAdmin: boolean }) {
  if (!esAdmin) return null;
  return (
    <div className="au-roto" role="alert">
      <strong>Bloque «{bloque}» no se puede pintar.</strong> {motivo}
      <span> (Solo lo ves tú, como admin.)</span>
    </div>
  );
}
