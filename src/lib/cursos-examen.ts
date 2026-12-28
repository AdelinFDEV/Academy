import "server-only";
import { randomBytes } from "node:crypto";
import { createAdminClient } from "@/lib/supabase/admin";
import { NOTA_MINIMA_FINAL, notaCertificado, puntuar, type EstadoCurso } from "@/lib/cursos-progreso";
import type { CursoCompleto, Sesion } from "@/lib/cursos";
import { sortear } from "@/lib/cursos-sorteo";

/**
 * Los exámenes, en el servidor. **Aquí y solo aquí se leen las respuestas
 * correctas.** Lo que sale hacia el navegador pasa por `PreguntaVisible`, que
 * no tiene `correcta` ni `explicacion`: si algún día hace falta otro campo, se
 * añade a ese tipo y se comprueba que no filtra la solución.
 *
 * El examen se identifica por el ORDEN del módulo (1, 2, 3…) o por `"final"`,
 * que es como aparece en la URL: `/aula/<curso>/examen/2`.
 */

export type ClaveExamen = number | "final";

export interface PreguntaVisible {
  id: string;
  enunciado: string;
  opciones: string[];
}

type FilaPregunta = {
  id: string;
  enunciado: string;
  opciones: string[];
  correcta: number;
  explicacion: string | null;
  leccion_id: string | null;
};

export function claveDesdeTexto(texto: string): ClaveExamen | null {
  if (texto === "final") return "final";
  const n = Number(texto);
  return Number.isInteger(n) && n > 0 ? n : null;
}

/** El módulo de un examen, o `null` si es el final. `undefined` si no existe. */
export function moduloDeExamen(curso: CursoCompleto, clave: ClaveExamen) {
  if (clave === "final") return null;
  return curso.modulos.find((m) => m.orden === clave);
}

export function estadoDeExamen(estado: EstadoCurso, clave: ClaveExamen) {
  if (clave === "final") return estado.final;
  return estado.modulos.find((e) => e.modulo.orden === clave)?.examen ?? null;
}

