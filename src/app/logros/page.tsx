import { redirect } from "next/navigation";

/**
 * /logros ya no es una página: los logros viven en el panel. Se mantiene la
 * ruta porque la enlazan el menú y el catálogo de herramientas, y porque
 * `robots.ts` y `src/proxy.ts` la siguen cubriendo (sin sesión, a /login).
 */
export default function LogrosPage() {
  redirect("/dashboard/logros");
}
