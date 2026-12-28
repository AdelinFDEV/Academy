import GuiaSeccion from "@/components/guias/GuiaSeccion";
import GuiaIndice from "@/components/GuiaIndice";
import Link from "next/link";
import { datosDeGuia } from "@/lib/guiaDatos";
import Footer from "@/components/Footer";
import SiteNav from "@/components/SiteNav";
import GuideHeroStats from "@/components/GuideHeroStats";
import GuideFlipCards, { type TarjetaGiro } from "@/components/GuideFlipCards";
import GuideInteractions from "@/components/GuideInteractions";
import { metadatosGuia } from "@/lib/redes";
import GuideBreadcrumbJsonLd from "@/components/GuideBreadcrumbJsonLd";
import GuiaFinal from "@/components/GuiaFinal";
import GuideQuizCuenta from "@/components/GuideQuizCuenta";
import DisclaimerRiesgo from "@/components/DisclaimerRiesgo";
import GuiaNota from "@/components/guias/GuiaNota";
import GuideDiarioCalc from "./GuideDiarioCalc";
import GuideDiarioQuiz from "./GuideDiarioQuiz";
import GuiaDiarioCta from "./GuiaDiarioCta";
import { PREMIUM_PRICE_EUR, precioEur } from "@/lib/stripe";
import "./como-hacer-un-diario-de-trading.css";

/**
 * Guía «Cómo hacer un diario de trading» (10-11-2026).
 *
 * Nace de la mejora SEO de la ficha del Diario: quien busca «diario de
 * trading» casi siempre quiere aprender a llevarlo, no comprar nada, y una
 * página de venta no compite con esa intención. Esta guía la responde entera
 * —sirve con cuaderno o con Excel—. No la conviertas en un anuncio: si deja
 * de responder a la pregunta, deja de posicionar.
 *
 * Desde el 11-11-2026 (pedido por el admin) lleva LLAMADAS al Diario de Trading
 * para que quien llegue sepa que existe y se registre (GuiaDiarioCta.tsx).
 * La regla para que convivan con el SEO: van DESPUÉS de responder, como
 * bloques aparte, y el texto de la guía no cambia por ellas. Una línea bajo el
 * hero, una franja tras los 5 pasos, el escaparate en «Dónde llevarlo» y el
 * cierre tras el quiz. Ninguna antes de los 5 pasos.
 *
 * Revisada el 28-12-2026: fuera el glosario de tarjetas; dentro, cómo montar la
 * hoja en Excel o Notion (la gente busca «diario de trading excel gratis») y
 * las preguntas frecuentes. No hay plantilla que descargar: no la prometas.
 * Casi nada caduca. Lo fiscal, contra informes/revision-curso-fiscalidad-cripto-espana.md.
 * El detalle, en informes/guia-como-hacer-un-diario-de-trading-hoja-de-datos.md.
 */

const SLUG = "como-hacer-un-diario-de-trading";

export const metadata = metadatosGuia("como-hacer-un-diario-de-trading", {
  alternates: { canonical: "/guias/como-hacer-un-diario-de-trading" },
  title: "Cómo hacer un diario de trading, paso a paso",
  description:
    "Cómo hacer un diario de trading: qué apuntar en cada operación, qué cifras mirar, cómo montarlo en Excel o Notion con sus fórmulas y cómo revisarlo.",
  openGraph: {
    title: "Cómo hacer un diario de trading: qué apuntar y qué cifras mirar",
    description:
      "Los campos de cada operación, el win rate, los múltiplos de R y la esperanza, la rutina de revisión y los errores típicos. Con calculadora y quiz.",
    type: "article",
  },
});

const SECTIONS = [
  { id: "pasos", label: "En 5 pasos" },
  { id: "que-es", label: "Qué es" },
  { id: "que-apuntar", label: "Qué apuntar" },
  { id: "cifras", label: "Las cifras" },
  { id: "emociones", label: "Emociones" },
  { id: "revisar", label: "Revisarlo" },
  { id: "errores", label: "Errores" },
  { id: "donde", label: "Dónde llevarlo" },
  { id: "excel", label: "En Excel o Notion" },
  { id: "hacienda", label: "Hacienda" },
  { id: "preguntas", label: "Preguntas" },
  { id: "quiz", label: "Quiz" },
];

