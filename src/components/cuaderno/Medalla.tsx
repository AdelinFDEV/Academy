import { useId } from "react";
import { Lock } from "lucide-react";
import "./medalla.css";

/**
 * La medalla: el dibujo de TODOS los logros de la web desde el 30-11-2026
 * (pedido por el admin, que la vio en los hitos del Diario y la quiso en la
 * pestaña Logros, el panel, la página pública y el aviso de logro nuevo).
 *
 * Es un SVG por capas —la cinta, el canto dentado, el disco, el reflejo y el
 * icono grabado— y su `tono` decide de qué está hecha:
 *   · un metal (bronce … diamante): los niveles de los hitos del Diario;
 *   · un color del cuaderno: la categoría del logro (guías cielo, cursos lila…);
 *   · «apagada»: sin conseguir, gris y con su candado.
 *
 * El tamaño lo da `tam` o, si quien la usa lo prefiere, su propio CSS (`width`).
 */

export type MetalMedalla = "bronce" | "plata" | "oro" | "platino" | "diamante";
export type ColorMedalla = "naranja" | "azul" | "menta" | "lila" | "amarillo" | "coral" | "cielo";
export type TonoMedalla = "apagada" | MetalMedalla | ColorMedalla;

/** Los metales, por nivel: 1 bronce … 5 diamante. */
export const METALES: MetalMedalla[] = ["bronce", "plata", "oro", "platino", "diamante"];

/** El tono de un nivel: 0 (o menos) apagada, 1 bronce … 5 o más, diamante. */
export function tonoDeNivel(nivel: number): TonoMedalla {
  return nivel <= 0 ? "apagada" : METALES[Math.min(nivel, METALES.length) - 1];
}

/** El canto dentado: una corona de 20 puntas suaves. */
const CANTO = (() => {
  const n = 20, cx = 50, cy = 48;
  let d = "";
  for (let i = 0; i < n * 2; i++) {
    const a = (i * Math.PI) / n - Math.PI / 2;
    const r = i % 2 ? 43.5 : 47;
    d += `${i ? "L" : "M"}${(cx + r * Math.cos(a)).toFixed(2)} ${(cy + r * Math.sin(a)).toFixed(2)}`;
  }
  return `${d}Z`;
})();

export default function Medalla({
  icono,
  tono,
  tam = "normal",
  recien = false,
  especial = false,
  className,
  style,
}: {
  /** El icono grabado: un icono de lucide o una imagen. Su tamaño lo pone la medalla. */
  icono: React.ReactNode;
  tono: TonoMedalla;
  tam?: "mini" | "peq" | "normal" | "grande";
  /** Recién desbloqueada: salta, gira y le cruza un brillo, una sola vez. */
  recien?: boolean;
  /** Logro especial: un destello en la esquina. */
  especial?: boolean;
  className?: string;
  style?: React.CSSProperties;
}) {
  const id = `mdl${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const cls = [
    "mdl",
    `is-${tono}`,
    `is-${tam}`,
    recien && "is-recien",
    especial && tono !== "apagada" && "is-especial",
    className,
  ].filter(Boolean).join(" ");
  return (
    <span className={cls} style={style} aria-hidden="true">
      <svg viewBox="0 0 100 118" className="mdl-svg">
        <defs>
          <linearGradient id={`${id}a`} x1="0.15" y1="0" x2="0.85" y2="1">
            <stop offset="0" style={{ stopColor: "var(--m1)" }} />
            <stop offset="0.5" style={{ stopColor: "var(--m2)" }} />
            <stop offset="1" style={{ stopColor: "var(--m3)" }} />
          </linearGradient>
          <radialGradient id={`${id}b`} cx="0.38" cy="0.3" r="0.85">
            <stop offset="0" style={{ stopColor: "var(--m1)" }} />
            <stop offset="0.6" style={{ stopColor: "var(--m2)" }} />
            <stop offset="1" style={{ stopColor: "var(--m3)" }} />
          </radialGradient>
          <clipPath id={`${id}c`}><circle cx="50" cy="48" r="40" /></clipPath>
        </defs>
        {/* La cinta, por detrás. */}
        <path d="M31 72 L17 114 L33 105 L45 116 L52 80 Z" className="mdl-cinta" />
        <path d="M69 72 L83 114 L67 105 L55 116 L48 80 Z" className="mdl-cinta mdl-cinta--b" />
        {/* El canto dentado y su sombra. */}
        <path d={CANTO} transform="translate(0 2.5)" className="mdl-sombra" />
        <path d={CANTO} fill={`url(#${id}a)`} />
        {/* El disco, con su aro grabado. */}
        <circle cx="50" cy="48" r="39" fill={`url(#${id}b)`} />
        <circle cx="50" cy="48" r="33.5" className="mdl-aro" />
        <circle cx="50" cy="48" r="30.5" className="mdl-hueco" />
        {/* El reflejo de arriba y el brillo que la cruza. */}
        <ellipse cx="37" cy="29" rx="20" ry="8.5" transform="rotate(-28 37 29)" className="mdl-reflejo" />
        <g clipPath={`url(#${id}c)`}><rect x="-60" y="0" width="34" height="100" className="mdl-brillo" /></g>
      </svg>
      <span className="mdl-icono">{icono}</span>
      {tono === "apagada" && tam !== "mini" && <span className="mdl-candado"><Lock strokeWidth={3} /></span>}
    </span>
  );
}
