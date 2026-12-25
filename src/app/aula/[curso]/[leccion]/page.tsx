import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { Check, Lock } from "lucide-react";
import AulaShell from "@/components/aula/AulaShell";
import Tecla from "@/components/cuaderno/Tecla";
import PantallaEstado from "@/components/aula/PantallaEstado";
import { FilasModulo } from "@/components/aula/FilasModulo";
import BotonCompletar from "@/components/aula/BotonCompletar";
import Bloque from "@/components/aula/Bloque";
import GlosarioPopup, { type TerminoCorto } from "@/components/aula/GlosarioPopup";
import { buscarTermino } from "@/lib/glosario";
import { exigirAula } from "../../contexto";
import { contenidoLeccion, cursoPorSlug } from "@/lib/cursos";
import { leccionAbierta, fechaLarga } from "@/lib/cursos-progreso";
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
 * comprobar que está abierta**: si el módulo sigue bloqueado, al navegador no
 * llega ni una línea, aunque se escriba la URL a mano.
 *
 * Arriba, el título y las paradas de su módulo; después el texto, a un ancho
 * de línea cómodo, con sus bloques; y al final, completar y seguir.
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

  if (!leccionAbierta(estado, leccion.id)) {
    const previo = curso.modulos.find((m) => m.orden === modulo.orden - 1);
    return (
      <AulaShell ctx={ctx} activo={{ leccion: leccionSlug }}>
        <PantallaEstado
          icono={<Lock size={20} strokeWidth={2.4} aria-hidden="true" />}
          sobre={`Módulo ${modulo.orden}: ${modulo.titulo}`}
          titulo={leccion.titulo}
          accion={previo && (
            <Tecla href={`/aula/${slug}/examen/${previo.orden}`} color="amarillo">Ir al examen del módulo {previo.orden}</Tecla>
          )}
        >
          Esta lección se abre al aprobar el examen del módulo {previo?.orden}
          {previo ? ` («${previo.titulo}»)` : ""}. Así cada módulo se apoya en el anterior, y el examen final no te
          pilla con huecos.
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
  const hecha = datos.completadas.has(leccion.id);

  const anterior = modulo.lecciones[indice - 1];
  const siguiente = modulo.lecciones[indice + 1];
  const destino = siguiente
    ? { href: `/aula/${slug}/${siguiente.slug}`, etiqueta: "Seguir", rotulo: "Siguiente lección", titulo: siguiente.titulo }
    : { href: `/aula/${slug}/examen/${modulo.orden}`, etiqueta: "Ir al examen", rotulo: "Has terminado las lecciones del módulo", titulo: `Examen del módulo ${modulo.orden}` };
  const estadoModulo = estado.modulos.find((e) => e.modulo.id === modulo.id);

  return (
    <AulaShell ctx={ctx} activo={{ leccion: leccionSlug }}>
      <article>
        <header className="pb-franja pb-franja--tinta">
          <div className="pb-in au-lec-cab">
            <div>
              <p className="au-sobre">Módulo {modulo.orden}: {modulo.titulo}</p>
              <h1 className="dn-h1">{leccion.titulo}</h1>
              {leccion.resumen && <p className="pb-lead pb-suave">{leccion.resumen}</p>}
              <ul className="au-lec-datos">
                <li>Lección {indice + 1} de {modulo.lecciones.length}</li>
                <li>{leccion.minutos} min</li>
                {curso.curso.revisado && <li>Revisado el {fechaLarga(new Date(curso.curso.revisado))}</li>}
                {hecha && <li className="is-hecha"><Check size={16} strokeWidth={3.2} aria-hidden="true" /> Completada</li>}
              </ul>
            </div>
            {/* Las paradas del módulo. En una pantalla estrecha, en el botón «Temario». */}
            {estadoModulo && (
              <nav className="au-lec-modulo" aria-label={`Lecciones del módulo ${modulo.orden}`}>
                <FilasModulo ctx={ctx} e={estadoModulo} activo={{ leccion: leccionSlug }} />
              </nav>
            )}
          </div>
        </header>

        <div className="pb-franja">
          <div className="pb-in">
            <GlosarioPopup terminos={terminos}>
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
            </GlosarioPopup>
          </div>
        </div>
      </article>

      <section className="pb-franja pb-franja--lila" aria-label="Seguir con el curso">
        <div className="pb-in">
          <div className="au-lec-fin">
            <div>
              <p className="au-sobre">{destino.rotulo}</p>
              <p className="dn-h1">{destino.titulo}</p>
            </div>
            <BotonCompletar curso={slug} leccion={leccion.slug} hecha={hecha} destino={destino.href} etiqueta={destino.etiqueta} />
          </div>
          {anterior && (
            <p className="au-lec-anterior">
              <Link href={`/aula/${slug}/${anterior.slug}`} className="pb-enlace">Lección anterior</Link> {anterior.titulo}
            </p>
          )}
        </div>
      </section>
    </AulaShell>
  );
}
