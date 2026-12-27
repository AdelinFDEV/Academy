import GuiaIndice from "@/components/GuiaIndice";
import Link from "next/link";
import Footer from "@/components/Footer";
import SiteNav from "@/components/SiteNav";
import GuideInteractions from "@/components/GuideInteractions";
import { metadatosGuia } from "@/lib/redes";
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
import GuiaNota from "@/components/guias/GuiaNota";
import { datosDeGuia } from "@/lib/guiaDatos";
import GuideJustQuema from "./GuideJustQuema";
import GuideJustQuiz from "./GuideJustQuiz";
import "./just.css";

/**
 * Guía «Qué es JUST (JST)» (27-12-2026). Consulta objetivo: «qué es just jst».
 * «Just» a secas es ambiguo: el H1 y la primera frase dicen que es la
 * criptomoneda JST, la de JustLend, en TRON.
 *
 * Lo que tiene y las demás no: quién pone los votos en cada propuesta, qué parte
 * de la quema se pagó con ahorros que ya no quedan, por qué no cuadran los tres
 * suministros, de cuántas carteras son los depósitos y qué piezas del ecosistema
 * siguen vivas (USDJ no).
 *
 * LO QUE CADUCA, y de dónde sale cada cifra (todo leído el 27-12-2026; el
 * detalle, en informes/guia-just-hoja-de-datos.md):
 *  · Precio, puesto, máximo y circulante: CoinGecko.
 *  · Suministro, quemas, votos y titulares: la red TRON (TronGrid y Tronscan).
 *  · Depósitos, préstamos, intereses y factores: API oficial de JustLend.
 *  · Ingresos de 30 días y un año, y total depositado: DefiLlama.
 *  · Dinero de cada ronda, cierre de USDJ y plan nuevo: anuncios oficiales de
 *    support.justlend.org y support.just.network.
 *  · SEC: comunicado LR-26496. Tron Inc.: su formulario S-3/A del 13-03-2026.
 * Hay quema nueva en torno a cada enero, abril, julio y octubre: al revisarla se
 * cambian también TOTAL y GASTO de GuideJustQuema y el quiz.
 */
export const metadata = metadatosGuia("just", {
  alternates: { canonical: "/guias/just" },
  title: "Qué es JUST (JST) y quién paga su quema",
  description:
    "Qué es JUST (JST), el token que gobierna JustLend en TRON: para qué sirve, quién decide las votaciones, con qué dinero se quema y cómo se compra en España.",
  openGraph: {
    title: "Qué es JUST (JST): JustLend, la quema y quién vota de verdad",
    description:
      "Qué piezas de JUST siguen funcionando, de dónde sale el dinero que quema JST, dos carteras que deciden cada votación y cómo te liquidan en JustLend. Con quiz.",
    type: "article",
  },
});

const SLUG = "just";

const SECCIONES = [
  { id: "que-es", label: "Qué es" },
  { id: "piezas", label: "Las piezas" },
  { id: "justlend", label: "JustLend" },
  { id: "depositos", label: "Quién lo usa" },
  { id: "votos", label: "Para qué sirve JST" },
  { id: "quema", label: "La quema" },
  { id: "prestamo", label: "Prestar y pedir" },
  { id: "espana", label: "Desde España" },
  { id: "riesgos", label: "Riesgos" },
  { id: "preguntas", label: "Preguntas" },
  { id: "quiz", label: "Quiz" },
];

/** Millones de dólares. Anuncios oficiales de las cinco rondas. `ancho`: cifra / 59,1 × 100. */
const DINERO_QUEMA = [
  { nombre: "Ahorros anteriores", que: "Acumulados hasta septiembre de 2025", cifra: "59,1 M$", ancho: 100 },
  { nombre: "Ingresos nuevos", que: "Cuatro trimestres, desde octubre de 2025", cifra: "40,7 M$", ancho: 69 },
];

/** Parte de cada mercado en manos de una o dos carteras. Tronscan, 27-12-2026. */
const CONCENTRACION = [
  { nombre: "ETH", que: "765 M$ · una cartera", cifra: "99,9 %", ancho: 99.9 },
  { nombre: "BTC", que: "315 M$ · dos carteras", cifra: "96,3 %", ancho: 96.3 },
  { nombre: "sTRX", que: "678 M$ · dos carteras", cifra: "95,7 %", ancho: 95.7 },
  { nombre: "TRX", que: "501 M$ · dos carteras", cifra: "94,6 %", ancho: 94.6 },
];

