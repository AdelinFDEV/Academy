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
import GuidePythDesbloqueo from "./GuidePythDesbloqueo";
import GuidePythQuiz from "./GuidePythQuiz";
import "./pyth-network.css";

/**
 * Guía «Qué es Pyth Network (PYTH)». Consulta: «qué es pyth network».
 *
 * Qué añade frente a lo que hay en español: que los datos son de pago desde
 * agosto de 2026, que el staking ya no paga, las redes que se quedaron fuera,
 * lo que ingresa y compra de verdad la reserva, y el desbloqueo que falta.
 *
 * Caduca: precio; lectura del precio de Bitcoin y su intervalo; publicadores y
 * redes; dinero que depende (DefiLlama); ingresos y reserva (informes mensuales
 * en forum.pyth.network); staking; desbloqueo de mayo de 2027 (pieza incluida).
 *
 * Fuentes y fechas: informes/guia-pyth-network-hoja-de-datos.md
 */
const SLUG = "pyth-network";

export const metadata = metadatosGuia("pyth-network", {
  title: "Qué es Pyth Network (PYTH) y cómo funciona",
  description:
    "Qué es Pyth Network: el oráculo que lleva precios a las blockchains. De dónde salen, cuánto ingresa, para qué sirve PYTH y qué pasa en mayo de 2027.",
  alternates: { canonical: "/guias/pyth-network" },
  openGraph: {
    title: "Qué es Pyth Network (PYTH) y cómo funciona",
    description: "Quién pone los precios, cuánto ingresa, para qué sirve la moneda PYTH y cuánta falta por salir.",
    url: "/guias/pyth-network",
    type: "article",
  },
});

const SECCIONES = [
  { id: "que-es", label: "Qué es" },
  { id: "precio", label: "Cómo se forma un precio" },
  { id: "pull", label: "Quién lo lleva a la red" },
  { id: "uso", label: "Quién lo usa" },
  { id: "negocio", label: "Ingresos y reserva" },
  { id: "moneda", label: "La moneda PYTH" },
  { id: "staking", label: "Staking" },
  { id: "espana", label: "Desde España" },
  { id: "riesgos", label: "Riesgos" },
  { id: "preguntas", label: "Preguntas" },
  { id: "quiz", label: "Quiz" },
];

/** Compras de la reserva, mes a mes. Informes del foro de Pyth. `ancho`: cifra / 19,18 × 100. */
const COMPRAS = [
  { mes: "Agosto", dinero: "25.701 $", cifra: "0,67 M", ancho: 3.5 },
  { mes: "Septiembre", dinero: "161.714 $", cifra: "2,58 M", ancho: 13.5 },
  { mes: "Octubre", dinero: "1.071.505 $ y 970 SOL", cifra: "15,11 M", ancho: 78.8 },
  { mes: "Noviembre", dinero: "621.330 $", cifra: "10,79 M", ancho: 56.2 },
  { mes: "Diciembre", dinero: "754.557 $ y 8.610 INJ", cifra: "19,18 M", ancho: 100 },
];

/** Reparto inicial de los 10.000 millones. Documentación oficial. */
const REPARTO = [
  { nombre: "Ecosistema", cifra: "52 %", ancho: 100 },
  { nombre: "Publicadores de precios", cifra: "22 %", ancho: 42.3 },
  { nombre: "Desarrollo del protocolo", cifra: "10 %", ancho: 19.2 },
  { nombre: "Ventas privadas", cifra: "10 %", ancho: 19.2 },
  { nombre: "Comunidad y lanzamiento", cifra: "6 %", ancho: 11.5 },
];

