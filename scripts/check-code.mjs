/**
 * Guardarraíl de calidad de código.
 *
 *   npm run check
 *
 * No pretende dejar el proyecto sin ningún aviso de ESLint — eso obligaría a
 * arreglar de golpe 26 errores de react-hooks que hoy no molestan a nadie.
 * Lo que hace es impedir que vuelvan a aparecer los problemas que YA se
 * limpiaron, que están a cero y que por tanto se pueden exigir sin excusas.
 *
 * Si alguna comprobación falla, sale con código 1 y dice exactamente dónde.
 */
import { execSync } from "node:child_process";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const RED = "\x1b[31m", GREEN = "\x1b[32m", YELLOW = "\x1b[33m", DIM = "\x1b[2m", OFF = "\x1b[0m";

/**
 * Reglas de ESLint con tolerancia CERO. Están a 0 desde la limpieza de agosto
 * de 2026; cualquier aparición nueva es, por definición, código recién escrito.
 */
const ZERO_TOLERANCE = {
  "@typescript-eslint/no-explicit-any":
    "Usa un tipo concreto. Para un join de Supabase, describe con un alias los campos que de verdad lees.",
  "@typescript-eslint/no-unused-vars":
    "Borra el import, la variable o el parámetro. Si es un estado del que solo usas el setter: const [, setX] = useState(...).",
};

const problems = [];

