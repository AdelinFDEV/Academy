import Link from "next/link";
import { fechaLarga, formatoNota } from "@/lib/cursos-progreso";
import type { CertificadoVitrina } from "@/lib/cursos";
import Certificado from "@/components/aula/Certificado";
import Tecla from "@/components/cuaderno/Tecla";
import "./vitrina-certificados.css";

/**
 * Los certificados del alumno en /dashboard/certificados: una hoja por cada uno,
 * con su miniatura, sus datos y los botones de descarga y verificación.
 *
 * Sin ninguno, dice lo que saldrá aquí y, con `ejemplo`, enseña una MUESTRA con
 * el nombre del alumno y el primer curso publicado.
 *
 * Los datos los trae el servidor con `certificadosDelAlumno()` (solo los del
 * propio alumno, con su sesión). No exige Premium: lo ganado se queda.
 */

/** El curso con el que se pinta la muestra cuando la vitrina está vacía. */
export interface EjemploVitrina {
  titulo: string;
  logro: string;
  color: string;
  fecha: string;
}

export default function VitrinaCertificados({
  certificados,
  nombre,
  ejemplo = null,
}: {
  certificados: CertificadoVitrina[];
  /** Para la muestra de la vitrina vacía: el nombre del alumno. */
  nombre?: string;
  /** Para la muestra de la vitrina vacía: el curso publicado con el que se hace. */
  ejemplo?: EjemploVitrina | null;
}) {
  if (certificados.length === 0) {
    return (
      <section className={`dn-hoja${ejemplo ? " ctv-ficha" : ""}`} aria-labelledby="ctv-titulo">
        {ejemplo && (
          <div aria-hidden="true">
            <Certificado
              muestra
              nombre={nombre || "Tu nombre aquí"}
              curso={ejemplo.titulo}
              logro={ejemplo.logro}
              notaFinal={8.75}
              notaModulos={8.4}
              notaExamen={9}
              fecha={ejemplo.fecha}
              codigo="XXXXXXXXXX"
              color={ejemplo.color}
            />
          </div>
        )}
        <div className="dn-vacio">
          <h2 id="ctv-titulo" className="dn-h2">Aquí aparecerán tus certificados, con tu nombre</h2>
          <p>Cuando apruebes el examen final de un curso, su certificado se guardará aquí para siempre.</p>
          <ul className="pb-checks">
            <li>Con tu nota y un código que cualquiera puede verificar</li>
            <li>Listo para descargar en PDF cuando quieras</li>
            <li>Tuyo aunque cambies de plan</li>
          </ul>
          <Tecla href="/cursos" color="amarillo">Conseguir mi primer certificado</Tecla>
        </div>
      </section>
    );
  }

  return (
    <ul className="ctv-lista dn-pila">
      {certificados.map((c) => (
        <li key={c.codigo} className="dn-hoja ctv-ficha">
          <Link href={`/dashboard/certificados/${c.codigo}`} className="ctv-abrir" aria-label={`Ver y descargar el certificado de ${c.curso.titulo}`}>
            <Certificado
              nombre={c.nombre}
              curso={c.curso.titulo}
              logro={c.curso.logro}
              notaFinal={c.nota_final}
              notaModulos={c.nota_modulos}
              notaExamen={c.nota_examen}
              fecha={c.created_at}
              codigo={c.codigo}
              color={c.curso.color}
            />
          </Link>
          <div>
            <h2 className="dn-h2">{c.curso.titulo}</h2>
            <dl className="dn-filas ctv-datos">
              <div><dt>Nota final</dt><dd><b>{formatoNota(c.nota_final)}</b> sobre 10</dd></div>
              <div><dt>Logro</dt><dd>{c.curso.logro}</dd></div>
              <div><dt>Emitido el</dt><dd>{fechaLarga(new Date(c.created_at))}</dd></div>
              <div><dt>Código</dt><dd className="ctv-codigo">{c.codigo}</dd></div>
            </dl>
            <div className="dn-acciones">
              <Tecla href={`/dashboard/certificados/${c.codigo}`} color="amarillo">Ver y descargar en PDF</Tecla>
              <Tecla href={`/cursos/verificar/${c.codigo}`} color="blanca" className="pb-tecla-linea">Verificar</Tecla>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
