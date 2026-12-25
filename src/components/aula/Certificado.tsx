import { SITE_URL } from "@/lib/site";
import { fechaLarga, formatoNota, PESO_FINAL, PESO_MODULOS } from "@/lib/cursos-progreso";
import "./certificado.css";

/**
 * El certificado en sí. Lo pintan el aula y /dashboard/certificados: un cambio
 * aquí cambia los dos a la vez.
 *
 * Desde el 25-12-2026 es un documento clásico: papel blanco, un marco doble y
 * fino del color del curso y todo centrado (quién, qué curso, con qué nota y, al
 * pie, cuándo, quién lo emite y cómo se comprueba). El color entra por
 * `--ct-acento`.
 *
 * Tres cosas que no se tocan sin pensar:
 *  · **Solo datos reales.** Ni firma de persona, ni horas, ni un organismo que
 *    lo avale: nada de eso existe. Lo «firma» la marca.
 *  · **Ningún encabezado (`<h1>`, `<h2>`)**: la página que lo enseña ya tiene
 *    el suyo.
 *  · **Todo se mide en `--u`** (el uno por ciento del ancho), así se ve igual en
 *    miniatura que impreso en A4 apaisado.
 */

/** El nombre y el curso se encogen si son largos, para que nunca desborden. */
function cuerpoSegunLargo(texto: string, tramos: [number, number][], base: number): number {
  const largo = texto.trim().length;
  let cuerpo = base;
  for (const [desde, valor] of tramos) if (largo > desde) cuerpo = valor;
  return cuerpo;
}

const porCiento = (peso: number) => `${Math.round(peso * 100)}\u00a0% de la nota`;

export default function Certificado({
  nombre,
  curso,
  logro,
  notaFinal,
  notaModulos,
  notaExamen,
  fecha,
  codigo,
  color,
  muestra = false,
  completo = false,
}: {
  nombre: string;
  curso: string;
  logro: string;
  notaFinal: number;
  notaModulos: number;
  notaExamen: number;
  fecha: string;
  codigo: string;
  color: string;
  /** En las muestras: lleva la etiqueta «Muestra». */
  muestra?: boolean;
  /**
   * La vista a tamaño completo: en una pantalla estrecha se recompone en
   * vertical para que se lea entero, y es la que se imprime (siempre en A4
   * apaisado). Las miniaturas no lo llevan.
   */
  completo?: boolean;
}) {
  const verificar = `${SITE_URL.replace(/^https?:\/\//, "")}/cursos/verificar/`;
  const estilo = {
    "--ct-acento": color,
    "--ct-cn": cuerpoSegunLargo(nombre, [[18, 5.8], [26, 4.7], [36, 3.8], [50, 3]], 6.8),
    "--ct-cc": cuerpoSegunLargo(curso, [[34, 2.9], [56, 2.4], [80, 2]], 3.5),
  } as React.CSSProperties;

  return (
    <div className={`ct${completo ? " ct--completo" : ""}`} style={estilo}>
      <div className="ct-hoja">
        {muestra && <span className="ct-muestra">Muestra</span>}

        <div className="ct-cab">
          <p className="ct-marca">AdelinBTC Academy</p>
          <p className="ct-tipo">Certificado de aprovechamiento</p>
        </div>

        <div className="ct-texto">
          <p>Se certifica que</p>
          <p className="ct-nombre">{nombre}</p>
          <p>ha completado y aprobado el curso</p>
          <p className="ct-curso">{curso}</p>
          <p>y ha obtenido el logro <b>{logro}</b></p>
        </div>

        <dl className="ct-notas">
          <div>
            <dt>Media de los módulos<small>{porCiento(PESO_MODULOS)}</small></dt>
            <dd>{formatoNota(notaModulos)}</dd>
          </div>
          <div className="ct-nota-final">
            <dt>Nota final<small>sobre 10</small></dt>
            <dd>{formatoNota(notaFinal)}</dd>
          </div>
          <div>
            <dt>Examen final<small>{porCiento(PESO_FINAL)}</small></dt>
            <dd>{formatoNota(notaExamen)}</dd>
          </div>
        </dl>

        <dl className="ct-pie">
          <div>
            <dt>Fecha de emisión</dt>
            <dd>{fechaLarga(new Date(fecha))}</dd>
          </div>
          <div className="ct-firma">
            <dt>Emitido por</dt>
            <dd>AdelinBTC Academy</dd>
          </div>
          <div>
            <dt>Código de verificación</dt>
            <dd className="ct-codigo">{codigo}</dd>
          </div>
        </dl>
        <p className="ct-url">Compruébalo en {verificar}<wbr />{codigo}</p>
      </div>
    </div>
  );
}
