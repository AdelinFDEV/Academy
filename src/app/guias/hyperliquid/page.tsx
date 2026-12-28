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
import GuiaNota from "@/components/guias/GuiaNota";
import { datosDeGuia } from "@/lib/guiaDatos";
import GuideHyperliquidOrderBook from "./GuideHyperliquidOrderBook";
import GuideHyperliquidQuiz from "./GuideHyperliquidQuiz";
import "./hyperliquid.css";

/**
 * Guía «Qué es Hyperliquid», rehecha el 28-12-2026. Consulta objetivo: «qué es
 * hyperliquid»; detrás, si es seguro, si se puede usar en España, cómo se
 * deposita y se retira, y en qué se diferencia de Aster, Lighter y Binance.
 *
 * Es un exchange de futuros con apalancamiento y sin licencia: la guía explica,
 * no anima a operar.
 *
 * LO QUE CADUCA, y de dónde sale cada cifra (todo leído el 28-12-2026; el
 * detalle, en informes/guia-hyperliquid-hoja-de-datos.md):
 *  · Validadores, HYPE delegado, mercados, HLP y fondo de asistencia: API
 *    pública de Hyperliquid (api.hyperliquid.xyz/info).
 *  · Comisiones, staking, depósitos, retiradas y liquidación: su documentación.
 *  · Países y licencias: sus condiciones de uso, versión del 15-06-2026.
 *  · Precio, capitalización y máximos: CoinGecko, en euros.
 *  · Ingresos e interés abierto de Hyperliquid, Aster y Lighter: DefiLlama.
 *  · Reguladores: ESMA (24-02-2026), CNMV (BOE), SFC de Hong Kong y MAS de
 *    Singapur, en sus webs. El aviso de la FCA británica, por la prensa: su
 *    página no respondía ese día.
 * Al revisarla se cambia también el quiz.
 */
export const metadata = metadatosGuia("hyperliquid", {
  alternates: { canonical: "/guias/hyperliquid" },
  title: "Qué es Hyperliquid: ¿es seguro y legal?",
  description:
    "Qué es Hyperliquid y cómo funciona: comisiones, cómo se deposita y se retira, si se puede usar en España, qué hace el token HYPE y qué riesgos tiene.",
  openGraph: {
    title: "Qué es Hyperliquid: comisiones, España y riesgos",
    description:
      "El exchange de futuros sin empresa que lo custodie: quién lo controla de verdad, qué cobra, qué dicen los reguladores y qué pasó con JELLY. Con simulador y quiz.",
    type: "article",
  },
});

const SLUG = "hyperliquid";

const SECCIONES = [
  { id: "que-es", label: "Qué es" },
  { id: "como-funciona", label: "Cómo funciona" },
  { id: "comisiones", label: "Comisiones" },
  { id: "depositar", label: "Depositar y retirar" },
  { id: "espana", label: "¿Es legal en España?" },
  { id: "comparativa", label: "Frente a Aster y otros" },
  { id: "hype", label: "El token HYPE" },
  { id: "hlp", label: "El fondo HLP" },
  { id: "riesgos", label: "¿Es seguro?" },
  { id: "preguntas", label: "Preguntas" },
  { id: "quiz", label: "Quiz" },
];

/** Reparto de HYPE anunciado por la Hyper Foundation el 29-11-2024. */
const REPARTO = [
  { nombre: "Emisiones futuras y comunidad", cifra: "38,9 %", ancho: 100 },
  { nombre: "Airdrop de noviembre de 2024", cifra: "31,0 %", ancho: 79.7 },
  { nombre: "Equipo", cifra: "23,8 %", ancho: 61.2 },
  { nombre: "Hyper Foundation", cifra: "6,0 %", ancho: 15.4 },
  { nombre: "Ayudas y otros", cifra: "0,3 %", ancho: 0.8 },
];

/**
 * Cuánto tiene que caer el precio para liquidar una compra de BTC. Cálculo
 * propio: garantía de mantenimiento del 1,25 % (la mitad de la inicial al
 * máximo de 40x), sin contar comisiones ni financiación.
 * caída = 1 − (1 − 1/x) / (1 − 0,0125).
 */
