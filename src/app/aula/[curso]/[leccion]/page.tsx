import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, ArrowRight, BookOpen, CalendarCheck, Check, ClipboardCheck, Clock, Lock } from "lucide-react";
import AulaShell from "@/components/aula/AulaShell";
import Tecla from "@/components/cuaderno/Tecla";
import PantallaEstado from "@/components/aula/PantallaEstado";
import { FilasModulo } from "@/components/aula/FilasModulo";
import BotonCompletar from "@/components/aula/BotonCompletar";
import RecordarLectura from "@/components/aula/RecordarLectura";
import Bloque from "@/components/aula/Bloque";
import GlosarioPopup, { type TerminoCorto } from "@/components/aula/GlosarioPopup";
import { LeccionProvider, type DatosLeccion } from "@/components/aula/LeccionContexto";
import { buscarTermino } from "@/lib/glosario";
import { exigirAula } from "../../contexto";
import { contenidoLeccion, cursoPorSlug } from "@/lib/cursos";
import { apuntesDelAlumno } from "@/lib/cursos-cuaderno";
import { PEGATINA_CURSO } from "@/lib/cursosPegatinas";
import { examenEnCurso, fechaLarga, leccionAbierta, leccionesPendientes } from "@/lib/cursos-progreso";
import { trocear } from "@/lib/aula-bloques";

