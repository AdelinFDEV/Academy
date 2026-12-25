import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { Crown, Lock } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import SiteNav from "@/components/SiteNav";
import Footer from "@/components/Footer";
import Tecla, { type TamanoTecla } from "@/components/cuaderno/Tecla";
import BotonPremium from "@/components/pub/BotonPremium";
import TarjetaPremium from "@/components/TarjetaPremium";
import { formatoES } from "@/lib/formato";
import { herramienta } from "@/lib/herramientas";
import { resumenPortfolioPublico } from "@/lib/portfolio-publico";
import { portfolio } from "@/lib/portfolios";
import { PREGUNTAS_FRECUENTES } from "@/lib/preguntas-frecuentes";
import { PREMIUM_PRICE_EUR, precioEur } from "@/lib/stripe";
import "@/components/pub/pub.css";
import "../ficha.css";
import "./portfolio.css";

/**
 * La ficha de venta del Portfolio Adelin (punto 13 del plan SEO).
 *
 * Rehecha desde cero el 25-12-2026 en el estilo de las páginas públicas
 * (ESTILO-PUBLICO.md): franjas a todo el ancho, titulares en dos colores,
 * líneas finas y ningún dibujo. Es UNA página para todo el mundo; lo único que
 * cambia según quién mira son las llamadas a la acción:
 *  · sin sesión o sin Premium → el botón de Premium, con el precio al lado
 *    (y, sin sesión, entrar o la cuenta gratis como salidas discretas);
 *  · ya Premium → el botón que abre el portfolio.
 *
 * Seis franjas, de arriba abajo:
 *  1. Hero (tinta): qué es, el botón y, al lado, las cifras reales.
 *  2. Lo que se ve dentro (lila): las dos carteras, una al lado de otra y sin
 *     caja (la única tarjeta de cada una es su muestra), y la llamada de
 *     mitad de página, en el violeta de Premium.
 *  3. Lo que suele enseñarse frente a lo de aquí (blanco), con el recuento
 *     real de posiciones en pérdidas: un punto por posición.
 *  4. Para qué sirve y qué no es (menta, el color de la pieza).
 *  5. Preguntas frecuentes (blanco).
 *  6. La tarjeta Premium (lila).
 *
 * Repasada el mismo día por dirección de arte: las dos carteras salen de sus
 * cajas blancas (eran cajas dentro de cajas), la comparación pasa de tabla a
 * lista (en el móvil una tabla desmontada con CSS deja de leerse como tabla),
 * el recuento gana sus puntos, la muestra del DCA se parece más al gráfico de
 * verdad (rejilla y rótulo en cada línea) y las franjas lila y menta llevan
 * las formas de fondo de la portada (`.ht-formas`).
 *
 * Lo que se enseña en claro son **solo agregados reales** de
 * `resumenPortfolioPublico()`: rentabilidad, número de posiciones, cuántas van
 * en ganancias y en pérdidas, y cuántas compras tiene el DCA. **Nunca qué
 * monedas ni a qué precio**, que es lo que se paga, ni importes
 * (`MOSTRAR_IMPORTES`, en portfolio-publico.ts). Si el resumen no llega
 * (`null`), la tarjeta del hero dice qué hay dentro sin dar una sola cifra y
 * el recuento no sale: mejor sin cifras que con cifras equivocadas.
 *
 * Las dos muestras (la tabla de posiciones y el gráfico del DCA) llevan el
 * rótulo «Ejemplo»: sus monedas y sus cifras no son las de la cartera.
 *
 * El texto describe lo que `PortfolioClient`, `UltimosMovimientos`, `DcaClient`
 * y `DcaGrafico` hacen DE VERDAD (valor, P&L, mejor y peor posición, mayor
 * peso, reparto, posiciones ordenables por peso o por P&L, registro de compras
 * y ventas; rentabilidad del DCA, BTC acumulado, precio medio, ritmo, gráfico
 * e histórico). Si cambian, repasa esta página.
 *
 * Sin descargo propio (19-11-2026, pedido por el admin): ya lo cubre el aviso
 * de riesgo del pie.
 */
