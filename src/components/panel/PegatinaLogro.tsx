import Medalla, { tonoDeNivel, type ColorMedalla } from "@/components/cuaderno/Medalla";
import "./pegatina-logro.css";

/**
 * Un logro, con su medalla. Conseguido, va del color de su categoría o, si es un
 * hito del Diario con niveles, del metal de su nivel (`metal`). Sin conseguir,
 * gris y con su candado. La usan el panel y /dashboard/logros.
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
  tamano?: "peq" | "normal" | "grande";
  /** Los logros especiales llevan un segundo aro. */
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

/** El color de un logro: el de su categoría. */
export function colorDeLogro(b: { guideSlug?: string; cursoSlug?: string; diario?: unknown }): ColorPegatina {
  if (b.guideSlug) return "cielo";
  if (b.cursoSlug) return "lila";
  if (b.diario) return "menta";
  return "naranja";
}
