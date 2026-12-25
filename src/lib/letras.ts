import { Bricolage_Grotesque, Caveat, Fraunces, Newsreader, Nunito } from "next/font/google";

/**
 * ═══ LAS LETRAS DE TODA LA WEB — SE CAMBIAN AQUÍ Y SOLO AQUÍ ═══
 *
 * Para cambiar una letra en toda la web de golpe:
 *   1. Elige la nueva en fonts.google.com.
 *   2. En la línea del `import` de arriba, pon su nombre (los espacios son
 *      guiones bajos: «Space Grotesk» → `Space_Grotesk`).
 *   3. Más abajo, cambia el nombre en su papel (titulares, texto o a mano).
 *   4. `npm run check` y un vistazo a la portada, una guía y un curso: cada
 *      letra ocupa un ancho distinto y un titular justo puede partirse.
 *
 * No hay nada más que tocar. Ningún CSS nombra una fuente: todos usan
 * `--letra-titular`, `--letra-texto` y `--letra-mano` (globals.css), que leen
 * las variables `--fuente-…` que se definen aquí. `npm run check` vigila que
 * nadie cargue ni nombre una fuente fuera de este archivo.
 *
 * Next las sirve desde el propio dominio: ni una petición a Google, ni la IP
 * del visitante antes de su consentimiento.
 *
 * Los nombres y las opciones van escritos a mano, sin variables: Next los lee
 * al compilar y no admite otra cosa.
 */

/** TITULARES y cifras grandes. Bricolage Grotesque desde el 24-12-2026; antes, Fraunces. */
const titular = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--fuente-titular",
  display: "swap",
});

/** TEXTO y botones. */
const texto = Nunito({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
  variable: "--fuente-texto",
  display: "swap",
});

/** Notas A MANO. */
const mano = Caveat({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--fuente-mano",
  display: "swap",
  preload: false,
});

/**
 * CERTIFICADO de los cursos, con letra propia a propósito: es un documento que
 * los alumnos ya han descargado, y no debe cambiar cuando cambie la web. Solo
 * se descarga en las páginas que enseñan uno (`preload: false`).
 */
const certificado = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--fuente-certificado",
  display: "swap",
  preload: false,
});

/**
 * EL TEXTO DE LOS POSTS DEL FORO: siempre en cursiva y más fino, para que se
 * distinga de lo que escribe la academia (24-12-2026, pedido por el admin).
 * Quien publica puede usar negrita y listas, pero no cambiar la letra: es solo
 * cursiva, así que también la negrita lo es.
 */
const foro = Newsreader({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: "italic",
  variable: "--fuente-foro",
  display: "swap",
  preload: false,
});

/** Las clases que ponen las cinco variables en `<html>` (layout.tsx). */
export const CLASES_LETRAS = [titular, texto, mano, certificado, foro].map((f) => f.variable).join(" ");