const HERO_STATS = [
  { prefix: "", value: 30, suffix: "", dec: 0, label: "Operaciones para que\nlas cifras signifiquen algo" },
  { prefix: "", value: 1, suffix: " min", dec: 0, label: "Lo que cuesta apuntar\ncada operación" },
  { prefix: "", value: 2, suffix: " %", dec: 0, label: "Riesgo máximo habitual\npor operación" },
  { prefix: "", value: 4, suffix: "", dec: 0, label: "Cifras que deciden\nsi tu método funciona" },
];

/** La respuesta corta, arriba: quien busca «cómo hacer…» quiere los pasos. */
const PASOS_RESUMEN = [
  { t: "Elige dónde", d: "Un cuaderno, una hoja de cálculo o una herramienta. Vale el que vayas a abrir cada día." },
  { t: "Fija la plantilla", d: "Los mismos campos en cada operación: activo, entrada, stop, riesgo, motivo, ánimo y resultado." },
  { t: "Apunta en el momento", d: "El plan y el motivo al entrar; el resultado y si seguiste el plan, al salir." },
  { t: "Calcula cuatro cifras", d: "Win rate, ganancia y pérdida medias, resultado en R y esperanza por operación." },
  { t: "Revísalo con calendario", d: "Cada semana, las que se saltaron el plan; cada mes, las cifras; cada 30 operaciones, los desgloses." },
];

/** Los campos de cada operación: los de antes de entrar y los de después. */
const CAMPOS_ANTES: [string, React.ReactNode][] = [
  ["Fecha y hora", "Para ver luego a qué horas y qué días operas mejor."],
  ["Activo y dirección", <>Por ejemplo, <Link href="/glosario/bitcoin">BTC</Link>/USDT <Link href="/glosario/long-short">long</Link>. Sin esto no puedes desglosar por par.</>],
  ["Temporalidad", "El gráfico en el que decides: 15 minutos, 4 horas, diario. Mezclarlas falsea las cifras."],
  ["Precio de entrada", "El precio real al que entraste, no el que querías."],
  ["Stop-loss", <>Dónde sales si te equivocas: tu <Link href="/glosario/stop-loss">stop-loss</Link>. Define tu riesgo.</>],
  ["Objetivo", <>Dónde piensas recoger beneficios, tu <Link href="/glosario/take-profit">take-profit</Link>, si lo tienes.</>],
  ["Tamaño y riesgo", "Cuánto dinero pones y cuánto pierdes si salta el stop."],
  ["Estrategia", "La configuración que operas: ruptura, rango, tendencia…"],
  ["Por qué entras", "Una frase. Si no sabes escribirla, no tienes motivo."],
  ["Cómo te sientes", "Tranquilo, eufórico, cansado, con ganas de recuperar."],
  ["Captura del gráfico", "Una imagen de cómo estaba el precio al entrar. Al revisar, vale más que cualquier nota."],
];

const CAMPOS_DESPUES: [string, string][] = [
  ["Precio de salida", "Y si saliste por el stop, por el objetivo o a mano."],
  ["Resultado", "En euros, en % del capital y en múltiplos de R."],
  ["¿Seguiste el plan?", "Sí o no, sin matices. Es la columna más reveladora."],
  ["Una nota", "Qué harías distinto. Dos líneas bastan."],
];

const PASOS_REVISION = [
  { t: "Cada operación", d: "Apuntar los campos de antes al entrar y los de después al salir. Un minuto, en el momento: de memoria se maquilla." },
  { t: "Cada semana", d: "Leer las operaciones de la semana y marcar las que se saltaron el plan. Contar cuántas fueron y cuánto costaron." },
  { t: "Cada mes", d: "Calcular el win rate, la ganancia y la pérdida medias, el resultado en R y la caída máxima. Compararlas con el mes anterior." },
  { t: "Cada 30 operaciones", d: "Desglosar por estrategia, activo, hora y ánimo. Dejar de operar lo que pierde y apuntar más de lo que gana." },
];

