#!/usr/bin/env node
/**
 * Da de alta a una persona real en la carpeta de personajes, con su retrato,
 * para citarla en cualquier guía sin volver a buscarla.
 *
 *   node .claude/skills/capturas-guia/scripts/personaje.mjs --lista
 *   node .claude/skills/capturas-guia/scripts/personaje.mjs \
 *     --slug adam-back --nombre "Adam Back" --cargo "Consejero delegado de Blockstream" \
 *     --wikipedia "Adam Back" [--x adam3us]
 *
 * De dónde sale el retrato, por orden de preferencia:
 *   --wikipedia "<título>"   La foto principal de su artículo (en.wikipedia), solo si
 *                            está en Wikimedia Commons, es decir, con licencia libre.
 *   --commons "File:….jpg"   Un archivo concreto de Commons.
 *   --imagen <ruta|url>      Cualquier otra; exige --autor, --licencia y --fuente.
 *   --sin-foto               Sin retrato: la cita se pinta con sus iniciales.
 *
 * Deja `public/personajes/<slug>.webp` (400 × 400) y su ficha en
 * `src/lib/personajes.json`, con autor y licencia: una foto con licencia libre
 * obliga a nombrarlos, y sin ese dato apuntado no se puede cumplir.
 */
import { existsSync, mkdirSync, readFileSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { RAIZ, leerArgs, leerRegistro, actualizarRegistro, hoy, slugValido, fallo } from "./comun.mjs";

const CABECERAS = { "User-Agent": "capturas-guia/1.0 (script de documentación)" };
const a = leerArgs(process.argv.slice(2));
const registro = leerRegistro("personajes.json");

if (a.lista) {
  const fichas = Object.entries(registro);
  if (!fichas.length) console.log("Todavía no hay ningún personaje.");
  for (const [slug, p] of fichas) {
    console.log(`${slug.padEnd(22)} ${p.nombre} · ${p.cargo}${p.foto ? "" : "  (sin foto)"}`);
  }
  process.exit(0);
}

if (!a.slug || !a.nombre || !a.cargo) fallo("Faltan datos. Mínimo: --slug, --nombre y --cargo.");
if (!slugValido(a.slug)) fallo("--slug va en minúsculas, con guiones y sin acentos (p. ej. adam-back).");
if (registro[a.slug] && !a.forzar) {
  fallo(`«${a.slug}» ya está en la carpeta (${registro[a.slug].nombre}). Reutilízalo, o pasa --forzar para rehacerlo.`);
}

const ficha = { nombre: a.nombre, cargo: a.cargo, ...(a.x ? { x: String(a.x).replace(/^@/, "") } : {}), alta: hoy() };

if (!a["sin-foto"]) {
  const origen = await buscarRetrato();
  const relativo = `/personajes/${a.slug}.webp`;
  const destino = path.join(RAIZ, "public", relativo);
  mkdirSync(path.dirname(destino), { recursive: true });
  // `attention` centra el recorte en la zona con más detalle, que en un retrato es la cara.
  const info = await sharp(origen.bytes)
    .resize(400, 400, { fit: "cover", position: sharp.strategy.attention })
    .webp({ quality: 82 })
    .toFile(destino);
  Object.assign(ficha, {
    foto: relativo,
    fotoFuente: origen.fuente,
    fotoAutor: origen.autor,
    fotoLicencia: origen.licencia,
  });
  console.log(`✓ ${relativo}  ${(info.size / 1024).toFixed(0)} KB`);
  console.log(`  ${origen.autor} · ${origen.licencia}`);
  console.log(`  ${origen.fuente}`);
  console.log("  Ábrela con Read: comprueba que es esa persona y que el recorte no le corta la cara.");
}

actualizarRegistro("personajes.json", (r) => { r[a.slug] = ficha; });
console.log(`✓ ${a.nombre} apuntado en src/lib/personajes.json`);

// ───────────────────────── de dónde sale la foto ─────────────────────────

async function buscarRetrato() {
  if (a.imagen) {
    if (!a.autor || !a.licencia || !a.fuente) {
      fallo("Con --imagen hacen falta --autor, --licencia y --fuente: sin ellos no se puede acreditar la foto.");
    }
    const bytes = /^https?:/.test(a.imagen) ? await descargar(a.imagen) : readFileSync(path.resolve(a.imagen));
    return { bytes, autor: a.autor, licencia: a.licencia, fuente: a.fuente };
  }

  let archivo = a.commons ? String(a.commons).replace(/^File:/i, "") : null;
  if (!archivo && a.wikipedia) {
    const r = await api("en.wikipedia.org", { titles: a.wikipedia, prop: "pageimages", piprop: "name", redirects: 1 });
    archivo = Object.values(r.query?.pages ?? {})[0]?.pageimage ?? null;
    if (!archivo) fallo(`El artículo «${a.wikipedia}» no existe o no tiene foto. Prueba --commons, --imagen o --sin-foto.`);
  }
  if (!archivo) fallo("Di de dónde sale la foto: --wikipedia, --commons, --imagen o --sin-foto.");

  const r = await api("commons.wikimedia.org", {
    titles: `File:${archivo}`, prop: "imageinfo", iiprop: "url|extmetadata", iiurlwidth: 800,
  });
  const ii = Object.values(r.query?.pages ?? {})[0]?.imageinfo?.[0];
  if (!ii) {
    fallo(`«${archivo}» no está en Wikimedia Commons: Wikipedia la usa sin licencia libre y aquí no se puede. Prueba --commons con otra, o --sin-foto.`);
  }
  const meta = ii.extmetadata ?? {};
  const licencia = meta.LicenseShortName?.value;
  if (!licencia) fallo(`«${archivo}» no declara licencia. Elige otra foto.`);
  return {
    bytes: await descargar(ii.thumburl ?? ii.url),
    autor: sinEtiquetas(meta.Artist?.value) || "Autor no indicado",
    licencia,
    fuente: ii.descriptionurl,
  };
}

async function api(host, params) {
  const q = new URLSearchParams({ action: "query", format: "json", ...params });
  const res = await fetch(`https://${host}/w/api.php?${q}`, { headers: CABECERAS });
  if (!res.ok) fallo(`${host} respondió ${res.status}.`);
  return res.json();
}

async function descargar(url) {
  const res = await fetch(url, { headers: CABECERAS });
  if (!res.ok) fallo(`No pude descargar la foto (${res.status}): ${url}`);
  return Buffer.from(await res.arrayBuffer());
}

function sinEtiquetas(html) {
  return String(html ?? "").replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
}
