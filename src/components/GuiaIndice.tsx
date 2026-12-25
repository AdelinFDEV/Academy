import { getGuide } from "@/lib/guides";
import GuiaIndiceCliente, { type SeccionGuia } from "./GuiaIndiceCliente";

/**
 * El índice de una guía (pieza de servidor). Lee de `src/lib/guides.ts` los
 * datos de la guía —nivel, minutos de lectura y nombre del logro— y se los
 * pasa a la parte interactiva (`GuiaIndiceCliente`: el camino de apartados,
 * los botones «Lo he leído», el progreso y el botón flotante). Así los datos
 * salen de un solo sitio y no viajan al navegador los de las guías en
 * borrador.
 *
 * Uso, en TODAS las guías, justo después de la cabecera: `<GuiaIndice slug={SLUG} secciones={SECCIONES} />`.
 */
export default function GuiaIndice({ slug, secciones }: { slug: string; secciones: readonly SeccionGuia[] }) {
  const guia = getGuide(slug);
  return (
    <GuiaIndiceCliente
      secciones={secciones}
      datos={{
        nivel: guia?.difficulty ?? null,
        minutos: guia?.readTime ?? null,
        logro: guia?.badge ?? null,
      }}
    />
  );
}

export type { SeccionGuia };
