import "server-only";
import { cache } from "react";
import { createAdminClientOpcional } from "@/lib/supabase/admin";
import { BORRADORES, GUIDES, type GuiaBorrador, type GuideMeta } from "@/lib/guides";

/**
 * Qué guías ve el público. Solo servidor.
 *
 * Una guía es pública si está en `GUIDES`, o si está en `BORRADORES` y el admin
 * la ha publicado desde /admin/acciones (su slug está en `guias_publicadas`).
 *
 * Mientras `BORRADORES` esté vacío esto no consulta nada: no cuesta ni una
 * lectura a la web de siempre. Y si la tabla no existe o falla, se entiende
 * que no hay nada publicado: un borrador nunca se enseña por un error.
 */

/** Slug → cuándo se publicó, de los borradores ya publicados por el admin. */
export const borradoresPublicados = cache(async (): Promise<Map<string, string>> => {
  const mapa = new Map<string, string>();
  if (BORRADORES.length === 0) return mapa;
  const admin = createAdminClientOpcional();
  if (!admin) return mapa;
  const { data, error } = await admin.from("guias_publicadas").select("slug, publicada");
  if (error) {
    console.error("[guias] No se pudo leer guias_publicadas:", error.code);
    return mapa;
  }
  for (const f of (data ?? []) as { slug: string; publicada: string }[]) mapa.set(f.slug, f.publicada);
  return mapa;
});

/**
 * Las guías públicas, de la más antigua a la más nueva.
 *
 * Primero las de `GUIDES` sin fecha (las anteriores a /admin/acciones), en el
 * orden del array. Después, por fecha de publicación, TODAS las que la tienen:
 * las de `GUIDES` ya ascendidas (`publicadaEl`) y los borradores publicados (la
 * fecha de la tabla). Antes los borradores iban siempre detrás de `GUIDES`, y
 * una guía recién ascendida quedaba por detrás de borradores más antiguos.
 */
export async function guiasVisibles(): Promise<GuideMeta[]> {
  const publicados = await borradoresPublicados();
  const sinFecha = GUIDES.filter((g) => !g.publicadaEl);
  const conFecha: [string, GuideMeta][] = [
    ...GUIDES.flatMap((g): [string, GuideMeta][] => (g.publicadaEl ? [[g.publicadaEl, g]] : [])),
    ...BORRADORES.flatMap((b): [string, GuideMeta][] => {
      const fecha = publicados.get(b.slug);
      return fecha ? [[fecha, b]] : [];
    }),
  ];
  // Se compara solo el día: una lleva «AAAA-MM-DD» y la otra una fecha con
  // hora. En el mismo día gana la ya ascendida, que va primero en la lista.
  conFecha.sort((x, y) => x[0].slice(0, 10).localeCompare(y[0].slice(0, 10)));
  return [...sinFecha, ...conFecha.map(([, g]) => g)];
}

/** Las mismas, de la más nueva a la más antigua: el orden de cualquier listado. */
export async function guiasVisiblesRecientes(): Promise<GuideMeta[]> {
  return [...(await guiasVisibles())].reverse();
}

/** El borrador con ese slug que el admin aún NO ha publicado, o null. */
export async function borradorSinPublicar(slug: string): Promise<GuiaBorrador | null> {
  const borrador = BORRADORES.find((b) => b.slug === slug);
  if (!borrador) return null;
  // En el servidor de desarrollo un borrador se sirve como si ya fuera público
  // (con su JSON-LD y sin aviso): es lo que deja pasarle `npm run check:seo`,
  // que entra sin sesión, ANTES de publicarlo. En producción no ocurre nunca.
  if (process.env.NODE_ENV === "development") return null;
  return (await borradoresPublicados()).has(slug) ? null : borrador;
}
