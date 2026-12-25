import type { GlosarioCategoria } from "@/lib/glosario";

/**
 * Lo que el listado y el buscador necesitan de cada término, y nada más.
 *
 * Lo prepara la página (servidor) y lo pasa por props. Antes los dos
 * componentes de cliente importaban `@/lib/glosario` entero, y con él las
 * fichas ampliadas de todos los términos: más de 2 MB de texto que el
 * navegador descargaba para pintar una lista de definiciones cortas. Aquí solo
 * se importa el TIPO, que desaparece al compilar.
 */
export interface TerminoListado {
  /** El nombre visible y la clave de `saved_terms`. No se toca (AGENTS.md). */
  term: string;
  slug: string;
  tema: GlosarioCategoria;
  /** La definición corta. */
  def: string;
  /** Si tiene ficha ampliada. Sin ella no hay página: enlazarla daría un 404. */
  ficha: boolean;
}

export interface Tema {
  id: GlosarioCategoria;
  label: string;
}

/** El término que se enseña entero en el hero, con las preguntas de su ficha. */
export interface Muestra {
  term: string;
  slug: string;
  tema: string;
  def: string;
  preguntas: string[];
}

/**
 * El nombre de cada tema para una clase CSS y para la URL (`?tema=basicos`):
 * «básicos» lleva tilde y no sirve para ninguna de las dos cosas.
 */
export const CLASE_TEMA: Record<GlosarioCategoria, string> = {
  "básicos": "basicos",
  trading: "trading",
  defi: "defi",
  seguridad: "seguridad",
};
