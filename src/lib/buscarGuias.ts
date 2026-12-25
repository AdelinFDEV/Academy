/**
 * Cómo se buscan las guías por su nombre. La usan los dos buscadores: el de
 * siempre (`GuideSearch`) y la ventana de la portada (`BuscadorGuias`).
 */
import type { GuideMeta } from "@/lib/guides";
import type { GuiaEnBuscador } from "@/components/BuscadorGuias";

export const NIVEL: Record<GuideMeta["difficulty"], string> = {
  "básico": "Básico",
  "intermedio": "Intermedio",
  "avanzado": "Avanzado",
};

/** Una guía, con lo justo que enseña la ventana del buscador. */
export function paraBuscador(
  g: Pick<GuideMeta, "slug" | "title" | "shortTitle" | "description" | "gancho" | "difficulty" | "readTime" | "portada" | "topics">,
): GuiaEnBuscador {
  return {
    slug: g.slug,
    title: g.title,
    shortTitle: g.shortTitle,
    frase: g.gancho ?? g.description,
    datos: `${NIVEL[g.difficulty]} · ${g.readTime}`,
    nivel: g.difficulty === "básico" ? "basico" : g.difficulty,
    portada: g.portada,
    temas: g.topics.join(" "),
  };
}

/** Sin tildes ni mayúsculas: «Ripple» y «ripple», «Ondo» y «ondó» son lo mismo. */
export function plano(t: string): string {
  return t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

/**
 * Las guías que casan con lo escrito, de más a menos cerca. Primero lo que
 * empieza así («ca» → Canton, Cardano), luego lo que lo lleva en el nombre,
 * después en el título largo (casi todos dicen «cómo funciona», y al escribir
 * «co» salía Aave la primera) y, al final, en sus temas, si los trae
 * («staking», «hacienda»). No busca en la descripción, para que los
 * resultados sean siempre predecibles.
 */
export function buscarGuias<G extends { title: string; shortTitle: string; temas?: string }>(guias: G[], q: string): G[] {
  const cerca = (g: G) => {
    const nombre = plano(g.shortTitle);
    if (nombre.startsWith(q)) return 0;
    if (nombre.includes(` ${q}`)) return 1;
    if (nombre.includes(q)) return 2;
    if (plano(g.title).includes(q)) return 3;
    return g.temas && plano(g.temas).includes(q) ? 4 : 9;
  };
  return guias
    .map((g) => ({ g, c: cerca(g) }))
    .filter((x) => x.c < 9)
    .sort((a, b) => a.c - b.c)
    .map((x) => x.g);
}
