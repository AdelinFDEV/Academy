import type { Metadata } from "next";
import Link from "next/link";
import { Bookmark, Calculator, Crown, Trophy } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import Footer from "@/components/Footer";
import SiteNav from "@/components/SiteNav";
import JsonLd from "@/components/JsonLd";
import BuscadorGuias from "@/components/BuscadorGuias";
import Tecla from "@/components/cuaderno/Tecla";
import BotonPremium from "@/components/pub/BotonPremium";
import CtaRegistro from "@/components/pub/CtaRegistro";
import PortadaCurso from "@/app/cursos/PortadaCurso";
import { NIVEL, paraBuscador } from "@/lib/buscarGuias";
import { cursosPublicados } from "@/lib/cursos";
import { TAG_MEME, type GuideMeta } from "@/lib/guides";
import { guiasVisiblesRecientes } from "@/lib/guiasVisibles";
import { herramienta } from "@/lib/herramientas";
import { itemListSchema } from "@/lib/schema";
import { PREMIUM_PRICE_EUR, precioEur } from "@/lib/stripe";
import ListadoGuias, { NivelesHero, type GuiaListado, type NivelId, type NivelListado } from "./ListadoGuias";
import "@/components/pub/pub.css";
import "./listado.css";

// La cifra sale de las guías visibles (las del código y las publicadas desde
// el panel): escrita a mano se quedó en «6» cuando ya había nueve.
export async function generateMetadata(): Promise<Metadata> {
  const total = (await guiasVisiblesRecientes()).length;
  return {
    alternates: { canonical: "/guias" },
    title: `Aprende Criptomonedas Gratis: ${total} Guías`,
    description: `Aprende criptomonedas gratis desde cero: ${total} guías interactivas sobre blockchain, proyectos cripto reales y fiscalidad en España. Con quiz y badges.`,
  };
}

/** Los niveles, de menos a más, con su nombre sin tilde para la URL y el CSS. */
const NIVELES: { nivel: GuideMeta["difficulty"]; id: NivelId }[] = [
  { nivel: "básico", id: "basico" },
  { nivel: "intermedio", id: "intermedio" },
  { nivel: "avanzado", id: "avanzado" },
];

/** Cuántos cursos se enseñan en el cruce del final. El resto, tras su tecla. */
const CURSOS_A_LA_VISTA = 4;

const PRECIO = precioEur(PREMIUM_PRICE_EUR);

/** Los minutos de «25 min». Si un día una guía no los trae así, no suma. */
const minutosDe = (g: GuideMeta) => Number.parseInt(g.readTime, 10) || 0;

/** «7 h 14 min», «45 min». */
function tiempo(minutos: number): string {
  const h = Math.floor(minutos / 60);
  const m = minutos % 60;
  if (h === 0) return `${m} min`;
  return m === 0 ? `${h} h` : `${h} h ${m} min`;
}

/**
 * /guias: el listado de todas las guías, en el diseño de las páginas públicas
 * (24-12-2026, ESTILO-PUBLICO.md; color de la pieza: cielo). Es el hermano
 * mayor de la sección de guías de la portada (GuiasInicio). Una sola página
 * para todo el mundo; solo cambian las llamadas a la acción según quién mira:
 *
 *  1. Hero corto, en tinta: qué son, cuántas hay, el buscador (el mismo de la
 *     portada) y, discreta, la cuenta. Al lado, la ficha con los totales y las
 *     guías por nivel, que filtran el listado.
 *  2. EL LISTADO: una tarjeta por guía con su portada, de la más nueva a la más
 *     antigua, con filtro por nivel y paginación (ListadoGuias). Si la última
 *     fila deja un hueco, lo ocupa la cuenta gratis.
 *  3. Cómo se aprende con una guía, en cuatro pasos. Es el texto pilar de la
 *     página: lo que busca quien teclea «aprender criptomonedas gratis».
 *  4. La cuenta gratis (solo sin sesión), con lo que da de verdad.
 *  5. Los cursos: la única mención a Premium, abajo.
 *
 * Todas las guías son gratuitas y se leen sin cuenta (31-10-2026); lo único que
 * pide la cuenta gratuita es el quiz. Aquí lo que se pide es esa cuenta, no
 * Premium. **Ninguna cifra va escrita a mano**: salen de `guiasVisiblesRecientes()`
 * y de `cursosPublicados()`.
 *
 * Cada afirmación está comprobada en el código: el quiz guarda el resultado y,
 * con todas acertadas, da el logro (GuideQuizBase); guardar una guía pide
 * cuenta y sale en el panel (GuideInteractions, DashboardSavedGuides); cada
 * guía trae al menos un ejercicio que se toca (sus `Guide…tsx`).
 */
