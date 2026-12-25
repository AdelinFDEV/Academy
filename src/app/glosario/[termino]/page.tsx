import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Bookmark, Crown } from "lucide-react";
import Footer from "@/components/Footer";
import SiteNav from "@/components/SiteNav";
import GuiaPortada from "@/components/GuiaPortada";
import TerminoCta from "@/components/TerminoCta";
import TerminoVideo from "@/components/TerminoVideo";
import GuardarTermino from "@/components/GuardarTermino";
import JsonLd from "@/components/JsonLd";
import { createClient } from "@/lib/supabase/server";
import { breadcrumbSchema, definedTermSchema } from "@/lib/schema";
import { NIVEL } from "@/lib/buscarGuias";
import { cursosPublicados } from "@/lib/cursos";
import { guiasVisibles } from "@/lib/guiasVisibles";
import { herramienta } from "@/lib/herramientas";
import type { GuideMeta } from "@/lib/guides";
import {
  GLOSARIO_CATEGORIAS,
  GLOSARIO_CON_PAGINA,
  buscarTermino,
  type GlosarioTerm,
} from "@/lib/glosario";
import { CLASE_TEMA } from "../tipos";
import DefinicionRapida, { type TerminoEnlazado } from "./DefinicionRapida";
import PreguntaFrecuente from "./PreguntaFrecuente";
import "@/components/pub/pub.css";
import "./ficha.css";

/**
 * Página propia de un término del diccionario — punto 7 del plan SEO.
 *
 * Solo existe para los términos que tienen desarrollo largo (`extended`). Los
 * que aún no lo tienen siguen viviendo únicamente en el listado de /glosario:
 * publicar una URL con 25 palabras es contenido escaso, y hacerlo en masa
 * arrastra al dominio entero.
 *
 * Diseño de las páginas públicas (25-12-2026, ESTILO-PUBLICO.md), el mismo
 * para todo el mundo. Es un ARTÍCULO y la página por la que más gente llega
 * desde Google, así que manda la lectura. Toda la página va en dos columnas
 * que no cambian de sitio: a la izquierda, los nombres (el término, el índice,
 * el título de cada apartado); a la derecha, lo que se lee (la definición, el
 * texto, las preguntas). En el móvil, una debajo de otra.
 *
 *  1. El hero, en tinta: el término y, al lado, su definición corta. Es la
 *     respuesta que busca quien llega, y va arriba del todo.
 *  2. La ficha, sobre blanco: la entrada con el índice, cada apartado bajo su
 *     raya, las preguntas frecuentes (las mismas del JSON-LD), los términos
 *     relacionados y las guías que el propio texto enlaza.
 *  3. La cuenta gratuita (`TerminoCta`), solo para quien no ha entrado.
 *  4. Por dónde seguir: el último vídeo del canal y las otras piezas. Ahí va
 *     la única mención a Premium.
 *
 * Del texto no cambia ni una palabra: `extended` se pinta tal cual, solo
 * partido por sus `<h2>` para poder colocar cada título en su columna.
 *
 * Los enlaces del texto a otras fichas abren su definición corta sin salir de
 * la página (`DefinicionRapida`, la ventana propia de esta ficha, con el
 * aspecto de las páginas públicas). Los «términos relacionados» del final van
 * directos a su ficha: ahí la definición ya está escrita al lado.
 */

/** Solo los términos ya ampliados se prerrenderizan y existen como URL. */
export async function generateStaticParams() {
  return GLOSARIO_CON_PAGINA.map((t) => ({ termino: t.slug }));
}

/** Cualquier slug fuera de esa lista es un 404, no una página vacía. */
export const dynamicParams = false;

