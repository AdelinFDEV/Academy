import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import AulaShell from "@/components/aula/AulaShell";
import BotonRehacer from "@/components/aula/BotonRehacer";
import { FilasCierre, FilasModulo } from "@/components/aula/FilasModulo";
import RitmoSelector from "@/components/aula/RitmoSelector";
import Tecla from "@/components/cuaderno/Tecla";
import DisclaimerRiesgo from "@/components/DisclaimerRiesgo";
import { exigirAula } from "../contexto";
import { cursoPorSlug } from "@/lib/cursos";
import { cronograma, duracion, fechaLarga, formatoNota, minutosTotales } from "@/lib/cursos-progreso";

type Props = { params: Promise<{ curso: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { curso } = await params;
  const c = await cursoPorSlug(curso, true);
  return { title: c ? `Aula · ${c.curso.titulo}`.slice(0, 48) : "Aula" };
}

/**
 * La portada del curso para el alumno. La primera vez, elegir el ritmo. Desde
 * ahí, arriba lo que toca ahora y cuánto lleva, con su plan (cuánto le queda,
 * si va por delante o por detrás y cuándo terminará a este paso), y debajo el
 * temario entero: cada módulo con su nota o su fecha prevista, y sus filas.
 */
export default async function AulaCursoPage({ params }: Props) {
  const { curso: slug } = await params;
  const ctx = await exigirAula(slug, `/aula/${slug}`);
  const { curso, datos, estado, sesion } = ctx;
  const total = minutosTotales(curso.modulos);

  if (!datos.inscripcion) {
    return (
      <AulaShell ctx={ctx} activo={{ inicio: true }}>
        <section className="pb-franja pb-franja--tinta">
          <div className="pb-in">
            <p className="au-sobre">{curso.curso.titulo}</p>
            <h1 className="dn-h1">¿A qué <span className="pb-color">ritmo</span> quieres hacer el curso?</h1>
            <p className="pb-lead pb-suave">
              {curso.modulos.length} módulos, {estado.leccionesTotales} lecciones y {duracion(total)} en total, exámenes
              incluidos. Elige cuántas horas a la semana le dedicas y te armamos un cronograma. Si te adelantas o te
              retrasas, se recalcula solo.
            </p>
          </div>
        </section>
        <section className="pb-franja pb-franja--lila">
          <div className="pb-in"><RitmoSelector curso={slug} minutosTotales={total} /></div>
        </section>
      </AulaShell>
    );
  }

  const plan = cronograma(curso.modulos, datos.completadas, estado, {
    inicio: datos.inscripcion.created_at,
    minutosSemana: datos.inscripcion.minutos_semana,
  });
  const s = estado.siguiente;
  // Con certificado pero sin el final aprobado en los intentos: lo está
  // REHACIENDO para mejorar la nota (api/cursos/rehacer borra los intentos y
  // conserva el certificado). Entonces se le guía como a quien empieza.
  const rehaciendo = !!datos.certificado && estado.final.tipo !== "aprobado" && !sesion.esAdmin;
  const terminado = !!datos.certificado && !rehaciendo;
  const desfase = plan.desfaseDias;

  const continuar =
    s?.tipo === "leccion" ? { href: `/aula/${slug}/${s.slug}`, titulo: s.titulo, donde: `Módulo ${s.moduloOrden}` }
      : s?.tipo === "examen" ? { href: `/aula/${slug}/examen/${s.moduloOrden}`, titulo: `Examen: ${s.titulo}`, donde: `Módulo ${s.moduloOrden}` }
        : s?.tipo === "final" ? { href: `/aula/${slug}/examen/final`, titulo: "Examen final", donde: "Último paso" }
          : null;
  const situacion = rehaciendo ? "Rehaciendo el curso" : estado.leccionesHechas === 0 ? "Todo listo para empezar" : "Sigue donde lo dejaste";

  const examenesTotales = estado.modulos.length + 1;
  const examenesAprobados =
    estado.modulos.filter((m) => m.examen.tipo === "aprobado").length + (estado.final.tipo === "aprobado" ? 1 : 0);

  return (
    <AulaShell ctx={ctx} activo={{ inicio: true }}>
      <section className="pb-franja pb-franja--tinta">
        <div className="pb-in">
          <div className="au-hero">
            <h1 className="dn-h1 au-hero-titulo">{curso.curso.titulo}</h1>
            <div className="au-hero-paso">
              {terminado && datos.certificado ? (
                <>
                  <p className="au-sobre">Curso terminado</p>
                  <p className="au-hero-siguiente">Tu certificado y el logro «{curso.curso.logro}» ya son tuyos</p>
                  <Tecla href={`/aula/${slug}/certificado`} color="amarillo">
                    Ver mi certificado <ArrowRight size={20} strokeWidth={2.6} aria-hidden="true" />
                  </Tecla>
                </>
              ) : continuar ? (
                <>
                  <p className="au-sobre">{situacion} · {continuar.donde}</p>
                  <p className="au-hero-siguiente">{continuar.titulo}</p>
                  <Tecla href={continuar.href} color="amarillo">
                    {estado.leccionesHechas === 0 ? "Empezar" : "Continuar"} <ArrowRight size={20} strokeWidth={2.6} aria-hidden="true" />
                  </Tecla>
                </>
              ) : (
                <p className="au-sobre">{situacion}</p>
              )}
              {rehaciendo && datos.certificado && (
                <p className="au-hero-nota">
                  Tu certificado sigue vigente con su nota actual ({formatoNota(datos.certificado.nota_final)}). Cuando
                  apruebes de nuevo el examen final, se actualizará con la nueva nota, aunque sea más baja, y conservará
                  el mismo código.
                </p>
              )}
            </div>

            <div className="au-hero-avance">
              <span className="dn-rotulo">{terminado ? "Nota final" : "Completado"}</span>
              <strong className="dn-numero dn-numero--grande">
                {terminado && datos.certificado ? formatoNota(datos.certificado.nota_final) : `${estado.porcentaje} %`}
              </strong>
              <span className="dn-barra" role="img" aria-label={`${estado.porcentaje} % del curso completado`}>
                <i style={{ width: `${estado.porcentaje}%` }} />
              </span>
              <span className="dn-detalle">
                {estado.leccionesHechas} de {estado.leccionesTotales} lecciones · {examenesAprobados} de {examenesTotales} exámenes aprobados
              </span>
            </div>
          </div>

          {!terminado && (
            <ul className="dn-cifras au-ritmo-cifras" aria-label="Tu ritmo">
              <li><span className="dn-rotulo">Te quedan</span><strong className="dn-numero">{duracion(plan.minutosRestantes)}</strong></li>
              <li>
                <span className="dn-rotulo">{desfase === 0 ? "Con tu plan" : desfase > 0 ? "Por delante de tu plan" : "Por detrás de tu plan"}</span>
                <strong className="dn-numero">{desfase === 0 ? "Al día" : `${Math.abs(desfase)} ${Math.abs(desfase) === 1 ? "día" : "días"}`}</strong>
              </li>
              <li><span className="dn-rotulo">Tu ritmo a la semana</span><strong className="dn-numero">{duracion(datos.inscripcion.minutos_semana)}</strong></li>
              <li><span className="dn-rotulo">A este paso terminas el</span><strong className="dn-numero">{fechaLarga(plan.finEstimado)}</strong></li>
            </ul>
          )}
        </div>
      </section>

      <section className="pb-franja" aria-labelledby="au-temario">
        <div className="pb-in">
          <h2 id="au-temario" className="pb-h2">Temario</h2>
          <p className="dn-sub">
            Empezaste el {fechaLarga(new Date(datos.inscripcion.created_at))}. A tu ritmo, el plan termina el {fechaLarga(plan.finPlaneado)}.
          </p>
          {estado.modulos.map((e) => {
            const { modulo, desbloqueado, hechas, examen } = e;
            const hito = plan.hitos.find((h) => h.moduloOrden === modulo.orden);
            return (
              <section key={modulo.id} className="au-modulo" aria-labelledby={`au-modulo-${modulo.orden}`}>
                <div>
                  <p className="au-modulo-num">Módulo {modulo.orden}</p>
                  <h3 id={`au-modulo-${modulo.orden}`} className="dn-h2">{modulo.titulo}</h3>
                  {modulo.descripcion && <p className="dn-sub">{modulo.descripcion}</p>}
                  <p className="au-modulo-estado">
                    {examen.tipo === "aprobado" ? (
                      <span className="dn-chip dn-chip--sube">Aprobado con un {formatoNota(examen.nota)}</span>
                    ) : (
                      <>
                        <span className="dn-chip">{desbloqueado ? `${hechas} de ${modulo.lecciones.length} lecciones` : "Bloqueado"}</span>
                        {hito && <span>Previsto para el {fechaLarga(hito.fecha)}</span>}
                      </>
                    )}
                  </p>
                </div>
                <FilasModulo ctx={ctx} e={e} activo={{ inicio: true }} />
              </section>
            );
          })}
          <section className="au-modulo" aria-labelledby="au-cierre">
            <div>
              <p className="au-modulo-num">Para terminar</p>
              <h3 id="au-cierre" className="dn-h2">Examen final y certificado</h3>
              <p className="dn-sub">
                Al aprobarlo ganas el logro «{curso.curso.logro}». La nota del certificado es un 40 % la media de los
                módulos y un 60 % el examen final.
              </p>
              <p className="au-modulo-estado">
                {datos.certificado
                  ? <span className="dn-chip dn-chip--sube">Nota final: {formatoNota(datos.certificado.nota_final)}</span>
                  : <span>Previsto para el {fechaLarga(plan.finPlaneado)}</span>}
              </p>
            </div>
            <FilasCierre ctx={ctx} activo={{ inicio: true }} />
          </section>
        </div>
      </section>

      <section className="pb-franja pb-franja--lila">
        <div className="pb-in dn-pila">
          {terminado && datos.certificado && (
            <BotonRehacer curso={slug} notaActual={formatoNota(datos.certificado.nota_final)} />
          )}
          <details className="dn-hoja au-cambiar">
            <summary>
              <span className="dn-h3">Cambiar mi ritmo</span>
              <span className="dn-detalle">Ahora, {duracion(datos.inscripcion.minutos_semana)} a la semana</span>
            </summary>
            <RitmoSelector curso={slug} minutosTotales={plan.minutosRestantes} actual={datos.inscripcion.minutos_semana} textoBoton="Guardar el nuevo ritmo" />
          </details>
          <DisclaimerRiesgo variante={curso.curso.aviso} />
        </div>
      </section>
    </AulaShell>
  );
}
