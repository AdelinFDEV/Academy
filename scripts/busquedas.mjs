#!/usr/bin/env node
// Qué busca de verdad la gente sobre un tema: las sugerencias de Google en
// español y España. Es el primer paso de toda guía (AUDITORIA-SEO.md, Fase 1).
//
//   npm run busquedas -- "xrp"                          una moneda o un tema
//   npm run busquedas -- "declarar criptomonedas" "modelo 721"    varios
//
// Dice QUÉ se busca, no CUÁNTO: el volumen solo lo da Search Console. Y trae
// ruido (Stellar el juego, Avalanche el coche): se lee con criterio.
const temas = process.argv.slice(2);
if (temas.length === 0) {
  console.error('Uso: npm run busquedas -- "tema" ["otro tema"]');
  process.exit(1);
}
const FORMAS = [
  "{}", "que es {}", "{} como funciona", "para que sirve {}", "{} españa", "{} es ", "como {}", "por que {}",
  "{} vs ", "puede {} ", "cuanto {}", "cuando {}", "es seguro {}", "{} hacienda", "comprar {}", "{} opiniones",
];
const consultas = temas.flatMap((t) => FORMAS.map((f) => f.replace("{}", t)));
const vistas = new Set();
let fallos = 0;
for (const q of consultas) {
  const url = "https://suggestqueries.google.com/complete/search?" + new URLSearchParams({ client: "firefox", hl: "es", gl: "es", ie: "utf-8", oe: "utf-8", q });
  try {
    const r = await fetch(url, { signal: AbortSignal.timeout(8000) });
    if (!r.ok) throw new Error(String(r.status));
    const nuevas = (await r.json())[1].filter((s) => !vistas.has(s));
    nuevas.forEach((s) => vistas.add(s));
    if (nuevas.length) console.log(`\n${q.trim()}\n  ${nuevas.join("\n  ")}`);
  } catch {
    fallos++;
  }
  await new Promise((r) => setTimeout(r, 250));
}
console.log(`\n${vistas.size} búsquedas distintas${fallos ? ` · ${fallos} consultas sin respuesta` : ""}`);
if (fallos === consultas.length) process.exit(1);