/** Fisher-Yates con números del sistema, no `Math.random`, para el sorteo. */
function barajar<T>(lista: T[]): T[] {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = randomBytes(4).readUInt32BE(0) % (i + 1);
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

async function bancoDe(cursoId: string, moduloId: string | null): Promise<FilaPregunta[]> {
  let consulta = createAdminClient()
    .from("curso_preguntas")
    .select("id, enunciado, opciones, correcta, explicacion, leccion_id")
    .eq("curso_id", cursoId);
  consulta = moduloId ? consulta.eq("modulo_id", moduloId) : consulta.is("modulo_id", null);
  const { data } = await consulta;
  return (data ?? []) as FilaPregunta[];
}

/**
 * Lo que el alumno lleva contestado de un examen ABIERTO. Mientras el intento
 * no se entrega, `curso_intentos.respuestas` guarda este borrador (al entregar
 * se sobrescribe con las respuestas definitivas): así lo contestado viaja con
 * la cuenta y no se queda en el navegador de un solo dispositivo.
 */
export interface Borrador {
  /** Cuándo se guardó, en milisegundos. Gana el más reciente frente al del navegador. */
  t: number;
  r: Record<string, number>;
}

function leerBorrador(valor: unknown): Borrador | null {
  if (!valor || typeof valor !== "object" || Array.isArray(valor)) return null;
  const { t, r } = valor as { t?: unknown; r?: unknown };
  if (typeof t !== "number" || !r || typeof r !== "object" || Array.isArray(r)) return null;
  const limpio: Record<string, number> = {};
  for (const [id, n] of Object.entries(r as Record<string, unknown>)) {
    if (typeof n === "number" && Number.isInteger(n) && n >= 0) limpio[id] = n;
  }
  return { t, r: limpio };
}

/**
 * Un intento abierto: sus preguntas, en su orden y SIN la solución, y lo que lleva contestado.
 *
 * Si el curso se ha rehecho mientras el examen estaba a medias, sus preguntas ya
 * no existen y se abriría vacío. Cuando queda menos de la mitad, el mismo intento
 * se vuelve a sortear con el banco nuevo y empieza en blanco.
 */
export async function intentoAbierto(
  intentoId: string,
  userId: string,
  curso: CursoCompleto,
): Promise<{ intentoId: string; preguntas: PreguntaVisible[]; borrador: Borrador | null } | null> {
  const db = createAdminClient();
  const { data: intento } = await db
    .from("curso_intentos")
    .select("preguntas, user_id, estado, respuestas, modulo_id")
    .eq("id", intentoId)
    .single();
  if (!intento || intento.user_id !== userId) return null;

  const ids = intento.preguntas as string[];
  const { data, error } = await db.from("curso_preguntas").select("id, enunciado, opciones").in("id", ids);
  // Un fallo de lectura no es un examen vacío: sin esto, se le borraría lo contestado.
  if (error) {
    console.error("[cursos] No se pudieron leer las preguntas del intento:", error.message);
    return null;
  }
  const porId = new Map((data ?? []).map((p) => [p.id as string, p]));
  const preguntas = ids
    .map((id) => porId.get(id))
    .filter((p): p is NonNullable<typeof p> => !!p)
    .map((p) => ({ id: p.id as string, enunciado: p.enunciado as string, opciones: p.opciones as string[] }));

  if (intento.estado === "abierto" && preguntas.length * 2 < ids.length) {
    const modulo = curso.modulos.find((m) => m.id === intento.modulo_id) ?? null;
    const nuevas = await sortearExamen(userId, curso, modulo);
    if (nuevas.length === 0) return null;
    const { data: renovado } = await db
      .from("curso_intentos")
      .update({ preguntas: nuevas.map((p) => p.id), respuestas: null })
      .eq("id", intentoId)
      .eq("estado", "abierto")
      .select("id")
      .maybeSingle();
    if (!renovado) return null;
    return { intentoId, preguntas: nuevas.map((p) => ({ id: p.id, enunciado: p.enunciado, opciones: p.opciones })), borrador: null };
  }
  return { intentoId, preguntas, borrador: intento.estado === "abierto" ? leerBorrador(intento.respuestas) : null };
}

/**
 * Guarda lo contestado de un intento ABIERTO del propio alumno. No corrige ni
 * valida contra el banco: eso lo hace `entregarIntento`, que solo acepta las
 * preguntas sorteadas. Aquí basta con que el intento sea suyo y siga abierto.
 */
export async function guardarBorrador(userId: string, intentoId: string, respuestas: Record<string, number>): Promise<boolean> {
  const borrador: Borrador = { t: Date.now(), r: respuestas };
  const { data } = await createAdminClient()
    .from("curso_intentos")
    .update({ respuestas: borrador })
    .eq("id", intentoId)
    .eq("user_id", userId)
    .eq("estado", "abierto")
    .select("id")
    .maybeSingle();
  return !!data;
}

/** Sortea las preguntas de un examen para un alumno. Vacío si el banco no tiene ninguna. */
async function sortearExamen(userId: string, curso: CursoCompleto, modulo: CursoCompleto["modulos"][number] | null) {
  const db = createAdminClient();
  const moduloId = modulo?.id ?? null;
  const banco = await bancoDe(curso.curso.id, moduloId);
  const cuantas = modulo ? modulo.preguntas_examen : curso.curso.preguntas_final;
  if (banco.length === 0) return [];

  // Lo que le salió en su último intento entregado de este examen: al repetir,
  // primero lo que no vio.
  let previo = db
    .from("curso_intentos")
    .select("preguntas")
    .eq("user_id", userId)
    .eq("curso_id", curso.curso.id)
    .eq("estado", "entregado");
  previo = moduloId ? previo.eq("modulo_id", moduloId) : previo.is("modulo_id", null);
  const { data: anterior } = await previo.order("entregado_at", { ascending: false }).limit(1).maybeSingle();
  const vistas = new Set(Array.isArray(anterior?.preguntas) ? (anterior.preguntas as string[]) : []);

  // El reparto (cursos-sorteo.ts): en un módulo, algo de cada lección; en el
  // final, cada módulo según las lecciones que tiene.
  const moduloDe = new Map(curso.modulos.flatMap((m) => m.lecciones.map((l) => [l.id, m.id] as const)));
  const leccionesDe = new Map(curso.modulos.map((m) => [m.id, m.lecciones.length] as const));
  return sortear(banco, cuantas, {
    grupoDe: (p) => (modulo ? p.leccion_id : moduloDe.get(p.leccion_id ?? "")) ?? "sin lección",
    peso: (grupo) => (modulo ? 1 : leccionesDe.get(grupo) ?? 1),
    vistas,
    barajar,
  });
}

/**
 * Abre un intento nuevo, con sus preguntas sorteadas y repartidas
 * (`sortear`, en cursos-sorteo.ts), o devuelve el que ya
 * estaba abierto. Quien llama ya ha comprobado que el examen está
 * `disponible` o `abierto`.
 */
export async function abrirIntento(
  sesion: Sesion,
  curso: CursoCompleto,
  clave: ClaveExamen,
): Promise<{ intentoId: string; preguntas: PreguntaVisible[]; borrador: Borrador | null } | { error: string }> {
  const modulo = moduloDeExamen(curso, clave);
  if (modulo === undefined) return { error: "Ese examen no existe." };
  const moduloId = modulo?.id ?? null;
  const db = createAdminClient();

  let abierto = db
    .from("curso_intentos")
    .select("id")
    .eq("user_id", sesion.userId)
    .eq("curso_id", curso.curso.id)
    .eq("estado", "abierto");
  abierto = moduloId ? abierto.eq("modulo_id", moduloId) : abierto.is("modulo_id", null);
  const { data: yaAbierto } = await abierto.maybeSingle();

  if (yaAbierto) {
    return (await intentoAbierto(yaAbierto.id, sesion.userId, curso)) ?? { error: "No se pudo recuperar el examen." };
  }

  const elegidas = await sortearExamen(sesion.userId, curso, modulo);
  if (elegidas.length === 0) return { error: "Este examen todavía no tiene preguntas." };

  const { data: nuevo, error } = await db
    .from("curso_intentos")
    .insert({
      user_id: sesion.userId,
      curso_id: curso.curso.id,
      modulo_id: moduloId,
      preguntas: elegidas.map((p) => p.id),
    })
    .select("id")
    .single();

  // El índice único de intentos abiertos frena una carrera (dos pestañas
  // pulsando «Empezar» a la vez): la segunda falla y se le da la primera.
  if (error || !nuevo) {
    const { data: ganador } = await abierto.maybeSingle();
    if (!ganador) return { error: "No se pudo abrir el examen." };
    return (await intentoAbierto(ganador.id, sesion.userId, curso)) ?? { error: "No se pudo recuperar el examen." };
  }

  return {
    intentoId: nuevo.id,
    preguntas: elegidas.map((p) => ({ id: p.id, enunciado: p.enunciado, opciones: p.opciones })),
    borrador: null,
  };
}

export interface Correccion {
  nota: number;
  aciertos: number;
  fallos: number;
  aprobado: boolean;
  notaMinima: number;
  /**
   * Una por pregunta. La solución y su explicación SOLO van si aprobó: con
   * un suspenso se dice qué falló y qué lección repasar, no cuál era la buena,
   * o el siguiente intento se aprobaría de memoria.
   */
  detalle: {
    id: string;
    acertada: boolean;
    elegida: number;
    correcta?: number;
    explicacion?: string | null;
    repasar?: { slug: string; titulo: string } | null;
  }[];
  certificado?: { codigo: string; notaFinal: number };
}

/**
 * Corrige un intento abierto. Comprueba que es del alumno, que está abierto y
 * que trae respuesta para TODAS sus preguntas (son obligatorias).
 */
export async function entregarIntento(
  sesion: Sesion,
  curso: CursoCompleto,
  intentoId: string,
  respuestas: Record<string, number>,
): Promise<Correccion | { error: string; status: number }> {
  const db = createAdminClient();
  const { data: intento } = await db
    .from("curso_intentos")
    .select("id, user_id, curso_id, modulo_id, preguntas, estado")
    .eq("id", intentoId)
    .single();

  if (!intento || intento.user_id !== sesion.userId || intento.curso_id !== curso.curso.id) {
    return { error: "Ese examen no es tuyo.", status: 404 };
  }
  if (intento.estado !== "abierto") return { error: "Este examen ya se entregó.", status: 409 };

  const sorteadas = intento.preguntas as string[];
  const { data: filas, error: errorFilas } = await db
    .from("curso_preguntas")
    .select("id, opciones, correcta, explicacion, leccion_id")
    .in("id", sorteadas);
  if (errorFilas) {
    console.error("[cursos] No se pudieron leer las preguntas del intento:", errorFilas.message);
    return { error: "No se pudo corregir el examen. Inténtalo otra vez.", status: 500 };
  }
  const porId = new Map(((filas ?? []) as Omit<FilaPregunta, "enunciado">[]).map((p) => [p.id, p]));
  const preguntas = sorteadas.map((id) => porId.get(id)).filter((p): p is NonNullable<typeof p> => !!p);

  // Se exigen y se corrigen las preguntas que SIGUEN en el banco, que son las
  // que el alumno ve (`intentoAbierto`). Si `subir-curso.mjs` retira una
  // con un intento abierto, exigirla dejaba ese examen sin poder entregarse
  // nunca: el navegador no la enseña y el servidor la seguía pidiendo.
  const ids = preguntas.map((p) => p.id);
  if (ids.length === 0) return { error: "Este examen se ha quedado sin preguntas. Escríbenos y lo reabrimos.", status: 409 };
  const sinContestar = ids.filter((id) => !Number.isInteger(respuestas[id]));
  if (sinContestar.length) {
    return { error: `Faltan ${sinContestar.length} preguntas por contestar. Son todas obligatorias.`, status: 400 };
  }
  if (preguntas.some((p) => respuestas[p.id] < 0 || respuestas[p.id] >= p.opciones.length)) {
    return { error: "Hay una respuesta que no corresponde a ninguna opción.", status: 400 };
  }

  const { nota, aciertos, fallos } = puntuar(
    preguntas.map((p) => ({ id: p.id, opciones: p.opciones.length, correcta: p.correcta })),
    respuestas,
  );
  const modulo = curso.modulos.find((m) => m.id === intento.modulo_id) ?? null;
  const notaMinima = modulo ? modulo.nota_minima : NOTA_MINIMA_FINAL;
  const aprobado = nota >= notaMinima;

  // Solo se cierra si seguía abierto: dos entregas a la vez no corrigen dos veces.
  const { data: cerrado } = await db
    .from("curso_intentos")
    .update({
      estado: "entregado",
      nota,
      aciertos,
      fallos,
      aprobado,
      respuestas: Object.fromEntries(ids.map((id) => [id, respuestas[id]])),
      entregado_at: new Date().toISOString(),
    })
    .eq("id", intentoId)
    .eq("estado", "abierto")
    .select("id")
    .maybeSingle();
  if (!cerrado) return { error: "Este examen ya se entregó.", status: 409 };

  const correccion: Correccion = { nota, aciertos, fallos, aprobado, notaMinima, detalle: detalleDe(curso, preguntas, respuestas, aprobado) };

  if (aprobado && intento.modulo_id === null) {
    const certificado = await emitirCertificado(sesion, curso, nota);
    if (certificado) correccion.certificado = certificado;
  }
  return correccion;
}

/**
 * El detalle de una corrección, pregunta a pregunta. **La solución y su
 * explicación solo salen si aprobó**: es la única función que decide qué se
 * enseña, tanto al entregar como al volver a mirar un examen ya entregado.
 */
function detalleDe(
  curso: CursoCompleto,
  preguntas: Pick<FilaPregunta, "id" | "correcta" | "explicacion" | "leccion_id">[],
  respuestas: Record<string, number>,
  aprobado: boolean,
): Correccion["detalle"] {
  const lecciones = new Map(curso.modulos.flatMap((m) => m.lecciones).map((l) => [l.id, l]));
  return preguntas.map((p) => {
    const acertada = respuestas[p.id] === p.correcta;
    const leccion = p.leccion_id ? lecciones.get(p.leccion_id) : undefined;
    return {
      id: p.id,
      acertada,
      elegida: respuestas[p.id],
      ...(aprobado ? { correcta: p.correcta, explicacion: p.explicacion } : {}),
      repasar: !acertada && leccion ? { slug: leccion.slug, titulo: leccion.titulo } : null,
    };
  });
}

/**
 * La corrección de un examen YA ENTREGADO, reconstruida de lo que guardó el
 * servidor al corregir (27-12-2026). Hasta entonces solo se veía en el momento
 * de entregar: al recargar se perdía, y con ella las lecciones que convenía
 * repasar. Las reglas son las mismas que al entregar (`detalleDe`): con un
 * suspenso no se enseña la respuesta buena.
 *
 * `null` si el intento no es del alumno, no es de este curso o sigue abierto.
 * Una pregunta que ya no está en el banco se omite.
 */
export async function correccionGuardada(
  userId: string,
  curso: CursoCompleto,
  intentoId: string,
): Promise<{ preguntas: PreguntaVisible[]; correccion: Correccion } | null> {
  const db = createAdminClient();
  const { data: intento } = await db
    .from("curso_intentos")
    .select("user_id, curso_id, modulo_id, preguntas, estado, nota, aciertos, fallos, aprobado, respuestas")
    .eq("id", intentoId)
    .single();
  if (!intento || intento.user_id !== userId || intento.curso_id !== curso.curso.id || intento.estado !== "entregado") return null;

  const ids = intento.preguntas as string[];
  const { data: filas } = await db
    .from("curso_preguntas")
    .select("id, enunciado, opciones, correcta, explicacion, leccion_id")
    .in("id", ids);
  const porId = new Map(((filas ?? []) as FilaPregunta[]).map((p) => [p.id, p]));
  const respuestas = (intento.respuestas ?? {}) as Record<string, number>;
  const preguntas = ids
    .map((id) => porId.get(id))
    .filter((p): p is FilaPregunta => !!p && Number.isInteger(respuestas[p.id]));

  const aprobado = intento.aprobado === true;
  const modulo = curso.modulos.find((m) => m.id === intento.modulo_id) ?? null;
  return {
    preguntas: preguntas.map((p) => ({ id: p.id, enunciado: p.enunciado, opciones: p.opciones })),
    correccion: {
      nota: Number(intento.nota ?? 0),
      aciertos: Number(intento.aciertos ?? 0),
      fallos: Number(intento.fallos ?? 0),
      aprobado,
      notaMinima: modulo ? modulo.nota_minima : NOTA_MINIMA_FINAL,
      detalle: detalleDe(curso, preguntas, respuestas, aprobado),
    },
  };
}

/** Código público del certificado: 10 caracteres sin los que se confunden (0/O, 1/I/L). */
function codigoCertificado(): string {
  const alfabeto = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  const bytes = randomBytes(10);
  return Array.from(bytes, (b) => alfabeto[b % alfabeto.length]).join("");
}

async function emitirCertificado(sesion: Sesion, curso: CursoCompleto, notaExamen: number) {
  const db = createAdminClient();
  const { data: existente } = await db
    .from("curso_certificados")
    .select("id, codigo")
    .eq("user_id", sesion.userId)
    .eq("curso_id", curso.curso.id)
    .maybeSingle();

  // La nota de cada módulo es la del intento que lo aprobó.
  const { data: aprobados } = await db
    .from("curso_intentos")
    .select("modulo_id, nota, entregado_at")
    .eq("user_id", sesion.userId)
    .eq("curso_id", curso.curso.id)
    .eq("aprobado", true)
    .not("modulo_id", "is", null)
    .order("entregado_at", { ascending: true });

  const notaPorModulo = new Map<string, number>();
  for (const a of aprobados ?? []) {
    if (!notaPorModulo.has(a.modulo_id as string)) notaPorModulo.set(a.modulo_id as string, Number(a.nota));
  }
  const notas = curso.modulos.map((m) => notaPorModulo.get(m.id) ?? 0);
  const { notaModulos, notaFinal } = notaCertificado(notas, notaExamen);

  // Ya tenía certificado: está REHACIENDO el curso (api/cursos/rehacer). Se
  // sobrescribe con la nota nueva —aunque sea más baja, decisión del admin del
  // 08-11-2026— y se conserva el MISMO código, así que su página de
  // verificación sigue valiendo. La fecha pasa a ser la del nuevo aprobado.
  if (existente) {
    const { error } = await db
      .from("curso_certificados")
      .update({
        nota_final: notaFinal,
        nota_modulos: notaModulos,
        nota_examen: notaExamen,
        nombre: sesion.nombre,
        created_at: new Date().toISOString(),
      })
      .eq("id", existente.id);
    if (error) {
      console.error("[cursos] No se pudo actualizar el certificado:", error.message);
      return null;
    }
    return { codigo: existente.codigo as string, notaFinal };
  }

  // Hasta tres intentos: lo único que puede chocar es el código (único) o que
  // otra petición del mismo alumno lo haya emitido a la vez; entonces vale ese.
  let ultimoError = "";
  for (let vuelta = 0; vuelta < 3; vuelta++) {
    const fila = {
      user_id: sesion.userId,
      curso_id: curso.curso.id,
      nota_final: notaFinal,
      nota_modulos: notaModulos,
      nota_examen: notaExamen,
      nombre: sesion.nombre,
      codigo: codigoCertificado(),
    };
    const { error } = await db.from("curso_certificados").insert(fila);
    if (!error) return { codigo: fila.codigo, notaFinal };
    ultimoError = error.message;

    const { data: yaEmitido } = await db
      .from("curso_certificados")
      .select("codigo, nota_final")
      .eq("user_id", sesion.userId)
      .eq("curso_id", curso.curso.id)
      .maybeSingle();
    if (yaEmitido) return { codigo: yaEmitido.codigo as string, notaFinal: Number(yaEmitido.nota_final) };
  }
  console.error("[cursos] No se pudo emitir el certificado:", ultimoError);
  return null;
}

/**
 * Repara el único estado del que el alumno no podía salir solo: el examen
 * final APROBADO y ningún certificado. Pasa si la emisión falla justo después
 * de corregir (un corte con la base de datos): el intento ya consta como
 * aprobado, así que el final no se puede repetir, y sin certificado no hay ni
 * vitrina ni logro. `contextoAula()` llama aquí en cuanto lo ve, con la nota
 * del intento que aprobó, que es la misma con la que se habría emitido.
 *
 * No abre ninguna puerta: sin un intento del final aprobado y guardado por el
 * servidor no emite nada.
 */
export async function repararCertificado(sesion: Sesion, curso: CursoCompleto, estado: EstadoCurso): Promise<boolean> {
  if (estado.final.tipo !== "aprobado") return false;
  return (await emitirCertificado(sesion, curso, estado.final.nota)) !== null;
}
