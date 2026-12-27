import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";
import type { CursoCompleto } from "@/lib/cursos";
import { leccionAbierta, type EstadoCurso } from "@/lib/cursos-progreso";
import { cuadernosDe } from "@/lib/aula-cuaderno";

/**
 * Lo que el alumno escribe en los cuadernos de un curso, en el servidor.
 *
 * Todo pasa por aquí con la clave de servicio, como el resto de lo del alumno
 * (`curso_progreso`, `curso_intentos`): la tabla `curso_apuntes` no tiene
 * ninguna policy de escritura, así que el navegador no puede escribir en ella
 * aunque quiera. Quien llama ya ha comprobado la sesión y que la lección está
 * abierta (`/api/cursos/cuaderno`).
 *
 * Si la tabla todavía no existe (el SQL sin ejecutar), leer devuelve vacío y
 * guardar, `false`: la lección se ve igual y la caja avisa de que no ha podido
 * guardar. Nada se rompe.
 */

/** Lo que se busca en el HTML de una lección para saber si lleva un cuaderno. */
const CON_CUADERNO = '%data-bloque="cuaderno"%';

/** Lo que el alumno tiene escrito en un curso: clave → texto. */
export async function apuntesDelAlumno(userId: string, cursoId: string): Promise<Record<string, string>> {
  const { data, error } = await createAdminClient().from("curso_apuntes").select("clave, texto").eq("user_id", userId).eq("curso_id", cursoId);
  if (error) {
    console.error("[cursos/cuaderno] No se pudieron leer los apuntes:", error.message);
    return {};
  }
  return Object.fromEntries((data ?? []).map((a) => [a.clave as string, a.texto as string]));
}

/** Guarda una respuesta, o la borra si llega vacía. `false` si no se pudo. */
export async function guardarApunte(userId: string, cursoId: string, leccionId: string, clave: string, texto: string): Promise<boolean> {
  const db = createAdminClient();
  const { error } = texto
    ? await db
        .from("curso_apuntes")
        .upsert(
          { user_id: userId, curso_id: cursoId, leccion_id: leccionId, clave, texto, updated_at: new Date().toISOString() },
          { onConflict: "user_id,curso_id,clave" },
        )
    : await db.from("curso_apuntes").delete().eq("user_id", userId).eq("curso_id", cursoId).eq("clave", clave);
  if (error) console.error("[cursos/cuaderno] No se pudo guardar:", error.message);
  return !error;
}

/** ¿Tiene este curso algún cuaderno? De eso depende que exista su página «Tu plan». */
export async function tienePlan(curso: CursoCompleto): Promise<boolean> {
  const ids = curso.modulos.flatMap((m) => m.lecciones.map((l) => l.id));
  if (!ids.length) return false;
  const { count } = await createAdminClient().from("curso_lecciones").select("id", { count: "exact", head: true }).in("id", ids).like("contenido", CON_CUADERNO);
  return (count ?? 0) > 0;
}

/** Una parte del plan: un cuaderno, con la lección y el módulo donde se escribe. */
export interface PartePlan {
  clave: string;
  titulo: string;
  leccion: { slug: string; titulo: string };
  modulo: { orden: number; titulo: string };
}

/**
 * Las partes del plan de un curso, en el orden del temario.
 *
 * **Solo las de las lecciones que el alumno tiene abiertas**: el título de un
 * cuaderno es texto de la lección, y el de una lección cerrada no sale del
 * servidor (la misma regla que la página de la lección). De las cerradas se
 * devuelve solo cuántas llevan cuaderno, para decirle lo que le queda.
 */
export async function partesDelPlan(curso: CursoCompleto, estado: EstadoCurso): Promise<{ partes: PartePlan[]; porAbrir: number }> {
  const todas = curso.modulos.flatMap((m) => m.lecciones.map((l) => ({ leccion: l, modulo: m })));
  const abiertas = todas.filter((x) => leccionAbierta(estado, x.leccion.id));
  const cerradas = todas.filter((x) => !leccionAbierta(estado, x.leccion.id));
  const db = createAdminClient();

  const [conTexto, sinAbrir] = await Promise.all([
    abiertas.length
      ? db.from("curso_lecciones").select("id, contenido").in("id", abiertas.map((x) => x.leccion.id)).like("contenido", CON_CUADERNO)
      : Promise.resolve({ data: [] as { id: string; contenido: string }[] }),
    cerradas.length
      ? db.from("curso_lecciones").select("id", { count: "exact", head: true }).in("id", cerradas.map((x) => x.leccion.id)).like("contenido", CON_CUADERNO)
      : Promise.resolve({ count: 0 }),
  ]);

  const contenido = new Map((conTexto.data ?? []).map((l) => [l.id as string, l.contenido as string]));
  const partes = abiertas.flatMap(({ leccion, modulo }) =>
    cuadernosDe(contenido.get(leccion.id) ?? "").map((c) => ({
      clave: c.clave,
      titulo: c.titulo,
      leccion: { slug: leccion.slug, titulo: leccion.titulo },
      modulo: { orden: modulo.orden, titulo: modulo.titulo },
    })),
  );
  return { partes, porAbrir: sinAbrir.count ?? 0 };
}
