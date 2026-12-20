import type { Metadata } from "next";
import { Users } from "lucide-react";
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
import GuideBittensorReparto from "./GuideBittensorReparto";
import GuideBittensorQuiz from "./GuideBittensorQuiz";
import "./bittensor.css";

/**
 * Guía «Qué es Bittensor» (14-11-2026; revisada a fondo el 20-12-2026).
 * Consulta objetivo: «qué es bittensor».
 *
 * Lo que tiene y las demás en español no: una calculadora del reparto de un
 * día de emisión (propietario, mineros, validadores), la comparación entre lo
 * que vale la emisión y lo que la red ingresa por uso real, y qué supone para
 * Hacienda que hacer staking en una subred sea cambiar TAO por un token alfa.
 *
 * Al revisarla: precio y oferta de TAO, número de subredes, el reparto por
 * defecto (18/41/41), la fórmula que asigna la emisión a cada subred (cambia a
 * menudo) y la fecha estimada del segundo halving. Lo emitido se lee en la
 * cadena (SubtensorModule.TotalIssuance): CoinGecko se queda atrás. Datos y
 * fuentes: informes/guia-bittensor-hoja-de-datos.md.
 */
export const metadata: Metadata = {
  alternates: { canonical: "/guias/bittensor" },
  title: "Qué es Bittensor (TAO) y quién cobra la emisión",
  description:
    "Qué es Bittensor y cómo paga en TAO por aportar IA: subredes, mineros, dTAO y halvings, con calculadora del reparto diario y lo que pide Hacienda del staking.",
  openGraph: {
    title: "Qué es Bittensor (TAO): subredes, dTAO, halvings y quién cobra cada día",
    description:
      "Cómo funciona la red que paga por inteligencia artificial, cuánto se emite y quién se lo lleva, qué ingresa de verdad, el robo de 2024 y cómo tributan el staking y los tokens alfa en España. Con quiz.",
    type: "article",
  },
};

const SLUG = "bittensor";

const SECCIONES = [
  { id: "que-es", label: "Qué es" },
  { id: "como-funciona", label: "Cómo funciona" },
  { id: "reparto", label: "El reparto" },
  { id: "dtao", label: "dTAO y alfa" },
  { id: "tao", label: "TAO y halvings" },
  { id: "uso", label: "Uso real" },
  { id: "espana", label: "Desde España" },
  { id: "riesgos", label: "Riesgos" },
  { id: "preguntas", label: "Preguntas" },
  { id: "quiz", label: "Quiz" },
];

const PAPELES = [
  { quien: "Propietario", hace: "Crea la subred y escribe sus reglas: qué tarea se pide y cómo se puntúa.", cobra: "18 % de lo que emite su subred" },
  { quien: "Mineros", hace: "Hacen el trabajo: responden preguntas, entrenan un modelo, alquilan una GPU o predicen un precio.", cobra: "41 %, según la nota que reciben" },
  { quien: "Validadores", hace: "Ponen a prueba a los mineros y les ponen nota. Con esas notas se reparte la emisión.", cobra: "41 %, compartido con quienes delegan en ellos" },
];