const ERRORES: TarjetaGiro[] = [
  {
    titulo: "Apuntar solo los números",
    frente: "El resultado no explica nada",
    idea: "Sabes **qué pasó**, pero no **por qué**.",
    puntos: ["No distingues una **buena decisión** de un golpe de suerte.", "Apunta el **motivo** y si **seguiste el plan**."],
  },
  {
    titulo: "Dejarlo en la mala racha",
    frente: "Justo cuando más enseña",
    idea: "Dejar de apuntar al perder **infla tus estadísticas**.",
    puntos: ["Las pérdidas son lo que **más información** da.", "Dicen si son normales o si **rompiste tus reglas**."],
  },
  {
    titulo: "Apuntar tarde y de memoria",
    frente: "La memoria maquilla",
    idea: "El motivo se **reescribe solo** con lo que pasó después.",
    puntos: ["Siempre parece **más razonable** de lo que fue.", "Apunta el porqué **al entrar**: es un minuto."],
  },
  {
    titulo: "Sacar conclusiones con diez operaciones",
    frente: "Diez no son una muestra",
    idea: "Con diez operaciones, **todo puede ser suerte**.",
    puntos: ["Cambiar de estrategia cada diez es **no saber nunca** cuál funciona.", "Desde **treinta**, las medias empiezan a decir algo."],
  },
  {
    titulo: "No medir el riesgo",
    frente: "Sin stop, no hay R",
    idea: "Sin el stop apuntado **no sabes cuánto arriesgabas**.",
    puntos: ["Y no puedes medir en **múltiplos de R**.", "**100 € ganados** no valen igual arriesgando 50 que 400."],
  },
  {
    titulo: "Mirar solo el win rate",
    frente: "Acertar mucho no es ganar",
    idea: "Un **75 % de acierto** puede perder dinero.",
    puntos: ["Pasa si **cada pérdida borra cuatro ganancias**.", "Léelo siempre con la **ganancia y pérdida medias**."],
  },
];

/** Las columnas de la hoja, en el orden de las fórmulas de abajo (fila 2). */
const COLUMNAS: [string, string, string][] = [
  ["A, B", "Fecha y activo", "28/12/2026, BTC"],
  ["C", "Dirección", "1 si es long, -1 si es short"],
  ["D, E, F", "Entrada, stop y salida", "60000, 58800, 63000"],
  ["G", "Tamaño en euros", "1000"],
  ["H", "Comisiones en euros", "1"],
  ["I", "Riesgo en euros", "=ABS(D2-E2)/D2*G2"],
  ["J", "Resultado en euros", "=(F2-D2)/D2*G2*C2-H2"],
  ["K", "Resultado en R", "=J2/I2"],
  ["L", "¿Seguiste el plan?", "sí o no"],
  ["M, N", "Motivo y ánimo", "Texto corto"],
];

const RESUMEN: [string, string][] = [
  ["Win rate", '=CONTAR.SI(J2:J500;">0")/CONTAR(J2:J500)'],
  ["Ganancia media", '=PROMEDIO.SI(J2:J500;">0")'],
  ["Pérdida media", '=PROMEDIO.SI(J2:J500;"<0")'],
  ["Esperanza, en R", "=PROMEDIO(K2:K500)"],
  ["Resultado de las que se saltan el plan", '=SUMAR.SI(L2:L500;"no";J2:J500)'],
];