// ── 1) Reglas de ESLint a cero ────────────────────────────────────────────
function checkEslint() {
  let raw = "";
  try {
    raw = execSync("npx eslint src -f json", { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
  } catch (err) {
    // ESLint sale con código != 0 cuando hay errores; el JSON sigue en stdout.
    raw = err.stdout?.toString() ?? "";
  }
  if (!raw.trim()) {
    problems.push(["ESLint", "No se pudo ejecutar ESLint o no devolvió resultados."]);
    return;
  }

  const results = JSON.parse(raw);
  const hits = {};
  for (const file of results) {
    for (const m of file.messages) {
      if (!(m.ruleId in ZERO_TOLERANCE)) continue;
      (hits[m.ruleId] ??= []).push(`${file.filePath.split(/src[\\/]/)[1]}:${m.line}`);
    }
  }

  for (const [rule, hint] of Object.entries(ZERO_TOLERANCE)) {
    const found = hits[rule] ?? [];
    if (found.length === 0) {
      console.log(`${GREEN}✓${OFF} ${rule} ${DIM}— 0 casos${OFF}`);
    } else {
      console.log(`${RED}✗${OFF} ${rule} ${RED}— ${found.length} caso(s)${OFF}`);
      found.slice(0, 12).forEach((f) => console.log(`    src/${f}`));
      if (found.length > 12) console.log(`    ${DIM}… y ${found.length - 12} más${OFF}`);
      problems.push([rule, hint]);
    }
  }
}

// ── 2) Metadata: títulos y descripciones que Google no corte ──────────────
// El layout raíz añade SUFIJO a cada título con `template`. Tres cosas pueden
// ir mal, y las tres pasaron de verdad en agosto de 2026:
//
//   · Repetir el sufijo en la página lo duplica en la pestaña y en Google. Se
//     busca también el antiguo (" | AdelinBTC Academy"), por si alguien copia
//     el title de una página vieja o de un commit anterior.
//   · Título largo. Google corta el resultado sobre los 60 caracteres, sufijo
//     incluido, así que al title propio le quedan TITULO_MAX. Las 7 guías se
//     cortaban, y la de fiscalidad llegaba a 101.
//   · Descripción larga. Se corta sobre los 160. La de fiscalidad tenía 341.
//
// Solo se miran los campos de `metadata`, indentados a 2 (el valor de una
// description suele caer en la línea siguiente, a 4). Los de `openGraph` van a
// 4 y 6 y quedan fuera a propósito: no llevan sufijo, los leen las redes y
// nadie los corta tan pronto como Google.
const SUFIJO = " | AdelinBTC";
const TITULO_MAX = 60 - SUFIJO.length;
const DESC_MAX = 160;

function checkMetadata() {
  const duplicados = [];
  const titulosLargos = [];
  const descLargas = [];

  const walk = (dir) => {
    for (const entry of readdirSync(dir)) {
      const p = join(dir, entry);
      if (statSync(p).isDirectory()) { walk(p); continue; }
      if (!/\.tsx?$/.test(entry)) continue;

      // El layout raíz define el `template`, así que su title no lleva sufijo y
      // no se le aplican esas dos reglas. Su description sí cuenta: es la de la
      // portada.
      const esLayoutRaiz = p.endsWith(join("src", "app", "layout.tsx"));
      // Se parte con /\r?\n/ y no con "\n": buena parte de los archivos del
      // repo son CRLF, y ese \r superviviente al final de cada línea rompe
      // cualquier ancla `$` que no venga precedida de \s*.
      const lineas = readFileSync(p, "utf8").split(/\r?\n/);

      lineas.forEach((line, i) => {
        const ref = `${p.split(/src[\\/]/)[1]}:${i + 1}`;

        const t = !esLayoutRaiz && line.match(/^  title: "(.*)",?\s*$/);
        if (t) {
          if (/\| AdelinBTC( Academy)?$/.test(t[1])) duplicados.push(ref);
          else if (t[1].length > TITULO_MAX) titulosLargos.push([ref, t[1].length]);
        }

        // En el layout raíz la descripción es una constante suelta que luego se
        // reutiliza en metadata, openGraph y twitter.
        const d = esLayoutRaiz
          ? line.match(/^const description =$/) && lineas[i + 1]?.match(/^  "(.*)";\s*$/)
          : line.match(/^  description: "(.*)",?\s*$/) ||
            (/^  description:\s*$/.test(line) && lineas[i + 1]?.match(/^    "(.*)",?\s*$/));
        if (d && d[1].length > DESC_MAX) descLargas.push([ref, d[1].length]);
      });
    }
  };
  walk(join("src", "app"));

  const informar = (lista, campo, okMsg, koMsg, pista) => {
    if (lista.length === 0) {
      console.log(`${GREEN}✓${OFF} ${okMsg} ${DIM}— 0 casos${OFF}`);
      return;
    }
    console.log(`${RED}✗${OFF} ${koMsg} ${RED}— ${lista.length} caso(s)${OFF}`);
    lista.forEach((x) => {
      const [f, n] = Array.isArray(x) ? x : [x, null];
      console.log(`    src/${f}${n === null ? "" : ` ${DIM}— ${n} caracteres${OFF}`}`);
    });
    problems.push([campo, pista]);
  };

  informar(duplicados, "metadata.title",
    "metadata.title sin sufijo duplicado", "metadata.title con sufijo duplicado",
    `Quita "${SUFIJO}" del title: el layout raíz ya lo añade con \`template\`.`);

  informar(titulosLargos, "metadata.title",
    `metadata.title dentro de ${TITULO_MAX} caracteres`, "metadata.title demasiado largo",
    `Recorta el title a ${TITULO_MAX} caracteres: con el sufijo "${SUFIJO}" Google lo corta pasados los 60.`);

  informar(descLargas, "metadata.description",
    `metadata.description dentro de ${DESC_MAX} caracteres`, "metadata.description demasiado larga",
    `Recorta la description a ${DESC_MAX} caracteres: Google corta ahí el fragmento del resultado.`);
}

// ── 3) Fechas releídas desde texto ────────────────────────────────────────
// `new Date(algo.toLocaleString(...))` escribe una fecha como texto y deja que
// `new Date` la vuelva a leer — y al leerla la interpreta en la zona horaria
// DE LA MÁQUINA, no en la del `timeZone` que se pidió. El resultado sale
// desplazado tantas horas como el offset de quien mira, y en un componente de
// cliente eso es la zona del visitante.
//
// Es traicionero porque en UTC da el resultado correcto: el servidor va en
// UTC, así que en desarrollo y en el render del servidor parece que funciona.
// Pasó en el Radar: el PCE de las 08:30 ET salía a las 17:30 en Rumanía.
//
// La forma correcta es `Intl.DateTimeFormat(...).formatToParts()`, que
// devuelve números y nunca pasa por texto (ver etTimeToMadrid en RadarClient).
function checkDateReparse() {
  // Los comentarios se vacían antes de mirar: si no, el comentario que CITA el
  // antipatrón para explicar por qué no usarlo se marca a sí mismo. Se
  // sustituyen por espacios en vez de borrarse para no mover los números de
  // línea que se enseñan al fallar.
  const sinComentarios = (src) =>
    src
      .replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, " "))
      .replace(/\/\/[^\n]*/g, (m) => " ".repeat(m.length));

  const offenders = [];
  const walk = (dir) => {
    for (const entry of readdirSync(dir)) {
      const p = join(dir, entry);
      if (statSync(p).isDirectory()) { walk(p); continue; }
      if (!/\.tsx?$/.test(entry)) continue;
      const src = sinComentarios(readFileSync(p, "utf8"));
      src.split("\n").forEach((line, i) => {
        if (/new Date\s*\([^)]*\.toLocaleString\s*\(/.test(line)) {
          offenders.push(`${p.split(/src[\\/]/)[1]}:${i + 1}`);
        }
      });
    }
  };
  walk("src");

  if (offenders.length === 0) {
    console.log(`${GREEN}✓${OFF} fechas sin releer desde texto ${DIM}— 0 casos${OFF}`);
  } else {
    console.log(`${RED}✗${OFF} new Date(...toLocaleString(...)) ${RED}— ${offenders.length} caso(s)${OFF}`);
    offenders.forEach((f) => console.log(`    src/${f}`));
    problems.push([
      "Fecha releída desde texto",
      "new Date(x.toLocaleString({timeZone})) se interpreta en la zona de la máquina, " +
        "no en la pedida. Usa Intl.DateTimeFormat(...).formatToParts() y monta la fecha " +
        "con Date.UTC a partir de los números.",
    ]);
  }
}

// ── 4) CSS de guías fuera de su sitio ─────────────────────────────────────
// AGENTS.md: cada guía lleva su propio [slug].css. Si aparece una guía nueva
// sin él, su CSS ha acabado en guias.css o en globals.css.
//
// Era un aviso mientras las tres primeras guías vivían dentro de guias.css.
// Desde el 03-10-2026 están separadas y el recuento es cero, así que ahora falla.
function checkGuideCss() {
  const guiasDir = join("src", "app", "guias");
  const missing = [];
  for (const entry of readdirSync(guiasDir)) {
    const dir = join(guiasDir, entry);
    if (!statSync(dir).isDirectory()) continue;
    const files = readdirSync(dir);
    if (!files.includes("page.tsx")) continue;
    if (!files.some((f) => f.endsWith(".css"))) missing.push(entry);
  }

  if (missing.length === 0) {
    console.log(`${GREEN}✓${OFF} cada guía tiene su propio CSS ${DIM}— 0 casos${OFF}`);
  } else {
    console.log(`${RED}✗${OFF} guías sin CSS propio ${RED}— ${missing.length} caso(s)${OFF}: ${missing.join(", ")}`);
    problems.push([
      "CSS de guías",
      "Cada guía lleva su src/app/guias/<slug>/<slug>.css, importado en su page.tsx. Nunca en guias.css ni en globals.css (CODIGO.md).",
    ]);
  }
}

// ── 5b) Cada guía enseña sus fuentes: capturas reales ─────────────────────
// Una guía que dice «BNB Chain publicó la quema» convence menos que una que la
// enseña. El admin lo pidió como regla y se olvidó en cinco guías seguidas
// (Litecoin, Zcash, Monero, Cardano y Chainlink); el 19-12-2026 lo llamó «un
// fallo muy grave». Desde entonces, toda guía auditada o publicada a partir de
// esa fecha lleva al menos MIN_CAPTURAS <GuiaCaptura> de sus fuentes clave,
// sacadas con la skill capturas-guia, y cada archivo existe en public/.
// Las anteriores quedan en TAREAS.md para ponérselas al revisarlas.
const MIN_CAPTURAS = 3;
const CAPTURAS_DESDE = "2026-12-19";
function checkGuiasCapturas() {
  const fuente = readFileSync(join("src", "lib", "guides.ts"), "utf8");
  const exigidas = new Set();
  for (const trozo of fuente.split(/\n  \{\n/).slice(1)) {
    const slug = trozo.match(/slug: "([^"]*)"/)?.[1];
    const fechas = [...trozo.matchAll(/\n    (?:auditada|publicadaEl): "(\d{4}-\d{2}-\d{2})"/g)].map((m) => m[1]);
    if (slug && fechas.some((f) => f >= CAPTURAS_DESDE)) exigidas.add(slug);
  }
  const faltas = [];
  for (const slug of exigidas) {
    const page = join("src", "app", "guias", slug, "page.tsx");
    let src = "";
    try { src = readFileSync(page, "utf8"); } catch { continue; }
    const archivos = [...src.matchAll(/<GuiaCaptura[^>]*archivo="([^"]+)"/g)].map((m) => m[1]);
    const rotas = archivos.filter((a) => { try { statSync(join("public", a)); return false; } catch { return true; } });
    if (archivos.length < MIN_CAPTURAS) faltas.push(`${slug}: ${archivos.length} captura(s), mínimo ${MIN_CAPTURAS}`);
    rotas.forEach((a) => faltas.push(`${slug}: no existe public${a}`));
  }
  if (faltas.length === 0) {
    console.log(`${GREEN}✓${OFF} guías con capturas reales de sus fuentes ${DIM}— ${exigidas.size} exigidas${OFF}`);
    return;
  }
  console.log(`${RED}✗${OFF} guías sin capturas reales de sus fuentes ${RED}— ${faltas.length} caso(s)${OFF}`);
  faltas.forEach((f) => console.log(`    ${DIM}· ${f}${OFF}`));
  problems.push([
    "capturas",
    `Toda guía auditada o publicada desde el ${CAPTURAS_DESDE} lleva al menos ${MIN_CAPTURAS} capturas reales de sus fuentes clave con <GuiaCaptura>, sacadas con la skill capturas-guia. Sin ellas no está terminada.`,
  ]);
}

// ── 5c) Cada guía contesta a lo que la gente busca ───────────────────────
// El 28-12-2026 se compararon las guías con 2.051 búsquedas reales. Nueve no
// tenían preguntas frecuentes, y la de fiscalidad no tenía un apartado para
// «tengo que declarar si no he vendido». La auditoría ya pedía hacer la lista,
// pero nadie comprobaba que existiera ni que la guía la contestara. Ahora:
//
//   · toda guía lleva un apartado de preguntas frecuentes con MIN_PREGUNTAS, y
//   · toda guía auditada o publicada desde BUSQUEDAS_DESDE tiene su lista en
//     scripts/busquedas-guias.json, con MIN_BUSQUEDAS como mínimo, y cada
//     búsqueda dice DÓNDE se contesta: el id de un apartado o la pregunta.
const MIN_PREGUNTAS = 5;
const MIN_BUSQUEDAS = 8;
const BUSQUEDAS_DESDE = "2026-12-29";
const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
function checkGuiasBusquedas() {
  const fuente = readFileSync(join("src", "lib", "guides.ts"), "utf8");
  const listas = JSON.parse(readFileSync(join("scripts", "busquedas-guias.json"), "utf8"));
  const faltas = [];
  let total = 0;
  for (const trozo of fuente.split(/\n  \{\n/).slice(1)) {
    const slug = trozo.match(/slug: "([^"]*)"/)?.[1];
    if (!slug) continue;
    let src = "";
    try { src = readFileSync(join("src", "app", "guias", slug, "page.tsx"), "utf8"); } catch { continue; }
    total++;
    const vista = src.match(/Revisada el <strong>\s*(\d+) de (\p{L}+) de (\d{4})/u);
    const enPagina = vista && `${vista[3]}-${String(MESES.indexOf(vista[2]) + 1).padStart(2, "0")}-${vista[1].padStart(2, "0")}`;
    const enMapa = trozo.match(/\n    revisadaEl: "([^"]*)"/)?.[1];
    if (!enPagina || enPagina !== enMapa) faltas.push(`${slug}: la página dice «Revisada el» ${enPagina ?? "(nada)"} y guides.ts, revisadaEl ${enMapa ?? "(nada)"}`);

    const bloque = src.match(/titulo="Preguntas frecuentes[^"]*"[\s\S]*?<\/GuiaSeccion>/)?.[0] ?? "";
    const preguntas = [...bloque.matchAll(/<h3[^>]*>\s*([\s\S]*?)\s*<\/h3>/g)].map((m) => m[1]);
    if (preguntas.length < MIN_PREGUNTAS) faltas.push(`${slug}: ${preguntas.length} pregunta(s) frecuente(s), mínimo ${MIN_PREGUNTAS}`);

    const fechas = [...trozo.matchAll(/\n    (?:auditada|publicadaEl): "(\d{4}-\d{2}-\d{2})"/g)].map((m) => m[1]);
    const lista = listas[slug];
    if (!lista) {
      if (fechas.some((f) => f >= BUSQUEDAS_DESDE)) faltas.push(`${slug}: sin su lista en scripts/busquedas-guias.json`);
      continue;
    }
    if (lista.length < MIN_BUSQUEDAS) faltas.push(`${slug}: ${lista.length} búsqueda(s) en su lista, mínimo ${MIN_BUSQUEDAS}`);
    const ids = new Set([...src.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));
    for (const { busca, en } of lista) {
      if (!ids.has(en) && !preguntas.includes(en)) faltas.push(`${slug}: «${busca}» dice contestarse en «${en}», que no existe en la guía`);
    }
  }
  if (faltas.length === 0) {
    console.log(`${GREEN}✓${OFF} guías que contestan a lo que se busca ${DIM}— ${total} guías, ${Object.keys(listas).length} con su lista${OFF}`);
    return;
  }
  console.log(`${RED}✗${OFF} guías que no contestan a lo que se busca ${RED}— ${faltas.length} caso(s)${OFF}`);
  faltas.forEach((f) => console.log(`    ${DIM}· ${f}${OFF}`));
  problems.push([
    "búsquedas",
    `Toda guía lleva ${MIN_PREGUNTAS} preguntas frecuentes como mínimo y su lista de búsquedas reales (npm run busquedas -- "tema") en scripts/busquedas-guias.json, con dónde se contesta cada una. AUDITORIA-SEO.md, Fase 1. Y su fecha «Revisada el» es la misma que revisadaEl en guides.ts, que va al sitemap.`,
  ]);
}

