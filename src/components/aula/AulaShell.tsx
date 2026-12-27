import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, Lock } from "lucide-react";
import TemarioAula from "@/components/aula/TemarioAula";
import TemarioCerrado from "@/components/aula/TemarioCerrado";
import { FilasCierre, FilasModulo, type Activo } from "@/components/aula/FilasModulo";
import InterruptorSonido from "@/components/cuaderno/InterruptorSonido";
import type { ContextoAula } from "@/lib/cursos";
import { examenEnCurso, formatoNota } from "@/lib/cursos-progreso";

export type { Activo };

/**
 * El armazón de todas las pantallas del aula: su barra (salir, el curso, el
 * avance, el temario y el altavoz) y, debajo, las franjas de cada página. Nada
 * se queda fijo al bajar: el temario se abre desde la barra (TemarioAula).
 *
 * El `color` de cada curso entra por `--au-curso` y de él salen todos los
 * tonos de la pantalla (aula.css): por eso cada curso se ve distinto sin traer
 * una sola línea de estilo.
 *
 * Con un examen empezado y sin entregar, el temario está cerrado: el botón
 * lleva candado (TemarioCerrado), no hay «Seguir donde lo dejé» y la barra
 * avisa de que hay un examen en curso.
 */
export default function AulaShell({ ctx, activo, children }: { ctx: ContextoAula; activo: Activo; children: React.ReactNode }) {
  const { curso, estado } = ctx;
  const slug = curso.curso.slug;
  const s = estado.siguiente;
  const enExamen = examenEnCurso(estado);
  const seguir =
    s?.tipo === "leccion" ? `/aula/${slug}/${s.slug}`
      : s?.tipo === "examen" ? `/aula/${slug}/examen/${s.moduloOrden}`
        : s?.tipo === "final" ? `/aula/${slug}/examen/final` : null;
  // «Seguir» sobra donde ya se está en lo que toca, y en la portada, que lleva su botón.
  const yaAhi = "inicio" in activo
    || (s?.tipo === "leccion" && "leccion" in activo && activo.leccion === s.slug)
    || (s?.tipo === "examen" && "examen" in activo && activo.examen === s.moduloOrden)
    || (s?.tipo === "final" && "examen" in activo && activo.examen === "final");
  const enSuExamen = enExamen !== null && "examen" in activo && activo.examen === enExamen;

  return (
    <div className={`blog-page pb au${enExamen !== null ? " au--examen" : ""}`} style={{ "--au-curso": curso.curso.color } as React.CSSProperties}>
      <header className="au-barra">
        <Link href={`/cursos/${slug}`} className="au-barra-boton" aria-label="Salir del aula">
          <ArrowLeft size={18} strokeWidth={2.6} aria-hidden="true" /> <span className="au-solo-ancho">Salir</span>
        </Link>
        <Link href={`/aula/${slug}`} className="au-barra-curso" title="Ir a la portada del curso">{curso.curso.titulo}</Link>
        <div className="au-barra-avance" role="img" aria-label={`${estado.porcentaje} % del curso completado`}>
          <span className="au-barra-pista"><i style={{ width: `${estado.porcentaje}%` }} /></span>
          <span>{estado.porcentaje} %</span>
        </div>
        {ctx.sesion.esAdmin && <span className="au-barra-admin" title="Ves todo abierto y sin esperas para revisar el curso">Modo admin</span>}
        {enExamen !== null ? (
          enSuExamen ? (
            <span className="au-barra-examen"><i aria-hidden="true" /> Examen en curso</span>
          ) : (
            <Link href={`/aula/${slug}/examen/${enExamen}`} className="au-barra-boton au-barra-examen">
              <i aria-hidden="true" /> Volver al examen <ArrowRight size={17} strokeWidth={2.6} aria-hidden="true" />
            </Link>
          )
        ) : (
          seguir && !yaAhi && (
            <Link href={seguir} className="au-barra-boton au-barra-seguir">
              Seguir donde lo dejé <ArrowRight size={17} strokeWidth={2.6} aria-hidden="true" />
            </Link>
          )
        )}
        {enExamen !== null ? (
          <TemarioCerrado />
        ) : (
          <TemarioAula>
            <Link href={`/aula/${slug}`} className="au-panel-curso" aria-current={"inicio" in activo ? "page" : undefined}>
              <strong className="dn-h2">{curso.curso.titulo}</strong>
              <span className="au-panel-pista" aria-hidden="true"><i style={{ width: `${estado.porcentaje}%` }} /></span>
              <span>{estado.porcentaje} % completado · {estado.leccionesHechas} de {estado.leccionesTotales} lecciones</span>
            </Link>
            {seguir && !yaAhi && (
              <Link href={seguir} className="au-panel-seguir">
                Seguir donde lo dejé <ArrowRight size={17} strokeWidth={2.6} aria-hidden="true" />
              </Link>
            )}
            {estado.modulos.map((e) => {
              const aqui =
                ("leccion" in activo && e.modulo.lecciones.some((l) => l.slug === activo.leccion)) ||
                ("examen" in activo && activo.examen === e.modulo.orden);
              const aprobado = e.examen.tipo === "aprobado";
              const tono = aprobado ? "hecho" : !e.desbloqueado ? "cerrado" : "abierto";
              return (
                <details key={e.modulo.id} className={`au-panel-modulo is-${tono}`} open={aqui || (e.desbloqueado && !aprobado && !ctx.sesion.esAdmin)}>
                  <summary>
                    <span className="au-panel-marca" aria-hidden="true">
                      {aprobado ? <Check size={15} strokeWidth={3.2} /> : !e.desbloqueado ? <Lock size={13} strokeWidth={2.6} /> : e.modulo.orden}
                    </span>
                    <span className="au-panel-nombre">
                      <span className="au-panel-num">Módulo {e.modulo.orden}</span>
                      <span className="au-panel-titulo">{e.modulo.titulo}</span>
                    </span>
                    <span className="au-panel-estado">
                      {e.examen.tipo === "aprobado" ? `Nota: ${formatoNota(e.examen.nota)}` : e.desbloqueado ? `${e.hechas} de ${e.modulo.lecciones.length}` : "Bloqueado"}
                    </span>
                  </summary>
                  <FilasModulo ctx={ctx} e={e} activo={activo} />
                </details>
              );
            })}
            <div className="au-panel-cierre"><FilasCierre ctx={ctx} activo={activo} /></div>
          </TemarioAula>
        )}
        <InterruptorSonido />
      </header>

      <main className="pb-main dn au-main">{children}</main>
    </div>
  );
}