type Props = { params: Promise<{ curso: string; leccion: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { curso, leccion } = await params;
  const c = await cursoPorSlug(curso, true);
  const l = c?.modulos.flatMap((m) => m.lecciones).find((x) => x.slug === leccion);
  return { title: (l?.titulo ?? "Lección").slice(0, 48) };
}

/**
 * Una lección. **El texto solo se lee de la base de datos después de
 * comprobar que está abierta**: si el módulo sigue bloqueado, o hay un examen
 * en curso, al navegador no llega ni una línea, aunque se escriba la URL a mano.
 *
 * Arriba, el título y las paradas de su módulo; después el texto, a un ancho
 * de línea cómodo, con sus bloques (que reciben por `LeccionProvider` lo que
 * necesitan de fuera: los títulos de las lecciones y lo escrito en los
 * cuadernos); y al final, completar y seguir. Lo que se
 * ofrece al final sale de lo que al alumno LE FALTA, no del sitio que ocupa
 * la lección: quien se saltó una va a esa, no a un examen cerrado.
 */
export default async function LeccionPage({ params }: Props) {
  const { curso: slug, leccion: leccionSlug } = await params;
  const ctx = await exigirAula(slug, `/aula/${slug}/${leccionSlug}`);
  const { curso, datos, estado, sesion } = ctx;

  // Sin ritmo elegido no hay cronograma: primero la portada del aula.
  if (!datos.inscripcion) redirect(`/aula/${slug}`);

  const modulo = curso.modulos.find((m) => m.lecciones.some((l) => l.slug === leccionSlug));
  const leccion = modulo?.lecciones.find((l) => l.slug === leccionSlug);
  if (!modulo || !leccion) notFound();

  const indice = modulo.lecciones.findIndex((l) => l.id === leccion.id);

  // Con un examen empezado, el temario está cerrado hasta entregarlo.
  const enExamen = examenEnCurso(estado);
  if (enExamen !== null) {
    return (
      <AulaShell ctx={ctx} activo={{ leccion: leccionSlug }}>
        <PantallaEstado
          tono="examen"
          dibujo={PEGATINA_CURSO[slug]}
          icono={<ClipboardCheck size={44} strokeWidth={2.2} />}
          sobre="Examen en curso"
          titulo="El temario está cerrado hasta que entregues el examen"
          accion={
            <Tecla href={`/aula/${slug}/examen/${enExamen}`} color="amarillo">
              Volver al examen <ArrowRight size={18} strokeWidth={2.6} aria-hidden="true" />
            </Tecla>
          }
        >
          <p className="pb-lead pb-suave">
            Tienes empezado el {enExamen === "final" ? "examen final" : `examen del módulo ${enExamen}`}. Mientras no lo
            entregues no se abre ninguna lección. No hay límite de tiempo: tus respuestas están guardadas y puedes
            pensarlo lo que necesites.
          </p>
        </PantallaEstado>
      </AulaShell>
    );
  }

  if (!leccionAbierta(estado, leccion.id)) {
    const previo = curso.modulos.find((m) => m.orden === modulo.orden - 1);
    // A dónde ir: a lo que le toca ahora, que es lo que acaba abriendo esta lección.
    const s = estado.siguiente;
    const toca =
      s?.tipo === "leccion" ? { href: `/aula/${slug}/${s.slug}`, titulo: s.titulo }
        : s?.tipo === "examen" ? { href: `/aula/${slug}/examen/${s.moduloOrden}`, titulo: `el examen del módulo ${s.moduloOrden}` }
          : null;
    return (
      <AulaShell ctx={ctx} activo={{ leccion: leccionSlug }}>
        <PantallaEstado
          dibujo={PEGATINA_CURSO[slug]}
          icono={<Lock size={44} strokeWidth={2.2} />}
          sobre={`Módulo ${modulo.orden} · ${modulo.titulo}`}
          titulo={leccion.titulo}
          accion={
            <Tecla href={toca?.href ?? `/aula/${slug}`} color="amarillo">
              {toca ? "Seguir donde lo dejé" : "Volver al curso"} <ArrowRight size={18} strokeWidth={2.6} aria-hidden="true" />
            </Tecla>
          }
        >
          <p className="pb-lead pb-suave">
            Esta lección se abre al aprobar el examen del módulo {previo?.orden}
            {previo ? ` («${previo.titulo}»)` : ""}. Así cada módulo se apoya en el anterior, y el examen final no te
            pilla con huecos.
            {toca && <> Ahora te toca <strong>{toca.titulo}</strong>.</>}
          </p>
        </PantallaEstado>
      </AulaShell>
    );
  }

  const contenido = await contenidoLeccion(leccion.id);
  const trozos = trocear(contenido);

  // Las definiciones cortas de los términos del diccionario que enlaza esta
  // lección, para el popup: así el alumno los entiende sin salir del curso.
  // Solo los que existen y tienen página propia (si no, el «ver más» daría 404).
  const terminos: Record<string, TerminoCorto> = {};
  for (const [, slugTermino] of contenido.matchAll(/href="\/glosario\/([a-z0-9-]+)"/g)) {
    const t = buscarTermino(slugTermino);
    if (t?.extended) terminos[slugTermino] = { term: t.term, definition: t.definition };
  }
  // Lo que los bloques necesitan saber de fuera de su JSON: cómo se llaman las
  // demás lecciones (para nombrar la que repasa cada uno), si esta es la
  // primera o la última del curso (el diagnóstico) y lo que el alumno ya tiene
  // escrito en sus cuadernos, que solo se lee si la lección lleva alguno.
  const todas = [...curso.modulos].sort((a, b) => a.orden - b.orden).flatMap((m) => m.lecciones);
  const conCuaderno = trozos.some((t) => t.tipo === "bloque" && t.bloque === "cuaderno");
  const datosLeccion: DatosLeccion = {
    curso: slug,
    leccion: leccion.slug,
    lugar: todas[0]?.id === leccion.id ? "primera" : todas.at(-1)?.id === leccion.id ? "ultima" : "medio",
    titulos: Object.fromEntries(todas.map((l) => [l.slug, l.titulo])),
    apuntes: conCuaderno ? await apuntesDelAlumno(sesion.userId, curso.curso.id) : {},
  };

  const hecha = datos.completadas.has(leccion.id);
  const estadoModulo = estado.modulos.find((e) => e.modulo.id === modulo.id);

  const moduloAnterior = curso.modulos.find((m) => m.orden === modulo.orden - 1);
  const moduloSiguiente = curso.modulos.find((m) => m.orden === modulo.orden + 1);
  const anterior = modulo.lecciones[indice - 1] ?? moduloAnterior?.lecciones.at(-1);
  const siguiente = modulo.lecciones[indice + 1];
  // Las otras lecciones del módulo que siguen sin hacer.
  const faltan = leccionesPendientes(modulo, datos.completadas).filter((l) => l.id !== leccion.id);

  // Qué se ofrece al acabar. Manda lo que FALTA, no el orden: la siguiente si
  // está sin hacer; si no, la que quede pendiente del módulo; y con todas
  // hechas, el examen (o, releyendo una ya completada, la que viene detrás).
  const aLeccion = (l: { slug: string; titulo: string }, rotulo: string, etiqueta = "Seguir", completar = "Completar y seguir") =>
    ({ href: `/aula/${slug}/${l.slug}`, etiqueta, completar, rotulo, titulo: l.titulo, examen: false });
  const destino =
    siguiente && !datos.completadas.has(siguiente.id)
      ? aLeccion(siguiente, "Siguiente lección")
      : faltan.length > 0
        ? aLeccion(
            faltan[0],
            faltan.length === 1 ? "Antes del examen te queda una lección de este módulo" : `Antes del examen te quedan ${faltan.length} lecciones de este módulo`,
            "Ir a la que falta",
            "Completar e ir a la que falta",
          )
        : hecha && siguiente
          ? aLeccion(siguiente, "Siguiente lección")
          : estadoModulo?.examen.tipo === "aprobado"
            ? moduloSiguiente?.lecciones[0]
              ? { href: `/aula/${slug}/${moduloSiguiente.lecciones[0].slug}`, etiqueta: "Ir al módulo siguiente", completar: "Completar y seguir", rotulo: `Módulo aprobado · Sigue el módulo ${moduloSiguiente.orden}`, titulo: moduloSiguiente.titulo, examen: false }
              : { href: `/aula/${slug}`, etiqueta: "Volver al curso", completar: "Completar y volver al curso", rotulo: "Módulo aprobado", titulo: "Has repasado la última lección del curso", examen: false }
            : { href: `/aula/${slug}/examen/${modulo.orden}`, etiqueta: "Ir al examen", completar: "Completar e ir al examen", rotulo: "Has terminado las lecciones del módulo", titulo: `Examen del módulo ${modulo.orden}`, examen: true };

  return (
    <AulaShell ctx={ctx} activo={{ leccion: leccionSlug }}>
      <RecordarLectura clave={`${slug}-${leccion.slug}`} hecha={hecha} />
      <article>
        <header className="pb-franja pb-franja--tinta">
          <div className="pb-in au-lec-cab">
            <div>
              <p className="au-etiqueta">Módulo {modulo.orden} · {modulo.titulo}</p>
              <h1 className="dn-h1">{leccion.titulo}</h1>
              {leccion.resumen && <p className="pb-lead pb-suave">{leccion.resumen}</p>}
              <ul className="au-lec-datos">
                <li><BookOpen size={16} strokeWidth={2.4} aria-hidden="true" /> Lección {indice + 1} de {modulo.lecciones.length}</li>
                <li><Clock size={16} strokeWidth={2.4} aria-hidden="true" /> {leccion.minutos} min</li>
                {curso.curso.revisado && (
                  <li><CalendarCheck size={16} strokeWidth={2.4} aria-hidden="true" /> Revisado el {fechaLarga(new Date(curso.curso.revisado))}</li>
                )}
                {hecha && <li className="is-hecha"><Check size={16} strokeWidth={3.2} aria-hidden="true" /> Completada</li>}
              </ul>
            </div>
            {/* Las paradas del módulo. En una pantalla estrecha, en el botón «Temario». */}
            {estadoModulo && (
              <nav className="au-lec-modulo" aria-label={`Lecciones del módulo ${modulo.orden}`}>
                <p className="au-lec-modulo-titulo">En este módulo</p>
                <FilasModulo ctx={ctx} e={estadoModulo} activo={{ leccion: leccionSlug }} />
              </nav>
            )}
          </div>
        </header>

        <div className="pb-franja">
          <div className="pb-in">
            <GlosarioPopup terminos={terminos}>
              <LeccionProvider datos={datosLeccion}>
              <div className="au-cuerpo">
                {trozos.map((t, i) =>
                  t.tipo === "html" ? (
                    <div key={i} className="au-texto" dangerouslySetInnerHTML={{ __html: t.html }} />
                  ) : (
                    <Bloque key={i} bloque={t.bloque} datos={t.datos} error={t.error} esAdmin={sesion.esAdmin} />
                  ),
                )}
                {trozos.length === 0 && sesion.esAdmin && (
                  <p className="au-roto">Esta lección todavía no tiene contenido. (Solo lo ves tú, como admin.)</p>
                )}
              </div>
              </LeccionProvider>
            </GlosarioPopup>
          </div>
        </div>
      </article>

      <section className="pb-franja au-franja" aria-label="Seguir con el curso">
        <div className="pb-in">
          <div className="au-lec-fin">
            <span className="au-lec-fin-icono" aria-hidden="true">
              {destino.examen ? <ClipboardCheck size={26} strokeWidth={2.3} /> : <ArrowRight size={26} strokeWidth={2.6} />}
            </span>
            <div className="au-lec-fin-texto">
              <p className="au-sobre">{destino.rotulo}</p>
              <p className="dn-h2">{destino.titulo}</p>
            </div>
            <BotonCompletar curso={slug} leccion={leccion.slug} hecha={hecha} destino={destino.href} etiqueta={destino.etiqueta} completar={destino.completar} />
          </div>

          {/* Por dónde va el módulo: una parada por lección y, al final, su examen. */}
          <ol className="au-paradas" aria-label={`Tu avance en el módulo ${modulo.orden}`}>
            {modulo.lecciones.map((l, i) => {
              const esta = l.id === leccion.id;
              const completa = datos.completadas.has(l.id);
              return (
                <li key={l.id} className={`${completa ? "is-hecha" : ""}${esta ? " is-aqui" : ""}`}>
                  <span aria-hidden="true">{completa ? <Check size={14} strokeWidth={3.4} /> : i + 1}</span>
                  <span className="au-oculto">Lección {i + 1}{completa ? ", completada" : ""}{esta ? ", esta" : ""}</span>
                </li>
              );
            })}
            <li className={`is-examen${estadoModulo?.examen.tipo === "aprobado" ? " is-hecha" : ""}`}>
              <span aria-hidden="true"><ClipboardCheck size={14} strokeWidth={2.6} /></span>
              <span className="au-oculto">Examen del módulo{estadoModulo?.examen.tipo === "aprobado" ? ", aprobado" : ""}</span>
            </li>
          </ol>

          {anterior && (
            <p className="au-lec-anterior">
              <Link href={`/aula/${slug}/${anterior.slug}`}>
                <ArrowLeft size={17} strokeWidth={2.6} aria-hidden="true" /> <span>Lección anterior</span> {anterior.titulo}
              </Link>
            </p>
          )}
        </div>
      </section>
    </AulaShell>
  );
}
