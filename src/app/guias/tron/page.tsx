import type { Metadata } from "next";
import { Coins, Flame } from "lucide-react";
import GuiaIndice from "@/components/GuiaIndice";
import Link from "next/link";
import Footer from "@/components/Footer";
import SiteNav from "@/components/SiteNav";
import GuideInteractions from "@/components/GuideInteractions";
import GuideBreadcrumbJsonLd from "@/components/GuideBreadcrumbJsonLd";
import GuiaFinal from "@/components/GuiaFinal";
import GuideQuizCuenta from "@/components/GuideQuizCuenta";
import GuiaAnuncio from "@/components/GuiaAnuncio";
import DisclaimerRiesgo from "@/components/DisclaimerRiesgo";
import Termino from "@/components/Termino";
import PanelDatos from "@/components/guias/PanelDatos";
import GuiaSeccion from "@/components/guias/GuiaSeccion";
import GuiaCaptura from "@/components/guias/GuiaCaptura";
import Practica from "@/components/guias/Practica";
import Anotacion from "@/components/cuaderno/Anotacion";
import Postit from "@/components/cuaderno/Postit";
import SimboloEstudio, { Llave } from "@/components/cuaderno/SimboloEstudio";
import { datosDeGuia } from "@/lib/guiaDatos";
import GuideTronEnvio from "./GuideTronEnvio";
import GuideTronQuiz from "./GuideTronQuiz";
import "./tron.css";

/**
 * Guía «Qué es TRON» (13-11-2026; revisada a fondo el 19-12-2026).
 * Consulta objetivo: «qué es tron».
 *
 * Está contada desde un caso práctico: enviar 500 USDT. Casi nadie llega a
 * TRON por TRX; llega porque le han dicho «mándamelo por TRC-20». Lo que tiene
 * y los resultados en español leídos el 19-12-2026 (BeInCrypto, DiarioBitcoin,
 * CoinEx, Decrypt, CriptoNoticias, Cryptomus) no: el recibo de un envío medido
 * en envíos reales, que casi nadie quema TRX al enviar, que TRX ha dejado de
 * ser deflacionario, el reparto de los votos, la congelación del USDT, por qué
 * en Europa no se compra con euros y Hacienda.
 *
 * LO QUE CADUCA, y de dónde sale cada cifra (todo leído el 19-12-2026; el
 * detalle, en informes/guia-tron-hoja-de-datos.md):
 *  · Precio, puesto y máximo: CoinGecko.
 *  · Parámetros de la red (energía, ancho de banda, emisión, 14 días): la API
 *    pública de TronGrid. El recibo: recibos de envíos reales.
 *  · Suministro, quema, votos y rendimiento: la API de Tronscan.
 *  · USDT por red: la transparencia de Tether y DefiLlama.
 *  · Plataformas: sus API. SEC: comunicado LR-26496. T3: tether.io y prensa.
 * Al revisarla se cambian también las constantes de GuideTronEnvio y el quiz.
 */
export const metadata: Metadata = {
  alternates: { canonical: "/guias/tron" },
  title: "Qué es TRON (TRX) y por qué mueve el USDT",
  description:
    "Qué es TRON y para qué sirve TRX: por qué mueve más de la mitad del USDT, cuánto cuesta de verdad un envío TRC-20 con calculadora y quién la controla.",
  openGraph: {
    title: "Qué es TRON (TRX): la red por la que viaja el USDT",
    description:
      "TRON contado desde un envío de 500 USDT: el recibo medido en envíos reales, por qué TRX ya no se quema más de lo que se crea, quién manda en la red y por qué el USDT se puede congelar. Con quiz.",
    type: "article",
  },
};

const SLUG = "tron";

const SECCIONES = [
  { id: "que-es", label: "Qué es" },
  { id: "usdt", label: "Por qué el USDT" },
  { id: "comisiones", label: "Cuánto cuesta" },
  { id: "trx", label: "Para qué sirve TRX" },
  { id: "emision", label: "¿Se quema o se crea?" },
  { id: "quien-manda", label: "Quién manda" },
  { id: "congelar", label: "Lo que no te cuentan" },
  { id: "espana", label: "Desde España" },
  { id: "errores", label: "Errores caros" },
  { id: "riesgos", label: "Riesgos" },
  { id: "preguntas", label: "Preguntas" },
  { id: "quiz", label: "Quiz" },
];

