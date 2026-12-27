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
import GuideSkyConversor from "./GuideSkyConversor";
import GuideSkyQuiz from "./GuideSkyQuiz";
import "./sky.css";

/**
 * Guía «Qué es Sky (SKY), antes Maker» (27-12-2026).
 * Consulta objetivo: «qué es sky».
 *
 * La consulta es ambigua (también es una televisión y una palabra inglesa): el
 * H1 y la primera frase dicen que se habla de la criptomoneda, antes Maker.
 * Quien llega suele tener MKR: por eso el cambio va en el segundo apartado.
 *
 * Lo que tiene y las demás no: la penalización de hoy leída en el contrato, con
 * conversor; el respaldo de USDS por partes; lo que pasó con stUSDS en
 * noviembre de 2026; y cuánto pesa cada delegado en las votaciones.
 *
 * LO QUE CADUCA, y de dónde sale cada cifra (todo leído el 27-12-2026; el
 * detalle, en informes/guia-sky-hoja-de-datos.md):
 *  · Penalización (sube hacia marzo de 2027) y MKR sin convertir: contrato
 *    0xA1Ea1bA18E88C381C724a75F23a130420C403f9a.
 *  · Moneda en circulación, respaldo, reservas, rendimientos, staking,
 *    delegados y reparto de ingresos: financial.skyeco.com.
 *  · Precio, puesto y máximo: CoinGecko.
 *  · Disponibilidad en exchanges: Kraken, Bitvavo y Bit2Me; Coinbase, por prensa.
 *  · stUSDS y Christensen: comunicado del 30-11-2026 y prensa del 3-12-2026.
 * Al revisarla se cambian también ESCALONES y el precio de GuideSkyConversor y
 * el quiz.
 */
export const metadata = metadatosGuia("sky", {
  alternates: { canonical: "/guias/sky" },
  title: "Qué es Sky (SKY), antes Maker: MKR, DAI y USDS",
  description:
    "Qué es Sky, el antiguo MakerDAO: qué hacer si tienes MKR y cuánto pierdes por esperar, qué respalda USDS y DAI, de dónde sale el rendimiento y sus riesgos.",
  openGraph: {
    title: "Qué es Sky (SKY), antes Maker: qué hacer con tus MKR y tus DAI",
    description:
      "La penalización de hoy por cambiar MKR a SKY, con conversor; qué hay detrás de USDS y DAI, quién manda en las votaciones y lo que pasó en noviembre de 2026. Con quiz.",
    type: "article",
  },
});

const SLUG = "sky";

const SECCIONES = [
  { id: "que-es", label: "Qué es" },
  { id: "mkr", label: "Tengo MKR" },
  { id: "como-funciona", label: "Cómo funciona" },
  { id: "monedas", label: "DAI, USDS y sUSDS" },
  { id: "respaldo", label: "Qué los respalda" },
  { id: "ahorro", label: "El rendimiento" },
  { id: "moneda", label: "La moneda SKY" },
  { id: "espana", label: "Desde España" },
  { id: "riesgos", label: "Riesgos" },
  { id: "preguntas", label: "Preguntas" },
  { id: "quiz", label: "Quiz" },
];

/** Respaldo de USDS y DAI. financial.skyeco.com, 27-12-2026. `ancho`: el porcentaje sobre el mayor (60). */
const RESPALDO = [
  { nombre: "Stablecoins", que: "Sobre todo USDC", cifra: "60 %", ancho: 100 },
  { nombre: "Préstamos en DeFi", que: "Con garantía en cripto", cifra: "17 %", ancho: 28 },
  { nombre: "Préstamos privados", que: "Pactados fuera de la cadena", cifra: "8 %", ancho: 13 },
  { nombre: "Deuda de empresas", que: "Con la nota más alta, AAA", cifra: "6 %", ancho: 10 },
  { nombre: "Otros", que: "Cuatro partidas menores", cifra: "8 %", ancho: 13 },
];

/** Voto delegado. financial.skyeco.com, 27-12-2026. `ancho`: cifra / 54,7 × 100. */
const DELEGADOS = [
  { nombre: "0x11a1…10b5", que: "Dirección sin nombre publicado", cifra: "54,7 %", ancho: 100 },
  { nombre: "Tango", que: "Delegado reconocido", cifra: "24,5 %", ancho: 45 },
  { nombre: "Cloaky", que: "Delegado reconocido", cifra: "9,6 %", ancho: 18 },
  { nombre: "Los demás", que: "54 delegados con SKY", cifra: "11,2 %", ancho: 20 },
];

