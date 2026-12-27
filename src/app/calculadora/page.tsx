import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Crown } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import Footer from "@/components/Footer";
import SiteNav from "@/components/SiteNav";
import GuiaPortada from "@/components/GuiaPortada";
import Tecla from "@/components/cuaderno/Tecla";
import BotonPremium from "@/components/pub/BotonPremium";
import CtaRegistro from "@/components/pub/CtaRegistro";
import { NIVEL } from "@/lib/buscarGuias";
import { cursosPublicados } from "@/lib/cursos";
import { GUIDES, type GuideMeta } from "@/lib/guides";
import { PREMIUM_PRICE_EUR, precioEur } from "@/lib/stripe";
import CalculadoraClient from "./CalculadoraClient";
import { CALCULOS_GRATIS, FEASIBILITY, ORDEN_VEREDICTOS } from "./veredictos";
import "@/components/pub/pub.css";
import "./calculadora.css";

/**
 * Título y descripción escritos para lo que teclea un principiante, no para lo
 * que llamamos nosotros a la herramienta: nadie busca "predicción de precio",
 * pero muchísima gente busca si su moneda "puede llegar a" un precio. La
 * palabra clave va delante porque Google recorta por el final (ver AGENTS.md).
 */
export const metadata: Metadata = {
  title: "Calculadora de precio objetivo cripto",
  description:
    "¿Puede esta moneda llegar a 10 €? Calcula qué capitalización de mercado haría falta y compárala con la de Bitcoin y Ethereum. Gratis y sin registro.",
  alternates: { canonical: "/calculadora" },
};

/**
 * El curso que sigue a esta página: el que enseña a leer la capitalización y
 * el resto de cifras de una moneda. Sus datos (título, módulos, lecciones)
 * salen del catálogo; si un día no está publicado, su tarjeta no se pinta.
 */
const CURSO = {
  slug: "coinmarketcap-y-coingecko",
  portada: "/cursos/coinmarketcap-y-coingecko/portada-cuaderno.webp",
};

/**
 * Las guías de las monedas que salen en la calculadora: XRP es el ejemplo, y
 * Ethereum y Solana, dos de las tres con las que se compara. Solo las que
 * estén publicadas (`GUIDES`): un borrador daría 404.
 */
const GUIAS = ["xrp", "ethereum", "solana"]
  .map((slug) => GUIDES.find((g) => g.slug === slug))
  .filter((g): g is GuideMeta => Boolean(g));

/** Los términos del diccionario que hacen falta para entender el resultado. */
const TERMINOS = [
  { href: "/glosario/market-cap", nombre: "Market cap" },
  { href: "/glosario/oferta-circulante", nombre: "Oferta circulante" },
  { href: "/glosario/fdv", nombre: "FDV" },
  { href: "/glosario/dyor", nombre: "DYOR" },
];

const PRECIO = precioEur(PREMIUM_PRICE_EUR);

/**
 * «4 horas», redondeadas, como en las tarjetas de los cursos de la portada
 * (CursosInicio): son solo las de las lecciones, sin los exámenes.
 */
function Horas({ minutos }: { minutos: number }) {
  if (minutos < 60) return <><b>{minutos}</b> min</>;
  const h = Math.round(minutos / 60);
  return <><b>{h}</b> {h === 1 ? "hora" : "horas"}</>;
}

/**
 * /calculadora en el diseño nuevo de las páginas públicas (24-12-2026;
 * ESTILO-PUBLICO.md). La página es una para todo el mundo:
 *
 *  1. El hero ES la calculadora: se usa nada más llegar, sin bajar.
 *  2. Por qué una moneda no sube solo porque sea barata, con la cuenta hecha.
 *  3. Cómo se usa y qué significa cada veredicto.
 *  4. La cuenta gratis (solo sin sesión): lo que añade de verdad.
 *  5. Lo siguiente que leer: el curso que explica estas cifras y las guías de
 *     las monedas de la calculadora.
 *
 * Lo único que cambia según quién mira son las llamadas a la acción: sin
 * sesión, la cuenta gratis; con sesión y sin Premium, Premium (una vez, abajo);
 * a quien ya es Premium no se le pide nada.
 */