export default async function BittensorPage() {
  const d = await datosDeGuia(SLUG);

  return (
    <div className="gbc-wrap">
      <GuideBreadcrumbJsonLd slug={SLUG} />
      <SiteNav {...d.nav} />

      <GuiaIndice slug={SLUG} secciones={SECCIONES} />

      <header className="gbc-hero">
        <h1 className="gbc-hero-title">
          Qué es Bittensor (TAO)<br />
          <span className="gbc-hero-gold">y quién se lleva lo que emite cada día</span>
        </h1>
        <p className="gbc-respuesta">
          <SimboloEstudio tipo="estrella" margen className="gbc-respuesta-estrella" retraso={200} />
          <strong><Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>Bittensor es una red que paga en TAO, su criptomoneda, a quien aporta inteligencia artificial
          útil.</Anotacion></strong> Se divide en <Anotacion tipo="underline" color="var(--azul)" grosor={2} retraso={1300}>más de cien subredes</Anotacion>, cada una con una tarea: responder a un chat, entrenar
          un modelo, alquilar potencia de cálculo. Unos participantes hacen el trabajo, otros lo puntúan, y la red
          reparte entre ellos <Anotacion tipo="box" color="var(--lila)" grosor={2} relleno={[1, 4]} animar={false} junta>unos 3.600 TAO</Anotacion> nuevos al día. Como Bitcoin, tiene un tope de 21 millones y{" "}
          <Termino slug="halving">halvings</Termino>.
        </p>
        <p className="gbc-revisado">Revisada el <strong>20 de diciembre de 2026</strong> · Datos leídos en la propia red y en CoinGecko ese día</p>
      </header>

      {/* ── 1 ── */}
      <GuiaSeccion
        id="que-es"
        n={1}
        color="cielo"
        rotulo="Lo básico"
        titulo="Qué es Bittensor y qué problema quiere resolver"
        enUnaLinea="Bittensor es una red que paga en TAO a quien aporta trabajo de inteligencia artificial útil, sin venta inicial ni inversores previos."
      >
          <div className="gbc-body">
            <p>
              Hoy la inteligencia artificial más potente está en manos de unas pocas empresas. Ellas eligen qué
              modelos se entrenan, quién los usa y a qué precio. Bittensor propone otra cosa: un mercado sin dueño
              en el que cualquiera con un servidor aporta trabajo de IA y cobra por él, sin pedir permiso a
              nadie.
            </p>
            <p>
              El pago no sale de un cliente que contrata, sino de la propia red. Cada 12 segundos, la{" "}
              <Termino slug="blockchain">blockchain</Termino> de Bittensor crea TAO nuevo y lo reparte entre quienes
              han hecho el trabajo más valioso. Es la misma idea que paga a un{" "}
              <Termino slug="minero">minero</Termino> de <Termino slug="bitcoin">Bitcoin</Termino>, con una
              diferencia de fondo. En Bitcoin se paga por gastar energía en un cálculo inútil; <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>en Bittensor, por
              producir algo que otro participante considera útil</Anotacion>.
            </p>
            <p>
              Detrás está la Opentensor Foundation, creada por Jacob Steeves y Ala Shaabana. La red arrancó en enero
              de 2021 sin venta inicial de tokens ni reparto previo a inversores: todo el TAO que existe ha salido de
              la emisión. Es su propia <Termino slug="capa-1">capa 1</Termino>, construida con la tecnología de
              Polkadot (Substrate), y su moneda se escribe TAO o con la letra griega τ.
            </p>
          </div>
          <div className="gbc-tabla-caja">
            <table className="gbc-tabla">
              <thead><tr><th>Bittensor en cifras</th><th>20 de diciembre de 2026</th></tr></thead>
              <tbody>
                <tr><td><strong>Precio de 1 TAO</strong></td><td>160 euros (171 dólares)</td></tr>
                <tr><td><strong><Termino slug="market-cap">Capitalización</Termino></strong></td><td>Unos 1.880 millones de euros, puesto 39</td></tr>
                <tr><td><strong><Termino slug="ath">Máximo histórico</Termino></strong></td><td>757,60 dólares, en marzo de 2024: hoy está <Anotacion tipo="circle" relleno={[4, 8]} junta retraso={300}>un 77 %</Anotacion> por debajo</td></tr>
                <tr><td><strong>TAO emitidos</strong></td><td>11,85 millones de un máximo de 21</td></tr>
                <tr><td><strong>En staking</strong></td><td>7,55 millones, el 64 % de lo emitido</td></tr>
              </tbody>
            </table>
          </div>
          <p className="gbc-fuente">Precio, capitalización y máximo: CoinGecko. TAO emitidos y en staking: la propia cadena (TotalIssuance y TotalStake). Los dos, el 20 de diciembre de 2026.</p>
          <GuiaCaptura archivo="/capturas/bittensor/documentacion-oficial-bittensor.webp">
            La documentación oficial lo resume así: subredes independientes producen «bienes digitales» (cálculo,
            inferencia, almacenamiento, predicciones) y la cadena paga en TAO según lo que aporta cada uno. Mineros
            producen, validadores puntúan y quienes hacen staking respaldan a los validadores.
          </GuiaCaptura>
          <Postit color="amarillo" giro={-2}>
            <SimboloEstudio tipo="nb" color="naranja" className="postit-esquina" retraso={400} />
            <div className="postit-titulo">En qué se parece a Render, y en qué no</div>
            <div className="postit-cuerpo">
              <p>
                Las dos se meten en el saco de «cripto e IA», pero cobran de forma opuesta. En la red de{" "}
                <Link href="/guias/render"> Render</Link> un cliente encarga un trabajo concreto, lo paga y los{" "}
                <Termino slug="nodo">nodos</Termino> que lo hacen cobran por él. En Bittensor <Anotacion tipo="underline" color="var(--coral)" grosor={2} animar={false}>la mayor parte del pago no viene de clientes: viene de la
                emisión de la red</Anotacion>. Esa diferencia explica casi todo lo bueno y lo malo que leerás abajo.
              </p>
            </div>
          </Postit>
      </GuiaSeccion>

      {/* ── 2 ── */}
      <GuiaSeccion
        id="como-funciona"
        n={2}
        color="lila"
        rotulo="Cómo funciona"
        titulo="Cómo funciona Bittensor: subredes, mineros y validadores"
        enUnaLinea="Cada subred tiene un encargo; los mineros hacen el trabajo, los validadores lo puntúan y Yuma reparte según esas notas."
      >
          <div className="gbc-body">
            <p>
              La red no hace una sola cosa. Se divide en <Termino slug="subred">subredes</Termino>, cada una con su
              número y su encargo. La 64, Chutes, sirve modelos de lenguaje a quien paga por usarlos: lo que se
              llama <Termino slug="inferencia">inferencia</Termino>. Otras entrenan modelos entre muchos ordenadores,
              predicen precios o alquilan tarjetas gráficas. Ojo: aquí <Anotacion tipo="underline" color="var(--coral)" grosor={2} retraso={300}>una subred no es una blockchain aparte</Anotacion>, como en
              Avalanche. Todas viven en la misma cadena; lo que cambia es la tarea. El 20 de diciembre de 2026, la
              propia cadena contaba 142 redes registradas, la raíz incluida, con un límite de 160.
            </p>
            <p>Dentro de cada subred hay tres papeles, y cada uno cobra una parte fija de lo que emite:</p>
          </div>
          <PanelDatos
            color="lila"
            icono={<Users size={20} strokeWidth={2.6} />}
            rotulo="Dentro de una subred"
            titulo="Tres papeles y lo que cobra cada uno"
          >
            <ul className="tao-papeles gbc-pasteles">
              {PAPELES.map((p) => (
                <li key={p.quien}>
                  <strong>{p.quien}</strong>
                  <p>{p.hace}</p>
                  <span className="tao-papel-cobra">{p.cobra}</span>
                </li>
              ))}
            </ul>
          </PanelDatos>
          <p className="gbc-fuente">
            Reparto por defecto según la documentación oficial de Bittensor (concepto «Emissions»), consultada en
            diciembre de 2026. El propietario puede moverlo dentro de unos límites: los mineros nunca bajan del 33 %.
          </p>
          <div className="gbc-body" style={{ marginTop: 24 }}>
            <p>
              <SimboloEstudio tipo="estrella" margen semilla={7} animar={false} />
              La pieza que lo une todo se llama <Anotacion tipo="circle" junta>Yuma</Anotacion>. Es el <Termino slug="mecanismo-de-consenso">mecanismo de
              consenso</Termino> de cada subred, y funciona como un tribunal de jueces. Cada{" "}
              <Termino slug="validador">validador</Termino> puntúa a los mineros. <Anotacion tipo="underline" color="var(--lila)" retraso={500}>Yuma junta esas notas, dando más
              peso a los validadores con más TAO detrás</Anotacion>, y recorta las que se apartan mucho de la mayoría. Así, un
              validador que puntúe a su amigo por encima de lo que opinan los demás no consigue nada.
            </p>
            <p>
              El cálculo se hace por <Termino slug="epoca">épocas</Termino>, de 360 bloques por defecto: unos 72
              minutos. En cada una, los mineros con peor nota pueden perder su plaza en favor de uno nuevo, después
              de un periodo de gracia. Cada subred admite 256 plazas en total, y la competencia por ellas es
              constante.
            </p>
            <p>
              Desde el 7 de octubre de 2026, con la versión 475 de la red, hay una alternativa. El propietario de una
              subred puede elegir el modo «Null»: puntúa un solo validador, el que tenga más TAO detrás, y la subred
              admite hasta 2.500 plazas. Es más simple y escala mejor, pero <Anotacion tipo="underline" color="var(--coral)" grosor={2} animar={false}>deja la nota en manos de una sola parte</Anotacion>.
            </p>
          </div>
      </GuiaSeccion>

      {/* ── 3 ── */}
      <GuiaSeccion
        id="reparto"
        n={3}
        color="amarillo"
        rotulo="Con números"
        titulo="Cuánto TAO emite Bittensor al día y cómo se reparte"
        enUnaLinea="La red emite 3.600 TAO al día; cada subred se lleva una parte según el TAO que atrae, y la reparte 18/41/41."
      >
          <div className="gbc-body">
            <p>
              Las cuentas de la emisión de Bittensor caben en tres líneas. Sale un bloque cada 12 segundos: 7.200 al
              día. Desde diciembre de 2025, cada bloque emite <Anotacion tipo="box" color="var(--lila)" grosor={2} relleno={[1, 4]} junta>0,5 TAO</Anotacion>. <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={500}>Son 3.600 TAO diarios para toda la red</Anotacion>, que se
              reparten primero entre subredes y después, dentro de cada una, entre sus tres papeles.
            </p>
            <p>
              Ejemplo. Una subred que se lleve el 2 % de la emisión recibe 72 TAO al día. Su propietario se queda
              13 TAO; los mineros, 29,5 entre todos; los validadores y quienes delegan en ellos, otros 29,5. A 160 €
              por TAO, precio del 20 de diciembre de 2026 según CoinGecko, los mineros de esa subred se reparten unos
              4.700 € diarios. Mueve los datos y mira cómo cambia con cada halving:
            </p>
          </div>

          <Practica titulo="¿Cuánto se lleva cada papel en un día?">
            <GuideBittensorReparto />
          </Practica>

          <div className="gbc-body" style={{ marginTop: 26 }}>
            <p>
              ¿Y qué decide la parte de cada subred? La demanda de su token: cuánto TAO entra a hacer staking en
              ella. La fórmula exacta cambia a menudo. En noviembre de 2025, Taoflow la ató a las entradas netas de
              TAO; en junio de 2026 se sustituyó por otra basada en el precio medio de ese token. No te quedes con un
              porcentaje concreto. Quédate con la idea: <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>las subredes compiten por atraer TAO, y la que lo consigue
              cobra más emisión</Anotacion>.
            </p>
            <p>
              <SimboloEstudio tipo="asterisco" color="cielo" margen semilla={12} animar={false} />
              Un detalle que la calculadora no puede enseñar: muchas subredes <Anotacion tipo="circle" junta animar={false}>no pagan a sus mineros</Anotacion>. A 16 de abril
              de 2026, 67 de las 128 <Termino slug="quema-de-tokens">quemaban</Termino> el 99 % o más del incentivo
              de minería, según datos de Taostats recogidos por FalconX. Con Taoflow les convenía: menos pago a
              mineros era menos venta de su token. Desde junio de 2026, quemar resta a la subred la misma parte de su
              emisión, así que esa cifra puede haber bajado.
            </p>
          </div>
      </GuiaSeccion>

      {/* ── Anuncio de media guía ── */}
      <GuiaAnuncio producto="portfolio" variante="compacto" estado={d.estado} />

      {/* ── 4 ── */}
      <GuiaSeccion
        id="dtao"
        n={4}
        color="menta"
        rotulo="El cambio de 2025"
        titulo="Qué es dTAO y qué son los tokens alfa de cada subred"
        enUnaLinea="Desde 2025 cada subred tiene su token alfa: hacer staking en ella es cambiar TAO por alfa, con su propio riesgo de precio."
      >
          <div className="gbc-body">
            <p>
              Hasta febrero de 2025, un grupo de 64 grandes validadores decidía qué parte de la emisión se llevaba
              cada subred. Era rápido y estaba muy concentrado. Dynamic TAO, abreviado dTAO, se activó el 13 de
              febrero de 2025 y le dio esa decisión al mercado.
            </p>
            <p>
              Desde entonces, cada subred tiene <Anotacion tipo="underline" color="var(--azul)" grosor={2} retraso={300}>su propio token, llamado alfa</Anotacion>, y un{" "}
              <Termino slug="liquidity-pool">fondo de liquidez</Termino> que lo cruza con TAO. Funciona como un{" "}
              <Termino slug="amm">AMM</Termino>: si entra TAO, el alfa sube de precio; si sale, baja. Cada token
              alfa tiene, como TAO, un tope de 21 millones y su propia curva de halvings.
            </p>
            <p>
              <SimboloEstudio tipo="exclamacion" color="naranja" margen semilla={9} />
              Aquí está la parte que más confunde. Hacer <Termino slug="staking">staking</Termino> en una subred ya
              no es «bloquear TAO»: <Anotacion tipo="underline" color="var(--lila)" retraso={400}>es cambiarlo por el alfa de esa subred, al precio del fondo en ese momento</Anotacion>. Al
              salir, el cambio se deshace al precio de entonces. <Anotacion tipo="underline" color="var(--coral)" grosor={2} animar={false}>Puedes recuperar más TAO del que pusiste o bastante
              menos</Anotacion>, y en un fondo pequeño el <Termino slug="slippage">slippage</Termino> de una operación grande se
              nota.
            </p>
          </div>
          <div className="gbc-tabla-caja">
            <table className="gbc-tabla">
              <thead><tr><th></th><th>Staking en el root (subred 0)</th><th>Staking en una subred</th></tr></thead>
              <tbody>
                <tr><td><strong>Qué tienes</strong></td><td>TAO, sin cambiarlo</td><td>El token alfa de esa subred</td></tr>
                <tr><td><strong>Qué cobras</strong></td><td>Una parte de lo que cobran los validadores en todas las subredes</td><td>Una parte de la emisión de esa subred</td></tr>
                <tr><td><strong>De qué depende lo que recuperas</strong></td><td>Del precio de TAO</td><td>Del precio de TAO y, además, del de ese alfa</td></tr>
                <tr><td><strong>Cuánto TAO había así</strong></td><td>49,6 % del total</td><td>21,3 % del total</td></tr>
              </tbody>
            </table>
          </div>
          <p className="gbc-fuente">
            Última fila: datos a 1 de mayo de 2026, informe «State of Bittensor» de FalconX y SubnetStats. Entre
            las dos, cerca del 70 % de todo el TAO estaba en staking.
          </p>
          <div className="gbc-body" style={{ marginTop: 24 }}>
            <p>
              En los dos casos no lo haces tú solo: lo delegas en un validador, que cobra una comisión antes de
              pagarte. Esa <Termino slug="delegacion">delegación</Termino> no le da tus monedas: tu TAO o tu alfa
              siguen en tu <Termino slug="wallet">cartera</Termino>, y puedes moverlos a otro validador cuando quieras.
            </p>
          </div>
      </GuiaSeccion>

      {/* ── 5 ── */}
      <GuiaSeccion
        id="tao"
        n={5}
        color="cielo"
        rotulo="La moneda"
        titulo="TAO: 21 millones, halvings y cuándo llega el próximo"
        enUnaLinea="TAO tiene un tope de 21 millones y halvings por cantidad emitida; el primero fue en diciembre de 2025 y el segundo llegará hacia 2030."
      >
          <div className="gbc-body">
            <p>
              TAO copia el calendario de Bitcoin con un matiz. <Anotacion tipo="underline" color="var(--lila)" retraso={300}>El halving no se
              activa por número de bloques, sino por cantidad emitida</Anotacion>: <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} animar={false}>cada vez que se emite la mitad de lo que
              queda hasta 21 millones, la emisión por bloque se parte por dos</Anotacion>.
            </p>
          </div>
          <div className="gbc-tabla-caja">
            <table className="gbc-tabla">
              <thead><tr><th>Tramo</th><th>Se activa al llegar a</th><th>TAO por bloque</th><th>TAO al día</th><th>Cuándo</th></tr></thead>
              <tbody>
                <tr><td><strong>Inicio</strong></td><td>0</td><td>1</td><td>7.200</td><td>Enero de 2021</td></tr>
                <tr><td><SimboloEstudio tipo="estrella" className="tao-tabla-estrella" semilla={8} animar={false} /><strong>1.er halving</strong></td><td>10,5 millones</td><td>0,5</td><td>3.600</td><td>15 de diciembre de 2025</td></tr>
                <tr><td><strong>2.º halving</strong></td><td>15,75 millones</td><td>0,25</td><td>1.800</td><td>Hacia finales de 2029 o 2030 (estimación)</td></tr>
                <tr><td><strong>3.er halving</strong></td><td>18,375 millones</td><td>0,125</td><td>900</td><td>Años después</td></tr>
              </tbody>
            </table>
          </div>
          <p className="gbc-fuente">
            Umbrales y emisión: documentación oficial de Bittensor y Taostats. Fecha del primer halving, en el
            bloque 7.103.976: KuCoin, comprobado en la propia cadena. La del segundo es una cuenta propia,
            explicada debajo.
          </p>
          <div className="gbc-body" style={{ marginTop: 24 }}>
            <p>
              Hay un detalle que retrasa los halvings. El TAO que se paga por inscribirse en una subred, y parte de las
              comisiones, se «recicla»: se resta de lo emitido y vuelve a estar pendiente de emitir. Por eso la
              documentación oficial avisa de que el reciclaje retrasa los halvings.
            </p>
            <p>
              En la práctica, de momento, apenas se nota. El 20 de diciembre de 2026 se habían emitido 11.852.204
              TAO, según la propia cadena: 125.000 más que el 14 de noviembre, unos 3.480 al día de media. La{" "}
              <Termino slug="oferta-circulante">oferta circulante</Termino> que publica CoinGecko va por detrás. A ese
              ritmo, faltan 3,9 millones para el segundo umbral: unos 1.120 días. De ahí sale el «hacia finales de
              2029 o 2030», que se retrasará si el reciclaje crece.
            </p>
            <p>
              Desde el 16 de diciembre hay, además, una quema. La versión 508 de la red añadió una tasa sobre los
              fondos de liquidez de las subredes que <Anotacion tipo="underline" color="var(--menta)" grosor={2} retraso={200}>retira TAO y alfa de esos fondos y los destruye</Anotacion>. La Opentensor
              Foundation calcula que son unos 1.000 TAO al día, de modo que la oferta neta crecería unos 2.600 al día en
              lugar de 3.600. Es una estimación del proyecto. Y no adelanta los halvings: el contador de lo emitido,
              que es el que los activa, no la descuenta.
            </p>
            <p>
              ¿Y el precio? <Anotacion tipo="underline" color="var(--coral)" retraso={300}>El halving no lo sube por sí solo.</Anotacion> El día del primero, TAO <Anotacion tipo="box" color="var(--lila)" grosor={2} relleno={[1, 4]} animar={false} junta>cayó un 8 %</Anotacion>, según Forklog. Su
              máximo histórico sigue siendo el de marzo de 2024, 757,60 dólares; el 20 de diciembre de 2026 cotizaba a
              170,73 dólares, unos 160 €, con una capitalización de unos 2.000 millones de dólares, según CoinGecko.
            </p>
            <p>
              Para comprarlo, TAO cotiza en <Termino slug="exchange">exchanges</Termino> grandes como Binance o
              Kraken, que tiene par directo con el euro. Para hacer staking tienes que sacarlo a una cartera que
              admita la red de Bittensor: dejarlo en el exchange es dejarlo en manos de otro.
            </p>
            <p>
              Otra novedad de diciembre afecta a la seguridad. El 17 de diciembre de 2026, las claves con las que los
              validadores producen y cierran bloques pasaron a{" "}
              <Termino slug="criptografia-poscuantica">firmas poscuánticas</Termino>, y la red puede activar en
              minutos un interruptor de emergencia para proteger el resto de cuentas. <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} animar={false}>Quien tiene TAO no tiene que
              hacer nada.</Anotacion>
            </p>
          </div>
          <GuiaCaptura archivo="/capturas/bittensor/theblock-firmas-poscuanticas.webp">
            El titular de The Block del 18 de diciembre de 2026: los validadores de Bittensor pasan a firmas
            poscuánticas, con un interruptor de emergencia que se activaría en menos de cinco minutos.
          </GuiaCaptura>
          <div className="gbc-body">
          </div>
      </GuiaSeccion>

      {/* ── 6 ── */}
      <GuiaSeccion
        id="uso"
        n={6}
        color="lila"
        rotulo="La pregunta incómoda"
        titulo="¿Quién usa Bittensor de verdad? La emisión frente a los ingresos"
        enUnaLinea="La emisión vale unas catorce veces lo que la red cobra en comisiones: hoy a los mineros les paga sobre todo el TAO nuevo."
      >
          <div className="gbc-body">
            <p>
              <Anotacion tipo="bracket" lados="left" color="var(--azul)" relleno={[2, 6, 2, 6]} iteraciones={1}>
                Para saber si Bittensor funciona hay que separar dos dineros. Uno es la emisión: TAO nuevo que la red
                crea y reparte. El otro, lo que pagan clientes de fuera por usar lo que producen las subredes. El
                primero lo garantiza el protocolo. El segundo es el que demostraría que la red vale algo por sí misma.
              </Anotacion>
            </p>
          </div>
          <div className="tao-balanza">
            <div>
              <span>Lo que se emite</span>
              <strong>≈ 210 M€ al año</strong>
              <p>3.600 TAO al día × 365 días × 160 €. Valor de la emisión a precio del 20 de diciembre de 2026.</p>
            </div>
            <div className="tao-balanza-otro">
              <span>Lo que ingresa la red</span>
              <strong>≈ 15 M€ al año</strong>
              <p>Más de 17 millones de dólares anualizados en comisiones de registro y de transacción, según Artemis, recogido por FalconX en mayo de 2026.</p>
            </div>
          </div>
          <div className="gbc-body" style={{ marginTop: 26 }}>
            <p>
              Con esas dos cifras, la emisión vale <Anotacion tipo="circle" junta>unas catorce veces</Anotacion> lo que la red cobra en comisiones. No miden
              exactamente lo mismo. La emisión va al precio de hoy, y una parte ni se paga: se quema. Las comisiones
              son de primavera, y los ingresos de cada subred por sus servicios van aparte; algunas los usan para
              recomprar su propio token. Pero el orden de magnitud es claro. <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={400}>Hoy a los mineros de Bittensor les paga,
              sobre todo, la emisión.</Anotacion>
            </p>
            <p>
              Hay uso real, y conviene no negarlo. Chutes anunció en noviembre de 2025 que había superado el millón de
              dólares de ingresos en 90 días, con más de 10.000 diarios. Sus modelos se ofrecen a través de
              OpenRouter, un mercado de modelos que usan programadores de todo el mundo. Templar entrenaba modelos repartidos
              entre ordenadores de desconocidos, hasta que su equipo se marchó en abril de 2026. Pero el interés está
              muy concentrado: a 1 de mayo de 2026, <Anotacion tipo="underline" color="var(--coral)" grosor={2} animar={false}>solo 9 subredes tenían más de 1.000 cuentas comprando o vendiendo
              su token en una semana</Anotacion>, según FalconX.
            </p>
          </div>
          <GuiaCaptura archivo="/capturas/bittensor/falconx-estado-bittensor.webp">
            El informe «State of Bittensor» de FalconX, del 13 de mayo de 2026, del que salen los datos de uso de esta
            sección: 128 subredes entonces, el halving, los tokens de cada subred y la salida de Covenant.
          </GuiaCaptura>
          <div className="gbc-body">
            <p>
              Es el mismo dilema que en la red de <Link href="/guias/render">Render</Link>, más acusado. Una
              criptomoneda que paga por trabajo útil necesita, tarde o temprano, que alguien de fuera quiera comprar
              ese trabajo. Si no llega, la emisión se reparte entre los mismos que la cobran. Y una red que verifica
              humanos, como la de <Link href="/guias/worldcoin">Worldcoin</Link>, tampoco escapa: el token solo
              aguanta si hay demanda fuera de él.
            </p>
          </div>
      </GuiaSeccion>

      {/* ── 7 ── */}
      <GuiaSeccion
        id="espana"
        n={7}
        color="amarillo"
        rotulo="Desde España"
        titulo="Staking de TAO y tokens alfa: qué pide Hacienda"
        enUnaLinea="Cobrar staking tributa al recibirlo, y pasar TAO a una subred es una permuta con su ganancia o pérdida, según la lectura prudente de las reglas generales."
      >
          <div className="gbc-body">
            <p>
              <SimboloEstudio tipo="exclamacion" color="coral" margen semilla={14} animar={false} />
              Ninguna norma española habla de Bittensor, y la Dirección General de Tributos no ha resuelto ninguna
              consulta sobre sus tokens alfa. Así que <Anotacion tipo="underline" color="var(--coral)" grosor={2} animar={false}>lo que sigue no es un criterio oficial</Anotacion>: es la lectura
              prudente de la academia, aplicando las reglas generales. El problema es que <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>dTAO convierte en
              operaciones sujetas cosas que parecen simples gestiones de staking</Anotacion>.
            </p>
          </div>
          <div className="gbc-tabla-caja">
            <table className="gbc-tabla">
              <thead><tr><th>Lo que haces</th><th>Qué es para Hacienda</th><th>Cómo se calcula</th></tr></thead>
              <tbody>
                <tr><td><strong>Cobrar recompensas de staking</strong>, en TAO o en alfa</td><td>Rendimiento del capital mobiliario, en la base del ahorro</td><td>Valor en euros el día que las recibes, aunque no vendas</td></tr>
                <tr><td><strong>Pasar TAO a una subred</strong></td><td><Anotacion tipo="box" color="var(--lila)" grosor={2} relleno={[1, 4]} animar={false} junta>Permuta</Anotacion>: cambias TAO por otro criptoactivo</td><td>Ganancia o pérdida entre lo que te costó el TAO y lo que valía al cambiarlo</td></tr>
                <tr><td><strong>Sacar alfa de una subred</strong></td><td>Otra permuta, ahora de alfa a TAO</td><td>Lo mismo, con el coste de ese alfa</td></tr>
                <tr><td><strong>Mover tu delegación en el root</strong></td><td>Sin cambio de moneda: no parece haber permuta</td><td>Nada que declarar por el movimiento</td></tr>
              </tbody>
            </table>
          </div>
          <p className="gbc-fuente">
            Criterios: consulta vinculante V1766-22 de la DGT sobre el staking, y artículo 37.1.h de la Ley 35/2006
            del IRPF sobre las permutas. La aplicación a los tokens alfa es interpretación de la academia: no hay
            consulta específica a diciembre de 2026.
          </p>
          <div className="gbc-body" style={{ marginTop: 24 }}>
            <p>
              Un ejemplo. Compraste 10 TAO a 200 € y hoy valen 250 €. Los pasas a una subred: con ese criterio, <Anotacion tipo="underline" color="var(--lila)" retraso={300}>tienes una
              ganancia de 500 € que declarar, aunque no hayas tocado un euro</Anotacion>. Si ese alfa luego cae a la mitad, la pérdida existe,
              pero solo cuenta cuando lo cambies de vuelta. Y cada recompensa que cobres se suma aparte, a precio del
              día.
            </p>
            <p>
              Con decenas de recompensas al día, llevar la cuenta a mano es imposible. Exploradores como Taostats
              permiten descargar tu historial; guárdalo cada año. El método para ordenar compras y ventas, el{" "}
              <Termino slug="fifo">FIFO</Termino>, y los tramos que pagarás están en la guía de{" "}
              <Link href="/guias/fiscalidad-cripto-espana"> fiscalidad de las criptomonedas en España</Link>.
            </p>
          </div>
      </GuiaSeccion>

      {/* ── 8 ── */}
      <GuiaSeccion
        id="riesgos"
        n={8}
        color="coral"
        rotulo="Lo que puede salir mal"
        titulo="Los riesgos de Bittensor, con fechas"
        enUnaLinea="Un robo en 2024 paró la red, la salida de Covenant hundió el precio y la emisión sigue pagando más que los clientes."
      >
          <div className="gbc-body">
            <p>
              Bittensor ya ha tenido sus sustos, y conviene conocerlos antes de comprar un solo TAO. El más serio
              fue en julio de 2024.
            </p>
          </div>
          <Postit color="coral" giro={1.5}>
            <SimboloEstudio tipo="exclamacion" color="coral" className="postit-esquina" retraso={400} />
            <div className="postit-titulo">El robo de julio de 2024, y por qué se paró la red</div>
            <div className="postit-cuerpo">
              <p>
                El 2 de julio de 2024 se robaron unos 32.000 TAO, cerca de 8 millones de dólares, de carteras de
                usuarios. La blockchain no se rompió. <Anotacion tipo="underline" color="var(--lila)" grosor={2} animar={false}>Alguien subió al repositorio público de Python una versión falsa
                de la librería de Bittensor, la 6.12.2.</Anotacion> Llevaba un <Termino slug="malware">malware</Termino> que
                enviaba la <Termino slug="clave-privada">clave privada</Termino> de quien la usaba a un servidor del
                atacante.
              </p>
              <p>
                Unos 35 minutos después del primer robo, la Opentensor Foundation puso a los validadores en «modo
                seguro» y la red dejó de procesar transferencias. Dos días después seguía sin hacerlo. Cortó el robo,
                pero también demostró que un grupo pequeño podía detener la cadena. Fuente: informe posterior de la fundación,
                recogido por The Block el 4 de julio de 2024.
              </p>
            </div>
          </Postit>
          <div className="gbc-body" style={{ marginTop: 24 }}>
            <Llave color="coral">
            <ul>
              <li><strong>Concentración.</strong> En abril de 2026 Covenant, el equipo detrás de tres de las quince mayores subredes, se marchó y cerró sus subredes. Sus alfas cayeron hasta un 40 % al instante y <Anotacion tipo="underline" color="var(--coral)" grosor={2} retraso={300}>TAO, un 24 % en horas</Anotacion>, según FalconX. El modo Null, además, deja la nota de una subred en manos de un solo validador.</li>
              <li><strong>Gobernanza poco clara.</strong> Covenant alegó que el cofundador Jacob Steeves seguía mandando de hecho tras dejar la dirección de la fundación en febrero de 2026; él lo negó. Las reglas de la <Termino slug="gobernanza">gobernanza</Termino> cambian a menudo, con varias versiones de la red en una sola semana.</li>
              <li><strong>Emisión sin clientes.</strong> Si los ingresos reales no crecen, la red reparte TAO nuevo entre quienes lo venden para pagar sus servidores. Es presión vendedora diaria.</li>
              <li><strong>Doble riesgo en las subredes.</strong> El alfa suma su propia <Termino slug="volatilidad">volatilidad</Termino> a la de TAO, y en fondos pequeños la <Termino slug="liquidez">liquidez</Termino> es escasa: en mayo de 2026 solo cuatro aguantaban una compra de un millón de dólares sin que su precio se moviera más de un 2 %.</li>
              <li><strong>Tu propia seguridad.</strong> El robo de 2024 entró por el ordenador del usuario. <Anotacion tipo="underline" color="var(--menta)" retraso={500}>Instala software solo desde la fuente oficial</Anotacion> y no guardes claves sin cifrar.</li>
            </ul>
            </Llave>
          </div>
          <DisclaimerRiesgo variante="general" />
      </GuiaSeccion>

      {/* ── 9 ── */}
      <GuiaSeccion
        id="preguntas"
        n={9}
        color="menta"
        rotulo="Dudas sueltas"
        titulo="Preguntas frecuentes sobre Bittensor"
      >
        <div className="gbc-body tao-preguntas">
          <h3>¿Bittensor y TAO son lo mismo?</h3>
          <p>Bittensor es la red; TAO, su moneda. Con ella se paga a quien aporta trabajo de inteligencia artificial y se hace staking.</p>
          <h3>¿Cuántos TAO hay?</h3>
          <p>Como máximo 21 millones. El 20 de diciembre de 2026 se habían emitido 11,85 millones, según la propia cadena, y salen unos 3.600 al día.</p>
          <h3>¿Cuándo es el próximo halving de Bittensor?</h3>
          <p>Cuando se emitan 15,75 millones de TAO. Al ritmo actual, hacia finales de 2029 o en 2030.</p>
          <h3>¿Qué son los tokens alfa?</h3>
          <p>El token propio de cada subred desde febrero de 2025. Hacer staking en una subred es cambiar TAO por su alfa, al precio de su fondo.</p>
          <h3>¿Cuánto paga Bittensor en comisiones de verdad?</h3>
          <p>Unos 17 millones de dólares al año, según Artemis en mayo de 2026. La emisión vale unas catorce veces más.</p>
          <h3>¿Tengo que hacer algo por las firmas poscuánticas?</h3>
          <p>No. El cambio del 17 de diciembre de 2026 afecta a las claves de los validadores. Si un día se activa la protección de emergencia, la red explicará cómo migrar tu cuenta.</p>
        </div>
      </GuiaSeccion>

      {/* ── Anuncio final ── */}
      <GuiaAnuncio producto="cursos" estado={d.estado} />

      {/* ── QUIZ ── */}
      <section id="quiz" className="gbc-section">
        <div className="gbc-gc">
          <h2 className="sr-only">Comprueba lo que sabes de Bittensor</h2>
          {d.isRegistered ? <GuideBittensorQuiz /> : <GuideQuizCuenta slug={SLUG} />}
        </div>
      </section>

      <GuiaFinal slug={SLUG}>
        <GuideInteractions {...d.interacciones} />
      </GuiaFinal>

      <Footer />
    </div>
  );
}
