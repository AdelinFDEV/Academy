import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, Award, CalendarCheck, Check, ChevronDown, Clock, FileText, Gauge, Lock, TrendingDown, TrendingUp } from "lucide-react";
import AulaShell from "@/components/aula/AulaShell";
import BotonRehacer from "@/components/aula/BotonRehacer";
import { FilasCierre, FilasModulo } from "@/components/aula/FilasModulo";
import RitmoSelector from "@/components/aula/RitmoSelector";
import Tecla from "@/components/cuaderno/Tecla";
import DisclaimerRiesgo from "@/components/DisclaimerRiesgo";
import { exigirAula } from "../contexto";
import { cursoPorSlug } from "@/lib/cursos";
import { tienePlan } from "@/lib/cursos-cuaderno";
import { PEGATINA_CURSO } from "@/lib/cursosPegatinas";
import { cronograma, duracion, examenEnCurso, fechaLarga, fechaYHora, formatoNota, minutosTotales } from "@/lib/cursos-progreso";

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
 * temario: una tarjeta por módulo, con su color según el estado (el que toca,
 * en el color del curso y abierto; los aprobados, en verde; los cerrados, en
 * gris), que se despliega para ver sus lecciones. En los cursos con cuadernos,
 * encima del temario, la entrada a «Tu plan».
 *
 * El botón principal nunca lleva a un callejón: con un examen en curso, vuelve
 * a él; con uno suspendido y en espera, dice cuándo se puede repetir y lleva a
 * lo que conviene repasar.
 */