// ── 5) Cada guía trae lo que el plan SEO le exige ─────────────────────────
// Una guía es un componente propio, no una plantilla, así que estas cuatro cosas
// hay que ponerlas a mano en cada una y nada las cazaba:
//
//   · su `alternates.canonical` (punto 4 del plan),
//   · su `<GuideBreadcrumbJsonLd>` (punto 6): el Article y las migas,
//   · su `<GuiaFinal>` (que incluye `<GuiasRelacionadas>`), a la vista sin sesión: sin él la guía no recibe más
//     enlace interno que el de `/guias`, y Google la trata como periférica,
//   · y su alta en el array `GUIDES`, sin la cual **es invisible para Google**
//     porque el sitemap recorre ese array y no la carpeta.
//
// Olvidar cualquiera de las cuatro no rompe nada visible: la guía se ve
// perfectamente en el navegador y el fallo solo se nota semanas después, al
// mirar por qué no aparece en las búsquedas.
function checkGuiasSeo() {
  const guiasDir = join("src", "app", "guias");
  const registradas = new Set(
    [...readFileSync(join("src", "lib", "guides.ts"), "utf8").matchAll(/slug: "([^"]*)"/g)].map((m) => m[1])
  );

  const faltas = [];
  for (const entry of readdirSync(guiasDir)) {
    const dir = join(guiasDir, entry);
    if (!statSync(dir).isDirectory()) continue;
    const page = join(dir, "page.tsx");
    if (!readdirSync(dir).includes("page.tsx")) continue;

    const src = readFileSync(page, "utf8");
    const problemas = [];

    if (!src.includes(`canonical: "/guias/${entry}"`)) {
      problemas.push(`falta alternates: { canonical: "/guias/${entry}" }`);
    }
    if (!src.includes("<GuideBreadcrumbJsonLd")) {
      problemas.push("falta <GuideBreadcrumbJsonLd slug={SLUG} />");
    }
    // Desde el 30-11-2026 las recomendadas van dentro de <GuiaFinal> (que pinta
    // el cierre y <GuiasRelacionadas>), justo tras el quiz.
    if (!src.includes("<GuiaFinal") && !src.includes("<GuiasRelacionadas")) {
      problemas.push("falta <GuiaFinal slug={SLUG}> (cierre y guías relacionadas), justo después del quiz");
    }
    if (!registradas.has(entry)) {
      problemas.push("no está en el array GUIDES de src/lib/guides.ts, así que no entra en el sitemap");
    }

    if (problemas.length) faltas.push([entry, problemas]);
  }

  // El orden de publicación. Una guía ascendida de BORRADORES a GUIDES lleva
  // `publicadaEl`; sin ella queda por detrás de los borradores publicados y deja
  // de ser «la última» en la portada y en /guias (pasó el 06-12-2026). Desde la
  // primera que la lleva, todas las siguientes la llevan, y en orden.
  {
    const fuente = readFileSync(join("src", "lib", "guides.ts"), "utf8");
    const ini = fuente.indexOf("export const GUIDES:");
    const bloque = fuente.slice(ini, fuente.indexOf("\n];", ini));
    let anterior = null;
    for (const trozo of bloque.split(/\n  \{\n/).slice(1)) {
      const slug = trozo.match(/slug: "([^"]*)"/)?.[1] ?? "?";
      const fecha = trozo.match(/\n    publicadaEl: "(\d{4}-\d{2}-\d{2})"/)?.[1] ?? null;
      if (anterior && !fecha) {
        faltas.push([slug, ['en GUIDES le falta `publicadaEl: "AAAA-MM-DD"` (el día en que se publicó): sin ella no sale como la más reciente']]);
      } else if (anterior && fecha < anterior) {
        faltas.push([slug, [`su \`publicadaEl\` (${fecha}) es anterior a la de la guía de encima (${anterior}): GUIDES va en orden cronológico`]]);
      }
      if (fecha) anterior = fecha;
    }
  }

  if (faltas.length === 0) {
    console.log(`${GREEN}✓${OFF} guías con canónica, JSON-LD, relacionadas y alta en GUIDES ${DIM}— 0 casos${OFF}`);
    return;
  }

  console.log(`${RED}✗${OFF} guías a las que les falta algo de SEO ${RED}— ${faltas.length} caso(s)${OFF}`);
  for (const [guia, problemas] of faltas) {
    console.log(`    src/app/guias/${guia}/page.tsx`);
    problemas.forEach((p) => console.log(`      ${DIM}· ${p}${OFF}`));
  }
  problems.push([
    "guías",
    "Cada guía necesita su canónica, su <GuideBreadcrumbJsonLd>, su <GuiaFinal> (con las relacionadas) y su entrada en GUIDES. Detalle en /admin/guias-instrucciones.",
  ]);
}

