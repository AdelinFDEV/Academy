#!/usr/bin/env node
/**
 * Mide un curso contra el listón de CURSOS.md. Solo lee: no toca los archivos
 * ni la base de datos.
 *
 *   npm run check:curso -- <slug>     # un curso, con cada aviso y su lección
 *   npm run check:curso               # todos, una línea por curso
 *   node scripts/revisar-curso.mjs --terminados   # lo que corre `npm run check`
 *
 * `subir-curso.mjs --probar` dice si el curso SE PUEDE subir (que nada esté
 * roto). Este dice si está al NIVEL: el patrón, las medidas, la práctica, los
 * bancos, las imágenes y la ficha. Lo usan el curso nuevo, antes de subirlo, y
 * el que ya existe, para saber por dónde mejorarlo (CURSOS.md § 10).
 *
 * ✗ incumple una regla · ! se aparta del listón y hay que mirarlo. Sale con
 * código 1 si hay algún ✗.
 *
 * **El patrón** (CURSOS.md § 2) se le exige con ✗ al curso que lleva
 * `"patron": 2` en su curso.json. Al que no lo lleva se le resume en un
 * apartado «Para el patrón 2», sin ✗: son cursos publicados antes de que
 * existiera, y se llevan a él de uno en uno.
 *
 * `--terminados` mira solo los cursos con `"published": true` y no escribe
 * nada si todo está bien: un curso a medio escribir no tiene que frenar una
 * subida de código.
 *
 * Un curso en verde puede ser malo: aquí se cuenta lo que se puede contar, y
 * la nota de calidad (CURSOS.md § 9) la ponen quien lo lee y su revisor.
 */
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { join } from "node:path";

const RAIZ = join("scripts", "cursos");

/** El listón: las medidas de CURSOS.md § 2. Si cambia aquí, cambia allí. */
const L = {
  patron: 2,
  modulos: [5, 7],
  leccionesModulo: [3, 5],
  objetivos: [5, 6],
  palabras: [900, 1400],
  apartados: [4, 7],
  cajaResumen: [40, 90],
  resumenPublico: [60, 160],
  piezas: 2,
  bloques: [2, 5],
  preguntan: 2,
  tiposBloque: 4,
  muro: 220,
  parrafo: 100,
  negritas: 8,
  fraseMedia: 24,
  lecciones: [17, 24],
  posicion: 0.4,
  masLarga: 0.4,
  columnas: 4,
  terminos: 1,
  fraseMaxima: 40,
  bancoModulo: [15, 20],
  bancoFinal: [40, 50],
  porLeccionModulo: 3,
  porLeccionFinal: 2,
  porTaller: 1,
  desvioFinal: 3,
  casos: 0.5,
  casosReales: 3,
  desvioMinutos: 0.35,
};
const PIEZAS = ["dato", "chart", "vs", "table", "pasos", "hitos"];
const PREGUNTAN = new Set(["pregunta", "verdadero-falso", "clasificar", "ordenar"]);
const TIPOS = new Set(["idea", "cuenta", "caso", "taller"]);
const TIPOS_PREGUNTA = new Set(["recordar", "aplicar", "caso"]);
/** Lo que una lección de cada tipo no puede dejar de llevar. */
const PIEZA_DEL_TIPO = { idea: ["vs", "table"], cuenta: ["pasos"], caso: ["hitos"] };

const V = "\x1b[32m", R = "\x1b[31m", A = "\x1b[33m", G = "\x1b[2m", N = "\x1b[0m";
const leer = (ruta) => (existsSync(ruta) ? readFileSync(ruta, "utf8") : "");
const fuera = (n, [min, max]) => n < min || n > max;

