import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowRight, ClipboardCheck, PenLine } from "lucide-react";
import AulaShell from "@/components/aula/AulaShell";
import BotonImprimir from "@/components/aula/BotonImprimir";
import PantallaEstado from "@/components/aula/PantallaEstado";
import Tecla from "@/components/cuaderno/Tecla";
import { exigirAula } from "../../contexto";
import { cursoPorSlug } from "@/lib/cursos";
import { apuntesDelAlumno, partesDelPlan } from "@/lib/cursos-cuaderno";
import { PEGATINA_CURSO } from "@/lib/cursosPegatinas";
import { examenEnCurso, fechaLarga } from "@/lib/cursos-progreso";

type Props = { params: Promise<{ curso: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { curso } = await params;
  const c = await cursoPorSlug(curso, true);
  return { title: c ? `Tu plan · ${c.curso.titulo}`.slice(0, 48) : "Tu plan" };
}

/**
 * «Tu plan»: lo que el alumno ha escrito en los cuadernos del curso, junto y
 * en el orden del temario. Es la pieza que se lleva hecha, y se puede imprimir
 * o guardar en PDF (aula.css deja en el papel solo la hoja).
 *
 * Aquí no se escribe: cada parte se escribe en su lección, donde está el
 * ejercicio que la explica, y desde aquí se va a ella.
 *
 * Tres reglas, las mismas que las de una lección:
 *  · Solo salen las partes de las lecciones ABIERTAS (`partesDelPlan`): la
 *    pregunta de un cuaderno es texto de la lección. De las demás, cuántas.
 *  · Con un examen empezado está cerrado, como el temario: el plan del alumno
 *    son sus apuntes, y en un examen no se consulta.
 *  · Un curso sin cuadernos no tiene esta página (404).
 *
 * Ojo con el slug: `plan` es una carpeta estática dentro de /aula/<curso>, así
 * que gana a `[leccion]` y ninguna lección puede llamarse así
 * (`RESERVADOS`, en scripts/subir-curso.mjs).
 */
export default async function PlanPage({ params }: Props) {
  const { curso: slug } = await params;
  const ctx = await exigirAula(slug, `/aula/${slug}/plan`);
  const { curso, datos, estado, sesion } = ctx;
  if (!datos.inscripcion) redirect(`/aula/${slug}`);

  const enExamen = examenEnCurso(estado);
  if (enExamen !== null) {
    return (
      <AulaShell ctx={ctx} activo={{ plan: true }}>
        <PantallaEstado
          tono="examen"
          dibujo={PEGATINA_CURSO[slug]}
          icono={<ClipboardCheck size={44} strokeWidth={2.2} />}
          sobre="Examen en curso"
          titulo="Tu plan está cerrado hasta que entregues el examen"
          accion={
            <Tecla href={`/aula/${slug}/examen/${enExamen}`} color="amarillo">
              Volver al examen <ArrowRight size={18} strokeWidth={2.6} aria-hidden="true" />
            </Tecla>
          }
        >
          <p className="pb-lead pb-suave">
            Tu plan son tus apuntes, y durante un examen no se consultan. No hay límite de tiempo: tus respuestas están
            guardadas y puedes pensarlo lo que necesites.
          </p>
        </PantallaEstado>
      </AulaShell>
    );
  }

  const [{ partes, porAbrir }, apuntes] = await Promise.all([
    partesDelPlan(curso, estado),
    apuntesDelAlumno(sesion.userId, curso.curso.id),
  ]);
  if (partes.length === 0 && porAbrir === 0) notFound();

  const escritas = partes.filter((p) => apuntes[p.clave]?.trim()).length;
  const total = partes.length + porAbrir;
  // Se llama como la última lección, que es la que termina la pieza (CURSOS.md § 2).
  const modulos = [...curso.modulos].sort((a, b) => a.orden - b.orden);
  const pieza = modulos.at(-1)?.lecciones.at(-1)?.titulo ?? "Tu plan";
  const siguiente = partes.find((p) => !apuntes[p.clave]?.trim());

  return (
    <AulaShell ctx={ctx} activo={{ plan: true }}>
      <section className="pb-franja pb-franja--tinta pb-franja--hero">
        <div className="pb-in">
          <header className="dn-cab">
            <div>
              <p className="au-etiqueta">Lo que te llevas hecho</p>
              <h1 className="dn-h1">{pieza}</h1>
              <p className="dn-sub">
                Lo que has ido escribiendo en los ejercicios, junto.{" "}
                <b>{escritas} de {total} {total === 1 ? "parte escrita" : "partes escritas"}</b>.
              </p>
            </div>
            <div className="dn-acciones">
              {escritas > 0 && <BotonImprimir />}
              {siguiente && (
                <Tecla href={`/aula/${slug}/${siguiente.leccion.slug}`} color={escritas > 0 ? "blanca" : "amarillo"}>
                  <PenLine size={18} strokeWidth={2.4} aria-hidden="true" /> Escribir la siguiente
                </Tecla>
              )}
            </div>
          </header>
        </div>
      </section>

      <section className="pb-franja au-franja" aria-label="Tu plan">
        <div className="pb-in">
          <article className="au-plan-hoja">
            <header className="au-plan-cab">
              <p className="au-etiqueta">{curso.curso.titulo}</p>
              <h2 className="au-plan-titulo">{pieza}</h2>
              <p className="au-plan-de">De {sesion.nombre} · {fechaLarga(new Date())}</p>
            </header>

            {modulos.map((m) => {
              const suyas = partes.filter((p) => p.modulo.orden === m.orden);
              if (suyas.length === 0) return null;
              return (
                <section key={m.id} aria-label={`Módulo ${m.orden}: ${m.titulo}`}>
                  <h3 className="au-plan-modulo"><span>Módulo {m.orden}</span>{m.titulo}</h3>
                  {suyas.map((p) => {
                    const texto = apuntes[p.clave]?.trim();
                    const href = `/aula/${slug}/${p.leccion.slug}`;
                    return (
                      <div key={p.clave} className="au-plan-parte">
                        <h4 className="au-plan-pregunta">{p.titulo}</h4>
                        {texto ? (
                          <>
                            <p className="au-plan-texto">{texto}</p>
                            <p className="au-plan-donde">
                              Se cambia en su lección: <Link href={href}>{p.leccion.titulo}</Link>
                            </p>
                          </>
                        ) : (
                          <p className="au-plan-vacia">
                            <span>Sin escribir todavía.</span>
                            <Tecla href={href} color="blanca" tamano="peq">
                              Ir a su lección <ArrowRight size={14} strokeWidth={2.6} aria-hidden="true" />
                            </Tecla>
                          </p>
                        )}
                      </div>
                    );
                  })}
                </section>
              );
            })}

            {porAbrir > 0 && (
              <p className="au-plan-queda">
                {porAbrir === 1 ? "Te queda 1 parte" : `Te quedan ${porAbrir} partes`} en lecciones que todavía no has abierto.
              </p>
            )}
          </article>
        </div>
      </section>
    </AulaShell>
  );
}
