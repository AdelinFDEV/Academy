#!/usr/bin/env node
/**
 * Captura una página web, un trozo de ella o una publicación de X, y la deja
 * lista para una guía: WebP, 1.600 px de ancho como mucho, calidad 82.
 *
 *   node .claude/skills/capturas-guia/scripts/capturar.mjs \
 *     --guia <slug> --nombre <nombre> --url <url> [opciones]
 *
 *   --tweet <url|id>   Publicación de X: se captura su tarjeta incrustada, sin sesión.
 *   --selector <css>   Solo ese elemento (el primero que coincida).
 *   --completa         La página entera, no solo lo que cabe en la ventana.
 *   --ancho / --alto   Ventana en píxeles CSS (1200 × 800). Se captura al doble de densidad.
 *   --espera <ms>      Pausa tras cargar (1500). Súbela si la página pinta tarde.
 *   --ocultar <css>    Selectores que estorban, separados por comas.
 *   --oscuro           Pide a la página su tema oscuro.
 *   --alt "<texto>"    Texto alternativo; se guarda en el registro.
 *   --forzar           Sobrescribe una captura que ya existe.
 *
 * No instala nada: maneja el Chrome del equipo por su protocolo de depuración
 * (el WebSocket que trae Node) y comprime con `sharp`, que ya es dependencia.
 * Cada captura queda apuntada en `src/lib/capturas.json` con su URL y su fecha,
 * que es de donde sale el pie «Fuente: …» de la guía.
 */
