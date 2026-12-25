import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { Crown, Image as ImageIcon } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import SiteNav from "@/components/SiteNav";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import Tecla, { type TamanoTecla } from "@/components/cuaderno/Tecla";
import BotonPremium from "@/components/pub/BotonPremium";
import TarjetaPremium from "@/components/TarjetaPremium";
import { animoInfo } from "@/components/trading/tjDias";
import { factorStr, pctStr, rStr, ratioStr } from "@/components/trading/tjFormat";
import {
  MILESTONES, RISK_LIMIT_PCT, VIVIR_MAX_RED, VIVIR_MIN_OPS, VIVIR_MONTHS,
  accountContext, computeStats, equitySeries, maxDrawdown,
  type Direction, type Trade, type TradeResult,
} from "@/components/trading/tjStats";
import { INSTAGRAM_DM_URL } from "@/lib/contacto";
import { formatoES } from "@/lib/formato";
import { herramienta } from "@/lib/herramientas";
import { PREGUNTAS_FRECUENTES } from "@/lib/preguntas-frecuentes";
import { webAppSchema } from "@/lib/schema";
import { PREMIUM_PRICE_EUR, precioEur } from "@/lib/stripe";
import "@/components/pub/pub.css";
import "../ficha.css";
import "./diario.css";

/**
 * La ficha de venta del Diario de Trading (punto 13 del plan SEO).
 *
 * Rehecha desde cero el 25-12-2026 en el estilo de las páginas públicas
 * (ESTILO-PUBLICO.md), hermana de la del Portfolio (../portfolio/page.tsx):
 * franjas a todo el ancho, titulares en dos colores, líneas finas y ningún
 * dibujo. Es UNA página para todo el mundo; lo único que cambia según quién
 * mira son las llamadas a la acción:
 *  · sin sesión o sin Premium → el botón de Premium, con el precio al lado
 *    (y, sin sesión, entrar o la cuenta gratis como salidas discretas);
 *  · ya Premium → el botón que abre el diario.
 *
 * Seis franjas, de arriba abajo:
 *  1. Hero (tinta): qué es, el botón y, al lado, la cuenta de un vistazo.
 *  2. Lo que apuntas y lo que te devuelve (lila): una operación y el
 *     calendario, uno al lado de otro, y la llamada de mitad de página.
 *  3. Qué es un diario de trading y qué cambia al llevarlo (blanco): la
 *     definición y sin él frente a con él; al lado, una ficha con para quién
 *     es, qué no es y la guía gratuita para quien prefiere un Excel.
 *  4. Lo que mide además del P&L (azul, el color de la pieza): riesgo y
 *     ejecución, el ánimo, cada periodo frente al anterior, los hitos y, en
 *     su ficha, el súper hito con sus reglas.
 *  5. Preguntas frecuentes (blanco): las que declara el JSON-LD, todas, y
 *     detrás la de Premium sobre quién ve tu diario.
 *  6. La tarjeta Premium (lila).
 *
 * Escrita sobre lo que la herramienta hace DE VERDAD, revisado en
 * `src/components/TradingJournal.tsx` y `src/components/trading/`: capital
 * inicial; cada operación en pasos (`TjTradeForm.tsx`: el activo, la
 * dirección, el plan, cómo acabó, el porqué, el gráfico y tu cabeza; los tres
 * últimos, opcionales); el resumen (`TjSummary.tsx`), el calendario por mes o
 * por año y en dólares o en R (`TjCalendar.tsx`), la curva de capital y su
 * drawdown (`TjCharts.tsx`), el análisis con riesgo y ejecución y el desglose
 * por par, estrategia, dirección, día y hora (`TjAnalysis.tsx`,
 * `TjBreakdown.tsx`), el ánimo y la nota de cada día cruzados con el resultado
 * (`tjDias.ts`, `TjEmotions.tsx`), las capturas de antes y después
 * (`TjCapturas.tsx`) y los hitos con niveles y el súper hito (`tjStats.ts`:
 * sus reglas y su número salen de las mismas constantes). Si cambian, repasa
 * esta página.
 *
 * **Lo que NO se anuncia, porque no existe:** avisos, consejos ni señales; un
 * diario «con IA»; «retos»; conexión con exchanges ni importación; y el
 * «diario tradicional» con fotos y lugares (TAREAS.md, 00j: sigue por
 * construir). Del día solo se apuntan el ánimo y una nota, y así se dice.
 *
 * **Las muestras llevan el rótulo «Ejemplo».** El diario es de cada usuario:
 * no hay datos reales que enseñar. Salen de dieciséis operaciones inventadas
 * (`OPS`), pero sus cifras NO están escritas a mano: se calculan con las
 * mismas funciones que usa el diario (`computeStats`, `equitySeries`,
 * `maxDrawdown`, `accountContext`), así que cuadran como cuadran las de
 * verdad.
 *
 * Sin descargo propio (19-11-2026, pedido por el admin): ya lo cubre el aviso
 * de riesgo del pie.
 */
