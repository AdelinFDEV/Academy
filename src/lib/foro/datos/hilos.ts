import "server-only";
import { cache } from "react";
import { consultaLimpia, marcar, palabrasDe } from "../texto/buscar";
import { candidatosDeMencion, sinFormato } from "../texto/formato";
import { bd } from "../bd";
import type { ResultadoAccion } from "../peticion";
import { urlPublica } from "../imagenes/almacen";
import { nivelDe } from "../limites";
import type { AutorForo, BusquedaForo, CategoriaForo, FiltroForo, HiloEnListado, HiloForo, HiloSugerido, ImagenForo, ListadoForo, MensajeForo } from "../tipos";

/**
 * Lo PÚBLICO del foro: el listado de preguntas y un hilo con sus respuestas.
 *
 * Es lo que ve cualquiera, con cuenta o sin ella, y también Google. Por eso:
 *   · solo salen filas `publicada` (y las réplicas de una respuesta oculta se
 *     esconden con ella);
 *   · cada tipo se construye campo a campo. Los ids de usuario se usan aquí
 *     dentro para buscar el alias y la foto, y NO salen de esta función;
 *   · el orden de las respuestas se decide aquí, en el servidor, igual para
 *     todos (FORO.md §9): nunca en el navegador.
 *
 * Nada de esto depende de quién mira. Lo personal (sus me gusta, si puede
 * participar) se pide aparte: `datos/mio.ts`.
 */

export const HILOS_POR_PAGINA = 20;
/** Con menos respuestas que esto, van por orden de llegada (FORO.md §9.1). */
const MINIMO_PARA_ORDENAR = 5;
const DOS_DIAS = 48 * 60 * 60 * 1000;

type Cliente = ReturnType<typeof bd>;

/** Las primeras palabras de un texto, en una línea y sin cortar una palabra. */
function extracto(texto: unknown, max = 180): string {
  const t = sinFormato(String(texto ?? "")).replace(/\s+/g, " ").trim();
  return t.length > max ? `${t.slice(0, max).replace(/\s+\S*$/, "")}…` : t;
}

/** Alias, foto y nivel de un puñado de usuarios. El mapa no sale de este archivo. */
async function autores(cliente: Cliente, ids: (string | null)[]): Promise<Map<string, NonNullable<AutorForo>>> {
  const unicos = Array.from(new Set(ids.filter((x): x is string => typeof x === "string" && x !== "")));
  const mapa = new Map<string, NonNullable<AutorForo>>();
  if (!unicos.length) return mapa;
  const [perfiles, reputaciones] = await Promise.all([
    cliente.from("profiles").select("id, alias, avatar, role").in("id", unicos),
    cliente.from("foro_reputacion").select("usuario_id, puntos").in("usuario_id", unicos),
  ]);
  const puntos = new Map((reputaciones.data ?? []).map((r) => [String(r.usuario_id), Number(r.puntos)]));
  for (const p of perfiles.data ?? []) {
    // Sin alias no se firma: no se enseña nunca el nombre de la cuenta.
    if (typeof p.alias !== "string" || !p.alias) continue;
    mapa.set(String(p.id), {
      alias: p.alias,
      avatar: typeof p.avatar === "string" ? p.avatar : null,
      nivel: nivelDe(Math.max(0, puntos.get(String(p.id)) ?? 0)),
      esAdmin: p.role === "admin",
    });
  }
  return mapa;
}

/**
 * Quién respondió el último en cada hilo de una lista: su alias, o nada si
 * nadie ha respondido o si ya no firma. Cuentan las respuestas y las réplicas
 * publicadas; una réplica cuya respuesta no está a la vista no cuenta (las
 * réplicas de una respuesta oculta se esconden con ella).
 */
