/** Lo que comparten `capturar.mjs` y `personaje.mjs`: rutas, argumentos y registros. */
import { readFileSync, writeFileSync, existsSync, mkdirSync, rmdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

/** Raíz del repositorio: este archivo vive en .claude/skills/capturas-guia/scripts/. */
export const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../../..");

/** `--clave valor` y `--interruptor` → { clave: "valor", interruptor: true }. */
export function leerArgs(lista) {
  const args = {};
  for (let i = 0; i < lista.length; i++) {
    if (!lista[i].startsWith("--")) continue;
    const clave = lista[i].slice(2);
    const sig = lista[i + 1];
    if (sig === undefined || sig.startsWith("--")) args[clave] = true;
    else { args[clave] = sig; i++; }
  }
  return args;
}

export function slugValido(s) {
  return /^[a-z0-9]+(-[a-z0-9]+)*$/.test(String(s));
}

/** Los registros viven en src/lib/ para que un componente pueda importarlos. */
export function leerRegistro(nombre) {
  const ruta = path.join(RAIZ, "src/lib", nombre);
  return existsSync(ruta) ? JSON.parse(readFileSync(ruta, "utf8")) : {};
}

/** Ordenado por clave: el diff de git enseña solo lo que cambió. */
export function guardarRegistro(nombre, datos) {
  const ordenado = Object.fromEntries(Object.entries(datos).sort(([x], [y]) => x.localeCompare(y)));
  writeFileSync(path.join(RAIZ, "src/lib", nombre), `${JSON.stringify(ordenado, null, 2)}\n`);
}

/**
 * Lee, cambia y guarda un registro sin que dos scripts lanzados a la vez se
 * pisen: varias capturas en paralelo escribían el mismo JSON y la última
 * borraba la ficha de la anterior. El cerrojo es una carpeta, que crear es atómico.
 */
export function actualizarRegistro(nombre, cambiar) {
  const cerrojo = path.join(RAIZ, "src/lib", `.${nombre}.lock`);
  const fin = Date.now() + 10_000;
  for (;;) {
    try { mkdirSync(cerrojo); break; } catch {
      if (Date.now() > fin) { try { rmdirSync(cerrojo); } catch { /* otro lo quitó */ } continue; }
      Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 50);
    }
  }
  try {
    const datos = leerRegistro(nombre);
    cambiar(datos);
    guardarRegistro(nombre, datos);
  } finally {
    rmdirSync(cerrojo);
  }
}

/** Fecha de hoy en Madrid, AAAA-MM-DD, sin pasar por `new Date(toLocaleString())`. */
export function hoy() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Madrid" }).format(new Date());
}

export function fallo(mensaje) {
  console.error(`✗ ${mensaje}`);
  process.exit(1);
}