// Título y descripción (10-11-2026): delante, lo que se busca.
const DESCRIPCION =
  "Diario de trading online en español: apunta cada operación y cómo te sentías, y ve tu win rate, tu curva de capital y tu riesgo calculados solos.";

export const metadata: Metadata = {
  title: "Diario de trading online: estadísticas y riesgo",
  description: DESCRIPCION,
  alternates: { canonical: "/herramientas/diario" },
};

// El precio sale de la misma constante que cobra Stripe: nunca a mano.
const PRECIO = precioEur(PREMIUM_PRICE_EUR);

/** La herramienta, para quien ya la tiene. Del catálogo, que es la fuente única. */
const ABRIR = herramienta("diario").premiumHref ?? "/dashboard/trading";

/** Los hitos con niveles, de la misma lista que usa el diario (sin el súper hito). */
const HITOS = MILESTONES.filter((m) => m.group !== "leyenda");

/* ── Las operaciones de EJEMPLO ───────────────────────────────────────────
   Un mes inventado de una cuenta inventada: no son de nadie, y así se
   rotulan. Lo único escrito a mano es esto (qué se operó, el plan y cómo
   acabó); todas las cifras de las muestras se calculan a partir de aquí con
   las funciones del diario. Acierta menos de la mitad y aun así gana: es
   justo lo que un win rate solo no cuenta. */
interface OperacionEjemplo {
  /** Día del mes de ejemplo (un mes de cuatro semanas que empieza en lunes). */
  dia: number;
  par: string;
  dir: Direction;
  riesgo: number;
  objetivo: number;
  res: TradeResult;
  /** El P&L real, si se cerró distinto al plan. */
  real?: number;
  estrategia: string;
}

const OPS: OperacionEjemplo[] = [
  { dia: 1, par: "BTC/USDT", dir: "long", riesgo: 50, objetivo: 100, res: "win", estrategia: "Ruptura" },
  { dia: 2, par: "ETH/USDT", dir: "long", riesgo: 50, objetivo: 100, res: "loss", estrategia: "Retroceso" },
  { dia: 4, par: "SOL/USDT", dir: "short", riesgo: 40, objetivo: 80, res: "loss", estrategia: "Ruptura" },
  { dia: 5, par: "BTC/USDT", dir: "long", riesgo: 50, objetivo: 120, res: "win", real: 84, estrategia: "Ruptura" },
  { dia: 8, par: "BTC/USDT", dir: "short", riesgo: 50, objetivo: 100, res: "loss", estrategia: "Retroceso" },
  { dia: 10, par: "ETH/USDT", dir: "long", riesgo: 50, objetivo: 100, res: "win", estrategia: "Ruptura" },
  { dia: 11, par: "SOL/USDT", dir: "long", riesgo: 40, objetivo: 80, res: "loss", real: -52, estrategia: "Retroceso" },
  { dia: 12, par: "BTC/USDT", dir: "long", riesgo: 50, objetivo: 125, res: "win", estrategia: "Ruptura" },
  { dia: 15, par: "ETH/USDT", dir: "short", riesgo: 50, objetivo: 100, res: "breakeven", estrategia: "Retroceso" },
  { dia: 17, par: "BTC/USDT", dir: "long", riesgo: 60, objetivo: 150, res: "win", real: 108, estrategia: "Ruptura" },
  { dia: 18, par: "SOL/USDT", dir: "long", riesgo: 40, objetivo: 100, res: "loss", estrategia: "Ruptura" },
  { dia: 20, par: "ETH/USDT", dir: "long", riesgo: 50, objetivo: 100, res: "loss", estrategia: "Retroceso" },
  { dia: 22, par: "BTC/USDT", dir: "long", riesgo: 50, objetivo: 120, res: "win", estrategia: "Ruptura" },
  { dia: 24, par: "ETH/USDT", dir: "short", riesgo: 50, objetivo: 100, res: "loss", estrategia: "Retroceso" },
  { dia: 25, par: "BTC/USDT", dir: "long", riesgo: 50, objetivo: 110, res: "win", real: 88, estrategia: "Ruptura" },
  { dia: 26, par: "SOL/USDT", dir: "short", riesgo: 40, objetivo: 80, res: "loss", estrategia: "Ruptura" },
];

/** El capital inicial de la cuenta de ejemplo, en dólares. */
const CAPITAL = 5000;
/** Los días del mes de ejemplo: cuatro semanas justas. */
const DIAS_MES = 28;

/** Las mismas operaciones, con la forma que entienden las funciones del diario. */
const EJEMPLO: Trade[] = OPS.map((o, i) => {
  // Como en el diario: sin P&L real, el resultado es el del plan (el objetivo o −el riesgo).
  const plan = o.res === "win" ? o.objetivo : o.res === "loss" ? -o.riesgo : 0;
  // La fecha solo sirve para ordenarlas: no es un día de verdad.
  const fecha = `2000-01-${String(o.dia).padStart(2, "0")}T12:00:00.000Z`;
  return {
    id: `ejemplo-${i}`, date: fecha, created_at: fecha, pair: o.par, direction: o.dir,
    risk_amount: o.riesgo, expected_gain: o.objetivo, pnl: o.real ?? plan, real_pnl: o.real ?? null,
    result: o.res, strategy: o.estrategia, notes: null,
  };
});