async function ultimosEnResponder(cliente: Cliente, ids: number[]): Promise<Map<number, string>> {
  const mapa = new Map<number, string>();
  if (!ids.length) return mapa;
  const { data } = await cliente
    .from("foro_respuestas")
    .select("id, pregunta_id, padre_id, autor_id")
    .in("pregunta_id", ids)
    .eq("estado", "publicada")
    .order("creada_at", { ascending: false })
    .order("id", { ascending: false })
    .limit(600);
  const filas = data ?? [];
  const aLaVista = new Set(filas.filter((f) => f.padre_id == null).map((f) => String(f.id)));
  const ultimo = new Map<number, string | null>();
  for (const f of filas) {
    const hilo = Number(f.pregunta_id);
    if (ultimo.has(hilo)) continue;
    if (f.padre_id != null && !aLaVista.has(String(f.padre_id))) continue;
    ultimo.set(hilo, typeof f.autor_id === "string" ? f.autor_id : null);
  }
  const quien = await autores(cliente, Array.from(ultimo.values()));
  for (const [hilo, autorId] of ultimo) {
    const alias = autorId ? quien.get(autorId)?.alias : undefined;
    if (alias) mapa.set(hilo, alias);
  }
  return mapa;
}

/** Una sola vez por petición: las piden el listado y las pestañas del foro. */
const categorias = cache(async (): Promise<CategoriaForo[]> => {
  const cliente = bd();
  const [{ data: cats }, { data: hilos }] = await Promise.all([
    cliente.from("foro_categorias").select("slug, nombre, descripcion, orden").eq("activa", true).order("orden", { ascending: true }),
    cliente.from("foro_preguntas").select("categoria").eq("estado", "publicada").limit(5000),
  ]);
  const cuenta = new Map<string, number>();
  for (const h of hilos ?? []) cuenta.set(String(h.categoria), (cuenta.get(String(h.categoria)) ?? 0) + 1);
  return (cats ?? []).map((c) => ({
    slug: String(c.slug),
    nombre: String(c.nombre),
    descripcion: String(c.descripcion ?? ""),
    hilos: cuenta.get(String(c.slug)) ?? 0,
  }));
});

/**
 * El listado: las fijadas primero y luego por última actividad, así que una
 * pregunta sube cuando recibe respuesta. `categoria` es un slug; si no existe,
 * devuelve null (la página dará 404).
 *
 * `filtro` deja ver solo las que nadie ha respondido, solo las resueltas o,
 * con «comunes», las dudas que más gente comparte («Yo también»), primero las
 * de más.
 */
export async function listado(categoria: string | null, pagina: number, filtro: FiltroForo = "recientes"): Promise<ListadoForo | null> {
  const cliente = bd();
  const cats = await categorias();
  const actual = categoria ? (cats.find((c) => c.slug === categoria) ?? null) : null;
  if (categoria && !actual) return null;

  const n = Number.isSafeInteger(pagina) && pagina > 0 ? pagina : 1;
  const desde = (n - 1) * HILOS_POR_PAGINA;

  let consulta = cliente
    .from("foro_preguntas")
    .select("id, slug, titulo, cuerpo, categoria, autor_id, creada_at, ultima_actividad_at, respuestas, ganadora_id, fijada, yo_tambien", { count: "exact" })
    .eq("estado", "publicada");
  if (actual) consulta = consulta.eq("categoria", actual.slug);
  if (filtro === "sin-responder") consulta = consulta.eq("respuestas", 0);
  if (filtro === "resueltas") consulta = consulta.not("ganadora_id", "is", null);
  if (filtro === "comunes") consulta = consulta.gt("yo_tambien", 0).order("yo_tambien", { ascending: false });
  // Las fijadas van arriba solo en la lista de siempre: en un filtro estorban.
  if (filtro === "recientes") consulta = consulta.order("fijada", { ascending: false });
  const { data: filas, count } = await consulta
    .order("ultima_actividad_at", { ascending: false })
    .order("id", { ascending: false })
    .range(desde, desde + HILOS_POR_PAGINA - 1);

  const [quien, ultimos] = await Promise.all([
    autores(cliente, (filas ?? []).map((f) => f.autor_id as string | null)),
    ultimosEnResponder(cliente, (filas ?? []).filter((f) => Number(f.respuestas) > 0).map((f) => Number(f.id))),
  ]);
  const nombreDe = new Map(cats.map((c) => [c.slug, c.nombre]));

  const hilos: HiloEnListado[] = (filas ?? []).map((f) => ({
    id: Number(f.id),
    slug: String(f.slug),
    titulo: String(f.titulo),
    categoria: { slug: String(f.categoria), nombre: nombreDe.get(String(f.categoria)) ?? String(f.categoria) },
    extracto: extracto(f.cuerpo),
    autor: f.autor_id ? (quien.get(String(f.autor_id)) ?? null) : null,
    fecha: String(f.creada_at),
    ultimaActividad: String(f.ultima_actividad_at),
    respuestas: Number(f.respuestas),
    resuelto: f.ganadora_id != null,
    fijado: Boolean(f.fijada),
    yoTambien: Number(f.yo_tambien),
    ultimoEnResponder: ultimos.get(Number(f.id)) ?? null,
  }));

  const total = count ?? hilos.length;
  return {
    categoria: actual,
    filtro,
    hilos,
    pagina: n,
    paginas: Math.max(1, Math.ceil(total / HILOS_POR_PAGINA)),
    total,
  };
}

