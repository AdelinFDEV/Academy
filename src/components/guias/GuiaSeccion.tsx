import type { ReactNode } from "react";

/**
 * Un APARTADO de una guía: una tarjeta blanca con la cabecera de su color
 * (número, rótulo y título) y, al final, su resumen «En una línea».
 *
 * El color es solo identidad: lo heredan la cabecera, el resumen y los puntos
 * de las listas. Conviene que dos apartados seguidos no lo repitan.
 *
 * La pegatina es opcional: entre 2 y 4 por guía, mejor nuevas o en otra postura
 * que repetidas, y nunca en un apartado de riesgos, errores, dinero o con el
 * descargo.
 *
 * Estilos en src/app/guias/guias.css («Los apartados»).
 */
export type ColorSeccion = "cielo" | "coral" | "menta" | "amarillo" | "lila";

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
  /** El número del apartado dentro de la guía, empezando por 1. */
  n: number;
  color?: ColorSeccion;
  /** Lo que va junto al número («Lo básico», «La pregunta de siempre»). */
  rotulo: string;
  /** El texto del `<h2>`. */
  titulo: ReactNode;
  /** El resumen del apartado en una frase. Se pinta al final. */
  enUnaLinea?: ReactNode;
  /** Ruta de una pegatina (`/cuaderno/<nombre>-pegatina.webp`). Decoración. */
  pegatina?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={`gbc-section gbc-cap gbc-cap--${color}`}>
      <div className="gbc-gc">
        <header className="gbc-cap-cab">
          <div className="gbc-cap-titular">
            <p className="gbc-ey">
              <span aria-hidden="true">{String(n).padStart(2, "0")}</span>{" "}
              <span>{rotulo}</span>
            </p>
            <h2 className="gbc-title">{titulo}</h2>
          </div>
          {pegatina ? <img src={pegatina} alt="" className="gbc-cap-pegatina" loading="lazy" draggable={false} /> : null}
        </header>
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
