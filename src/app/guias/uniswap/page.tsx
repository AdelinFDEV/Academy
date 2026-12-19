import type { Metadata } from "next";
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
import Anotacion from "@/components/cuaderno/Anotacion";
import Postit from "@/components/cuaderno/Postit";
import SimboloEstudio from "@/components/cuaderno/SimboloEstudio";
import PanelDatos from "@/components/guias/PanelDatos";
import GuiaSeccion from "@/components/guias/GuiaSeccion";
import GuiaCaptura from "@/components/guias/GuiaCaptura";
import Practica from "@/components/guias/Practica";
import { Footprints } from "lucide-react";
import { datosDeGuia } from "@/lib/guiaDatos";
import GuideUniswapLiquidez from "./GuideUniswapLiquidez";
import GuideUniswapQuiz from "./GuideUniswapQuiz";
import "./uniswap.css";

/**
 * Guía «Qué es Uniswap» (14-11-2026; revisada a fondo el 19-12-2026).
 * Consulta objetivo: «qué es uniswap». Las cifras, su fuente y su fecha, en
 * informes/guia-uniswap-hoja-de-datos.md.
 *
 * Lo que tiene y las demás no: la fórmula x · y = k con un fondo de ejemplo y
 * tres compras calculadas, una calculadora de pérdida impermanente con las
 * comisiones dentro, el estado real del «fee switch» con fechas y lo que
 * supone en España cambiar un token por otro o aportar liquidez.
 *
 * Al revisarla: las cifras de DefiLlama (volumen, fondos, Unichain), el
 * despliegue del fee switch por redes y versiones, el UNI en circulación y
 * cualquier consulta nueva de la DGT sobre DeFi.
 */
export const metadata: Metadata = {
  alternates: { canonical: "/guias/uniswap" },
  title: "Qué es Uniswap (UNI) y cómo funciona por dentro",
  description:
    "Qué es Uniswap y cómo fija el precio: la fórmula x·y=k con números, una calculadora de pérdida impermanente, el token UNI y su quema, y lo que dice Hacienda.",
  openGraph: {
    title: "Qué es Uniswap (UNI): la fórmula, la liquidez y el token, con números",
    description:
      "Cómo cambia Uniswap un token por otro sin libro de órdenes, cuánto cuesta aportar liquidez, qué hace el fee switch con UNI y cómo se declara en España. Con calculadora y quiz.",
    type: "article",
  },
};

const SLUG = "uniswap";

const SECCIONES = [
  { id: "que-es", label: "Qué es" },
  { id: "formula", label: "La fórmula" },
  { id: "intercambio", label: "Cómo se usa" },
  { id: "liquidez", label: "Aportar liquidez" },
  { id: "versiones", label: "v1 a v4 y Unichain" },
  { id: "token", label: "El token UNI" },
  { id: "espana", label: "Desde España" },
  { id: "riesgos", label: "Riesgos" },
  { id: "preguntas", label: "Preguntas" },
  { id: "quiz", label: "Quiz" },
];

/** Fondo de ejemplo: 100 ETH y 300.000 USDC, k = 30.000.000. Sin la comisión del 0,3 %. */
const COMPRAS = [
  { pagas: "3.000 USDC", recibes: "0,990 ETH", medio: "3.030 USDC", peor: "1 %", despues: "3.060 USDC" },
  { pagas: "30.000 USDC", recibes: "9,091 ETH", medio: "3.300 USDC", peor: "10 %", despues: "3.630 USDC" },
  { pagas: "150.000 USDC", recibes: "33,333 ETH", medio: "4.500 USDC", peor: "50 %", despues: "6.750 USDC" },
];

/** 2√r / (1 + r) − 1, redondeado. r = precio final / precio inicial. */
const PERDIDAS = [
  { cambio: "Baja a la cuarta parte (−75 %)", perdida: "−20,0 %" },
  { cambio: "Baja a la mitad (−50 %)", perdida: "−5,7 %" },
  { cambio: "Sube un 25 %", perdida: "−0,6 %" },
  { cambio: "Sube un 50 %", perdida: "−2,0 %" },
  { cambio: "Se duplica (+100 %)", perdida: "−5,7 %" },
  { cambio: "Se triplica (+200 %)", perdida: "−13,4 %" },
  { cambio: "Se multiplica por cinco (+400 %)", perdida: "−25,5 %" },
];