export const metadata: Metadata = {
  title: "Portfolio real de cripto, posición a posición",
  description:
    "Qué compré este ciclo, a qué precio entré y cuánto lleva cada moneda, con precios en vivo. La cartera entera, también las posiciones que van en pérdidas.",
  alternates: { canonical: "/herramientas/portfolio" },
};

// El precio sale de la misma constante que cobra Stripe: nunca a mano.
const PRECIO = precioEur(PREMIUM_PRICE_EUR);

/** La herramienta, para quien ya la tiene. Del catálogo, que es la fuente única. */
const ABRIR = herramienta("portfolio").premiumHref ?? "/portfolio";

/* ── La muestra de la tabla de posiciones ─────────────────────────────────
   Monedas y precios de EJEMPLO, y así se rotulan: no son la cartera. Lo demás
   (el P&L y el peso) se calcula con las mismas cuentas que PortfolioClient,
   para que la muestra cuadre como cuadra la tabla de verdad. */
const EJEMPLO = [
  { nombre: "Moneda A", color: "var(--lila)", cantidad: 1200, compra: 0.85, hoy: 1.02 },
  { nombre: "Moneda B", color: "var(--cielo)", cantidad: 40, compra: 21.5, hoy: 18.9 },
  { nombre: "Moneda C", color: "var(--naranja)", cantidad: 9500, compra: 0.062, hoy: 0.071 },
  { nombre: "Moneda D", color: "var(--coral)", cantidad: 3, compra: 148, hoy: 131.2 },
];
const EJEMPLO_VALOR = EJEMPLO.reduce((t, f) => t + f.hoy * f.cantidad, 0);

/* ── La muestra del gráfico del DCA ───────────────────────────────────────
   Precios de EJEMPLO, sin unidad: una compra por punto, a ritmo fijo. Como en
   DcaGrafico, cada compra va en verde si hoy está en ganancias y en coral si
   no, frente al precio medio (el de compras de igual importe) y al de hoy. */
const DCA_EJEMPLO = [58, 54, 61, 66, 60, 52, 47, 50, 57, 63, 69, 65, 73, 68, 64];
const DCA_HOY = 65;
const DCA_MEDIO = DCA_EJEMPLO.length / DCA_EJEMPLO.reduce((t, p) => t + 1 / p, 0);
const DCA_MIN = Math.min(...DCA_EJEMPLO);
const DCA_MAX = Math.max(...DCA_EJEMPLO);
// En tantos por ciento del recuadro, con aire en los bordes para que ningún
// punto se corte: el dibujo se estira al ancho y al alto que le dé el CSS.
const gx = (i: number) => +(2 + (i * 96) / (DCA_EJEMPLO.length - 1)).toFixed(2);
const gy = (p: number) => +(92 - ((p - DCA_MIN) / (DCA_MAX - DCA_MIN)) * 84).toFixed(2);
/** La línea del precio, compra a compra. */
const DCA_LINEA = DCA_EJEMPLO.map((p, i) => `${gx(i)},${gy(p)}`).join(" ");
/** La rejilla: cuatro líneas, de la compra más cara a la más barata. */
const DCA_GUIAS = [8, 36, 64, 92];

/** Lo que suele enseñarse en redes, frente a lo que se ve aquí. */
const COMPARA: { otros: string; aqui: string }[] = [
  { otros: "Capturas de las operaciones que salieron bien", aqui: "La cartera entera, también lo que va en rojo" },
  { otros: "«Entré por aquí», sin precio exacto", aqui: "El precio al que se ejecutó cada compra" },
  { otros: "Una foto de hace semanas", aqui: "Precios de mercado al abrir la página" },
  { otros: "Promesas de rentabilidad", aqui: "La rentabilidad que hay, sea la que sea" },
];

/**
 * Hasta cuántas posiciones se pinta un punto por cada una en el recuento de
 * las que van en pérdidas. Con más, la hilera deja de leerse de un vistazo y
 * solo mete ruido: se queda la cifra sola.
 */