export default async function GuiasPage() {
  const supabase = await createClient();
  // Las publicadas en el código y las que el admin ha publicado desde el panel.
  // Los cursos, solo para el cruce del final: a la vez que la sesión.
  const [recientes, { data: { user } }, cursos] = await Promise.all([
    guiasVisiblesRecientes(),
    supabase.auth.getUser(),
    cursosPublicados(),
  ]);

  const profileData = user
    ? (await supabase.from("profiles").select("full_name, role").eq("id", user.id).single()).data
    : null;
  const role = profileData?.role ?? "free";
  const isPremium = role === "premium" || role === "admin";
  const isAdmin = role === "admin";
  const userName = profileData?.full_name || user?.email?.split("@")[0] || "Usuario";

  const total = recientes.length;
  const ultima = recientes[0];
  const minutos = recientes.map(minutosDe).filter((m) => m > 0);
  const minutosTotales = minutos.reduce((suma, m) => suma + m, 0);

  // Solo los niveles que tienen alguna guía: un filtro vacío no se enseña.
  const niveles: NivelListado[] = NIVELES.map(({ nivel, id }) => ({
    id,
    nombre: NIVEL[nivel],
    guias: recientes.filter((g) => g.difficulty === nivel).length,
  })).filter((n) => n.guias > 0);

  // Lo que el navegador necesita de cada guía para pintar su tarjeta.
  const tarjetas: GuiaListado[] = recientes.map((g) => ({
    slug: g.slug,
    title: g.title,
    shortTitle: g.shortTitle,
    frase: g.gancho ?? g.description,
    nivel: NIVELES.find((n) => n.nivel === g.difficulty)?.id ?? "basico",
    tiempo: g.readTime,
    secciones: g.sections,
    meme: g.tags.includes(TAG_MEME),
    portada: g.portada,
    encuadre: g.encuadre,
  }));

  // Los totales del catálogo de cursos, para el cruce del final.
  const cursosALaVista = cursos.slice(0, CURSOS_A_LA_VISTA);
  const modulos = cursos.reduce((suma, c) => suma + c.modulos, 0);
  const lecciones = cursos.reduce((suma, c) => suma + c.lecciones, 0);
  const horasDeClase = Math.round(cursos.reduce((suma, c) => suma + c.minutos, 0) / 60);

  return (
    <div className="blog-page pb">
      <JsonLd
        data={itemListSchema(
          "Guías interactivas de AdelinBTC Academy",
          recientes.map((g) => ({ name: g.title, path: `/guias/${g.slug}` }))
        )}
      />

      <SiteNav user={!!user} isPremium={isPremium} userName={user ? userName : undefined} isAdmin={isAdmin} />

      <main className="pb-main">

        {/* ══ 1 · El hero ══ Corto: lo que se viene a hacer aquí es elegir. */}
        <section className="pb-franja pb-franja--tinta pb-franja--hero" aria-labelledby="gu-titulo">
          <div className="pb-in gu-hero">
            <div className="gu-hero-texto">
              <h1 id="gu-titulo" className="pb-h1 gu-h1">
                {/* Dos líneas fijas (tres en el móvil): cada una entra entera en
                    la columna (listado.css). */}
                <span>Aprende <span className="gu-h1-corte">criptomonedas</span></span>{" "}
                <span className="pb-color">gratis, desde cero</span>
              </h1>
              <p className="pb-lead">
                <strong>{total} guías interactivas</strong> sobre blockchain, proyectos cripto reales y fiscalidad en
                España. Se leen enteras y sin registrarte.
              </p>

              {/* El buscador de la portada: la misma caja y la misma ventana. */}
              <div className="gu-buscar">
                <BuscadorGuias guias={recientes.map(paraBuscador)} />
              </div>

              {/* La cuenta, discreta: aquí se viene a elegir una guía. A quien
                  ya ha entrado no se le pide registrarse: se le dice dónde
                  está lo suyo. */}
              <p className="gu-hero-cuenta">
                <Trophy size={18} strokeWidth={2.4} aria-hidden="true" />
                {!user ? (
                  <span>
                    Con una cuenta gratis haces el quiz de cada guía y guardas las que quieras leer.{" "}
                    <Link href="/register?next=/guias" className="pb-enlace">Crear mi cuenta</Link>
                  </span>
                ) : (
                  <span>
                    Las guías que guardes y los logros de sus quizzes te esperan en tu panel.{" "}
                    <Link href="/dashboard" className="pb-enlace">Ir a mi panel</Link>
                  </span>
                )}
              </p>
            </div>

            {/* La ficha, en el cielo de las guías: los totales y, por nivel,
                cuántas hay. Cada nivel filtra el listado y baja hasta él. */}
            {total > 0 && (
              <aside className="gu-ficha" aria-label="Las guías, en cifras">
                <p className="gu-ficha-rotulo">Todas las guías, hoy</p>
                <ul className="gu-cifras">
                  <li><b>{total}</b><span>{total === 1 ? "guía gratis" : "guías gratis"}</span></li>
                  {minutosTotales > 0 && (
                    <li><b>{tiempo(minutosTotales)}</b><span>de lectura, entre todas</span></li>
                  )}
                </ul>
                <p className="gu-ficha-sub">Por nivel</p>
                <NivelesHero niveles={niveles} total={total} />
                {/* En dos mitades: si no entra en una línea, se parte entre ellas. */}
                <p className="gu-ficha-pie">
                  <span>Cada guía tiene su quiz</span> <span>y, al acertarlo entero, su logro.</span>
                </p>
              </aside>
            )}
          </div>
        </section>

        {/* ══ 2 · El listado ══ Lo primero bajo el hero. */}
        <section className="pb-franja pb-franja--lila gu-listado" aria-labelledby="gu-listado-titulo">
          <div className="pb-in">
            <h2 id="gu-listado-titulo" className="pb-h2">
              Elige tu guía. <span className="pb-color">Todas son gratis.</span>
            </h2>
            <ListadoGuias
              guias={tarjetas}
              niveles={niveles}
              oferta={
                // La cuenta gratis, en el hueco que deje la última fila (como
                // Premium en /cursos) y, en el móvil, al final de la página
                // que no se llena. Solo para quien no ha entrado.
                !user && (
                  <div className="gu-oferta">
                    <div className="gu-oferta-texto">
                      <span className="pb-etiqueta pb-etiqueta--gratis">Cuenta gratis</span>
                      <h3 className="gu-oferta-titulo">
                        ¿Ya la has leído? <span>Haz su quiz y llévate su logro</span>
                      </h3>
                      <p className="gu-oferta-nota">
                        El quiz guarda tu resultado y, con todas las respuestas acertadas, te da el logro de la guía.
                      </p>
                    </div>
                    {/* La línea de debajo es la de CtaRegistro, escrita aquí en
                        dos mitades: en una casilla estrecha no entra entera y
                        así se parte entre las dos frases, sin dejar «Entrar»
                        solo en su línea. */}
                    <div className="gu-oferta-accion">
                      <CtaRegistro next="/guias" pie={false} />
                      <p className="pb-registro-pie">
                        <span>Gratis y sin tarjeta.</span>{" "}
                        <span>¿Ya tienes cuenta? <Link href="/login?next=%2Fguias">Entrar</Link></span>
                      </p>
                    </div>
                  </div>
                )
              }
            />
          </div>
        </section>

        {/* ══ 3 · Cómo se aprende con una guía ══ El texto pilar de la página
            (punto 9 del plan SEO): sin él esto es un escaparate de tarjetas.
            Cuatro pasos, y cada uno describe lo que la guía hace de verdad. */}
        <section className="pb-franja" aria-labelledby="gu-como-titulo">
          <div className="pb-in">
            <header className="gu-como-cab">
              <h2 id="gu-como-titulo" className="pb-h2">
                Así se aprende <span className="pb-color">con cada guía</span>
              </h2>
              <p className="pb-lead">
                Son la formación gratuita de la academia. No hacen falta conocimientos previos, ni tener dinero
                invertido, ni comprar nada.
              </p>
            </header>
            <ol className="pb-pasos">
              <li>
                <span className="pb-paso-num" aria-hidden="true">01</span>
                <h3 className="pb-paso-titulo">La lees entera</h3>
                <p>
                  Cómo funciona, para qué sirve y qué puede salir mal. Gratis y sin registrarte
                  {minutos.length > 0 && <>: entre {Math.min(...minutos)} y {Math.max(...minutos)} minutos cada una</>}.
                </p>
              </li>
              <li>
                <span className="pb-paso-num" aria-hidden="true">02</span>
                <h3 className="pb-paso-titulo">Lo pruebas tú</h3>
                {/* No todas piden números: unas traen una calculadora, otras un
                    simulador y otras un caso que se compara pulsando. */}
                <p>
                  Cada guía trae al menos un ejercicio que se toca: una calculadora, un simulador o un caso para
                  comparar, según el tema.
                </p>
              </li>
              <li>
                <span className="pb-paso-num" aria-hidden="true">03</span>
                <h3 className="pb-paso-titulo">Haces el quiz</h3>
                <p>
                  Al final, pregunta a pregunta y con la explicación de cada respuesta. Pide la cuenta gratuita,
                  porque guarda tu resultado.
                </p>
              </li>
              <li>
                <span className="pb-paso-num" aria-hidden="true">04</span>
                <h3 className="pb-paso-titulo">Te llevas su logro</h3>
                <p>
                  Con todas las respuestas acertadas se desbloquea el logro de la guía, que se queda en tu panel.
                  Si fallas alguna, puedes repetirlo.
                </p>
              </li>
            </ol>
          </div>
        </section>

        {/* ══ 4 · La cuenta gratis ══ Solo para quien no ha entrado: a quien ya
            tiene cuenta no se le pide registrarse. Es la llamada de la página,
            porque es una página gratuita (ESTILO-PUBLICO.md). */}
        {!user && (
          <section className="pb-franja pb-franja--tinta" aria-labelledby="gu-cuenta-titulo">
            <div className="pb-in gu-cuenta">
              <div>
                <h2 id="gu-cuenta-titulo" className="pb-h2">
                  Con la cuenta gratis, <span className="pb-color">el quiz y el logro de cada guía</span>
                </h2>
                <p className="pb-lead">
                  Las guías se leen sin cuenta. La piden el quiz final y guardar una guía para más tarde.
                </p>
                <CtaRegistro next="/guias" />
              </div>
              {/* Lo que da la cuenta gratuita, comprobado en el código: el quiz
                  y su logro (GuideQuizBase), guardar guías (GuideInteractions),
                  y los términos (/api/terms) y la calculadora sin tope. */}
              <div className="pb-tarjeta pb-ventajas">
                <h3 className="pb-h3">Con tu cuenta gratis</h3>
                <ul>
                  <li>
                    <Trophy size={22} strokeWidth={2.2} aria-hidden="true" />
                    <b>El quiz de cada guía</b>
                    <span>
                      Guarda tu resultado y, con todas acertadas, te da su logro
                      {ultima && <>. El de {ultima.shortTitle} se llama «{ultima.badge}»</>}.
                    </span>
                  </li>
                  <li>
                    <Bookmark size={22} strokeWidth={2.2} aria-hidden="true" />
                    <b>Tus guías, guardadas</b>
                    <span>Las que marques para leer te esperan en tu panel.</span>
                  </li>
                  <li>
                    <Calculator size={22} strokeWidth={2.2} aria-hidden="true" />
                    <b>El diccionario y la calculadora</b>
                    <span>
                      Guardas los <Link href="/glosario">términos</Link> que quieras repasar y{" "}
                      <Link href="/calculadora">calculas</Link> sin límite.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </section>
        )}

        {/* ══ 5 · Los cursos ══ La única mención a Premium, abajo y sobria: lo
            que son, sus cifras y cuatro de ellos. Sin cursos publicados, no sale. */}
        {cursos.length > 0 && (
          <section className="pb-franja pb-franja--lila" aria-labelledby="gu-cursos-titulo">
            <div className="pb-in">
              <div className="gu-cursos">
                <div className="gu-cursos-texto">
                  <span className="pb-etiqueta pb-etiqueta--premium">
                    <Crown size={13} strokeWidth={2.4} fill="currentColor" aria-hidden="true" />
                    {isPremium ? "Incluido en tu Premium" : "Premium"}
                  </span>
                  <h2 id="gu-cursos-titulo" className="pb-h2">
                    Para ir más a fondo, <span className="pb-color">los cursos</span>
                  </h2>
                  <p className="gu-cursos-lead">{herramienta("cursos").desc}</p>
                  <ul className="gu-cursos-cifras">
                    <li><b>{cursos.length}</b> {cursos.length === 1 ? "curso" : "cursos"}</li>
                    <li><b>{modulos}</b> {modulos === 1 ? "módulo" : "módulos"}</li>
                    <li><b>{lecciones}</b> {lecciones === 1 ? "lección" : "lecciones"}</li>
                    {horasDeClase > 0 && <li><b>{horasDeClase} h</b> de clase</li>}
                  </ul>
                  <div className="gu-cursos-acciones">
                    {isPremium ? (
                      <Tecla href="/cursos" color="amarillo">Ir a los cursos</Tecla>
                    ) : user ? (
                      <>
                        <BotonPremium />
                        <Tecla href="/cursos" color="blanca">Ver los cursos</Tecla>
                      </>
                    ) : (
                      <Tecla href="/cursos" color="amarillo">
                        {cursos.length === 1 ? "Ver el curso" : `Ver los ${cursos.length} cursos`}
                      </Tecla>
                    )}
                  </div>
                  {!isPremium && (
                    <p className="gu-cursos-nota">
                      Todos entran en Premium, sin pagos adicionales: {PRECIO} al mes.{" "}
                      <Link href="/premium" className="pb-enlace">Ver qué incluye</Link>
                    </p>
                  )}
                </div>

                <ul className="gu-cursos-lista" aria-label="Algunos de los cursos">
                  {cursosALaVista.map((c) => (
                    <li key={c.slug}>
                      <Link href={`/cursos/${c.slug}`} className="gu-curso" style={{ "--c": c.color } as React.CSSProperties}>
                        <span className="gu-curso-portada">
                          <PortadaCurso slug={c.slug} titulo={c.titulo} sizes="(max-width: 719px) 140px, (min-width: 1900px) 360px, 280px" />
                        </span>
                        <span className="gu-curso-texto">
                          <strong>{c.titulo}</strong>
                          <small>{c.modulos} {c.modulos === 1 ? "módulo" : "módulos"} · {c.lecciones} {c.lecciones === 1 ? "lección" : "lecciones"}</small>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
