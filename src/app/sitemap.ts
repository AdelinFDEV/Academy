import type { MetadataRoute } from "next";
import { createClient } from "@supabase/supabase-js";
import { guiasVisibles } from "@/lib/guiasVisibles";
import { GLOSARIO_CON_PAGINA } from "@/lib/glosario";
import { urlsParaSitemap } from "@/lib/foro/datos/hilos";
import { SITE_URL } from "@/lib/site";

/**
 * Sitemap del sitio — punto 1 del plan SEO (ver SEO-PLAN.md).
 *
 * Next.js sirve este archivo como `/sitemap.xml`. Se regenera cada hora, que es
 * de sobra para el ritmo de las guías y los cursos, y evita pegarle a Supabase
 * en cada rastreo de Google. Desde el 10-10-2026 no hay entradas ni categorías:
 * la web es solo guías.
 *
 * Deliberadamente NO usa `@/lib/supabase/server`: ese cliente lee cookies, lo
 * que volvería la ruta dinámica y la ataría a una petición concreta. Aquí no hay
 * sesión que respetar — el sitemap es el mismo para todo el mundo.
 */
export const revalidate = 3600;

/**
 * Solo rutas públicas y indexables. Quedan fuera a propósito:
 *   - `/admin`, `/dashboard`, `/cuenta` — privadas.
 *   - `/portfolio` — redirige a login o a premium, así que Google solo vería
 *     la redirección.
 *   - `/login`, `/register`, `/forgot-password`, `/auth/**`, `/mfa-challenge`,
 *     `/premium/gracias` — sin valor de búsqueda.
 *   - `/logros` — está en `protectedRoutes` de `src/proxy.ts`, así que el
 *     middleware manda a login a quien no ha entrado. Ojo: la comprobación no
 *     se ve en su `page.tsx`, hay que mirar el middleware.
 *   - `/terminos` — es un stub que redirige a `/aviso-legal`. En el sitemap solo
 *     va el destino, nunca la redirección.
 */
const STATIC_ROUTES: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
  { path: "", priority: 1.0, changeFrequency: "daily" },
  { path: "/guias", priority: 0.9, changeFrequency: "weekly" },
  { path: "/glosario", priority: 0.8, changeFrequency: "monthly" },
  { path: "/calculadora", priority: 0.7, changeFrequency: "monthly" },
  // Fichas públicas por herramienta: explican qué hay dentro sin abrir el
  // muro. La herramienta en sí sigue fuera del sitemap.
  { path: "/herramientas/portfolio", priority: 0.7, changeFrequency: "monthly" },
  { path: "/herramientas/diario", priority: 0.7, changeFrequency: "monthly" },
  { path: "/premium", priority: 0.7, changeFrequency: "monthly" },
  { path: "/aviso-legal", priority: 0.2, changeFrequency: "yearly" },
  { path: "/privacidad", priority: 0.2, changeFrequency: "yearly" },
  { path: "/cookies", priority: 0.2, changeFrequency: "yearly" },
];

/**
 * Los cursos publicados, con su fecha de última edición. Sin ninguno, `/cursos`
 * sale con `noindex` y no entra aquí: un sitemap no debe apuntar a una página
 * que pide no indexarse. La policy de `cursos` deja leer los publicados con la
 * clave anónima. Si la tabla aún no existe, cuenta como que no hay ninguno.
 *
 * El aula (`/aula/**`) no entra nunca: exige sesión y está en robots.txt.
 */
async function fetchCursos(): Promise<{ slug: string; updated_at: string }[]> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey) return [];

  const supabase = createClient(url, anonKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
  const { data, error } = await supabase
    .from("cursos")
    .select("slug, updated_at")
    .eq("published", true);

  return error || !data ? [] : data;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [cursos, foro] = await Promise.all([fetchCursos(), urlsParaSitemap()]);

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map(
    ({ path, priority, changeFrequency }) => ({
      url: `${SITE_URL}${path}`,
      changeFrequency,
      priority,
    })
  );

  const guideEntries: MetadataRoute.Sitemap = (await guiasVisibles()).map((guide) => ({
    url: `${SITE_URL}/guias/${guide.slug}`,
    lastModified: guide.revisadaEl,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  // Solo los términos con desarrollo largo: son los únicos que tienen página.
  // Un término sin `extended` ni siquiera existe como URL — ver
  // `src/app/glosario/[termino]/page.tsx`, que usa `dynamicParams = false`.
  const glosarioEntries: MetadataRoute.Sitemap = GLOSARIO_CON_PAGINA.map((t) => ({
    url: `${SITE_URL}/glosario/${t.slug}`,
    changeFrequency: "yearly",
    priority: 0.5,
  }));

  // El catálogo de cursos entra solo en cuanto hay uno publicado, y con él la
  // ficha pública de cada curso, con su fecha real de edición.
  const cursoEntries: MetadataRoute.Sitemap = cursos.length
    ? [
        { url: `${SITE_URL}/cursos`, changeFrequency: "weekly", priority: 0.8 },
        ...cursos.map((c) => ({
          url: `${SITE_URL}/cursos/${c.slug}`,
          lastModified: new Date(c.updated_at),
          changeFrequency: "monthly" as const,
          priority: 0.8,
        })),
      ]
    : [];

  // El foro: nada mientras esté cerrado (sus páginas dan 404), y de los hilos
  // solo los indexables. Qué entra lo decide `urlsParaSitemap` (FORO.md §12).
  // Lee con la clave de servicio, sin cookies: la ruta sigue siendo estática.
  const foroEntries: MetadataRoute.Sitemap = foro.map((u) => ({
    url: `${SITE_URL}${u.path}`,
    ...(u.modificada ? { lastModified: new Date(u.modificada) } : {}),
    changeFrequency: "weekly" as const,
    priority: u.path === "/foro" ? 0.7 : 0.5,
  }));

  return [...staticEntries, ...guideEntries, ...glosarioEntries, ...cursoEntries, ...foroEntries];
}