const MAX_PUNTOS = 40;

/**
 * Las preguntas de Premium que también se hacen aquí. Salen de la fuente única
 * (preguntas-frecuentes.ts) para que digan lo mismo que en /premium; si allí
 * se retira una, aquí deja de salir.
 */
const DE_PREMIUM = ["¿Esto es asesoramiento financiero?", "¿Puedo cancelar cuando quiera?"];

/** «+12,3 %» o «−4,0 %», con el signo de verdad. De mil en adelante, sin decimales: no caben ni hacen falta. */
function pct(n: number): string {
  const decimales = Math.abs(n) >= 1000 ? 0 : 1;
  return `${n >= 0 ? "+" : "−"}${formatoES(Math.abs(n), { minimumFractionDigits: decimales, maximumFractionDigits: decimales })} %`;
}

/**
 * La misma cifra para las letras grandes del hero: con un pelo de aire entre
 * el signo y el número. Con el titular tan apretado, el «−» se pegaba al
 * primer dígito y costaba verlo, que es justo lo que no puede pasar aquí.
 */
function pctGrande(n: number): string {
  return pct(n).replace(/^([+−])/, "$1\u200A");
}

/** Un precio en dólares, con los decimales que le pone la herramienta (PortfolioClient). */
function usd(n: number): string {
  const decimales = Math.abs(n) >= 1000 ? 0 : Math.abs(n) >= 1 ? 2 : 4;
  return `$${formatoES(n, { minimumFractionDigits: decimales, maximumFractionDigits: decimales })}`;
}

/** Enlaza al diccionario la primera aparición de un término dentro de un texto plano. */
function ConTermino({ texto, termino, href }: { texto: string; termino: string; href: string }) {
  const i = texto.indexOf(termino);
  if (i < 0) return <>{texto}</>;
  return (
    <>
      {texto.slice(0, i)}
      <Link href={href} className="pb-enlace">{termino}</Link>
      {texto.slice(i + termino.length)}
    </>
  );
}

/**
 * La llamada a la acción, la misma en el hero y a mitad de página. Quien ya es
 * Premium abre la herramienta; el resto ve el botón de Premium con el precio
 * al lado. /api/checkout manda primero al registro si no hay sesión y vuelve
 * solo al pago: un paso menos que pasar por /premium.
 */
function Compra({ premium, tamano = "normal", nota = false }: {
  premium: boolean;
  tamano?: TamanoTecla;
  /** A quien ya es Premium, la línea que se lo recuerda (en el hero; a mitad de página ya lo dice el texto). */
  nota?: boolean;
}) {
  if (premium) {
    return (
      <div className="ht-compra">
        <Tecla href={ABRIR} color="amarillo" tamano={tamano}>Abrir el portfolio</Tecla>
        {nota && <p className="ht-precio"><small>Ya lo tienes: va incluido en tu suscripción.</small></p>}
      </div>
    );
  }
  return (
    <div className="ht-compra">
      <BotonPremium tamano={tamano} />
      <p className="ht-precio">
        <strong>{PRECIO}</strong> <span>al mes</span>
        <small>Sin permanencia. Cancelas cuando quieras.</small>
      </p>
    </div>
  );
}

