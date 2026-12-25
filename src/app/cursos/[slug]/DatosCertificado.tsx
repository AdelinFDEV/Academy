import Link from "next/link";
import { fechaLarga, formatoNota } from "@/lib/cursos-progreso";

/**
 * Los datos de un certificado, en filas con línea: a nombre de quién, de qué
 * curso, con qué nota (y de dónde sale), cuándo se emitió y su código.
 *
 * Es lo que enseña la página pública de verificación (/cursos/verificar/…) y,
 * con datos de ejemplo, la muestra de la ficha de cada curso: **los mismos
 * campos y en el mismo orden**, para que la muestra no prometa otra cosa. Si
 * aquí se añade o se quita un campo, repasa también la muestra de /cursos
 * (page.tsx), que los escribe a mano.
 *
 * Sin el dibujo del certificado a propósito: el diploma (su hoja, su sello) es
 * del aula y de la vitrina del alumno. Aquí se comprueba un dato, no se enseña
 * un diploma. Estilos en cursos.css (`vc-datos`).
 */
export default function DatosCertificado({
  nombre,
  curso,
  hrefCurso,
  notaFinal,
  notaModulos,
  notaExamen,
  fecha,
  codigo,
}: {
  nombre: string;
  curso: string;
  /** La ficha pública del curso, si se puede enlazar (publicado). */
  hrefCurso?: string;
  notaFinal: number;
  notaModulos: number;
  notaExamen: number;
  fecha: Date;
  codigo: string;
}) {
  return (
    <dl className="vc-datos">
      <div>
        <dt>A nombre de</dt>
        <dd>{nombre}</dd>
      </div>
      <div>
        <dt>Curso</dt>
        <dd>{hrefCurso ? <Link href={hrefCurso}>{curso}</Link> : curso}</dd>
      </div>
      <div className="vc-nota">
        <dt>Nota final</dt>
        <dd>
          <b>{formatoNota(notaFinal)}</b>
          {/* Dos partes: en fila, con un punto entre ellas; una por línea si no caben. */}
          <small>
            <span>Media de los módulos: {formatoNota(notaModulos)}</span>
            <span>Examen final: {formatoNota(notaExamen)}</span>
          </small>
        </dd>
      </div>
      <div>
        <dt>Emitido el</dt>
        <dd>{fechaLarga(fecha)}</dd>
      </div>
      <div>
        <dt>Código</dt>
        <dd className="vc-codigo">{codigo}</dd>
      </div>
    </dl>
  );
}
