import { esRutaExenta } from "@/lib/rate-limit";

/**
 * Países desde los que no se sirve la web (código ISO de dos letras, el que
 * pone Vercel en `x-vercel-ip-country`). Decisión del admin del 21-12-2026:
 * casi todo su tráfico era de bots y ensuciaba la medición de visitas.
 *
 * 🔴 Nunca Estados Unidos: desde allí rastrea Google y llaman Stripe y Vercel.
 * 🔴 Ningún país de la UE: el Reglamento (UE) 2018/302 prohíbe el bloqueo
 *    geográfico injustificado a clientes de otros Estados miembros.
 */
const PAISES_BLOQUEADOS: ReadonlySet<string> = new Set([
  "CN", // China
  "HK", // Hong Kong
  "SG", // Singapur
  "LB", // Líbano
  "SY", // Siria
]);

export const PAGINA_PAIS_BLOQUEADO =
  "Este sitio no está disponible en tu país.";

/**
 * ¿Hay que cortar esta petición por el país de origen?
 *
 * Sin la cabecera (en local, o si Vercel no la pone) no se bloquea nada: ante
 * la duda, se sirve. Las rutas que llaman sistemas externos pasan siempre.
 */
export function paisBloqueado(headers: Headers, pathname: string): boolean {
  const pais = headers.get("x-vercel-ip-country")?.toUpperCase();
  if (!pais || !PAISES_BLOQUEADOS.has(pais)) return false;
  return !esRutaExenta(pathname);
}