export default async function SkyPage() {
  const d = await datosDeGuia(SLUG);

  return (
    <div className="gbc-wrap">
      <GuideBreadcrumbJsonLd slug={SLUG} />
      <SiteNav {...d.nav} />

      <header className="gbc-hero">
        <h1 className="gbc-hero-title">
          Qué es Sky (SKY), la criptomoneda<br />
          <span className="gbc-hero-gold">que antes se llamaba Maker</span>
        </h1>
        <p className="gbc-respuesta">
          <strong>Sky es el nuevo nombre de MakerDAO, el proyecto que creó el dólar digital DAI.</strong> Emite dos monedas
          que siguen al dólar, DAI y USDS, y otra para votar, SKY, que sustituye a MKR. Si aún tienes MKR, puedes cambiarlos,
          pero esperar cuesta: hoy pierdes un 6 %, y sube un punto cada tres meses. Con DAI no hay prisa: sigue funcionando
          y se cambia uno a uno por USDS.
        </p>
        <p className="gbc-revisado">Revisada el <strong>27 de diciembre de 2026</strong> · Penalización leída ese día en el contrato</p>
      </header>

      <GuiaIndice slug={SLUG} secciones={SECCIONES} />

      {/* ── 1 ── */}
      <GuiaSeccion
        id="que-es"
        n={1}
        color="cielo"
        rotulo="Lo básico"
        titulo="Qué es Sky y por qué ya no se llama Maker"
        enUnaLinea="Sky es Maker con otro nombre: MKR pasó a ser SKY, y DAI tiene un hermano nuevo, USDS."
      >
        <div className="gbc-body">
          <p>
            Maker nació en 2014 sobre <Link href="/guias/ethereum">Ethereum</Link>, de la mano de Rune Christensen, su
            cofundador. Su idea era un dólar digital sin banco detrás. Quien quisiera crearlo dejaba criptomonedas en
            garantía, y un programa vigilaba que siempre hubiera de sobra. Así salió DAI en 2017.
          </p>
          <p>
            Es una de las piezas clásicas de las <Termino slug="defi">finanzas descentralizadas</Termino>. No la dirige una
            empresa: las reglas las votan los dueños de su moneda, en una <Termino slug="dao">DAO</Termino>.
          </p>
          <p>
            En 2024 se rebautizó como Sky y estrenó monedas. El cambio gustó poco a parte de la comunidad, y en noviembre se
            votó si volver al nombre antiguo. Ganó Sky con casi el 80 %, aunque cuatro participantes sumaron casi todos esos
            votos.
          </p>
        </div>
        <PanelDatos color="cielo" rotulo="Quién es quién" titulo="Tres nombres viejos, tres nuevos">
          <ul className="sky-fichas gbc-pasteles">
            <li><small>El proyecto</small><h3>MakerDAO → Sky</h3><p>El mismo sistema y la misma historia. Verás los dos nombres mezclados en muchas webs.</p></li>
            <li><small>La moneda para votar</small><h3>MKR → SKY</h3><p>1 MKR equivale a 24.000 SKY, antes de la penalización por llegar tarde. MKR ya no vota.</p></li>
            <li><small>El dólar digital</small><h3>DAI + USDS</h3><p>USDS no sustituye a DAI a la fuerza. Conviven y se cambian uno a uno, sin penalización.</p></li>
          </ul>
        </PanelDatos>
        <p className="gbc-fuente">
          Origen y votación de la marca: The Block, 7 de noviembre de 2024. Fecha de DAI y nombres: sky.money.
        </p>
      </GuiaSeccion>

      {/* ── 2 ── */}
      <GuiaSeccion
        id="mkr"
        n={2}
        color="lila"
        rotulo="Lo más urgente"
        titulo="Tengo MKR: ¿qué hago?"
        enUnaLinea="Si quieres seguir dentro, cambia tus MKR en la web oficial; no hay fecha límite, pero cada trimestre de espera cuesta un 1 %."
      >
        <div className="gbc-body">
          <p>
            Tus MKR no han desaparecido ni caducan. Pero ya no votan ni cobran nada, y el cambio empeora con el tiempo. El
            punto de partida es fijo: 1 MKR vale 24.000 SKY. A eso se le resta una penalización por llegar tarde.
          </p>
          <p>
            <strong>El 27 de diciembre de 2026 es del 6 %</strong>, así que recibes 22.560 SKY por cada MKR, unos 932 €. A
            este ritmo, el 7 % llegaría hacia marzo de 2027.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Desde</th><th>Penalización</th><th>SKY por cada MKR</th></tr></thead>
            <tbody>
              <tr><td><strong>22 de septiembre de 2025</strong></td><td>1 %</td><td>23.760</td></tr>
              <tr><td><strong>15 de diciembre de 2025</strong></td><td>2 %</td><td>23.520</td></tr>
              <tr><td><strong>14 de marzo de 2026</strong></td><td>3 %</td><td>23.280</td></tr>
              <tr><td><strong>8 de junio de 2026</strong></td><td>4 %</td><td>23.040</td></tr>
              <tr><td><strong>13 de septiembre de 2026</strong></td><td>5 %</td><td>22.800</td></tr>
              <tr><td><strong>9 de diciembre de 2026 (hoy)</strong></td><td>6 %</td><td>22.560</td></tr>
              <tr><td><strong>Hacia marzo de 2027</strong></td><td>7 %, si se aprueba</td><td>22.320</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body">
          <p>
            El plan es llegar al 100 % en 25 años. Cada subida pasa por una votación, así que puede retrasarse, cambiar o
            anularse. No cuentes con ello: las seis previstas hasta hoy se han aplicado.
          </p>
        </div>

        <Practica titulo="¿Cuántos SKY te dan por tus MKR?">
          <GuideSkyConversor />
        </Practica>

        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            <strong>Un ejemplo.</strong> Con 2 MKR hoy recibes 45.120 SKY, unos 1.863 €. La penalización se queda 2.880 SKY,
            unos 119 €. Si esperas a que llegue al 10 %, pierdes otros 1.920 SKY: unos 79 € al precio de hoy.
          </p>
        </div>

        <PanelDatos color="lila" rotulo="Paso a paso" titulo="Cómo se cambian, sin sustos">
          <ol className="sky-pasos gbc-pasteles">
            <li><h3>Mira dónde están</h3><p>En tu <Termino slug="wallet">cartera</Termino>, en un exchange o en el antiguo contrato de votos de Maker. Si es lo último, sácalos primero en vote.makerdao.com.</p></li>
            <li><h3>Si están en un exchange, pregunta</h3><p>Kraken los convirtió sola en septiembre de 2025, sin penalización. Otros, como CoinJar, pidieron retirarlos y hacer el cambio a mano.</p></li>
            <li><h3>Ten un poco de ETH</h3><p>El cambio es una operación en Ethereum y pagas el <Termino slug="gas">gas</Termino>. El 27 de diciembre eran céntimos.</p></li>
            <li><h3>Escribe la dirección tú</h3><p>upgrademkrtosky.sky.money lleva a la aplicación oficial, app.sky.money. No entres desde un anuncio ni desde un mensaje.</p></li>
            <li><h3>Autoriza solo lo que vas a cambiar</h3><p>Primero das <Termino slug="aprobacion-de-token">permiso</Termino> al contrato y después conviertes. Prueba antes con una cantidad pequeña.</p></li>
            <li><h3>Comprueba lo recibido</h3><p>MKR por 24.000, menos el 6 %. El cambio no tiene vuelta: no podrás pasar de SKY a MKR por esta vía.</p></li>
          </ol>
        </PanelDatos>

        <GuiaCaptura archivo="/capturas/sky/penalizacion.webp">
          La página oficial explica la «Delayed Upgrade Penalty»: un 1 % más cada tres meses, hasta el 100 % en 25 años.
        </GuiaCaptura>

        <GuiaNota color="coral">
          <div className="gbc-nota-titulo">Cuidado con las webs falsas de «migración»</div>
          <div className="gbc-nota-cuerpo">
            <p>Un cambio obligatorio con penalización es el gancho perfecto para un <Termino slug="phishing">engaño</Termino>.
            Nadie de Sky te va a escribir para ayudarte. El cambio nunca pide tus palabras secretas, y el contrato oficial es <strong className="sky-contrato">0xA1Ea1bA18E88C381C724a75F23a130420C403f9a</strong>. Compruébalo entero en tu cartera antes de firmar: los estafadores crean direcciones que empiezan y acaban igual.</p>
          </div>
        </GuiaNota>

        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            <strong>¿Y vender los MKR sin cambiarlos?</strong> Se puede, pero no te libras de la penalización: el mercado ya
            la descuenta. El 27 de diciembre un MKR se pagaba a unos 935 €, lo mismo que valían 22.560 SKY. Y casi no se
            negocia: unos 15.000 € en todo el día, frente a los 6 millones de euros que movió SKY.
          </p>
          <p>Quedaban unos 79.600 MKR sin convertir. Si los tuyos están entre ellos, no eres un caso raro.</p>
        </div>
        <GuiaCaptura archivo="/capturas/sky/votacion.webp">
          La votación que subió la penalización al 6 %: aprobada el 7 de diciembre de 2026 y aplicada el 9.
        </GuiaCaptura>
        <p className="gbc-fuente">
          Penalización, cambio y MKR pendientes: contrato en Ethereum, lectura propia, 27 de diciembre de 2026. Fechas: portal
          de votaciones de Sky y Ethereum. Precios y volumen: CoinGecko, con SKY a 0,0413 €. Exchanges: avisos de Kraken y CoinJar.
        </p>
      </GuiaSeccion>

      {/* ── 3 ── */}
      <GuiaSeccion
        id="como-funciona"
        n={3}
        color="menta"
        rotulo="Por dentro"
        titulo="Cómo funciona Sky: de dónde salen los dólares"
        enUnaLinea="Nadie imprime USDS porque sí: cada uno entra a cambio de USDC o de un préstamo con algo detrás."
      >
        <div className="gbc-body">
          <p>
            DAI y USDS son <Termino slug="stablecoin">stablecoins</Termino>: monedas pensadas para valer siempre un dólar. Se
            crean de dos maneras.
          </p>
          <p>
            <strong>Cambiando otro dólar digital.</strong> Entregas 100 USDC y recibes 100 USDS. También al revés, y sin
            comisión. Ese mostrador se llama PSM y es lo que mantiene el precio pegado al dólar. Si USDS baja a 0,99, alguien
            lo compra barato, lo cambia por un USDC entero y se queda la diferencia.
          </p>
          <p>
            <strong>Con un préstamo.</strong> Es el método original. Dejas una <Termino slug="colateral">garantía</Termino> que
            vale más que lo que pides. Un ejemplo: con 200 € en ether sacas 100 € en DAI. Si el ether cae demasiado, el sistema{" "}
            <Termino slug="liquidacion">vende la garantía</Termino> y cobra. El precio se lo da un{" "}
            <Termino slug="oraculo">oráculo</Termino>, el tipo de servicio que explicamos en la guía de{" "}
            <Link href="/guias/chainlink">Chainlink</Link>.
          </p>
          <p>
            Ese préstamo directo ya es historia: Sky lleva desde noviembre de 2026 sin admitir deuda nueva con ether. Hoy
            presta al por mayor a unas pocas empresas asociadas, que buscan dónde colocar el dinero. Las llama «Stars» o
            «Primes», y le pagan por usarlo.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Quién</th><th>Cuánto le ha dejado Sky</th><th>Parte del total</th></tr></thead>
            <tbody>
              <tr><td><strong>Spark</strong></td><td>2.220 millones de dólares</td><td>54 %</td></tr>
              <tr><td><strong>Grove</strong></td><td>1.630 millones</td><td>40 %</td></tr>
              <tr><td><strong>Obex</strong></td><td>229 millones</td><td>6 %</td></tr>
              <tr><td><strong>Osero</strong></td><td>50 millones</td><td>1 %</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body">
          <p>
            Es como un banco central que ya no atiende en ventanilla. Si quieres pedir prestado con tus criptomonedas, el
            sitio ya no es Sky, sino un mercado como el de <Link href="/guias/aave">Aave</Link>.
          </p>
        </div>
        <p className="gbc-fuente">
          Reparto entre empresas: panel financiero de Sky, 27 de diciembre de 2026; los porcentajes están redondeados. Comisión
          del PSM y límites de deuda: contratos en Ethereum.
        </p>
      </GuiaSeccion>

      <GuiaAnuncio producto="portfolio" variante="compacto" estado={d.estado} />

      {/* ── 4 ── */}
      <GuiaSeccion
        id="monedas"
        n={4}
        color="amarillo"
        rotulo="No las confundas"
        titulo="DAI, USDS, sUSDS y stUSDS: en qué se diferencian"
        enUnaLinea="DAI y USDS son dólares; sUSDS es USDS en una hucha con rendimiento, y stUSDS es un préstamo con más riesgo."
      >
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Moneda</th><th>Qué es</th><th>Rendimiento</th></tr></thead>
            <tbody>
              <tr><td><strong>DAI</strong></td><td>El dólar original de Maker</td><td>Ninguno por tenerlo; 1,25 % si lo depositas en su ahorro</td></tr>
              <tr><td><strong>USDS</strong></td><td>El dólar nuevo de Sky</td><td>Ninguno por tenerlo</td></tr>
              <tr><td><strong>sUSDS</strong></td><td>USDS depositados en el ahorro de Sky</td><td>3,8 % anual, variable</td></tr>
              <tr><td><strong>stUSDS</strong></td><td>USDS prestados a quien deja SKY en garantía</td><td>14,7 % anual, con un riesgo muy distinto</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body">
          <p>
            <strong>¿Tienes que pasar de DAI a USDS?</strong> No. Salen del mismo sistema y comparten respaldo. Cambiarlos es
            gratis, salvo el gas, y puedes volver atrás. La razón para hacerlo es práctica: Sky pone lo nuevo en USDS, y el
            ahorro de DAI paga menos.
          </p>
          <p>
            <strong>¿Te pueden congelar los USDS?</strong> USDC y USDT permiten a su emisor bloquear una dirección. DAI no. Con USDS
            hubo polémica en 2024, porque se dijo que esa función podría llegar. Miramos su código el 27 de diciembre: hoy no
            la tiene. La diferencia con DAI es que el <Termino slug="contrato-actualizable">contrato de USDS se puede
            cambiar</Termino> con una votación. Que hoy no exista no garantiza que no exista mañana.
          </p>
        </div>
        <GuiaNota>
          <div className="gbc-nota-titulo">El eslabón que sí se puede congelar</div>
          <div className="gbc-nota-cuerpo">
            <p>Buena parte de lo que hay detrás de USDS y DAI son USDC, y Circle, su emisor, sí puede bloquearlos. Tu DAI no se
            congela, pero lo que lo respalda podría.</p>
          </div>
        </GuiaNota>
        <p className="gbc-fuente">
          Rendimientos: contratos y panel de Sky, 27 de diciembre de 2026. Código de USDS: contrato en Ethereum, lectura propia.
          Polémica de 2024: Decrypt.
        </p>
      </GuiaSeccion>

      {/* ── 5 ── */}
      <GuiaSeccion
        id="respaldo"
        n={5}
        color="cielo"
        rotulo="Lo que hay detrás"
        titulo="Qué respalda USDS y DAI"
        enUnaLinea="Seis de cada diez dólares del respaldo son otras stablecoins; el colchón propio de Sky es fino, un 1,3 %."
      >
        <div className="gbc-body">
          <p>
            Entre las dos monedas circulan unos 7.640 millones de dólares, según el panel del propio proyecto. Esto es lo que
            hay al otro lado:
          </p>
        </div>
        <PanelDatos color="cielo" rotulo="El respaldo, por partes" titulo="El 60 % son otras stablecoins">
          <ul className="sky-barras gbc-pasteles">
            {RESPALDO.map((r) => (
              <li key={r.nombre}>
                <span className="sky-barra-nombre">{r.nombre}<small>{r.que}</small></span>
                <span className="sky-barra" aria-hidden="true"><i style={{ width: `${r.ancho}%` }} /></span>
                <strong>{r.cifra}</strong>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            <strong>Lo bueno:</strong> los USDC se pueden devolver al momento, y el 27 de diciembre había unos 3.760 millones en
            el mostrador. Es dinero listo para quien quiera salir.
          </p>
          <p>
            <strong>Lo que hay que saber:</strong> aquel dólar respaldado por ether es hoy, sobre todo, un dólar respaldado
            por otro dólar digital. Hereda sus problemas. El resto son préstamos, y un préstamo puede salir mal.
          </p>
          <p>
            Para esos golpes hay unas reservas de 102 millones de dólares, 1,3 dólares por cada 100 en circulación. El
            objetivo es llegar a 150 millones. Es el punto débil que señalan las agencias: S&amp;P le puso un B− en agosto de
            2025, y Moody’s, un B3 en octubre de 2026. Las dos están seis escalones por debajo del «grado de
            inversión», el aprobado de estas agencias.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/sky/panel.webp">
          El panel financiero de Sky: 7.640 millones en circulación y 102 millones en reservas. Arriba avisa de que stUSDS
          va aparte de USDS.
        </GuiaCaptura>
        <p className="gbc-fuente">
          Respaldo, circulación y reservas: panel financiero de Sky, 27 de diciembre de 2026; los porcentajes están redondeados y
          no suman 100 justos. USDC en el PSM: Ethereum. Notas: S&amp;P Global y comunicado de Sky Frontier Foundation, 7 de
          octubre de 2026.
        </p>
      </GuiaSeccion>

      {/* ── 6 ── */}
      <GuiaSeccion
        id="ahorro"
        n={6}
        color="lila"
        rotulo="De dónde sale"
        titulo="El 3,8 % de sUSDS: quién lo paga"
        enUnaLinea="El rendimiento sale de lo que gana Sky, lo fija una votación y no lo garantiza nadie."
      >
        <div className="gbc-body">
          <p>
            Metes USDS en el ahorro de Sky y recibes sUSDS, que cada día valen un poco más. No hay plazo ni comisión de
            entrada o salida. El 27 de diciembre había 3.370 millones de dólares dentro, y pagaba un 3,8 % al{" "}
            <Termino slug="apy">año</Termino>.
          </p>
          <p>
            El dinero sale de los intereses que Sky cobra a Spark, Grove y compañía, y de lo que rinde el resto del respaldo.
            Una parte se la queda; otra la reparte. No es una cuenta de banco: no hay fondo de garantía, y una
            votación puede bajar el porcentaje.
          </p>
          <p>
            <strong>Con números.</strong> 1.000 dólares al 3,8 % dan 38 al año. Si vives en euros, falta lo importante: si el
            dólar cae un 5 % frente al euro, esos 38 se quedan en una pérdida de unos 14. El cambio de divisa pesa más que el
            rendimiento.
          </p>
        </div>
        <GuiaNota color="coral">
          <div className="gbc-nota-titulo">sUSDS y stUSDS solo se parecen en el nombre</div>
          <div className="gbc-nota-cuerpo">
            <p>stUSDS presta tu dinero a quien deja SKY como garantía. Paga más porque arriesgas más: si casi todo está
            prestado, no puedes salir. Pasó en noviembre de 2026, y lo contamos en los riesgos.</p>
          </div>
        </GuiaNota>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Hay otros dólares con rendimiento, y cada uno lo saca de un sitio distinto. USDe, por ejemplo, vive del mercado de
            derivados: lo explicamos en la guía de <Link href="/guias/ethena">Ethena</Link>.
          </p>
        </div>
        <p className="gbc-fuente">
          Tipo y depósitos: contrato de sUSDS y panel de Sky, 27 de diciembre de 2026. Origen del rendimiento: sky.money. El
          ejemplo del dólar es un supuesto, no una previsión.
        </p>
      </GuiaSeccion>

      {/* ── 7 ── */}
      <GuiaSeccion
        id="moneda"
        n={7}
        color="menta"
        rotulo="La criptomoneda"
        titulo="La moneda SKY: qué da y qué la mueve"
        enUnaLinea="SKY da voto y una parte de los ingresos a quien la bloquea; vale lo que gane el sistema, y ha caído un 57 % desde su máximo."
      >
        <div className="gbc-body">
          <p>
            SKY es un <Termino slug="token-de-gobernanza">token de gobernanza</Termino>. No vale un dólar ni lo intenta: sube y
            baja como cualquier otra. El 27 de diciembre costaba 0,0413 € y era la 63.ª por{" "}
            <Termino slug="market-cap">capitalización</Termino>, con 953 millones de euros. Está un 57 % por debajo de su máximo,
            0,0957 € el 4 de diciembre de 2024.
          </p>
          <p>
            Circulan unos 23.100 millones, y por eso el precio parece tan bajo: que cueste cuatro céntimos no la hace barata.
            La creación de SKY nuevos está desactivada.
          </p>
          <p>
            <strong>Cómo se reparte lo que gana Sky.</strong> Cada mes se hacen cuentas. En el último ciclo publicado el ingreso
            neto fue de 20,3 millones de dólares, y se dividió así:
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Destino</th><th>Parte</th><th>Dólares</th></tr></thead>
            <tbody>
              <tr><td><strong>Seguridad y mantenimiento</strong></td><td>20 %</td><td>4,06 millones</td></tr>
              <tr><td><strong>Reservas</strong>, mientras no lleguen al mínimo</td><td>40 %</td><td>8,11 millones</td></tr>
              <tr><td><strong>Quien hace staking</strong>, mitad en USDS y mitad en SKY comprados en el mercado</td><td>36 %</td><td>7,30 millones</td></tr>
              <tr><td><strong>Comprar SKY y destruirlos</strong></td><td>4 %</td><td>0,81 millones</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body">
          <p>
            <strong>El staking.</strong> Aquí <Termino slug="staking">staking</Termino> no es validar una red: es bloquear SKY
            para votar y cobrar. Eliges cobrar en USDS, que rendía un 8,99 % anual, o en SKY, un 6,75 %. No hay
            plazo ni comisión de salida. Unos 17.300 millones de SKY están ahí, tres de cada cuatro.
          </p>
          <p>
            Ese porcentaje no compensa una caída. En los últimos 30 días SKY bajó un 13 %: más de lo que el staking paga en
            un año. Y depende de los ingresos: si Sky gana menos, cobras menos.
          </p>
          <p>
            También se <Termino slug="quema-de-tokens">queman</Termino> monedas. El 25 de diciembre se destruyeron 134,9 millones
            de SKY. Suena a mucho, pero es el 0,6 % del total.
          </p>
        </div>
        <p className="gbc-fuente">
          Precio, puesto, máximo y variación en euros: CoinGecko. Reparto, staking y rendimientos: panel financiero de Sky, 27 de
          diciembre de 2026. Quema: votación ejecutada el 25 de diciembre.
        </p>
      </GuiaSeccion>

      {/* ── 8 ── */}
      <GuiaSeccion
        id="espana"
        n={8}
        color="amarillo"
        rotulo="Si vives en España"
        titulo="Sky desde España: dónde se compra y qué ve Hacienda"
        enUnaLinea="SKY se compra con euros sin problema; DAI y USDS se han ido de varios exchanges europeos, y pasar de MKR a SKY puede tributar."
      >
        <div className="gbc-body">
          <p>
            El 27 de diciembre de 2026 ofrecían SKY con euros Kraken, Bitvavo y Bit2Me. Sacarla de Bitvavo costaba 23 SKY, algo
            menos de un euro, y solo por Ethereum.
          </p>
          <p>
            <strong>DAI y USDS son otra historia.</strong> La ley europea, <Termino slug="mica">MiCA</Termino>, exige que quien
            emite un dólar digital tenga licencia. Detrás de DAI y USDS no hay una empresa autorizada, así que los{" "}
            <Termino slug="exchange">exchanges</Termino> los van retirando:
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Plataforma</th><th>Qué hizo en Europa</th></tr></thead>
            <tbody>
              <tr><td><strong>Kraken</strong></td><td>Retiró DAI y pasó a USDC lo que quedaba desde el 22 de mayo de 2025</td></tr>
              <tr><td><strong>Coinbase</strong></td><td>Restringió DAI en 2024 y después USDS; dio hasta el 30 de octubre de 2026 para sacarlos, según la prensa</td></tr>
              <tr><td><strong>Bitvavo</strong></td><td>No ofrece ninguno de los dos</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body">
          <p>
            Tenerlos en tu propia cartera sigue siendo posible. Lo que se complica es entrar y salir a euros: normalmente
            pasarás antes por USDC o por ether.
          </p>
          <p><strong>Hacienda.</strong> Guardar no tributa. Esto sí puede hacerlo:</p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Lo que haces</th><th>Lo que ve Hacienda</th></tr></thead>
            <tbody>
              <tr><td><strong>Cambias MKR por SKY</strong></td><td>En un caso parecido vio una <Termino slug="permuta">permuta</Termino> (consulta V2513-25)</td></tr>
              <tr><td><strong>Cambias DAI por USDS</strong></td><td>Son dos monedas distintas: con el mismo criterio, una permuta, casi sin ganancia</td></tr>
              <tr><td><strong>Cobras el staking</strong></td><td><Termino slug="rendimiento-del-capital-mobiliario">Rendimiento del capital mobiliario</Termino> por su valor ese día (criterio de la V1766-22)</td></tr>
              <tr><td><strong>Ganas con sUSDS</strong></td><td>No conocemos una consulta que lo aclare. Guarda fechas y valores</td></tr>
              <tr><td><strong>Vendes por euros</strong></td><td><Termino slug="ganancia-patrimonial">Ganancia o pérdida</Termino>, con el método <Termino slug="fifo">FIFO</Termino></td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body">
          <p>
            <strong>Con números.</strong> Compraste 1 MKR por 1.500 €. Lo cambias por 22.560 SKY, que ese día valen 932 €. Con el
            criterio de la permuta, ese año declaras una pérdida de 568 €, y tus SKY pasan a tener un coste de 932 €.
          </p>
          <p>
            La V2513-25 no habla de MKR, y no conocemos una que lo haga. Si la cantidad es grande, consúltalo antes de
            declarar.
          </p>
        </div>
        <p className="gbc-fuente">
          Mercados: API de Kraken y Bitvavo y web de Bit2Me, 27 de diciembre de 2026. Retirada de DAI: Kraken. Coinbase:
          Unchained, octubre de 2026. El método completo, en la guía de{" "}
          <Link href="/guias/fiscalidad-cripto-espana">fiscalidad de las criptomonedas en España</Link>.
        </p>
      </GuiaSeccion>

      {/* ── 9 ── */}
      <GuiaSeccion
        id="riesgos"
        n={9}
        color="coral"
        rotulo="Lo que puede salir mal"
        titulo="Los riesgos de Sky, con lo que ya ha pasado"
        enUnaLinea="El dólar de Sky ha aguantado varios sustos; los puntos débiles son el voto en pocas manos, el colchón fino y depender de USDC."
      >
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Cuándo</th><th>Qué pasó</th><th>Qué enseña</th></tr></thead>
            <tbody>
              <tr><td><strong>Marzo de 2020</strong></td><td>El ether cayó un 43 % en un día. Hubo 1.462 subastas en las que alguien se llevó la garantía casi gratis: unos 8,3 millones de dólares</td><td>Se crearon MKR nuevos para tapar el agujero, de más de 4 millones. Se votó no compensar a los afectados</td></tr>
              <tr><td><strong>Marzo de 2023</strong></td><td>USDC perdió el dólar un fin de semana y DAI cayó con él, hasta unos 0,89</td><td>Si tu respaldo es USDC, sus problemas son tuyos</td></tr>
              <tr><td><strong>Noviembre de 2026</strong></td><td>En un solo día se cambiaron más de 2.000 millones de USDS por USDC</td><td>El cambio uno a uno aguantó. Quedaron al menos 800 millones en el mostrador</td></tr>
              <tr><td><strong>Noviembre de 2026</strong></td><td>Los depositantes de stUSDS se quedaron unas tres semanas sin poder retirar</td><td>Un rendimiento alto puede ser una puerta cerrada</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body">
          <h3 className="gbc-sub">Lo que pasó en noviembre de 2026</h3>
          <p>
            <strong>La salida de los 2.000 millones.</strong> Fue el 19 de noviembre, el día en que CoinDesk publicó que por el
            PSM habían pasado 518 millones de dólares ligados a actividades ilícitas en cinco años. Sky lo discute: su asesora de
            riesgos dice que es menos del 0,06 % de lo que se movió. No hay una sentencia que lo dé por probado.
          </p>
          <p>
            <strong>El bloqueo de stUSDS.</strong> Una empresa de Rune Christensen debía cerca de la mitad de lo que el
            fondo tenía prestado, con sus SKY como garantía. Con todo prestado, nadie podía salir. El 30 de noviembre, un grupo liderado por
            Galaxy Digital compró 3.200 millones de SKY por unos 103 millones de dólares, y con eso se pagó la mayor parte de la
            deuda. Las retiradas se reabrieron. Christensen dimitió como director de la fundación el 3 de diciembre y sigue de
            asesor.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/sky/galaxy.webp">
          El comunicado de la compra. Esos SKY, cerca del 14 % del total, están bloqueados hasta el 31 de agosto de 2027. Desde
          entonces irán saliendo poco a poco.
        </GuiaCaptura>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <h3 className="gbc-sub">Quién manda de verdad</h3>
          <p>
            Sky se gobierna votando, pero cada SKY es un voto. El 27 de diciembre había 10.200 millones delegados, y así se
            repartían:
          </p>
        </div>
        <PanelDatos color="coral" rotulo="El voto delegado" titulo="Dos delegados suman el 79 %">
          <ul className="sky-barras gbc-pasteles">
            {DELEGADOS.map((r) => (
              <li key={r.nombre}>
                <span className="sky-barra-nombre">{r.nombre}<small>{r.que}</small></span>
                <span className="sky-barra" aria-hidden="true"><i style={{ width: `${r.ancho}%` }} /></span>
                <strong>{r.cifra}</strong>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            El primero no estaba hace un mes, y el panel no dice quién es. Esos votos deciden el rendimiento, los límites de
            deuda, la penalización de MKR y si se cambia el código de USDS.
          </p>
          <p>Quedan tres riesgos más:</p>
          <ul>
            <li><strong>Los préstamos.</strong> Cerca de un tercio del respaldo está prestado o en deuda de empresas. Si algo no se cobra, responden primero las reservas, y son pequeñas.</li>
            <li><strong>Los contratos.</strong> El sistema lleva años funcionando, pero un fallo en un <Termino slug="smart-contract">contrato inteligente</Termino> no tiene a quién reclamar.</li>
            <li><strong>El precio de SKY.</strong> La <Termino slug="volatilidad">volatilidad</Termino> es la de cualquier <Termino slug="altcoin">altcoin</Termino>. En un año ha perdido un 21,8 % en euros.</li>
          </ul>
        </div>
        <p className="gbc-fuente">
          2020: Glassnode, y Whiterabbit a través de ForkLog; votación, Decrypt. 2023: precio de DefiLlama, 11 de marzo.
          Noviembre de 2026: CoinDesk, comunicados de Sky Frontier Foundation del 20 y del 30, y 99Bitcoins. Delegados: panel
          financiero de Sky, 27 de diciembre de 2026.
        </p>
        <DisclaimerRiesgo variante="general" />
      </GuiaSeccion>

      {/* ── 10 ── */}
      <GuiaSeccion
        id="preguntas"
        n={10}
        color="cielo"
        rotulo="Dudas sueltas"
        titulo="Preguntas frecuentes sobre Sky"
      >
        <div className="gbc-body sky-preguntas">
          <h3>¿Sky y Maker son lo mismo?</h3>
          <p>Sí. MakerDAO cambió de nombre en 2024. El sistema de fondo es el mismo; cambiaron la marca y la moneda para votar, y se añadió USDS.</p>
          <h3>¿Hay fecha límite para cambiar MKR a SKY?</h3>
          <p>No. Lo que hay es una penalización que crece: 6 % hoy y un punto más cada tres meses, hasta llegar al 100 % en 25 años.</p>
          <h3>¿Puedo volver de SKY a MKR?</h3>
          <p>No. El contrato oficial solo funciona en un sentido.</p>
          <h3>¿DAI va a desaparecer?</h3>
          <p>No hay una fecha para retirarlo. El 27 de diciembre seguía funcionando y cambiándose uno a uno por USDS. En los exchanges europeos, en cambio, cada vez es más difícil encontrarlo.</p>
          <h3>¿USDS es seguro?</h3>
          <p>Ha mantenido el dólar incluso en noviembre de 2026, con más de 2.000 millones saliendo en un día. Pero no tiene seguro público, depende en buena parte de USDC y su colchón es del 1,3 %.</p>
          <h3>¿Sky tiene algo que ver con la televisión Sky?</h3>
          <p>No. Solo comparten el nombre.</p>
        </div>
      </GuiaSeccion>

      <GuiaAnuncio producto="cursos" estado={d.estado} />

      <section id="quiz" className="gbc-section">
        <div className="gbc-gc">
          <h2 className="sr-only">Quiz: comprueba lo que has aprendido sobre Sky</h2>
          {d.isRegistered ? <GuideSkyQuiz /> : <GuideQuizCuenta slug={SLUG} />}
        </div>
      </section>

      <GuiaFinal slug={SLUG}>
        <GuideInteractions {...d.interacciones} />
      </GuiaFinal>

      <Footer />
    </div>
  );
}