export default async function CalculadoraPage() {
  const supabase = await createClient();
  const [{ data: { user } }, cursos] = await Promise.all([supabase.auth.getUser(), cursosPublicados()]);

  // Antes esto era `if (!user) redirect("/login")`. La calculadora es la única
  // herramienta que no usa ningún dato propio: solo capitalización de mercado
  // pública. Cerrarla no protegía nada y costaba la puerta de entrada gratuita
  // — y de paso la dejaba fuera de Google, que solo veía el salto a /login.
  // Ahora se usa sin cuenta, con un tope de cálculos (ver CalculadoraClient).
  let role = "free";
  let userName = "";
  if (user) {
    const { data: profile } = await supabase
      .from("profiles")
      .select("full_name, role")
      .eq("id", user.id)
      .single();
    role = profile?.role ?? "free";
    userName = profile?.full_name ?? user.email?.split("@")[0] ?? "Usuario";
  }

  const isPremium = role === "premium" || role === "admin";
  const isAdmin   = role === "admin";

  const curso = cursos.find((c) => c.slug === CURSO.slug);

  return (
    <div className="blog-page pb">

      <SiteNav
        user={!!user}
        isPremium={isPremium}
        userName={user ? userName : undefined}
        isAdmin={isAdmin}
      />

      <main className="pb-main">

        {/* ══ 1 · El hero: la calculadora ══ */}
        <section className="pb-franja pb-franja--tinta pb-franja--hero">
          <div className="pb-in">
            <header className="cp-cab">
              <h1 className="pb-h1 cp-h1">
                Predicción de precio: <span className="pb-color">¿puede llegar ahí?</span>
              </h1>
              <p className="pb-lead">
                Pon un precio y mira la{" "}
                <Link href="/glosario/market-cap" className="pb-enlace">capitalización de mercado</Link> que haría
                falta, comparada en directo con Bitcoin, Ethereum y Solana.
              </p>
            </header>

            <CalculadoraClient isLoggedIn={!!user} />

            {/* La llamada de arriba, en una línea: la herramienta manda. Dice
                el tope sin cuenta desde el principio, para que el muro no sea
                una sorpresa. Solo para quien no ha entrado, y solo hasta que
                la propia calculadora avisa de lo que queda (calculadora.css). */}
            {!user && (
              <p className="cp-aviso">
                Sin cuenta tienes {CALCULOS_GRATIS} cálculos. Con la cuenta gratuita no hay tope y, además, guardas
                tus guías y tus términos del diccionario.{" "}
                <Link href="/register?next=/calculadora" className="pb-enlace">Crear mi cuenta gratis</Link>
              </p>
            )}
          </div>
        </section>

        {/*
          Texto explicativo, y no de relleno: sin él esta página es una
          herramienta sin una sola frase que indexar, y Google no tiene con qué
          posicionarla. Está escrito para lo que pregunta alguien que empieza
          —"¿puede llegar a X?", "está barata porque vale poco"— porque ese es
          el buscador al que queremos responder. Los enlaces van al diccionario,
          con el ancla sobre palabras que ya estaban en el texto (ver AGENTS.md).
        */}

        {/* ══ 2 · Por qué el precio no dice nada ══ */}
        <section className="pb-franja pb-franja--lila" aria-labelledby="cp-porque">
          <div className="pb-in cp-porque">
            <div className="cp-prosa">
              <h2 id="cp-porque" className="pb-h2">
                Por qué una moneda no sube solo <span className="pb-color">porque sea barata</span>
              </h2>
              <p>
                Es el error más repetido de quien empieza: ver una moneda a 0,0001 € y pensar que llegar a 1 € es
                fácil «porque le falta poco». Lo que decide cuánto puede valer una moneda no es su precio, sino su{" "}
                <Link href="/glosario/market-cap" className="pb-enlace">capitalización de mercado</Link>: el precio
                multiplicado por su{" "}
                <Link href="/glosario/oferta-circulante" className="pb-enlace">oferta circulante</Link>, es decir,
                todas las monedas que hay realmente en el mercado.
              </p>
              <p>
                Haz la cuenta con cualquier moneda «barata» y la pregunta se responde sola.
              </p>
              <ul className="cp-terminos" aria-label="En el diccionario">
                {TERMINOS.map((t) => (
                  <li key={t.href}><Link href={t.href}>{t.nombre}</Link></li>
                ))}
              </ul>
            </div>

            {/* La cuenta del párrafo, hecha. Las cifras son las del ejemplo
                de siempre de esta página, no las de una moneda real. */}
            <figure className="cp-ejemplo">
              <figcaption>
                <span className="pb-etiqueta pb-etiqueta--clara">Ejemplo</span>
                <strong>Una moneda con 100.000 millones de unidades que «solo» tiene que llegar a 1 €</strong>
              </figcaption>
              <dl className="cp-suma">
                <div>
                  <dt>Monedas en circulación</dt>
                  <dd>100.000 M</dd>
                </div>
                <div>
                  <dt>× Precio objetivo</dt>
                  <dd>1 €</dd>
                </div>
                <div className="cp-suma-total">
                  <dt>= Capitalización necesaria</dt>
                  <dd>100.000 M €</dd>
                </div>
              </dl>
              <p>Más que casi cualquier empresa cotizada.</p>
            </figure>
          </div>
        </section>

        {/* ══ 3 · Cómo se usa y cómo se lee ══ */}
        <section className="pb-franja" aria-labelledby="cp-como">
          <div className="pb-in">
            <h2 id="cp-como" className="pb-h2">
              Cómo se usa <span className="pb-color">esta calculadora</span>
            </h2>
            {/* Rehecha entera el 27-12-2026: eran tres columnas de texto sobre una
                raya y una tabla de líneas finas, sin un solo color. Ahora, tres
                fichas de color, cada una con su número grande y un ejemplo de lo
                que se escribe (10 × 63.7B = 637B: la cuenta, no un veredicto), y
                los cinco veredictos como un medidor, cada tramo en su color. */}
            <ol className="cp-pasos">
              <li className="cp-paso cp-paso--1">
                <span className="cp-paso-n" aria-hidden="true">1</span>
                <h3 className="cp-paso-titulo">Escribe el precio objetivo</h3>
                <p>El precio al que te gustaría ver la moneda, en dólares.</p>
                <span className="cp-paso-muestra" aria-hidden="true"><small>Precio</small>$ 10</span>
              </li>
              <li className="cp-paso cp-paso--2">
                <span className="cp-paso-n" aria-hidden="true">2</span>
                <h3 className="cp-paso-titulo">Añade las monedas en circulación</h3>
                <p>
                  Cuántas hay ahora mismo en el mercado. Puedes abreviar: M son millones, B miles de millones y T
                  billones (500M, 63.7B, 1T).
                </p>
                <span className="cp-paso-muestra" aria-hidden="true"><small>Monedas</small>63.7B</span>
              </li>
              <li className="cp-paso cp-paso--3">
                <span className="cp-paso-n" aria-hidden="true">3</span>
                <h3 className="cp-paso-titulo">Lee el resultado</h3>
                <p>
                  La capitalización que haría falta para ese precio, al lado de la
                  de <Link href="/glosario/bitcoin" className="pb-enlace">Bitcoin</Link> y Ethereum, con datos en
                  tiempo real. Si el número que sale es varias veces el de Bitcoin, ya tienes tu respuesta.
                </p>
                <span className="cp-paso-muestra cp-paso-muestra--total" aria-hidden="true"><small>Capitalización</small>$637B</span>
              </li>
            </ol>

            <div className="cp-lee">
              <div className="cp-lee-cab">
                <div>
                  <h3 className="cp-lee-titulo">Qué significa <span className="pb-color">cada veredicto</span></h3>
                  <p>
                    No es una predicción ni un consejo de inversión: es una comprobación de si un precio objetivo se
                    sostiene. Sirve para descartar fantasías antes de poner dinero, que es la parte del{" "}
                    <Link href="/glosario/dyor" className="pb-enlace">análisis por tu cuenta</Link> que más gente se
                    salta.
                  </p>
                </div>
                <Tecla href="#calculadora" color="amarillo">Calcular mi moneda</Tecla>
              </div>
              {/* De menos a más difícil, como el medidor de la calculadora:
                  cinco tramos pegados, cada uno en su color. */}
              <ol className="cp-niveles">
                {ORDEN_VEREDICTOS.map((id, i) => {
                  const v = FEASIBILITY[id];
                  return (
                    <li key={id} className={`cp-nivel cp-nivel--${v.tono}`}>
                      <span className="cp-nivel-n" aria-hidden="true">{i + 1}</span>
                      <strong className="cp-nivel-nombre">{v.label}</strong>
                      <span className="cp-nivel-umbral">{v.umbral}</span>
                      <span className="cp-nivel-desc">{v.desc}</span>
                    </li>
                  );
                })}
              </ol>
              <p className="cp-niveles-nota">
                $10B son 10.000 millones de dólares. La comparación con Bitcoin usa su capitalización de ese momento.
              </p>
            </div>
          </div>
        </section>

        {/* ══ 4 · La cuenta gratis ══ Solo para quien no ha entrado: a quien ya
            tiene cuenta no se le pide registrarse. Cada ventaja está
            comprobada en el código: el tope de la calculadora
            (CalculadoraClient), el quiz y su logro (GuideQuizCuenta), guardar
            guías (GuideInteractions) y términos (GuardarTermino). */}
        {!user && (
          <section className="pb-franja pb-franja--tinta" aria-labelledby="cp-cuenta">
            <div className="pb-in cp-cuenta">
              <div>
                <h2 id="cp-cuenta" className="pb-h2">
                  Con la cuenta gratis, <span className="pb-color">calculas sin límite</span>
                </h2>
                <p className="pb-lead">
                  Se acaba el tope de {CALCULOS_GRATIS} cálculos y, además, te llevas esto del resto de la academia:
                </p>
                <ul className="pb-checks">
                  <li>El quiz de cada guía, que guarda tu resultado y te da su logro</li>
                  <li>Tus guías y tus términos del diccionario, guardados para volver a ellos</li>
                  <li>Tus logros y tu racha, en tu panel</li>
                </ul>
              </div>
              <CtaRegistro next="/calculadora" />
            </div>
          </section>
        )}

        {/* ══ 5 · Lo siguiente ══ El curso que explica estas cifras (de
            Premium: se dice una vez, aquí abajo) y las guías, gratis, de las
            monedas de la calculadora. */}
        <section className="pb-franja pb-franja--lila" aria-labelledby="cp-sigue">
          <div className="pb-in">
            <h2 id="cp-sigue" className="pb-h2">
              El precio es solo una cifra. <span className="pb-color">Aprende a leer las demás.</span>
            </h2>

            <div className={`cp-sigue${curso ? "" : " cp-sigue--solo"}`}>
              {curso && (
                <article className="cp-curso">
                  <div className="cp-curso-portada">
                    <Image
                      src={CURSO.portada}
                      alt=""
                      fill
                      sizes="(max-width: 1023px) 100vw, (min-width: 1900px) 820px, 640px"
                    />
                  </div>
                  <div className="cp-curso-cuerpo">
                    {/* En el ordenador va sobre la portada, como en /cursos; en
                        el móvil, donde el dibujo la llena, encima del título. */}
                    <p className="cp-curso-tipo">
                      <span className="pb-etiqueta pb-etiqueta--premium">
                        <Crown size={13} strokeWidth={2.4} fill="currentColor" aria-hidden="true" /> Curso · Premium
                      </span>
                    </p>
                    <h3 className="pb-h3">{curso.titulo}</h3>
                    {curso.subtitulo && <p className="cp-curso-sub">{curso.subtitulo}</p>}
                    <ul className="cp-curso-datos">
                      <li><b>{curso.modulos}</b> {curso.modulos === 1 ? "módulo" : "módulos"}</li>
                      <li><b>{curso.lecciones}</b> {curso.lecciones === 1 ? "lección" : "lecciones"}</li>
                      {curso.minutos > 0 && <li><Horas minutos={curso.minutos} /></li>}
                    </ul>
                    <div className="cp-curso-acciones">
                      {isPremium ? (
                        <Tecla href={`/cursos/${curso.slug}`} color="amarillo">Abrir el curso</Tecla>
                      ) : user ? (
                        <>
                          <BotonPremium />
                          <Tecla href={`/cursos/${curso.slug}`} color="blanca" className="pb-tecla-linea">Ver el curso</Tecla>
                        </>
                      ) : (
                        <Tecla href={`/cursos/${curso.slug}`} color="amarillo">Ver el curso</Tecla>
                      )}
                    </div>
                    {!isPremium && (
                      <p className="cp-curso-nota">
                        Todos los cursos entran en Premium, sin pagos adicionales: {PRECIO} al mes.{" "}
                        <Link href="/premium" className="pb-enlace">Ver qué incluye</Link>
                      </p>
                    )}
                  </div>
                </article>
              )}

              <div className="cp-guias">
                <h3 className="pb-h3">Las monedas de la calculadora, explicadas</h3>
                <p className="cp-guias-sub">Guías gratis y sin registrarte.</p>
                <ul className="cp-guias-lista">
                  {GUIAS.map((g) => (
                    <li key={g.slug}>
                      <Link href={`/guias/${g.slug}`} className="cp-guia">
                        <GuiaPortada guia={g} className="cp-guia-portada" sizes="96px" />
                        <span className="cp-guia-texto">
                          <strong>{g.shortTitle}</strong>
                          <span>{g.gancho ?? g.description}</span>
                          <small>{NIVEL[g.difficulty]} · {g.readTime}</small>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <Tecla href="/guias" color="blanca" ancho>Ver todas las guías</Tecla>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