// ── El buscador (23-11-2026) ────────────────────────────────────────────────

const COLUMNAS_DE_LISTADO =
  "id, slug, titulo, cuerpo, categoria, autor_id, creada_at, ultima_actividad_at, respuestas, ganadora_id, fijada, yo_tambien";

/** Los ids de los hilos publicados que llevan las palabras, del más al menos acertado. */
async function idsEncontrados(cliente: Cliente, palabras: string[], minimo: number, limite: number): Promise<number[]> {
  if (!palabras.length) return [];
  const { data, error } = await cliente.rpc("foro_buscar", { p_palabras: palabras, p_minimo: minimo, p_limite: limite });
  if (error) {
    console.error(`[foro] foro_buscar falló: ${error.code ?? "sin código"}`);
    return [];
  }
  return ((data ?? []) as { id: unknown }[]).map((f) => Number(f.id)).filter((n) => Number.isSafeInteger(n) && n > 0);
}

/**
 * El buscador del foro: los hilos publicados que llevan TODAS las palabras,
 * en el título o en el texto, sin distinguir mayúsculas ni tildes. Primero
 * los que las llevan en el título.
 */
export async function buscar(bruto: unknown): Promise<BusquedaForo> {
  const consulta = consultaLimpia(bruto);
  const palabras = palabrasDe(consulta);
  if (!palabras.length) return { consulta, palabras, hilos: [] };

  const cliente = bd();
  const ids = await idsEncontrados(cliente, palabras, palabras.length, 30);
  if (!ids.length) return { consulta, palabras, hilos: [] };

  // Otra vez «publicada»: entre buscar y leer, un hilo puede haberse ocultado.
  const [{ data: filas }, cats] = await Promise.all([
    cliente.from("foro_preguntas").select(COLUMNAS_DE_LISTADO).in("id", ids).eq("estado", "publicada"),
    categorias(),
  ]);
  const [quien, ultimos] = await Promise.all([
    autores(cliente, (filas ?? []).map((f) => f.autor_id as string | null)),
    ultimosEnResponder(cliente, (filas ?? []).filter((f) => Number(f.respuestas) > 0).map((f) => Number(f.id))),
  ]);
  const nombreDe = new Map(cats.map((c) => [c.slug, c.nombre]));
  const porId = new Map((filas ?? []).map((f) => [Number(f.id), f]));

  const hilos: HiloEnListado[] = [];
  for (const id of ids) {
    const f = porId.get(id);
    if (!f) continue;
    hilos.push({
      id: Number(f.id),
      slug: String(f.slug),
      titulo: String(f.titulo),
      categoria: { slug: String(f.categoria), nombre: nombreDe.get(String(f.categoria)) ?? String(f.categoria) },
      extracto: extracto(f.cuerpo),
      autor: f.autor_id ? (quien.get(String(f.autor_id)) ?? null) : null,
      fecha: String(f.creada_at),
      ultimaActividad: String(f.ultima_actividad_at),
      respuestas: Number(f.respuestas),
      resuelto: f.ganadora_id != null,
      fijado: Boolean(f.fijada),
      yoTambien: Number(f.yo_tambien),
      ultimoEnResponder: ultimos.get(Number(f.id)) ?? null,
      tituloMarcado: marcar(String(f.titulo), palabras),
    });
  }
  return { consulta, palabras, hilos };
}

