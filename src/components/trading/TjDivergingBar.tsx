import { pnlStr, toneOf, type Tone } from "./tjFormat";

/** La clase del signo: verde lo que gana, coral lo que pierde, tinta lo demás. */
export const signo = (tone?: Tone) => (tone === "win" ? " dn-sube" : tone === "loss" ? " dn-baja" : "");

/**
 * La barra del resultado en las tablas del análisis. Nace en el centro: a la
 * derecha lo que suma, a la izquierda lo que resta. Si en la tabla no hay
 * ninguna pérdida (`desdeCero`), nace en el borde y usa todo el ancho.
 */
export default function DivergingBar({ value, max, desdeCero = false }: { value: number; max: number; desdeCero?: boolean }) {
  const width = max > 0 ? (Math.abs(value) / max) * (desdeCero ? 100 : 50) : 0;
  const tone = toneOf(value);
  return (
    <span className={`dja-div is-${tone}${desdeCero ? " is-desde-cero" : ""}`}>
      <span className="dja-div-pista" aria-hidden="true">
        <i className={value < 0 ? "is-neg" : undefined} style={{ width: `${width}%` }} />
      </span>
      <strong className={signo(tone).trim() || undefined}>{pnlStr(value)}</strong>
    </span>
  );
}