// ── 6) El foro es un módulo cerrado ───────────────────────────────────────
// FORO.md §6.0. Las tablas `foro_*` no tienen policies ni permisos para el
// navegador: todo pasa por la clave de servicio, y por eso importa DÓNDE se
// usa. Tres reglas que nada más vigila, y que al romperse no fallan a la vista:
//
//   · Solo `src/lib/foro/` nombra una tabla o una función `foro_`. Una página
//     o una ruta que consulte la tabla por su cuenta se salta el filtro, los
//     permisos y la lista de campos que pueden salir al navegador.
//   · Todo el módulo, menos `limites.ts` y `tipos.ts`, empieza por
//     `import "server-only"`. Si un componente de cliente lo importa, la
//     compilación falla en vez de mandar la clave de servicio al navegador.
//   · En `datos/` no hay `select("*")`: cada lectura pide sus columnas. El día
//     que una tabla gane una columna privada, no sale sola.
function checkForo() {
  const modulo = join("src", "lib", "foro");
  const PARA_EL_NAVEGADOR = new Set(["limites.ts", "tipos.ts"]);
  const fuera = [];
  const sinServerOnly = [];
  const selectTodo = [];

  const sinComentarios = (src) =>
    src
      .replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, " "))
      .replace(/(^|[^:])\/\/[^\n]*/g, (m, antes) => antes + " ".repeat(m.length - antes.length));

  const walk = (dir) => {
    for (const entry of readdirSync(dir)) {
      const p = join(dir, entry);
      if (statSync(p).isDirectory()) { walk(p); continue; }
      if (!/\.tsx?$/.test(entry)) continue;
      const bruto = readFileSync(p, "utf8");
      const ref = p.split(/src[\\/]/)[1].replace(/\\/g, "/");
      const dentro = p.startsWith(modulo);

      if (!dentro) {
        sinComentarios(bruto).split(/\r?\n/).forEach((line, i) => {
          if (/["'`]foro_[a-z_]+/.test(line)) fuera.push(`${ref}:${i + 1}`);
        });
        continue;
      }
      if (!PARA_EL_NAVEGADOR.has(entry) && !/^\s*import "server-only";/.test(bruto)) sinServerOnly.push(ref);
      if (/\.select\(\s*(?:["'`]\*["'`])?\s*\)/.test(sinComentarios(bruto))) selectTodo.push(ref);
    }
  };
  walk("src");

  const informar = (lista, ok, ko, pista) => {
    if (lista.length === 0) {
      console.log(`${GREEN}✓${OFF} ${ok} ${DIM}— 0 casos${OFF}`);
      return;
    }
    console.log(`${RED}✗${OFF} ${ko} ${RED}— ${lista.length} caso(s)${OFF}`);
    lista.forEach((f) => console.log(`    src/${f}`));
    problems.push(["El foro, módulo cerrado", pista]);
  };

  informar(fuera, "foro: nadie fuera de src/lib/foro nombra sus tablas", "foro: tablas o funciones foro_ fuera del módulo",
    "Solo src/lib/foro/ puede nombrar una tabla o función foro_. Llama a datos/ o a acciones/ (FORO.md §6.0).");
  informar(sinServerOnly, 'foro: todo el módulo lleva import "server-only"', 'foro: archivos sin import "server-only"',
    'Todo src/lib/foro/ menos limites.ts y tipos.ts empieza por `import "server-only";` (FORO.md §6.0).');
  informar(selectTodo, "foro: ninguna lectura pide todas las columnas", "foro: select sin columnas en el módulo",
    "Pide las columnas una a una: nada sale del foro sin pasar por un tipo de tipos.ts (FORO.md §6.0).");
}

// ── 7) El SQL del foro: ningún UPDATE ni DELETE sin WHERE ─────────────────
// Supabase rechaza desde la API cualquier UPDATE o DELETE sin WHERE (extensión
// pg-safeupdate), también dentro de una función. Un Postgres normal lo
// acepta, así que las pruebas en local pasan y la función falla en producción
// con el error 21000: pasó el 12-11-2026 con `foro_mantenimiento`, que lo
// llama el cron de madrugada y nadie habría visto el fallo.
//
// Se mira el WHERE de la sentencia, no el de sus subconsultas: por eso se
// quita antes lo que va entre paréntesis.
function checkSqlForo() {
  const sinParentesis = (s) => {
    let out = "", nivel = 0;
    for (const c of s) {
      if (c === "(") nivel++;
      else if (c === ")") nivel--;
      else if (nivel === 0) out += c;
    }
    return out;
  };

  const sinWhere = [];
  for (const entry of readdirSync("scripts")) {
    if (!/^create-foro.*\.sql$/.test(entry)) continue;
    const src = readFileSync(join("scripts", entry), "utf8").replace(/--[^\n]*/g, (m) => " ".repeat(m.length));
    const re = /(^|[\s;])(update\s+public\.\w+|delete\s+from\s+public\.\w+)[\s\S]*?;/gi;
    let m;
    while ((m = re.exec(src))) {
      const sentencia = m[0].replace(/^[\s;]+/, "");
      if (!/\bwhere\b/i.test(sinParentesis(sentencia))) {
        const linea = src.slice(0, m.index + m[0].length - sentencia.length).split("\n").length;
        sinWhere.push(`${entry}:${linea}`);
      }
    }
  }

  if (sinWhere.length === 0) {
    console.log(`${GREEN}✓${OFF} foro: ningún UPDATE ni DELETE sin WHERE en su SQL ${DIM}— 0 casos${OFF}`);
  } else {
    console.log(`${RED}✗${OFF} foro: UPDATE o DELETE sin WHERE ${RED}— ${sinWhere.length} caso(s)${OFF}`);
    sinWhere.forEach((f) => console.log(`    scripts/${f}`));
    problems.push([
      "SQL del foro",
      "Supabase rechaza un UPDATE o DELETE sin WHERE (pg-safeupdate), también dentro de una función. Si de verdad son todas las filas, escribe un WHERE que lo diga: `where id is not null`.",
    ]);
  }
}

// ── 8) Opciones de quiz y de ejercicio que desaparecen ────────────────────
// Pasó el 13-11-2026 en los quiz de las guías: cada opción era un
// `motion.button` que entraba con una variante heredada (opacidad 0 → 1) y, al
// confirmar, recibía su propio `animate`. Con eso framer-motion deja de aplicar
// la variante heredada y el botón vuelve a su estado inicial: invisible. La
// respuesta correcta y la elegida desaparecían justo cuando había que verlas.
//
// Dos reglas: los quiz de las guías usan el motor común (GuideQuizBase), sin
// copia propia; y en el motor y en los ejercicios del aula, un botón de opción
// no lleva `initial`, `animate` ni `variants`: su estado lo pone una clase y el
// movimiento, el CSS, partiendo siempre de un botón visible.
function checkOpcionesVisibles() {
  const fallos = [];
  const guiasDir = join("src", "app", "guias");
  for (const guia of readdirSync(guiasDir)) {
    const dir = join(guiasDir, guia);
    if (!statSync(dir).isDirectory()) continue;
    for (const f of readdirSync(dir)) {
      if (!/Quiz\.tsx$/.test(f)) continue;
      if (/from "framer-motion"/.test(readFileSync(join(dir, f), "utf8"))) {
        fallos.push(`${join(dir, f)} — un quiz de guía con animación propia: usa GuideQuizBase`);
      }
    }
  }
  const mirar = [join("src", "components", "GuideQuizBase.tsx")];
  const aula = join("src", "components", "aula");
  const walk = (dir) => {
    for (const entry of readdirSync(dir)) {
      const p = join(dir, entry);
      if (statSync(p).isDirectory()) walk(p);
      else if (/\.tsx$/.test(entry)) mirar.push(p);
    }
  };
  walk(aula);
  for (const p of mirar) {
    const src = readFileSync(p, "utf8");
    for (const m of src.matchAll(/<motion\.button[\s\S]*?<\/motion\.button>/g)) {
      if (/\b(initial|animate|variants)=/.test(m[0])) {
        const linea = src.slice(0, m.index).split("\n").length;
        fallos.push(`${p}:${linea} — motion.button con initial, animate o variants`);
      }
    }
  }

  if (fallos.length === 0) {
    console.log(`${GREEN}✓${OFF} opciones de quiz y ejercicios siempre visibles ${DIM}— 0 casos${OFF}`);
  } else {
    console.log(`${RED}✗${OFF} opciones que pueden desaparecer ${RED}— ${fallos.length} caso(s)${OFF}`);
    fallos.forEach((f) => console.log(`    ${f}`));
    problems.push([
      "Opciones de quiz",
      "Un botón de respuesta no puede depender de framer-motion para verse. Usa un <button> normal, marca el estado con una clase y anima con CSS desde un estado visible.",
    ]);
  }
}

// ── Las letras, en un solo archivo ─────────────────────────────────────────
// Se eligen en src/lib/letras.ts. Una fuente cargada o nombrada en otro sitio
// se queda atrás el día que se cambie la letra de toda la web (24-12-2026).
function checkLetras() {
  const fallos = [];
  const walk = (dir) => {
    for (const entry of readdirSync(dir)) {
      const p = join(dir, entry);
      if (statSync(p).isDirectory()) { walk(p); continue; }
      if (!/\.(css|tsx?)$/.test(entry) || p === join("src", "lib", "letras.ts")) continue;
      readFileSync(p, "utf8").split("\n").forEach((l, i) => {
        const carga = /from "next\/font/.test(l);
        const nombra = /var\(--fuente-/.test(l) && p !== join("src", "app", "globals.css");
        const directa = /font-?family\s*:/i.test(l) && /(Fraunces|Nunito|Caveat|Bricolage)/.test(l);
        if (carga || nombra || directa) fallos.push(`${p}:${i + 1}`);
      });
    }
  };
  walk("src");

  if (fallos.length === 0) {
    console.log(`${GREEN}✓${OFF} las letras se eligen solo en src/lib/letras.ts ${DIM}— 0 casos${OFF}`);
  } else {
    console.log(`${RED}✗${OFF} fuentes fuera de src/lib/letras.ts ${RED}— ${fallos.length} caso(s)${OFF}`);
    fallos.forEach((f) => console.log(`    ${f}`));
    problems.push(["Letras", "Usa var(--letra-titular), var(--letra-texto) o var(--letra-foro). La fuente se cambia en src/lib/letras.ts."]);
  }
}

// ── La imagen al compartir ────────────────────────────────────────────────
// Una página con `openGraph` propio pierde la imagen del sitio: guías, fichas y
// cursos salían sin ella en redes (27-12-2026). Todas pasan por src/lib/redes.ts.
function checkRedes() {
  const fallos = [];
  const walk = (dir) => {
    for (const entry of readdirSync(dir)) {
      const p = join(dir, entry);
      if (p === join("src", "app", "admin")) continue; // privado: solo lleva el ejemplo
      if (statSync(p).isDirectory()) { walk(p); continue; }
      if (!/\.tsx?$/.test(entry) || p === join("src", "app", "layout.tsx") || p === join("src", "lib", "redes.ts")) continue;
      const s = readFileSync(p, "utf8");
      if (!/^\s*openGraph\s*:/m.test(s)) continue;
      const guia = p.match(/guias[\\/]([^\\/]+)[\\/]page\.tsx$/);
      const bien = guia ? s.includes(`metadatosGuia("${guia[1]}"`) : s.includes("conRedes(");
      if (!bien) fallos.push(p);
    }
  };
  walk("src");

  if (fallos.length === 0) {
    console.log(`${GREEN}✓${OFF} toda página con openGraph propio lleva imagen al compartir ${DIM}— 0 casos${OFF}`);
  } else {
    console.log(`${RED}✗${OFF} páginas sin imagen al compartir ${RED}— ${fallos.length} caso(s)${OFF}`);
    fallos.forEach((f) => console.log(`    ${f}`));
    problems.push(["Redes", 'Envuelve los metadatos: metadatosGuia("<slug>", { … }) en una guía, conRedes({ … }, imagen) en lo demás. Ver src/lib/redes.ts.']);
  }
}

// ── Ejecución ─────────────────────────────────────────────────────────────
console.log("\nComprobaciones de código\n");
checkEslint();
checkMetadata();
checkDateReparse();
checkGuideCss();
checkGuiasSeo();
checkGuiasCapturas();
checkGuiasBusquedas();
checkForo();
checkSqlForo();
checkOpcionesVisibles();
checkLetras();
checkRedes();

if (problems.length) {
  console.log(`\n${RED}Falla la comprobación.${OFF} Qué hacer:\n`);
  for (const [rule, hint] of problems) console.log(`  · ${rule}\n    ${hint}\n`);
  process.exit(1);
}

console.log(`\n${GREEN}Todo correcto.${OFF}\n`);
