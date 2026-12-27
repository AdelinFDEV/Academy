import { NextResponse } from "next/server";
import { contenidoLeccion, contextoAula } from "@/lib/cursos";
import { examenEnCurso, leccionAbierta } from "@/lib/cursos-progreso";
import { LARGO_APUNTE, claveValida, cuadernosDe } from "@/lib/aula-cuaderno";
import { guardarApunte } from "@/lib/cursos-cuaderno";

/**
 * Guardar lo que el alumno escribe en un cuaderno de una lección.
 *
 * Comprueba lo mismo que la página antes de enseñar la lección —sesión
 * Premium, ritmo elegido, ningún examen a medias, lección abierta— y, además,
 * que **esa lección lleva de verdad un cuaderno con esa clave**. Sin esto
 * bastaría un `fetch` desde la consola para llenar la tabla de filas con
 * claves inventadas: así, lo máximo que un alumno puede guardar es una
 * respuesta por cada cuaderno que el curso tiene.
 *
 * El limitador la cubre sola: `/api/cursos` está en el tramo de escritura
 * (`src/lib/rate-limit.ts`). La caja guarda con una pausa, no en cada tecla.
 */
export async function POST(req: Request) {
  const body: unknown = await req.json().catch(() => null);
  const { curso, leccion, clave, texto } = (body ?? {}) as { curso?: unknown; leccion?: unknown; clave?: unknown; texto?: unknown };
  if (typeof curso !== "string" || typeof leccion !== "string" || !claveValida(clave) || typeof texto !== "string") {
    return NextResponse.json({ error: "Petición no válida." }, { status: 400 });
  }
  const limpio = texto.replace(/\r\n?/g, "\n").trim();
  if (limpio.length > LARGO_APUNTE) {
    return NextResponse.json({ error: `El texto no puede pasar de ${LARGO_APUNTE} caracteres.` }, { status: 400 });
  }

  const ctx = await contextoAula(curso);
  if ("error" in ctx) return NextResponse.json({ error: ctx.error }, { status: ctx.status });
  if (!ctx.datos.inscripcion) return NextResponse.json({ error: "Elige tu ritmo antes de empezar." }, { status: 409 });
  if (examenEnCurso(ctx.estado) !== null) {
    return NextResponse.json({ error: "Tienes un examen empezado: entrégalo antes de seguir con las lecciones." }, { status: 409 });
  }

  const objetivo = ctx.curso.modulos.flatMap((m) => m.lecciones).find((l) => l.slug === leccion);
  if (!objetivo) return NextResponse.json({ error: "Esa lección no es de este curso." }, { status: 404 });
  if (!leccionAbierta(ctx.estado, objetivo.id)) {
    return NextResponse.json({ error: "Esta lección sigue bloqueada." }, { status: 403 });
  }
  if (!cuadernosDe(await contenidoLeccion(objetivo.id)).some((c) => c.clave === clave)) {
    return NextResponse.json({ error: "Esa lección no tiene ese cuaderno." }, { status: 404 });
  }

  if (!(await guardarApunte(ctx.sesion.userId, ctx.curso.curso.id, objetivo.id, clave, limpio))) {
    return NextResponse.json({ error: "No se pudo guardar." }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
