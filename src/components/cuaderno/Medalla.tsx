import { Lock } from "lucide-react";
import "./medalla.css";

/**
 * La medalla: la insignia de TODOS los logros de la web (panel, /dashboard/logros,
 * hitos del Diario, quiz de las guías y aviso de logro nuevo). Desde el 25-12-2026
 * es un disco liso con su icono y un aro fino, sin cinta ni brillos. Su `tono`:
 *   · un metal (bronce … diamante): los niveles de los hitos del Diario;
 *   · un color de pieza: la categoría del logro (guías cielo, cursos lila…);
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

export default function Medalla({
  icono,
  tono,
  tam = "normal",
  recien = false,
  especial = false,
  className,
  style,
}: {
  /** Su icono: un icono de lucide o una imagen. Su tamaño lo pone la medalla. */
  icono: React.ReactNode;
  tono: TonoMedalla;
  tam?: "mini" | "peq" | "normal" | "grande";
  /** Recién desbloqueada: aparece creciendo, una sola vez. */
  recien?: boolean;
  /** Logro especial: un segundo aro, en amarillo. */
  especial?: boolean;
  className?: string;
  style?: React.CSSProperties;
}) {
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
      <span className="mdl-icono">{icono}</span>
      {tono === "apagada" && tam !== "mini" && <span className="mdl-candado"><Lock strokeWidth={3} /></span>}
    </span>
  );
}
