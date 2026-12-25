import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import TemarioAula from "@/components/aula/TemarioAula";
import { FilasCierre, FilasModulo, type Activo } from "@/components/aula/FilasModulo";
import InterruptorSonido from "@/components/cuaderno/InterruptorSonido";
import type { ContextoAula } from "@/lib/cursos";
import { formatoNota } from "@/lib/cursos-progreso";

export type { Activo };

/**
 * El armazón de todas las pantallas del aula: su barra (salir, el curso, el
 * avance, el temario y el altavoz) y, debajo, las franjas de cada página. Nada
 * se queda fijo al bajar: el temario se abre desde la barra (TemarioAula).
 *
 * El `color` de cada curso entra por `--au-curso` y tiñe solo los detalles.
 */
export default function AulaShell({ ctx, activo, children }: { ctx: ContextoAula; activo: Activo; children: React.ReactNode }) {
  const { curso, estado } = ctx;
  const slug = curso.curso.slug;
  const s = estado.siguiente;
  const seguir =
    s?.tipo === "leccion" ? `/aula/${slug}/${s.slug}`
      : s?.tipo === "examen" ? `/aula/${slug}/examen/${s.moduloOrden}`
        : s?.tipo === "final" ? `/aula/${slug}/examen/final` : null;
  // «Seguir» sobra donde ya se está en lo que toca, y en la portada, que lleva su botón.
  const yaAhi = "inicio" in activo
    || (s?.tipo === "leccion" && "leccion" in activo && activo.leccion === s.slug)
    || (s?.tipo === "examen" && "examen" in activo && activo.examen === s.moduloOrden)
    || (s?.tipo === "final" && "examen" in activo && activo.examen === "final");

  return (
    <div className="blog-page pb au" style={{ "--au-curso": curso.curso.color } as React.CSSProperties}>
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
        {seguir && !yaAhi && (
          <Link href={seguir} className="au-barra-boton au-barra-seguir">
            Seguir donde lo dejé <ArrowRight size={17} strokeWidth={2.6} aria-hidden="true" />
          </Link>
        )}
        <TemarioAula>
          <Link href={`/aula/${slug}`} className="au-panel-curso" aria-current={"inicio" in activo ? "page" : undefined}>
            <strong className="dn-h2">{curso.curso.titulo}</strong>
            <span>{estado.porcentaje} % completado · {estado.leccionesHechas} de {estado.leccionesTotales} lecciones</span>
          </Link>
          {seguir && !yaAhi && <Link href={seguir} className="au-panel-seguir pb-enlace">Seguir donde lo dejé</Link>}
          {estado.modulos.map((e) => {
            const aqui =
              ("leccion" in activo && e.modulo.lecciones.some((l) => l.slug === activo.leccion)) ||
              ("examen" in activo && activo.examen === e.modulo.orden);
            const aprobado = e.examen.tipo === "aprobado";
            return (
              <details key={e.modulo.id} className="au-panel-modulo" open={aqui || (e.desbloqueado && !aprobado && !ctx.sesion.esAdmin)}>
                <summary>
                  <span>
                    <span className="au-panel-num">Módulo {e.modulo.orden}</span>
                    <span className="au-panel-titulo">{e.modulo.titulo}</span>
                  </span>
                  <span className={`au-panel-estado${aprobado ? " is-hecho" : ""}`}>
                    {e.examen.tipo === "aprobado" ? `Nota: ${formatoNota(e.examen.nota)}` : e.desbloqueado ? `${e.hechas} de ${e.modulo.lecciones.length}` : "Bloqueado"}
                  </span>
                </summary>
                <FilasModulo ctx={ctx} e={e} activo={activo} />
              </details>
            );
          })}
          <div className="au-panel-cierre"><FilasCierre ctx={ctx} activo={activo} /></div>
        </TemarioAula>
        <InterruptorSonido />
      </header>

      <main className="pb-main dn au-main">{children}</main>
    </div>
  );
}