const LIQUIDACION = [
  { nombre: "3x", nota: "300 € mueven 900 €", cifra: "−32,5 %", ancho: 100 },
  { nombre: "5x", nota: "300 € mueven 1.500 €", cifra: "−19,0 %", ancho: 58.5 },
  { nombre: "10x", nota: "300 € mueven 3.000 €", cifra: "−8,9 %", ancho: 27.4 },
  { nombre: "20x", nota: "300 € mueven 6.000 €", cifra: "−3,8 %", ancho: 11.7 },
  { nombre: "40x", nota: "300 € mueven 12.000 €", cifra: "−1,3 %", ancho: 4 },
];

function Barras({ filas }: { filas: { nombre: string; nota?: string; cifra: string; ancho: number }[] }) {
  return (
    <ul className="hl-barras gbc-pasteles">
      {filas.map((f) => (
        <li key={f.nombre}>
          <span className="hl-barra-nombre">{f.nombre}{f.nota && <small>{f.nota}</small>}</span>
          <span className="hl-barra" aria-hidden="true"><i style={{ width: `${f.ancho}%` }} /></span>
          <strong>{f.cifra}</strong>
        </li>
      ))}
    </ul>
  );
}

export default async function HyperliquidPage() {
  const d = await datosDeGuia(SLUG);

  return (
    <div className="gbc-wrap">
      <GuideBreadcrumbJsonLd slug={SLUG} />
      <SiteNav {...d.nav} />

      <header className="gbc-hero">
        <h1 className="gbc-hero-title">
          Qué es Hyperliquid<br />
          <span className="gbc-hero-gold">y qué riesgos tiene usarlo</span>
        </h1>
        <p className="gbc-respuesta">
          <strong>Hyperliquid es un exchange de futuros de criptomonedas que funciona sobre su propia blockchain.</strong>{" "}
          Se entra con una cartera o un correo, sin enviar el DNI. Casi todo lo que se opera ahí son contratos con
          apalancamiento, donde se puede perder todo lo depositado en minutos. No tiene licencia en ningún país, tampoco
          en España.
        </p>
        <p className="gbc-revisado">Revisada el <strong>28 de diciembre de 2026</strong> · Datos leídos ese día en la propia red, su documentación y sus condiciones de uso</p>
      </header>

      <GuiaIndice slug={SLUG} secciones={SECCIONES} />

      {/* ── 1 ── */}
      <GuiaSeccion
        id="que-es"
        n={1}
        color="cielo"
        rotulo="Lo básico"
        titulo="Qué es Hyperliquid y para qué sirve"
        enUnaLinea="Hyperliquid es un mercado de futuros perpetuos que no gestiona una empresa con tu cuenta, sino una red de 27 validadores."
      >
        <div className="gbc-body">
          <p>
            Hyperliquid es un <Termino slug="dex">DEX</Termino>, un exchange descentralizado. Su producto principal son
            los <Termino slug="contrato-perpetuo">contratos perpetuos</Termino>: apuestas sobre el precio de una moneda,
            al alza o a la baja, sin fecha de fin. Con ellos no compras la moneda. Y se usan con{" "}
            <Termino slug="apalancamiento">apalancamiento</Termino>, es decir, moviendo más dinero del que pones.
          </p>
          <p>
            También tiene mercado al contado, donde sí compras el token, y una zona de aplicaciones llamada HyperEVM.
            Otras empresas pueden abrir en él sus propios mercados, por ejemplo sobre acciones o materias primas.
          </p>
          <p>
            Lo creó Hyperliquid Labs, con Jeff Yan al frente. El equipo dice que se financió solo, sin fondos de inversión.
            Su moneda es HYPE.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Hyperliquid en cifras</th><th>28 de diciembre de 2026</th></tr></thead>
            <tbody>
              <tr><td><strong>Mercados de perpetuos propios</strong></td><td>177</td></tr>
              <tr><td><strong><Termino slug="interes-abierto">Dinero en contratos abiertos</Termino></strong></td><td>Unos 5.600 millones de dólares</td></tr>
              <tr><td><strong>Apalancamiento máximo</strong></td><td>40x en Bitcoin. En casi la mitad de los mercados, 3x</td></tr>
              <tr><td><strong>Comisiones cobradas en un año</strong></td><td>932 millones de dólares</td></tr>
              <tr><td><strong><Termino slug="market-cap">Capitalización</Termino> de HYPE</strong></td><td>14.877 millones de euros, puesto 10</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">Mercados y apalancamiento: API de Hyperliquid. Contratos abiertos y comisiones: DefiLlama. Capitalización: CoinGecko.</p>
      </GuiaSeccion>

      {/* ── 2 ── */}
      <GuiaSeccion
        id="como-funciona"
        n={2}
        color="lila"
        rotulo="Por dentro"
        titulo="Cómo funciona Hyperliquid"
        enUnaLinea="Hyperliquid guarda en su blockchain una lista pública de órdenes de compra y venta, y las cruza como lo haría un exchange clásico."
      >
        <div className="gbc-body">
          <p>
            Muchos DEX fijan el precio con una fórmula, el sistema llamado <Termino slug="amm">AMM</Termino> que usa{" "}
            <Link href="/guias/uniswap">Uniswap</Link>. Hyperliquid usa un{" "}
            <Termino slug="libro-de-ordenes">libro de órdenes</Termino>: dos listas, una de gente que quiere comprar y otra
            de gente que quiere vender, cada una a su precio.
          </p>
          <p>
            Si compras «a mercado», tu orden se cruza con las ventas más baratas. Cuando es grande, agota varias y acabas
            pagando más de media. Esa diferencia es el <Termino slug="slippage">slippage</Termino>. Mueve la barra para
            verlo:
          </p>
        </div>

        <GuideHyperliquidOrderBook />

        <div className="gbc-body" style={{ marginTop: 28 }}>
          <h3 className="gbc-sub">¿Es descentralizado de verdad?</h3>
          <p>
            A medias. Las órdenes y las cuentas están en una <Termino slug="blockchain">blockchain</Termino> pública que
            cualquiera puede consultar. Pero la confirman solo <strong>27 <Termino slug="validador">validadores</Termino></strong>.
            Cinco son de la Hyper Foundation, la fundación del proyecto, y reúnen el <strong>47,5 %</strong> del HYPE delegado.
          </p>
          <p>
            En este tipo de red, quien pasa de un tercio puede detenerla. La fundación, por tanto, tiene ese poder ella sola.
          </p>
          <h3 className="gbc-sub">¿Quién guarda tu dinero?</h3>
          <p>
            Ninguna empresa tiene tus claves, y eso lo distingue de un exchange normal. Aun así, lo que depositas deja tu
            cartera y pasa a la red de Hyperliquid. Para recuperarlo dependes de que esa red funcione y de que sus
            validadores tramiten la retirada. La <Termino slug="autocustodia">autocustodia</Termino> completa la tienes
            mientras el dinero sigue en tu cartera.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/hyperliquid/validadores-hyperliquid.webp">
          Parte de la lista de validadores. Los que se llaman «Hyper Foundation» son de la fundación del proyecto y están
          entre los que más HYPE reúnen.
        </GuiaCaptura>
        <p className="gbc-fuente">Validadores y reparto: API de Hyperliquid, 28 de diciembre de 2026. El porcentaje es un cálculo propio sobre 438 millones de HYPE delegados.</p>
      </GuiaSeccion>

      {/* ── Anuncio de media guía ── */}
      <GuiaAnuncio producto="cursos" variante="compacto" estado={d.estado} />

      {/* ── 3 ── */}
      <GuiaSeccion
        id="comisiones"
        n={3}
        color="amarillo"
        rotulo="Lo que cuesta"
        titulo="Comisiones de Hyperliquid"
        enUnaLinea="Hyperliquid cobra un 0,045 % por entrar a mercado y otro 0,045 % por salir, calculado sobre todo el dinero que mueves, no sobre el que pones."
      >
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Tarifa de partida</th><th>Orden a mercado</th><th><Termino slug="orden-limitada">Orden limitada</Termino> que espera</th></tr></thead>
            <tbody>
              <tr><td><strong>Perpetuos</strong></td><td>0,045 %</td><td>0,015 %</td></tr>
              <tr><td><strong>Al contado</strong></td><td>0,070 %</td><td>0,040 %</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">Documentación de Hyperliquid, 28 de diciembre de 2026. Los mercados que abren otras empresas pueden cobrar más.</p>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            El porcentaje parece pequeño, pero el apalancamiento lo agranda. Un ejemplo: pones 300 euros a 10x y mueves
            3.000. Entrar y salir a mercado cuesta 2,70 euros, casi un <strong>1 % de lo que pusiste</strong>. Con diez
            operaciones iguales son 27 euros, ganes o pierdas.
          </p>
          <p>
            A eso se suma el <Termino slug="funding-rate">funding</Termino>. Es un pago entre compradores y vendedores que
            aquí se hace <strong>cada hora</strong>. Unas veces lo cobras y otras lo pagas, según hacia qué lado esté la
            mayoría. No se lo queda la plataforma.
          </p>
          <p>
            La tarifa baja si mueves más de 5 millones de dólares en 14 días. También con HYPE en{" "}
            <Termino slug="staking">staking</Termino>: desde un 5 % de descuento con más de 10 HYPE hasta un 40 % con más
            de 500.000. Lanzar o cancelar órdenes no paga <Termino slug="gas">gas</Termino>.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── 4 ── */}
      <GuiaSeccion
        id="depositar"
        n={4}
        color="menta"
        rotulo="Entrar y salir"
        titulo="Cómo se deposita y se retira en Hyperliquid"
        enUnaLinea="La cuenta funciona con USDC, un dólar digital: se envía desde una cartera o un exchange y se retira con el botón «Withdraw»."
      >
        <div className="gbc-body">
          <p>
            Lo contamos para que sepas cómo es, no como recomendación. Antes de mover dinero, lee el apartado de{" "}
            <a href="#espana">España</a> y el de <a href="#riesgos">riesgos</a>.
          </p>
          <h3 className="gbc-sub">Cómo depositar</h3>
          <ol>
            <li><strong>Se entra</strong> conectando una <Termino slug="wallet">cartera</Termino> compatible con <Link href="/guias/ethereum">Ethereum</Link> o con un correo y un código de seis cifras.</li>
            <li><strong>Se elige qué enviar.</strong> Lo directo es USDC, una <Termino slug="stablecoin">stablecoin</Termino>, desde redes como <Link href="/guias/arbitrum">Arbitrum</Link>, Ethereum o Base. También admite BTC, ETH o SOL, que luego hay que vender por USDC.</li>
            <li><strong>Se copia la dirección</strong> que da la web para esa moneda y esa red. Si te equivocas de red, puedes perder el envío.</li>
            <li><strong>Se prueba con poco</strong> y se espera a ver el saldo antes de mandar el resto.</li>
          </ol>
          <h3 className="gbc-sub">Cómo retirar</h3>
          <ol>
            <li><strong>Se cierran los contratos</strong> que usen ese dinero como garantía. Lo que está comprometido no se puede sacar.</li>
            <li><strong>Se pulsa «Withdraw»</strong>, se elige la red y se pega la dirección de destino. Hay una pequeña comisión que depende de la red.</li>
            <li><strong>Para volver a euros</strong>, el USDC se manda a un exchange que lo acepte en esa misma red y se vende allí.</li>
          </ol>
        </div>
        <GuiaNota color="amarillo">
          <div className="gbc-nota-titulo">El aviso de los 5 USDC</div>
          <div className="gbc-nota-cuerpo">
            <p>
              Hyperliquid mantiene un <Termino slug="bridge">puente</Termino> antiguo desde Arbitrum. Su documentación avisa
              de que por esa vía el mínimo son 5 USDC: si mandas menos, se pierde para siempre. Muchos tutoriales todavía
              enseñan ese camino.
            </p>
          </div>
        </GuiaNota>
        <p className="gbc-fuente">Documentación de Hyperliquid, 28 de diciembre de 2026.</p>
      </GuiaSeccion>

      {/* ── 5 ── */}
      <GuiaSeccion
        id="espana"
        n={5}
        color="cielo"
        rotulo="Desde España"
        titulo="¿Es legal Hyperliquid en España?"
        enUnaLinea="Hyperliquid no veta a los residentes en España, pero tampoco tiene licencia: si algo sale mal, no hay supervisor ni fondo que responda."
      >
        <div className="gbc-body">
          <p>
            Hay que separar dos preguntas: si la web te deja entrar y si alguien la supervisa.
          </p>
          <h3 className="gbc-sub">Lo que dicen sus condiciones</h3>
          <ul>
            <li><strong>Países vetados.</strong> No pueden usarlo los residentes en Estados Unidos, en Ontario (Canadá) ni en territorios sancionados. España no está en la lista.</li>
            <li><strong>Sin licencia.</strong> Reconoce que ni la web ni la red están autorizadas ni registradas en ningún país.</li>
            <li><strong>La responsabilidad es tuya.</strong> Eres tú quien debe comprobar si es legal donde vives, incluidas las normas sobre derivados.</li>
            <li><strong>Sin VPN.</strong> Prohíbe usarla para saltarse el bloqueo.</li>
            <li><strong>Reclamar es difícil.</strong> Los conflictos van a un arbitraje en Londres, en inglés.</li>
          </ul>
        </div>
        <GuiaCaptura archivo="/capturas/hyperliquid/terminos-hyperliquid.webp">
          Las condiciones de uso. El punto 1.3 dice que ni la web ni Hyperliquid tienen licencia, aprobación o registro de
          ninguna autoridad.
        </GuiaCaptura>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <h3 className="gbc-sub">Lo que dicen los reguladores</h3>
          <p>
            La licencia europea de criptomonedas, <Termino slug="mica">MiCA</Termino>, no cubre los derivados. De ellos se
            ocupan las normas de los mercados financieros. En febrero de 2026, ESMA, el supervisor europeo, avisó de que los
            perpetuos probablemente entren en las reglas de los <Termino slug="cfd">CFD</Termino>, se llamen como se llamen.
          </p>
          <p>
            Una empresa autorizada que ofrezca CFD de criptomonedas a particulares en España tiene límites fijados por la
            CNMV:
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th></th><th>CFD de cripto autorizado en España</th><th>Hyperliquid</th></tr></thead>
            <tbody>
              <tr><td><strong>Apalancamiento máximo</strong></td><td>2x</td><td>Hasta 40x en Bitcoin</td></tr>
              <tr><td><strong>Cierre obligatorio</strong></td><td>Al perder la mitad de la garantía</td><td>Cuando ya casi no queda</td></tr>
              <tr><td><strong>Publicidad a particulares</strong></td><td>Prohibida</td><td>Nadie la controla</td></tr>
              <tr><td><strong>Supervisor</strong></td><td>CNMV</td><td>Ninguno</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">Resoluciones de la CNMV del 27 de junio de 2019 y del 11 de julio de 2023, en el BOE. Comunicado de ESMA del 24 de febrero de 2026.</p>
        <GuiaCaptura archivo="/capturas/hyperliquid/comunicado-esma-perpetuos.webp">
          El comunicado de ESMA sobre los derivados llamados perpetuos. Se dirige a las empresas que los ofrecen y no nombra a
          Hyperliquid.
        </GuiaCaptura>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Tres supervisores sí han señalado a Hyperliquid por su nombre en 2026: el del Reino Unido en mayo, el de Singapur
            en junio y el de Hong Kong en noviembre. No hemos encontrado un aviso de la CNMV sobre él.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/hyperliquid/alerta-sfc-hong-kong.webp">
          La alerta de la SFC de Hong Kong, del 18 de noviembre de 2026: dice que Hyperliquid no tiene su licencia y lo
          clasifica como plataforma sospechosa.
        </GuiaCaptura>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <h3 className="gbc-sub">Hacienda</h3>
          <p>
            Que no pidan el DNI no quita la obligación de declarar. Cambiar una criptomoneda por otra también tributa, y aquí
            nadie te prepara un informe. Descarga tu historial y míralo con{" "}
            <Link href="/guias/fiscalidad-cripto-espana">la guía de impuestos de criptomonedas</Link> o con un asesor.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── 6 ── */}
      <GuiaSeccion
        id="comparativa"
        n={6}
        color="lila"
        rotulo="Alternativas"
        titulo="Hyperliquid vs Aster, Lighter y Binance"
        enUnaLinea="Hyperliquid es el mayor de los tres exchanges descentralizados de perpetuos; Lighter es el más barato y Aster, el que más apalancamiento permite."
      >
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th></th><th>Hyperliquid</th><th><Link href="/guias/aster">Aster</Link></th><th><Link href="/guias/lighter">Lighter</Link></th></tr></thead>
            <tbody>
              <tr><td><strong>Comisión a mercado</strong></td><td>0,045 %</td><td>0,04 %</td><td>0 % en la cuenta normal</td></tr>
              <tr><td><strong>Contratos abiertos</strong></td><td>5.603 M$</td><td>813 M$</td><td>374 M$</td></tr>
              <tr><td><strong>Token</strong></td><td>HYPE</td><td>ASTER</td><td>LIT</td></tr>
              <tr><td><strong>Vale en total</strong></td><td>14.877 M€</td><td>925 M€</td><td>590 M€</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">M$: millones de dólares; M€: millones de euros. Contratos abiertos: DefiLlama. Capitalización: CoinGecko. Comisiones: documentación de cada uno, 27 y 28 de diciembre de 2026.</p>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <h3 className="gbc-sub">Hyperliquid o Binance</h3>
          <p>
            Binance es una empresa: abres una cuenta, te identificas y ella guarda el dinero. En Hyperliquid nadie te
            identifica y las cuentas son públicas, pero tampoco hay atención al cliente que recupere un error.
          </p>
          <p>
            Para quien vive en España hay otra diferencia. Binance no tiene licencia MiCA y dejó de dar servicio normal aquí el
            1 de julio de 2026. Pasarse a Hyperliquid no arregla eso: tampoco está autorizado.
          </p>
          <p>
            Los tres descentralizados comparten el riesgo principal, el apalancamiento. Una comisión más baja no
            cambia eso.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── 7 ── */}
      <GuiaSeccion
        id="hype"
        n={7}
        color="amarillo"
        rotulo="La moneda"
        titulo="HYPE: el token de Hyperliquid, su airdrop y su staking"
        enUnaLinea="HYPE se usa para el staking y para pagar en HyperEVM, y la red gasta parte de sus comisiones en comprarlo."
      >
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>HYPE</th><th>28 de diciembre de 2026</th></tr></thead>
            <tbody>
              <tr><td><strong>Precio</strong></td><td>63,30 euros</td></tr>
              <tr><td><strong><Termino slug="ath">Máximo</Termino></strong></td><td>86,64 euros, el 29 de octubre de 2026: hoy está un 26,9 % por debajo</td></tr>
              <tr><td><strong>En el último año</strong></td><td>Ha subido un 163 %</td></tr>
              <tr><td><strong><Termino slug="oferta-circulante">Monedas en circulación</Termino></strong></td><td>235 millones, de un máximo de 1.000 millones</td></tr>
              <tr><td><strong><Termino slug="fdv">Valor contando todas</Termino></strong></td><td>60.014 millones de euros, cuatro veces lo que vale hoy</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">CoinGecko, 28 de diciembre de 2026. Cada fuente cuenta las monedas en circulación a su manera; la red da una cifra mayor, 300 millones.</p>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <h3 className="gbc-sub">El airdrop de HYPE</h3>
          <p>
            HYPE salió el 29 de noviembre de 2024 con un <Termino slug="airdrop">airdrop</Termino> de 310 millones de
            monedas. Se repartió entre quienes habían ganado puntos usando la plataforma. Este fue el plan completo:
          </p>
        </div>
        <PanelDatos color="amarillo" rotulo="Reparto anunciado en 2024" titulo="El 31 % fue a los usuarios">
          <Barras filas={REPARTO} />
        </PanelDatos>
        <p className="gbc-fuente">Hyper Foundation, noviembre de 2024. La parte del equipo se desbloquea poco a poco, en su mayoría hasta 2027 y 2028.</p>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <h3 className="gbc-sub">Las recompras</h3>
          <p>
            Parte de las comisiones va a un fondo automático que compra HYPE. Lleva <strong>50,6 millones de HYPE</strong>,
            que le costaron unos 1.545 millones de dólares. La documentación da esas monedas por{" "}
            <Termino slug="quema-de-tokens">quemadas</Termino>: ya no cuentan.
          </p>
          <p>
            Es una demanda real, atada al negocio. Funciona en los dos sentidos: con menos actividad hay menos comisiones y
            menos compras. Y enfrente están las monedas del equipo que se van desbloqueando.
          </p>
          <h3 className="gbc-sub">El staking de HYPE</h3>
          <p>
            Consiste en delegar tus HYPE en un validador. Rinde entre un <strong>2,1 % y un 2,2 % al año</strong>, en HYPE,
            según lo que cobre el validador. Ese premio sale de monedas nuevas, no de las comisiones.
          </p>
          <p>
            Tras delegar hay que esperar un día para poder deshacerlo, y sacar las monedas tarda <strong>siete días</strong>.
            Si el precio cae en esa semana, no puedes vender.
          </p>
        </div>
        <p className="gbc-fuente">Fondo y rendimiento: API de Hyperliquid. Plazos: su documentación. 28 de diciembre de 2026.</p>
      </GuiaSeccion>

      {/* ── 8 ── */}
      <GuiaSeccion
        id="hlp"
        n={8}
        color="menta"
        rotulo="El fondo común"
        titulo="Qué es el HLP de Hyperliquid"
        enUnaLinea="El HLP es un fondo con dinero de los usuarios que compra y vende en todos los mercados y se queda con las posiciones liquidadas."
      >
        <div className="gbc-body">
          <p>
            HLP son las siglas de Hyperliquidity Provider. Cualquiera puede depositar USDC en esta{" "}
            <Termino slug="boveda">bóveda</Termino>. El fondo hace de contrapartida cuando nadie más quiere serlo y reparte lo
            que gana o pierde. Tras el último depósito hay que esperar <strong>cuatro días</strong> para sacar el dinero.
          </p>
          <ul>
            <li><strong>Tiene 140 millones de dólares.</strong> Llegó a rondar los 600.</li>
            <li><strong>Ha ganado 142 millones</strong> desde que existe.</li>
            <li><strong>El último mes ganó 0,8 millones</strong>, un ritmo cercano al 8 % anual. Cambia cada semana y puede ser negativo.</li>
          </ul>
          <p>
            No es una cuenta de ahorro. Si alguien manipula un mercado pequeño, la pérdida puede acabar aquí. Ya ha pasado
            dos veces.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/hyperliquid/fondo-hlp.webp">
          La ficha del HLP. En la gráfica de los últimos 30 días se ve una caída brusca de cerca de un millón de
          dólares, recuperada poco después.
        </GuiaCaptura>
        <p className="gbc-fuente">API de Hyperliquid, 28 de diciembre de 2026.</p>
      </GuiaSeccion>

      {/* ── 9 ── */}
      <GuiaSeccion
        id="riesgos"
        n={9}
        color="coral"
        rotulo="Antes de poner dinero"
        titulo="¿Es seguro Hyperliquid? Los riesgos, con cifras"
        enUnaLinea="No hemos encontrado un robo a la red de Hyperliquid, pero lo más fácil es perder el dinero operando, sin que falle nada."
      >
        <div className="gbc-body">
          <h3 className="gbc-sub">El riesgo principal: la liquidación</h3>
          <p>
            Si el precio va en tu contra y tu garantía se queda corta, el sistema cierra el contrato. Es la{" "}
            <Termino slug="liquidacion">liquidación</Termino>, y te quedas sin lo que pusiste en él. Cuanto más
            apalancamiento, menos tiene que moverse el precio:
          </p>
        </div>
        <PanelDatos color="coral" rotulo="Una compra de Bitcoin con 300 euros" titulo="Cuánto tiene que caer para perderlos">
          <Barras filas={LIQUIDACION} />
        </PanelDatos>
        <p className="gbc-fuente">Cálculo propio con la garantía mínima de Hyperliquid para Bitcoin, un 1,25 %, y sin contar comisiones, que la acercan más.</p>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Los perpetuos son un producto para profesionales o para quien asume perderlo todo. Si empiezas, no los
            necesitas para tener criptomonedas.
          </p>
          <h3 className="gbc-sub">Lo que ya ha pasado</h3>
          <ul>
            <li><strong>JELLY, 26 de marzo de 2025.</strong> Alguien manipuló el precio de una moneda pequeña y dejó al HLP con unos 12 millones de dólares en rojo. Los validadores votaron retirar el mercado y lo cerraron a un precio que evitó la pérdida. La fundación prometió compensar a los usuarios, salvo a las cuentas marcadas.</li>
            <li><strong>Caída del servicio, 29 de julio de 2025.</strong> Durante algo más de media hora hubo problemas para enviar órdenes. Hyperliquid devolvió unos 2 millones de dólares a los afectados.</li>
            <li><strong>POPCAT, 12 de noviembre de 2025.</strong> Otra maniobra con una moneda pequeña costó al HLP unos 4,9 millones. Los depósitos y retiradas se pararon un rato.</li>
          </ul>
          <p>
            JELLY dejó la lección más incómoda. La intervención protegió el fondo, y también demostró que unas pocas manos
            pueden cambiar el resultado de un mercado.
          </p>
          <h3 className="gbc-sub">Los demás riesgos</h3>
          <ul>
            <li><strong>Control.</strong> La fundación reúne el 47,5 % del HYPE delegado.</li>
            <li><strong>Cierre de posiciones ganadoras.</strong> En una caída extrema, el sistema puede cerrarte un contrato con beneficio para cubrir las pérdidas de otros. Se llama ADL.</li>
            <li><strong>Nadie responde.</strong> No hay fondo de garantía, supervisor ni teléfono.</li>
            <li><strong>Webs falsas.</strong> Copian la página para vaciar carteras. Escribe tú la dirección y no des nunca tu <Termino slug="seed-phrase">frase de recuperación</Termino>.</li>
            <li><strong>Todo es público.</strong> Quien sepa cuál es tu dirección puede ver tu saldo y tus contratos.</li>
          </ul>
        </div>
        <p className="gbc-fuente">Episodios: comunicados de Hyperliquid recogidos por The Block y Cointelegraph. Funcionamiento: su documentación.</p>
        <DisclaimerRiesgo variante="general" />
      </GuiaSeccion>

      {/* ── 10 ── */}
      <GuiaSeccion
        id="preguntas"
        n={10}
        color="cielo"
        rotulo="Dudas sueltas"
        titulo="Preguntas frecuentes sobre Hyperliquid"
      >
        <div className="gbc-body hl-preguntas">
          <h3>¿Hyperliquid pide verificación de identidad?</h3>
          <p>No para entrar: basta una cartera o un correo. Eso no significa anonimato. Tus operaciones son públicas, y el exchange desde el que envías el dinero sí sabe quién eres.</p>
          <h3>¿Dónde se puede comprar HYPE desde España?</h3>
          <p>HYPE tiene mercado en euros en Kraken y en Bitvavo, las dos con licencia MiCA. Comprarlo ahí es una compra normal, sin apalancamiento. Binance ya no da servicio normal en España.</p>
          <h3>¿Es buena inversión HYPE?</h3>
          <p>Nadie puede asegurarlo. A favor tiene un negocio que ingresó 932 millones de dólares en un año. En contra, que circula menos de una cuarta parte de las monedas, que no tiene licencia y que depende de que la gente siga operando.</p>
          <h3>¿Puede HYPE llegar a 100 euros?</h3>
          <p>Es posible, pero nadie lo sabe. Con las monedas que circulan hoy valdría unos 23.500 millones de euros, frente a los 14.877 actuales. Contando todas las que pueden salir, serían unos 95.000 millones, más de la mitad de Ethereum.</p>
          <h3>¿Habrá otro airdrop de Hyperliquid?</h3>
          <p>No hay ninguno anunciado. Queda un 38,9 % reservado para emisiones futuras y comunidad, sin fecha de reparto. Desconfía de cualquier web que te pida conectar la cartera para reclamarlo.</p>
          <h3>¿Hyperliquid informa a Hacienda?</h3>
          <p>No hemos encontrado que lo haga, y en sus condiciones dice no estar registrado en ningún país. La obligación de declarar es tuya igualmente. Además, el movimiento desde tu exchange deja rastro.</p>
          <h3>¿Hyperliquid es un bróker?</h3>
          <p>No. Un bróker es una empresa autorizada que actúa por ti y responde ante un supervisor. Hyperliquid es un mercado donde operas tú, sin intermediario y sin esa protección.</p>
          <h3>¿Se puede perder más de lo depositado?</h3>
          <p>No debería. El sistema cierra el contrato antes, y si no llega a tiempo la pérdida pasa al HLP o a otras posiciones. Lo que sí puedes perder es todo el saldo, si lo usas entero como <Termino slug="margen-cruzado">garantía común</Termino>.</p>
        </div>
      </GuiaSeccion>

      {/* ── Anuncio final ── */}
      <GuiaAnuncio producto="diario" estado={d.estado} />

      {/* ── QUIZ ── */}
      <section id="quiz" className="gbc-section">
        <div className="gbc-gc">
          <h2 className="sr-only">Comprueba lo que sabes de Hyperliquid</h2>
          {d.isRegistered ? <GuideHyperliquidQuiz /> : <GuideQuizCuenta slug={SLUG} />}
        </div>
      </section>

      <GuiaFinal slug={SLUG}>
        <GuideInteractions {...d.interacciones} />
      </GuiaFinal>

      <Footer />
    </div>
  );
}