export default async function PythNetworkPage() {
  const d = await datosDeGuia(SLUG);

  return (
    <div className="gbc-wrap">
      <GuideBreadcrumbJsonLd slug={SLUG} />
      <SiteNav {...d.nav} />

      <header className="gbc-hero">
        <h1 className="gbc-hero-title">
          Qué es Pyth Network (PYTH),<br />
          <span className="gbc-hero-gold">el oráculo que lleva los precios a la blockchain</span>
        </h1>
        <p className="gbc-respuesta">
          <strong>Pyth Network es un servicio que dice a las aplicaciones de blockchain cuánto vale algo en este momento:</strong>{" "}
          Bitcoin, una acción, el oro o el euro. Reúne los precios de más de cien bolsas y firmas de inversión, y los
          resume en uno. PYTH es su moneda: sirve para votar, no para pagar los datos.
        </p>
        <p className="gbc-revisado">Revisada el <strong>27 de diciembre de 2026</strong> · Precios leídos en la cadena e ingresos sacados de los informes de Pyth</p>
      </header>

      <GuiaIndice slug={SLUG} secciones={SECCIONES} />

      {/* ── 1 ── */}
      <GuiaSeccion
        id="que-es"
        n={1}
        color="cielo"
        rotulo="Lo básico"
        titulo="Qué es Pyth Network y quién está detrás"
        enUnaLinea="Pyth es un oráculo de precios nacido en 2021 en torno a Jump, que hoy desarrolla Douro Labs y cuya moneda vale un 96,6 % menos que en su máximo."
      >
        <div className="gbc-body">
          <p>
            Una <Termino slug="blockchain">blockchain</Termino> no puede mirar internet. No sabe a cuánto está Bitcoin
            si nadie se lo dice. Quien se lo dice es un <Termino slug="oraculo">oráculo</Termino>, y Pyth es uno
            especializado en precios.
          </p>
          <p>
            <strong>Un ejemplo.</strong> Dejas 1.000 € en ether como garantía y pides prestados 700 € en una aplicación. Si
            el ether cae, la aplicación tiene que vender tu garantía antes de que valga menos que la deuda. Para
            saber cuándo hacerlo, pregunta el precio. Si el precio está mal, te vende sin motivo.
          </p>
          <h3 className="gbc-sub">Quién lo hizo y quién lo lleva hoy</h3>
          <ul>
            <li><strong>Jump.</strong> Pyth se presentó en 2021 con el impulso de Jump Trading, una de las grandes firmas de negociación rápida, y arrancó sobre <Link href="/guias/solana">Solana</Link>.</li>
            <li><strong>Douro Labs.</strong> La empresa que lo desarrolla y vende. La fundaron en 2023 Mike Cahill, Jayant Krishnamurthy y Ciarán Cronin; tiene su sede en Oporto.</li>
            <li><strong>Pyth Data Association.</strong> Una asociación suiza que apoya la red.</li>
            <li><strong>La <Termino slug="dao">DAO</Termino>.</strong> Los dueños de PYTH que votan, con un consejo de ocho personas que ejecuta lo aprobado.</li>
          </ul>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>PYTH en cifras</th><th>27 de diciembre de 2026</th></tr></thead>
            <tbody>
              <tr><td><strong>Precio</strong></td><td>0,0374 €: un 28 % menos que hace un año, en euros</td></tr>
              <tr><td><strong><Termino slug="market-cap">Capitalización</Termino></strong></td><td>Unos 295 millones de euros, puesto 115</td></tr>
              <tr><td><strong><Termino slug="ath">Máximo histórico</Termino></strong></td><td>1,099 €, el 15 de marzo de 2024: hoy, un 96,6 % menos</td></tr>
              <tr><td><strong>Mínimo histórico</strong></td><td>0,0256 €, el 6 de junio de 2026</td></tr>
              <tr><td><strong><Termino slug="oferta-circulante">En circulación</Termino></strong></td><td>7.875 millones de 10.000</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">Precio y oferta: CoinGecko. Douro Labs: su nota de lanzamiento, agosto de 2023. Asociación y consejo: Pyth.</p>
      </GuiaSeccion>

      {/* ── 2 ── */}
      <GuiaSeccion
        id="precio"
        n={2}
        color="lila"
        rotulo="Por dentro"
        titulo="Cómo funciona Pyth Network: muchos precios y un margen de duda"
        enUnaLinea="Pyth junta lo que dicen varias firmas, publica el valor central y añade cuánto discrepan entre ellas."
      >
        <div className="gbc-body">
          <p>
            Quienes envían los precios se llaman <strong>publicadores</strong>, y son empresas que negocian esos activos o
            gestionan el mercado. Pyth cuenta más de 138. En su lista están Cboe, Coinbase, Jane Street, Virtu, Fidelity,
            Binance y Revolut.
          </p>
          <p>
            Bitcoin no tiene un precio único: cada bolsa marca el suyo. Pyth recoge los de sus publicadores y se queda
            con la <Termino slug="mediana">mediana</Termino>, el valor que deja la mitad por encima y la mitad por debajo.
            Así, uno que se equivoque pesa poco.
          </p>
          <h3 className="gbc-sub">El intervalo de confianza</h3>
          <p>
            Junto al precio, Pyth publica un segundo número: <strong>cuánto discrepan los publicadores</strong>. Se
            escribe con un «más o menos».
          </p>
        </div>
        <PanelDatos color="cielo" rotulo="Leído en Arbitrum el 27 de diciembre de 2026, a las 17:48 UTC" titulo="El precio y su margen">
          <ul className="pyt-lecturas gbc-pasteles">
            <li><h3>Bitcoin</h3><strong>49.975,66 $</strong><span>± 29,93 $</span><small>Un 0,06 % de duda</small></li>
            <li><h3>Ether</h3><strong>1.600,81 $</strong><span>± 0,73 $</span><small>Un 0,05 % de duda</small></li>
            <li><h3>SOL</h3><strong>60,74 $</strong><span>± 0,04 $</span><small>Un 0,06 % de duda</small></li>
          </ul>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            Un margen de 30 dólares en 50.000 dice que casi todos ven lo mismo. Si fuera de 5.000, algo iría mal: un
            mercado parado, una caída brusca o un publicador averiado. Una aplicación prudente deja de liquidar en ese
            momento.
          </p>
          <p>
            <strong>Lo que no dice:</strong> hacia dónde irá el precio ni cuánto se moverá mañana. Solo mide el
            desacuerdo de ahora.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/pyth-network/intervalo-de-confianza.webp">
          Pyth lo explica con un Bitcoin a 50.000 dólares, más o menos 10, y recuerda que ningún activo tiene un precio
          único.
        </GuiaCaptura>
        <p className="gbc-fuente">
          Lecturas: contrato de Pyth en Arbitrum. Publicadores: web de Pyth. Método: su documentación, que avisa de que el
          intervalo es todavía un campo experimental.
        </p>
      </GuiaSeccion>

      {/* ── 3 ── */}
      <GuiaSeccion
        id="pull"
        n={3}
        color="amarillo"
        rotulo="Quién lleva el dato"
        titulo="El modelo pull de Pyth frente al de Chainlink"
        enUnaLinea="En Pyth, el precio llega a la cadena cuando alguien lo lleva; en los feeds clásicos de Chainlink, lo escriben sus operadores sin que se lo pidan."
      >
        <div className="gbc-body">
          <p>
            Escribir en una blockchain cuesta <Termino slug="gas">gas</Termino>. Por eso importa quién escribe el precio y
            cuándo.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th></th><th>Pyth: pedirlo (pull)</th><th>Chainlink clásico: enviarlo (push)</th></tr></thead>
            <tbody>
              <tr><td><strong>Quién lo escribe</strong></td><td>La aplicación, o tú con tu operación</td><td>Los operadores de la red</td></tr>
              <tr><td><strong>Cuándo</strong></td><td>Justo cuando hace falta</td><td>Cada cierto tiempo, o si el precio se mueve bastante</td></tr>
              <tr><td><strong>Lo bueno</strong></td><td>Dato de hace instantes y miles de activos</td><td>Siempre hay uno escrito, listo para leer</td></tr>
              <tr><td><strong>Lo delicado</strong></td><td>Si nadie lo lleva, el de la cadena se queda viejo</td><td>Entre dos escrituras, el precio va algo por detrás</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body">
          <p>
            La columna de Pyth se comprueba mirando la cadena. El 27 de diciembre de 2026, su precio de Bitcoin en Arbitrum
            era de hacía unos segundos. <strong>En Ethereum, el último escrito era del 23 de julio.</strong> No es una avería:
            nadie lo había pedido desde entonces.
          </p>
          <p>
            La aplicación tiene que exigir un precio reciente y rechazar los viejos. Si no lo hace, el fallo es suyo,
            pero el dinero es tuyo.
          </p>
          <p>
            Ninguno de los dos modelos gana siempre, y ambas redes ofrecen ya parte del otro. El de Chainlink lo
            contamos en <Link href="/guias/chainlink">su guía</Link>.
          </p>
        </div>
        <p className="gbc-fuente">Fechas de los precios: contratos de Pyth en Arbitrum y Ethereum, 27 de diciembre de 2026.</p>
      </GuiaSeccion>

      {/* ── 4 ── */}
      <GuiaSeccion
        id="uso"
        n={4}
        color="menta"
        rotulo="El uso real"
        titulo="Quién usa Pyth Network y qué pinta el PIB de Estados Unidos"
        enUnaLinea="Unos 2.350 millones de dólares dependen de los precios de Pyth, sobre todo en Solana; lo del PIB fue difusión de datos, no una compra de PYTH."
      >
        <div className="gbc-body">
          <p>
            El cliente típico es una aplicación de <Termino slug="defi">finanzas descentralizadas</Termino>: préstamos y{" "}
            <Termino slug="contrato-perpetuo">contratos perpetuos</Termino>. Según nuestra suma con los datos de DefiLlama,{" "}
            <strong>274 proyectos usan Pyth y guardan unos 2.350 millones de dólares</strong> que dependen de sus precios.
          </p>
        </div>
        <PanelDatos color="lila" rotulo="Dinero que depende de cada oráculo, en dólares" titulo="Pyth sostiene alrededor del 4 %">
          <ul className="pyt-barras gbc-pasteles">
            <li><span className="pyt-barra-nombre">Chainlink</span><span className="pyt-barra" aria-hidden="true"><i style={{ width: "100%" }} /></span><strong>30.637 M</strong></li>
            <li><span className="pyt-barra-nombre">Chronicle</span><span className="pyt-barra" aria-hidden="true"><i style={{ width: "26.3%" }} /></span><strong>8.049 M</strong></li>
            <li><span className="pyt-barra-nombre">RedStone</span><span className="pyt-barra" aria-hidden="true"><i style={{ width: "14.5%" }} /></span><strong>4.450 M</strong></li>
            <li><span className="pyt-barra-nombre">Pyth</span><span className="pyt-barra" aria-hidden="true"><i style={{ width: "7.7%" }} /></span><strong>2.350 M</strong></li>
          </ul>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            Tres de cada cuatro de esos dólares están en dos aplicaciones de préstamos de Solana: Jupiter Lend, con 917
            millones, y Kamino Lend, con 865. Pyth da una cifra total mayor, 8.500 millones, pero es de abril y usa otro
            método.
          </p>
          <p>
            Esa cuenta no recoge a los clientes que no guardan dinero en una cadena. Pyth cita entre ellos a Coinbase, OKX y
            dos <Termino slug="mercado-de-prediccion">mercados de predicción</Termino>, Polymarket y Kalshi.
          </p>
          <h3 className="gbc-sub">En agosto de 2026 perdió decenas de redes</h3>
          <p>
            Hasta entonces los precios eran gratis y llegaban a unas cien blockchains. El 26 de agosto, Pyth apagó su
            sistema antiguo y lo pasó todo al de pago.
          </p>
          <p>
            <strong>Su documentación lista hoy contratos en unas 30 redes y deja sin soporte a unas 70</strong>, entre ellas
            Avalanche, Hedera, NEAR, TON y <Link href="/guias/starknet">Starknet</Link>. La web de Pyth seguía hablando de 114 cadenas conectadas.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/pyth-network/redes-sin-soporte.webp">
          La lista oficial de redes que se quedaron sin contrato de Pyth el 26 de agosto de 2026.
        </GuiaCaptura>
        <div className="gbc-body">
          <h3 className="gbc-sub">El acuerdo con el Departamento de Comercio</h3>
          <p>
            El 28 de agosto de 2025, el Departamento de Comercio de Estados Unidos publicó su dato del PIB en nueve
            blockchains. En ellas dejó sobre todo una <Termino slug="funcion-hash">huella digital</Termino> del
            documento, que permite comprobar que nadie lo ha cambiado.
          </p>
          <p>
            Pyth y Chainlink colaboraron en difundir la cifra a las aplicaciones. PYTH subió en torno a un 70 % ese día.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Lo que es</th><th>Lo que no es</th></tr></thead>
            <tbody>
              <tr><td>Un canal más para un dato que ya era público</td><td>Un contrato en exclusiva: Chainlink también está</td></tr>
              <tr><td>El PIB trimestral, con cinco años de historia</td><td>Un dato que cambie cada segundo</td></tr>
              <tr><td>Un respaldo a la reputación de Pyth</td><td>Una compra de PYTH: no encontramos ningún pago anunciado</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">
          Dinero que depende: cálculo propio con la API de DefiLlama, 27 de diciembre de 2026; un proyecto con dos oráculos
          puede contar en ambos. Redes: documentación de Pyth. PIB: nota del Departamento de Comercio y blog de Pyth. Subida:
          The Block.
        </p>
      </GuiaSeccion>

      {/* ── Anuncio de media guía ── */}
      <GuiaAnuncio producto="portfolio" variante="compacto" estado={d.estado} />

      {/* ── 5 ── */}
      <GuiaSeccion
        id="negocio"
        n={5}
        color="cielo"
        rotulo="El dinero"
        titulo="Pyth Pro: cuánto ingresa y cuántos PYTH compra la reserva"
        enUnaLinea="Pyth ingresó 1,21 millones de dólares en noviembre; el 60 % fue a la DAO, que lo usa entero para comprar PYTH y guardarlo."
      >
        <div className="gbc-body">
          <p>
            Pyth Pro es la suscripción a los datos. Los planes para empresas cuestan entre 500 y 10.000 dólares al mes. Se
            pagan en dólares, no en PYTH.
          </p>
          <p>
            <strong>En noviembre de 2026 entraron 1.214.866 dólares</strong>, más del triple que en abril (361.387). Venían de
            unas 345 cuentas de pago. El reparto:
          </p>
          <ul>
            <li><strong>734.980 dólares para la DAO</strong>: se lleva el 60 % de las suscripciones y los índices, y el 90 % de otros servicios.</li>
            <li><strong>479.886 dólares para Douro Labs</strong>, la empresa que lo vende.</li>
          </ul>
        </div>
        <GuiaCaptura archivo="/capturas/pyth-network/ingresos-noviembre.webp">
          El informe de noviembre: 6,38 millones de dólares ingresados desde septiembre de 2025, y 3,86 para la DAO.
        </GuiaCaptura>
        <div className="gbc-body">
          <h3 className="gbc-sub">La reserva: compra, guarda y no reparte</h3>
          <p>
            Desde diciembre de 2025, la DAO <Termino slug="recompra-de-tokens">compra PYTH en el mercado</Termino>. Al
            principio gastaba un tercio de su caja cada mes. Desde el otoño destina todo lo que ingresa, y se nota:
          </p>
        </div>
        <PanelDatos color="menta" rotulo="PYTH comprados cada mes de 2026" titulo="65,6 millones en trece meses">
          <ul className="pyt-barras gbc-pasteles">
            {COMPRAS.map((c) => (
              <li key={c.mes}>
                <span className="pyt-barra-nombre">{c.mes}<small>{c.dinero}</small></span>
                <span className="pyt-barra" aria-hidden="true"><i style={{ width: `${c.ancho}%` }} /></span>
                <strong>{c.cifra}</strong>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            En total ha gastado unos 3,4 millones de dólares, más algo de SOL e INJ. Lo comprado equivale al{" "}
            <strong>0,8 % de los PYTH que circulan</strong>.
          </p>
          <p>
            Se puede comprobar. El 27 de diciembre de 2026, la cartera de la <Termino slug="tesoreria">tesorería</Termino> en
            Solana tenía 81,4 millones de PYTH, unos 3 millones de euros. Ahí se mezclan las compras y varios pagos que
            Douro Labs hizo en PYTH. Su dirección:
          </p>
          <p><code className="pyt-direccion">Gx4MBPb1vqZLJajZmsKLg8fGw9ErhoKsR8LeKcCKFyak</code></p>
          <p>
            <strong>Tener PYTH no te da parte de esos ingresos.</strong> La reserva no se quema ni se reparte. Tampoco puede
            venderse sin una votación, que podría aprobarlo.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/pyth-network/informe-reserva-diciembre.webp">
          El informe de diciembre: 19,18 millones de PYTH, comprados a unos 0,04 dólares.
        </GuiaCaptura>
        <p className="gbc-fuente">
          Ingresos y compras: informes mensuales de Douro Labs y del consejo en el foro de Pyth; la suma es nuestra. Cuentas: blog de Pyth. Saldo:
          lectura en Solana.
        </p>
      </GuiaSeccion>

      {/* ── 6 ── */}
      <GuiaSeccion
        id="moneda"
        n={6}
        color="amarillo"
        rotulo="La moneda"
        titulo="Para qué sirve PYTH y cuánto queda por desbloquear"
        enUnaLinea="PYTH sirve para votar, y en mayo de 2027 está previsto liberar los 2.125 millones que faltan: un 27 % de lo que circula hoy."
      >
        <div className="gbc-body">
          <p>
            PYTH es un <Termino slug="token-de-gobernanza">token de gobernanza</Termino>. Salió el 20 de noviembre de 2023. Un
            PYTH bloqueado es un voto, y con votos se decide el reparto de ingresos, la reserva o qué redes se apoyan.
            Proponer algo exige un 0,25 % de los votos.
          </p>
          <p>
            Las aplicaciones no necesitan PYTH para usar los precios. El único vínculo entre el negocio y la
            moneda son las compras de la reserva, y una votación puede cambiarlas.
          </p>
        </div>
        <PanelDatos color="lila" rotulo="A quién se asignaron los 10.000 millones" titulo="Más de la mitad, a un fondo del ecosistema">
          <ul className="pyt-barras gbc-pasteles">
            {REPARTO.map((r) => (
              <li key={r.nombre}>
                <span className="pyt-barra-nombre">{r.nombre}</span>
                <span className="pyt-barra" aria-hidden="true"><i style={{ width: `${r.ancho}%` }} /></span>
                <strong>{r.cifra}</strong>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            Ese es el reparto inicial. No hemos podido leer quiénes son hoy los mayores dueños, así que no te damos
            una cifra.
          </p>
          <h3 className="gbc-sub">Los desbloqueos: queda uno</h3>
          <p>
            El 85 % de los PYTH nació bloqueado, con cuatro <Termino slug="liberacion-de-tokens">liberaciones</Termino> de
            unos 2.125 millones. La tercera fue el 20 de mayo de 2026. El precio pasó de 0,043 € cinco días antes a su
            mínimo histórico, 0,0256 €, el 6 de junio. En medio hubo también una avería, así que no todo se debe al desbloqueo.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/pyth-network/calendario-desbloqueos.webp">
          El calendario oficial. Cada escalón es un desbloqueo; el último llega 42 meses después del lanzamiento.
        </GuiaCaptura>
        <div className="gbc-body">
          <p>
            <strong>La última está prevista hacia el 20 de mayo de 2027: 2.125 millones, unos 80 millones de euros.</strong>{" "}
            Más de la mitad, 1.125 millones, es del fondo del ecosistema. Otros 537,5 son de los publicadores, 250 de
            quienes compraron en privado y 212,5 del desarrollo. Desbloquear no obliga a vender, pero lo permite.
          </p>
        </div>
        <Practica titulo="¿Cuánto pesa el desbloqueo de 2027?">
          <GuidePythDesbloqueo />
        </Practica>
        <div className="gbc-body">
          <p>
            <strong>La cuenta, en texto.</strong> Si se vendiera el 10 % de lo que sale, serían 212,5 millones de PYTH. Con el
            ritmo de diciembre, 19,18 millones al mes, la reserva tardaría unos 11 meses en comprarlos. Si se vendiera
            todo, más de 9 años.
          </p>
          <p>
            Tu parte también se encoge: es la <Termino slug="dilucion">dilución</Termino>. Con 10.000 PYTH tienes hoy algo más
            de una millonésima de lo que circula. Tras el desbloqueo será un 21 % menos. Después ya no hay más previstos.
          </p>
        </div>
        <p className="gbc-fuente">
          Usos, reparto y calendario: documentación de Pyth. Desglose de cada desbloqueo: foro de Pyth. Precios: CoinGecko.
          Euros, al cambio del 27 de diciembre de 2026.
        </p>
      </GuiaSeccion>

      {/* ── 7 ── */}
      <GuiaSeccion
        id="staking"
        n={7}
        color="menta"
        rotulo="Lo que quizá pensabas hacer"
        titulo="El staking de PYTH ya no paga recompensas"
        enUnaLinea="Desde el 22 de abril de 2026, apostar PYTH por un publicador paga cero y mantiene el riesgo de perder hasta un 5 %."
      >
        <div className="gbc-body">
          <p>
            Muchas páginas siguen anunciando un porcentaje. Está desfasado. Hay dos tipos de{" "}
            <Termino slug="staking">staking</Termino>, y conviene no mezclarlos:
          </p>
        </div>
        <PanelDatos color="amarillo" rotulo="27 de diciembre de 2026" titulo="Dos formas de bloquear PYTH">
          <ul className="pyt-fichas gbc-pasteles">
            <li>
              <small>Para votar</small>
              <h3>Gobernanza</h3>
              <p>Bloqueas PYTH y votas. No paga ni se penaliza. Había 932 millones bloqueados.</p>
            </li>
            <li>
              <small>Para respaldar precios</small>
              <h3>Oracle Integrity Staking</h3>
              <p>Apuestas por un publicador. Paga 0 % y puede perder hasta un 5 %. Quedaban 667 millones.</p>
            </li>
          </ul>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            La idea del segundo era que un publicador perdiera dinero si daba precios malos. Se activó a finales de 2024,
            con un fondo de 100 millones de PYTH para recompensas. En abril de 2026 la DAO votó dejar la tasa en cero.
          </p>
          <p>
            <strong>Qué puedes perder.</strong> La <Termino slug="slashing">penalización</Termino> llega hasta el 5 % de lo
            apostado. Con 10.000 PYTH, 500. Hace falta que el precio publicado se desvíe al menos un 2,5 % durante un minuto,
            sin que el intervalo de confianza avisara. En el debate de abril constaba que nunca se había aplicado.
          </p>
          <p>
            El propio Pyth recomienda lo evidente: sacarlos. La retirada no es inmediata; cuenta con una espera de alrededor
            de una semana.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/pyth-network/staking-total.webp">
          La página oficial avisa: recompensas a cero desde el 22 de abril de 2026, y la penalización sigue activa.
        </GuiaCaptura>
        <p className="gbc-fuente">Cantidades: página de staking de Pyth. Cambio de recompensas: propuesta OP-PIP-103 y foro de Pyth.</p>
      </GuiaSeccion>

      {/* ── 8 ── */}
      <GuiaSeccion
        id="espana"
        n={8}
        color="cielo"
        rotulo="Si vives en España"
        titulo="Comprar PYTH desde España y qué ve Hacienda"
        enUnaLinea="PYTH se compra con euros en Kraken, Bitvavo y Bit2Me; guardarlo no tributa, venderlo o cambiarlo sí."
      >
        <div className="gbc-body">
          <p>
            El 27 de diciembre de 2026 tenían PYTH con euros Kraken, Bitvavo y Bit2Me, los tres{" "}
            <Termino slug="exchange">exchanges</Termino> autorizados bajo <Termino slug="mica">MiCA</Termino>. Bitvavo cobraba 15
            PYTH por retirarlo, unos 0,56 €, con un mínimo de 27.
          </p>
          <p>
            <strong>La red es Solana.</strong> Tu <Termino slug="wallet">cartera</Termino> tiene que ser compatible, y te hará
            falta una pizca de SOL para volver a moverlo. Al recibirlo, comprueba que el contrato empieza por HZ1Jov y
            termina en QBCt3.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Lo que haces</th><th>Lo que ve Hacienda</th></tr></thead>
            <tbody>
              <tr><td><strong>Guardas PYTH o lo bloqueas para votar</strong></td><td>Nada: no has ganado ni vendido</td></tr>
              <tr><td><strong>Cobraste staking hasta abril de 2026</strong></td><td><Termino slug="rendimiento-del-capital-mobiliario">Rendimiento del capital mobiliario</Termino>, por su valor el día que llegó (criterio de la consulta V1766-22)</td></tr>
              <tr><td><strong>Cambias PYTH por otra cripto</strong></td><td>Una <Termino slug="permuta">permuta</Termino>: tributa como una venta</td></tr>
              <tr><td><strong>Vendes por euros</strong></td><td><Termino slug="ganancia-patrimonial">Ganancia o pérdida</Termino>, con el método <Termino slug="fifo">FIFO</Termino></td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body">
          <p>
            <strong>Con números.</strong> Compraste 10.000 PYTH a 0,08 €, 800 €. Los vendes a 0,0374 €, 374 €. Declaras una pérdida
            de 426 €, que puede compensar otras ganancias.
          </p>
        </div>
        <p className="gbc-fuente">
          Mercados y retirada: API de Kraken y Bitvavo y datos de Bit2Me, 27 de diciembre de 2026. El método completo, en la
          guía de <Link href="/guias/fiscalidad-cripto-espana">fiscalidad de las criptomonedas en España</Link>.
        </p>
      </GuiaSeccion>

      {/* ── 9 ── */}
      <GuiaSeccion
        id="riesgos"
        n={9}
        color="coral"
        rotulo="Lo que puede salir mal"
        titulo="Los riesgos de Pyth Network y sus fallos"
        enUnaLinea="Pyth ya dio un precio falso en 2021 y se paró seis horas en 2026; y a PYTH le falta por salir una quinta parte."
      >
        <div className="gbc-body">
          <h3 className="gbc-sub">Si usas aplicaciones que dependen de Pyth</h3>
          <p>
            <strong>Bitcoin a 5.402 dólares.</strong> El 20 de septiembre de 2021, durante dos minutos, Pyth marcó hasta ese
            precio cuando valía más de 40.000. Dos publicadores enviaron cifras casi a cero por un error con los decimales.
          </p>
          <p>
            El margen de duda se disparó, pero algunas aplicaciones de Solana no lo miraban.{" "}
            <strong>Hubo <Termino slug="liquidacion">liquidaciones</Termino> con un precio que nadie había pagado.</strong> Pyth
            cambió después la forma de combinar los precios.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/pyth-network/fallo-bitcoin-2021.webp">
          El informe de Pyth. En rojo, el precio; en naranja, el margen de duda, disparado en los mismos segundos.
        </GuiaCaptura>
        <div className="gbc-body">
          <ul>
            <li><strong>Un desfase de minutos, en 2025.</strong> El 2 de marzo, tres préstamos en Morpho perdieron unos 14 ETH en liquidaciones. Los precios de dos monedas se escribieron con distinto retraso. Según el gestor del mercado, el problema fue la integración, no una manipulación.</li>
            <li><strong>Seis horas parado.</strong> El 22 de mayo de 2026, el sistema gratuito dejó de dar precios desde las 6:58 hasta las 13:04 UTC. El de pago siguió. El 3 de diciembre, el de pago cayó algo más de dos minutos.</li>
            <li><strong>Más control en menos manos.</strong> Antes, 19 operadores externos firmaban los precios que llegaban a cada red. Desde agosto son cinco claves de Pyth, y bastan tres.</li>
          </ul>
          <h3 className="gbc-sub">Si tienes PYTH</h3>
          <ul>
            <li><strong>El precio.</strong> Vale un 96,6 % menos que en marzo de 2024. De 1.000 € de entonces quedan 34.</li>
            <li><strong>El desbloqueo.</strong> 2.125 millones más en mayo de 2027, frente a los 19 que la reserva compró en diciembre.</li>
            <li><strong>El vínculo con el negocio.</strong> No cobras ingresos, y la DAO puede cambiar la reserva.</li>
            <li><strong>La competencia.</strong> Chainlink sostiene unas trece veces más dinero, y Pyth depende mucho de dos aplicaciones.</li>
          </ul>
        </div>
        <GuiaNota color="coral">
          <div className="gbc-nota-titulo">Antes de pedir un préstamo</div>
          <div className="gbc-nota-cuerpo">
            <p>
              Busca en la documentación qué oráculo usa ese mercado y qué hace si falla. Y no apures: con mucha
              garantía de sobra, un error pequeño del precio no te liquida.
            </p>
          </div>
        </GuiaNota>
        <p className="gbc-fuente">
          2021: informe de Pyth. 2025: Re7 Labs, en el foro de Morpho. Paradas: página de estado de Pyth. Firmas: propuestas
          OP-PIP-132 y 133. Precio: CoinGecko, 27 de diciembre de 2026.
        </p>
        <DisclaimerRiesgo variante="general" />
      </GuiaSeccion>

      {/* ── 10 ── */}
      <GuiaSeccion
        id="preguntas"
        n={10}
        color="lila"
        rotulo="Dudas sueltas"
        titulo="Preguntas frecuentes sobre Pyth Network"
      >
        <div className="gbc-body pyt-preguntas">
          <h3>¿Pyth Network tiene su propia blockchain?</h3>
          <p>La tuvo, Pythnet, hasta el 26 de agosto de 2026. Hoy los precios salen de los servidores de Pyth Pro, y la moneda vive en Solana.</p>
          <h3>¿Los datos de Pyth son gratis?</h3>
          <p>Ya no en tiempo real. Hay un plan gratuito para particulares con 15 minutos de retraso; el resto se paga desde 20 dólares al mes.</p>
          <h3>¿Pyth Network es mejor que Chainlink?</h3>
          <p>Hacen cosas distintas. Pyth destaca en precios muy rápidos y en activos de bolsa. Chainlink sostiene más dinero y ofrece más servicios además de precios.</p>
          <h3>¿Cuántos PYTH habrá?</h3>
          <p>10.000 millones, todos creados desde el principio. En diciembre de 2026 circulaban 7.875 millones.</p>
          <h3>¿Puede PYTH volver a su máximo?</h3>
          <p>Nadie lo sabe. A 1,099 € y con los 10.000 millones en circulación, valdría casi 11.000 millones de euros: unas 37 veces lo que vale hoy.</p>
        </div>
      </GuiaSeccion>

      <GuiaAnuncio producto="cursos" estado={d.estado} />

      <section id="quiz" className="gbc-section">
        <div className="gbc-gc">
          <h2 className="sr-only">Quiz de Pyth Network</h2>
          {d.isRegistered ? <GuidePythQuiz /> : <GuideQuizCuenta slug={SLUG} />}
        </div>
      </section>

      <GuiaFinal slug={SLUG}>
        <GuideInteractions {...d.interacciones} />
      </GuiaFinal>

      <Footer />
    </div>
  );
}