export default async function UniswapPage() {
  const d = await datosDeGuia(SLUG);

  return (
    <div className="gbc-wrap">
      <GuideBreadcrumbJsonLd slug={SLUG} />
      <SiteNav {...d.nav} />

      <GuiaIndice slug={SLUG} secciones={SECCIONES} />

      <header className="gbc-hero">
        <h1 className="gbc-hero-title">
          Qué es Uniswap (UNI)<br />
          <span className="gbc-hero-gold">y cómo funciona por dentro</span>
        </h1>
        <p className="gbc-respuesta">
          <SimboloEstudio tipo="estrella" margen className="gbc-respuesta-estrella" retraso={200} />
          <strong><Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>Uniswap es el mayor <Termino slug="dex">exchange descentralizado</Termino>: un conjunto de{" "}
          <Termino slug="smart-contract">contratos</Termino> en Ethereum y otras redes que cambia un token por otro desde tu propia cartera, sin registro
          ni intermediario.</Anotacion></strong> El precio no sale de un <Termino slug="libro-de-ordenes">libro de órdenes</Termino>, sino de <Anotacion tipo="underline" color="var(--azul)" grosor={2} retraso={1300}>una fórmula aplicada a
          fondos que aportan otros usuarios</Anotacion>, que cobran una comisión por cada cambio. UNI es su{" "}
          <Termino slug="token-de-gobernanza">token de gobernanza</Termino>: sirve para votar y, desde diciembre
          de 2025, parte de las comisiones se usa para <Termino slug="quema-de-tokens">quemarlo</Termino>.
        </p>
        <p className="gbc-revisado">Revisada el <strong>19 de diciembre de 2026</strong> · Datos de DefiLlama, del contrato de UNI y de la gobernanza de Uniswap</p>
      </header>

      {/* ── 1 ── */}
      <GuiaSeccion
        id="que-es"
        n={1}
        color="cielo"
        rotulo="Lo básico"
        titulo="Qué es Uniswap y para qué sirve"
        enUnaLinea="Uniswap es el mayor exchange descentralizado: cambia un token por otro desde tu cartera, sin registro, con 55.878 millones de dólares en el último mes."
      >
          <div className="gbc-body">
            <p>
              Uniswap sirve para una cosa: cambiar un token por otro. Conectas tu{" "}
              <Termino slug="wallet">cartera</Termino>, eliges qué das y qué quieres, y un contrato inteligente hace el cambio en una sola operación.
              No hay cuenta que abrir, ni DNI que enviar, ni nadie que custodie tu dinero entre medias.
            </p>
            <p>
              <Anotacion tipo="bracket" lados="left" color="var(--azul)" relleno={[2, 6, 2, 6]} iteraciones={1}>
                Conviene separar tres cosas que comparten nombre. El <strong>protocolo Uniswap</strong> son los
                contratos: están publicados en la cadena y cualquiera puede usarlos, también desde otras webs.{" "}
                <strong>Uniswap Labs</strong> es la empresa de Nueva York, fundada por Hayden Adams, que los escribió
                y que hace la web y la cartera más conocidas. Y <strong>UNI</strong> es el token con el que se vota
                qué cambia en el protocolo.
              </Anotacion>
            </p>
            <p>
              Es grande. Según DefiLlama, a 19 de diciembre de 2026 pasaron por Uniswap unos 55.878 millones de
              dólares en los últimos 30 días, y 4,1 billones desde que nació en 2018. Los fondos que lo hacen
              funcionar, su <Termino slug="tvl">valor total bloqueado</Termino>, suman unos 2.600 millones de
              dólares, repartidos entre Ethereum y otras 49 redes.
            </p>
            <p>
              Su diferencia con un <Termino slug="exchange">exchange</Termino> como los que conoces está en cómo
              se fija el precio. Un exchange centralizado, y también algunos descentralizados como{" "}
              <Link href="/guias/hyperliquid">Hyperliquid</Link>, casan órdenes de compra y de venta en un{" "}
              libro de órdenes. <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>Uniswap no tiene libro: tiene fondos y
              una fórmula.</Anotacion>
            </p>
          </div>
          <GuiaCaptura archivo="/capturas/uniswap/uniswap-explorar.webp">
            La página de exploración de Uniswap el 19 de diciembre de 2026: 1.073 millones de euros cambiados en un día
            y 2.054 millones depositados, la mitad de ellos en fondos de la versión 3.
          </GuiaCaptura>
      </GuiaSeccion>

      {/* ── 2 ── */}
      <GuiaSeccion
        id="formula"
        n={2}
        color="lila"
        rotulo="Cómo funciona"
        titulo="Cómo funciona Uniswap: un fondo y la fórmula x · y = k"
        enUnaLinea="Uniswap fija el precio con la fórmula x · y = k: tu propia compra lo mueve, y los arbitrajistas lo devuelven a su sitio."
      >
          <div className="gbc-body">
            <p>
              Uniswap es un <Termino slug="amm">creador de mercado automático</Termino>. Cada par de tokens tiene
              su <Termino slug="liquidity-pool">fondo de liquidez</Termino>: un contrato con dos montones, por
              ejemplo ETH y USDC, una <Termino slug="stablecoin">stablecoin</Termino> que sigue al dólar. Quien
              compra ETH deja USDC en el fondo y se lleva ETH. Quien vende hace lo contrario.
            </p>
            <p>
              La regla que decide cuánto te llevas cabe en una línea. Si x es la cantidad de un token e y la del
              otro, su producto tiene que valer lo mismo antes y después de cada cambio: <strong><Anotacion tipo="box" color="var(--lila)" grosor={2} relleno={[1, 5]} junta>x · y = k</Anotacion></strong>. <Anotacion tipo="underline" color="var(--lila)" grosor={2} animar={false}>El precio es la proporción entre los dos montones.</Anotacion>
            </p>
            <p>
              Con números se ve mejor. Imagina un fondo con <strong>100 ETH y 300.000 USDC</strong>. Su k es
              30.000.000, y el precio es 300.000 / 100 = 3.000 USDC por ETH. Ahora llegan tres compradores
              distintos:
            </p>
          </div>
          <div className="gbc-tabla-caja">
            <table className="gbc-tabla">
              <thead><tr><th>Pagas</th><th>Recibes</th><th>Precio medio</th><th>Peor que 3.000</th><th>Precio del fondo después</th></tr></thead>
              <tbody>
                {COMPRAS.map((c) => (
                  <tr key={c.pagas}><td><strong>{c.pagas}</strong></td><td>{c.recibes}</td><td>{c.medio}</td><td>{c.peor}</td><td>{c.despues}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="gbc-fuente">
            Cálculo propio con la fórmula de Uniswap v2 y un fondo de ejemplo, sin la comisión del 0,3 %. Primera
            fila: 30.000.000 / 303.000 = 99,01 ETH quedan en el fondo, así que te llevas 0,99.
          </p>
          <div className="gbc-body" style={{ marginTop: 24 }}>
            <p>
              <SimboloEstudio tipo="estrella" margen semilla={7} animar={false} />
              <strong><Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>Tu propia compra mueve el precio.</Anotacion></strong> Con el 1 % del fondo pagas un 1 % de más; con la
              mitad, un 50 %. Eso es el <Termino slug="impacto-en-el-precio">impacto en el precio</Termino>, y
              explica por qué comprar en un fondo pequeño sale caro aunque la comisión sea baja.
            </p>
            <p>
              ¿Y quién devuelve el precio a su sitio? Los <Termino slug="arbitraje">arbitrajistas</Termino>. Si en el fondo el ETH vale 3.630 USDC y en
              el resto del mercado 3.000, alguien le vende ETH al fondo hasta igualarlos y se queda la diferencia.
              {" "}<Anotacion tipo="underline" color="var(--menta)" grosor={2} animar={false}>Nadie fija el precio de Uniswap: lo arrastra el resto del mercado.</Anotacion>
            </p>
            <p>
              Cada cambio paga además una comisión, que se queda en el fondo para quien lo financió. En la versión
              2 es siempre del 0,3 %. En la 3, quien crea el fondo elige entre 0,01 %, 0,05 %, 0,3 % y 1 %. La
              fórmula es la misma idea en todas las versiones, aunque las últimas la aplican por tramos de precio.
            </p>
          </div>
      </GuiaSeccion>

      {/* ── 3 ── */}
      <GuiaSeccion
        id="intercambio"
        n={3}
        color="amarillo"
        rotulo="Paso a paso"
        titulo="Cómo usar Uniswap para cambiar un token por otro"
        enUnaLinea="Un cambio son seis pasos; los que más dinero cuestan son entrar por una web falsa, firmar sin leer y subir la tolerancia."
      >
          <div className="gbc-body">
            <p>Un intercambio son seis pasos. Los tres que más dinero cuestan cuando se hacen deprisa son <Anotacion tipo="circle" junta>el 2, el 4 y el 5</Anotacion>.</p>
          </div>
          <PanelDatos
            color="lila"
            icono={<Footprints size={20} strokeWidth={2.6} />}
            rotulo="Paso a paso"
            titulo="Un cambio de token, en seis pasos"
          >
          <ol className="uni-pasos gbc-pasteles">
            <li>
              <span aria-hidden="true">1</span>
              <h3>Ten una cartera propia con algo para pagar la red.</h3>
              <p>Cada operación paga <Termino slug="gas">gas</Termino> en la moneda de la red: ETH en Ethereum y en sus <Termino slug="capa-2">capas 2</Termino>, BNB en BNB Chain. Sin esa moneda no puedes mover nada, aunque tengas otros tokens.</p>
            </li>
            <li>
              <span aria-hidden="true">2</span>
              <h3>Entra escribiendo tú la dirección.</h3>
              <p>La web de Uniswap Labs es app.uniswap.org. <Anotacion tipo="underline" color="var(--coral)" grosor={2} animar={false}>Nunca desde un anuncio del buscador ni desde un enlace que te manden</Anotacion>: las copias falsas son el robo más común.</p>
            </li>
            <li>
              <span aria-hidden="true">3</span>
              <h3>Elige la red y los dos tokens.</h3>
              <p>El nombre no basta, porque cualquiera puede crear un token llamado igual. Lo que identifica a un token es la dirección de su contrato.</p>
            </li>
            <li>
              <span aria-hidden="true">4</span>
              <h3>Autoriza el token que vas a vender.</h3>
              <p>La primera vez que vendes un token firmas una <Termino slug="aprobacion-de-token">aprobación</Termino>: le das permiso a un contrato para moverlo. Uniswap usa un contrato intermedio, Permit2. Lo apruebas una vez y después cada cambio se autoriza con una firma que caduca.</p>
            </li>
            <li>
              <span aria-hidden="true">5</span>
              <h3>Revisa el precio, el impacto y la tolerancia.</h3>
              <p>La web enseña cuánto vas a recibir, el impacto en el precio y la <Termino slug="slippage">tolerancia de deslizamiento</Termino>: lo máximo que aceptas que empeore el precio mientras la operación espera.</p>
            </li>
            <li>
              <span aria-hidden="true">6</span>
              <h3>Firma y espera la confirmación.</h3>
              <p><Anotacion tipo="underline" color="var(--lila)" retraso={300}>Si el precio ha empeorado más de tu tolerancia, el contrato rechaza el cambio.</Anotacion> Pierdes el gas consumido, pero no el dinero del intercambio.</p>
            </li>
          </ol>
          </PanelDatos>
          <div className="gbc-body" style={{ marginTop: 24 }}>
            <p>
              La tolerancia merece un número. Con un 0,5 % en un cambio de 1.000 €, aceptas recibir hasta 5 €
              menos de lo previsto. Con un 5 %, hasta 50 €. Mientras tu operación espera en la{" "}
              <Termino slug="mempool">mempool</Termino>, hay programas que la leen y aprovechan ese margen. Lo
              verás en los riesgos.
            </p>
            <p>
              Lo que cuesta la red depende de dónde operes. En la red principal de Ethereum el gas puede valer más
              que el propio cambio si mueves poco dinero. En una capa 2 como
              Arbitrum o Base suele ser una fracción. Si estás empezando, la{" "}
              <Link href="/guias/ethereum">guía de Ethereum</Link> explica cómo se calcula.
            </p>
          </div>
          <Postit color="coral" giro={1.5}>
            <SimboloEstudio tipo="exclamacion" color="coral" className="postit-esquina" retraso={400} />
            <div className="postit-titulo">El error típico</div>
            <div className="postit-cuerpo">
              <p><Anotacion tipo="underline" error color="var(--coral)" grosor={2.5} iteraciones={1} animar={false}>Subir la tolerancia «porque la operación no entra».</Anotacion> Si un cambio falla con un 0,5 %, casi siempre
              es porque el fondo es pequeño o el token es raro, y subirla al 10 % solo hace que salga caro. Antes de
              tocarla, mira el impacto en el precio: si pasa del 1 %, el problema es el tamaño de tu orden frente
              al fondo.</p>
            </div>
          </Postit>
      </GuiaSeccion>

      {/* ── Anuncio de media guía ── */}
      <GuiaAnuncio producto="cursos" variante="compacto" estado={d.estado} />

      {/* ── 4 ── */}
      <GuiaSeccion
        id="liquidez"
        n={4}
        color="menta"
        rotulo="El otro lado del fondo"
        titulo="Aportar liquidez en Uniswap: comisiones contra pérdida impermanente"
        enUnaLinea="Aportar liquidez cobra comisiones, pero si el precio se mueve te deja por detrás de quien se quedó quieto: es la pérdida impermanente."
      >
          <div className="gbc-body">
            <p>
              Los fondos no los pone Uniswap. Los pone cualquiera que deposite los dos tokens a partes iguales de
              valor: 500 € en ETH y 500 € en USDC, por ejemplo. A cambio cobra su parte de las comisiones de
              todos los cambios que pasen por ese fondo, en proporción a lo que aportó. Al entrar recibe un
              justificante de su parte: en la versión 2, un token LP; en la 3 y la 4, un{" "}
              <Termino slug="nft">NFT</Termino> con su posición. Es lo que devuelve para retirar sus tokens.
            </p>
            <p>
              El coste no se ve en ningún recibo. Se llama{" "}
              <Anotacion tipo="circle" junta><Termino slug="perdida-impermanente">pérdida impermanente</Termino></Anotacion>, y sale de la fórmula. Cuando
              el ETH sube, los arbitrajistas compran ETH al fondo hasta igualar el precio. Tu parte del fondo
              acaba con menos ETH y más USDC: <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={400}>has ido vendiendo lo que subía</Anotacion>. Cuando baja, al revés.
            </p>
            <p>
              La cuenta es fija para un fondo como el del ejemplo. Si r es el precio final dividido entre el
              inicial, frente a haberlos guardado tienes 2√r / (1 + r) − 1. No depende del tamaño del fondo ni de
              cuánto aportes: <Anotacion tipo="underline" color="var(--azul)" grosor={2} animar={false}>solo de cuánto se ha movido el precio</Anotacion>.
            </p>
          </div>
          <div className="gbc-tabla-caja">
            <table className="gbc-tabla">
              <thead><tr><th>Si el token volátil…</th><th>Tienes, frente a haberlos guardado</th></tr></thead>
              <tbody>
                {PERDIDAS.map((p) => (
                  <tr key={p.cambio}><td>{p.cambio}</td><td><strong>{p.perdida}</strong></td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="gbc-fuente">
            Cálculo propio con la fórmula de un fondo de producto constante y rango completo, antes de comisiones.
            Es «impermanente» porque desaparece si el precio vuelve al punto de partida.
          </p>

          <Practica titulo="¿Te compensa aportar liquidez?">
            <GuideUniswapLiquidez />
          </Practica>

          <div className="gbc-body" style={{ marginTop: 26 }}>
            <p>
              Con los valores de partida de la calculadora se ve el caso más habitual. Aportas 1.000 €, el token{" "}
              <Termino slug="volatilidad">volátil</Termino> se duplica y cobras un 3 % en comisiones. Guardados, tendrías 1.500 €. En el fondo tienes
              1.414 €, más 30 € de comisiones. <Anotacion tipo="underline" color="var(--lila)" grosor={2} animar={false}>Has ganado dinero, pero 56 € menos que sin hacer nada.</Anotacion>
            </p>
            <p>
              La versión 3 añadió la <Termino slug="liquidez-concentrada">liquidez concentrada</Termino>: eliges
              un tramo de precios, por ejemplo entre 2.500 y 3.500 USDC por ETH. Mientras el precio está dentro,
              tu dinero trabaja mucho más y cobras más comisiones. <Anotacion tipo="underline" color="var(--coral)" grosor={2} animar={false}>Si sale, dejas de cobrar y te quedas con todo
              en el token que peor ha ido.</Anotacion> La pérdida impermanente, además, es mayor que la de la tabla.
            </p>
            <p>
              Y desde diciembre de 2025 hay un detalle más: en muchos fondos, una parte de la comisión ya no es
              para ti. En la versión 2, de cada 0,3 % que paga quien cambia, tú cobras un 0,25 %. Lo explica la
              sección del token. El curso <Link href="/cursos/defi-y-stablecoins">DeFi y stablecoins</Link> dedica
              una lección entera a calcular estas posiciones.
            </p>
          </div>
      </GuiaSeccion>

      {/* ── 5 ── */}
      <GuiaSeccion
        id="versiones"
        n={5}
        color="cielo"
        rotulo="La historia"
        titulo="De Uniswap v1 a v4: qué cambió y qué es Unichain"
        enUnaLinea="Cada versión de Uniswap convive con las anteriores; la v4 trajo los hooks y Unichain apenas guarda 18 millones de dólares."
      >
          <div className="gbc-body">
            <p>
              <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>Uniswap no se actualiza: se publica una versión nueva y las anteriores siguen funcionando.</Anotacion> Por eso
              en la web conviven fondos de v2, v3 y v4, y la propia web elige la ruta más barata entre ellos.
            </p>
          </div>
          <div className="gbc-tabla-caja">
            <table className="gbc-tabla">
              <thead><tr><th>Versión</th><th>Desde</th><th>Qué trajo</th></tr></thead>
              <tbody>
                <tr><td><strong>v1</strong></td><td>Noviembre de 2018</td><td>La idea: fondos con la fórmula x · y = k, todos contra ETH</td></tr>
                <tr><td><strong>v2</strong></td><td>Mayo de 2020</td><td>Fondos entre dos tokens cualesquiera, con comisión fija del 0,3 %</td></tr>
                <tr><td><strong>v3</strong></td><td>Mayo de 2021</td><td>Liquidez concentrada por tramos de precio y cuatro niveles de comisión</td></tr>
                <tr><td><strong>v4</strong></td><td>Enero de 2025</td><td>Todos los fondos en un solo contrato y los hooks: código propio en cada fondo</td></tr>
                <tr><td><strong>Unichain</strong></td><td>11 de febrero de 2025</td><td>Una red propia, de capa 2 sobre Ethereum</td></tr>
              </tbody>
            </table>
          </div>
          <div className="gbc-body" style={{ marginTop: 24 }}>
            <p>
              La pieza nueva de v4 son los hooks. Un hook es un contrato que
              quien crea el fondo engancha a él, y que se ejecuta antes o después de cada cambio. Sirven para
              comisiones que suben cuando el mercado se agita, para{" "}
              <Termino slug="orden-limitada">órdenes limitadas</Termino> o para fondos con reglas
              propias. Su cruz es evidente: es código de terceros, y <Anotacion tipo="underline" color="var(--coral)" grosor={2} animar={false}>un hook mal escrito o malicioso afecta a
              quien use ese fondo</Anotacion>.
            </p>
            <p>
              Unichain es una capa 2 construida por Uniswap Labs con la tecnología de Optimism. Es un{" "}
              <Termino slug="rollup">rollup</Termino>: agrupa operaciones y las anota en Ethereum, con bloques de
              un segundo. Lo que cobra su <Termino slug="secuenciador">secuenciador</Termino>, después de pagar
              los datos a Ethereum y el 15 % que se queda Optimism, va a la quema de UNI. Su uso, de momento, es pequeño: según DefiLlama, a 19 de diciembre de 2026
              tenía depositados unos 18 millones de dólares, frente a casi 4.000 millones en Base.
            </p>
          </div>
      </GuiaSeccion>

      {/* ── 6 ── */}
      <GuiaSeccion
        id="token"
        n={6}
        color="amarillo"
        rotulo="La moneda"
        titulo="Para qué sirve el token UNI: votar y, desde 2025, quemarse"
        enUnaLinea="UNI sirve para votar y, desde diciembre de 2025, parte de las comisiones obliga a quemarlo: ya hay un 11,6 % destruido."
      >
          <div className="gbc-body">
            <p>
              UNI nació en septiembre de 2020 con uno de los <Termino slug="airdrop">airdrops</Termino> más
              recordados. Uniswap Labs regaló 400 UNI a cada una de las 251.534 direcciones que habían usado el
              protocolo antes del 1 de septiembre, incluidas unas 12.000 que solo tenían operaciones fallidas.
            </p>
            <p>
              <Anotacion tipo="underline" color="var(--azul)" grosor={2} animar={false}>Se crearon 1.000 millones de UNI.</Anotacion> El 60 % fue para la comunidad y el resto para el equipo, los
              inversores y los asesores, con cuatro años de <Termino slug="vesting">vesting</Termino>. La{" "}
              <Termino slug="gobernanza">gobernanza</Termino> puede crear hasta un 2 % más al año desde
              septiembre de 2024, pero no lo ha hecho nunca: el contrato de UNI sigue registrando exactamente
              1.000 millones emitidos.
            </p>
            <p>
              Es un token de gobernanza: quien lo tiene vota las
              propuestas que cambian el protocolo. Para votar hay que delegar los UNI, en uno mismo o en otra
              persona, y una propuesta necesita 40 millones de votos a favor para salir adelante. Durante cinco
              años, eso fue todo lo que hacía.
            </p>
          </div>

          <h3 className="uni-subtitulo">El «fee switch»: de la promesa a la quema</h3>
          <div className="gbc-body">
            <p>
              Desde 2020 los contratos tenían un interruptor para desviar parte de las comisiones al protocolo.
              Nadie lo encendía. El 25 de diciembre de 2025, la gobernanza aprobó la propuesta «UNIfication» con un 99,9 % de
              los votos, según The Block, y se ejecutó el 29.
            </p>
          </div>
          <GuiaCaptura archivo="/capturas/uniswap/votacion-unification.webp">
            La propuesta UNIfication en la web de gobernanza: 125,3 millones de votos a favor, con un quórum de 40
            millones, ejecutada el 29 de diciembre de 2025.
          </GuiaCaptura>
          <div className="gbc-tabla-caja">
            <table className="gbc-tabla">
              <thead><tr><th>Fondos</th><th>Comisión que paga quien cambia</th><th>Para quien aporta liquidez</th><th>Para el protocolo</th></tr></thead>
              <tbody>
                <tr><td><strong>v2</strong></td><td>0,30 %</td><td>0,25 %</td><td>0,05 %</td></tr>
                <tr><td><strong>v3, niveles bajos</strong></td><td>0,01 % o 0,05 %</td><td>Tres cuartas partes</td><td>Una cuarta parte</td></tr>
                <tr><td><strong>v3, niveles altos</strong></td><td>0,30 % o 1 %</td><td>Cinco sextas partes</td><td>Una sexta parte</td></tr>
              </tbody>
            </table>
          </div>
          <GuiaCaptura archivo="/capturas/uniswap/blog-unification.webp">
            El artículo de Uniswap Labs del 10 de noviembre de 2025 que presentó UNIfication: comisiones del protocolo,
            Unichain y la quema retroactiva.
          </GuiaCaptura>
          <p className="gbc-fuente">
            Fuente: propuesta UNIfication, blog de Uniswap Labs (10 de noviembre de 2025). Empezó por los fondos
            de Ethereum. En julio de 2026 ya cubría v2 y v3 en once redes, según The Block (18 de julio). El 27
            de julio se ejecutó la votación que lo extiende a una parte de los fondos v4, en siete redes.
          </p>
          <div className="gbc-body" style={{ marginTop: 24 }}>
            <p>
              Lo que recoge el protocolo no se reparte. <Anotacion tipo="underline" color="var(--lila)" retraso={300}>Se acumula en un contrato del que solo se puede sacar
              quemando UNI en otro.</Anotacion> Es decir, quien quiera esas comisiones tiene que destruir UNI a cambio. La
              misma propuesta quemó de golpe 100 millones de UNI de la tesorería, una estimación de lo que se
              habría quemado si el interruptor hubiera estado encendido desde el principio.
            </p>
            <p>
              El efecto se puede comprobar en la cadena. Los UNI quemados no se borran: se envían a una dirección
              de la que nadie puede sacarlos. El 19 de diciembre de 2026 esa dirección guardaba 116 millones de
              UNI, <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} animar={false}>el 11,6 % de los 1.000 millones emitidos</Anotacion>, unos 2 millones más
              que a mediados de noviembre. No hay que confundirlo con la{" "}
              <Termino slug="oferta-circulante">oferta circulante</Termino>, que tampoco cuenta los UNI que siguen
              en la tesorería. A cambio, la propuesta reservó 20 millones de UNI al año para financiar el
              desarrollo, desde enero de 2026.
            </p>
            <p>
              <SimboloEstudio tipo="exclamacion" color="coral" margen animar={false} />
              Lo que UNI no es: <Anotacion tipo="underline" color="var(--coral)" retraso={300}>no es una acción ni paga dividendos</Anotacion>. La quema reduce cuántos UNI hay, y que eso se traduzca en
              precio depende del uso de Uniswap y del mercado. Tampoco es necesario para usar Uniswap: puedes
              cambiar tokens toda la vida sin tener ni uno. El 19 de diciembre de 2026 un UNI valía 4,24 €, un 88,7 %
              menos que en su <Termino slug="ath">máximo</Termino> de mayo de 2021 y un 14,7 % menos que un año antes.
            </p>
          </div>
      </GuiaSeccion>

      {/* ── 7 ── */}
      <GuiaSeccion
        id="espana"
        n={7}
        color="lila"
        rotulo="Desde España"
        titulo="Uniswap y Hacienda: cada cambio es una venta"
        enUnaLinea="Cada cambio en Uniswap es una permuta para Hacienda, y lo que cobras por aportar liquidez es rendimiento del capital mobiliario."
      >
          <div className="gbc-body">
            <p>
              <strong>Comprar UNI con euros</strong> es posible en Kraken, Bitvavo y Bit2Me, autorizadas en Europa. Para
              usar Uniswap no lo necesitas.
            </p>
            <p>
              Que no haya registro no cambia nada en tu declaración. Para Hacienda, cambiar un token por otro en
              Uniswap es una <strong><Anotacion tipo="box" color="var(--lila)" grosor={2} relleno={[1, 5]} junta>permuta</Anotacion></strong>: calculas la ganancia o la pérdida en ese momento, con el
              valor de mercado en euros de la operación, aunque no hayas tocado un euro.
            </p>
            <p>
              Un ejemplo. Compraste 1 ETH por 2.000 € y hoy lo cambias por USDC cuando vale 3.000 €. Tienes
              una ganancia de 1.000 €, que va a la base del ahorro. Si después cambias esos USDC por otro token,
              es otra permuta. <Anotacion tipo="underline" color="var(--lila)" grosor={2} animar={false}>Las comisiones de red que pagas en cada cambio cuentan en el cálculo</Anotacion>: lo dice la
              Dirección General de Tributos en su consulta vinculante V0648-24, de 11 de abril de 2024.
            </p>
            <p>
              Aportar liquidez tiene su propio criterio. En esa misma consulta, el contribuyente cobraba
              rendimientos de fondos de liquidez de creadores de mercado automáticos, a través de una plataforma
              que gestionaba su posición. <Anotacion tipo="underline" color="var(--azul)" grosor={2} animar={false}>Hacienda los calificó como rendimiento del capital mobiliario</Anotacion>: se
              valoran en euros el día que los recibes y también van a la base del ahorro.
            </p>
            <p>
              Lo que dejó fuera, de forma expresa, es la entrada y la salida del fondo: recibir y devolver el
              token LP. Así que <Anotacion tipo="underline" color="var(--coral)" grosor={2} animar={false}>no está aclarado si depositar tus dos tokens es, en sí, una permuta</Anotacion>.
            </p>
          </div>
          <Postit color="amarillo" giro={-2}>
            <SimboloEstudio tipo="asterisco" color="cielo" className="postit-esquina" retraso={400} />
            <div className="postit-titulo">Lo que conviene guardar desde el primer cambio</div>
            <div className="postit-cuerpo">
              <p>El identificador de cada operación, que encuentras en el{" "}
              <Termino slug="explorador-de-bloques">explorador de bloques</Termino>, con su fecha y el valor en
              euros de lo que diste y recibiste. En liquidez, además, lo que aportaste, lo que retiraste y las
              comisiones cobradas. En los fondos v2 las comisiones no te llegan aparte, sino que engordan tu parte
              del fondo, así que sin esas notas no hay forma de separarlas.</p>
              <p>Los tramos y el método de cálculo están en la guía de{" "}
              <Link href="/guias/fiscalidad-cripto-espana">fiscalidad de las criptomonedas en España</Link>. Si
              aportas liquidez con cantidades importantes, consulta a un asesor.</p>
            </div>
          </Postit>
          <div className="gbc-body" style={{ marginTop: 20 }}>
            <p>
              Una nota sobre la regulación. El reglamento europeo <Termino slug="mica">MiCA</Termino> deja fuera,
              en su considerando 22, los servicios que se prestan de forma totalmente descentralizada, sin
              intermediarios. Por eso el protocolo Uniswap no está autorizado por la CNMV, y eso tiene una cara b:
              {" "}<Anotacion tipo="underline" color="var(--coral)" retraso={300}>nadie responde si te equivocas de token o firmas lo que no debías</Anotacion>.
            </p>
          </div>
      </GuiaSeccion>

      {/* ── 8 ── */}
      <GuiaSeccion
        id="riesgos"
        n={8}
        color="coral"
        rotulo="Lo que puede salir mal"
        titulo="Los riesgos de Uniswap: tokens falsos, firmas y bots"
        enUnaLinea="Los peligros de Uniswap son tokens falsos, firmas trampa, bots que se cuelan delante y que nadie deshace un error."
      >
          <div className="gbc-body">
            <ul>
              <li><strong>Tokens falsos.</strong> Crear un token y un fondo en Uniswap no exige permiso a nadie. Hay copias de casi todo, con el mismo nombre y el mismo logotipo. El UNI auténtico en Ethereum tiene el contrato 0x1f9840a85d5af5bf1d1762f925bdaddc4201f984: <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} animar={false}>compruébalo siempre en un explorador</Anotacion>.</li>
              <li><strong>Webs y firmas trampa.</strong> El <Termino slug="phishing">phishing</Termino> ya no pide tu <Termino slug="seed-phrase">frase semilla</Termino>: te pide una aprobación o una firma. <Anotacion tipo="underline" color="var(--coral)" retraso={200}>Una firma de permiso no cuesta gas y parece inofensiva, pero puede autorizar a otro a llevarse ese token.</Anotacion> Lee qué firmas y revoca los permisos que ya no uses.</li>
              <li><strong>Los bots del sándwich.</strong> Es una forma de <Termino slug="mev">MEV</Termino>. Un bot ve tu cambio en espera, compra justo antes y vende justo después. Tú pagas más, hasta el límite de tu tolerancia. Hay carteras que envían las operaciones por un canal privado: reducen el riesgo, no lo eliminan.</li>
              <li><strong>La pérdida impermanente.</strong> Si aportas liquidez, una subida fuerte te deja por detrás de quien se quedó quieto. Las comisiones pueden no compensarlo.</li>
              <li><strong>El código.</strong> Los contratos principales llevan años en uso y han sido auditados, pero un <Termino slug="exploit">exploit</Termino> nunca es imposible. Y los hooks de v4 los escribe cualquiera.</li>
              <li><strong>Nadie al otro lado.</strong> Si te equivocas de red, de token o de dirección, no hay servicio de atención que lo deshaga.</li>
              <li><strong>El precio de UNI.</strong> Su volatilidad es la de cualquier criptomoneda. <Anotacion tipo="underline" color="var(--coral)" grosor={2} animar={false}>La quema no garantiza que suba.</Anotacion></li>
            </ul>
          </div>
          <DisclaimerRiesgo variante="general" />
      </GuiaSeccion>

      <GuiaSeccion
        id="preguntas"
        n={9}
        color="cielo"
        rotulo="Dudas sueltas"
        titulo="Preguntas frecuentes sobre Uniswap"
      >
        <div className="gbc-body uni-preguntas">
          <h3>¿Uniswap es seguro?</h3>
          <p>Sus contratos principales llevan años en uso y auditados. El peligro está alrededor: webs falsas, tokens copiados, firmas trampa y bots. Y nadie deshace un error.</p>
          <h3>¿Necesito UNI para usar Uniswap?</h3>
          <p>No. Pagas el gas de la red y la comisión del fondo. UNI sirve para votar.</p>
          <h3>¿Qué es la pérdida impermanente?</h3>
          <p>Lo que deja de ganar quien aporta liquidez frente a haber guardado los dos tokens, porque el fondo va vendiendo lo que sube. Si el precio se duplica, es un 5,7 %.</p>
          <h3>¿Cuántos UNI hay?</h3>
          <p>Se crearon 1.000 millones y no se han emitido más. El 19 de diciembre de 2026, 116 millones estaban quemados.</p>
          <h3>¿Uniswap está autorizado en España?</h3>
          <p>El protocolo no, porque MiCA deja fuera los servicios totalmente descentralizados. Por eso nadie responde si algo sale mal.</p>
          <h3>¿Tributa cambiar un token por otro?</h3>
          <p>Sí: es una permuta. Calculas la ganancia o la pérdida con el valor en euros del momento.</p>
        </div>
      </GuiaSeccion>

      {/* ── Anuncio final ── */}
      <GuiaAnuncio producto="portfolio" estado={d.estado} />

      {/* ── QUIZ ── */}
      <section id="quiz" className="gbc-section">
        <div className="gbc-gc">
          <h2 className="sr-only">Comprueba lo que sabes de Uniswap</h2>
          {d.isRegistered ? <GuideUniswapQuiz /> : <GuideQuizCuenta slug={SLUG} />}
        </div>
      </section>

      <GuiaFinal slug={SLUG}>
        <GuideInteractions {...d.interacciones} />
      </GuiaFinal>

      <Footer />
    </div>
  );
}
