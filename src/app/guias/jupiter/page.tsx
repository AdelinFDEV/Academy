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
import GuideJupiterCambio from "./GuideJupiterCambio";
import GuideJupiterQuiz from "./GuideJupiterQuiz";
import "./jupiter.css";

/**
 * Guía «Qué es Jupiter» (27-12-2026).
 * Consulta objetivo: «qué es jupiter solana».
 *
 * «Jupiter» a secas es un planeta: el H1 y la primera frase dicen Solana y JUP.
 *
 * Lo que tiene y las demás no: el reparto real de una orden leído en su API,
 * una calculadora con cotizaciones reales por tamaño, el resultado de la
 * votación del 27-12-2026 leído en la cadena, quién guarda los JUP y quién
 * puede cambiar los programas.
 *
 * LO QUE CADUCA, y de dónde sale cada cifra (todo leído el 27-12-2026; el
 * detalle, en informes/guia-jupiter-hoja-de-datos.md):
 *  · Cotizaciones y reparto: API pública de Jupiter (lite-api.jup.ag). Si se
 *    vuelven a leer, se cambian también en GuideJupiterCambio.
 *  · Comisiones: docs.jup.ag. Precio, puesto y máximo: CoinGecko.
 *  · Cuota, comisiones cobradas, recompras y depósitos: DefiLlama.
 *  · Oferta, carteras, votaciones y autoridades: la cadena de Solana (RPC).
 *  · Staking de 2027: propuesta del foro oficial, aprobada ese mismo día.
 */
export const metadata = metadatosGuia("jupiter", {
  alternates: { canonical: "/guias/jupiter" },
  title: "Qué es Jupiter en Solana (JUP) y cómo funciona",
  description:
    "Qué es Jupiter en Solana y para qué sirve JUP: cómo reparte tu orden entre fondos, cuánto cobra, quién guarda los tokens y una calculadora con precios reales.",
  openGraph: {
    title: "Qué es Jupiter en Solana (JUP): el buscador de precios, por dentro",
    description:
      "Una orden real repartida entre cuatro fondos, lo que cobra Jupiter, los perpetuos hasta 250x, el token JUP y quién puede cambiar las reglas. Con quiz.",
    type: "article",
  },
});

const SLUG = "jupiter";

const SECCIONES = [
  { id: "que-es", label: "Qué es" },
  { id: "agregador", label: "Cómo reparte tu orden" },
  { id: "comisiones", label: "Cuánto cobra" },
  { id: "productos", label: "Qué más ofrece" },
  { id: "perpetuos", label: "Perpetuos y JLP" },
  { id: "token", label: "El token JUP" },
  { id: "usar", label: "Cómo se usa" },
  { id: "espana", label: "Desde España" },
  { id: "riesgos", label: "Riesgos" },
  { id: "preguntas", label: "Preguntas" },
  { id: "quiz", label: "Quiz" },
];

/** Volumen de 30 días de los agregadores de Solana. DefiLlama, 27-12-2026. `ancho`: cuota / 63,3 × 100. */
const CUOTAS = [
  { nombre: "Jupiter", que: "8.250 millones de dólares", cifra: "63,3 %", ancho: 100 },
  { nombre: "DFlow", que: "2.980 millones", cifra: "22,9 %", ancho: 36.2 },
  { nombre: "OKX Swap", que: "766 millones", cifra: "5,9 %", ancho: 9.3 },
  { nombre: "Titan", que: "659 millones", cifra: "5,1 %", ancho: 8.1 },
];

/** Saldos leídos en la cadena el 27-12-2026. `ancho`: cifra / 1.700 × 100. */
const CARTERAS = [
  { nombre: "Reserva de la comunidad", que: "Cartera fría", cifra: "1.700,0 M", ancho: 100 },
  { nombre: "Reserva del equipo", que: "Cartera fría", cifra: "1.682,7 M", ancho: 99 },
  { nombre: "Litterbox", que: "Lo recomprado", cifra: "205,6 M", ancho: 12.1 },
  { nombre: "Comunidad, uso diario", que: "Paga el staking", cifra: "173,4 M", ancho: 10.2 },
  { nombre: "Equipo, uso diario", que: "Cartera caliente", cifra: "126,4 M", ancho: 7.4 },
];