// Las cuentas, con las funciones del diario.
const CUENTA = computeStats(EJEMPLO);
const CURVA = equitySeries(EJEMPLO, CAPITAL);
const CAIDA = maxDrawdown(CURVA);
const CONTEXTO = accountContext(EJEMPLO, CAPITAL);
const CAPITAL_HOY = CAPITAL + CUENTA.totalPnl;

/* La curva de capital, en tantos por ciento del recuadro (con aire arriba y
   abajo para que el trazo no se corte): el dibujo se estira al ancho y al
   alto que le dé el CSS. */
const CURVA_MIN = Math.min(...CURVA.map((p) => p.equity));
const CURVA_MAX = Math.max(...CURVA.map((p) => p.equity));
const cx = (i: number) => +((i * 100) / (CURVA.length - 1)).toFixed(2);
const cy = (v: number) => +(90 - ((v - CURVA_MIN) / (CURVA_MAX - CURVA_MIN)) * 80).toFixed(2);
const CURVA_LINEA = CURVA.map((p, i) => `${cx(i)},${cy(p.equity)}`).join(" ");

/* El calendario del mes de ejemplo: el resultado de cada día operado. */
const POR_DIA = new Map(EJEMPLO.map((t, i) => [OPS[i].dia, t.pnl]));
const DIAS_VERDES = EJEMPLO.filter((t) => t.pnl > 0).length;

/* La operación que se enseña paso a paso: una ganadora cerrada antes del
   objetivo, para que se vea la diferencia entre el plan y lo que pasó. */
const N_MUESTRA = OPS.findIndex((o) => o.real != null && o.real > 0);
const OP = EJEMPLO[N_MUESTRA];
const OP_RIESGO_PCT = CONTEXTO.get(OP.id)?.riskPct ?? null;
/** El ánimo de ese día, con el nombre que le da el diario. */
const OP_ANIMO = animoInfo(3).label;
/* La nota de ese día. Cuenta lo mismo que las cifras de la muestra: una
   ruptura, cerrada antes del objetivo, un viernes (el día 5 del mes de
   ejemplo). Si cambia la operación que se enseña, se reescribe con ella. */
const OP_NOTA = "Esperé a la ruptura. Cerré antes del objetivo para no dejarla abierta el fin de semana.";

/** Cómo va la racha del súper hito, dibujada: los meses que caben en rojo, repartidos. */
const MESES_ROJOS = new Set([Math.floor(VIVIR_MONTHS / 3), Math.floor((VIVIR_MONTHS * 2) / 3)].slice(0, VIVIR_MAX_RED));

/** Lo que pasa sin diario, frente a lo que se ve con él. */
const COMPARA: { otros: string; aqui: string }[] = [
  { otros: "«Voy más o menos bien»", aqui: "Tu P&L medio, en una cifra" },
  { otros: "Recuerdas los aciertos, olvidas las pérdidas", aqui: "Todas las operaciones, también las malas" },
  { otros: "Un win rate alto que no dice nada", aqui: "Win rate junto a ganancia y pérdida medias" },
  { otros: "Operas igual de nervioso que tranquilo", aqui: "Ves qué le pasa a tu dinero según tu ánimo" },
  { otros: "No sabes si cumples tu propio plan", aqui: "Lo planeado frente a lo que pasó, medido" },
];

/* Las preguntas que declara el JSON-LD (FAQPage): todas se ven en la página,
   con el mismo texto. Si se toca una, cambia en los dos sitios a la vez. */
const FAQ = [
  {
    q: "¿Qué es un diario de trading?",
    a: "El registro de todas tus operaciones (qué compraste o vendiste, cuánto arriesgaste, cómo salió y por qué entraste) para medir cómo operas de verdad en vez de fiarte de la memoria. También se le llama trading journal o registro de operaciones. Sin él no sabes si ganas por método o por suerte.",
  },
  {
    q: "¿El diario de trading es gratis?",
    a: `No. Forma parte de Premium, que cuesta ${PRECIO} al mes sin permanencia e incluye también el Portfolio Adelin y todos los cursos. Lo que sí es gratis es la guía para hacer tu propio diario, con o sin esta herramienta.`,
  },
  {
    q: "¿Por qué no usar una plantilla de Excel?",
    a: "Un Excel bien llevado funciona, y es mucho mejor que no apuntar nada. La diferencia está en el trabajo. Aquí las estadísticas, la curva de capital, el riesgo en múltiplos de R y el cruce con tu ánimo se calculan solos con cada operación, sin fórmulas que mantener.",
  },
  {
    q: "¿Tengo que apuntar las operaciones a mano?",
    a: "Sí. El diario no se conecta a ningún exchange ni importa operaciones automáticamente. Es más trabajo, y también la razón de que funcione: al escribir por qué entraste te obligas a tener un motivo.",
  },
  {
    q: "¿Cuántas operaciones hacen falta para que los números signifiquen algo?",
    a: "Como referencia, por debajo de treinta casi nada es concluyente: un win rate del 70 % en diez operaciones es ruido. A partir de ahí las medias y las rachas empiezan a describir tu forma de operar.",
  },
  {
    q: "¿Qué es el súper hito?",
    a: `El reconocimiento más difícil del diario: «Conseguiste vivir del trading». Se consigue con ${VIVIR_MONTHS} meses cerrados seguidos, cada uno con ${VIVIR_MIN_OPS} o más operaciones, el año en beneficio y como mucho ${VIVIR_MAX_RED} meses en rojo. Un mes que no cumple reinicia la cuenta. Una vez conseguido, es tuyo para siempre.`,
  },
  {
    q: "¿Tiene más niveles o recompensas?",
    a: `Además del súper hito, ${HITOS.length} hitos con niveles y un aviso cada vez que subes uno. Premian cómo operas más que cuánto: arriesgar poco de forma constante, esperar después de una pérdida antes de volver a entrar, anotar el porqué o cerrar meses en verde.`,
  },
  {
    q: "¿Puedo usarlo si opero en varios mercados?",
    a: "Sí. El par lo escribes tú, así que vale para cripto, índices o lo que operes, y el diario te desglosa el P&L por par para que veas dónde ganas y dónde pierdes.",
  },
  {
    q: "¿Qué más incluye la suscripción?",
    a: `El Portfolio Adelin, mi cartera real con precios en vivo, y todos los cursos, con examen y certificado. Todo va en la misma cuota de ${PRECIO} al mes, sin permanencia: cancelas cuando quieras desde tu cuenta.`,
  },
];

