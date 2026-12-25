import type { Metadata } from "next";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import SiteNav from "@/components/SiteNav";
import Footer from "@/components/Footer";
import Tecla from "@/components/cuaderno/Tecla";
import { foroALaVista } from "@/lib/foro/permisos";
import { GLOSARIO_CON_PAGINA } from "@/lib/glosario";
import { guiasVisibles } from "@/lib/guiasVisibles";
import DestinosEstado, { destinos } from "./DestinosEstado";
import "@/components/pub/pub.css";
import "./pagina-estado.css";

// Sin `robots`: Next ya marca la respuesta 404 como `noindex`.
export const metadata: Metadata = {
  title: "Página no encontrada",
};

/**
 * La página 404 de toda la web, en el estilo de las páginas públicas
 * (25-12-2026, ESTILO-PUBLICO.md). Quien llega aquí viene perdido desde Google
 * o desde un enlace roto: arriba, en tinta, se le dice claro qué ha pasado; y
 * debajo, adónde ir, con las piezas principales en filas grandes. Lleva la
 * barra y el pie de siempre.
 *
 * Es la misma para todo el mundo. Solo cambia la última línea: la cuenta
 * gratis se le ofrece, discreta, a quien no ha entrado (el pie ya lleva los
 * botones de registro: no se repiten encima).
 *
 * Las URL retiradas (/post/…, /categoria/…, herramientas que ya no existen)
 * NO pasan por aquí: responden 410 desde src/proxy.ts (src/lib/retiradas.ts).
 */
export default async function NotFound() {
  const supabase = await createClient();
  // Las guías, solo para contarlas: a la vez que la sesión. Si la lectura
  // falla devuelve las de siempre, sin romper nada: una 404 no puede acabar en
  // un 500. Los cursos NO se cuentan aquí a propósito: sería leer el catálogo
  // entero de la base de datos en cada dirección mal escrita (y los robots
  // prueban muchas) solo para pintar una cifra.
  const [{ data: { user } }, guias] = await Promise.all([
    supabase.auth.getUser(),
    guiasVisibles(),
  ]);
  // El foro solo se ofrece a quien puede entrar, igual que en la barra.
  const foro = await foroALaVista(!!user);

  return (
    <div className="blog-page pb">
      <SiteNav user={!!user} />

      <main className="pb-main">
        <section className="pb-franja pb-franja--tinta pb-franja--hero">
          <div className="pb-in">
            <div className="pe-hero">
              <div className="pe-texto">
                <p className="pb-sello">Error 404</p>
                <h1 className="pb-h1">
                  Esta página <span className="pb-color pe-linea">no existe</span>
                </h1>
                <p className="pb-lead">
                  Puede que la dirección esté mal escrita o que la página ya no esté. Lo que buscabas
                  seguramente sigue aquí abajo.
                </p>
                <div className="pe-acciones">
                  <Tecla href="/" color="amarillo">Ir a la portada</Tecla>
                  <Tecla href="/guias" color="blanca">Ver las guías</Tecla>
                </div>
              </div>
              {/* La cifra, en grande y casi del color del fondo: solo forma. */}
              <p className="pe-cifra" aria-hidden="true">404</p>
            </div>
          </div>
        </section>

        <section className="pb-franja pb-franja--lila pe-franja-destinos" aria-labelledby="pe-destinos-titulo">
          <div className="pb-in">
            <h2 id="pe-destinos-titulo" className="pb-h2">
              ¿Qué estabas <span className="pb-color">buscando?</span>
            </h2>
            <div className="pe-hoja">
              <DestinosEstado
                lista={destinos({ guias: guias.length, terminos: GLOSARIO_CON_PAGINA.length, foro })}
              />
            </div>
            {/* Lo que da la cuenta gratuita está comprobado en el código:
                guardar guías (GuideInteractions) y términos (GuardarTermino). */}
            {!user && (
              <p className="pe-cuenta">
                ¿Aún no tienes cuenta? Es gratis y con ella guardas tus guías y tus términos del diccionario.{" "}
                <Link href="/register" className="pb-enlace">Crear mi cuenta gratis</Link>
              </p>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