/**
 * Una lista corta de hilos para lo que se está escribiendo:
 *   · `buscar`: lo que saldría en el buscador (todas las palabras);
 *   · `parecidas`: preguntas que se parecen a un título a medio escribir.
 *     Se quitan las palabras que no distinguen nada («cómo», «qué», «para»)
 *     y basta con que coincida algo más de la mitad del resto.
 */
export async function sugerencias(bruto: unknown, modo: "buscar" | "parecidas", cuantas = 5): Promise<HiloSugerido[]> {
  const consulta = consultaLimpia(bruto);
  const palabras = palabrasDe(consulta, { significativas: modo === "parecidas" });
  // Con una sola palabra suelta, «parecida» sería medio foro.
  if (palabras.length < (modo === "parecidas" ? 2 : 1)) return [];
  const minimo = modo === "parecidas" ? Math.max(2, Math.ceil(palabras.length * 0.6)) : palabras.length;

  const cliente = bd();
  const ids = await idsEncontrados(cliente, palabras, minimo, Math.max(1, Math.min(cuantas, 8)));
  if (!ids.length) return [];
  const [{ data: filas }, { data: cats }] = await Promise.all([
    cliente.from("foro_preguntas").select("id, slug, titulo, categoria, respuestas, ganadora_id").in("id", ids).eq("estado", "publicada"),
    cliente.from("foro_categorias").select("slug, nombre"),
  ]);
  const nombreDe = new Map((cats ?? []).map((c) => [String(c.slug), String(c.nombre)]));
  const porId = new Map((filas ?? []).map((f) => [Number(f.id), f]));
  const lista: HiloSugerido[] = [];
  for (const id of ids) {
    const f = porId.get(id);
    if (!f) continue;
    lista.push({
      id: Number(f.id),
      slug: String(f.slug),
      titulo: String(f.titulo),
      categoria: { slug: String(f.categoria), nombre: nombreDe.get(String(f.categoria)) ?? String(f.categoria) },
      respuestas: Number(f.respuestas),
      resuelto: f.ganadora_id != null,
    });
  }
  return lista;
}

/**
 * Para seguir leyendo al acabar un hilo: primero las preguntas que se parecen
 * a su título y, si faltan, las últimas de su mismo tema. Nunca él mismo.
 * Si algo falla, ninguna: el hilo se lee igual.
 */
export async function preguntasRelacionadas(h: { id: number; titulo: string; categoria: { slug: string; nombre: string } }, cuantas = 4): Promise<HiloSugerido[]> {
  try {
    const lista = (await sugerencias(h.titulo, "parecidas", cuantas + 1)).filter((x) => x.id !== h.id).slice(0, cuantas);
    if (lista.length >= cuantas) return lista;
    const { data } = await bd()
      .from("foro_preguntas")
      .select("id, slug, titulo, respuestas, ganadora_id")
      .eq("estado", "publicada")
      .eq("categoria", h.categoria.slug)
      .neq("id", h.id)
      .order("ultima_actividad_at", { ascending: false })
      .order("id", { ascending: false })
      .limit(cuantas + lista.length);
    const ya = new Set(lista.map((x) => x.id));
    for (const f of data ?? []) {
      if (lista.length >= cuantas) break;
      if (ya.has(Number(f.id))) continue;
      lista.push({
        id: Number(f.id),
        slug: String(f.slug),
        titulo: String(f.titulo),
        categoria: h.categoria,
        respuestas: Number(f.respuestas),
        resuelto: f.ganadora_id != null,
      });
    }
    return lista;
  } catch {
    return [];
  }
}

