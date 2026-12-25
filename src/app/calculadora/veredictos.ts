/**
 * Los veredictos de la calculadora y el tope de cálculos sin cuenta.
 *
 * Viven aquí, y no dentro de `CalculadoraClient.tsx`, porque los usan dos
 * sitios: la calculadora (que decide el veredicto de cada cálculo) y la página
 * (que explica qué significa cada uno y dice cuántos cálculos hay sin cuenta).
 * Un archivo con "use client" no puede prestarle sus constantes a una página
 * del servidor, y escribir los textos dos veces es cómo acaban discrepando.
 */

/**
 * Cálculos que puede hacer alguien sin cuenta antes de pedirle el registro.
 *
 * Tres y no uno: con uno se va sin haber entendido la herramienta, y entonces
 * el muro no capta a nadie — solo molesta. Con tres ya ha visto que la
 * respuesta es útil y el registro tiene sentido.
 */
export const CALCULOS_GRATIS = 3;

export type Feasibility = "factible" | "desafiante" | "muy-dificil" | "extremo" | "imposible";

/** De menos a más difícil: el orden de la tabla que los explica. */
export const ORDEN_VEREDICTOS: Feasibility[] = ["factible", "desafiante", "muy-dificil", "extremo", "imposible"];

/**
 * El veredicto de una capitalización, frente a la de Bitcoin en ese momento.
 * Si cambia un umbral, cambia también su `umbral` de abajo: es el mismo dato,
 * escrito para leerlo.
 */
export function getFeasibility(mc: number, btcMC: number): Feasibility {
  if (mc > btcMC)          return "imposible";
  if (mc > btcMC * 0.5)   return "extremo";
  if (mc > 100e9)          return "muy-dificil";
  if (mc > 10e9)           return "desafiante";
  return "factible";
}

/**
 * Cada veredicto: su nombre, lo que quiere decir, desde qué capitalización se
 * da (`umbral`) y su color. No son cifras con signo, así que no llevan el
 * verde y el rojo de las subidas y bajadas: verde lo que se puede, amarillo el
 * riesgo, naranja lo muy difícil y coral lo que no ha pasado nunca. El icono
 * lo distingue también para quien no ve los colores.
 */
export const FEASIBILITY: Record<Feasibility, {
  label: string;
  desc: string;
  umbral: string;
  tono: "verde" | "amarillo" | "naranja" | "coral";
  icon: "check" | "warn" | "x";
}> = {
  "factible":    { label: "Factible",                desc: "Capitalizaciones así ya existen en el mercado actual.",                      umbral: "Hasta $10B",                 tono: "verde",    icon: "check" },
  "desafiante":  { label: "Desafiante",              desc: "Territorio del top 20. Difícil, pero con precedentes reales.",              umbral: "Más de $10B",                tono: "amarillo", icon: "warn"  },
  "muy-dificil": { label: "Muy difícil",             desc: "Solo las diez mayores del mercado llegan a este nivel.",                    umbral: "Más de $100B",               tono: "naranja",  icon: "warn"  },
  "extremo":     { label: "Extremadamente difícil",  desc: "Superaría la mitad de la capitalización de Bitcoin.",                       umbral: "Más de la mitad de Bitcoin", tono: "coral",    icon: "x"     },
  "imposible":   { label: "Prácticamente imposible", desc: "Superaría a Bitcoin. No ha ocurrido nunca en la historia de las criptomonedas.", umbral: "Más que Bitcoin",        tono: "coral",    icon: "x"     },
};