/**
 * La pregunta de Premium que también se hace aquí. Sale de la fuente única
 * (preguntas-frecuentes.ts) para que diga lo mismo que en /premium; si allí
 * se retira, aquí deja de salir.
 */
const DE_PREMIUM = ["¿Mi diario lo ve alguien más?"];

/** Un importe en dólares, sin decimales: «5.353 $». */
function dolares(n: number): string {
  return `${formatoES(Math.abs(n), { maximumFractionDigits: 0 })} $`;
}

/** Lo mismo con su signo de verdad: «+84 $», «−50 $». */
function conSigno(n: number): string {
  return `${n > 0 ? "+" : n < 0 ? "−" : ""}${dolares(n)}`;
}

/** Un porcentaje que no se parte entre la cifra y su signo al saltar de línea. */
function sinCorte(texto: string): string {
  return texto.replace(" %", "\u00A0%");
}

/** Verde si suma, coral si resta; a cero, sin color. */
function tono(n: number): string {
  return n > 0 ? "ht-sube" : n < 0 ? "ht-baja" : "";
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
      <div className="pb-compra">
        <Tecla href={ABRIR} color="amarillo" tamano={tamano}>Abrir mi diario</Tecla>
        {/* «Va incluido», no «entra en»: en singular se leía como una orden. */}
        {nota && <p className="pb-precio"><small>Ya lo tienes: va incluido en tu suscripción.</small></p>}
      </div>
    );
  }
  return (
    <div className="pb-compra">
      <BotonPremium tamano={tamano} />
      <p className="pb-precio">
        <strong>{PRECIO}</strong> <span>al mes</span>
        <small>Sin permanencia. Cancelas cuando quieras.</small>
      </p>
    </div>
  );
}