/** La lectura de `/api/foro/buscar`: `?q=…&modo=buscar|parecidas`. */
export async function sugerenciasDelForo(parametros: URLSearchParams): Promise<ResultadoAccion> {
  const modo = parametros.get("modo") === "parecidas" ? "parecidas" : "buscar";
  return { ok: true, datos: { hilos: await sugerencias(parametros.get("q"), modo, modo === "parecidas" ? 4 : 6) } };
}

/**
 * De los alias que un texto parece mencionar, los que existen (en minúsculas).
 * Para pintar como mención solo las de verdad, y para la vista previa. Si la
 * consulta falla, ninguno: el texto se pinta sin menciones.
 */
export async function aliasQueExisten(candidatos: string[]): Promise<string[]> {
  if (!candidatos.length) return [];
  const { data, error } = await bd().rpc("foro_alias_existentes", { p_alias: candidatos.slice(0, 200) });
  if (error) {
    console.error(`[foro] foro_alias_existentes falló: ${error.code ?? "sin código"}`);
    return [];
  }
  return ((data ?? []) as { alias: unknown }[]).map((f) => String(f.alias).toLowerCase());
}

/**
 * El orden de las respuestas (FORO.md §9.1). Recibe las respuestas POR ORDEN
 * DE LLEGADA (fecha y, a igualdad, id), que es como las da la consulta.
 *
 *   · con menos de 5, se quedan así: se lee como una conversación, y un me
 *     gusta temprano no entierra a quien llegó después;
 *   · con 5 o más: primero las de más me gusta y, a igualdad, la más antigua;
 *   · «recientes»: la última primero;
 *   · la ganadora, siempre la primera, en los dos.
 *
 * `sort` es estable: los empates conservan el orden de llegada, así que el
 * resultado es idéntico en cada carga, para todos y para Google.
 */
export function ordenar(porLlegada: MensajeForo[], orden: "relevancia" | "recientes"): MensajeForo[] {
  let lista = [...porLlegada];
  if (orden === "recientes") lista.reverse();
  else if (lista.length >= MINIMO_PARA_ORDENAR) lista.sort((a, b) => b.meGusta - a.meGusta);
  lista = lista.sort((a, b) => Number(b.esGanadora) - Number(a.esGanadora));
  return lista;
}

/**
 * Un hilo entero, o null si no existe o no está publicado. Uno oculto o
 * borrado responde igual que uno que nunca existió (FORO.md §6.2).
 *
 * `orden`: "relevancia" (el de siempre) o "recientes". La ganadora va la
 * primera en los dos.
 */