export default async function AulaCursoPage({ params }: Props) {
  const { curso: slug } = await params;
  const ctx = await exigirAula(slug, `/aula/${slug}`);
  const { curso, datos, estado, sesion } = ctx;
  const total = minutosTotales(curso.modulos);
  const pegatina = PEGATINA_CURSO[slug];

  if (!datos.inscripcion) {
    return (
      <AulaShell ctx={ctx} activo={{ inicio: true }}>
        <section className="pb-franja pb-franja--tinta">
          <div className="pb-in au-bienvenida">
            <div>
              <p className="au-etiqueta">{curso.curso.titulo}</p>
              <h1 className="dn-h1">¿A qué <span className="au-color">ritmo</span> quieres hacer el curso?</h1>
              <p className="pb-lead pb-suave">
                {curso.modulos.length} módulos, {estado.leccionesTotales} lecciones y {duracion(total)} en total, exámenes
                incluidos. Elige cuántas horas a la semana le dedicas y te armamos un cronograma. Si te adelantas o te
                retrasas, se recalcula solo.
              </p>
            </div>
            {pegatina && (
              <div className="au-bienvenida-dibujo" aria-hidden="true">
                <Image src={pegatina} alt="" width={330} height={330} sizes="240px" className="au-pegatina" draggable={false} priority />
              </div>
            )}
          </div>
        </section>
        <section className="pb-franja au-franja">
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
  const enExamen = examenEnCurso(estado);

  // El examen que toca, si está suspendido y en espera: no hay nada que «continuar».
  const examenQueToca =
    s?.tipo === "examen" ? estado.modulos.find((e) => e.modulo.orden === s.moduloOrden)?.examen
      : s?.tipo === "final" ? estado.final : undefined;
  const enEspera = examenQueToca?.tipo === "espera" ? examenQueToca : null;

  const situacion = rehaciendo ? "Rehaciendo el curso" : estado.leccionesHechas === 0 ? "Todo listo para empezar" : "Sigue donde lo dejaste";
  const continuar =
    enExamen !== null
      ? {
          href: `/aula/${slug}/examen/${enExamen}`,
          sobre: "Examen en curso · el temario está cerrado hasta que lo entregues",
          titulo: enExamen === "final" ? "Examen final" : `Examen del módulo ${enExamen}`,
          boton: "Volver al examen",
        }
      : s?.tipo === "leccion"
        ? { href: `/aula/${slug}/${s.slug}`, sobre: `${situacion} · Módulo ${s.moduloOrden}`, titulo: s.titulo, boton: estado.leccionesHechas === 0 ? "Empezar" : "Continuar" }
        : s?.tipo === "examen" || s?.tipo === "final"
          ? {
              href: `/aula/${slug}/examen/${s.tipo === "final" ? "final" : s.moduloOrden}`,
              sobre: enEspera
                ? `Examen suspendido · ${s.tipo === "final" ? "Último paso" : `Módulo ${s.moduloOrden}`}`
                : `${situacion} · ${s.tipo === "final" ? "Último paso" : `Módulo ${s.moduloOrden}`}`,
              titulo: enEspera
                ? `Podrás repetirlo el ${fechaYHora(enEspera.disponibleEn)}`
                : s.tipo === "final" ? "Examen final" : `Examen: ${s.titulo}`,
              boton: enEspera ? "Ver qué repasar" : "Continuar",
            }
          : null;

  // «Tu plan»: solo en los cursos que llevan cuadernos. Se llama como la
  // última lección, que es la que termina la pieza (CURSOS.md § 2).
  const conPlan = await tienePlan(curso);
  const pieza = [...curso.modulos].sort((a, b) => a.orden - b.orden).at(-1)?.lecciones.at(-1)?.titulo ?? "Tu plan";

  const examenesTotales = estado.modulos.length + 1;
  const examenesAprobados =
    estado.modulos.filter((m) => m.examen.tipo === "aprobado").length + (estado.final.tipo === "aprobado" ? 1 : 0);
  // El módulo que se enseña desplegado: el de lo que toca ahora.
  const moduloAbierto = s?.tipo === "leccion" || s?.tipo === "examen" ? s.moduloOrden : null;

  return (
    <AulaShell ctx={ctx} activo={{ inicio: true }}>
      <section className="pb-franja pb-franja--tinta">
        <div className="pb-in">
          <div className="au-hero">
            <div className="au-hero-paso">
              <h1 className="dn-h1 au-hero-titulo">{curso.curso.titulo}</h1>
              {terminado && datos.certificado ? (
                <>
                  <p className="au-sobre">Curso terminado</p>
                  <p className="au-hero-siguiente">Tu certificado y el logro «{curso.curso.logro}» ya son tuyos</p>
                  <Tecla href={`/aula/${slug}/certificado`} color="amarillo" tamano="grande">
                    Ver mi certificado <ArrowRight size={20} strokeWidth={2.6} aria-hidden="true" />
                  </Tecla>
                </>
              ) : continuar ? (
                <>
                  <p className="au-sobre">{continuar.sobre}</p>
                  <p className="au-hero-siguiente">{continuar.titulo}</p>
                  <Tecla href={continuar.href} color="amarillo" tamano="grande">
                    {continuar.boton} <ArrowRight size={20} strokeWidth={2.6} aria-hidden="true" />
                  </Tecla>
                  {enEspera && enExamen === null && <p className="au-hero-nota">La hora es la peninsular española. Mientras tanto, repasa las lecciones que fallaste.</p>}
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

            <div className={`au-tarjeta-nota au-hero-avance${pegatina ? " au-hero-avance--dibujo" : ""}`}>
              {pegatina && <Image src={pegatina} alt="" width={330} height={330} sizes="190px" className="au-pegatina" draggable={false} priority />}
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
            <ul className="au-fichas" aria-label="Tu ritmo">
              <li>
                <span className="au-ficha-icono" aria-hidden="true"><Clock size={20} strokeWidth={2.4} /></span>
                <span className="dn-rotulo">Te quedan</span>
                <strong className="dn-numero">{duracion(plan.minutosRestantes)}</strong>
              </li>
              <li>
                <span className="au-ficha-icono" aria-hidden="true">
                  {desfase < 0 ? <TrendingDown size={20} strokeWidth={2.4} /> : <TrendingUp size={20} strokeWidth={2.4} />}
                </span>
                <span className="dn-rotulo">{desfase === 0 ? "Con tu plan" : desfase > 0 ? "Por delante de tu plan" : "Por detrás de tu plan"}</span>
                <strong className="dn-numero">{desfase === 0 ? "Al día" : `${Math.abs(desfase)} ${Math.abs(desfase) === 1 ? "día" : "días"}`}</strong>
              </li>
              <li>
                <span className="au-ficha-icono" aria-hidden="true"><Gauge size={20} strokeWidth={2.4} /></span>
                <span className="dn-rotulo">Tu ritmo a la semana</span>
                <strong className="dn-numero">{duracion(datos.inscripcion.minutos_semana)}</strong>
              </li>
              <li>
                <span className="au-ficha-icono" aria-hidden="true"><CalendarCheck size={20} strokeWidth={2.4} /></span>
                <span className="dn-rotulo">A este paso terminas el</span>
                <strong className="dn-numero">{fechaLarga(plan.finEstimado)}</strong>
              </li>
            </ul>
          )}
        </div>
      </section>

      <section className="pb-franja au-franja" aria-labelledby="au-temario">
        <div className="pb-in">
          <h2 id="au-temario" className="pb-h2">Temario</h2>
          <p className="dn-sub">
            {enExamen !== null
              ? "Cerrado mientras haces el examen: se vuelve a abrir en cuanto lo entregues."
              : <>Empezaste el {fechaLarga(new Date(datos.inscripcion.created_at))}. A tu ritmo, el plan termina el {fechaLarga(plan.finPlaneado)}.</>}
          </p>
          {conPlan && enExamen === null && (
            <div className="au-lec-fin au-plan-entrada">
              <span className="au-lec-fin-icono" aria-hidden="true"><FileText size={26} strokeWidth={2.3} /></span>
              <div className="au-lec-fin-texto">
                <p className="au-sobre">Lo que te llevas hecho</p>
                <p className="dn-h2">{pieza}</p>
              </div>
              <Tecla href={`/aula/${slug}/plan`} color="blanca">
                Ver tu plan <ArrowRight size={18} strokeWidth={2.6} aria-hidden="true" />
              </Tecla>
            </div>
          )}
          <div className="au-modulos">
            {estado.modulos.map((e) => {
              const { modulo, desbloqueado, hechas, examen } = e;
              const hito = plan.hitos.find((h) => h.moduloOrden === modulo.orden);
              const aprobado = examen.tipo === "aprobado";
              const ahora = moduloAbierto === modulo.orden && !terminado;
              const tono = aprobado ? "hecho" : !desbloqueado ? "cerrado" : ahora ? "ahora" : "abierto";
              return (
                <details key={modulo.id} className={`au-mod is-${tono}`} open={ahora}>
                  <summary>
                    <span className="au-mod-marca" aria-hidden="true">
                      {aprobado ? <Check size={20} strokeWidth={3.2} /> : !desbloqueado ? <Lock size={18} strokeWidth={2.5} /> : modulo.orden}
                    </span>
                    <span className="au-mod-nombre">
                      <span className="au-mod-num">Módulo {modulo.orden}</span>
                      <span className="au-mod-titulo" role="heading" aria-level={3}>{modulo.titulo}</span>
                    </span>
                    <span className="au-mod-estado">
                      {aprobado ? `Aprobado con un ${formatoNota(examen.nota)}` : !desbloqueado ? "Bloqueado" : `${hechas} de ${modulo.lecciones.length} lecciones`}
                    </span>
                    <ChevronDown className="au-mod-flecha" size={22} strokeWidth={2.6} aria-hidden="true" />
                  </summary>
                  <div className="au-mod-cuerpo">
                    <div className="au-mod-info">
                      {modulo.descripcion && <p>{modulo.descripcion}</p>}
                      {!aprobado && hito && <p className="au-mod-fecha"><CalendarCheck size={16} strokeWidth={2.4} aria-hidden="true" /> Previsto para el {fechaLarga(hito.fecha)}</p>}
                      {!desbloqueado && <p className="au-mod-fecha"><Lock size={15} strokeWidth={2.5} aria-hidden="true" /> Se abre al aprobar el examen del módulo {modulo.orden - 1}</p>}
                    </div>
                    <FilasModulo ctx={ctx} e={e} activo={{ inicio: true }} />
                  </div>
                </details>
              );
            })}

            <details className={`au-mod ${datos.certificado && !rehaciendo ? "is-hecho" : "is-meta"}`} open={s?.tipo === "final" || terminado}>
              <summary>
                <span className="au-mod-marca" aria-hidden="true">
                  {datos.certificado && !rehaciendo ? <Check size={20} strokeWidth={3.2} /> : <Award size={20} strokeWidth={2.4} />}
                </span>
                <span className="au-mod-nombre">
                  <span className="au-mod-num">Para terminar</span>
                  <span className="au-mod-titulo" role="heading" aria-level={3}>Examen final y certificado</span>
                </span>
                <span className="au-mod-estado">
                  {datos.certificado ? `Nota final: ${formatoNota(datos.certificado.nota_final)}` : `Logro «${curso.curso.logro}»`}
                </span>
                <ChevronDown className="au-mod-flecha" size={22} strokeWidth={2.6} aria-hidden="true" />
              </summary>
              <div className="au-mod-cuerpo">
                <div className="au-mod-info">
                  <p>
                    Al aprobarlo ganas el logro «{curso.curso.logro}». La nota del certificado es un 40 % la media de los
                    módulos y un 60 % el examen final.
                  </p>
                  {!datos.certificado && <p className="au-mod-fecha"><CalendarCheck size={16} strokeWidth={2.4} aria-hidden="true" /> Previsto para el {fechaLarga(plan.finPlaneado)}</p>}
                </div>
                <FilasCierre ctx={ctx} activo={{ inicio: true }} />
              </div>
            </details>
          </div>
        </div>
      </section>

      <section className="pb-franja pb-franja--lila">
        <div className="pb-in dn-pila">
          {terminado && datos.certificado && (
            <BotonRehacer curso={slug} notaActual={formatoNota(datos.certificado.nota_final)} />
          )}
          {/* Con el curso terminado no hay ritmo que cambiar: no queda nada por hacer. */}
          {!terminado && (
            <details className="dn-hoja au-cambiar">
              <summary>
                <span className="dn-h3">Cambiar mi ritmo</span>
                <span className="dn-detalle">Ahora, {duracion(datos.inscripcion.minutos_semana)} a la semana</span>
              </summary>
              <RitmoSelector curso={slug} minutosTotales={plan.minutosRestantes} actual={datos.inscripcion.minutos_semana} textoBoton="Guardar el nuevo ritmo" />
            </details>
          )}
          <DisclaimerRiesgo variante={curso.curso.aviso} />
        </div>
      </section>
    </AulaShell>
  );
}
