import Link from "next/link";
import { Award, Check, ClipboardCheck, Hourglass, Lock } from "lucide-react";
import type { ContextoAula } from "@/lib/cursos";
import { examenEnCurso, fechaLarga, formatoNota, type EstadoExamen, type EstadoModulo } from "@/lib/cursos-progreso";

/**
 * Las filas del temario: cada lección, el examen de cada módulo, el final y el
 * certificado, con su estado. Son las mismas en la portada del curso, en el
 * índice que abre la barra y en la cabecera de la lección: solo cambia el CSS
 * de quien las contiene.
 *
 * Todo sale de `estadoCurso()`, el mismo cálculo que decide si se puede entrar:
 * lo que lleva candado es lo que el servidor no deja abrir.
 *
 * Con un examen en curso (`examenEnCurso`) las lecciones dejan de ser enlaces:
 * el temario está cerrado hasta entregarlo, y solo se puede volver al examen.
 */

export type Activo = { leccion: string } | { examen: number | "final" } | { certificado: true } | { inicio: true } | { plan: true };

type EstadoFila = "hecha" | "ahora" | "abierta" | "cerrada";

function Fila({ estado, marca, titulo, detalle, href, activa, examen }: {
  estado: EstadoFila;
  marca: React.ReactNode;
  titulo: string;
  detalle: string;
  href?: string;
  activa?: boolean;
  /** Un examen o el certificado: su detalle es una frase, no unos minutos. */
  examen?: boolean;
}) {
  const clase = `au-fila is-${estado}${activa ? " is-activa" : ""}${examen ? " is-examen" : ""}`;
  const dentro = (
    <>
      <span className="au-fila-marca" aria-hidden="true">
        {estado === "hecha" ? <Check size={15} strokeWidth={3.2} /> : estado === "cerrada" ? <Lock size={14} strokeWidth={2.4} /> : marca}
      </span>
      <span className="au-fila-titulo">
        {titulo}
        {estado === "hecha" && <span className="au-oculto"> (hecha)</span>}
        {estado === "cerrada" && <span className="au-oculto"> (bloqueada)</span>}
      </span>
      {estado === "ahora" && !activa && <span className="au-ahora">Sigue aquí</span>}
      <span className="au-fila-detalle">{detalle}</span>
    </>
  );
  return (
    <li>
      {href
        ? <Link href={href} className={clase} aria-current={activa ? "page" : undefined}>{dentro}</Link>
        : <span className={clase}>{dentro}</span>}
    </li>
  );
}

function filaExamen(e: EstadoExamen, cerrado: string, toca: boolean): { estado: EstadoFila; marca: React.ReactNode; detalle: string } {
  const marca = <ClipboardCheck size={15} strokeWidth={2.4} />;
  switch (e.tipo) {
    case "aprobado": return { estado: "hecha", marca, detalle: `Aprobado con un ${formatoNota(e.nota)}` };
    case "disponible": return { estado: toca ? "ahora" : "abierta", marca, detalle: "Disponible" };
    case "abierto": return { estado: toca ? "ahora" : "abierta", marca, detalle: "En curso" };
    case "espera": return { estado: "abierta", marca: <Hourglass size={14} strokeWidth={2.4} />, detalle: `Repetir desde el ${fechaLarga(e.disponibleEn)}` };
    default: return { estado: "cerrada", marca, detalle: cerrado };
  }
}

/** Las lecciones de un módulo y, al final, su examen. */
export function FilasModulo({ ctx, e, activo }: { ctx: ContextoAula; e: EstadoModulo; activo: Activo }) {
  const slug = ctx.curso.curso.slug;
  const s = ctx.estado.siguiente;
  const { modulo, desbloqueado, examen } = e;
  const temarioCerrado = examenEnCurso(ctx.estado) !== null;
  return (
    <ol className="au-filas">
      {modulo.lecciones.map((l, i) => (
        <Fila
          key={l.id}
          estado={ctx.datos.completadas.has(l.id) ? "hecha" : s?.tipo === "leccion" && s.slug === l.slug ? "ahora" : desbloqueado ? "abierta" : "cerrada"}
          marca={i + 1}
          titulo={l.titulo}
          detalle={`${l.minutos} min`}
          href={desbloqueado && !temarioCerrado ? `/aula/${slug}/${l.slug}` : undefined}
          activa={"leccion" in activo && activo.leccion === l.slug}
        />
      ))}
      <Fila
        {...filaExamen(examen, "Al completar las lecciones", s?.tipo === "examen" && s.moduloOrden === modulo.orden)}
        examen
        titulo="Examen del módulo"
        href={examen.tipo === "bloqueado" ? undefined : `/aula/${slug}/examen/${modulo.orden}`}
        activa={"examen" in activo && activo.examen === modulo.orden}
      />
    </ol>
  );
}

/** Lo que cierra el curso: el examen final y el certificado. */
export function FilasCierre({ ctx, activo }: { ctx: ContextoAula; activo: Activo }) {
  const { curso, datos, estado } = ctx;
  const slug = curso.curso.slug;
  const cert = datos.certificado;
  return (
    <ol className="au-filas">
      <Fila
        {...filaExamen(estado.final, `Al aprobar los ${estado.modulos.length} módulos`, estado.siguiente?.tipo === "final")}
        examen
        titulo="Examen final"
        href={estado.final.tipo === "bloqueado" ? undefined : `/aula/${slug}/examen/final`}
        activa={"examen" in activo && activo.examen === "final"}
      />
      <Fila
        estado={cert ? "abierta" : "cerrada"}
        marca={<Award size={16} strokeWidth={2.4} />}
        examen
        titulo={cert ? "Tu certificado" : "Certificado"}
        detalle={cert ? `Nota final: ${formatoNota(cert.nota_final)}` : `Con el logro «${curso.curso.logro}»`}
        href={cert ? `/aula/${slug}/certificado` : undefined}
        activa={"certificado" in activo}
      />
    </ol>
  );
}