export default async function DiarioTradingGuidePage() {
  const d = await datosDeGuia(SLUG);
  const precio = precioEur(PREMIUM_PRICE_EUR);

  return (
    <div className="gbc-wrap">
      <GuideBreadcrumbJsonLd slug={SLUG} />

      <SiteNav {...d.nav} />

      {/* Hero */}
      <header className="gbc-hero">
        <h1 className="gbc-hero-title">
          Cómo hacer un diario de trading:<br />
          <span className="gbc-hero-gold">qué apuntar, qué cifras mirar y cómo revisarlo.</span>
        </h1>
        <p className="gbc-respuesta">
          <strong>Para hacer un diario de trading, apunta cada operación con los mismos campos: entrada, stop, riesgo,
          motivo, ánimo y resultado.</strong> Escribe el plan antes de entrar y lo que pasó al salir. Después, calcula cuatro
          cifras y revísalas cada semana y cada mes. Sirve igual un cuaderno, un Excel o una herramienta.
        </p>
        <p className="gbc-revisado">Revisada el <strong>28 de diciembre de 2026</strong></p>
        <GuideHeroStats stats={HERO_STATS} />
        <GuiaDiarioCta variante="aviso" estado={d.estado} precio={precio} />
      </header>

      <GuiaIndice slug={SLUG} secciones={SECTIONS} />

      {/* ── LA RESPUESTA CORTA ── */}
      <GuiaSeccion
        id="pasos"
        n={1}
        color="amarillo"
        rotulo="En resumen"
        titulo="Cómo hacer un diario de trading en 5 pasos"
        enUnaLinea="Elige dónde, fija los campos, apunta en el momento, calcula cuatro cifras y revísalas con fecha fija."
      >
          <div className="gbc-body">
            <p>
              Si solo tienes un minuto, quédate con esto. El resto de la guía
              desarrolla cada paso con ejemplos y una calculadora.
            </p>
          </div>
          <ol className="dtg-pasos gbc-pasteles">
            {PASOS_RESUMEN.map((p) => (
              <li key={p.t}>
                <strong>{p.t}</strong>
                <span>{p.d}</span>
              </li>
            ))}
          </ol>
          <GuiaDiarioCta variante="banner" estado={d.estado} precio={precio} />
      </GuiaSeccion>

      {/* ── SECCIÓN 1: QUÉ ES ── */}
      <GuiaSeccion
        id="que-es"
        n={2}
        color="cielo"
        rotulo="Lo básico"
        titulo="Qué es un diario de trading y para qué sirve"
        enUnaLinea="Tu plan dice lo que vas a hacer y el diario lo que hiciste: la distancia entre los dos es lo que tienes que corregir."
      >
          <div className="gbc-body">
            <p>
              Un <Link href="/glosario/diario-de-trading">diario de trading</Link> es el registro de todas tus
              operaciones: qué hiciste, cuánto arriesgaste, cómo salió y por qué entraste. En inglés se le llama{" "}
              <em>trading journal</em>. No es un cuaderno de ideas ni una lista de lo que piensas comprar: es lo
              que ya hiciste, con sus números.
            </p>
            <p>
              <strong>Sirve porque la memoria es un mal contable.</strong> Recuerda con detalle la operación que salió bien y
              difumina las cinco que salieron mal. Por eso casi todo el mundo cree que opera mejor de lo que opera,
              y por eso tanta gente cambia de estrategia sin saber si la anterior funcionaba.
            </p>
            <p>
              Un diario contesta tres preguntas que de memoria no se pueden contestar. ¿Gano dinero por método o por
              suerte? ¿Dónde se me va? ¿Cumplo las reglas que me pongo? Para eso hace falta apuntar cada operación,{" "}
              <strong>también las malas</strong>, durante el tiempo suficiente.
            </p>
          </div>

          <GuiaNota color="amarillo">
            <div className="gbc-nota-titulo">La idea en una frase</div>
            <div className="gbc-nota-cuerpo">
              <p>Tu <Link href="/glosario/plan-de-trading">plan de trading</Link> dice lo que vas a hacer. El
              diario dice lo que hiciste. La distancia entre los dos es lo que tienes que corregir.</p>
            </div>
          </GuiaNota>
      </GuiaSeccion>

      {/* ── SECCIÓN 2: QUÉ APUNTAR ── */}
      <GuiaSeccion
        id="que-apuntar"
        n={3}
        color="lila"
        rotulo="La plantilla"
        titulo="Qué apuntar en cada operación: la plantilla"
        enUnaLinea="Apunta el plan antes de entrar y el resultado al salir; si solo rellenas lo segundo, tienes una lista de resultados, no un diario."
      >
          <div className="gbc-body">
            <p>
              La plantilla tiene dos momentos: lo que apuntas antes de entrar y lo que apuntas al salir. Lo primero
              es tu plan para esa operación; lo segundo, lo que pasó.
            </p>
          </div>

          <div className="dtg-tablas">
            <div className="dtg-tabla">
              <h3>Antes de entrar</h3>
              <dl>
                {CAMPOS_ANTES.map(([c, d]) => (
                  <div key={c}><dt>{c}</dt><dd>{d}</dd></div>
                ))}
              </dl>
            </div>
            <div className="dtg-tabla">
              <h3>Al salir</h3>
              <dl>
                {CAMPOS_DESPUES.map(([c, d]) => (
                  <div key={c}><dt>{c}</dt><dd>{d}</dd></div>
                ))}
              </dl>
            </div>
          </div>

          <div className="gbc-body" style={{ marginTop: 28 }}>
            <p>
              Tres campos merecen una explicación. El stop-loss es lo que convierte una operación en un riesgo
              medible: sin él no sabes cuánto podías perder. El tamaño importa
              porque el mismo acierto con el doble de dinero es el doble de riesgo; el{" "}
              <Link href="/glosario/tamano-de-posicion">tamaño de posición</Link> se decide a partir del stop, no al
              revés. Y <strong>la columna «¿seguiste el plan?» es la que más enseña a medio plazo</strong>: separa las pérdidas que
              forman parte de tu método de las que te has buscado tú.
            </p>
          </div>

          <GuiaNota color="menta">
            <div className="gbc-nota-titulo">Un ejemplo apuntado</div>
            <div className="gbc-nota-cuerpo">
              <p>Una operación inventada, apuntada de principio a fin.</p>
              <p>Antes de entrar: BTC/USDT long en 4 horas. Entrada a 60.000, stop a 58.800 y objetivo a 63.600.
              Posición de 1.000 €, con 20 € de riesgo: el 1 % de una cuenta de 2.000 €. Estrategia: ruptura de
              rango. Motivo: «rompe el máximo de la semana con volumen». Ánimo: tranquilo.</p>
              <p>Al salir: 63.000, por un objetivo ajustado a mano. Resultado: +50 €, es decir, <strong>+2,5 R</strong>. Plan
              cumplido: no. Nota: «moví el objetivo antes de tiempo por miedo; dejé 10 € en la mesa». Ganó dinero y aun así se saltó el plan: eso es lo que enseña la columna.</p>
            </div>
          </GuiaNota>
      </GuiaSeccion>

      {/* ── SECCIÓN 3: LAS CIFRAS ── */}
      <GuiaSeccion
        id="cifras"
        n={4}
        color="menta"
        rotulo="Los números"
        titulo="Las cuatro cifras que dicen si tu método funciona"
        enUnaLinea="Win rate, ganancia y pérdida medias, resultado en R y esperanza matemática: cuatro cifras que se leen juntas, a partir de treinta o cuarenta operaciones."
      >
          <div className="gbc-body">
            <p>
              Con treinta o cuarenta
              operaciones apuntadas, el diario empieza a dar cifras con sentido. Hay muchas posibles, pero cuatro
              deciden casi todo, y <strong>se leen juntas</strong>.
            </p>
            <p>
              <strong>1. El <Link href="/glosario/win-rate">win rate</Link></strong>: qué parte de tus operaciones
              gana. <strong>2. La ganancia media y la pérdida media</strong>: cuánto ganas cuando aciertas y cuánto
              pierdes cuando fallas. <strong>3. El resultado en{" "}
              <Link href="/glosario/r-multiplo">múltiplos de R</Link></strong>, donde R es lo que arriesgabas: ganar
              el doble de lo arriesgado es +2 R. <strong>4. La{" "}
              <Link href="/glosario/esperanza-matematica">esperanza matemática</Link></strong>, que junta las
              anteriores en una sola cifra: lo que deja de media cada operación.
            </p>
            <p>
              El error más común es mirar solo la primera. Un 70 % de acierto suena bien, pero si ganas 20 € cuando
              aciertas y pierdes 80 € cuando fallas, cada diez operaciones pierdes 100 €. Al revés, con un 35 % se
              gana dinero si cada ganadora triplica a cada perdedora. Pruébalo con tus números:
            </p>
          </div>

          <GuideDiarioCalc />

          <div className="gbc-body" style={{ marginTop: 28 }}>
            <p>
              Hay una quinta cifra que conviene vigilar aunque no decida si ganas: el{" "}
              <Link href="/glosario/drawdown">drawdown</Link>, la caída de tu cuenta desde su máximo. Te dice cuánto
              dolor aguanta tu método y si tu riesgo por operación es demasiado grande para tu capital. El{" "}
              <Link href="/glosario/pnl">P&amp;L</Link> total, en cambio, es la cifra que todo el mundo mira primero y
              la que menos explica: dice cuánto, no cómo.
            </p>
          </div>
      </GuiaSeccion>

      {/* ── SECCIÓN 4: EMOCIONES ── */}
      <GuiaSeccion
        id="emociones"
        n={5}
        color="amarillo"
        rotulo="La parte que se olvida"
        titulo="Apuntar las emociones: la columna que nadie rellena"
        enUnaLinea="Muchas de las decisiones que más dinero cuestan no son técnicas, y solo se ven cuando cruzas tu ánimo con tus resultados."
      >
          <div className="gbc-body">
            <p>
              Casi todos los diarios se quedan en los números. Es una pena, porque <strong>muchas de las decisiones que
              más dinero cuestan no son técnicas.</strong> Son entrar justo después de una pérdida para recuperarla,
              subir el tamaño tras una racha buena o cerrar una ganadora por miedo a que se dé la vuelta.
            </p>
            <p>
              Cada uno de esos hábitos tiene nombre. Entrar para recuperar es{" "}
              <Link href="/glosario/revenge-trading">revenge trading</Link>. Cerrar pronto lo que gana y aguantar lo
              que pierde es el <Link href="/glosario/efecto-disposicion">efecto disposición</Link>. Subir el riesgo
              tras varios aciertos es <Link href="/glosario/exceso-de-confianza">exceso de confianza</Link>. Ninguno
              se ve desde dentro, mientras pasa. En el diario se ven en pocas semanas.
            </p>
            <p>
              Basta con una palabra por operación o por día: tranquilo, eufórico, cansado, con ganas de recuperar.
              Al cabo de un mes, cruza esa columna con el resultado. Si tus operaciones «con ganas de recuperar»
              pierden de media, ya tienes una regla: después de una pérdida, se espera.
            </p>
          </div>

          <GuiaNota color="coral">
            <div className="gbc-nota-titulo">Un ejemplo de regla que puede salir del diario</div>
            <div className="gbc-nota-cuerpo">
              <p>«Tras dos pérdidas seguidas, cierro la plataforma hasta el día siguiente». No vale para todo el mundo: la
              tuya tiene que salir de tus propios datos.</p>
            </div>
          </GuiaNota>
      </GuiaSeccion>

      {/* ── SECCIÓN 5: REVISAR ── */}
      <GuiaSeccion
        id="revisar"
        n={6}
        color="cielo"
        rotulo="La rutina"
        titulo="Cómo revisar tu diario: la rutina"
        enUnaLinea="Revisa con calendario fijo y sal de cada revisión con una sola decisión concreta, no con diez."
      >
          <div className="gbc-body">
            <p>
              <strong>Un diario que no se lee es un archivo.</strong> Rellenarlo es la mitad; la otra
              mitad es revisarlo, y funciona mejor con un calendario fijo que cuando apetece.
            </p>
          </div>

          <ol className="dtg-pasos gbc-pasteles">
            {PASOS_REVISION.map((p) => (
              <li key={p.t}>
                <strong>{p.t}</strong>
                <span>{p.d}</span>
              </li>
            ))}
          </ol>

          <div className="gbc-body" style={{ marginTop: 28 }}>
            <p>
              El objetivo de cada revisión es salir con una sola decisión concreta, no con diez. «Dejo de operar
              rupturas los lunes», «bajo el riesgo al 0,5 % hasta volver al máximo», «no entro sin escribir el
              motivo». Una cada vez, y la siguiente revisión dice si funcionó.
            </p>
          </div>
      </GuiaSeccion>

      {/* ── SECCIÓN 6: ERRORES ── */}
      <GuiaSeccion
        id="errores"
        n={7}
        color="coral"
        rotulo="Los errores"
        titulo="Los errores que vuelven inútil un diario de trading"
        enUnaLinea="Los fallos que vuelven inútil un diario tienen arreglo, y casi todos cuestan menos de un minuto al día."
      >
          <div className="gbc-body">
            <p>Seis fallos muy comunes, incluso en quien lleva meses apuntando. Todos tienen
            arreglo, y casi todos cuestan menos de un minuto al día.</p>
          </div>
          <GuideFlipCards cards={ERRORES} tipo="riesgo" />
      </GuiaSeccion>

      {/* ── SECCIÓN 7: DÓNDE LLEVARLO ── */}
      <GuiaSeccion
        id="donde"
        n={8}
        color="menta"
        rotulo="Dónde llevarlo"
        titulo="Cuaderno, Excel o herramienta: dónde llevarlo"
        enUnaLinea="Cuaderno, hoja de cálculo o herramienta: el mejor sitio es el que vas a usar todos los días."
      >
          <div className="gbc-body">
            <p>
              <strong>El mejor sitio es el que
              vas a usar todos los días.</strong> Las tres opciones
              funcionan; cambian el trabajo que te cuesta y lo que te cuentan.
            </p>
          </div>

          <div className="dtg-compara gbc-pasteles">
            <div>
              <h3>Cuaderno</h3>
              <p className="dtg-compara-pro">Cero fricción para apuntar el porqué y las emociones.</p>
              <p className="dtg-compara-contra">Las cuentas, a mano. Desglosar por estrategia u hora es casi imposible.</p>
            </div>
            <div>
              <h3>Hoja de cálculo</h3>
              <p className="dtg-compara-pro">Gratis y flexible: calcula el win rate, la R y la esperanza con unas fórmulas.</p>
              <p className="dtg-compara-contra">Hay que montarla y mantenerla, y un fallo en una fórmula puede pasar desapercibido.</p>
            </div>
            <div>
              <h3>Herramienta</h3>
              <p className="dtg-compara-pro">Las cifras, la curva y los desgloses salen solos con cada operación.</p>
              <p className="dtg-compara-contra">Suele ser de pago, y tienes que fiarte de cómo calcula.</p>
            </div>
          </div>

          <div className="gbc-body" style={{ marginTop: 28 }}>
            <p>
              Si empiezas, una hoja de cálculo es suficiente: en el apartado siguiente tienes las
              columnas y las fórmulas. Si prefieres no montar
              nada, está el <Link href="/herramientas/diario">Diario de Trading</Link> de la academia. Hace estas cuentas
              solo, cruza tu ánimo con tus resultados y no se conecta a ningún{" "}
              <Link href="/glosario/exchange">exchange</Link>: las operaciones las apuntas tú. Lo que importa es apuntar
              todas las operaciones durante el tiempo suficiente.
            </p>
          </div>

          <GuiaDiarioCta variante="escaparate" estado={d.estado} precio={precio} />
      </GuiaSeccion>

      {/* ── LA HOJA, PARA MONTARLA UNO MISMO ── */}
      <GuiaSeccion
        id="excel"
        n={9}
        color="amarillo"
        rotulo="Hazlo tú"
        titulo="Diario de trading en Excel o Notion: columnas y fórmulas"
        enUnaLinea="Con catorce columnas y ocho fórmulas tienes un diario de trading en Excel gratis y hecho a tu medida."
      >
          <div className="gbc-body">
            <p>
              No hace falta descargar nada. Abre una hoja vacía, pon los títulos en la fila 1 y escribe tu primera
              operación en la fila 2. Las tres columnas con fórmula se calculan solas:
            </p>
          </div>
          <div className="gbc-tabla-caja">
            <table className="gbc-tabla">
              <thead><tr><th>Columna</th><th>Qué va</th><th>Qué escribes en la fila 2</th></tr></thead>
              <tbody>
                {COLUMNAS.map(([c, q, f]) => (
                  <tr key={c}><td><strong>{c}</strong></td><td>{q}</td><td>{f.startsWith("=") ? <code>{f}</code> : f}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="gbc-body" style={{ marginTop: 24 }}>
            <p>
              Con esos datos, el riesgo sale 20 €, el resultado 49 € y la operación, <strong>+2,45 R</strong>. Cada vez que
              añadas una operación, copia las tres fórmulas a su fila. En otra pestaña o a la derecha, pon el resumen:
            </p>
          </div>
          <div className="gbc-tabla-caja">
            <table className="gbc-tabla">
              <thead><tr><th>Cifra</th><th>Fórmula</th></tr></thead>
              <tbody>
                {RESUMEN.map(([c, f]) => <tr key={c}><td><strong>{c}</strong></td><td><code>{f}</code></td></tr>)}
              </tbody>
            </table>
          </div>
          <p className="gbc-fuente">
            Nombres de las funciones en Excel en español. En otro idioma cambian: CONTAR.SI es COUNTIF en inglés. Si pones el
            resumen en otra pestaña, añade delante el nombre de la hoja, por ejemplo Hoja1!J2:J500.
          </p>
          <div className="gbc-body" style={{ marginTop: 24 }}>
            <h3 className="gbc-sub">Y en Notion</h3>
            <p>
              Crea una base de datos y usa esas mismas columnas como propiedades. Cada operación es una página, así que
              dentro caben la captura del gráfico y la nota larga. Es cómodo para escribir y filtrar. Para las cuentas,
              Excel es más directo.
            </p>
          </div>
      </GuiaSeccion>

      {/* ── SECCIÓN 9: HACIENDA ── El ángulo que no tienen las webs de los
          brókeres: el diario como base de la declaración en España. */}
      <GuiaSeccion
        id="hacienda"
        n={10}
        color="lila"
        rotulo="Si declaras en España"
        titulo="Tu diario de trading y la declaración de la renta"
        enUnaLinea="Un diario con la fecha, la cantidad, el precio y la comisión de cada operación es la materia prima del cálculo FIFO, el criterio de Hacienda."
      >
          <div className="gbc-body">
            <p>
              Ninguna norma te obliga a llevar un diario de trading, pero en España casi todo lo que apuntas acaba
              haciendo falta para la renta. Cada venta de una criptomoneda, y también cada cambio de una por otra,
              produce una ganancia o una pérdida que se declara. Para calcularla, el criterio de Hacienda es <strong>el método FIFO</strong>: lo
              primero que compraste es lo primero que vendes.
            </p>
            <p>
              Si tu plantilla guarda la fecha, la cantidad, el precio y la comisión de cada compra y cada venta,
              tienes la materia prima de ese cálculo. Lo que no sustituye es el histórico oficial que descargas del
              exchange: ese es el que respalda tus cifras si te las piden. La guía de{" "}
              <Link href="/guias/fiscalidad-cripto-espana">fiscalidad cripto en España</Link> explica el cálculo
              entero, con un simulador FIFO.
            </p>
          </div>

          <GuiaNota color="amarillo">
            <div className="gbc-nota-titulo">Un hábito que ahorra un susto</div>
            <div className="gbc-nota-cuerpo">
              <p>Una vez al trimestre, cuadra el total de operaciones de tu diario con el extracto del exchange. Si
              falta alguna, la encuentras en marzo, no la víspera de presentar la declaración.</p>
            </div>
          </GuiaNota>

          <DisclaimerRiesgo variante="guia" />
      </GuiaSeccion>

      {/* ── PREGUNTAS ── */}
      <GuiaSeccion
        id="preguntas"
        n={11}
        color="cielo"
        rotulo="Dudas sueltas"
        titulo="Preguntas frecuentes sobre el diario de trading"
      >
          <div className="gbc-body dtg-preguntas">
            <h3>¿Hay una plantilla de diario de trading en Excel gratis?</h3>
            <p>En esta guía no hay un archivo para descargar, pero sí todo lo que lleva dentro. Con <a href="#excel">las columnas y fórmulas del apartado de Excel</a> la montas tú, y así entiendes cada cifra.</p>
            <h3>¿Sirve un diario de trading en PDF?</h3>
            <p>Sirve para imprimirlo y escribir a mano. El PDF no hace cuentas ni deja filtrar por estrategia u hora. Si te gusta el papel, apunta ahí el motivo y el ánimo, y pasa los números a una hoja una vez por semana.</p>
            <h3>¿Es mejor Excel o Notion?</h3>
            <p>Excel, si lo que quieres son cifras. Notion, si escribes mucho y guardas capturas. Puedes empezar por el que ya uses: cambiar después solo cuesta copiar las columnas.</p>
            <h3>¿Cuántas operaciones hacen falta para sacar conclusiones?</h3>
            <p>Unas 30 como mínimo, y mejor más. Con diez, un 70 % de aciertos puede ser suerte. Si además separas por estrategia, necesitas esas 30 en cada una.</p>
            <h3>¿Cada cuánto hay que revisar el diario?</h3>
            <p>Una vez por semana para ver si seguiste el plan y una vez al mes para las cifras. Revisarlo tras cada pérdida suele llevar a cambiar de método demasiado pronto.</p>
            <h3>¿Vale para acciones o forex, o solo para criptomonedas?</h3>
            <p>Vale para cualquier mercado. Los campos son los mismos: entrada, stop, tamaño, motivo y resultado. En acciones añade la divisa, y en forex y futuros el coste de mantener la posición abierta.</p>
            <h3>¿Llevar un diario hace que ganes dinero?</h3>
            <p>No por sí solo. Te dice si tu método pierde y dónde, que ya es mucho. Con esos datos puedes corregir, arriesgar menos o decidir que no te compensa seguir.</p>
          </div>
      </GuiaSeccion>

      {/* ── QUIZ ── */}
      <section id="quiz" className="gbc-section">
        <div className="gbc-gc">
          <h2 className="sr-only">Comprueba lo que sabes del diario de trading</h2>
          {d.isRegistered ? <GuideDiarioQuiz /> : <GuideQuizCuenta slug={SLUG} />}
        </div>
      </section>

      {/* ── LA ÚLTIMA LLAMADA: el Diario de Trading, antes del cierre fijo de toda guía ── */}
      <section className="gbc-section">
        <div className="gbc-gc">
          <GuiaDiarioCta variante="cierre" estado={d.estado} precio={precio} />
        </div>
      </section>

      <GuiaFinal slug={SLUG}>
        <GuideInteractions {...d.interacciones} />
      </GuiaFinal>

      <Footer />
    </div>
  );
}