export async function generateMetadata(
  { params }: { params: Promise<{ termino: string }> }
): Promise<Metadata> {
  const { termino } = await params;
  const t = buscarTermino(termino);
  if (!t?.extended) return { title: "Término no encontrado" };

  // El título propio tiene un techo de 48 caracteres (ver AGENTS.md): el layout
  // raíz añade " | AdelinBTC". "Qué es X" cabe de sobra en todos los términos.
  return {
    // `seoTitle` gana cuando existe: hay términos que la gente busca con
    // artículo («que es un exchange») y otros que no, así que la plantilla se
    // deja como valor por defecto y se sobrescribe solo donde los datos de
    // Search Console dicen que compensa.
    title: t.seoTitle ?? `Qué es ${t.term}`,
    description: (t.seoDescription ?? t.definition).slice(0, 160),
    alternates: { canonical: `/glosario/${t.slug}` },
    openGraph: {
      type: "article",
      title: `Qué es ${t.term} en criptomonedas`,
      description: t.definition,
    },
  };
}

/**
 * La ficha, partida por sus `<h2>`: la entrada y, después, cada apartado con
 * su título. En `extended` los `<h2>` van siempre sueltos, en el primer nivel
 * y sin atributos (PLANTILLA-DICCIONARIO.md), así que basta con cortar por
 * ellos. Una ficha corta no tiene ninguno: todo es entrada.
 */
function partir(html: string): { entrada: string; apartados: { titulo: string; html: string }[] } {
  // Con el grupo entre paréntesis, `split` devuelve también cada título:
  // [entrada, título 1, texto 1, título 2, texto 2…].
  const trozos = html.split(/<h2(?:\s[^>]*)?>([\s\S]*?)<\/h2>/);
  const apartados: { titulo: string; html: string }[] = [];
  for (let i = 1; i < trozos.length; i += 2) apartados.push({ titulo: trozos[i], html: trozos[i + 1] ?? "" });
  return { entrada: trozos[0], apartados };
}

const palabras = (html: string) => html.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;

/**
 * Lo que ocupa una palabra en el titular, en veces el tamaño de la letra. Es
 * una estimación (las mayúsculas y la «m» son anchas; la «i» y la «l»,
 * estrechas) y sirve para una sola cosa: que la palabra más larga del término
 * quepa entera en su columna, en cualquier pantalla, sin partirse (ficha.css).
 */
function ancho(palabra: string): number {
  let n = 0;
  for (const c of palabra) {
    if ("mwMW".includes(c)) n += 0.9;
    else if ("iíjlItf.,:;'’()-·".includes(c)) n += 0.36;
    else if (c !== c.toLowerCase() || (c >= "0" && c <= "9") || "%&$€".includes(c)) n += 0.7;
    else n += 0.58;
  }
  return n;
}

