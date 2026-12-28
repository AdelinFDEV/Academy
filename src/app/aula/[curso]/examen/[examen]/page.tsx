import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowRight, Lock } from "lucide-react";
import AulaShell from "@/components/aula/AulaShell";
import Tecla from "@/components/cuaderno/Tecla";
import PantallaEstado from "@/components/aula/PantallaEstado";
import Examen from "@/components/aula/Examen";
import { exigirAula } from "../../../contexto";
import { claveDesdeTexto, correccionGuardada, estadoDeExamen, intentoAbierto, moduloDeExamen } from "@/lib/cursos-examen";
import { PEGATINA_CURSO } from "@/lib/cursosPegatinas";
import { NOTA_MINIMA_FINAL, fechaYHora, leccionesPendientes } from "@/lib/cursos-progreso";

type Props = { params: Promise<{ curso: string; examen: string }> };

export const metadata: Metadata = { title: "Examen" };

/**
 * Un examen: de módulo (`/examen/2`) o final (`/examen/final`).
 *
 * El estado lo decide `estadoCurso()` —el mismo cálculo que usa la API al
 * empezar y al entregar—, así que esta página solo enseña lo que toca:
 *
 *  · **Bloqueado**: qué falta, con su enlace. Nunca un «vuelve al curso» a secas.
 *  · **Disponible o abierto**: el examen. Si ya lo intentó, con lo que convenía
 *    repasar del último intento.
 *  · **En espera o aprobado**: la corrección guardada de ese intento, la misma
 *    que vio al entregar (27-12-2026: antes se perdía al recargar).
 */