import { spawn } from "node:child_process";
import { mkdtempSync, rmSync, mkdirSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import sharp from "sharp";
import { RAIZ, leerArgs, actualizarRegistro, hoy, slugValido, fallo } from "./comun.mjs";

const CHROME =
  process.env.CHROME_PATH ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

/** Avisos de cookies y barras que tapan media captura. Se esconden, no se aceptan. */
const ESTORBOS = [
  "#onetrust-consent-sdk", "#CybotCookiebotDialog", ".cc-window", ".cookie-banner",
  "[id*='cookie-banner' i]", "[class*='cookie-consent' i]", "[id*='cookieconsent' i]",
  "[aria-label*='cookie' i][role='dialog']", ".fc-consent-root", "#didomi-host",
  "#usercentrics-root", ".qc-cmp2-container", "[data-testid='BottomBar']",
];

const a = leerArgs(process.argv.slice(2));
if (!a.guia || !a.nombre || (!a.url && !a.tweet)) {
  fallo("Faltan datos. Mínimo: --guia <slug> --nombre <nombre> y --url <url> o --tweet <url|id>.");
}
if (!slugValido(a.guia) || !slugValido(a.nombre)) {
  fallo("--guia y --nombre van en minúsculas, con guiones y sin acentos (p. ej. aviso-nsa).");
}

let url = a.url;
let selector = a.selector;
let fuente = a.url;
if (a.tweet) {
  const id = String(a.tweet).match(/(?:status\/|^)(\d+)/)?.[1];
  if (!id) fallo("No encuentro el número de la publicación en --tweet.");
  fuente = /^https?:/.test(a.tweet) ? a.tweet : `https://x.com/i/status/${id}`;
  url = `https://platform.twitter.com/embed/Tweet.html?id=${id}&lang=es&dnt=true&theme=${a.oscuro ? "dark" : "light"}`;
  selector ??= "article";
}

const ancho = Number(a.ancho ?? (a.tweet ? 560 : 1200));
const alto = Number(a.alto ?? 800);
const espera = Number(a.espera ?? 1500);
const relativo = `/capturas/${a.guia}/${a.nombre}.webp`;
const destino = path.join(RAIZ, "public", relativo);
if (existsSync(destino) && !a.forzar) {
  fallo(`Ya existe ${relativo}. Reutilízala, o pasa --forzar para rehacerla.`);
}
if (!existsSync(CHROME)) fallo(`No encuentro Chrome en ${CHROME}. Pásalo en CHROME_PATH.`);

const perfil = mkdtempSync(path.join(tmpdir(), "capturas-guia-"));
const chrome = spawn(CHROME, [
  "--headless=new", "--remote-debugging-port=0", `--user-data-dir=${perfil}`,
  "--no-first-run", "--no-default-browser-check", "--hide-scrollbars", "--mute-audio",
  "--lang=es-ES", `--window-size=${ancho},${alto}`, "about:blank",
], { stdio: ["ignore", "ignore", "pipe"] });

const cerrar = () => {
  chrome.kill("SIGKILL");
  try { rmSync(perfil, { recursive: true, force: true }); } catch { /* el perfil temporal se limpia solo */ }
};

try {
  const ws = await conectar(chrome);
  const cdp = crearCliente(ws);

  const { targetId } = await cdp.enviar("Target.createTarget", { url: "about:blank" });
  const { sessionId } = await cdp.enviar("Target.attachToTarget", { targetId, flatten: true });
  const pag = (metodo, params) => cdp.enviar(metodo, params, sessionId);

  await pag("Page.enable");
  await pag("Emulation.setDeviceMetricsOverride", { width: ancho, height: alto, deviceScaleFactor: 2, mobile: false });
  await pag("Emulation.setEmulatedMedia", {
    features: [{ name: "prefers-color-scheme", value: a.oscuro ? "dark" : "light" }],
  });

  const cargada = cdp.esperar("Page.loadEventFired", sessionId, 45_000);
  const nav = await pag("Page.navigate", { url });
  if (nav.errorText) throw new Error(`La página no carga: ${nav.errorText}`);
  await cargada.catch(() => console.warn("  aviso: la página no terminó de cargar en 45 s; capturo lo que haya."));

  if (selector) {
    const visto = await sondear(pag, `!!document.querySelector(${JSON.stringify(selector)})`, 20_000);
    if (!visto) throw new Error(`No aparece ningún elemento con el selector «${selector}».`);
  }
  await pausa(espera);

  const ocultos = [...ESTORBOS, ...(a.ocultar ? String(a.ocultar).split(",") : [])].join(",");
  await evaluar(pag, `(() => { const s = document.createElement("style");
    s.textContent = ${JSON.stringify(`${ocultos}{display:none!important;visibility:hidden!important}`)};
    document.head.appendChild(s);
    // Los avisos hechos a medida no tienen nombre fijo: se reconocen por estar
    // pegados a la ventana y hablar de cookies.
    for (const e of document.querySelectorAll("body *")) {
      const pos = getComputedStyle(e).position;
      if (pos !== "fixed" && pos !== "sticky") continue;
      const t = e.innerText ?? "";
      if (t.length < 900 && /cookie|consent|privacidad|privacy/i.test(t)) e.style.setProperty("display", "none", "important");
    } })()`);
  await pausa(200);

  let clip;
  if (selector) {
    const caja = await evaluar(pag, `(() => { const e = document.querySelector(${JSON.stringify(selector)});
      e.scrollIntoView({ block: "center" }); const r = e.getBoundingClientRect();
      return { x: r.left + scrollX, y: r.top + scrollY, width: r.width, height: r.height }; })()`);
    if (!caja || caja.width < 2 || caja.height < 2) throw new Error(`El elemento «${selector}» no ocupa sitio en la página.`);
    clip = { ...caja, scale: 1 };
    await pausa(300);
  } else if (a.completa) {
    const { cssContentSize: t } = await pag("Page.getLayoutMetrics");
    clip = { x: 0, y: 0, width: t.width, height: Math.min(t.height, 12_000), scale: 1 };
  }

  const { data } = await pag("Page.captureScreenshot", {
    format: "png", captureBeyondViewport: Boolean(clip), ...(clip ? { clip } : {}),
  });

  mkdirSync(path.dirname(destino), { recursive: true });
  const info = await sharp(Buffer.from(data, "base64"))
    .resize({ width: 1600, withoutEnlargement: true })
    .webp({ quality: 82 })
    .toFile(destino);

  const titulo = await evaluar(pag, "document.title").catch(() => "");
  const ficha = {
    guia: a.guia,
    fuente,
    titulo: a.tweet ? "Publicación en X" : titulo,
    capturada: hoy(),
    ancho: info.width,
    alto: info.height,
    ...(selector && !a.tweet ? { selector } : {}),
    ...(a.alt ? { alt: a.alt } : {}),
  };
  actualizarRegistro("capturas.json", (registro) => { registro[relativo] = ficha; });

  console.log(`✓ ${relativo}  ${info.width} × ${info.height} px · ${(info.size / 1024).toFixed(0)} KB`);
  console.log(`  fuente: ${fuente}`);
  console.log("  Ábrela con Read antes de usarla: una captura puede salir con un aviso, un muro o a medio cargar.");
} catch (e) {
  cerrar();
  fallo(e instanceof Error ? e.message : String(e));
}
cerrar();
process.exit(0);

// ───────────────────────── protocolo de Chrome ─────────────────────────

function conectar(proceso) {
  return new Promise((resolve, reject) => {
    const limite = setTimeout(() => reject(new Error("Chrome no arrancó en 20 s.")), 20_000);
    let salida = "";
    proceso.stderr.on("data", (trozo) => {
      salida += trozo;
      const m = salida.match(/DevTools listening on (ws:\/\/\S+)/);
      if (!m) return;
      const ws = new WebSocket(m[1]);
      ws.addEventListener("open", () => { clearTimeout(limite); resolve(ws); });
      ws.addEventListener("error", () => reject(new Error("No pude conectar con Chrome.")));
    });
    proceso.on("exit", () => reject(new Error("Chrome se cerró antes de tiempo.")));
  });
}

function crearCliente(ws) {
  let n = 0;
  const pendientes = new Map();
  const oyentes = new Set();
  ws.addEventListener("message", (ev) => {
    const msg = JSON.parse(ev.data);
    if (msg.id && pendientes.has(msg.id)) {
      const { resolve, reject } = pendientes.get(msg.id);
      pendientes.delete(msg.id);
      if (msg.error) reject(new Error(msg.error.message)); else resolve(msg.result);
      return;
    }
    for (const o of oyentes) o(msg);
  });
  return {
    enviar(method, params = {}, sessionId) {
      const id = ++n;
      ws.send(JSON.stringify({ id, method, params, ...(sessionId ? { sessionId } : {}) }));
      return new Promise((resolve, reject) => pendientes.set(id, { resolve, reject }));
    },
    esperar(method, sessionId, ms) {
      return new Promise((resolve, reject) => {
        const o = (msg) => {
          if (msg.method !== method || msg.sessionId !== sessionId) return;
          oyentes.delete(o); clearTimeout(t); resolve(msg.params);
        };
        const t = setTimeout(() => { oyentes.delete(o); reject(new Error("tiempo agotado")); }, ms);
        oyentes.add(o);
      });
    },
  };
}

async function evaluar(pag, expression) {
  const r = await pag("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true });
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? "error en la página");
  return r.result.value;
}

async function sondear(pag, expression, ms) {
  const fin = Date.now() + ms;
  while (Date.now() < fin) {
    if (await evaluar(pag, expression).catch(() => false)) return true;
    await pausa(300);
  }
  return false;
}

function pausa(ms) {
  return new Promise((r) => setTimeout(r, ms));
}