export async function hilo(id: number, orden: "relevancia" | "recientes" = "relevancia"): Promise<HiloForo | null> {
  if (!Number.isSafeInteger(id) || id <= 0) return null;
  const cliente = bd();

  const { data: p } = await cliente
    .from("foro_preguntas")
    .select("id, slug, titulo, cuerpo, categoria, autor_id, estado, cerrada, fijada, ganadora_id, interesante, gracias, yo_tambien, editada_at, editada_por_admin, creada_at")
    .eq("id", id)
    .maybeSingle();
  if (!p || p.estado !== "publicada") return null;

  const [{ data: filas }, { data: imagenes }, { data: categoria }, { count: reportesAbiertos }] = await Promise.all([
    cliente
      .from("foro_respuestas")
      .select("id, padre_id, autor_id, citado_id, cuerpo, me_gusta, editada_at, editada_por_admin, creada_at")
      .eq("pregunta_id", id)
      .eq("estado", "publicada")
      .order("creada_at", { ascending: true })
      .order("id", { ascending: true })
      .limit(2000),
    // Las de la pregunta y las de sus respuestas, todas del hilo; se reparten abajo.
    cliente.from("foro_imagenes").select("id, ancho, alto, orden, respuesta_id").eq("pregunta_id", id).eq("estado", "publicada").order("orden", { ascending: true }),
    cliente.from("foro_categorias").select("slug, nombre").eq("slug", String(p.categoria)).maybeSingle(),
    cliente.from("foro_reportes").select("id", { count: "exact", head: true }).eq("pregunta_id", id).eq("estado", "abierto"),
  ]);

  const todas = filas ?? [];
  const quien = await autores(cliente, [
    p.autor_id as string | null,
    ...todas.map((f) => f.autor_id as string | null),
    ...todas.map((f) => f.citado_id as string | null),
  ]);
  const autorDe = (uid: unknown) => (typeof uid === "string" && uid ? (quien.get(uid) ?? null) : null);

  const imagen = (i: NonNullable<typeof imagenes>[number]) => ({ url: urlPublica(String(i.id)), ancho: Number(i.ancho), alto: Number(i.alto) });
  const imagenesDe = new Map<string, ImagenForo[]>();
  for (const i of imagenes ?? []) {
    if (i.respuesta_id == null) continue;
    const lista = imagenesDe.get(String(i.respuesta_id)) ?? [];
    lista.push(imagen(i));
    imagenesDe.set(String(i.respuesta_id), lista);
  }

  const mensaje = (f: (typeof todas)[number], replicas: MensajeForo[]): MensajeForo => ({
    id: String(f.id),
    texto: String(f.cuerpo),
    fecha: String(f.creada_at),
    editado: f.editada_at != null,
    editadoPorModeracion: Boolean(f.editada_por_admin),
    autor: autorDe(f.autor_id),
    meGusta: Number(f.me_gusta),
    esGanadora: p.ganadora_id != null && String(f.id) === String(p.ganadora_id),
    citado: autorDe(f.citado_id)?.alias ?? null,
    replicas,
    imagenes: imagenesDe.get(String(f.id)) ?? [],
  });

  // Las réplicas cuelgan de su respuesta. Como solo se han leído las
  // publicadas, las de una respuesta oculta se quedan sin padre y no salen.
  const raices = todas.filter((f) => f.padre_id == null);
  const idsRaiz = new Set(raices.map((f) => String(f.id)));
  const porPadre = new Map<string, MensajeForo[]>();
  for (const f of todas) {
    if (f.padre_id == null || !idsRaiz.has(String(f.padre_id))) continue;
    const lista = porPadre.get(String(f.padre_id)) ?? [];
    lista.push(mensaje(f, []));
    porPadre.set(String(f.padre_id), lista);
  }
  const respuestas = raices.map((f) => mensaje(f, porPadre.get(String(f.id)) ?? []));

  const ordenadas = ordenar(respuestas, orden);

  // Los @alias del hilo que existen de verdad: solo esos se pintan como mención.
  const menciones = await aliasQueExisten(
    candidatosDeMencion([String(p.cuerpo), ...todas.map((f) => String(f.cuerpo))].join(" ")),
  );

  return {
    id: Number(p.id),
    slug: String(p.slug),
    titulo: String(p.titulo),
    texto: String(p.cuerpo),
    categoria: { slug: String(p.categoria), nombre: String(categoria?.nombre ?? p.categoria) },
    autor: autorDe(p.autor_id),
    fecha: String(p.creada_at),
    editado: p.editada_at != null,
    editadoPorModeracion: Boolean(p.editada_por_admin),
    cerrado: Boolean(p.cerrada),
    fijado: Boolean(p.fijada),
    etiquetas: { interesante: Number(p.interesante), gracias: Number(p.gracias), yoTambien: Number(p.yo_tambien) },
    imagenes: (imagenes ?? []).filter((i) => i.respuesta_id == null).map(imagen),
    respuestas: ordenadas,
    totalRespuestas: respuestas.length,
    // Google espera: con respuesta, 48 horas publicada y sin reportes abiertos.
    indexable:
      respuestas.length > 0 &&
      Date.now() - new Date(String(p.creada_at)).getTime() > DOS_DIAS &&
      (reportesAbiertos ?? 0) === 0,
    menciones,
  };
}

/**
 * Las URLs del foro para el sitemap (FORO.md §12), como rutas relativas.
 *
 * Solo con el foro ABIERTO: si no, estas páginas dan 404 a quien no es admin,
 * y un sitemap no puede apuntar a una página que no responde 200 sin sesión
 * (`PLATAFORMA.md`). Y de los hilos, solo los indexables: publicados, con
 * respuesta, con 48 horas y sin reportes abiertos. Nunca `/foro/mio` ni
 * `/foro/preguntar`, que piden sesión o llevan `noindex`.
 *
 * Si algo falla (falta la clave, la tabla no existe), devuelve la lista vacía:
 * el sitemap del resto de la web no puede caerse por el foro.
 */