export default async function JustPage() {
  const d = await datosDeGuia(SLUG);

  return (
    <div className="gbc-wrap">
      <GuideBreadcrumbJsonLd slug={SLUG} />
      <SiteNav {...d.nav} />

      <header className="gbc-hero">
        <h1 className="gbc-hero-title">
          Qué es JUST (JST), la criptomoneda<br />
          <span className="gbc-hero-gold">que gobierna los préstamos de TRON</span>
        </h1>
        <p className="gbc-respuesta">
          <strong>JUST es un conjunto de aplicaciones de dinero sobre la red TRON, y JST es su token de voto.</strong>{" "}
          Su pieza principal es JustLend, donde se depositan criptomonedas para cobrar intereses o pedir prestado. JST
          no reparte esos ingresos: el protocolo los usa para comprar JST y destruirlo. Y aunque cada JST es un voto,
          dos carteras han decidido todas las votaciones que hemos podido leer.
        </p>
        <p className="gbc-revisado">Revisada el <strong>27 de diciembre de 2026</strong> · Datos leídos ese día en la red TRON, en JustLend y en sus anuncios oficiales</p>
      </header>

      <GuiaIndice slug={SLUG} secciones={SECCIONES} />

      {/* ── 1 ── */}
      <GuiaSeccion
        id="que-es"
        n={1}
        color="cielo"
        rotulo="Lo básico"
        titulo="Qué es JUST y quién está detrás"
        enUnaLinea="JUST nació en 2020 en TRON alrededor de Justin Sun; su token JST está hoy a un 3,6 % de su máximo en euros, tras subir mucho en un año."
      >
        <div className="gbc-body">
          <p>
            JUST no es una red propia. Es un grupo de aplicaciones de <Termino slug="defi">finanzas descentralizadas</Termino>{" "}
            que funcionan sobre <Link href="/guias/tron">TRON</Link>, la red por la que se mueve buena parte del USDT. JST
            es su <Termino slug="token-de-gobernanza">token de gobernanza</Termino>: sirve para votar cómo funcionan esas
            aplicaciones.
          </p>
          <p>
            Empezó en abril de 2020 con USDJ, un dólar digital propio. Un mes después vendió los primeros JST en
            Poloniex, un <Termino slug="exchange">exchange</Termino>. Justin Sun, fundador de TRON, había confirmado en
            noviembre de 2019 que formaba parte del grupo que compró Poloniex. El token, la red y la plataforma de venta
            giraban alrededor de la misma persona.
          </p>
          <p>
            <strong>El vínculo sigue ahí, aunque hoy la marca hable de comunidad.</strong> Tron Inc., una empresa que
            cotiza en Estados Unidos y tiene de presidente al padre de Sun, comunicó al regulador en marzo de 2026 que
            guardaba casi todos sus TRX en JustLend: 677,6 millones.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>JST en cifras</th><th>27 de diciembre de 2026</th></tr></thead>
            <tbody>
              <tr><td><strong>Precio de 1 JST</strong></td><td>0,158 euros (0,17 dólares)</td></tr>
              <tr><td><strong><Termino slug="market-cap">Capitalización</Termino></strong></td><td>Unos 1.057 millones de euros, puesto 59</td></tr>
              <tr><td><strong><Termino slug="ath">Máximo histórico</Termino></strong></td><td>0,164 euros, el 4 de abril de 2021: hoy está un 3,6 % por debajo</td></tr>
              <tr><td><strong>Último mes y último año</strong></td><td>+17,9 % y +384 %, en euros</td></tr>
            </tbody>
          </table>
        </div>
        <GuiaNota color="amarillo">
          <div className="gbc-nota-titulo">Llegas después de la subida, no antes</div>
          <div className="gbc-nota-cuerpo">
            <p>Quien compró en el pico de abril de 2021 sigue sin recuperar su dinero casi seis años después. Quien
            compró hace un año lo ha multiplicado por casi cinco. El mismo token ha dado las dos historias, y la
            diferencia fue el precio de entrada.</p>
          </div>
        </GuiaNota>
        <p className="gbc-fuente">
          Precio, puesto y máximo: CoinGecko. Poloniex y la venta: CoinDesk, noviembre de 2019 y abril de 2020. Tron
          Inc.: su formulario S-3/A ante la SEC, 13 de marzo de 2026.
        </p>
      </GuiaSeccion>

      {/* ── 2 ── */}
      <GuiaSeccion
        id="piezas"
        n={2}
        color="lila"
        rotulo="Qué funciona hoy"
        titulo="JUST, JustLend, USDJ y USDD: qué sigue vivo y qué no"
        enUnaLinea="Hoy JUST son tres productos, JustLend, USDD y GasFree; USDJ, el dólar con el que empezó, se apagó en noviembre de 2025."
      >
        <div className="gbc-body">
          <p>
            Muchas páginas siguen contando el JUST de 2020. El 23 de octubre de 2026 el proyecto ordenó sus nombres:
            JustLend es el producto, y JUST DAO, la <Termino slug="dao">organización que vota</Termino>. Hasta entonces
            las dos cosas se llamaban JustLend DAO.
          </p>
        </div>
        <PanelDatos color="cielo" rotulo="El ecosistema en diciembre de 2026" titulo="Tres productos y un token de voto">
          <ul className="jst-piezas gbc-pasteles">
            <li>
              <h3>JustLend</h3>
              <small>Préstamos, TRX apostado y energía</small>
              <p>Depositas criptomonedas y cobras intereses, o las dejas en garantía y pides otras. También apuesta TRX por ti y alquila la energía que pagan los envíos en TRON.</p>
            </li>
            <li>
              <h3>USDD</h3>
              <small>El dólar digital actual</small>
              <p>Una <Termino slug="stablecoin">stablecoin</Termino> que, según el proyecto, está respaldada con más valor del que emite, con unos 1.480 millones de dólares en circulación. Está en TRON, Ethereum y BNB Chain.</p>
            </li>
            <li>
              <h3>GasFree</h3>
              <small>Enviar USDT sin tener TRX</small>
              <p>Paga la comisión de TRON por ti y te la cobra en la misma moneda que envías. Desde este trimestre, sus ingresos también compran JST.</p>
            </li>
            <li>
              <h3>JST</h3>
              <small>El token</small>
              <p>Un voto por unidad en JUST DAO. No es una stablecoin, no paga las comisiones de TRON y no da derecho a cobrar ingresos.</p>
            </li>
          </ul>
        </PanelDatos>
        <GuiaNota color="coral">
          <div className="gbc-nota-titulo">USDJ está cerrado: no sigas un tutorial antiguo</div>
          <div className="gbc-nota-cuerpo">
            <p>El sistema se apagó el 17 de noviembre de 2025. Quien aún tenga USDJ solo puede canjearlo a un cambio
            fijo de 1,5532 TRX, unos 0,45 dólares con el TRX de hoy. Tampoco confundas el USDD actual con USDDOLD, la
            versión antigua: JustLend le quitó todo valor como garantía el 20 de diciembre de 2026.</p>
          </div>
        </GuiaNota>
        <p className="gbc-fuente">
          Nombres y productos: anuncio de JUST DAO, 23 de octubre de 2026. Cierre de USDJ y canje: anuncios oficiales de
          2025. USDD en circulación y precio de TRX: CoinGecko.
        </p>
      </GuiaSeccion>

      {/* ── 3 ── */}
      <GuiaSeccion
        id="justlend"
        n={3}
        color="menta"
        rotulo="Por dentro"
        titulo="Cómo funciona JustLend y de dónde salen sus ingresos"
        enUnaLinea="JustLend parece un banco de préstamos, pero el 97 % de lo que ingresa viene de apostar TRX y alquilar energía."
      >
        <div className="gbc-body">
          <p>
            JustLend es un programa que guarda depósitos y presta sin empleados. Quien deposita recibe un recibo, el
            jToken, que cada día vale un poco más. Quien pide prestado deja antes un{" "}
            <Termino slug="colateral">colateral</Termino> que vale más que su deuda. El diseño viene de Compound y se
            parece mucho al de <Link href="/guias/aave">Aave</Link>.
          </p>
          <p>
            El interés lo fija la <Termino slug="tasa-de-utilizacion">tasa de utilización</Termino>, la parte del dinero
            que está prestada. Si casi nadie pide una moneda, depositarla no rinde. Por eso el USDT paga un 2,26 % y el
            ETH, un 0,00 %.
          </p>
          <h3 className="gbc-sub">El negocio de verdad: TRX apostado y energía</h3>
          <p>
            Enviar USDT por TRON gasta energía. Se consigue quemando TRX o bloqueándolo. JustLend junta el TRX de sus
            usuarios, lo bloquea y les da a cambio <strong>sTRX</strong>, una ficha de{" "}
            <Termino slug="staking-liquido">staking líquido</Termino>. Con ese TRX vota en la red, cobra el premio y
            alquila la energía a quien la necesita.
          </p>
          <p>
            El 27 de diciembre de 2026 tenía 9.879 millones de TRX así, unos 2.840 millones de dólares. El rendimiento
            base era del 2,74 % al año. JustLend se queda el 20 %, y de ahí salen casi todos sus ingresos: 37,5
            millones de dólares en un año. Los préstamos dejaron 1,3 millones.
          </p>
          <p>
            <strong>Lo que sostiene a JST no son los préstamos, sino el tráfico de USDT en TRON.</strong> Si los envíos
            se van a otra red, o si TRON vuelve a bajar el precio de la energía, el ingreso cae.
          </p>
        </div>
        <p className="gbc-fuente">
          Diseño e intereses: documentación y API oficial de JustLend. Ingresos de un año: DefiLlama, que solo tiene
          serie completa desde diciembre de 2025.
        </p>
      </GuiaSeccion>

      {/* ── 4 ── */}
      <GuiaSeccion
        id="depositos"
        n={4}
        color="amarillo"
        rotulo="Lo que hay dentro"
        titulo="Cuánto dinero hay en JustLend y de cuántas carteras es"
        enUnaLinea="JustLend guarda unos 5.480 millones de dólares, pero siete carteras ponen tres de cada cuatro dólares de su mercado de préstamos."
      >
        <div className="gbc-body">
          <p>
            DefiLlama le contaba 5.481 millones de dólares de <Termino slug="tvl">valor depositado</Termino> el 27 de
            diciembre de 2026. Algo más de la mitad es el TRX apostado. El resto está en el mercado de préstamos: unos
            2.900 millones depositados y 183 millones prestados. Solo se presta el 6,3 %.
          </p>
          <p>
            Hay algo que el total no dice. Hemos mirado quién tiene los recibos de los cinco mercados más
            grandes. En USDD la mayor cartera tiene el 18 %. En los otros cuatro pasa esto:
          </p>
        </div>
        <PanelDatos color="lila" rotulo="Parte de cada mercado" titulo="Una o dos carteras lo tienen casi todo">
          <ul className="jst-barras gbc-pasteles">
            {CONCENTRACION.map((c) => (
              <li key={c.nombre}>
                <span className="jst-barra-nombre">{c.nombre}<small>{c.que}</small></span>
                <span className="jst-barra" aria-hidden="true"><i style={{ width: `${c.ancho}%` }} /></span>
                <strong>{c.cifra}</strong>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            En total, siete carteras suman unos 2.190 millones de dólares, el 76 % del mercado. No tienen etiqueta
            pública, así que no sabemos de quién son: podrían ser empresas, plataformas que guardan dinero de clientes o
            una misma persona con varias.
          </p>
          <p>
            Para ti significa dos cosas. La cifra de miles de millones no mide cuánta gente usa JustLend. Y si una de
            esas <Termino slug="whale">ballenas</Termino> se va, el total se hunde en una tarde. Ya se mueve mucho: 9.271
            millones en diciembre de 2024, 3.716 a finales de agosto de 2026 y 5.481 hoy.
          </p>
        </div>
        <p className="gbc-fuente">
          Depósitos y préstamos: DefiLlama y API oficial de JustLend. Reparto por carteras: titulares de cada jToken en
          Tronscan y cálculo propio.
        </p>
      </GuiaSeccion>

      {/* ── Anuncio de media guía ── */}
      <GuiaAnuncio producto="portfolio" variante="compacto" estado={d.estado} />

      {/* ── 5 ── */}
      <GuiaSeccion
        id="votos"
        n={5}
        color="lila"
        rotulo="El token"
        titulo="Para qué sirve JST y quién decide las votaciones"
        enUnaLinea="Un JST es un voto, pero desde octubre de 2022 dos carteras han puesto más del 99,8 % de los votos en cada propuesta."
      >
        <div className="gbc-body">
          <p>
            Con JST se vota qué monedas acepta JustLend, cuánto se puede pedir con cada una o qué se hace con los
            ingresos. Para votar hay que bloquearlo en un contrato, que te da WJST. Luego hay unos tres días de votación
            y 48 horas de espera antes de que el cambio se aplique.
          </p>
          <p>
            Lo que JST <strong>no</strong> da también importa. No paga intereses por tenerlo, no reparte ingresos y no
            es una participación en una empresa. Puedes depositarlo en JustLend, pero rendía un 0,30 % al año.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/just/reglas-votacion-jst.webp">
          Las reglas oficiales: una propuesta necesita 600 millones de votos a favor, y para presentarla hacen falta más
          de 200 millones de WJST.
        </GuiaCaptura>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Al precio de hoy, presentar una propuesta exige unos 32 millones de euros en JST. Aprobarla, unos 95. Así que
            fuimos a la cadena a ver quién lo hace:
          </p>
        </div>
        <PanelDatos color="cielo" rotulo="31 votaciones, de octubre de 2022 a diciembre de 2026" titulo="Quién pone los votos">
          <ul className="jst-cifras gbc-pasteles">
            <li><strong>2</strong><span>carteras aportaron más del 99,8 % de los votos en todas</span></li>
            <li><strong>6</strong><span>direcciones votaron, como mucho, en una propuesta</span></li>
            <li><strong>31 de 31</strong><span>propuestas se aprobaron y se ejecutaron</span></li>
          </ul>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            La primera cartera decidió hasta noviembre de 2023, y la segunda, desde diciembre de ese año. Esta suele votar con 600.000.001 JST: el
            mínimo exacto, más uno. En la propuesta 44, del 15 de diciembre de 2026, los votos en contra
            fueron 2,2 JST.
          </p>
          <p>
            <strong>Tu voto existe, pero hoy no cambia nada.</strong> No sabemos de quién son esas dos carteras. Sí que
            CoinGecko no cuenta lo que guardan como JST en circulación, y que las dos figuran entre las mayores
            depositantes de JustLend: una en BTC y la otra en USDT.
          </p>
        </div>
        <p className="gbc-fuente">
          Votos: contrato de gobierno de JustLend en TRON, propuestas 14 a 44, lectura propia. De las 13 primeras no
          hemos podido leer el registro.
        </p>
      </GuiaSeccion>

      {/* ── 6 ── */}
      <GuiaSeccion
        id="quema"
        n={6}
        color="amarillo"
        rotulo="De dónde sale el dinero"
        titulo="La quema de JST: cuánto se ha destruido y con qué dinero"
        enUnaLinea="Se ha destruido el 19 % de los JST en un año, pero seis de cada diez dólares salieron de unos ahorros que ya se han gastado."
      >
        <div className="gbc-body">
          <p>
            Desde octubre de 2025 el protocolo usa sus ingresos para una{" "}
            <Termino slug="recompra-de-tokens">recompra</Termino>: compra JST en el mercado y lo envía a una dirección de
            la que nadie puede sacarlo. Es una <Termino slug="quema-de-tokens">quema</Termino>. Van cinco rondas, y las
            cinco están en la cadena:
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Ronda</th><th>JST destruidos</th><th>Dinero gastado</th></tr></thead>
            <tbody>
              <tr><td><strong>1.ª</strong> · octubre de 2025</td><td>559,9 millones</td><td>17,7 M$</td></tr>
              <tr><td><strong>2.ª</strong> · enero de 2026</td><td>525 millones</td><td>20,5 M$</td></tr>
              <tr><td><strong>3.ª</strong> · abril de 2026</td><td>271,3 millones</td><td>21,3 M$</td></tr>
              <tr><td><strong>4.ª</strong> · julio de 2026</td><td>248,4 millones, más 106,7 de comisiones antiguas de USDJ</td><td>20,6 M$</td></tr>
              <tr><td><strong>5.ª</strong> · octubre de 2026</td><td>170,7 millones</td><td>19,6 M$</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            En total, 1.882 millones de JST, el 19 % de los 9.900 que se crearon. Fíjate en las dos últimas columnas: con
            casi el mismo dinero, la quinta ronda quemó un tercio de lo que quemó la segunda. <strong>Cuanto más sube JST,
            menos JST se destruye.</strong>
          </p>
        </div>
        <PanelDatos color="coral" rotulo="Los 99,8 millones de dólares de las cinco rondas" titulo="La mayor parte eran ahorros">
          <ul className="jst-barras gbc-pasteles">
            {DINERO_QUEMA.map((b) => (
              <li key={b.nombre}>
                <span className="jst-barra-nombre">{b.nombre}<small>{b.que}</small></span>
                <span className="jst-barra" aria-hidden="true"><i style={{ width: `${b.ancho}%` }} /></span>
                <strong>{b.cifra}</strong>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Esos ahorros se acabaron con la quinta ronda. Lo dice el propio anuncio del 23 de octubre de 2026, que
            cambia el plan. Desde ahora pagan los ingresos nuevos de JustLend y de GasFree, y los de USDD si
            superan 10 millones de dólares y se cumplen otras condiciones. Además hay 20,34 millones de excedente, que se
            gastarán en cuatro plazos. En la <Termino slug="tesoreria">tesorería</Termino> se quedan siempre al menos 50
            millones.
          </p>
          <p>
            El ingreso nuevo de JustLend ronda los 10 millones por trimestre y viene bajando: 11 en el primero de 2026,
            10,3 en el segundo y 9,3 en el tercero. En los últimos 30 días DefiLlama contaba 2,46.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/just/propuesta-recompra-jst.webp">
          La propuesta original en el foro de JUST, de octubre de 2025: de dónde sale el dinero y cada cuánto se compra.
        </GuiaCaptura>
        <Practica titulo="¿Cuánto crece tu parte con un año de quema?">
          <GuideJustQuema />
        </Practica>
        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            Con los valores por defecto, solo ingresos nuevos y JST a 0,17 dólares, un año quema unos 218 millones de JST.
            Es el 2,7 % del total, y tu parte crecería un 2,8 %. Una bajada del precio del 2,7 % lo borra, y JST se movió más
            que eso, arriba o abajo, en 17 de los últimos 90 días.
          </p>
          <h3 className="gbc-sub">Por qué los suministros de JST no cuadran</h3>
          <p>
            CoinGecko da tres cifras, y la distancia entre ellas tiene explicación. La resta sale exacta en la cadena:
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Cifra</th><th>Millones de JST</th><th>Qué se ha restado</th></tr></thead>
            <tbody>
              <tr><td><strong>Máximo</strong></td><td>9.900</td><td>Nada: es lo que se creó</td></tr>
              <tr><td><strong>Total</strong></td><td>8.018</td><td>Lo quemado, 1.882</td></tr>
              <tr><td><strong><Termino slug="oferta-circulante">En circulación</Termino></strong></td><td>6.671</td><td>Otros 1.347 de tres carteras: la tesorería y las dos que deciden los votos</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">
          Quemas y saldos: red TRON. Dinero de cada ronda: anuncios oficiales de JustLend; la suma y el reparto son
          cálculo propio. Los anuncios no dejan capturar su web con un navegador automático.
        </p>
      </GuiaSeccion>

      {/* ── 7 ── */}
      <GuiaSeccion
        id="prestamo"
        n={7}
        color="cielo"
        rotulo="Paso a paso"
        titulo="Cómo se presta y se pide prestado en JustLend, y cómo te liquidan"
        enUnaLinea="Depositas, activas la garantía y pides; si tu valor de riesgo pasa de 100, otro paga hasta la mitad de tu deuda y se lleva un 8 % de premio."
      >
        <div className="gbc-body">
          <ol>
            <li><strong>Prepara la <Termino slug="wallet">cartera</Termino>.</strong> Hace falta una de TRON, como TronLink, con la moneda que vas a depositar y algo de TRX para las comisiones.</li>
            <li><strong>Deposita.</strong> En el mercado de préstamos eliges la moneda y firmas. Recibes jTokens: son tu recibo, no los pierdas ni los vendas.</li>
            <li><strong>Para solo prestar, ya está.</strong> Retiras cuando quieras, siempre que quede dinero sin prestar en ese mercado.</li>
            <li><strong>Para pedir, activa el depósito como garantía.</strong> Es un paso aparte. Después eliges qué pedir y cuánto.</li>
            <li><strong>Devuelve en la misma moneda que pediste</strong>, con sus intereses, y recupera la garantía.</li>
          </ol>
          <p>
            Cuenta con las comisiones. Prestar 100 USDT al 2,26 % deja 2,26 dólares en un año, y un simple envío de USDT
            sin energía ya cuesta hasta unos 1,80 euros.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Mercado</th><th>Cobras por depositar</th><th>Pagas por pedir</th><th>Cuánto cuenta como garantía</th></tr></thead>
            <tbody>
              <tr><td><strong>USDT</strong></td><td>2,26 %</td><td>3,96 %</td><td>75 %</td></tr>
              <tr><td><strong>TRX</strong></td><td>0,38 %</td><td>4,61 %</td><td>75 %</td></tr>
              <tr><td><strong>USDD</strong></td><td>0,00 %</td><td>7,00 %</td><td>85 %</td></tr>
              <tr><td><strong>JST</strong></td><td>0,30 %</td><td>4,91 %</td><td>60 %</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <h3 className="gbc-sub">Una liquidación con números</h3>
          <p>
            Depositas 1.000 dólares en TRX. Cuentan al 75 %, así que tu límite es 750. Pides 500 USDT. JustLend divide tu
            deuda entre tu límite: 500 entre 750 da un <strong>valor de riesgo de 67</strong>. A partir de 60 ya lo
            considera alto.
          </p>
          <p>
            TRX cae un 35 %. Tu depósito vale 650 dólares, el límite baja a 487,50 y el riesgo sube a 103. Al pasar de 100
            llega la <Termino slug="liquidacion">liquidación</Termino>: cualquiera puede pagar hasta la mitad de tu deuda,
            250 dólares, y llevarse 270 en TRX tuyos.
          </p>
          <p>
            Te quedan 380 dólares de garantía y 250 de deuda. <strong>Has perdido 20 dólares por la
            liquidación, además de la caída</strong>, y si TRX sigue bajando puede repetirse. Los precios los pone un{" "}
            <Termino slug="oraculo">oráculo</Termino>. JustLend ofrece avisos por
            correo, pero solo sirven si llegas a tiempo.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/just/liquidacion-justlend.webp">
          La fórmula oficial del valor de riesgo: la deuda entre el límite, por 100. Cien es el punto de liquidación.
        </GuiaCaptura>
        <GuiaNota color="menta">
          <div className="gbc-nota-titulo">Cómo no llegar ahí</div>
          <div className="gbc-nota-cuerpo">
            <p>Pide poco. Con un riesgo de 35, tu garantía tendría que caer un 65 % para que te liquidaran. Con 80, basta
            un 20 %. Si sube, deposita más o devuelve una parte: las dos cosas lo bajan al momento.</p>
          </div>
        </GuiaNota>
        <p className="gbc-fuente">
          Pasos, fórmula y premio: documentación oficial de JustLend y su contrato. Intereses y factores: API oficial, 27
          de diciembre de 2026; cambian a cada hora. Coste del envío: nuestra guía de TRON.
        </p>
      </GuiaSeccion>

      {/* ── 8 ── */}
      <GuiaSeccion
        id="espana"
        n={8}
        color="menta"
        rotulo="Si vives en España"
        titulo="JST desde España: dónde se compra y qué pide Hacienda"
        enUnaLinea="JST tiene mercado con euros en Kraken y Bit2Me, con muy poco movimiento; cada venta y cada cambio tributa."
      >
        <div className="gbc-body">
          <p>
            <strong>Comprar.</strong> El 27 de diciembre de 2026 tenían JST con euros Kraken y Bit2Me, las dos autorizadas
            bajo <Termino slug="mica">MiCA</Termino>. Bitvavo no: conoce el token, pero no tiene mercado y mantiene cerrados
            los depósitos y las retiradas.
          </p>
          <p>
            Se negocia poco. En 24 horas, Kraken movió unos 9.700 JST con euros, alrededor de 1.500 euros, en seis
            operaciones. Pon una <Termino slug="orden-limitada">orden limitada</Termino> y compara el precio con el de
            CoinGecko antes de aceptar. Si lo retiras, la red es TRON.
          </p>
          <p>
            <strong>Hacienda.</strong> Tener JST guardado no tributa, y que otros quemen los suyos tampoco. Lo que cuenta
            es esto:
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Lo que haces</th><th>Lo que ve Hacienda</th></tr></thead>
            <tbody>
              <tr><td><strong>Vendes JST por euros</strong></td><td><Termino slug="ganancia-patrimonial">Ganancia o pérdida</Termino>, con el método <Termino slug="fifo">FIFO</Termino></td></tr>
              <tr><td><strong>Cambias JST por otra moneda</strong></td><td>Una <Termino slug="permuta">permuta</Termino>: tributa como una venta</td></tr>
              <tr><td><strong>Cobras intereses en JustLend</strong></td><td><Termino slug="rendimiento-del-capital-mobiliario">Rendimiento del capital mobiliario</Termino> (consulta V0648-24)</td></tr>
              <tr><td><strong>Recibes jTokens, sTRX o WJST a cambio</strong></td><td>Sin aclarar si es una permuta. Guarda fecha y valor</td></tr>
              <tr><td><strong>Te liquidan</strong></td><td>Lo prudente es tratarlo como una venta de tu garantía</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">
          Mercados en euros: API de cada plataforma, 27 de diciembre de 2026; comprueba en la tuya que te lo ofrece. El
          cálculo completo, en la guía de{" "}
          <Link href="/guias/fiscalidad-cripto-espana">fiscalidad de las criptomonedas en España</Link>.
        </p>
      </GuiaSeccion>

      {/* ── 9 ── */}
      <GuiaSeccion
        id="riesgos"
        n={9}
        color="coral"
        rotulo="Lo que puede salir mal"
        titulo="Los riesgos de JUST y de JST"
        enUnaLinea="JST está cerca de su máximo, la quema pierde fuerza, dos carteras deciden y casi todo depende de TRON y de su entorno."
      >
        <div className="gbc-body">
          <ul>
            <li><strong>El precio.</strong> Ha subido un 384 % en un año. Hace doce meses estaba un 80 % por debajo de su máximo de 2021. Su <Termino slug="volatilidad">volatilidad</Termino> funciona en las dos direcciones.</li>
            <li><strong>La quema se debilita.</strong> Los 59,1 millones de ahorros ya se gastaron, los ingresos de JustLend llevan dos trimestres bajando y cada dólar compra menos JST que hace un año.</li>
            <li><strong>Dos carteras mandan.</strong> Pueden cambiar las reglas del protocolo, también la recompra, sin que nadie más llegue a frenarlas.</li>
            <li><strong>Siete carteras sostienen los depósitos.</strong> El 76 % del mercado de préstamos es suyo. Su salida dejaría a JustLend en otra escala.</li>
            <li><strong>Todo pasa por TRON.</strong> La red, la energía y USDD dependen del mismo entorno. Un problema en una pieza llega a las demás.</li>
            <li><strong>El programa puede fallar.</strong> JustLend cita dos <Termino slug="auditoria-de-seguridad">auditorías</Termino> y paga hasta 50.000 dólares a quien avise de un fallo. Es poco frente a los miles de millones que guarda. No hemos encontrado un robo a JustLend, y eso no garantiza el futuro.</li>
            <li><strong>Las deudas que nadie paga.</strong> En marzo de 2026 el protocolo cubrió con sus reservas 626.873 USDC antiguos de <Termino slug="deuda-incobrable">deuda incobrable</Termino>. Aquí no hay fondo de garantía de depósitos.</li>
          </ul>
        </div>
        <GuiaNota color="amarillo">
          <div className="gbc-nota-titulo">Justin Sun y la SEC: cómo terminó</div>
          <div className="gbc-nota-cuerpo">
            <p>En marzo de 2023 el regulador de Estados Unidos demandó a Sun, a la Fundación TRON y a otras dos
            entidades. El 5 de marzo de 2026 presentó un acuerdo al juez. Rainberry, una de ellas, pagaría 10 millones de
            dólares por la acusación de inflar el volumen de TRX, sin admitirla ni negarla. Las acusaciones contra Sun y las dos fundaciones se
            retiran y no se pueden repetir. El comunicado no menciona JST ni JustLend.</p>
          </div>
        </GuiaNota>
        <p className="gbc-fuente">
          Auditorías y recompensa por fallos: documentación de JustLend e Immunefi. Deuda cubierta: anuncio oficial de
          abril de 2026. SEC: comunicado LR-26496; no hemos encontrado la sentencia firmada.
        </p>
        <DisclaimerRiesgo variante="general" />
      </GuiaSeccion>

      {/* ── 10 ── */}
      <GuiaSeccion
        id="preguntas"
        n={10}
        color="cielo"
        rotulo="Dudas sueltas"
        titulo="Preguntas frecuentes sobre JUST y JST"
      >
        <div className="gbc-body jst-preguntas">
          <h3>¿JUST y JST son lo mismo?</h3>
          <p>JUST es el proyecto, con JustLend, USDD y GasFree. JST es su token, el que se compra y con el que se vota.</p>
          <h3>¿JST es una stablecoin?</h3>
          <p>No. Su precio sube y baja con el mercado. La stablecoin del ecosistema es USDD; la anterior, USDJ, está cerrada.</p>
          <h3>¿JST paga intereses o dividendos?</h3>
          <p>No. Los ingresos se usan para recomprar y quemar JST. Si lo depositas en JustLend cobras un interés de los prestatarios, un 0,30 % al año el 27 de diciembre de 2026.</p>
          <h3>¿En qué red está JST?</h3>
          <p>En TRON. Al enviarlo a tu cartera necesitas TRX, o energía, para pagar la comisión.</p>
          <h3>¿Cuándo es la próxima quema de JST?</h3>
          <p>Las anteriores cayeron en octubre, enero, abril, julio y octubre. Lo normal sería otra en enero de 2027, pero el 27 de diciembre no había fecha anunciada, y el plan nuevo habla de quemas periódicas.</p>
          <h3>¿Quién creó JUST?</h3>
          <p>Salió del entorno de TRON y de Justin Sun, que anunció él mismo la venta de 2020. Hoy firma como JUST DAO.</p>
        </div>
      </GuiaSeccion>

      {/* ── Anuncio final ── */}
      <GuiaAnuncio producto="cursos" estado={d.estado} />

      {/* ── QUIZ ── */}
      <section id="quiz" className="gbc-section">
        <div className="gbc-gc">
          <h2 className="sr-only">Comprueba lo que sabes de JUST</h2>
          {d.isRegistered ? <GuideJustQuiz /> : <GuideQuizCuenta slug={SLUG} />}
        </div>
      </section>

      <GuiaFinal slug={SLUG}>
        <GuideInteractions {...d.interacciones} />
      </GuiaFinal>

      <Footer />
    </div>
  );
}