export default async function ExamenPage({ params }: Props) {
  const { curso: slug, examen: texto } = await params;
  const clave = claveDesdeTexto(texto);
  if (!clave) notFound();

  const ctx = await exigirAula(slug, `/aula/${slug}/examen/${texto}`);
  const { curso, datos, estado, sesion } = ctx;
  if (!datos.inscripcion) redirect(`/aula/${slug}`);

  const modulo = moduloDeExamen(curso, clave);
  if (modulo === undefined) notFound();
  const examen = estadoDeExamen(estado, clave);
  if (!examen) notFound();

  const titulo = modulo ? `Examen del módulo\u00a0${modulo.orden}: ${modulo.titulo}` : `Examen final: ${curso.curso.titulo}`;

  // A dónde se va tras aprobar.
  const siguienteModulo = modulo ? curso.modulos.find((m) => m.orden === modulo.orden + 1) : undefined;
  const siguiente = !modulo
    ? { href: `/aula/${slug}/certificado`, etiqueta: "Ver mi certificado" }
    : siguienteModulo
      ? { href: `/aula/${slug}/${siguienteModulo.lecciones[0]?.slug ?? ""}`, etiqueta: `Empezar el módulo ${siguienteModulo.orden}` }
      : { href: `/aula/${slug}/examen/final`, etiqueta: "Ir al examen final" };

  if (examen.tipo === "bloqueado") {
    // Lo que le toca ahora, para no dejarle sin salida.
    const s = estado.siguiente;
    const loSiguiente =
      s?.tipo === "leccion" ? { href: `/aula/${slug}/${s.slug}`, titulo: s.titulo }
        : s?.tipo === "examen" ? { href: `/aula/${slug}/examen/${s.moduloOrden}`, titulo: `Examen del módulo ${s.moduloOrden}` }
          : null;
    const estadoModulo = modulo ? estado.modulos.find((e) => e.modulo.id === modulo.id) : undefined;
    const faltan = modulo && estadoModulo?.desbloqueado ? leccionesPendientes(modulo, datos.completadas) : [];
    const modulosPendientes = modulo ? [] : estado.modulos.filter((e) => e.examen.tipo !== "aprobado");
    const destino = faltan[0] ? { href: `/aula/${slug}/${faltan[0].slug}`, etiqueta: faltan.length === 1 ? "Ir a la lección que falta" : "Ir a la primera que falta" }
      : loSiguiente ? { href: loSiguiente.href, etiqueta: "Seguir donde lo dejé" }
        : { href: `/aula/${slug}`, etiqueta: "Volver al curso" };

    return (
      <AulaShell ctx={ctx} activo={{ examen: clave }}>
        <PantallaEstado
          dibujo={PEGATINA_CURSO[slug]}
          icono={<Lock size={44} strokeWidth={2.2} />}
          sobre="Examen bloqueado"
          titulo={titulo}
          accion={
            <Tecla href={destino.href} color="amarillo">
              {destino.etiqueta} <ArrowRight size={18} strokeWidth={2.6} aria-hidden="true" />
            </Tecla>
          }
        >
          {faltan.length > 0 ? (
            <>
              <p className="pb-lead pb-suave">
                Se abre al completar las {modulo?.lecciones.length} lecciones del módulo.{" "}
                {faltan.length === 1 ? "Te falta esta:" : `Te faltan estas ${faltan.length}:`}
              </p>
              <ul className="au-faltan">
                {faltan.map((l) => (
                  <li key={l.id}><Link href={`/aula/${slug}/${l.slug}`}>{l.titulo} <span>{l.minutos} min</span></Link></li>
                ))}
              </ul>
            </>
          ) : modulo ? (
            <p className="pb-lead pb-suave">
              Este módulo todavía no está abierto: se abre al aprobar el examen del módulo {modulo.orden - 1}.
              {loSiguiente && <> Ahora te toca <strong>{loSiguiente.titulo}</strong>.</>}
            </p>
          ) : (
            <>
              <p className="pb-lead pb-suave">
                Se abre al aprobar los {curso.modulos.length} módulos del curso.{" "}
                {modulosPendientes.length === 1 ? "Te falta este:" : `Te faltan estos ${modulosPendientes.length}:`}
              </p>
              <ul className="au-faltan">
                {modulosPendientes.map((e) => (
                  <li key={e.modulo.id}><span>Módulo {e.modulo.orden}: {e.modulo.titulo}</span></li>
                ))}
              </ul>
            </>
          )}
        </PantallaEstado>
      </AulaShell>
    );
  }

  const notaMinima = modulo ? modulo.nota_minima : NOTA_MINIMA_FINAL;
  const abierto = examen.tipo === "abierto" ? await intentoAbierto(examen.intentoId, sesion.userId, curso) : null;

  // El examen ya entregado: aprobado, o suspendido y todavía en espera.
  let entregado: Awaited<ReturnType<typeof correccionGuardada>> = null;
  if (examen.tipo === "aprobado" || examen.tipo === "espera") {
    entregado = (await correccionGuardada(sesion.userId, curso, examen.intentoId)) ?? {
      // No se pudo reconstruir el detalle (no debería pasar): al menos, la nota.
      preguntas: [],
      correccion: {
        nota: examen.tipo === "aprobado" ? examen.nota : examen.ultimaNota,
        aciertos: 0,
        fallos: 0,
        aprobado: examen.tipo === "aprobado",
        notaMinima,
        detalle: [],
      },
    };
    if (!modulo && examen.tipo === "aprobado" && datos.certificado) {
      entregado.correccion.certificado = { codigo: datos.certificado.codigo, notaFinal: datos.certificado.nota_final };
    }
  }

  // Ya puede repetirlo: lo que convenía repasar de su último intento, sin repetir lecciones.
  const repasoPrevio: { slug: string; titulo: string }[] = [];
  if (examen.tipo === "disponible" && examen.ultimoIntentoId) {
    const ultimo = await correccionGuardada(sesion.userId, curso, examen.ultimoIntentoId);
    for (const d of ultimo?.correccion.detalle ?? []) {
      if (d.repasar && !repasoPrevio.some((r) => r.slug === d.repasar?.slug)) repasoPrevio.push(d.repasar);
    }
  }

  return (
    <AulaShell ctx={ctx} activo={{ examen: clave }}>
      <Examen
        curso={slug}
        examen={clave}
        titulo={titulo}
        numPreguntas={modulo ? modulo.preguntas_examen : curso.curso.preguntas_final}
        notaMinima={notaMinima}
        intentosPrevios={examen.tipo === "disponible" ? examen.intentosPrevios : 0}
        abierto={abierto}
        entregado={entregado}
        repetirDesde={examen.tipo === "espera" ? fechaYHora(examen.disponibleEn) : null}
        repasoPrevio={repasoPrevio}
        siguiente={siguiente}
      />
    </AulaShell>
  );
}