export async function urlsParaSitemap(): Promise<{ path: string; modificada: string | null }[]> {
  try {
    const cliente = bd();
    const { data: ajustes } = await cliente.from("foro_ajustes").select("modo").maybeSingle();
    if (ajustes?.modo !== "abierto") return [];

    const haceDosDias = new Date(Date.now() - DOS_DIAS).toISOString();
    const [{ data: cats }, { data: hilos }, { data: reportados }] = await Promise.all([
      cliente.from("foro_categorias").select("slug").eq("activa", true),
      cliente
        .from("foro_preguntas")
        .select("id, slug, ultima_actividad_at")
        .eq("estado", "publicada")
        .gt("respuestas", 0)
        .lt("creada_at", haceDosDias)
        .order("id", { ascending: true })
        .limit(5000),
      cliente.from("foro_reportes").select("pregunta_id").eq("estado", "abierto").limit(2000),
    ]);
    const conReporte = new Set((reportados ?? []).map((r) => Number(r.pregunta_id)));

    return [
      { path: "/foro", modificada: null },
      { path: "/foro/normas", modificada: null },
      { path: "/foro/ranking", modificada: null },
      ...(cats ?? []).map((c) => ({ path: `/foro/${String(c.slug)}`, modificada: null })),
      ...(hilos ?? [])
        .filter((h) => !conReporte.has(Number(h.id)))
        .map((h) => ({ path: `/foro/${Number(h.id)}-${String(h.slug)}`, modificada: String(h.ultima_actividad_at) })),
    ];
  } catch {
    return [];
  }
}

/** Los temas del foro, en su orden: los enlazan la portada de la web y las pestañas del foro. */
export async function temasDelForo(): Promise<{ slug: string; nombre: string; hilos: number }[]> {
  return (await categorias()).map((c) => ({ slug: c.slug, nombre: c.nombre, hilos: c.hilos }));
}

/**
 * Las últimas preguntas publicadas, de la más nueva a la más antigua. Para la
 * portada de la web: son las mismas filas del listado, sin el recuento por
 * categoría, que ahí no hace falta.
 */
export async function ultimosHilos(cuantos: number): Promise<HiloEnListado[]> {
  const cliente = bd();
  const [{ data: filas }, { data: cats }] = await Promise.all([
    cliente
      .from("foro_preguntas")
      .select("id, slug, titulo, cuerpo, categoria, autor_id, creada_at, ultima_actividad_at, respuestas, ganadora_id, fijada, yo_tambien")
      .eq("estado", "publicada")
      .order("creada_at", { ascending: false })
      .order("id", { ascending: false })
      .limit(Math.max(1, Math.min(cuantos, 10))),
    cliente.from("foro_categorias").select("slug, nombre"),
  ]);
  const quien = await autores(cliente, (filas ?? []).map((f) => f.autor_id as string | null));
  const nombreDe = new Map((cats ?? []).map((c) => [String(c.slug), String(c.nombre)]));
  return (filas ?? []).map((f) => ({
    id: Number(f.id),
    slug: String(f.slug),
    titulo: String(f.titulo),
    categoria: { slug: String(f.categoria), nombre: nombreDe.get(String(f.categoria)) ?? String(f.categoria) },
    // Largo (18-11-2026): en el ordenador, la pregunta destacada enseña
    // varias líneas del mensaje; el CSS recorta lo que no cabe.
    extracto: extracto(f.cuerpo, 480),
    autor: f.autor_id ? (quien.get(String(f.autor_id)) ?? null) : null,
    fecha: String(f.creada_at),
    ultimaActividad: String(f.ultima_actividad_at),
    respuestas: Number(f.respuestas),
    resuelto: f.ganadora_id != null,
    fijado: Boolean(f.fijada),
    yoTambien: Number(f.yo_tambien),
  }));
}