export default async function TerminoPage({
  params,
}: {
  params: Promise<{ termino: string }>;
}) {
  const { termino } = await params;
  const t = buscarTermino(termino);
  if (!t?.extended) notFound();

  const supabase = await createClient();
  // Las guías y los cursos se leen a la vez que la sesión: las primeras, para
  // enlazar solo las que están publicadas; los segundos, para contarlos al pie.
  const [{ data: { user } }, guiasPublicas, cursos] = await Promise.all([
    supabase.auth.getUser(),
    guiasVisibles(),
    cursosPublicados(),
  ]);

  // El perfil y si ya lo tiene guardado: solo hace falta con sesión (el botón
  // de guardar no se enseña a quien no la tiene).
  const [perfil, guardado] = user
    ? await Promise.all([
        supabase.from("profiles").select("full_name, role").eq("id", user.id).single(),
        supabase.from("saved_terms").select("id").eq("user_id", user.id).eq("term", t.term).maybeSingle(),
      ])
    : [null, null];
  const profile = perfil?.data ?? null;
  const role = profile?.role ?? "free";
  const isPremium = role === "premium" || role === "admin";
  const isAdmin = role === "admin";
  const userName = profile?.full_name || user?.email?.split("@")[0] || "Usuario";
  const yaGuardado = !!guardado?.data;

  const ruta = `/glosario/${t.slug}`;
  const nombreTema = new Map<string, string>(GLOSARIO_CATEGORIAS.map((c) => [c.id, c.label]));
  const tema = nombreTema.get(t.category) ?? t.category;

  const { entrada, apartados } = partir(t.extended);
  const preguntas = t.faq ?? [];
  // Unas 200 palabras por minuto, contando también las respuestas.
  const minutos = Math.max(1, Math.round((palabras(t.extended) + palabras(preguntas.map((f) => f.a).join(" "))) / 200));

  // «Bitcoin (BTC)», «Wallet (Cartera)»: lo que va entre paréntesis, en color.
  const [, nombre, aparte] = t.term.match(/^(.+?)\s+(\([^()]+\))$/) ?? [null, t.term, null];
  const masAncha = Math.max(...t.term.split(/\s+/).map(ancho));
  const largo = t.term.length > 26 ? " tf-h1--largo" : t.term.length > 15 ? " tf-h1--medio" : "";

  // Los «ver también» del término: solo los que tienen ficha (sin ella, 404).
  const relacionados = (t.seeAlso ?? [])
    .map((slug) => buscarTermino(slug))
    .filter((r): r is GlosarioTerm => !!r?.extended && r.slug !== t.slug);

  // Las guías que enlaza el propio texto, en el orden en que aparecen, y solo
  // las publicadas: una guía en borrador da 404.
  const citadas = [...new Set([...t.extended.matchAll(/href="\/guias\/([a-z0-9-]+)"/g)].map((m) => m[1]))]
    .map((slug) => guiasPublicas.find((g) => g.slug === slug))
    .filter((g): g is GuideMeta => Boolean(g));

  // Los términos que enlaza el propio texto (o una respuesta): al pulsarlos se
  // abre su definición corta sin salir de la ficha (`DefinicionRapida`).
  const enlazados: Record<string, TerminoEnlazado> = {};
  for (const [, slug] of `${t.extended} ${preguntas.map((f) => f.a).join(" ")}`.matchAll(/href="\/glosario\/([a-z0-9-]+)"/g)) {
    const r = buscarTermino(slug);
    if (!r?.extended || r.slug === t.slug) continue;
    enlazados[slug] = {
      term: r.term,
      definition: r.definition,
      tema: nombreTema.get(r.category) ?? r.category,
      clase: CLASE_TEMA[r.category],
    };
  }

  const calculadora = herramienta("prediccion");

  return (
    <div className="blog-page pb">
      <JsonLd
        data={[
          definedTermSchema(t),
          // FAQPage solo cuando hay preguntas de verdad en la página: declarar
          // un esquema que el visitante no ve es spam de datos estructurados y
          // Google lo penaliza.
          ...(t.faq?.length
            ? [{
                "@type": "FAQPage",
                mainEntity: t.faq.map((f) => ({
                  "@type": "Question",
                  name: f.q,
                  acceptedAnswer: { "@type": "Answer", text: f.a },
                })),
              }]
            : []),
          breadcrumbSchema([
            { name: "Inicio", path: "/" },
            { name: "Diccionario", path: "/glosario" },
            { name: t.term, path: `/glosario/${t.slug}` },
          ]),
        ]}
      />

      <SiteNav
        user={!!user}
        isPremium={isPremium}
        userName={user ? userName : undefined}
        isAdmin={isAdmin}
      />

      <main className="pb-main tf">
        {/* ══ 1 · El hero ══ El término y, al lado, su definición corta: quien
            llega buscando qué significa una palabra la tiene sin bajar. */}
        <section className="pb-franja pb-franja--tinta pb-franja--hero" aria-labelledby="tf-titulo">
          <div className="pb-in">
            <div className="tf-hero">
              {/* El camino que declara el JSON-LD (Inicio › Diccionario › el
                  término, que es el titular de debajo) y, además, su tema: lleva
                  al listado ya filtrado. */}
              <nav className="tf-migas" aria-label="Migas de pan">
                <ol className="pb-migas">
                  <li><Link href="/">Inicio</Link></li>
                  <li><Link href="/glosario">Diccionario</Link></li>
                  <li><Link href={`/glosario?tema=${CLASE_TEMA[t.category]}`}>{tema}</Link></li>
                </ol>
              </nav>

              <div className="tf-nombre">
                <h1
                  id="tf-titulo"
                  className={`pb-h1 tf-h1${largo}`}
                  style={{ "--tf-ancho": masAncha.toFixed(2) } as CSSProperties}
                >
                  {nombre}
                  {aparte && <> <span className="pb-color">{aparte}</span></>}
                </h1>
              </div>

              <div className={`tf-def${t.definition.length > 250 ? " tf-def--larga" : ""}`}>
                <p className="tf-def-cab">
                  <span>Definición</span>
                  <span className="pb-etiqueta">{minutos} min de lectura</span>
                </p>
                <p className="tf-def-texto">{t.definition}</p>
              </div>

              {/* Guardar es lo único de esta página que necesita cuenta: a quien
                  ya la tiene, el botón; a quien no, cómo se consigue, en una
                  línea (el bloque con el registro va al final, tras la lectura). */}
              <div className="tf-hero-cuenta">
                {user ? (
                  <GuardarTermino
                    term={t.term}
                    definition={t.definition}
                    category={t.category}
                    guardadoInicial={yaGuardado}
                  />
                ) : (
                  <p className="tf-hero-aviso">
                    <Bookmark size={18} strokeWidth={2.4} aria-hidden="true" />
                    <span>
                      Con una cuenta gratis guardas este término en tu panel.{" "}
                      <Link href={`/register?next=${encodeURIComponent(ruta)}`} className="pb-enlace">Crear mi cuenta</Link>
                    </span>
                  </p>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ══ 2 · La ficha ══ */}
        <section className="pb-franja" aria-label={`La ficha de ${t.term}`}>
          <div className="pb-in">
            <div className="tf-cuerpo">
              {/* El índice va FUERA de `termino-body`: `npm run check:seo` mide
                  el texto de la ficha desde esa clase, y los títulos repetidos
                  le contarían dos veces. No se queda fijo al bajar. */}
              {apartados.length > 0 ? (
                <nav className="tf-indice" aria-labelledby="tf-indice-rotulo">
                  <p id="tf-indice-rotulo" className="tf-rotulo">En esta ficha</p>
                  <ol>
                    {apartados.map((a, i) => (
                      <li key={i}>
                        <a href={`#apartado-${i + 1}`} dangerouslySetInnerHTML={{ __html: a.titulo }} />
                      </li>
                    ))}
                    {preguntas.length > 0 && <li><a href="#preguntas">Preguntas frecuentes</a></li>}
                  </ol>
                </nav>
              ) : (
                // Una ficha corta no tiene apartados que listar: su texto va
                // bajo un título, como el resto de las filas.
                <h2 className="tf-h2 tf-h2--solo">Qué significa</h2>
              )}

              {/* `termino-body` va PRIMERO en la clase: `npm run check:seo` acota
                  el cuerpo de la ficha buscando `class="termino-body`. Lo cierra
                  `<section class="termino-faq` o, sin preguntas, `class="post-cierre`. */}
              <div className="termino-body tf-ficha">
                <div className="tf-texto tf-entrada" dangerouslySetInnerHTML={{ __html: entrada }} />
                {apartados.map((a, i) => (
                  <section key={i} className="tf-fila tf-fila--numerada">
                    <h2 id={`apartado-${i + 1}`} className="tf-h2" dangerouslySetInnerHTML={{ __html: a.titulo }} />
                    <div className="tf-texto" dangerouslySetInnerHTML={{ __html: a.html }} />
                  </section>
                ))}
              </div>

              {/* Las mismas preguntas que declara el JSON-LD. Siguen siendo
                  <details>: el texto está en el HTML aunque estén plegadas. */}
              {preguntas.length > 0 && (
                <section className="termino-faq tf-fila tf-fila--numerada" id="preguntas">
                  <h2 className="tf-h2">Preguntas frecuentes</h2>
                  <div className="pb-faq">
                    {preguntas.map((f) => (
                      <PreguntaFrecuente key={f.q} pregunta={f.q} respuesta={f.a} />
                    ))}
                  </div>
                </section>
              )}

              {/* `post-cierre`, lo primero de la clase: es la marca con la que
                  `npm run check:seo` da por terminado el texto de una ficha sin
                  preguntas. No tiene estilo. */}
              {relacionados.length > 0 && (
                <section className="post-cierre tf-fila">
                  <div className="tf-lado">
                    <h2 className="tf-h2">Términos relacionados</h2>
                    <Link href="/glosario" className="pb-enlace">Ver todo el diccionario</Link>
                  </div>
                  <ul className="tf-lista">
                    {relacionados.map((r) => (
                      <li key={r.slug} className="tf-rel">
                        {/* `data-sin-popup`: la definición ya está a la vista, así
                            que el enlace va directo a la ficha (GlosarioPopupGlobal).
                            Cubre la fila entera. */}
                        <h3 className="tf-rel-nombre">
                          <Link href={`/glosario/${r.slug}`} data-sin-popup>{r.term}</Link>
                        </h3>
                        <span className={`tf-tema tf-tema--${CLASE_TEMA[r.category]}`}>{nombreTema.get(r.category) ?? r.category}</span>
                        <p>{r.definition}</p>
                        <span className="tf-ir" aria-hidden="true">Leer la ficha</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {citadas.length > 0 && (
                <section className="tf-fila">
                  <div className="tf-lado">
                    <h2 className="tf-h2">{citadas.length === 1 ? "La guía que cita esta ficha" : "Las guías que cita esta ficha"}</h2>
                    <Link href="/guias" className="pb-enlace">Ver todas las guías</Link>
                  </div>
                  <ul className="tf-lista">
                    {citadas.map((g) => (
                      <li key={g.slug}>
                        <Link href={`/guias/${g.slug}`} className="tf-guia">
                          <GuiaPortada guia={g} className="tf-guia-portada" sizes="(max-width: 719px) 112px, 220px" />
                          <span className="tf-guia-texto">
                            <strong>{g.shortTitle}</strong>
                            <span>{g.gancho ?? g.description}</span>
                            {/* Con espacios duros: «28 min» no se parte entre dos líneas. */}
                            <small>Gratis · {NIVEL[g.difficulty]} · {g.readTime.replace(" ", "\u00a0")}</small>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>
          </div>
        </section>

        {/* ══ 3 · La cuenta gratuita ══ Solo para quien no ha entrado. */}
        <TerminoCta termino={t.term} ruta={ruta} logueado={!!user} />

        {/* ══ 4 · Por dónde seguir ══ El vídeo va aquí, al final: quien ha
            llegado hasta abajo ya ha decidido que el sitio le sirve. Y las
            otras piezas, con la única mención a Premium de la página. */}
        <section className="pb-franja pb-franja--lila" aria-labelledby="tf-sigue-titulo">
          <div className="pb-in">
            <h2 id="tf-sigue-titulo" className="pb-h2">
              Ya sabes qué significa. <span className="pb-color">Ahora, a fondo.</span>
            </h2>

            <TerminoVideo />

            <ul className="tf-sigue">
              <li>
                <span className="pb-etiqueta pb-etiqueta--gratis">Gratis</span>
                <h3 className="pb-h3"><Link href="/guias">Guías</Link></h3>
                <p>
                  {guiasPublicas.length > 0 ? `${guiasPublicas.length} guías de criptomonedas` : "Guías de criptomonedas"}: cómo
                  funciona cada una, para qué sirve y qué puede salir mal.
                </p>
                <span className="tf-ir" aria-hidden="true">Ver las guías</span>
              </li>
              <li>
                <span className="pb-etiqueta pb-etiqueta--gratis">Gratis</span>
                <h3 className="pb-h3"><Link href={calculadora.href ?? "/calculadora"}>Calculadora</Link></h3>
                <p>{calculadora.desc}</p>
                <span className="tf-ir" aria-hidden="true">Abrir la calculadora</span>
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
                <span className="tf-ir" aria-hidden="true">Ver los cursos</span>
              </li>
            </ul>
          </div>
        </section>

        {/* La definición corta de los términos que enlaza el texto. Dentro de
            `.pb-main`, para que sus teclas salgan sobrias. */}
        {Object.keys(enlazados).length > 0 && <DefinicionRapida terminos={enlazados} />}
      </main>

      <Footer />
    </div>
  );
}