export default async function FichaDiarioPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const { data: profile } = user
    ? await supabase.from("profiles").select("role").eq("id", user.id).single()
    : { data: null };
  const role = profile?.role ?? "free";
  const isPremium = role === "premium" || role === "admin";

  // Las que declara el JSON-LD y, detrás, la de Premium que también se hace aquí.
  const preguntas: { q: string; a: ReactNode }[] = [
    ...FAQ,
    ...DE_PREMIUM.flatMap((q) => PREGUNTAS_FRECUENTES.filter((f) => f.q === q)),
  ];

  return (
    <div className="blog-page pb">
      <JsonLd
        data={[
          webAppSchema({
            path: "/herramientas/diario",
            name: "Diario de Trading",
            description: DESCRIPCION,
            precioMensualEur: PREMIUM_PRICE_EUR,
          }),
          {
            "@type": "FAQPage",
            mainEntity: FAQ.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          },
        ]}
      />

      <SiteNav user={!!user} isPremium={isPremium} isAdmin={role === "admin"} />

      <main className="pb-main ht ht--azul dt">
        {/* ── 1 · El hero: qué es, el botón y, al lado, la cuenta de un vistazo ── */}
        <section className="pb-franja pb-franja--tinta pb-franja--hero" aria-labelledby="dt-titulo">
          <div className="pb-in">
            <div className="ht-hero">
              <div className="ht-hero-texto">
                <p className="pb-sello">
                  <Crown size={14} strokeWidth={2.4} fill="currentColor" aria-hidden="true" /> Premium
                </p>
                {/* Tres líneas fijas: cada una entra entera en su columna (ficha.css). */}
                <h1 id="dt-titulo" className="pb-h1 ht-titulo">
                  <span className="ht-linea">Diario de Trading:</span>{" "}
                  <span className="ht-linea pb-color">tú apuntas,</span>{" "}
                  <span className="ht-linea pb-color">él hace las cuentas</span>
                </h1>
                <p className="pb-lead">
                  Apunta cada operación con su plan, su resultado y cómo estabas ese día. El diario calcula
                  tu <Link href="/glosario/win-rate" className="pb-enlace">win rate</Link>, tu{" "}
                  <Link href="/glosario/curva-de-capital" className="pb-enlace">curva de capital</Link>,
                  tu <Link href="/glosario/drawdown" className="pb-enlace">drawdown</Link> y dónde ganas y dónde
                  pierdes.
                </p>

                <Compra premium={isPremium} tamano="grande" nota />

                {/* Solo para quien no ha entrado: la puerta de quien ya paga y,
                    para quien no se decide, la cuenta gratis. */}
                {!user && (
                  <ul className="pb-otras">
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

              {/* La cuenta de un vistazo, a la derecha: lo primero que se ve al
                  abrir el diario. Con las cifras del mes de ejemplo, calculadas
                  con las funciones de la herramienta, y rotulada «Ejemplo». */}
              <aside className="dt-cuenta" aria-label="Ejemplo de las cifras que calcula el diario">
                <p className="dt-cuenta-cab">
                  <span>Tu cuenta, de un vistazo</span>
                  <span className="ht-ejemplo">Ejemplo</span>
                </p>

                <dl className="dt-grandes">
                  <div>
                    <dt>Acierto</dt>
                    <dd>
                      <b>{Math.round(CUENTA.winRate)}&nbsp;%</b>
                      {/* El espacio de antes del salto no sobra: en el móvil el
                          salto se quita (diario.css) y sin él las dos palabras
                          se pegaban («ganadasde»). */}
                      <span>{CUENTA.wins} ganadas{" "}<br />de {CUENTA.count} operaciones</span>
                    </dd>
                  </div>
                  <div>
                    <dt>Profit factor</dt>
                    <dd>
                      <b>{factorStr(CUENTA.profitFactor)}</b>
                      <span>lo ganado, dividido{" "}<br />entre lo perdido</span>
                    </dd>
                  </div>
                </dl>

                {/* La curva de capital, operación a operación; la línea de
                    puntos es el capital inicial. */}
                <div className="dt-curva">
                  <p className="dt-curva-cab">
                    <span>Evolución del capital</span>
                    <b>{pctStr((CUENTA.totalPnl / CAPITAL) * 100)}</b>
                  </p>
                  {/* El trazo, en un SVG que se estira; el punto de hoy, aparte,
                      para que siga redondo al ancho que sea. */}
                  <div className="dt-curva-lienzo" aria-hidden="true">
                    <svg viewBox="0 0 100 100" preserveAspectRatio="none">
                      <line className="dt-curva-base" x1="0" x2="100" y1={cy(CAPITAL)} y2={cy(CAPITAL)} />
                      <polyline className="dt-curva-linea" points={CURVA_LINEA} />
                    </svg>
                    <i className="dt-curva-hoy" style={{ top: `${cy(CAPITAL_HOY)}%` }} />
                  </div>
                  <p className="dt-curva-pie">
                    <span>Inicio: {dolares(CAPITAL)}</span>
                    <span>Tras {CUENTA.count} operaciones: {dolares(CAPITAL_HOY)}</span>
                  </p>
                </div>

                <ul className="pb-cifras dt-recuento">
                  <li><b>{CUENTA.expectancyR != null ? rStr(CUENTA.expectancyR) : "—"}</b><span>esperanza</span></li>
                  <li><b>{CAIDA.pct != null ? pctStr(CAIDA.pct) : "—"}</b><span>drawdown máx.</span></li>
                  <li><b>{CUENTA.payoff != null ? `${formatoES(CUENTA.payoff, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}×` : "—"}</b><span>ganancia / pérdida</span></li>
                </ul>

              </aside>
            </div>
          </div>
        </section>

        {/* ── 2 · Lo que apuntas y lo que te devuelve ── */}
        <section className="pb-franja pb-franja--lila ht-formas" aria-labelledby="dt-dentro">
          <div className="pb-in">
            <header className="ht-cab">
              <h2 id="dt-dentro" className="pb-h2">
                Lo que apuntas,{" "}
                <span className="pb-color ht-bloque">y lo que el diario te devuelve</span>
              </h2>
              <p className="pb-lead">
                Cada operación se apunta paso a paso. Al guardarla, tus estadísticas, tu calendario y tu curva se
                recalculan solos, sin fórmulas que mantener.
              </p>
            </header>

            <div className="ht-par">
              {/* ── Lo que se apunta ── */}
              <article className="ht-pieza">
                <header className="ht-pieza-cab">
                  <span className="ht-rotulo">Tú apuntas</span>
                  <h3 className="pb-h3">Cada operación, con su plan y su porqué</h3>
                  <p>
                    Lo que arriesgas, lo que buscas, cómo acabó y por qué entraste. Y, si quieres, el gráfico y cómo
                    estabas ese día.
                  </p>
                </header>

                <figure className="ht-muestra">
                  <div
                    className="ht-muestra-marco"
                    role="img"
                    aria-label="Ejemplo de una operación apuntada, paso a paso: el activo, la dirección, el plan, cómo acabó, el porqué, el gráfico y el ánimo del día."
                  >
                    <p className="ht-muestra-cab">
                      <span>Una operación</span>
                      <span className="ht-ejemplo">Ejemplo</span>
                    </p>
                    {/* Los pasos del formulario de verdad, con sus nombres. */}
                    <dl className="dt-op">
                      <div>
                        <dt>El activo</dt>
                        <dd><b>{OP.pair}</b></dd>
                      </div>
                      <div>
                        <dt>Dirección</dt>
                        <dd><span className="dt-chip dt-chip--azul">{OP.direction === "long" ? "Long" : "Short"}</span></dd>
                      </div>
                      <div>
                        <dt>El plan</dt>
                        <dd>
                          <b>{dolares(OP.risk_amount)} → {dolares(OP.expected_gain)}</b>
                          <span>
                            ratio {ratioStr(OP.expected_gain / OP.risk_amount)}
                            {OP_RIESGO_PCT != null && <> · arriesgas el {sinCorte(pctStr(OP_RIESGO_PCT, false, 1))} de la cuenta</>}
                          </span>
                        </dd>
                      </div>
                      <div>
                        <dt>Cómo acabó</dt>
                        <dd>
                          <b className={tono(OP.pnl)}>{conSigno(OP.pnl)}</b>
                          <span>ganada, con el {Math.round((OP.pnl / OP.expected_gain) * 100)}&nbsp;% del objetivo</span>
                        </dd>
                      </div>
                      <div>
                        <dt>El porqué</dt>
                        <dd><b>{OP.strategy}</b></dd>
                      </div>
                      <div>
                        <dt>El gráfico</dt>
                        <dd className="dt-op-capturas">
                          <span className="dt-chip"><ImageIcon size={14} strokeWidth={2.4} aria-hidden="true" />Antes</span>
                          <span className="dt-chip"><ImageIcon size={14} strokeWidth={2.4} aria-hidden="true" />Después</span>
                        </dd>
                      </div>
                      <div>
                        <dt>Tu cabeza</dt>
                        <dd>
                          <b>{OP_ANIMO}</b>
                          <q className="dt-op-nota">{OP_NOTA}</q>
                        </dd>
                      </div>
                    </dl>
                  </div>
                  <figcaption>
                    Una operación de ejemplo, con los siete pasos del formulario.
                  </figcaption>
                </figure>

                {/* No repite los pasos, que ya se ven en la muestra: dice cómo
                    se apunta (todo comprobado en TjTradeForm.tsx y
                    TjTradeLog.tsx). */}
                <ul className="ht-filas">
                  <li>
                    <b>Siete pasos, cuatro obligatorios:</b> el par, si vas{" "}
                    <Link href="/glosario/long-short" className="pb-enlace">long o short</Link>, el plan y cómo acabó.
                  </li>
                  <li><b>El riesgo, a la vista:</b> al poner el plan ves
                    tu <Link href="/glosario/ratio-riesgo-beneficio" className="pb-enlace">ratio riesgo/beneficio</Link> y qué parte de la cuenta arriesgas.</li>
                  <li>
                    <b>Plan y resultado, por separado:</b> si cerraste distinto del plan, apuntas
                    el <Link href="/glosario/pnl" className="pb-enlace">P&amp;L</Link> real.
                  </li>
                  <li><b>El gráfico, guardado:</b> una captura de antes de entrar y otra al salir.</li>
                  <li><b>Se puede corregir:</b> editas o borras una operación cuando quieras.</li>
                </ul>
              </article>

              {/* ── Lo que devuelve ── */}
              <article className="ht-pieza">
                <header className="ht-pieza-cab">
                  <span className="ht-rotulo dt-rotulo--tinta">El diario calcula</span>
                  <h3 className="pb-h3">Tus cifras, al día con cada operación</h3>
                  <p>
                    El resumen de tu cuenta, el calendario, la curva de capital y un análisis que te dice dónde
                    ganas y dónde pierdes.
                  </p>
                </header>

                <figure className="ht-muestra">
                  <div
                    className="ht-muestra-marco"
                    role="img"
                    aria-label="Ejemplo del calendario del diario: el resultado del mes, el acierto, los días en verde y cada día teñido según su resultado."
                  >
                    <p className="ht-muestra-cab">
                      <span>El calendario</span>
                      <span className="ht-ejemplo">Ejemplo</span>
                    </p>
                    <dl className="dt-mes">
                      <div>
                        <dt>Resultado del mes</dt>
                        <dd className={tono(CUENTA.totalPnl)}>{conSigno(CUENTA.totalPnl)}</dd>
                      </div>
                      <div>
                        <dt>Acierto</dt>
                        <dd>{Math.round(CUENTA.winRate)} %</dd>
                      </div>
                      <div>
                        <dt>Días en verde</dt>
                        <dd>{DIAS_VERDES}/{POR_DIA.size}</dd>
                      </div>
                    </dl>
                    <div className="dt-cal">
                      {["L", "M", "X", "J", "V", "S", "D"].map((d) => <span key={d} className="dt-cal-sem">{d}</span>)}
                      {Array.from({ length: DIAS_MES }, (_, i) => {
                        const pnl = POR_DIA.get(i + 1);
                        const clase = pnl == null ? "" : pnl > 0 ? " dt-dia--gana" : pnl < 0 ? " dt-dia--pierde" : " dt-dia--cero";
                        return (
                          <span key={i} className={`dt-dia${clase}`}>
                            <i>{i + 1}</i>
                            {pnl != null && <b>{pnl === 0 ? "0" : conSigno(pnl).replace(" $", "")}</b>}
                          </span>
                        );
                      })}
                    </div>
                    <ul className="dt-leyenda">
                      <li><i className="dt-dia--gana" />Ganancia</li>
                      <li><i className="dt-dia--pierde" />Pérdida</li>
                      <li><i className="dt-dia--cero" /><Link href="/glosario/breakeven" className="pb-enlace">Breakeven</Link></li>
                    </ul>
                  </div>
                  <figcaption>
                    Un mes de ejemplo. Al pulsar un día ves sus operaciones.
                  </figcaption>
                </figure>

                <ul className="ht-filas">
                  <li><b>De un vistazo:</b> tu balance, tu acierto, tu mejor y tu peor operación, y tu racha.</li>
                  <li>
                    <b>Calidad del sistema:</b> <Link href="/glosario/profit-factor" className="pb-enlace">profit factor</Link>,{" "}
                    <Link href="/glosario/esperanza-matematica" className="pb-enlace">esperanza</Link>, caída máxima y
                    ratio ganancia/pérdida.
                  </li>
                  <li><b>Calendario:</b> cada día en verde o en rojo, por mes o por año.</li>
                  <li><b>Curva de capital:</b> tu cuenta, operación a operación, y su drawdown.</li>
                  <li><b>Desglose:</b> tu resultado por par, estrategia, dirección, día y hora.</li>
                </ul>
              </article>
            </div>

            {/* La llamada de mitad de página. */}
            <div className="pb-cta">
              <p className="pb-cta-texto">
                {isPremium ? (
                  <><b>El diario ya es tuyo.</b> Va incluido en tu suscripción Premium.</>
                ) : (
                  <>
                    <b>El diario entero, con una sola suscripción.</b> Premium incluye también el Portfolio Adelin,
                    todos los cursos y participar en el foro.
                  </>
                )}
              </p>
              <Compra premium={isPremium} />
            </div>
          </div>
        </section>

        {/* ── 3 · Qué es un diario de trading, y qué cambia al llevarlo ── La
            respuesta a quien busca «diario de trading» (10-11-2026): qué es,
            en dos frases, con su ficha del diccionario y la guía gratuita. */}
        <section className="pb-franja" aria-labelledby="dt-que-es">
          <div className="pb-in">
            <header className="ht-cab">
              <h2 id="dt-que-es" className="pb-h2">
                Qué es un diario de trading,{" "}
                <span className="pb-color ht-bloque">y qué cambia al llevarlo</span>
              </h2>
            </header>

            {/* Dos columnas desde la definición: a la izquierda, qué es y qué
                cambia; a la derecha, la ficha de para quién es. Así el texto
                no deja media franja vacía a su lado. */}
            <div className="dt-vs">
              <div>
                <p className="pb-lead dt-def">
                  Un <Link href="/glosario/diario-de-trading" className="pb-enlace">diario de trading</Link> (en
                  inglés, <i lang="en">trading journal</i>) es el registro de todas tus operaciones: qué hiciste,
                  cuánto arriesgaste, cómo salió y por qué entraste. Sirve para medir cómo operas de verdad: la
                  memoria recuerda los aciertos y olvida las pérdidas.
                </p>

                {/* Una lista y no una tabla: en el móvil cada pareja va una
                    debajo de otra. Los rótulos de arriba son para la vista;
                    cada frase lleva el suyo para el lector de pantalla. */}
                <div className="ht-compara">
                  <p className="ht-compara-cab" aria-hidden="true">
                    <span>Sin diario</span>
                    <span>Con el Diario de Trading</span>
                  </p>
                  <ul>
                    {COMPARA.map((c) => (
                      <li key={c.aqui}>
                        <span><span className="sr-only">Sin diario: </span>{c.otros}</span>
                        <span><span className="sr-only">Con el Diario de Trading: </span>{c.aqui}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Para quién es, con la misma claridad lo que no hace y, para
                  quien prefiere no pagar, la guía gratuita. */}
              <aside className="dt-encaje" aria-label="Para quién es el diario, qué no es y la guía gratuita">
                <h3 className="pb-h3">Para quién es</h3>
                <ul className="pb-checks">
                  <li>Para quien opera y quiere saber si gana por método o por suerte.</li>
                  <li>Para cualquier mercado: el par lo escribes tú, sea cripto, un índice o una acción.</li>
                </ul>
                <h3 className="pb-h3">Lo que no es</h3>
                <ul className="pb-checks dt-aspas">
                  <li>No opera por ti ni te dice qué comprar: no hay señales.</li>
                  <li>
                    No se conecta a ningún <Link href="/glosario/exchange" className="pb-enlace">exchange</Link> ni
                    importa tu histórico: las operaciones las apuntas tú.
                  </li>
                </ul>
                <h3 className="pb-h3">Si prefieres un Excel</h3>
                <p>
                  También sirve. La guía gratuita{" "}
                  <Link href="/guias/como-hacer-un-diario-de-trading" className="pb-enlace">cómo hacer un diario de trading</Link>{" "}
                  te explica qué apuntar y qué cifras mirar.
                </p>
              </aside>
            </div>
          </div>
        </section>

        {/* ── 4 · Lo que mide además del P&L, en el color de la pieza ── */}
        <section className="pb-franja pb-franja--color ht-formas" aria-labelledby="dt-mide">
          <div className="pb-in">
            <header className="ht-cab">
              <h2 id="dt-mide" className="pb-h2">
                No mide solo cuánto ganas. <span className="pb-color ht-bloque">Mide cómo operas.</span>
              </h2>
            </header>

            <div className="dt-mas">
              <ul className="ht-filas">
                <li>
                  <b>Riesgo y ejecución</b> Qué parte de tu cuenta arriesgas en cada operación, cuántas pasan
                  del {RISK_LIMIT_PCT}&nbsp;%, qué parte del objetivo te llevas cuando ganas y cuánto pierdes frente a
                  tu <Link href="/glosario/stop-loss" className="pb-enlace">stop</Link>. Y tu resultado, también
                  en <Link href="/glosario/r-multiplo" className="pb-enlace">múltiplos de R</Link>.
                </li>
                <li>
                  <b>Tu ánimo</b> Al apuntar una operación marcas cómo estabas ese día, y el diario lo cruza con tus
                  resultados: tu acierto y lo que haces de media, según cómo te sentías.
                </li>
                <li>
                  <b>Cada periodo, frente al anterior</b> Tu semana, tu mes, tu trimestre y tu año, comparados con el
                  periodo de antes: sabes si vas a mejor o a peor.
                </li>
                <li>
                  <b>{HITOS.length} hitos con niveles</b> Premian cómo operas antes que cuánto ganas: arriesgar poco
                  de forma constante,{" "}
                  <Link href="/glosario/revenge-trading" className="pb-enlace">esperar después de una pérdida</Link> o
                  no sobreoperar. Cada nivel que subes se queda guardado como logro.
                </li>
              </ul>

              {/* El súper hito, con sus reglas: salen de las mismas constantes
                  que usa el diario para darlo (tjStats.ts). Los cuadros dibujan
                  la regla (los meses de la racha y cuántos caben en rojo), no
                  la racha de nadie. */}
              <aside className="dt-super" aria-labelledby="dt-super-titulo">
                <p className="dt-super-sello">Súper hito</p>
                <h3 id="dt-super-titulo" className="dt-super-titulo">«Conseguiste vivir del trading»</h3>
                <p className="dt-super-meses" aria-hidden="true">
                  {Array.from({ length: VIVIR_MONTHS }, (_, i) => (
                    <i key={i} className={MESES_ROJOS.has(i) ? "dt-rojo" : undefined} />
                  ))}
                </p>
                <ul className="pb-cifras dt-super-reglas">
                  <li><b>{VIVIR_MONTHS}</b><span>meses cerrados seguidos</span></li>
                  <li><b>{VIVIR_MIN_OPS}+</b><span>operaciones cada mes</span></li>
                  <li><b>{VIVIR_MAX_RED}</b><span>meses en rojo, como mucho</span></li>
                </ul>
                <p className="dt-super-pie">
                  El año entero tiene que acabar en beneficio. Un mes que no cumple reinicia la cuenta; una vez
                  conseguido, es tuyo para siempre.
                </p>
              </aside>
            </div>
          </div>
        </section>

        {/* ── 5 · Preguntas frecuentes ── */}
        <section className="pb-franja" aria-labelledby="dt-faq">
          <div className="pb-in">
            <div className="pb-preguntas">
              <div className="pb-preguntas-lado">
                <h2 id="dt-faq" className="pb-h2">Preguntas <span className="pb-color">frecuentes</span></h2>
                <p className="pb-suave">Lo que conviene saber antes de empezar.</p>
                <p><Link href="/premium" className="pb-enlace">Todo lo que incluye Premium</Link></p>
                <p>
                  <a href={INSTAGRAM_DM_URL} target="_blank" rel="noopener noreferrer" className="pb-enlace">
                    ¿No está tu duda? Escríbeme por Instagram
                  </a>
                </p>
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
            que en los cursos y en el portfolio, con el diario destacado. Ya
            es una <section> con su titular: la franja es solo el fondo. ── */}
        <div className="pb-franja pb-franja--lila">
          <div className="pb-in">
            <TarjetaPremium
              aqui="diario"
              esPremium={isPremium}
              conSesion={!!user}
              accionPremium={<Tecla href={ABRIR} color="amarillo" tamano="grande" ancho>Abrir mi diario</Tecla>}
            />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
