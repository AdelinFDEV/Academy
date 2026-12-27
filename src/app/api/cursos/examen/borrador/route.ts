import { NextResponse } from "next/server";
import { sesionActual } from "@/lib/cursos";
import { guardarBorrador } from "@/lib/cursos-examen";

/**
 * Guardar lo que el alumno lleva contestado de un examen abierto (27-12-2026).
 * Lo llama el examen cada vez que cambia una respuesta, con una pausa, y al
 * salir de la página: así recargar, cerrar o cambiar de dispositivo no pierde
 * nada. No corrige: la nota solo la pone `/api/cursos/examen/entregar`.
 *
 * Es ligera a propósito (se llama a menudo): no lee el curso. Basta con que
 * haya sesión Premium y con que el intento sea del alumno y siga abierto, que
 * es lo que exige la propia actualización.
 */

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
/** Ningún examen tiene tantas preguntas ni tantas opciones: lo que pase de aquí no es un examen. */
const MAX_PREGUNTAS = 120;
const MAX_OPCION = 12;

export async function POST(req: Request) {
  const body: unknown = await req.json().catch(() => null);
  const { intentoId, respuestas } = (body ?? {}) as { intentoId?: unknown; respuestas?: unknown };
  if (typeof intentoId !== "string" || !UUID.test(intentoId) || !respuestas || typeof respuestas !== "object" || Array.isArray(respuestas)) {
    return NextResponse.json({ error: "Petición no válida." }, { status: 400 });
  }

  const elegidas: Record<string, number> = {};
  for (const [id, valor] of Object.entries(respuestas as Record<string, unknown>).slice(0, MAX_PREGUNTAS)) {
    if (UUID.test(id) && typeof valor === "number" && Number.isInteger(valor) && valor >= 0 && valor <= MAX_OPCION) elegidas[id] = valor;
  }

  const sesion = await sesionActual();
  if (!sesion) return NextResponse.json({ error: "Inicia sesión para seguir con el examen." }, { status: 401 });
  if (!sesion.esPremium) return NextResponse.json({ error: "Los cursos son para alumnos Premium." }, { status: 403 });

  const guardado = await guardarBorrador(sesion.userId, intentoId, elegidas);
  // 409: el intento ya se entregó (o no es suyo). El examen deja de guardar.
  return guardado ? NextResponse.json({ ok: true }) : NextResponse.json({ error: "Este examen ya no está abierto." }, { status: 409 });
}