/** USDT en circulación por red. Transparencia de Tether y DefiLlama, 19-12-2026. `ancho`: cifra / 88,99 × 100. */
const USDT = [
  { nombre: "TRON", nota: "52,3 %", cifra: "88.993 M$", ancho: 100 },
  { nombre: "Ethereum", nota: "38,2 %", cifra: "64.920 M$", ancho: 73 },
  { nombre: "BNB Chain", nota: "5,4 %", cifra: "9.180 M$", ancho: 10 },
  { nombre: "Solana", nota: "1,2 %", cifra: "1.960 M$", ancho: 2 },
];

/** TRX creados y quemados desde 2018. API de Tronscan, 19-12-2026. `ancho`: cifra / 17.108 × 100. */
const BALANCE = [
  { nombre: "Quemados por comisiones", nota: "desde 2018", cifra: "17.108 M", ancho: 100 },
  { nombre: "Creados como premio", nota: "desde 2018", cifra: "13.206 M", ancho: 77 },
];

export default async function TronPage() {
  const d = await datosDeGuia(SLUG);

  return (
    <div className="gbc-wrap">
      <GuideBreadcrumbJsonLd slug={SLUG} />
      <SiteNav {...d.nav} />

      <GuiaIndice slug={SLUG} secciones={SECCIONES} />

      <header className="gbc-hero">
        <h1 className="gbc-hero-title">
          Qué es TRON (TRX)<br />
          <span className="gbc-hero-gold">la red por la que viaja el USDT</span>
        </h1>
        <p className="gbc-respuesta">
          <SimboloEstudio tipo="estrella" margen className="gbc-respuesta-estrella" retraso={200} />
          <strong><Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>TRON es una blockchain pensada para mover dinero rápido y barato, y TRX es su moneda.</Anotacion></strong> Casi
          nadie llega a ella por TRX: llega porque <Anotacion tipo="underline" color="var(--azul)" grosor={2} retraso={1300}>más de la mitad del USDT del mundo</Anotacion>, el dólar digital más
          usado, circula por su red. Cuando alguien te pide «mándamelo por TRC-20», te está pidiendo que uses
          TRON.
        </p>
        <p className="gbc-revisado">Revisada el <strong>19 de diciembre de 2026</strong> · Datos: la propia red, Tronscan, Tether y CoinGecko</p>
      </header>

      {/* ── 1 ── */}
      <GuiaSeccion
        id="que-es"
        n={1}
        color="cielo"
        rotulo="Lo básico"
        titulo="Qué es TRON y de dónde sale"
        enUnaLinea="TRON nació en 2018 para el entretenimiento y acabó siendo otra cosa: la red por la que más dólares digitales se mueven del mundo."
      >
        <div className="gbc-body">
          <p>
            TRON es una <Termino slug="blockchain">blockchain</Termino> que funciona desde junio de 2018. La fundó
            Justin Sun, un empresario chino que entonces tenía 27 años, con una promesa que hoy casi nadie
            recuerda: ser la base de un internet del entretenimiento sin intermediarios.
          </p>
          <p>
            Aquello no cuajó. Lo que sí cuajó fue otra cosa, bastante menos romántica. TRON resultó ser una red
            rápida, con comisiones bajas y compatible con las herramientas de{" "}
            <Link href="/guias/ethereum">Ethereum</Link>.{" "}
            <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} animar={false}>Justo lo que necesitaba quien solo quería enviar dólares digitales de un sitio a otro.</Anotacion>
          </p>
          <p>
            Por eso esta guía no empieza por la tecnología. Empieza por el uso real, que es uno:{" "}
            <Anotacion tipo="underline" color="var(--azul)" grosor={2} retraso={200}>mover <Termino slug="stablecoin">stablecoins</Termino></Anotacion>. Vamos a seguir un caso durante
            toda la guía. Tienes 500 USDT y quieres enviárselos a alguien.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>TRON en cifras</th><th>19 de diciembre de 2026</th></tr></thead>
            <tbody>
              <tr><td><strong>Puesto de TRX por <Termino slug="market-cap">capitalización</Termino></strong></td><td>9.º</td></tr>
              <tr><td><strong>Precio de 1 TRX</strong></td><td>0,27 € (0,283 dólares)</td></tr>
              <tr><td><strong>TRX que existen</strong></td><td>95.096 millones, sin tope</td></tr>
              <tr><td><strong>USDT en su red</strong></td><td>88.993 millones de dólares</td></tr>
              <tr><td><strong>Un bloque cada…</strong></td><td>3 segundos</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">
          Precio y puesto: CoinGecko. TRX que existen: Tronscan. USDT: página de transparencia de Tether.
        </p>
      </GuiaSeccion>

      {/* ── 2 ── */}
      <GuiaSeccion
        id="usdt"
        n={2}
        color="lila"
        rotulo="Su uso real"
        titulo="Por qué más de la mitad del USDT se mueve por TRON"
        enUnaLinea="El 52 % de todo el USDT vive en TRON: llegó por las comisiones bajas y se ha quedado porque ahí están los cajeros, las casas de cambio y los contactos."
      >
        <div className="gbc-body">
          <p>
            USDT es una moneda digital que vale un dólar. La emite una empresa, Tether, y existe en varias redes a
            la vez: es el mismo dólar con distintas matrículas. La de Ethereum sigue el formato{" "}
            <Termino slug="erc-20">ERC-20</Termino>. La de TRON,{" "}
            <strong><Anotacion tipo="box" color="var(--lila)" grosor={2} relleno={[1, 5]} junta retraso={200}>TRC-20</Anotacion></strong>, que es casi su copia.
          </p>
          <p>
            Durante años, enviar USDT por Ethereum costaba varios dólares, a veces decenas. Por TRON costaba
            céntimos. Para alguien que manda 200 dólares a su familia desde otro país, la elección estaba hecha.
            Así se convirtió en la red del USDT en América Latina, Turquía, África y el sudeste asiático.
          </p>
        </div>

        <GuiaCaptura archivo="/capturas/tron/tether-transparencia-usdt-por-red.webp">
          La página de transparencia de Tether: casi 89.000 millones de dólares en USDT circulando en TRON, de un
          total de 170.096 millones en todas las redes.
        </GuiaCaptura>

        <PanelDatos
          color="cielo"
          icono={<Coins size={20} strokeWidth={2.6} />}
          rotulo="Dónde vive el USDT"
          titulo="Más que en todas las demás redes juntas"
        >
          <ul className="tron-barras gbc-pasteles">
            {USDT.map((u) => (
              <li key={u.nombre}>
                <span className="tron-barra-nombre">{u.nombre}<small>{u.nota} del total</small></span>
                <span className="tron-barra" aria-hidden="true"><i style={{ width: `${u.ancho}%` }} /></span>
                <strong>{u.cifra}</strong>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <p className="gbc-fuente">
          USDT en circulación por red: transparencia de Tether y API de DefiLlama, 19 de diciembre de 2026.
        </p>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Lo interesante es que la ventaja de precio ya no es la de antes. Enviar USDT por las{" "}
            <Termino slug="capa-2">redes auxiliares</Termino> de Ethereum cuesta hoy céntimos, y por TRON, como vas a ver, más de lo que la gente cree.{" "}
            <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={200}>Si sigue siendo la red del USDT es por costumbre</Anotacion>: es donde están los cajeros, las casas
            de cambio y los contactos de medio mundo.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── 3 ── */}
      <GuiaSeccion
        id="comisiones"
        n={3}
        color="amarillo"
        rotulo="Con números"
        titulo="Cuánto cuesta enviar USDT por TRON (TRC-20)"
        enUnaLinea="Un envío de USDT quema 6,77 TRX, unos 1,80 €, si no tienes energía; casi nadie lo paga así, porque la energía se bloquea o se alquila."
      >
        <div className="gbc-body">
          <p>
            <SimboloEstudio tipo="exclamacion" color="naranja" margen semilla={5} retraso={200} />
            Aquí está lo que confunde a todo el mundo. TRON no cobra una comisión en el sentido habitual. Cada
            operación consume dos recursos, y la red te los cobra de dos maneras posibles.
          </p>
          <Llave color="azul">
          <ul>
            <li><strong>Ancho de banda:</strong> el espacio que ocupa tu operación. Cada cuenta recibe 600 bytes gratis al día, suficiente para un envío sencillo.</li>
            <li><strong>Energía:</strong> el cálculo que exige ejecutar un <Termino slug="smart-contract">contrato inteligente</Termino>. Enviar USDT lo es, y gasta mucha. No hay energía gratis.</li>
          </ul>
          </Llave>
        </div>

        <GuiaCaptura archivo="/capturas/tron/tron-documentacion-recursos.webp">
          La tabla oficial de los recursos de TRON: el ancho de banda tiene una parte gratis cada día; la energía
          solo se consigue bloqueando TRX.
        </GuiaCaptura>

        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Si no tienes esos recursos, la red los cobra quemando TRX de tu cartera. Leímos los recibos de 21
            envíos reales de USDT el 19 de diciembre de 2026. Este es el de tus 500 USDT:
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Envío de 500 USDT por TRC-20</th><th>Lo que consume</th><th>Lo que quema</th></tr></thead>
            <tbody>
              <tr><td><strong>Energía</strong></td><td>64.285 unidades</td><td>6,4285 TRX</td></tr>
              <tr><td><strong>Ancho de banda</strong>, si ya gastaste el gratis</td><td>345 bytes</td><td>0,345 TRX</td></tr>
              <tr><td><strong>Total</strong></td><td></td><td><Anotacion tipo="circle" relleno={[4, 10]} junta animar={false}>6,7735 TRX, unos 1,80 €</Anotacion></td></tr>
              <tr><td><strong>Si el destino nunca tuvo USDT</strong></td><td>130.285 de energía</td><td>13,37 TRX, unos 3,55 €</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">
          Recibos de envíos reales del contrato del USDT, leídos por la API pública de TronGrid. Precio de la
          energía: 0,0001 TRX por unidad, un parámetro de la red. Euros con TRX a 0,265 €.
        </p>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Fíjate en tres cosas. La primera:{" "}
            <Anotacion tipo="underline" color="var(--lila)" grosor={2} retraso={200}>el coste no depende de la cantidad</Anotacion>. Enviar 5 USDT cuesta lo mismo que enviar
            50.000. La segunda: se paga en TRX, no en USDT.
          </p>
          <p>
            La tercera es la que casi nadie cuenta.{" "}
            <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>De los 21 envíos, solo 2 quemaron TRX.</Anotacion> Los otros 19 usaron energía que alguien
            había bloqueado: la suya o la que le cede un tercero, que la alquila. Por eso las plataformas grandes
            envían mucho más barato de lo que te costaría a ti con una cartera vacía.
          </p>
          <p>
            Y un detalle técnico que explica el precio: el contrato del USDT es el más usado de la red, y TRON le
            aplica el recargo máximo. <Anotacion tipo="underline" color="var(--coral)" grosor={2} animar={false}>Cada envío de USDT gasta 4,4 veces la energía que gastaría el mismo cálculo en un contrato poco usado.</Anotacion>
          </p>
        </div>

        <Practica titulo="¿Cuánto te cuestan tus envíos?">
          <GuideTronEnvio />
        </Practica>

        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            El precio de la energía no es fijo. Lo votan quienes gobiernan la red: en agosto de 2025 lo bajaron a
            menos de la mitad, de 0,00021 a 0,0001 TRX por unidad. Pueden volver a cambiarlo.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── Anuncio de media guía ── */}
      <GuiaAnuncio producto="cursos" variante="compacto" estado={d.estado} />

      {/* ── 4 ── */}
      <GuiaSeccion
        id="trx"
        n={4}
        color="menta"
        rotulo="La moneda"
        titulo="Para qué sirve TRX y cuánto rinde bloquearlo"
        enUnaLinea="TRX paga los recursos de la red: se quema al momento o se bloquea para tener energía y votar, con un rendimiento del 3 % que sale de monedas nuevas."
      >
        <div className="gbc-body">
          <p>
            TRX es la moneda propia de TRON, y tiene tres trabajos. Los tres giran en torno a lo mismo: los
            recursos de la red.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Lo que haces con TRX</th><th>Qué consigues</th><th>La letra pequeña</th></tr></thead>
            <tbody>
              <tr><td><strong>Tenerlo y dejar que se queme</strong></td><td>Pagar cada operación sobre la marcha</td><td>Es lo más caro por envío, y lo más cómodo si envías poco</td></tr>
              <tr><td><strong>Bloquearlo</strong></td><td>Energía o ancho de banda cada día, sin quemar nada</td><td>Hacen falta miles de TRX para cubrir un envío de USDT al día</td></tr>
              <tr><td><strong>Votar con lo bloqueado</strong></td><td>Elegir a quienes producen los bloques y cobrar una parte de sus premios</td><td><Anotacion tipo="underline" color="var(--coral)" animar={false}>Recuperar los TRX bloqueados tarda 14 días</Anotacion></td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Bloquear y votar es su <Termino slug="staking">staking</Termino>. El 19 de diciembre de 2026 pagaba{" "}
            <Anotacion tipo="circle" junta animar={false}>entre un 3,1 y un 3,3 % al año</Anotacion>, según a quién votes. Había 27.190 millones de TRX
            bloqueados, el 28,6 % de todos.
          </p>
          <p>
            <SimboloEstudio tipo="flecha" color="azul" margen giro={40} semilla={5} animar={false} />
            De dónde sale importa.{" "}
            <Anotacion tipo="underline" color="var(--menta)" grosor={2} animar={false}>Ese rendimiento se paga con TRX nuevos</Anotacion>: 136 por bloque, unos 3,9 millones al día. Con
            números: 10.000 TRX al 3,2 % son 320 TRX en un año, unos 85 € al precio de hoy. Quien no bloquea no
            cobra nada y ve cómo su parte del total se reduce. Y si el precio cae un 10 %, pierdes tres veces lo
            que has cobrado.
          </p>
        </div>
        <p className="gbc-fuente">
          Rendimiento y TRX bloqueados: API de Tronscan. Premio por bloque y plazo de 14 días: parámetros de la
          red. El ejemplo es nuestro.
        </p>
      </GuiaSeccion>

      {/* ── 5 ── */}
      <GuiaSeccion
        id="emision"
        n={5}
        color="cielo"
        rotulo="Lo que ha cambiado"
        titulo="¿TRX se quema más de lo que se crea? Ya no"
        enUnaLinea="Desde 2018 se han quemado más TRX de los que se han creado, pero desde la rebaja de la energía de 2025 la balanza se ha dado la vuelta: en 2026 hay un 0,43 % más."
      >
        <div className="gbc-body">
          <p>
            TRX no tiene tope de monedas. Cada bloque crea 136 nuevas, y cada operación pagada sin recursos quema
            algunas para siempre. Esa <Termino slug="quema-de-tokens">quema</Termino> fue durante años mayor que la
            emisión, y muchas guías siguen diciendo que TRX es deflacionario. En el total histórico, aún lo parece:
          </p>
        </div>
        <PanelDatos
          color="amarillo"
          icono={<Flame size={20} strokeWidth={2.6} />}
          rotulo="Desde 2018"
          titulo="Más quemado que creado, en el total"
        >
          <ul className="tron-barras gbc-pasteles">
            {BALANCE.map((b) => (
              <li key={b.nombre}>
                <span className="tron-barra-nombre">{b.nombre}<small>{b.nota}</small></span>
                <span className="tron-barra" aria-hidden="true"><i style={{ width: `${b.ancho}%` }} /></span>
                <strong>{b.cifra}</strong>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            Pero el último año cuenta otra historia.{" "}
            <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>El 18 de diciembre de 2025 había 94.684 millones de TRX; un año después, 95.095 millones.</Anotacion>{" "}
            Son 411 millones más, un 0,43 %. El 18 de diciembre de 2026 se crearon 3,92 millones y se quemaron 2,21.
            Un año antes se quemaban 3,56 millones al día.
          </p>
          <p>
            ¿Qué cambió? La rebaja de la energía de agosto de 2025. <Anotacion tipo="underline" color="var(--lila)" grosor={2} animar={false}>Al costar la mitad, cada envío quema la mitad.</Anotacion> Los
            usuarios ganaron comisiones más bajas, y TRX perdió el argumento de que su cantidad baja sola.
          </p>
        </div>
        <p className="gbc-fuente">
          Suministro diario, quema y emisión: API de Tronscan, 19 de diciembre de 2026. El total histórico parte de
          los 100.000 millones de 2018, menos 1.000 millones que se quemaron ese mismo año.
        </p>
      </GuiaSeccion>

      {/* ── 6 ── */}
      <GuiaSeccion
        id="quien-manda"
        n={6}
        color="amarillo"
        rotulo="El gobierno de la red"
        titulo="Quién controla TRON: 27 superrepresentantes y un fundador"
        enUnaLinea="Los bloques los ponen 27 superrepresentantes elegidos por votos; con 18 se aprueba cualquier cambio, y siete de ellos reúnen casi la mitad de los votos."
      >
        <div className="gbc-body">
          <p>
            En TRON no hay <Termino slug="minero">mineros</Termino>. Los bloques los producen, por turnos,{" "}
            <Anotacion tipo="box" color="var(--lila)" grosor={2} relleno={[1, 5]} junta retraso={200}>27 participantes</Anotacion> llamados superrepresentantes. Se eligen con los votos de quienes
            tienen TRX bloqueados, y la lista se revisa cada seis horas. Es una variante de la{" "}
            <Termino slug="prueba-de-participacion">prueba de participación</Termino>.
          </p>
          <p>
            Veintisiete son muy pocos. En Ethereum hay cientos de miles de{" "}
            <Termino slug="validador">validadores</Termino>. Con 27 la red va rápida y los cambios se aprueban en
            días, como la rebaja de la energía. A cambio,{" "}
            <Anotacion tipo="underline" color="var(--coral)" retraso={300}>basta con que voten a favor 18 para aprobar una propuesta</Anotacion>.
          </p>
          <p>
            Y los votos no se reparten igual. Los siete más votados suman el 48 %. Los dos primeros son Poloniex,
            con el 11,1 %, y Tron Inc., con el 8,5 %. Entre los 27 hay exchanges como Binance, OKX y Kraken, que
            votan con el TRX que sus clientes les dejan.
          </p>
          <p>
            Y luego está Justin Sun. Formalmente dejó la dirección de la Fundación TRON a finales de 2021 y la red
            pasó a manos de una organización de la comunidad. En la práctica sigue siendo su cara y su portavoz.
          </p>
        </div>
        <p className="gbc-fuente">
          Votos: API de Tronscan, 19 de diciembre de 2026. Las 18 firmas: documentación oficial de TRON sobre el
          comité y las propuestas. Tronscan no deja capturar su web con un navegador automático.
        </p>
        <Postit color="amarillo" giro={-1.5}>
          <SimboloEstudio tipo="asterisco" color="naranja" className="postit-esquina" semilla={7} retraso={400} />
          <div className="postit-titulo">El caso de la SEC, y cómo acabó</div>
          <div className="postit-cuerpo">
            <p>En marzo de 2023, el regulador de los mercados de Estados Unidos demandó a Sun y a sus empresas por
            vender TRX sin registrarlo e inflar su volumen con operaciones falsas, el{" "}
            <Termino slug="wash-trading">wash trading</Termino>. El 5 de marzo de 2026 la SEC presentó el acuerdo: una
            de las empresas, Rainberry, paga 10 millones de dólares sin admitir ni negar nada, y se retiran para
            siempre las acusaciones contra Sun y las fundaciones.</p>
          </div>
        </Postit>
      </GuiaSeccion>

      {/* ── 7 ── */}
      <GuiaSeccion
        id="congelar"
        n={7}
        color="lila"
        rotulo="Lo que casi nadie explica"
        titulo="El USDT de TRON se puede congelar"
        enUnaLinea="Tether puede congelar el USDT de cualquier dirección, y lo hace: si te llega dinero marcado, el congelado puedes ser tú."
      >
        <div className="gbc-body">
          <p>
            Volvamos a tus 500 USDT. Hay algo sobre ellos que no tiene que ver con TRON y que te afecta más que
            cualquier detalle técnico.{" "}
            <Anotacion tipo="underline" color="var(--lila)" grosor={2} retraso={200}>El contrato del USDT permite a Tether congelar el saldo de cualquier dirección.</Anotacion> Lo hace a
            petición de autoridades y por iniciativa propia.
          </p>
          <p>
            En 2024, Tether, TRON y la empresa de análisis TRM Labs montaron una unidad conjunta, llamada T3. En mayo
            de 2026 decían haber congelado más de 450 millones de dólares vinculados a estafas y otros delitos. En
            agosto la disolvieron, según publicó Bloomberg. Tether sigue congelando por su cuenta: en abril de 2026
            bloqueó de golpe 344 millones en TRON.
          </p>
        </div>

        <GuiaCaptura archivo="/capturas/tron/tether-t3-450-millones-congelados.webp">
          El comunicado de Tether del 14 de mayo de 2026: la unidad T3 de Tether, TRON y TRM Labs presumía de 450
          millones de dólares congelados.
        </GuiaCaptura>

        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Tiene su lógica: TRON es también la red favorita de quien mueve dinero ilícito, según varias empresas
            de análisis. Pero el mecanismo es el mismo para todos.{" "}
            <Anotacion tipo="underline" color="var(--coral)" retraso={300}>Si recibes USDT que venía de una dirección marcada, el congelado puedes ser tú.</Anotacion>
          </p>
        </div>
        <Postit color="coral" giro={1.5}>
          <SimboloEstudio tipo="exclamacion" color="coral" className="postit-esquina" retraso={400} />
          <div className="postit-titulo">Antes de aceptar un pago en USDT por TRC-20</div>
          <div className="postit-cuerpo">
            <p>Pregúntate de dónde viene y cómo vas a convertirlo en euros. Si la respuesta es «ya veré», el
            problema no lo tiene quien te paga: lo tienes tú.</p>
          </div>
        </Postit>
      </GuiaSeccion>

      {/* ── 8 ── */}
      <GuiaSeccion
        id="espana"
        n={8}
        color="menta"
        rotulo="Si vives en España"
        titulo="TRON desde España: USDT sin euros, TRX y Hacienda"
        enUnaLinea="En España el USDT ya no se compra con euros en plataformas autorizadas; TRX sí, y cada cambio entre monedas es una venta para Hacienda."
      >
        <div className="gbc-body">
          <p>
            <strong>El USDT.</strong> La norma europea <Termino slug="mica">MiCA</Termino> exige una licencia a quien
            emite una stablecoin, y Tether no la ha pedido. Las plataformas autorizadas lo fueron retirando, y el 1
            de julio de 2026, al acabar el plazo de transición, dejaron de ofrecerlo. El 19 de diciembre, Bitvavo y
            Bit2Me no tenían mercado de USDT con euros. Tenerlo en tu <Termino slug="wallet">cartera</Termino> no
            está prohibido; <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} animar={false}>lo difícil es convertirlo en euros por una vía regulada.</Anotacion>
          </p>
          <p>
            <strong>TRX sí se compra con euros:</strong> lo tenían Kraken, Bitvavo y Bit2Me. Bitvavo cobra 1,6 TRX,
            unos 42 céntimos, por retirarlo a tu cartera.
          </p>
          <p><strong>Y Hacienda.</strong> Así ve cada operación:</p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Lo que haces</th><th>Lo que ve Hacienda</th></tr></thead>
            <tbody>
              <tr><td><strong>Compras TRX con euros</strong></td><td>Nada que declarar todavía; apunta lo que te costó</td></tr>
              <tr><td><strong>Vendes TRX o USDT por euros</strong></td><td><Termino slug="ganancia-patrimonial">Ganancia o pérdida</Termino>, calculada con el método <Termino slug="fifo">FIFO</Termino></td></tr>
              <tr><td><strong>Cambias USDT por TRX, o al revés</strong></td><td>Una <Termino slug="permuta">permuta</Termino>: también es una venta, aunque el USDT valga un dólar</td></tr>
              <tr><td><strong>Cobras por votar</strong></td><td><Termino slug="rendimiento-del-capital-mobiliario">Rendimiento del capital mobiliario</Termino>, a su valor en euros del día</td></tr>
              <tr><td><strong>Se queman TRX por una comisión</strong></td><td>No está aclarado; lo prudente es contarlo como una entrega más. Son céntimos</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">
          Mercados en euros: API de cada plataforma, 19 de diciembre de 2026. El cálculo completo, en la guía de{" "}
          <Link href="/guias/fiscalidad-cripto-espana">fiscalidad de las criptomonedas en España</Link>.
        </p>
      </GuiaSeccion>

      {/* ── 9 ── */}
      <GuiaSeccion
        id="errores"
        n={9}
        color="amarillo"
        rotulo="El error típico"
        titulo="Los cuatro errores más caros al usar TRON"
        enUnaLinea="Quedarte sin TRX, equivocarte de red, copiar una dirección del historial y no probar antes: los cuatro se evitan con un envío pequeño."
      >
        <ol className="tron-errores">
          <li>
            <strong><Anotacion tipo="underline" error color="var(--coral)" grosor={2.5} iteraciones={1}>Tener USDT y cero TRX.</Anotacion></strong>
            <p>Es el más frecuente. Recibes USDT en una cartera nueva y no puedes moverlos, porque la comisión se
            paga en TRX y no tienes. <SimboloEstudio tipo="check" color="menta" className="tron-error-check" semilla={4} animar={false} />Necesitas que alguien te envíe unos 15 TRX antes.</p>
          </li>
          <li>
            <strong><Anotacion tipo="underline" error color="var(--coral)" grosor={2.5} iteraciones={1} retraso={250}>Equivocarte de red.</Anotacion></strong>
            <p>Las direcciones de TRON empiezan por T. Las de Ethereum, por 0x. Un exchange que espera USDT por una
            red no lo ve si llega por otra. <SimboloEstudio tipo="check" color="menta" className="tron-error-check" semilla={6} animar={false} />Elige la red en el origen y en el destino, y comprueba que coinciden.</p>
          </li>
          <li>
            <strong><Anotacion tipo="underline" error color="var(--coral)" grosor={2.5} iteraciones={1} animar={false}>Copiar la dirección del historial.</Anotacion></strong>
            <p>Hay estafadores que te envían cantidades mínimas desde una dirección que se parece a una que usas. Es
            el <Termino slug="envenenamiento-de-direcciones">envenenamiento de direcciones</Termino>, y TRON es su
            terreno preferido. <SimboloEstudio tipo="check" color="menta" className="tron-error-check" semilla={8} animar={false} />Copia siempre la dirección de su origen, nunca del historial.</p>
          </li>
          <li>
            <strong><Anotacion tipo="underline" error color="var(--coral)" grosor={2.5} iteraciones={1} animar={false}>No hacer un envío de prueba.</Anotacion></strong>
            <p>Como el coste es fijo, enviar primero 5 USDT cuesta lo mismo que enviar 5.000. Es el seguro más barato
            que existe contra los tres errores anteriores.</p>
          </li>
        </ol>
      </GuiaSeccion>

      {/* ── 10 ── */}
      <GuiaSeccion
        id="riesgos"
        n={10}
        color="coral"
        rotulo="Lo que puede salir mal"
        titulo="Los riesgos de TRON y de TRX"
        enUnaLinea="TRON depende de un solo uso, el USDT, y de una persona; está en pocas manos, su moneda ya no baja de cantidad y su dinero se puede congelar."
      >
        <div className="gbc-body">
          <Llave color="azul" semilla={9}>
          <ul>
            <li><strong>Depende de un solo uso.</strong> El valor de la red es mover USDT. <Anotacion tipo="underline" color="var(--coral)" retraso={200}>Si Tether prioriza otra red o lanza la suya, TRON pierde su razón de ser.</Anotacion></li>
            <li><strong>Depende de una persona.</strong> Pocas redes grandes están tan asociadas a su fundador, y pocas figuras han acumulado tantas polémicas.</li>
            <li><strong>Está concentrada.</strong> 27 productores de bloques, y siete reúnen casi la mitad de los votos. Rápido, y fácil de presionar.</li>
            <li><strong>Su reputación pesa.</strong> Ser una red muy usada para dinero ilícito atrae a reguladores y bancos, y pone tu USDT al alcance de una congelación.</li>
            <li><strong>Ya no es deflacionaria.</strong> En el último año hay un 0,43 % más de TRX. Si la red se usa menos, se quemará aún menos.</li>
            <li><strong>El precio.</strong> TRX está un 34 % por debajo de su <Termino slug="ath">máximo histórico</Termino>, de diciembre de 2024, y su <Termino slug="volatilidad">volatilidad</Termino> es la de cualquier criptomoneda.</li>
          </ul>
          </Llave>
        </div>
        <p className="gbc-fuente">Precio y máximo: CoinGecko, 19 de diciembre de 2026.</p>
        <DisclaimerRiesgo variante="general" />
      </GuiaSeccion>

      {/* ── 11 ── */}
      <GuiaSeccion
        id="preguntas"
        n={11}
        color="cielo"
        rotulo="Dudas sueltas"
        titulo="Preguntas frecuentes sobre TRON"
      >
        <div className="gbc-body tron-preguntas">
          <h3>¿Qué es TRC-20?</h3>
          <p>
            El formato de las monedas que viven en TRON, como el USDT. Cuando te piden un envío «por TRC-20», te
            piden que uses la red de TRON.
          </p>
          <h3>¿TRON y TRX son lo mismo?</h3>
          <p>
            No. TRON es la red; TRX, su moneda. Sirve para pagar los recursos de la red y para votar a quienes la
            mantienen.
          </p>
          <h3>¿Cuánto tarda un envío de USDT por TRON?</h3>
          <p>
            Sale un bloque cada 3 segundos, así que llega en segundos. Una plataforma puede esperar varias
            confirmaciones antes de abonártelo: Bitvavo pide 20 para TRX.
          </p>
          <h3>¿Se puede comprar USDT en España?</h3>
          <p>
            No en las plataformas autorizadas por MiCA, que lo retiraron. Sí se puede tener en una cartera propia y
            recibirlo. Las autorizadas ofrecen otras stablecoins en dólares que sí tienen licencia.
          </p>
          <h3>¿TRX tiene un número máximo de monedas?</h3>
          <p>
            No. Se crean 136 por bloque y se queman las que pagan comisiones. Hoy existen unos 95.096 millones.
          </p>
          <h3>¿Por qué me pide TRX mi cartera si solo quiero mover USDT?</h3>
          <p>
            Porque en TRON la comisión siempre se paga en TRX o con energía. Sin ninguna de las dos, el USDT no se
            mueve.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── Anuncio final ── */}
      <GuiaAnuncio producto="portfolio" estado={d.estado} />

      {/* ── QUIZ ── */}
      <section id="quiz" className="gbc-section">
        <div className="gbc-gc">
          <h2 className="sr-only">Comprueba lo que sabes de TRON</h2>
          {d.isRegistered ? <GuideTronQuiz /> : <GuideQuizCuenta slug={SLUG} />}
        </div>
      </section>

      <GuiaFinal slug={SLUG}>
        <GuideInteractions {...d.interacciones} />
      </GuiaFinal>

      <Footer />
    </div>
  );
}
