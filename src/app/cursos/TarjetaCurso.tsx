import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Tecla from "@/components/cuaderno/Tecla";
import type { Curso, CursoResumen } from "@/lib/cursos";
import { duracion, formatoNota } from "@/lib/cursos-progreso";
import PortadaCurso from "./PortadaCurso";

/**
 * La tarjeta de un curso en el catálogo (/cursos), en el diseño de las páginas
 * públicas (24-12-2026, ESTILO-PUBLICO.md). El mismo formato para todos los
 * cursos (CURSOS.md §4), de arriba abajo:
 *
 *  1. Su portada (lo único que se conserva del estilo anterior), con el nivel
 *     encima: el dibujo va siempre a la derecha y la izquierda queda libre.
 *     En el móvil la portada es una miniatura y el nivel va sobre el título.
 *  2. El título, que enlaza a la ficha, y lo que se aprende (su subtítulo).
 *  3. Solo con sesión y algo hecho: por dónde va el alumno, o su nota.
 *  4. Módulos, lecciones y horas, separados por una línea.
 *  5. «Ver el temario», o la tecla del aula para quien es Premium.
 *
 * **Toda la tarjeta lleva a la ficha** (`/cursos/<slug>`): el enlace del
 * título se estira por encima (`::after`). Lo que además se puede pulsar (la
 * tecla del aula de quien es Premium, «Ver tu certificado») queda por delante.
 *
 * Todo sale de los datos (`page.tsx` los lee): ni una cifra escrita a mano.
 * Los estilos, en catalogo.css (prefijo `cat-`).
 */

export type Avance =
  | { tipo: "nuevo" }
  | { tipo: "empezado"; porcentaje: number; hechas: number; total: number; siguiente: string | null }
  | { tipo: "aprobado"; nota: number };

/** La tecla que abre el aula: solo para quien es Premium, que puede entrar. */
const ENTRAR: Record<Avance["tipo"], string> = {
  nuevo: "Empezar el curso",
  empezado: "Continuar el curso",
  aprobado: "Entrar al curso",
};

export default function TarjetaCurso({
  curso,
  resumen,
  reciente,
  paraEmpezar = false,
  esPremium,
  avance,
}: {
  /** Solo lo que pinta: vale un `Curso` entero o su resumen del catálogo. */
  curso: Pick<Curso, "slug" | "titulo" | "subtitulo" | "nivel" | "color">;
  resumen: CursoResumen;
  /** El último publicado, si hay más de uno: lleva su etiqueta. */
  reciente: boolean;
  /** El curso por el que se recomienda empezar a quien llega de cero. */
  paraEmpezar?: boolean;
  /** Quien mira puede entrar al aula. */
  esPremium: boolean;
  avance: Avance;
}) {
  const porcentaje = avance.tipo === "aprobado" ? 100 : avance.tipo === "empezado" ? avance.porcentaje : 0;

  return (
    <article className="cat-curso" style={{ "--c": curso.color } as React.CSSProperties}>
      <div className="cat-curso-portada">
        <PortadaCurso
          slug={curso.slug}
          titulo={curso.titulo}
          sizes="(max-width: 719px) 240px, (max-width: 1023px) 50vw, (min-width: 2400px) 620px, (min-width: 1600px) 500px, 400px"
        />
      </div>
      {/* Fuera de la portada: en el ordenador van sobre ella y en el móvil, donde
          la portada es una miniatura, encima del título (catalogo.css). */}
      <p className="cat-curso-etiquetas">
        <span className="pb-etiqueta"><span className="sr-only">Nivel </span>{curso.nivel}</span>
        {avance.tipo === "aprobado" && <span className="pb-etiqueta pb-etiqueta--gratis">Aprobado</span>}
        {avance.tipo === "empezado" && <span className="pb-etiqueta pb-etiqueta--amarilla">En curso</span>}
        {reciente && avance.tipo === "nuevo" && <span className="pb-etiqueta pb-etiqueta--amarilla">El más reciente</span>}
        {paraEmpezar && avance.tipo === "nuevo" && <span className="pb-etiqueta pb-etiqueta--amarilla">Empieza por aquí</span>}
      </p>

      <div className="cat-curso-cuerpo">
        <h3 className="cat-curso-titulo">
          <Link href={`/cursos/${curso.slug}`}>{curso.titulo}</Link>
        </h3>
        {curso.subtitulo && <p className="cat-curso-sub">{curso.subtitulo}</p>}

        {avance.tipo !== "nuevo" && (
          <div className="cat-avance">
            <p className="cat-avance-fila">
              <strong>
                {avance.tipo === "aprobado"
                  ? `Aprobado con un ${formatoNota(avance.nota)}`
                  : `${avance.hechas} de ${avance.total} lecciones`}
              </strong>
              <span>{porcentaje} %</span>
            </p>
            <span
              className="cat-barra"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={porcentaje}
              aria-label={`Progreso en ${curso.titulo}`}
            >
              <i style={{ width: `${porcentaje}%` }} />
            </span>
            {avance.tipo === "aprobado" ? (
              /* Lo ganado se ve siempre, también si se dejó Premium (CURSOS.md §9). */
              <p className="cat-avance-pie">
                <Link href="/dashboard/certificados" className="cat-avance-enlace">Ver tu certificado</Link>
              </p>
            ) : (
              avance.siguiente && <p className="cat-avance-pie">Siguiente: <b>{avance.siguiente}</b></p>
            )}
          </div>
        )}

        <ul className="cat-curso-datos">
          <li><b>{resumen.modulos}</b> {resumen.modulos === 1 ? "módulo" : "módulos"}</li>
          <li><b>{resumen.lecciones}</b> {resumen.lecciones === 1 ? "lección" : "lecciones"}</li>
          {/* Solo las lecciones: la ficha suma además lo que duran los exámenes. */}
          {resumen.minutos > 0 && <li><b>{duracion(resumen.minutos)}</b></li>}
        </ul>

        {/* Que se note que la tarjeta se abre: toda ella lleva a la ficha, y esto
            lo dice (27-12-2026). No es otro enlace: el del título ya la cubre. */}
        {!esPremium && (
          <p className="cat-curso-ver" aria-hidden="true">
            Ver el temario <ArrowRight size={18} strokeWidth={2.8} />
          </p>
        )}

        {/* Quien ya es Premium entra al aula desde aquí, sin pasar por la ficha. */}
        {esPremium && (
          <Tecla
            href={`/aula/${curso.slug}`}
            color={avance.tipo === "empezado" ? "amarillo" : "blanca"}
            tamano="peq"
            ancho
            className={avance.tipo === "empezado" ? "cat-curso-entrar" : "cat-curso-entrar pb-tecla-linea"}
          >
            {ENTRAR[avance.tipo]}
          </Tecla>
        )}
      </div>
    </article>
  );
}