export default async function JupiterPage() {
  const d = await datosDeGuia(SLUG);

  return (
    <div className="gbc-wrap">
      <GuideBreadcrumbJsonLd slug={SLUG} />
      <SiteNav {...d.nav} />

      <header className="gbc-hero">
        <h1 className="gbc-hero-title">
          Qué es Jupiter en Solana<br />
          <span className="gbc-hero-gold">y para qué sirve su token JUP</span>
        </h1>
        <p className="gbc-respuesta">
          <strong>Jupiter es un buscador de precios para cambiar criptomonedas en la red Solana.</strong> Le dices qué
          tienes y qué quieres, compara decenas de mercados y, si conviene, parte tu orden entre varios. También ofrece
          préstamos y apuestas con dinero prestado. JUP es su token: sirve para votar, no da derecho a sus beneficios.
        </p>
        <p className="gbc-revisado">Revisada el <strong>27 de diciembre de 2026</strong> · Precios pedidos a Jupiter y datos leídos en Solana ese día</p>
      </header>

      <GuiaIndice slug={SLUG} secciones={SECCIONES} />

      {/* ── 1 ── */}
      <GuiaSeccion
        id="que-es"
        n={1}
        color="cielo"
        rotulo="Lo básico"
        titulo="Qué es Jupiter y quién está detrás"
        enUnaLinea="Jupiter busca el mejor cambio entre los mercados de Solana; lo crearon los mismos fundadores que Meteora, y JUP vale un 90 % menos que en su máximo."
      >
        <div className="gbc-body">
          <p>
            Nada que ver con el planeta. En <Link href="/guias/solana">Solana</Link> hay decenas de{" "}
            <Termino slug="dex">exchanges descentralizados</Termino>, cada uno con su precio. Mirarlos de uno en uno no
            tiene sentido. Jupiter lo hace por ti en un instante: es un{" "}
            <Termino slug="agregador-de-dex">agregador</Termino>, como un comparador
            de vuelos, pero de cambios de criptomonedas.
          </p>
          <p>
            Tú conectas tu <Termino slug="wallet">cartera</Termino>, y el cambio lo ejecutan{" "}
            <Termino slug="smart-contract">contratos inteligentes</Termino>. Al cambiar una moneda por otra, Jupiter no
            se queda con tu dinero en ningún momento. Es distinto si lo depositas en sus préstamos o en sus fondos.
          </p>
          <h3 className="gbc-sub">Meow, Siong y la relación con Meteora</h3>
          <p>
            Las caras visibles son dos cofundadores: Meow, que firma con seudónimo, y Siong Ong. El proyecto salió de
            otro anterior, Mercurial. Sus cofundadores lo son también de Meteora, un exchange de Solana, y la propia
            Jupiter lo cuenta en su documentación. Dice que las cuentas van separadas.
          </p>
          <p>
            Esa relación pesó en febrero de 2025. En Meteora se lanzó LIBRA, la{" "}
            <Termino slug="memecoin">memecoin</Termino> que promocionó el presidente de Argentina y que se hundió en
            horas. El cofundador que dirigía Meteora dimitió. Meow negó que nadie de las dos empresas usara información
            privilegiada y anunció una investigación externa. No hemos encontrado su informe publicado.
          </p>
          <p>
            Hubo una demanda colectiva en Nueva York contra Meteora y otros. <strong>Jupiter no figuraba entre los
            demandados.</strong> Según la prensa, la jueza la desestimó el 29 de septiembre de 2026, sin opción de volver a
            presentarla. Lo hizo por motivos legales, sin decidir si los hechos ocurrieron.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Jupiter en cifras</th><th>27 de diciembre de 2026</th></tr></thead>
            <tbody>
              <tr><td><strong>Precio de 1 JUP</strong></td><td>0,184 euros</td></tr>
              <tr><td><strong><Termino slug="market-cap">Capitalización</Termino></strong></td><td>627 millones de euros, puesto 79</td></tr>
              <tr><td><strong><Termino slug="ath">Máximo histórico</Termino></strong></td><td>1,84 euros, el 31 de enero de 2024: hoy está <strong>un 90 %</strong> por debajo</td></tr>
              <tr><td><strong>Último mes y último año</strong></td><td>Baja un 18,9 % y sube un 7,1 %, en euros</td></tr>
              <tr><td><strong>JUP en circulación</strong></td><td>3.402 millones de los 6.861 que existen</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">
          Precio, puesto y circulación: CoinGecko. Relación con Meteora: documentación de Jupiter. Dimisión: The Block,
          18 de febrero de 2025. Demandados: orden del tribunal, caso 1:25-cv-03891. Desestimación: prensa.
        </p>
      </GuiaSeccion>

      {/* ── 2 ── */}
      <GuiaSeccion
        id="agregador"
        n={2}
        color="lila"
        rotulo="Por dentro"
        titulo="Cómo funciona Jupiter: así partió una orden de 100.000 dólares"
        enUnaLinea="Partir una orden grande evita vaciar un solo fondo: con 100.000 dólares, la diferencia fue de 504.346 JUP a 386.544."
      >
        <div className="gbc-body">
          <p>
            Un exchange descentralizado guarda las monedas en{" "}
            <Termino slug="liquidity-pool">fondos de liquidez</Termino>: dos montones, uno de cada moneda. Si compras
            mucho en un fondo pequeño, lo vas vaciando, y cada unidad te sale más cara. Eso es el{" "}
            <Termino slug="impacto-en-el-precio">impacto en el precio</Termino>. La guía de{" "}
            <Link href="/guias/uniswap">Uniswap</Link> explica esa cuenta con números.
          </p>
          <p>
            La solución de un agregador es repartir. El 27 de diciembre de 2026 le pedimos a Jupiter la ruta para
            cambiar 100.000 USDC, una <Termino slug="stablecoin">moneda estable</Termino> que sigue al dólar, por JUP.
            Contestó esto:
          </p>
        </div>
        <PanelDatos color="cielo" rotulo="Ruta real de la API de Jupiter" titulo="100.000 USDC por dos caminos y cuatro mercados">
          <ol className="jup-ruta gbc-pasteles">
            <li>
              <span className="jup-ruta-dato">35 %</span>
              <h3>Directo a JUP</h3>
              <p>35.000 USDC se cambian por JUP en un solo paso, en Scorch.</p>
            </li>
            <li>
              <span className="jup-ruta-dato">65 %</span>
              <h3>Primero, a SOL</h3>
              <p>65.000 USDC se cambian por SOL en BisonFi, donde hay mucho dinero.</p>
            </li>
            <li>
              <span className="jup-ruta-dato">66 + 34</span>
              <h3>De SOL a JUP</h3>
              <p>Ese SOL se parte otra vez: el 66 % va a Meteora y el 34 %, a Orca.</p>
            </li>
          </ol>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            El resultado: unos 502.833 JUP. Todo ocurre en una sola operación, que se cumple entera o se cancela entera.
          </p>
          <p>
            Hay una segunda vía. Jupiter también pide precio a{" "}
            <strong>creadores de mercado</strong>, empresas que ofrecen un cambio cerrado con su propio dinero. Compiten
            con los fondos y gana la mejor oferta. Un rato después, la de un creador de mercado fue de 504.346 JUP.
          </p>
          <p>
            Obligamos a Jupiter a usar un único fondo, el mejor que encontrara en Orca, Raydium o Meteora. Ofreció
            386.544 JUP, <strong>un 23 % menos por los mismos 100.000 dólares</strong>. Con 100 dólares, en cambio, la
            diferencia fue de un 0,1 %. El agregador se nota con órdenes grandes o monedas con poca{" "}
            <Termino slug="liquidez">liquidez</Termino>.
          </p>
        </div>
        <p className="gbc-fuente">
          Cotizaciones pedidas a la API pública de Jupiter el 27 de diciembre de 2026, sin ejecutar ninguna. Cambian a cada segundo.
        </p>
      </GuiaSeccion>

      {/* ── 3 ── */}
      <GuiaSeccion
        id="comisiones"
        n={3}
        color="amarillo"
        rotulo="Lo que pagas"
        titulo="Cuánto cobra Jupiter y cuánto recibes de verdad"
        enUnaLinea="Jupiter cobra entre un 0 y un 0,5 %; en una moneda con poca liquidez, lo caro no es la comisión, sino mover el precio."
      >
        <div className="gbc-body">
          <p>
            Jupiter tiene dos modos. <strong>Ultra</strong> viene puesto por defecto: elige la ruta y los ajustes, y
            cobra comisión. El <strong>manual</strong> no la cobra, pero los ajustes son cosa tuya y no te protege de los
            bots que se cuelan delante de tu orden, el llamado <Termino slug="mev">MEV</Termino>.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Lo que cambias, en modo Ultra</th><th>Comisión de Jupiter</th><th>Con 1.000 dólares</th></tr></thead>
            <tbody>
              <tr><td><strong>SOL o monedas estables por JUP</strong></td><td>0 %</td><td>0 $</td></tr>
              <tr><td><strong>Una moneda estable por otra</strong></td><td>0 %</td><td>0 $</td></tr>
              <tr><td><strong>SOL por monedas estables, o al revés</strong></td><td>0,02 %</td><td>0,20 $</td></tr>
              <tr><td><strong>Casi todo lo demás</strong></td><td>0,1 %</td><td>1 $</td></tr>
              <tr><td><strong>Monedas con menos de 24 horas</strong></td><td>0,5 %</td><td>5 $</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body" style={{ marginTop: 20 }}>
          <p>
            <strong>La aplicación del móvil cobra más:</strong> un 0,1 % entre SOL y monedas estables, cinco veces lo que la web,
            y un 0,2 % en la mayoría de monedas. Aparte pagas la comisión de Solana.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/jupiter/comisiones-ultra.webp">
          La tabla oficial: el modo Ultra cobra de 0 a 0,5 % y el manual, nada. Las órdenes con precio límite y las
          compras periódicas llevan su propia tarifa.
        </GuiaCaptura>
        <Practica titulo="¿Cuánto recibes al cambiar en Jupiter?">
          <GuideJupiterCambio />
        </Practica>
        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            La calculadora usa cotizaciones reales, no una fórmula. Cambiar 1.000 dólares por SOL costaba 0,83 dólares.
            Cambiar 100.000, unos 44,50. SOL tiene tanto mercado que apenas se entera.
          </p>
          <p>
            Prueba ahora KMNO, una moneda mucho menor. Con 10.000 dólares pierdes 37. Con 100.000 pierdes{" "}
            <strong>63.832</strong>: no hay suficientes KMNO a la venta y la orden arrasa con todo. Ningún agregador
            fabrica liquidez donde no la hay.
          </p>
          <p>
            Queda el <Termino slug="slippage">deslizamiento</Termino>: lo que se mueve el precio entre que firmas y se
            ejecuta. La tolerancia es lo peor que aceptas. Si pones un 5 % en una orden de 1.000 dólares, das permiso
            para recibir hasta 50 menos.
          </p>
        </div>
        <p className="gbc-fuente">Comisiones: documentación de Jupiter, «Ultra Mode», «Manual Mode» y «Mobile fees». Cotizaciones: API pública, 27 de diciembre de 2026.</p>
      </GuiaSeccion>

      {/* ── Anuncio de media guía ── */}
      <GuiaAnuncio producto="portfolio" variante="compacto" estado={d.estado} />

      {/* ── 4 ── */}
      <GuiaSeccion
        id="productos"
        n={4}
        color="menta"
        rotulo="Lo que hay de verdad"
        titulo="Para qué se usa Jupiter hoy: cambios, préstamos y mucho más"
        enUnaLinea="Jupiter mueve el 63 % de lo que pasa por los agregadores de Solana, y ya guarda más dinero en préstamos que en ningún otro producto."
      >
        <div className="gbc-body">
          <p>
            Sigue siendo el agregador más usado de Solana, aunque ya no está solo. En los últimos 30 días pasaron por
            estos servicios 13.033 millones de dólares:
          </p>
        </div>
        <PanelDatos color="lila" rotulo="Agregadores de Solana, últimos 30 días" titulo="Casi dos de cada tres dólares pasan por Jupiter">
          <ul className="jup-barras gbc-pasteles">
            {CUOTAS.map((c) => (
              <li key={c.nombre}>
                <span className="jup-barra-nombre">{c.nombre}<small>{c.que}</small></span>
                <span className="jup-barra" aria-hidden="true"><i style={{ width: `${c.ancho}%` }} /></span>
                <strong>{c.cifra}</strong>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>Alrededor del buscador ha crecido un pequeño banco. Lo principal, a 27 de diciembre de 2026:</p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Producto</th><th>Qué hace</th><th>Tamaño</th></tr></thead>
            <tbody>
              <tr><td><strong>Jupiter Lend</strong></td><td><Termino slug="lending">Préstamos</Termino>: depositas y cobras interés, o dejas una <Termino slug="colateral">garantía</Termino> y pides</td><td>911 millones de dólares depositados, más 828 prestados</td></tr>
              <tr><td><strong>JLP</strong></td><td>El fondo que hace de rival de quienes apuestan en los perpetuos</td><td>558 millones</td></tr>
              <tr><td><strong>JupSOL</strong></td><td><Termino slug="staking-liquido">Staking líquido</Termino> de SOL</td><td>294 millones</td></tr>
              <tr><td><strong>JupUSD</strong></td><td>Moneda estable hecha con Ethena</td><td>39 millones; llegó a 83 en marzo</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body" style={{ marginTop: 20 }}>
          <p>
            Hay más: <Termino slug="mercado-de-prediccion">mercados de predicción</Termino>, una herramienta para lanzar
            monedas, aplicación móvil y una tarjeta de pago. También un juego de azar con sobres sorpresa y 1000x, una
            versión de prueba para apostar con hasta 1.000 veces tu dinero. En 1000x, según sus propias reglas, un movimiento de entre un
            0,1 y un 0,2 % en contra puede dejarte a cero, y una ganancia grande puede quedarse sin pagar.
          </p>
          <p>
            JupUSD está respaldada por otras dos monedas estables, sobre todo USDtb. Solo empresas registradas pueden
            canjearla por ellas; tú tienes que venderla en el mercado. Y no da intereses por tenerla.
          </p>
        </div>
        <p className="gbc-fuente">Volumen y dinero depositado: DefiLlama, 27 de diciembre de 2026. Productos: documentación de Jupiter.</p>
      </GuiaSeccion>

      {/* ── 5 ── */}
      <GuiaSeccion
        id="perpetuos"
        n={5}
        color="cielo"
        rotulo="El otro negocio"
        titulo="Los perpetuos de Jupiter y el fondo JLP: quién gana y quién pierde"
        enUnaLinea="En los perpetuos de SOL, ETH y BTC apuestas contra el fondo JLP: si te liquidan, pierdes toda la garantía, y si ganas, paga el fondo."
      >
        <div className="gbc-body">
          <p>
            Un <Termino slug="contrato-perpetuo">contrato perpetuo</Termino> es una apuesta sobre el precio que no
            caduca. Con <Termino slug="apalancamiento">apalancamiento</Termino>, 100 dólares juegan como si fueran 1.000
            o más. Jupiter deja llegar a <strong>250x</strong> en SOL, ETH y BTC. Es su mayor fuente de comisiones: 136
            millones de dólares en un año, algo más de la mitad del total.
          </p>
          <p>
            Cada apertura cuesta un 0,06 % del tamaño de la apuesta, no de tu dinero, más un 0,01 % como mínimo por mover
            el precio. Al cerrar, lo mismo. Además pagas un alquiler por hora. Con 100 dólares a 10x, entrar y salir cuesta 1,40 dólares.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Pones 100 dólares a que sube, con…</th><th>Tu apuesta vale</th><th>Lo pierdes todo si baja un</th></tr></thead>
            <tbody>
              <tr><td><strong>5x</strong></td><td>500 $</td><td>19,7 %</td></tr>
              <tr><td><strong>10x</strong></td><td>1.000 $</td><td>9,7 %</td></tr>
              <tr><td><strong>50x</strong></td><td>5.000 $</td><td>1,7 %</td></tr>
              <tr><td><strong>100x</strong></td><td>10.000 $</td><td>0,7 %</td></tr>
              <tr><td><strong>250x</strong></td><td>25.000 $</td><td>0,06 %</td></tr>
            </tbody>
          </table>
        </div>
        <GuiaCaptura archivo="/capturas/jupiter/perpetuos-liquidacion.webp">
          La advertencia oficial, en el recuadro amarillo: al liquidarte se quedan con toda la garantía que te quede.
        </GuiaCaptura>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Esa pérdida total al cerrarte a la fuerza, la <Termino slug="liquidacion">liquidación</Termino>, es la regla
            de estos tres mercados. Desde septiembre de 2026 hay otros en pruebas, con HYPE, ZEC o acciones, que
            funcionan con <Termino slug="libro-de-ordenes">libro de órdenes</Termino> y otras normas.
          </p>
          <h3 className="gbc-sub">JLP: ponerse en el lugar de la casa</h3>
          <p>
            ¿Contra quién apuestas? Contra un fondo común con SOL, ether, bitcoin y dólares digitales. Quien compra JLP
            compra una parte. Se queda el 75 % de las comisiones y lo que pierden los demás.{" "}
            <strong>Cuando los demás ganan, paga él.</strong>
          </p>
          <p>
            Y no es una cuenta de ahorro. JLP ya lleva las comisiones dentro de su precio, y aun así cayó un 25,6 % en un
            año, de 4,52 a 3,36 dólares. También lleva SOL, que en ese tiempo perdió un 51 %. El rendimiento anual que enseña la
            web no cuenta esa caída ni lo que ganen los apostantes.
          </p>
        </div>
        <p className="gbc-fuente">
          Reglas y comisiones: documentación de Jupiter Perps y JLP. Tabla: cálculo propio con su fórmula, sin contar el
          alquiler por hora, que la empeora. Comisiones de un año: DefiLlama. Precio de JLP y SOL: CoinGecko, en dólares.
        </p>
      </GuiaSeccion>

      {/* ── 6 ── */}
      <GuiaSeccion
        id="token"
        n={6}
        color="amarillo"
        rotulo="La moneda"
        titulo="Qué es el token JUP: votos, recompras y quién lo guarda"
        enUnaLinea="JUP da voto, no beneficios; Jupiter recompra con la mitad de sus ingresos, y cinco carteras del proyecto guardan el 57 % de lo que existe."
      >
        <div className="gbc-body">
          <p>
            JUP es un <Termino slug="token-de-gobernanza">token de gobernanza</Termino>. Quien lo bloquea vota en las
            decisiones del proyecto. No es una acción: la documentación dice que no da derecho a una parte directa de
            las comisiones. Tampoco hace falta para usar Jupiter.
          </p>
          <h3 className="gbc-sub">De 10.000 millones a 6.861</h3>
          <p>
            Se crearon 10.000 millones en enero de 2024, mitad para el equipo y mitad para la comunidad. Un año después
            se destruyeron 3.000 millones, en una <Termino slug="quema-de-tokens">quema</Termino> aprobada por votación.
            Ninguno estaba circulando. Hubo dos grandes repartos gratuitos, los llamados <em>Jupuary</em>: 1.000 millones en 2024 y 700
            reservados en 2025.
          </p>
          <p>
            El tercero no llegó. En febrero de 2026, el 75 % de los votos eligió la «emisión neta cero»: aplazar ese{" "}
            <Termino slug="airdrop">reparto</Termino> sin fecha y parar las entregas al equipo. <strong>Aplazar no es
            quemar.</strong> Esos JUP siguen existiendo.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/jupiter/voto-emision-cero.webp">
          La propuesta de emisión neta cero en el foro oficial. Recuerda que la mitad de los ingresos va a recomprar JUP.
        </GuiaCaptura>
        <PanelDatos color="menta" rotulo="Quién guarda los JUP, leído en Solana" titulo="Cinco carteras del proyecto tienen 3.888 millones">
          <ul className="jup-barras gbc-pasteles">
            {CARTERAS.map((c) => (
              <li key={c.nombre}>
                <span className="jup-barra-nombre">{c.nombre}<small>{c.que}</small></span>
                <span className="jup-barra" aria-hidden="true"><i style={{ width: `${c.ancho}%` }} /></span>
                <strong>{c.cifra}</strong>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Es el 57 % de todo lo que existe. Al crear el token, Jupiter explicó que las cuatro carteras de reserva
            necesitan 4 firmas de 7 para moverse y que no pueden votar. Es una{" "}
            <Termino slug="multifirma">multifirma</Termino>.
          </p>
          <h3 className="gbc-sub">Las recompras: 107 millones y un precio que no sube</h3>
          <p>
            Desde febrero de 2025, la mitad de los ingresos de cambios y perpetuos se dedica a la{" "}
            <Termino slug="recompra-de-tokens">recompra de JUP</Termino>. Lo comprado va a una cartera llamada Litterbox,
            la caja de arena del gato. Los préstamos, las predicciones y el juego de azar no aportan.
          </p>
          <p>
            DefiLlama calcula unos 107 millones de dólares, 36 de ellos en el último año. En enero de 2026 Siong Ong preguntó en público si
            merecía la pena, porque el precio «no se movió mucho». No encontramos una decisión formal, y siguen: 2,2
            millones en los últimos 30 días. En noviembre de 2025 se votó quemar los unos 130 millones de JUP de la Litterbox. Hoy vuelve a guardar
            205,6 millones, y el proyecto ha anunciado otra votación sobre ellos para principios de 2027.
          </p>
        </div>
        <p className="gbc-fuente">
          Uso del token y quemas: documentación y foro de Jupiter. Oferta, carteras y votos: lectura propia en Solana, 27 de
          diciembre de 2026. Recompras: DefiLlama. Frase de Siong Ong: publicación en X de enero de 2026, citada por la prensa.
        </p>
      </GuiaSeccion>

      {/* ── 7 ── */}
      <GuiaSeccion
        id="usar"
        n={7}
        color="lila"
        rotulo="Paso a paso"
        titulo="Cómo usar Jupiter sin sustos, y qué da el staking de JUP"
        enUnaLinea="Antes de firmar, mira la dirección de la moneda, lo que recibes y el impacto; el staking de JUP pagará en 2027 la mitad que hasta ahora."
      >
        <div className="gbc-body">
          <p>Para un cambio normal necesitas una cartera de Solana y un poco de SOL para la red. Después:</p>
        </div>
        <PanelDatos color="amarillo" rotulo="Antes de firmar" titulo="Cuatro comprobaciones de un minuto">
          <ol className="jup-pasos gbc-pasteles">
            <li><h3>La web</h3><p>Escribe jup.ag a mano y guárdala. No entres desde un anuncio ni desde un mensaje.</p></li>
            <li><h3>La moneda</h3><p>Cualquiera puede crear una con el mismo nombre. Compara su dirección con la de la web oficial.</p></li>
            <li><h3>Lo que recibes</h3><p>Mira la cantidad final y el impacto. Si pasa del 1 %, prueba con menos o en varias veces.</p></li>
            <li><h3>La firma</h3><p>Lee lo que te pide la cartera. Un cambio no necesita tu frase de recuperación. Nunca.</p></li>
          </ol>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Si no tienes prisa, puedes dejar una <Termino slug="orden-limitada">orden limitada</Termino>, que solo se
            ejecuta a tu precio, o programar compras pequeñas cada cierto tiempo, el <Termino slug="dca">DCA</Termino>.
          </p>
          <h3 className="gbc-sub">El staking de JUP: del 18 % al 8,8 %</h3>
          <p>
            Bloquear JUP da voto y unas recompensas trimestrales, las ASR. Es un{" "}
            <Termino slug="staking">staking</Termino> peculiar: no protege ninguna red, reparte tokens de la reserva de la
            comunidad. En 2026 fueron 50 millones por trimestre. Con unos 1.168 millones bloqueados, en torno a un 18 % al
            año.
          </p>
          <p>
            La votación que cerró este mismo 27 de diciembre lo deja en <strong>25 millones por trimestre durante
            2027</strong>. Ganó con el 83 % de los votos; la alternativa era acabar con el programa. Si no cambia lo
            bloqueado, sale en torno a un 8,8 %. Con 1.000 JUP serían unos 86 al año sin reinvertirlos, unos 16 euros al precio de hoy.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/jupiter/voto-staking-2027.webp">
          La propuesta aprobada: 100 millones de JUP para 2027, la mitad que en 2026. Quiere frenar a quien cobra el
          staking mientras apuesta a que JUP baja.
        </GuiaCaptura>
        <GuiaNota color="amarillo">
          <div className="gbc-nota-titulo">La letra pequeña</div>
          <div className="gbc-nota-cuerpo">
            <p>Las recompensas no llegan solas: hay que reclamarlas en plazo o se pierden. En la última ronda publicada hacía
            falta una media de 50 JUP bloqueados. Para sacarlos se espera 7 días. Y cobras en JUP, que ha bajado un 18,9 %
            en un mes: más que todo el rendimiento previsto para 2027.</p>
          </div>
        </GuiaNota>
        <p className="gbc-fuente">
          Staking: documentación de Jupiter y foro oficial. Resultado del voto: leído en el programa de votación en
          Solana, 373,4 millones de JUP a favor de prorrogar y 77,3 a favor de terminar.
        </p>
      </GuiaSeccion>

      {/* ── 8 ── */}
      <GuiaSeccion
        id="espana"
        n={8}
        color="menta"
        rotulo="Si vives en España"
        titulo="Jupiter desde España: comprar JUP y qué pide Hacienda"
        enUnaLinea="JUP se compra con euros en Kraken, Bitvavo y Bit2Me; cada cambio que hagas en Jupiter cuenta para Hacienda, aunque no toques un euro."
      >
        <div className="gbc-body">
          <p>
            <strong>Comprar.</strong> El 27 de diciembre de 2026 tenían JUP con euros Kraken, Bitvavo y Bit2Me, tres{" "}
            <Termino slug="exchange">exchanges</Termino> autorizados bajo <Termino slug="mica">MiCA</Termino>, la norma
            europea. Bitvavo cobra 3 JUP, unos 55 céntimos, por enviarlo a tu cartera, y lo hace por Solana.
          </p>
          <p>
            <strong>Jupiter es otra cosa.</strong> No aparece en el registro europeo de proveedores
            autorizados que consultamos ese día. Si algo sale mal, no hay un servicio de reclamaciones español detrás.
          </p>
          <p>
            <strong>Los perpetuos.</strong> El supervisor europeo, la ESMA, avisó en febrero de 2026: es probable que
            estos contratos entren en las normas de los <Termino slug="cfd">CFD</Termino>. En España, un CFD sobre
            criptomonedas para particulares no puede pasar de 2x. Jupiter ofrece 250x.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Lo que haces</th><th>Lo que ve Hacienda</th></tr></thead>
            <tbody>
              <tr><td><strong>Cambias una cripto por otra en Jupiter</strong></td><td>Una <Termino slug="permuta">permuta</Termino>: calculas lo que ganas o pierdes con la que entregas</td></tr>
              <tr><td><strong>Programas 52 compras semanales con USDC</strong></td><td>52 permutas. Descarga el historial</td></tr>
              <tr><td><strong>Cobras las recompensas del staking</strong></td><td><Termino slug="rendimiento-del-capital-mobiliario">Rendimiento del capital mobiliario</Termino>, por su valor el día que las recibes (criterio de la consulta V1766-22)</td></tr>
              <tr><td><strong>Vendes JUP por euros</strong></td><td><Termino slug="ganancia-patrimonial">Ganancia o pérdida</Termino>, con el método <Termino slug="fifo">FIFO</Termino></td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">
          Compra con euros: API de Kraken y Bitvavo, web de Bit2Me. Autorizaciones: registro de la ESMA. Límite de los
          CFD: resolución de la CNMV de 27 de junio de 2019. El método completo, en la guía de{" "}
          <Link href="/guias/fiscalidad-cripto-espana">fiscalidad de las criptomonedas en España</Link>.
        </p>
      </GuiaSeccion>

      {/* ── 9 ── */}
      <GuiaSeccion
        id="riesgos"
        n={9}
        color="coral"
        rotulo="Lo que puede salir mal"
        titulo="Los riesgos de Jupiter y del token JUP"
        enUnaLinea="Los programas pueden cambiarse, los préstamos comparten dinero entre sí, y JUP vale un 90 % menos que en 2024 pese a las recompras."
      >
        <div className="gbc-body">
          <ul>
            <li><strong>Alguien puede cambiar los programas.</strong> Son <Termino slug="contrato-actualizable">contratos actualizables</Termino>. El de los cambios se modificó por última vez el 21 de diciembre de 2026, y el de los perpetuos, el día 5. Los controlan cuentas gestionadas por otro programa, lo habitual en las firmas compartidas. No hemos podido leer cuántas firmas exige cada una.</li>
            <li><strong>Los préstamos no están aislados del todo.</strong> En diciembre de 2025, un directivo admitió que anunciar «cero riesgo de contagio» en Jupiter Lend no era «100 % correcto». Los depósitos se reutilizan dentro del mismo sistema.</li>
            <li><strong>La identidad, robada.</strong> En febrero de 2025 hackearon su cuenta de X y anunciaron una moneda falsa. Un mensaje de la cuenta oficial no basta como prueba.</li>
            <li><strong>Los fallos ajenos.</strong> JLP se usa como garantía en otras plataformas. En abril de 2026 robaron unos 285 millones de dólares de Drift, incluidos unos 155 en JLP. Jupiter dijo que no le afectaba.</li>
            <li><strong>La oferta que espera.</strong> Circula la mitad de los JUP que existen. Las reservas están paradas por una votación, y otra votación puede moverlas.</li>
            <li><strong>Menos dinero para recomprar.</strong> En enero de 2026 se dedicaron 5,8 millones de dólares a recompras; en diciembre, hasta el día 27, unos 2.</li>
            <li><strong>El precio.</strong> JUP está un 90 % por debajo de su máximo. Esa <Termino slug="volatilidad">volatilidad</Termino> puede pesar más que cualquier recompensa.</li>
          </ul>
          <p>
            A favor: los programas han pasado auditorías de varias firmas, y no hemos encontrado un robo que explotara
            un fallo de los contratos de Jupiter en 2026. Eso habla del pasado, no garantiza lo que venga.
          </p>
        </div>
        <p className="gbc-fuente">
          Programas: lectura propia en Solana, 27 de diciembre de 2026. Préstamos y cuenta de X: The Block, 6 de diciembre
          y 5 de febrero de 2025. Drift: Elliptic y prensa. Recompras: DefiLlama.
        </p>
        <DisclaimerRiesgo variante="general" />
      </GuiaSeccion>

      {/* ── 10 ── */}
      <GuiaSeccion
        id="preguntas"
        n={10}
        color="cielo"
        rotulo="Dudas sueltas"
        titulo="Preguntas frecuentes sobre Jupiter"
      >
        <div className="gbc-body jup-preguntas">
          <h3>¿Jupiter es un exchange?</h3>
          <p>No como Kraken. Es un agregador: busca el cambio en otros mercados y lo ejecuta desde tu cartera, sin cuenta ni registro. Sus perpetuos y préstamos sí son productos propios.</p>
          <h3>¿Necesito tener JUP para usar Jupiter?</h3>
          <p>No. Para cambiar monedas basta con lo que quieras cambiar y un poco de SOL para la comisión de la red.</p>
          <h3>¿Jupiter solo funciona en Solana?</h3>
          <p>Sus cambios se ejecutan en Solana. Para traer monedas de otra red tiene un servicio de puentes, que añade otro coste y otro riesgo.</p>
          <h3>¿Habrá otro Jupuary?</h3>
          <p>No hay fecha. La votación de febrero de 2026 lo aplazó sin plazo, y los 700 millones de JUP previstos volvieron a la reserva. Desconfía de cualquier web que te pida conectar la cartera para reclamarlo.</p>
          <h3>¿Tener JUP da parte de los beneficios?</h3>
          <p>No de forma directa. La mitad de los ingresos de cambios y perpetuos se usa para recomprar JUP, pero nadie te paga por tenerlo.</p>
          <h3>¿Jupiter y Meteora son lo mismo?</h3>
          <p>No. Comparten cofundadores, y Meteora es uno de los mercados donde Jupiter busca precio. Jupiter dice que sus ingresos y sus cuentas van separados.</p>
        </div>
      </GuiaSeccion>

      {/* ── Anuncio final ── */}
      <GuiaAnuncio producto="cursos" estado={d.estado} />

      {/* ── QUIZ ── */}
      <section id="quiz" className="gbc-section">
        <div className="gbc-gc">
          <h2 className="sr-only">Comprueba lo que sabes de Jupiter</h2>
          {d.isRegistered ? <GuideJupiterQuiz /> : <GuideQuizCuenta slug={SLUG} />}
        </div>
      </section>

      <GuiaFinal slug={SLUG}>
        <GuideInteractions {...d.interacciones} />
      </GuiaFinal>

      <Footer />
    </div>
  );
}
