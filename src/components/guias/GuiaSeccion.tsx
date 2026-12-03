import type { ReactNode } from "react";
import SimboloEstudio, { type TipoSimbolo } from "@/components/cuaderno/SimboloEstudio";

/**
 * Una SECCIÓN de una guía, como capítulo del cuaderno (03-12-2026, pedido por
 * el admin: «un elemento que las guías implementen y les dé un plus en diseño,
 * interfaz y lectura»). Sustituye al `<section className="gbc-section">` escrito
 * a mano, con su antetítulo y su `<h2>`.
 *
 * Lo que pone, y que antes no había:
 *  · Un COLOR por sección. Lo heredan el separador del borde, el número, el
 *    antetítulo, la raya del título, la línea del margen y las viñetas. Las
 *    marcas de estudio NO: su color tiene significado (ESTILO.md) y no cambia.
 *  · El número del capítulo, como una teclita.
 *  · «En una línea»: el resumen de la sección, al final. Es texto de verdad,
 *    va en el HTML del servidor.
 *  · Garabatos al margen, FUERA de la hoja y solo en pantallas anchas. Nunca
 *    detrás del texto. Ya dibujados, sin animación: no compiten con las marcas.
 *  · Un hueco opcional para una pegatina junto al título.
 *
 * Los topes los pone el componente para no acabar en cómic (estilo descartado):
 * un color por sección, tres garabatos, una pegatina como mucho por sección.
 * Y la regla de las pegatinas (admin, 03-12-2026): cada guía lleva entre 2 y
 * 4, mejor nuevas o en otra postura que repetidas, y nunca en una sección de
 * riesgos, errores, dinero o con el descargo.
 *
 * Estilos en src/app/guias/guias.css («El capítulo»).
 */
export type ColorSeccion = "cielo" | "coral" | "menta" | "amarillo" | "lila";

const GARABATOS: TipoSimbolo[] = ["estrella", "aro", "asterisco", "flecha", "check"];

export default function GuiaSeccion({
  id,
  n,
  color = "cielo",
  rotulo,
  titulo,
  enUnaLinea,
  pegatina,
  children,
}: {
  /** El ancla: la misma que en `SECCIONES`. */
  id: string;
  /** El número de la sección dentro de la guía, empezando por 1. */
  n: number;
  color?: ColorSeccion;
  /** El antetítulo a mano («Lo básico», «La pregunta de siempre»). */
  rotulo: string;
  /** El texto del `<h2>`. */
  titulo: ReactNode;
  /** El resumen de la sección en una frase. Se pinta al final. */
  enUnaLinea?: ReactNode;
  /** Ruta de una pegatina del cuaderno (`/cuaderno/<nombre>-pegatina.webp`). Decoración. */
  pegatina?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={`gbc-section gbc-cap gbc-cap--${color}${pegatina ? " gbc-cap--pegatina" : ""}`}>
      <div className="gbc-cap-garabatos" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <SimboloEstudio
            key={i}
            tipo={GARABATOS[(n + i * 2) % GARABATOS.length]}
            color={i === 1 ? "amarillo" : color}
            semilla={n * 7 + i}
            giro={((n * 37 + i * 53) % 50) - 25}
            tamano={44 + ((n + i) % 3) * 10}
            animar={false}
            className={`gbc-cap-garabato gbc-cap-garabato--${(n + i) % 2 ? "izq" : "der"} gbc-cap-garabato--${i}`}
          />
        ))}
      </div>
      <div className="gbc-gc">
        <div className="gbc-cap-cab">
          <span className="gbc-cap-n" aria-hidden="true">{String(n).padStart(2, "0")}</span>
          <div className="gbc-ey">{rotulo}</div>
          {pegatina ? <img src={pegatina} alt="" className="gbc-cap-pegatina" loading="lazy" draggable={false} /> : null}
        </div>
        <h2 className="gbc-title">{titulo}</h2>
        {children}
        {enUnaLinea ? (
          <p className="gbc-cap-linea">
            <span>En una línea</span>
            {enUnaLinea}
          </p>
        ) : null}
      </div>
    </section>
  );
}
