import Medalla, { tonoDeNivel, type ColorMedalla } from "@/components/cuaderno/Medalla";
import "./pegatina-logro.css";

/**
 * Un logro, como MEDALLA (30-11-2026, pedido por el admin: el diseño de los
 * hitos del Diario, en todos los logros de la web). Conseguido, la medalla va
 * del color de su categoría —o, si es un hito del Diario con niveles, del
 * metal de su nivel (`metal`)—. Sin conseguir, gris y con su candado: se ve
 * qué se ganará, pero no se confunde con lo ganado.
 *
 * La usan el panel (/dashboard), /dashboard/logros y la página pública /logros.
 * Conserva el nombre y las clases `pgl` de cuando era una pegatina redonda.
 */

export type ColorPegatina = ColorMedalla;

export default function PegatinaLogro({
  icono,
  color,
  conseguida,
  tamano = "normal",
  especial = false,
  metal,
}: {
  icono: React.ReactNode;
  color: ColorPegatina;
  conseguida: boolean;
  /** Su posición en la lista. Ya no la tuerce (las medallas cuelgan rectas). */
  indice?: number;
  tamano?: "peq" | "normal" | "grande";
  /** Los logros especiales llevan un destello en la esquina. */
  especial?: boolean;
  /** Hito del Diario: su nivel (1 bronce … 5 diamante). Manda sobre `color`. */
  metal?: number;
}) {
  const cls = [
    "pgl",
    tamano !== "normal" && `pgl--${tamano}`,
    conseguida ? "is-conseguida" : "is-bloqueada",
  ].filter(Boolean).join(" ");
  const tono = !conseguida ? "apagada" : metal ? tonoDeNivel(metal) : color;
  return <Medalla icono={icono} tono={tono} especial={especial} className={cls} />;
}

/**
 * El color de un logro: el de su categoría (ESTILO.md). Guías cielo, cursos
 * lila, Diario menta (desde el 23-11-2026); los de actividad, naranja de marca.
 */
export function colorDeLogro(b: { guideSlug?: string; cursoSlug?: string; diario?: unknown }): ColorPegatina {
  if (b.guideSlug) return "cielo";
  if (b.cursoSlug) return "lila";
  // Los del Diario, en menta (23-11-2026, pedido por el admin: en azul se
  // confundían con los lila de los cursos).
  if (b.diario) return "menta";
  return "naranja";
}