const glosario = leer(join("src", "lib", "glosario.ts"));
const conFicha = new Set(
  glosario.split(/\n  \{\n/).filter((t) => /\n    extended:/.test(t)).map((t) => t.match(/\bslug: "([^"]+)"/)?.[1]).filter(Boolean),
);
const guias = leer(join("src", "lib", "guides.ts")).split("export const BORRADORES")[0];
const PORTADAS = leer(join("src", "app", "cursos", "PortadaCurso.tsx")).split("const MOTIVO")[0];
const PEGATINAS = leer(join("src", "lib", "cursosPegatinas.ts"));
const LOGROS = leer(join("src", "lib", "logros.tsx")).split("CURSO_BADGE_ICON_BY_SLUG")[1] ?? "";
const SEO = leer(join("src", "lib", "cursos-seo.ts"));

const slugs = readdirSync(RAIZ).filter((s) => existsSync(join(RAIZ, s, "curso.json")));
const cursos = new Map(slugs.map((s) => [s, JSON.parse(readFileSync(join(RAIZ, s, "curso.json"), "utf8"))]));

const sinBloques = (html) => html.replace(/<div\s+data-bloque[\s\S]*?<\/script>\s*<\/div>/g, " ").replace(/<script[\s\S]*?<\/script>/g, " ");
const soloTexto = (html) => html.replace(/<[^>]+>/g, " ");
const palabras = (html) => soloTexto(html).split(/\s+/).filter(Boolean).length;
/** Las frases de los párrafos y las listas: las tablas y los rótulos no son frases. */
const frases = (html) =>
  [...sinBloques(html).matchAll(/<(p|li)\b[^>]*>([\s\S]*?)<\/\1>/g)]
    .flatMap((m) => m[2].replace(/<[^>]+>/g, "").replace(/\s+/g, " ").split(/(?<=[.!?])\s+(?=[«¿¡A-ZÁÉÍÓÚÑ0-9])/));
/** Los bloques de una lección, en su orden: nombre, datos y dónde empiezan. */
const bloquesDe = (html) =>
  [...html.matchAll(/<div\s+data-bloque="([a-z0-9-]+)"\s*>\s*(?:<script\s+type="application\/json"\s*>([\s\S]*?)<\/script>)?\s*<\/div>/g)].map((m) => {
    let datos = {};
    try { datos = JSON.parse(m[2] ?? "{}"); } catch { /* lo dice subir-curso --probar */ }
    return { nombre: m[1], datos, en: m.index ?? 0 };
  });
/**
 * Las cajas `<div class="prose-<clase>…">` de un HTML, enteras aunque lleven
 * otros `<div>` dentro (una comparación tiene dos lados; una cronología, sus
 * hitos). Una expresión regular se quedaría en el primer cierre.
 */
function cajas(html, clase) {
  const salida = [];
  const abre = new RegExp(`<div class="prose-${clase}[ "]`, "g");
  for (let m; (m = abre.exec(html)); ) {
    const marcas = /<div\b|<\/div>/g;
    marcas.lastIndex = m.index;
    let hondo = 0, fin = -1;
    for (let t; (t = marcas.exec(html)); ) {
      hondo += t[0] === "</div>" ? -1 : 1;
      if (hondo === 0) { fin = t.index + t[0].length; break; }
    }
    if (fin === -1) break;
    salida.push({ desde: m.index, hasta: fin, dentro: html.slice(m.index, fin) });
    abre.lastIndex = fin;
  }
  return salida;
}
const CORTE = "\u0001";
const CAJAS = ["resumen", "dato", "chart", "vs", "hitos", "callout", "ejercicio"];
/** El texto corrido de una lección: cada pieza y cada bloque, cambiado por una marca de corte. */
function corrido(html) {
  let t = html.replace(/<div\s+data-bloque[\s\S]*?<\/script>\s*<\/div>|<table[\s\S]*?<\/table>|<ol class="prose-pasos">[\s\S]*?<\/ol>|<blockquote>[\s\S]*?<\/blockquote>/g, CORTE);
  for (const clase of CAJAS) for (const c of cajas(t, clase).reverse()) t = t.slice(0, c.desde) + CORTE + t.slice(c.hasta);
  return t;
}
/** ¿Está `slug` como clave de un objeto en este archivo? Con comillas o, si es una sola palabra, sin ellas. */
const tieneClave = (texto, slug) => new RegExp(`(?:"${slug}"|(?<![\\w-])${slug})\\s*:`).test(texto);
/** ¿Es la correcta, ella sola, la opción más larga? Es la pista que más delata. */
const esLaMasLarga = (p) => Array.isArray(p.opciones) && p.opciones.every((o, i) => i === p.correcta || String(o).length < String(p.opciones[p.correcta] ?? "").length);
const EMOJI = /\p{Extended_Pictographic}/u;
const sinSignos = (t) => t.replace(/[©®™↔]/g, "");
/** Las lecciones de todos los cursos, para que ningún slug se repita entre dos. */
const duenos = new Map();
for (const [slug, c] of cursos) for (const m of c.modulos ?? []) for (const l of m.lecciones ?? []) duenos.set(l.slug, [...(duenos.get(l.slug) ?? []), slug]);
/** La entrada de un curso en CURSO_SEO, tal como está escrita. */
const seoDe = (slug) => {
  const desde = SEO.search(new RegExp(`(?:"${slug}"|(?<![\\w-])${slug}): \\{`));
  if (desde === -1) return null;
  const hasta = SEO.indexOf("\n  },", desde);
  return SEO.slice(desde, hasta === -1 ? undefined : hasta);
};

function revisar(slug) {
  const c = cursos.get(slug);
  const dir = join(RAIZ, slug);
  const mal = [], mirar = [];
  const conPatron = (c.patron ?? 1) >= L.patron;
  // Lo del patrón: con la marca, cada fallo es un ✗ en su sitio; sin ella, se
  // cuenta y se resume al final, para no enterrar lo demás.
  const pendiente = new Map();
  const patron = (donde, que, resumen = que) => {
    if (conPatron) mal.push([donde, que]);
    else pendiente.set(resumen, (pendiente.get(resumen) ?? 0) + 1);
  };
  const lecciones = c.modulos.flatMap((m) =>
    m.lecciones.map((l, i) => ({ ...l, id: `${m.orden}.${i + 1}`, modulo: m.orden, primeraDeModulo: i === 0, ultimaDeModulo: i === m.lecciones.length - 1 })),
  );
  const orden = new Map(lecciones.map((l, i) => [l.slug, i]));

  // ── El curso ────────────────────────────────────────────────────────────
  if (fuera(c.modulos.length, L.modulos)) mirar.push(["Curso", `${c.modulos.length} módulos (${L.modulos.join("-")})`]);
  for (const m of c.modulos) {
    // El último es el del plan: puede quedarse en dos lecciones, sin rellenarlo de teoría.
    const [minimo, maximo] = m === c.modulos.at(-1) ? [2, L.leccionesModulo[1]] : L.leccionesModulo;
    if (fuera(m.lecciones.length, [minimo, maximo])) mirar.push(["Curso", `el módulo ${m.orden} tiene ${m.lecciones.length} lecciones (${L.leccionesModulo.join("-")})`]);
    const tipos = new Set(m.lecciones.map((l) => l.tipo).filter(Boolean));
    if (tipos.size && tipos.size < 2 && m.lecciones.length >= 3) patron("Curso", `el módulo ${m.orden} solo tiene lecciones de tipo «${[...tipos][0]}»`, "módulos con un solo tipo de lección");
  }
  if (fuera(lecciones.length, L.lecciones)) mirar.push(["Curso", `${lecciones.length} lecciones (${L.lecciones.join("-")})`]);
  // Cada módulo, menos el último (que es «tu plan»), enseña al menos una cuenta o un caso.
  for (const m of c.modulos.slice(0, -1)) {
    if (m.lecciones.every((l) => TIPOS.has(l.tipo)) && !m.lecciones.some((l) => l.tipo === "cuenta" || l.tipo === "caso")) patron("Curso", `el módulo ${m.orden} no tiene ni una cuenta ni un caso`);
  }
  if (EMOJI.test(sinSignos(JSON.stringify(c)))) mal.push(["Curso", "curso.json lleva un emoji"]);
  if (fuera((c.objetivos ?? []).length, L.objetivos)) mirar.push(["Curso", `${(c.objetivos ?? []).length} objetivos (${L.objetivos.join("-")})`]);
  for (const o of c.objetivos ?? []) {
    if (/^(Entender|Conocer|Saber|Aprender|Comprender)\b/.test(o)) patron("Curso", `objetivo que no se puede comprobar: «${o.slice(0, 60)}…»`, "objetivos que no se pueden comprobar («entender», «saber»)");
  }
  if (!c.revisado) mal.push(["Curso", "falta la fecha «revisado»"]);
  for (const [otro, d] of cursos) {
    if (otro === slug) continue;
    if (d.color?.toLowerCase() === c.color?.toLowerCase()) mal.push(["Curso", `mismo color que «${otro}»`]);
    if (d.orden === c.orden) mal.push(["Curso", `mismo «orden» que «${otro}»`]);
    if (d.logro === c.logro) mal.push(["Curso", `mismo logro que «${otro}»`]);
  }
  if (lecciones.filter((l) => l.tipo === "caso").length < L.casosReales) patron("Curso", `menos de ${L.casosReales} lecciones de tipo «caso»`);
  if (lecciones.at(-1)?.tipo !== "taller") patron("Curso", "la última lección no es un taller (la pieza final)");

  // ── Cada lección ────────────────────────────────────────────────────────
  let total = 0, conEjercicio = 0, secuenciaAnterior = "";
  /** La clave de cada cuaderno, con su lección: con ella se guarda lo que escribe el alumno. */
  const cuadernos = new Map();
  /** Los enunciados de los bloques de pregunta: un examen no los repite. */
  const enBloques = new Set();
  const tiposBloque = new Set();
  const posiciones = [];
  const deBloques = [];
  /** Las afirmaciones del diagnóstico de una lección, o null si no lo lleva. */
  const diagnosticoDe = (bloques) => bloques.find((b) => b.datos.diagnostico === true)?.datos.afirmaciones ?? null;
  let diagnostico = null;
  for (const [n, l] of lecciones.entries()) {
    const html = leer(join(dir, "lecciones", l.archivo ?? `${l.slug}.html`));
    const donde = `${l.id} ${l.titulo}`;
    if (!html) { mal.push([donde, "sin escribir"]); continue; }
    if (["examen", "certificado", "plan"].includes(l.slug)) mal.push([donde, `«${l.slug}» está reservado en /aula: no puede ser el slug de una lección`]);
    // El slug es único en toda la base de datos: repetirlo en otro curso le
    // quitaría la lección al que ya la tiene, con el progreso de sus alumnos.
    const otro = (duenos.get(l.slug) ?? []).find((s) => s !== slug);
    if (otro) mal.push([donde, `su slug «${l.slug}» ya es de una lección de «${otro}»`]);
    const texto = sinBloques(html);
    const cuantas = palabras(texto);
    total += cuantas;
    if (cuantas < L.palabras[0]) mirar.push([donde, `corta: ${cuantas} palabras (${L.palabras.join("-")})`]);
    else if (cuantas > L.palabras[1]) mirar.push([donde, `larga: ${cuantas} palabras (${L.palabras.join("-")}); quizá son dos lecciones`]);

    // Las nueve partes, en lo que se puede mirar.
    if (!/^\s*<div class="prose-resumen">/.test(html)) mal.push([donde, "no empieza por «En esta lección» (prose-resumen)"]);
    if (!/prose-callout--tip">\s*<div class="prose-callout-body">\s*<strong>Quédate con esto:?<\/strong>[\s\S]{0,1500}<\/div>\s*<\/div>\s*$/.test(html)) mal.push([donde, "no acaba con «Quédate con esto»"]);
    const caja = palabras(html.match(/<div class="prose-resumen">([\s\S]*?)<\/div>/)?.[1] ?? "") - 3;
    if (fuera(caja, L.cajaResumen)) mirar.push([donde, `la caja «En esta lección» tiene ${caja} palabras (${L.cajaResumen.join("-")})`]);
    if (l.resumen && fuera(l.resumen.length, L.resumenPublico)) mirar.push([donde, `su «resumen» público tiene ${l.resumen.length} letras (${L.resumenPublico.join("-")})`]);

    if (!TIPOS.has(l.tipo)) patron(donde, `sin «tipo» en curso.json (${[...TIPOS].join(", ")})`, "lecciones sin tipo");

    const h2 = [...html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].map((m) => m[1].trim());
    if (fuera(h2.length, L.apartados)) mirar.push([donde, `${h2.length} apartados (${L.apartados.join("-")})`]);

    // El ejercicio: en su pieza, sin bloques dentro y diciendo qué deja hecho.
    const [ejercicio] = cajas(html, "ejercicio");
    const tieneEjercicio = !!ejercicio || h2.some((t) => /^(Ejercicio|Práctica|Proyecto|Caso práctico)/.test(t));
    if (tieneEjercicio) conEjercicio++;
    if (!tieneEjercicio) (conPatron ? mal : mirar).push([donde, "sin ejercicio"]);
    else if (!ejercicio) patron(donde, "el ejercicio no va en su pieza (prose-ejercicio)", "ejercicios fuera de su pieza");
    else {
      if (/data-bloque/.test(ejercicio.dentro)) mal.push([donde, "hay un bloque dentro del ejercicio: va justo después"]);
      if (!/Lo que te llevas/.test(ejercicio.dentro)) patron(donde, "el ejercicio no dice «Lo que te llevas»");
      if (l.ultimaDeModulo && !/parte \d+ de \d+/i.test(ejercicio.dentro)) patron(donde, "cierra el módulo y su ejercicio no es una parte de la pieza final («parte 2 de 5»)");
    }
    // Lo que no es el ejercicio: ahí se buscan las piezas, que el ejercicio trae siempre sus pasos.
    const sinEjercicio = ejercicio ? html.slice(0, ejercicio.desde) + html.slice(ejercicio.hasta) : html;
    const obligadas = PIEZA_DEL_TIPO[l.tipo];
    if (obligadas && !obligadas.some((p) => sinEjercicio.includes(`class="prose-${p}"`))) patron(donde, `es de tipo «${l.tipo}» y no lleva ${obligadas.map((p) => `prose-${p}`).join(" ni ")} fuera del ejercicio`);

    const piezas = PIEZAS.filter((p) => sinEjercicio.includes(`class="prose-${p}"`));
    if (piezas.length < L.piezas) mirar.push([donde, `${piezas.length} pieza visual (${L.piezas} distintas como mínimo, sin contar el ejercicio)`]);
    const suelto = corrido(html);
    const largo = Math.max(...suelto.split(CORTE).map(palabras));
    if (largo > L.muro) mirar.push([donde, `${largo} palabras seguidas sin una pieza ni un bloque (${L.muro} como mucho)`]);
    // Un gráfico sin cifras parece un dato y no lo es.
    if ([...html.matchAll(/class="prose-chart-value">([^<]*)</g)].some((m) => !/\d/.test(m[1]))) mirar.push([donde, "un gráfico de barras sin cifras («mucho», «poco»): o lleva datos o sobra"]);
    for (const b of bloquesDe(html)) if (b.nombre === "pregunta" && typeof b.datos.enunciado === "string") enBloques.add(b.datos.enunciado.trim().toLowerCase());
    const columnas = Math.max(0, ...[...html.matchAll(/<thead>([\s\S]*?)<\/thead>/g)].map((m) => (m[1].match(/<th\b/g) ?? []).length));
    if (columnas > L.columnas) mirar.push([donde, `una tabla de ${columnas} columnas (${L.columnas} como mucho: en el móvil no cabe)`]);

    // Los bloques: cuántos, cuántos preguntan y con qué se abre la lección.
    const bloques = bloquesDe(html);
    for (const b of bloques) tiposBloque.add(b.nombre);
    // Los cuadernos no cuentan en el tope: no son una actividad más, son donde se escribe el ejercicio.
    const actividades = bloques.filter((b) => b.nombre !== "cuaderno").length;
    if (fuera(actividades, L.bloques)) mirar.push([donde, `${actividades} bloques interactivos (${L.bloques.join("-")})`]);
    for (const b of bloques.filter((x) => x.nombre === "cuaderno")) {
      const clave = b.datos.clave;
      if (typeof clave !== "string" || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(clave)) mal.push([donde, "un cuaderno sin clave válida (minúsculas, cifras y guiones)"]);
      else if (cuadernos.has(clave)) mal.push([donde, `la clave de cuaderno «${clave}» ya se usa en ${cuadernos.get(clave)}`]);
      else cuadernos.set(clave, l.id);
      if (ejercicio && b.en > ejercicio.desde && b.en < ejercicio.hasta) mal.push([donde, "el cuaderno va justo después del ejercicio, no dentro"]);
      // Sin un uso posterior, la caja sobra: tiene que decirle al alumno dónde lo va a releer.
      if (typeof b.datos.uso !== "string" || !b.datos.uso.trim()) mal.push([donde, `el cuaderno «${clave}» no dice dónde se vuelve a leer lo escrito («uso»)`]);
    }
    // La parte de la pieza final se escribe: un cuaderno justo después del ejercicio.
    if (l.ultimaDeModulo && ejercicio) {
      const tras = bloques.find((b) => b.nombre === "cuaderno" && b.en >= ejercicio.hasta);
      if (!tras || /<h2\b/.test(html.slice(ejercicio.hasta, tras.en))) patron(donde, "cierra el módulo y su parte de la pieza no tiene dónde escribirse (un cuaderno justo después del ejercicio)", "partes de la pieza final sin su cuaderno");
    }
    const preguntan = bloques.filter((b) => PREGUNTAN.has(b.nombre));
    for (const b of bloques) {
      if (b.nombre === "pregunta" && Number.isInteger(b.datos.correcta)) { posiciones.push(b.datos.correcta); deBloques.push(b.datos); }
      if (EMOJI.test(sinSignos(JSON.stringify(b.datos)))) mal.push([donde, `un bloque «${b.nombre}» lleva un emoji`]);
    }
    // El cierre del módulo: sus ideas y un bloque que las mezcla.
    const cierre = html.search(/<h2[^>]*>\s*Antes del examen/);
    if (l.ultimaDeModulo && cierre === -1) patron(donde, "cierra el módulo sin «Antes del examen»", "módulos que cierran sin «Antes del examen»");
    else if (l.ultimaDeModulo && !preguntan.some((b) => b.en > cierre)) patron(donde, "«Antes del examen» no trae un bloque que mezcle el módulo");
    // Una cuenta se practica y se corrige sola: un bloque que pregunte justo después del ejercicio.
    if (l.tipo === "cuenta" && ejercicio && !l.ultimaDeModulo) {
      const tras = preguntan.find((b) => b.en >= ejercicio.hasta);
      if (!tras || /<h2\b/.test(html.slice(ejercicio.hasta, tras.en))) patron(donde, "es una cuenta y su ejercicio no se corrige solo (un bloque que pregunte justo después)");
    }
    if (preguntan.length < L.preguntan) patron(donde, `${preguntan.length} bloque que pregunte (${L.preguntan} como mínimo)`, "lecciones con menos de dos bloques que pregunten");

    const primerApartado = html.search(/<h2\b/);
    const abre = bloques.find((b) => primerApartado === -1 || b.en < primerApartado);
    if (n === 0) {
      diagnostico = diagnosticoDe(bloques);
      if (!diagnostico) patron("Curso", "la lección 1.1 no lleva el diagnóstico (un bloque con \"diagnostico\": true)");
      else if (new Set(diagnostico.map((a) => a.verdadero)).size < 2) patron(donde, "el diagnóstico es todo verdadero o todo falso: se acierta sin pensar");
    } else {
      const repasa = abre?.datos.repasa;
      const destino = lecciones[orden.get(repasa) ?? -1];
      const anterior = lecciones[n - 1];
      if (!abre || !repasa) patron(donde, "no abre con un bloque de repaso («repasa»)", "lecciones que no abren con un repaso");
      else if (!destino || orden.get(repasa) >= n) mal.push([donde, `repasa «${repasa}», que no es una lección anterior del curso`]);
      else if (l.primeraDeModulo && destino.modulo !== anterior.modulo) mal.push([donde, "abre módulo: su repaso tiene que ser de una lección del módulo anterior"]);
      else if (!l.primeraDeModulo && destino.slug !== anterior.slug) mal.push([donde, `su repaso tiene que ser de la lección anterior («${anterior.slug}»)`]);
    }
    if (n === lecciones.length - 1 && n > 0) {
      const repetido = diagnosticoDe(bloques);
      const textos = (lista) => (lista ?? []).map((a) => a.texto).sort().join("|");
      if (!repetido) patron("Curso", "la última lección no repite el diagnóstico");
      else if (diagnostico && textos(repetido) !== textos(diagnostico)) mal.push([donde, "el diagnóstico no trae las mismas afirmaciones que el de la lección 1.1"]);
    }

    // Dos lecciones seguidas con las mismas piezas en el mismo orden cansan.
    const secuencia = [...html.matchAll(/class="prose-(dato|chart|vs|table|pasos|hitos)"|data-bloque="([a-z0-9-]+)"/g)].map((m) => m[1] ?? m[2]).join(" ");
    if (secuencia && secuencia === secuenciaAnterior) mirar.push([donde, "las mismas piezas, y en el mismo orden, que la lección anterior"]);
    secuenciaAnterior = secuencia;

    const terminos = [...html.matchAll(/href="\/glosario\/([a-z0-9-]+)"/g)].map((m) => m[1]);
    for (const t of new Set(terminos)) if (!conFicha.has(t)) mal.push([donde, `enlaza /glosario/${t}, que no tiene ficha`]);
    if (new Set(terminos).size < L.terminos) mirar.push([donde, "no enlaza ningún término del diccionario"]);
    const repetido = terminos.find((t, i) => terminos.indexOf(t) !== i);
    if (repetido) mirar.push([donde, `enlaza dos veces «${repetido}»: solo en la primera aparición`]);
    for (const [, g] of html.matchAll(/href="\/guias\/([a-z0-9-]+)"/g)) if (!guias.includes(`slug: "${g}"`)) mal.push([donde, `enlaza /guias/${g}, que no está publicada`]);
    for (const [, k] of html.matchAll(/href="\/cursos\/([a-z0-9-]+)"/g)) if (!cursos.has(k)) mal.push([donde, `enlaza /cursos/${k}, que no existe`]);

    if (EMOJI.test(sinSignos(texto))) mal.push([donde, "lleva un emoji"]);
    if (/prose-callout-icon/.test(html)) mal.push([donde, "callout con icono-emoji"]);
    if (/href="https?:/.test(html)) mal.push([donde, "enlace externo en el texto"]);
    if (/<!--/.test(html)) mal.push([donde, "quedan comentarios de la plantilla"]);
    if (/style="(?!width:)/.test(html)) mal.push([donde, "estilos escritos a mano"]);

    // La redacción, en lo que se puede contar.
    const todas = frases(html).filter(Boolean);
    const largas = todas.filter((f) => f.split(" ").length > L.fraseMaxima);
    if (largas.length) mirar.push([donde, `${largas.length} frase(s) de más de ${L.fraseMaxima} palabras: «${largas[0].slice(0, 60)}…»`]);
    const media = todas.reduce((t, f) => t + f.split(" ").length, 0) / Math.max(1, todas.length);
    if (media > L.fraseMedia) mirar.push([donde, `frases de ${Math.round(media)} palabras de media (${L.fraseMedia} como mucho)`]);
    // Párrafos y negritas, en el texto corrido: los pasos, las listas y el
    // ejercicio llevan su negrita por estructura, y no cuentan.
    const parrafos = [...suelto.matchAll(/<p>([\s\S]*?)<\/p>/g)].map((m) => m[1]);
    const parrafo = Math.max(0, ...parrafos.map(palabras));
    if (parrafo > L.parrafo) mirar.push([donde, `un párrafo de ${parrafo} palabras (${L.parrafo} como mucho)`]);
    const negritas = parrafos.reduce((t, p) => t + (p.match(/<strong>/g) ?? []).length, 0);
    if (negritas > L.negritas) mirar.push([donde, `${negritas} negritas en los párrafos (${L.negritas} como mucho: una por apartado)`]);

    // 130 palabras por minuto, contando el texto de los bloques, y un minuto por bloque.
    const estimados = palabras(html.replace(/<script[^>]*>|<\/script>/g, " ")) / 130 + bloques.length;
    if (Math.abs(l.minutos - estimados) / estimados > L.desvioMinutos) mirar.push([donde, `anuncia ${l.minutos} min y son unos ${Math.round(estimados)}`]);
  }
  if (tiposBloque.size < L.tiposBloque) mirar.push(["Curso", `${tiposBloque.size} tipos de bloque distintos (${L.tiposBloque} como mínimo)`]);
  const largasEnBloques = deBloques.filter(esLaMasLarga).length;
  if (deBloques.length >= 5 && largasEnBloques / deBloques.length > L.masLarga) patron("Curso", `en las preguntas de las lecciones, la correcta es la más larga en ${largasEnBloques} de ${deBloques.length}`, "preguntas de lección donde la correcta es casi siempre la más larga");
  // En los bloques de pregunta, la correcta no cae siempre en el mismo sitio.
  if (posiciones.length >= 8) {
    for (const p of [0, 1, 2, 3]) {
      const parte = posiciones.filter((x) => x === p).length / posiciones.length;
      if (parte > L.posicion) mirar.push(["Curso", `en los bloques de pregunta, la correcta es la ${"ABCD"[p]} en ${posiciones.filter((x) => x === p).length} de ${posiciones.length}`]);
    }
  }

  // ── Los bancos ──────────────────────────────────────────────────────────
  const banco = (nombre) => JSON.parse(leer(join(dir, "preguntas", `${nombre}.json`)) || "[]");
  const mirarBanco = (nombre, preguntas, [minimo, liston], deEstas, porLeccion) => {
    if (preguntas.length < minimo) mal.push([nombre, `${preguntas.length} preguntas (${minimo} como mínimo)`]);
    else if (preguntas.length < liston) patron(nombre, `${preguntas.length} preguntas (el listón son ${liston}: el doble de las que salen)`, "bancos por debajo del doble de lo que sale");
    const cuenta = new Map();
    for (const p of preguntas) cuenta.set(p.leccion, (cuenta.get(p.leccion) ?? 0) + 1);
    const sin = deEstas.filter((l) => !cuenta.has(l.slug));
    if (sin.length) (conPatron ? mal : mirar).push([nombre, `ninguna pregunta de ${sin.map((l) => l.id).join(", ")}`]);
    // De un taller basta una: enseña a hacer la pieza, no teoría nueva.
    const pocas = deEstas.filter((l) => cuenta.has(l.slug) && cuenta.get(l.slug) < (l.tipo === "taller" ? L.porTaller : porLeccion));
    if (pocas.length) patron(nombre, `menos de ${porLeccion} preguntas de ${pocas.map((l) => l.id).join(", ")}`, "bancos con lecciones poco preguntadas");
    for (const p of preguntas) {
      if (p.opciones?.length !== 4) mal.push([nombre, `${p.clave}: ${p.opciones?.length ?? 0} opciones (4)`]);
      if (p.opciones?.some((o) => /(todas|ninguna) (de )?las (anteriores|respuestas)/i.test(o))) mal.push([nombre, `${p.clave}: opción «todas / ninguna de las anteriores»`]);
      if (!p.explicacion) mal.push([nombre, `${p.clave}: sin explicación`]);
      if (!p.leccion) mal.push([nombre, `${p.clave}: sin lección que repasar`]);
      if (EMOJI.test(sinSignos(JSON.stringify(p)))) mal.push([nombre, `${p.clave}: lleva un emoji`]);
    }
    for (const p of [0, 1, 2, 3]) {
      const veces = preguntas.filter((x) => x.correcta === p).length;
      if (preguntas.length >= 8 && veces / preguntas.length > L.posicion) mirar.push([nombre, `la correcta es la ${"ABCD"[p]} en ${veces} de ${preguntas.length}`]);
    }
    const largas = preguntas.filter(esLaMasLarga);
    if (preguntas.length >= 8 && largas.length / preguntas.length > L.masLarga) patron(nombre, `la correcta es la más larga en ${largas.length} de ${preguntas.length}`, "bancos donde la correcta es casi siempre la más larga");
    // «La segunda disimula»: al barajar, la explicación acaba señalando otra opción.
    const porSitio = preguntas.filter((p) => /\b(la|las) (primera|segunda|tercera|cuarta|última)s?( y la (primera|segunda|tercera|cuarta|última))? (opci|respuesta|disimula|es un|ha |son )/i.test(p.explicacion ?? ""));
    if (porSitio.length) mirar.push([nombre, `la explicación nombra una opción por su sitio: ${porSitio.map((p) => p.clave).join(", ")}`]);
    const copiadas = preguntas.filter((p) => enBloques.has((p.enunciado ?? "").trim().toLowerCase()));
    if (copiadas.length) mirar.push([nombre, `repiten un bloque de la lección: ${copiadas.map((p) => p.clave).join(", ")}`]);
    const negadas = preguntas.filter((p) => /\bNO\b|\bEXCEPTO\b|¿[Cc]uál (de [^?]{0,60})?no /.test(p.enunciado ?? ""));
    if (negadas.length) patron(nombre, `enunciados en negativo: ${negadas.map((p) => p.clave).join(", ")}`, "preguntas con el enunciado en negativo");
    const conTipo = preguntas.filter((p) => TIPOS_PREGUNTA.has(p.tipo));
    if (conTipo.length < preguntas.length) patron(nombre, `${preguntas.length - conTipo.length} preguntas sin «tipo» (${[...TIPOS_PREGUNTA].join(", ")})`, "bancos con preguntas sin tipo");
    else if (conTipo.filter((p) => p.tipo !== "recordar").length < preguntas.length * L.casos) patron(nombre, "menos de la mitad son de aplicar o de caso");
    return cuenta;
  };
  for (const m of c.modulos) mirarBanco(`Examen ${m.orden}`, banco(`modulo-${m.orden}`), L.bancoModulo, lecciones.filter((l) => l.modulo === m.orden), L.porLeccionModulo);
  const final = banco("final");
  const enFinal = mirarBanco("Examen final", final, L.bancoFinal, lecciones, L.porLeccionFinal);
  // El sorteo es al azar sobre el banco entero: un módulo con pocas preguntas
  // puede quedarse fuera de un examen final.
  for (const m of c.modulos) {
    const suyas = lecciones.filter((l) => l.modulo === m.orden).reduce((t, l) => t + (enFinal.get(l.slug) ?? 0), 0);
    const justo = (final.length * m.lecciones.length) / lecciones.length;
    if (Math.abs(suyas - justo) > L.desvioFinal) mirar.push(["Examen final", `el módulo ${m.orden} tiene ${suyas} preguntas y por sus lecciones le tocan unas ${Math.round(justo)}`]);
  }

  // ── Lo que va fuera de la carpeta ───────────────────────────────────────
  if (!tieneClave(PORTADAS, slug)) mal.push(["Imagen", "sin portada en PORTADA_IMAGEN (PortadaCurso.tsx)"]);
  if (!tieneClave(PEGATINAS, slug)) mal.push(["Imagen", "sin pegatina en PEGATINA_CURSO (cursosPegatinas.ts)"]);
  for (const f of ["portada-cuaderno.webp", "pegatina.webp"]) if (!existsSync(join("public", "cursos", slug, f))) mirar.push(["Imagen", `no está public/cursos/${slug}/${f}`]);
  if (!tieneClave(LOGROS, slug)) mal.push(["Logro", "sin icono propio en CURSO_BADGE_ICON_BY_SLUG (logros.tsx)"]);
  const seo = seoDe(slug);
  if (!seo) patron("Ficha", "sin entrada en CURSO_SEO: le faltan el título, «para quién es» y las preguntas frecuentes", "la ficha, sin «para quién es» ni preguntas frecuentes");
  else for (const campo of ["para", "faq"]) if (!new RegExp(`\\b${campo}: [{[]`).test(seo)) patron("Ficha", `a su entrada de CURSO_SEO le falta «${campo}»`);

  for (const [que, veces] of pendiente) mirar.push(["Para el patrón 2", veces > 1 ? `${que}: ${veces}` : que]);
  return { c, lecciones, mal, mirar, media: Math.round(total / lecciones.length), conEjercicio, conPatron, pendiente: pendiente.size };
}

const args = process.argv.slice(2);
const soloTerminados = args.includes("--terminados");
const pedido = args.find((a) => !a.startsWith("--"));
if (pedido && !cursos.has(pedido)) {
  console.error(`No existe scripts/cursos/${pedido}. Hay: ${slugs.join(", ")}`);
  process.exit(1);
}

let fallos = 0;
if (soloTerminados) {
  for (const s of slugs) {
    if (!cursos.get(s).published) continue;
    const r = revisar(s);
    fallos += r.mal.length;
    for (const [donde, que] of r.mal) console.log(`${R}✗${N} curso ${s} · ${donde}: ${que}`);
  }
  if (fallos) console.log(`\n${R}${fallos} incumplimientos en cursos terminados.${N} El detalle: npm run check:curso -- <slug>`);
} else if (pedido) {
  const r = revisar(pedido);
  fallos = r.mal.length;
  console.log(`\n${r.c.titulo} ${G}· patrón ${r.c.patron ?? 1} · ${r.c.modulos.length} módulos, ${r.lecciones.length} lecciones, ${r.media} palabras de media, ${r.conEjercicio} con ejercicio, revisado el ${r.c.revisado ?? "—"}${N}\n`);
  for (const [signo, lista] of [[`${R}✗${N}`, r.mal], [`${A}!${N}`, r.mirar]]) {
    let ultimo = "";
    // Lo del curso entero, junto y arriba; lo demás, en el orden de las lecciones.
    const deCurso = (d) => d === "Curso";
    for (const [donde, que] of [...lista.filter(([d]) => deCurso(d)), ...lista.filter(([d]) => !deCurso(d))]) {
      if (donde !== ultimo) console.log(`  ${donde}`);
      console.log(`    ${signo} ${que}`);
      ultimo = donde;
    }
  }
  console.log(`\n${fallos ? `${R}${fallos} incumplimientos${N}` : `${V}Sin incumplimientos${N}`} · ${r.mirar.length} puntos que mirar\n${G}Esto cuenta; no lee. La nota de calidad la ponen quien lo lee y su revisor: CURSOS.md § 9.${N}\n`);
} else {
  console.log(`\n${"Curso".padEnd(28)}${"patrón".padStart(7)}${"✗".padStart(5)}${"!".padStart(5)}${"le falta".padStart(10)}${"palabras".padStart(10)}${"ejercicios".padStart(12)}   revisado`);
  for (const s of slugs) {
    const r = revisar(s);
    fallos += r.mal.length;
    const falta = r.conPatron ? "—" : `${r.pendiente} cosas`;
    console.log(`${s.padEnd(28)}${String(r.c.patron ?? 1).padStart(7)}${String(r.mal.length).padStart(5)}${String(r.mirar.length - r.pendiente).padStart(5)}${falta.padStart(10)}${String(r.media).padStart(10)}${`${r.conEjercicio}/${r.lecciones.length}`.padStart(12)}   ${r.c.revisado ?? "—"}`);
  }
  console.log(`\n${G}«le falta»: lo que el patrón 2 pide y el curso aún no tiene. El detalle: npm run check:curso -- <slug>${N}\n`);
}
process.exit(fallos ? 1 : 0);
