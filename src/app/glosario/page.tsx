import type { Metadata } from "next";
import Link from "next/link";
import { Crown } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import Footer from "@/components/Footer";
import SiteNav from "@/components/SiteNav";
import JsonLd from "@/components/JsonLd";
import CtaRegistro from "@/components/pub/CtaRegistro";
import GlosarioClient from "./GlosarioClient";
import type { Muestra, TerminoListado } from "./tipos";
import { GLOSARIO_ALFABETICO, GLOSARIO_CATEGORIAS, GLOSARIO_CON_PAGINA, buscarTermino } from "@/lib/glosario";
import { cursosPublicados } from "@/lib/cursos";
import { guiasVisibles } from "@/lib/guiasVisibles";
import { herramienta } from "@/lib/herramientas";
import "@/components/pub/pub.css";
import "./glosario.css";

/**
 * Diccionario cripto: el listado de los términos.
 *
 * Diseño de las páginas públicas (24-12-2026, ESTILO-PUBLICO.md), el mismo
 * para todo el mundo: un hero en tinta con el buscador, el índice en filas
 * (temas, abecedario y paginación) y la cuenta gratuita, que es lo que se pide
 * en una página gratis. Con sesión, en su lugar van los términos guardados.
 * Al final, por dónde seguir: ahí va la única mención a Premium.
 *
 * Es el nodo que enlaza a las fichas de cada término, el bloque de URLs más
 * grande del sitio. La paginación de la lista es SOLO visual —ver el comentario
 * en `GlosarioClient`— para no perder ese enlazado.
 */
// La cifra sale del propio diccionario: escrita a mano se quedó en «49».
export const metadata: Metadata = {
  alternates: { canonical: "/glosario" },
  title: `Diccionario cripto: ${GLOSARIO_CON_PAGINA.length} términos explicados`,
  description:
    "Qué significan market cap, apalancamiento, vesting o stop-loss, explicados en cristiano y con ejemplos. Gratis y sin registro.",
};

/** El término que se enseña entero en el hero. Tiene preguntas en su ficha. */
const MUESTRA = "exchange";

const NOMBRE_TEMA = new Map(GLOSARIO_CATEGORIAS.map((c) => [c.id as string, c.label]));

/**
 * Lo que el navegador necesita de cada término: el nombre, el tema y la
 * definición corta. La ficha ampliada se queda en el servidor (tipos.ts).
 */
const TERMINOS: TerminoListado[] = GLOSARIO_ALFABETICO.map((t) => ({
  term: t.term,
  slug: t.slug,
  tema: t.category,
  def: t.definition,
  ficha: !!t.extended,
}));

function muestraDelHero(): Muestra {
  const t = buscarTermino(MUESTRA) ?? GLOSARIO_CON_PAGINA[0];
  return {
    term: t.term,
    slug: t.slug,
    tema: NOMBRE_TEMA.get(t.category) ?? t.category,
    def: t.definition,
    preguntas: (t.faq ?? []).slice(0, 3).map((f) => f.q),
  };
}

export default async function GlosarioPage() {
  const supabase = await createClient();
  // Las guías y los cursos, solo para contarlos al pie: a la vez que la sesión.
  const [{ data: { user } }, guias, cursos] = await Promise.all([
    supabase.auth.getUser(),
    guiasVisibles(),
    cursosPublicados(),
  ]);

  const initialSaved: string[] = [];
  if (user) {
    const { data } = await supabase
      .from("saved_terms")
      .select("term")
      .eq("user_id", user.id);
    initialSaved.push(...(data ?? []).map((r) => r.term));
  }

  const calculadora = herramienta("prediccion");

  return (
    <div className="blog-page pb">
      <JsonLd
        data={{
          "@type": "DefinedTermSet",
          name: "Diccionario Cripto de AdelinBTC Academy",
          description:
            "Términos de criptomonedas y trading explicados para quien empieza.",
          hasDefinedTerm: GLOSARIO_CON_PAGINA.slice(0, 20).map((t) => ({
            "@type": "DefinedTerm",
            name: t.term,
            description: t.definition,
          })),
        }}
      />

      <SiteNav user={!!user} />

      <main className="pb-main">
        <GlosarioClient
          terminos={TERMINOS}
          temas={GLOSARIO_CATEGORIAS}
          muestra={muestraDelHero()}
          isLoggedIn={!!user}
          initialSaved={initialSaved}
          registro={<CtaRegistro next="/glosario" />}
        />

        {/* ══ 4 · Por dónde seguir ══ Las dos piezas gratuitas que continúan lo
            que se viene a hacer aquí y los cursos, la única mención a Premium. */}
        <section className="pb-franja" aria-labelledby="dc-sigue-titulo">
          <div className="pb-in">
            <h2 id="dc-sigue-titulo" className="pb-h2">
              ¿Ya sabes qué significa? <span className="pb-color">Ahora, a fondo.</span>
            </h2>
            <ul className="dc-sigue">
              <li>
                <span className="pb-etiqueta pb-etiqueta--gratis">Gratis</span>
                <h3 className="pb-h3"><Link href="/guias">Guías</Link></h3>
                <p>
                  {guias.length > 0 ? `${guias.length} guías de criptomonedas` : "Guías de criptomonedas"}: cómo funciona
                  cada una, para qué sirve y qué puede salir mal.
                </p>
                <span className="dc-sigue-ir" aria-hidden="true">Ver las guías</span>
              </li>
              <li>
                <span className="pb-etiqueta pb-etiqueta--gratis">Gratis</span>
                <h3 className="pb-h3"><Link href={calculadora.href ?? "/calculadora"}>Calculadora</Link></h3>
                <p>{calculadora.desc}</p>
                <span className="dc-sigue-ir" aria-hidden="true">Abrir la calculadora</span>
              </li>
              <li>
                <span className="pb-etiqueta pb-etiqueta--premium">
                  <Crown size={13} strokeWidth={2.4} fill="currentColor" aria-hidden="true" /> Premium
                </span>
                <h3 className="pb-h3"><Link href="/cursos">Cursos</Link></h3>
                <p>
                  {cursos.length > 0 ? `${cursos.length} cursos por módulos` : "Cursos por módulos"}, a tu ritmo, con examen
                  en cada módulo y certificado al aprobar el final.
                </p>
                <span className="dc-sigue-ir" aria-hidden="true">Ver los cursos</span>
              </li>
            </ul>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