export default async function FichaPortfolioPage() {
  const supabase = await createClient();

  // La sesión y la cartera no dependen una de otra: a la vez.
  const [{ data: { user } }, resumen] = await Promise.all([
    supabase.auth.getUser(),
    resumenPortfolioPublico(),
  ]);

  const { data: profile } = user
    ? await supabase.from("profiles").select("role").eq("id", user.id).single()
    : { data: null };
  const role = profile?.role ?? "free";
  const isPremium = role === "premium" || role === "admin";

  const spot = portfolio("spot");
  const dca = portfolio("dca");

  // Las posiciones con precio de mercado: las únicas que cuentan como ganadoras o perdedoras.
  const conPrecio = resumen ? resumen.enGanancias + resumen.enPerdidas : 0;
  const enPerdidas = resumen?.enPerdidas ?? 0;
  // Una rentabilidad de tres cifras («+123,4 %») no cabe al tamaño de las de dos: la tarjeta la encoge.
  const cifraLarga = !!resumen && [resumen.rentabilidadPct, resumen.dca?.rentabilidadPct ?? 0].some((n) => Math.abs(n) >= 100);

  // Las propias de esta página y, detrás, las de Premium. Cada respuesta se
  // puede comprobar en el código (ver el comentario de arriba).
  const preguntas: { q: string; a: ReactNode }[] = [
    {
      q: "¿Qué veo exactamente con Premium?",
      a: "Las dos carteras enteras. En la de spot, cada moneda con su cantidad, su precio de compra, el precio de hoy, lo invertido, lo que vale, su P&L, el cambio de 24 horas y su peso en el total. En el DCA, todas las compras de Bitcoin con su fecha, su importe, el precio de aquel día y cómo va hoy cada una.",
    },
    {
      q: "¿También se ven las posiciones que van en pérdidas?",
      a: (
        <>
          Sí. La tabla enseña todas las posiciones con su P&L, sea positivo o negativo, y la peor sale destacada junto
          a la mejor.
          {resumen && conPrecio > 0 && (
            <> Ahora mismo, {resumen.enGanancias} {resumen.enGanancias === 1 ? "va" : "van"} en ganancias y {enPerdidas} en pérdidas.</>
          )}
        </>
      ),
    },
    {
      q: "¿Recibo un aviso cuando compras o vendes?",
      a: "No. No hay alertas ni señales. Cada compra y cada venta de la cartera spot queda apuntada en «Últimos movimientos», con su fecha y su precio, y la ves al entrar.",
    },
    {
      q: "¿De dónde salen los precios?",
      a: "De CoinGecko. Se cargan al abrir la página; en la cartera spot se refrescan solos mientras la tienes abierta, y también hay un botón para actualizarlos.",
    },
    ...DE_PREMIUM.flatMap((q) => PREGUNTAS_FRECUENTES.filter((f) => f.q === q)),
  ];

  return (
    <div className="blog-page pb">
      <SiteNav user={!!user} isPremium={isPremium} isAdmin={role === "admin"} />

      <main className="pb-main ht ht--menta pa">
        {/* ── 1 · El hero: qué es, el botón y, al lado, las cifras reales ── */}
        <section className="pb-franja pb-franja--tinta pb-franja--hero" aria-labelledby="pa-titulo">
          <div className="pb-in">
            <div className="ht-hero">
              <div className="ht-hero-texto">
                <p className="ht-sello">
                  <Crown size={14} strokeWidth={2.4} fill="currentColor" aria-hidden="true" /> Premium
                </p>
                {/* Tres líneas fijas: cada una entra entera en su columna (ficha.css). */}
                <h1 id="pa-titulo" className="pb-h1 ht-titulo">
                  <span className="ht-linea">Portfolio Adelin:</span>{" "}
                  <span className="ht-linea pb-color">mi cartera real,</span>{" "}
                  <span className="ht-linea pb-color">posición a posición</span>
                </h1>
                <p className="pb-lead">
                  Qué compro, a qué precio entro y cuánto lleva cada moneda, con precios de mercado. Mi cartera
                  en <Link href="/glosario/spot" className="pb-enlace">spot</Link> y
                  mi <Link href="/glosario/dca" className="pb-enlace">DCA</Link> de Bitcoin. También lo que va en
                  pérdidas.
                </p>

                <Compra premium={isPremium} tamano="grande" nota />

                {/* Solo para quien no ha entrado: la puerta de quien ya paga y,
                    para quien no se decide, la cuenta gratis. */}
                {!user && (
                  <ul className="ht-otras">
                    <li>
                      ¿Ya eres Premium?{" "}
                      <Link href={`/login?next=${encodeURIComponent(ABRIR)}`} className="pb-enlace">Inicia sesión</Link>
                    </li>
                    <li>
                      ¿Aún no te decides?{" "}
                      <Link href="/register" className="pb-enlace">Crea tu cuenta gratis</Link>
                    </li>
                  </ul>
                )}
              </div>

              {/* La cartera de verdad, a la derecha. Con el resumen, sus cifras
                  calculadas al abrir la página: solo agregados, ni monedas, ni
                  precios, ni importes. Sin él (Supabase o CoinGecko no
                  responden), la misma tarjeta dice qué hay dentro y no da una
                  sola cifra: mejor eso que un hueco, o que un número
                  equivocado. */}
              <aside
                className="pa-datos"
                aria-label={resumen ? "Cifras reales de la cartera, ahora mismo" : "Las dos carteras del Portfolio Adelin"}
              >
                <p className="pa-datos-cab">
                  {resumen ? "Cifras reales, a precios de hoy" : "Dos carteras, con precios de mercado"}
                </p>
                {resumen ? (
                  <>
                    <dl className={`pa-rent${resumen.dca ? "" : " pa-rent--una"}${cifraLarga ? " pa-rent--larga" : ""}`}>
                      <div>
                        <dt>Cartera spot</dt>
                        <dd>
                          <b>{pctGrande(resumen.rentabilidadPct)}</b>
                          <span>de rentabilidad{resumen.desdeAnio ? <><br />desde {resumen.desdeAnio}</> : null}</span>
                        </dd>
                      </div>
                      {resumen.dca && (
                        <div>
                          <dt>DCA de Bitcoin</dt>
                          <dd>
                            <b>{pctGrande(resumen.dca.rentabilidadPct)}</b>
                            <span>
                              en {resumen.dca.compras} {resumen.dca.compras === 1 ? "compra" : "compras"}
                              {resumen.dca.desdeAnio ? <><br />desde {resumen.dca.desdeAnio}</> : null}
                            </span>
                          </dd>
                        </div>
                      )}
                    </dl>
                    <ul className="pb-cifras pa-recuento">
                      <li><b>{resumen.posiciones}</b><span>{resumen.posiciones === 1 ? "posición" : "posiciones"}</span></li>
                      {conPrecio > 0 && (
                        <>
                          <li><b>{resumen.enGanancias}</b><span>en ganancias</span></li>
                          <li><b>{enPerdidas}</b><span>en pérdidas</span></li>
                        </>
                      )}
                    </ul>
                  </>
                ) : (
                  <dl className="pa-rent pa-rent--texto">
                    <div>
                      <dt>Cartera spot</dt>
                      <dd>Cada moneda, con su precio de entrada y su rentabilidad.</dd>
                    </div>
                    <div>
                      <dt>DCA de Bitcoin</dt>
                      <dd>Cada compra, con su fecha y el precio de aquel día.</dd>
                    </div>
                  </dl>
                )}
                <p className="pa-datos-pie">
                  <Lock size={16} strokeWidth={2.4} aria-hidden="true" />
                  <span>
                    Qué monedas son y a qué precio entré se ve dentro.
                    {resumen && <> Aquí no hay importes a propósito: el capital no prueba nada; la rentabilidad, sí.</>}
                  </span>
                </p>
              </aside>
            </div>
          </div>
        </section>

        {/* ── 2 · Lo que se ve dentro: las dos carteras ── */}
        <section className="pb-franja pb-franja--lila ht-formas" aria-labelledby="pa-dentro">
          <div className="pb-in">
            <header className="ht-cab">
              <h2 id="pa-dentro" className="pb-h2">
                Lo que ves dentro:{" "}
                <span className="pb-color ht-bloque">dos carteras, cada una por su lado</span>
              </h2>
              <p className="pb-lead">
                No se suman a propósito: el DCA y las compras puntuales son estrategias distintas, y una media de las
                dos no describiría a ninguna.
              </p>
            </header>

            <div className="ht-par">
              {/* ── Spot ── */}
              <article className="ht-pieza">
                <header className="ht-pieza-cab">
                  <span className="ht-rotulo">{spot.label}</span>
                  <h3 className="pb-h3">Cada moneda, con su precio de entrada</h3>
                  <p><ConTermino texto={spot.desc} termino="altcoins" href="/glosario/altcoin" /></p>
                </header>

                <figure className="ht-muestra">
                  <div
                    className="ht-muestra-marco"
                    role="img"
                    aria-label="Ejemplo de la tabla de posiciones: cada moneda con su precio de compra, su precio de hoy, su P&L y su peso en la cartera."
                  >
                    <p className="ht-muestra-cab">
                      <span>Las posiciones</span>
                      <span className="ht-ejemplo">Ejemplo</span>
                    </p>
                    <div className="pa-tabla">
                      <div className="pa-fila pa-fila--cab">
                        <span>Moneda</span><span>Compra</span><span>Hoy</span><span>P&amp;L</span><span>Peso</span>
                      </div>
                      {EJEMPLO.map((f) => {
                        const pl = ((f.hoy - f.compra) / f.compra) * 100;
                        const peso = ((f.hoy * f.cantidad) / EJEMPLO_VALOR) * 100;
                        return (
                          <div key={f.nombre} className="pa-fila">
                            <span className="pa-moneda"><i style={{ "--c": f.color } as CSSProperties} />{f.nombre}</span>
                            <span data-rotulo="Compra">{usd(f.compra)}</span>
                            <span data-rotulo="Hoy">{usd(f.hoy)}</span>
                            <span className={`pa-pl ${pl >= 0 ? "ht-sube" : "ht-baja"}`}>{pct(pl)}</span>
                            <span data-rotulo="Peso">{formatoES(peso, { minimumFractionDigits: 1, maximumFractionDigits: 1 })} %</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                  <figcaption>
                    Monedas y cifras de ejemplo.
                    {resumen && <> La tabla de verdad tiene hoy {resumen.posiciones} {resumen.posiciones === 1 ? "posición" : "posiciones"}.</>}
                  </figcaption>
                </figure>

                <ul className="ht-filas">
                  <li>
                    <b>De un vistazo:</b> valor, <Link href="/glosario/pnl" className="pb-enlace">P&amp;L</Link> y
                    rentabilidad de la cartera.
                  </li>
                  <li><b>Destacadas:</b> la mejor posición, la peor y la que más pesa.</li>
                  <li><b>Reparto:</b> cuánto pesa cada moneda en el total.</li>
                  <li><b>Posiciones:</b> una a una, ordenadas por peso o por P&amp;L.</li>
                  <li><b>Movimientos:</b> cada compra y cada venta, con fecha y precio.</li>
                </ul>
              </article>

              {/* ── DCA ── */}
              <article className="ht-pieza">
                <header className="ht-pieza-cab">
                  <span className="ht-rotulo pa-rotulo--btc">{dca.label}</span>
                  <h3 className="pb-h3">Bitcoin, compra a compra</h3>
                  <p>{dca.desc}</p>
                </header>

                <figure className="ht-muestra">
                  <div
                    className="ht-muestra-marco"
                    role="img"
                    aria-label="Ejemplo del gráfico del DCA: el precio pagado en cada compra, en verde o en rojo según vaya hoy, frente al precio medio y al precio de hoy."
                  >
                    <p className="ht-muestra-cab">
                      <span>Las compras</span>
                      <span className="ht-ejemplo">Ejemplo</span>
                    </p>
                    {/* Como el gráfico de verdad: la rejilla y las líneas, en
                        un SVG que se estira; los puntos, aparte, para que
                        sigan redondos al ancho que sea; y a la derecha, en su
                        margen, el rótulo de cada línea. */}
                    <div className="pa-dca">
                      <div className="pa-dca-lienzo">
                        <svg viewBox="0 0 100 100" preserveAspectRatio="none">
                          {DCA_GUIAS.map((y) => (
                            <line key={y} className="pa-dca-guia" x1="0" x2="100" y1={y} y2={y} />
                          ))}
                          <line className="pa-dca-hoy" x1="0" x2="100" y1={gy(DCA_HOY)} y2={gy(DCA_HOY)} />
                          <line className="pa-dca-medio" x1="0" x2="100" y1={gy(DCA_MEDIO)} y2={gy(DCA_MEDIO)} />
                          <polyline className="pa-dca-precio" points={DCA_LINEA} />
                        </svg>
                        {DCA_EJEMPLO.map((p, i) => (
                          <i
                            key={i}
                            className={`pa-dca-compra ${p <= DCA_HOY ? "ht-sube" : "ht-baja"}`}
                            style={{ left: `${gx(i)}%`, top: `${gy(p)}%` }}
                          />
                        ))}
                      </div>
                      <span className="pa-dca-rotulo pa-dca-rotulo--hoy" style={{ top: `${gy(DCA_HOY)}%` }}>Hoy</span>
                      <span className="pa-dca-rotulo" style={{ top: `${gy(DCA_MEDIO)}%` }}>Medio</span>
                    </div>
                    <ul className="pa-leyenda">
                      <li><i className="ht-sube" />Compra en ganancias</li>
                      <li><i className="ht-baja" />Compra en pérdidas</li>
                    </ul>
                  </div>
                  <figcaption>
                    Un dibujo de ejemplo.
                    {resumen?.dca && (
                      <> El gráfico de verdad tiene {resumen.dca.compras} {resumen.dca.compras === 1 ? "compra" : "compras"}{resumen.dca.desdeAnio ? `, desde ${resumen.dca.desdeAnio}` : ""}.</>
                    )}
                  </figcaption>
                </figure>

                <ul className="ht-filas">
                  <li><b>Rentabilidad:</b> la del DCA entero, y el bitcoin acumulado.</li>
                  <li>
                    <b><Link href="/glosario/precio-medio-de-compra" className="pb-enlace">Precio medio</Link>:</b> el
                    de compra, frente al precio de hoy.
                  </li>
                  <li><b>Ritmo:</b> cada cuánto compro y cuánto, de media.</li>
                  <li><b>Gráfico:</b> cada compra, en verde o en rojo según vaya hoy.</li>
                  <li><b>Histórico:</b> todas las compras, con fecha, importe y precio.</li>
                </ul>
              </article>
            </div>

            {/* La llamada de mitad de página. */}
            <div className="ht-cta">
              <p className="ht-cta-texto">
                {isPremium ? (
                  <><b>Las dos carteras ya son tuyas.</b> Entran en tu suscripción Premium.</>
                ) : (
                  <>
                    <b>Las dos carteras, con una sola suscripción.</b> Premium incluye también el Diario de Trading,
                    todos los cursos y participar en el foro.
                  </>
                )}
              </p>
              <Compra premium={isPremium} />
            </div>
          </div>
        </section>

        {/* ── 3 · Lo que suele enseñarse, y lo que se ve aquí ── */}
        <section className="pb-franja" aria-labelledby="pa-versus">
          <div className="pb-in">
            <header className="ht-cab">
              <h2 id="pa-versus" className="pb-h2">
                Lo que suele enseñarse, <span className="pb-color">y lo que ves aquí</span>
              </h2>
            </header>

            <div className={`pa-vs${enPerdidas > 0 ? "" : " pa-vs--sola"}`}>
              {/* Una lista y no una tabla: en el móvil cada pareja va una
                  debajo de otra. Los rótulos de arriba son para la vista;
                  cada frase lleva el suyo para el lector de pantalla. */}
              <div className="ht-compara">
                <p className="ht-compara-cab" aria-hidden="true">
                  <span>En redes</span>
                  <span>En Portfolio Adelin</span>
                </p>
                <ul>
                  {COMPARA.map((c) => (
                    <li key={c.aqui}>
                      <span><span className="sr-only">En redes: </span>{c.otros}</span>
                      <span><span className="sr-only">En Portfolio Adelin: </span>{c.aqui}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* La prueba de que también se publica lo que pierde: el recuento
                  real y, debajo, un punto por posición. No dice cuáles. */}
              {enPerdidas > 0 && (
                <aside className="pa-prueba" aria-label="Posiciones en pérdidas, ahora mismo">
                  <b>{enPerdidas} de {conPrecio}</b>
                  {conPrecio <= MAX_PUNTOS && (
                    <span className="pa-prueba-puntos" aria-hidden="true">
                      {Array.from({ length: conPrecio }, (_, i) => (
                        <i key={i} className={i < enPerdidas ? "pa-pierde" : undefined} />
                      ))}
                    </span>
                  )}
                  <p>
                    {enPerdidas === 1
                      ? "posiciones va hoy en pérdidas. Sigue publicada, con su cifra."
                      : "posiciones van hoy en pérdidas. Siguen publicadas, cada una con su cifra."}
                  </p>
                  <small>Recuento real, con los precios de mercado de ahora.</small>
                </aside>
              )}
            </div>
          </div>
        </section>

        {/* ── 4 · Para qué sirve y qué no es, en el color de la pieza ── */}
        <section className="pb-franja pb-franja--color ht-formas" aria-labelledby="pa-sirve">
          <div className="pb-in">
            <header className="ht-cab">
              <h2 id="pa-sirve" className="pb-h2">
                No es para copiar. <span className="pb-color">Es para aprender a gestionar.</span>
              </h2>
            </header>

            <div className="ht-duo">
              <div>
                <h3 className="pb-h3">Lo que se aprende mirándola</h3>
                <ul className="ht-filas">
                  <li>
                    <b>Cuánto pesa cada posición.</b> Con
                    qué <Link href="/glosario/tamano-de-posicion" className="pb-enlace">parte del total</Link> se entra y
                    cuándo se deja de añadir.
                  </li>
                  <li><b>Cómo se lleva una posición en rojo.</b> Las pérdidas se quedan en la tabla, con su cifra.</li>
                  <li><b>Qué hace la constancia.</b> Comprar con ritmo fijo, suba o baje el mercado.</li>
                </ul>
              </div>
              <div>
                <h3 className="pb-h3">Lo que no es</h3>
                <ul className="ht-filas ht-filas--no">
                  <li><b>No es un grupo de señales.</b> No hay alertas de compra ni de venta.</li>
                  <li><b>No es una cartera recomendada.</b> Es para consultar, no una orden de compra.</li>
                  <li>
                    <b>No se conecta a tu <Link href="/glosario/exchange" className="pb-enlace">exchange</Link>.</b> Enseña
                    mi cartera; la tuya no la toca.
                  </li>
                  <li>
                    <b>Sin <Link href="/glosario/futuros" className="pb-enlace">futuros</Link> ni{" "}
                    <Link href="/glosario/apalancamiento" className="pb-enlace">apalancamiento</Link>.</b> Solo compras
                    en spot.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ── 5 · Preguntas frecuentes ── */}
        <section className="pb-franja" aria-labelledby="pa-faq">
          <div className="pb-in">
            <div className="ht-faq">
              <div className="ht-faq-lado">
                <h2 id="pa-faq" className="pb-h2">Preguntas <span className="pb-color">frecuentes</span></h2>
                <p className="pb-suave">Lo que conviene saber antes de entrar.</p>
                <p><Link href="/premium" className="pb-enlace">Todo lo que incluye Premium</Link></p>
              </div>
              <div className="pb-faq">
                {preguntas.map((f) => (
                  <details key={f.q}>
                    <summary>{f.q}</summary>
                    <p>{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── 6 · El precio y la llamada final: la tarjeta Premium, la misma
            que en los cursos y en el diario, con el portfolio destacado. Ya
            es una <section> con su titular: la franja es solo el fondo. ── */}
        <div className="pb-franja pb-franja--lila">
          <div className="pb-in">
            <TarjetaPremium
              aqui="portfolio"
              esPremium={isPremium}
              conSesion={!!user}
              accionPremium={<Tecla href={ABRIR} color="amarillo" tamano="grande" ancho>Abrir el portfolio</Tecla>}
            />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
