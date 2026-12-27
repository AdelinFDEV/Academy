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
import GuidePolygonMatic from "./GuidePolygonMatic";
import GuidePolygonQuiz from "./GuidePolygonQuiz";
import "./polygon.css";

/**
 * Guía «Qué es Polygon» (27-12-2026).
 * Consulta objetivo: «qué es polygon».
 *
 * La consulta es ambigua (también es una figura geométrica y varias empresas):
 * el H1 y el primer párrafo dicen que se habla de la criptomoneda POL.
 *
 * Lo que tiene y las demás no: un «tengo MATIC, ¿qué hago?» según dónde esté
 * guardado, con lo que ve Hacienda; que la red principal no es una capa 2; el
 * rendimiento del staking frente a la quema; y la bifurcación Salvador, que
 * sacó 70,49 M de POL de cinco direcciones sin la clave de su dueño.
 *
 * LO QUE CADUCA, y de dónde sale cada cifra (todo leído el 27-12-2026; el
 * detalle, en informes/guia-polygon-hoja-de-datos.md):
 *  · Precio, puesto, máximos: CoinGecko.
 *  · Staking, validadores, recompensa por checkpoint, MATIC sin migrar y POL
 *    quemado: contratos de Ethereum, leídos por RPC. OJO: la recompensa baja
 *    el 01-02-2027 (PIP-92) y el staking pasa de ~3,8 % a ~2,8 % bruto.
 *  · POL creado y quemado por año: blog de Polygon, 23-12-2026. La siguiente
 *    quema se puede lanzar desde el 22-03-2027.
 *  · Valor en aplicaciones, stablecoins y comisiones: DefiLlama.
 *  · Clasificación de la red: L2BEAT.
 *  · zkEVM: los fondos se reclaman hasta el 31-12-2027.
 *  · Polymarket: si anuncia fecha de mudanza, cambian los apartados 3 y 9; si
 *    la DGOJ resuelve su expediente, el 3.
 *  · Retiradas: API de Bitvavo y página de comisiones de Kraken.
 * Al revisarla se cambian también las constantes de GuidePolygonMatic y el quiz.
 */
export const metadata = metadatosGuia("polygon", {
  alternates: { canonical: "/guias/polygon" },
  title: "Qué es Polygon (POL) y qué hacer con tus MATIC",
  description:
    "Qué es Polygon (POL), la red que antes usaba MATIC: por qué no es una capa 2, qué hacer si aún guardas MATIC, lo que rinde el staking y sus riesgos.",
  openGraph: {
    title: "Qué es Polygon (POL) y qué hacer si todavía tienes MATIC",
    description:
      "Cómo funciona la red, quién la usa de verdad, cómo pasar de MATIC a POL sin caer en una estafa, cuánto rinde el staking y qué ve Hacienda. Con quiz.",
    type: "article",
  },
});

const SLUG = "polygon";

const SECCIONES = [
  { id: "que-es", label: "Qué es" },
  { id: "capa-2", label: "¿Es una capa 2?" },
  { id: "usos", label: "Para qué se usa" },
  { id: "familia", label: "zkEVM y Agglayer" },
  { id: "moneda", label: "La moneda POL" },
  { id: "matic", label: "Tengo MATIC" },
  { id: "staking", label: "Staking" },
  { id: "espana", label: "Desde España" },
  { id: "riesgos", label: "Riesgos" },
  { id: "preguntas", label: "Preguntas" },
  { id: "quiz", label: "Quiz" },
];

const CAPAS = [
  {
    nombre: "Bor",
    para: "Escribe los bloques",
    dato: "1,5 s",
    texto: "Ejecuta las operaciones y crea un bloque cada segundo y medio. En cada turno escribe un solo productor, de un grupo de cuatro.",
  },
  {
    nombre: "Heimdall",
    para: "Los da por buenos",
    dato: "2-5 s",
    texto: "Aquí votan los 99 validadores. Cuando están de acuerdo dos tercios del POL en juego, el bloque ya no tiene vuelta atrás.",
  },
  {
    nombre: "Ethereum",
    para: "Guarda el resumen",
    dato: "15 min",
    texto: "Cada cuarto de hora, más o menos, se apunta allí un resumen firmado. Sirve para sacar fondos hacia Ethereum.",
  },
];

/** Comisiones de los últimos 30 días. DefiLlama. `ancho`: cifra / 28,57 × 100. */
const COMISIONES = [
  { nombre: "Polymarket", que: "Mercado de predicción", cifra: "28,6 M$", ancho: 100 },
  { nombre: "Courtyard", que: "Cromos y coleccionables", cifra: "1,6 M$", ancho: 5.6 },
  { nombre: "Aave", que: "Préstamos", cifra: "1,0 M$", ancho: 3.4 },
];

/** Millones de POL. Blog de Polygon, 23-12-2026. Ancho: cifra / 286,1 × 100. */
const EMISION = [
  { ano: "2024", creado: "286,1 M", quemado: "8,2 M", ac: 100, aq: 2.9, de: "3 de cada 100" },
  { ano: "2025", creado: "233,5 M", quemado: "11,9 M", ac: 81.6, aq: 4.2, de: "5 de cada 100" },
  { ano: "2026", creado: "205,9 M", quemado: "187,0 M", ac: 72, aq: 65.4, de: "91 de cada 100" },
];

const SALVADOR = [
  { fecha: "29 y 30 de octubre", texto: "Roban POL a Polymarket y a Binance. Los productores de bloques vetan cinco direcciones con 70,49 millones de POL." },
  { fecha: "4 de noviembre", texto: "Las dos víctimas piden, a través de Polygon Labs, cambiar las reglas de la red para recuperarlos." },
  { fecha: "14 de diciembre", texto: "Se activa la actualización Salvador. Mete en esas cinco direcciones un programa que solo puede pagar a las víctimas." },
  { fecha: "16 de diciembre", texto: "Salen los 46,6 millones de POL de Binance. El día 27, las cinco direcciones estaban a cero." },
];

export default async function PolygonPage() {
  const d = await datosDeGuia(SLUG);

  return (
    <div className="gbc-wrap">
      <GuideBreadcrumbJsonLd slug={SLUG} />
      <SiteNav {...d.nav} />

      <header className="gbc-hero">
        <h1 className="gbc-hero-title">
          Qué es Polygon (POL), la criptomoneda<br />
          <span className="gbc-hero-gold">que antes se llamaba MATIC</span>
        </h1>
        <p className="gbc-respuesta">
          <strong>Polygon es una blockchain rápida y barata, compatible con Ethereum, y POL es su criptomoneda.</strong>{" "}
          Se usa sobre todo para mover dólares digitales y para apostar en Polymarket. POL paga las comisiones y
          sustituyó a MATIC en septiembre de 2024, a razón de uno por uno. Si aún guardas MATIC en Ethereum, el cambio
          sigue abierto.
        </p>
        <p className="gbc-revisado">Revisada el <strong>27 de diciembre de 2026</strong> · Datos leídos ese día en los contratos de la red, CoinGecko y DefiLlama</p>
      </header>

      <GuiaIndice slug={SLUG} secciones={SECCIONES} />

      {/* ── 1 ── */}
      <GuiaSeccion
        id="que-es"
        n={1}
        color="cielo"
        rotulo="Lo básico"
        titulo="Qué es Polygon y quién está detrás"
        enUnaLinea="Polygon es una red propia, en marcha desde 2020 y compatible con Ethereum, cuya moneda se llamó MATIC hasta 2024 y hoy se llama POL."
      >
        <div className="gbc-body">
          <p>
            Aquí Polygon no es una figura geométrica ni un estudio de diseño. Es una{" "}
            <Termino slug="blockchain">blockchain</Termino> donde se ejecutan{" "}
            <Termino slug="smart-contract">contratos inteligentes</Termino>, los programas que mueven dinero sin un banco
            en medio. Nació para hacer lo mismo que <Link href="/guias/ethereum">Ethereum</Link>, pero más rápido y por
            menos de un céntimo.
          </p>
          <p>
            Empezó en 2017 con el nombre de Matic Network. La fundaron Jaynti Kanani, Sandeep Nailwal, Anurag
            Arjun y Mihailo Bjelic. La red arrancó el 30 de mayo de 2020 y en febrero de 2021 pasó a llamarse Polygon. La
            moneda siguió siendo MATIC tres años más, y de ahí viene el lío de nombres.
          </p>
          <p>
            Hoy hay dos organizaciones detrás. La Fundación Polygon la dirige Nailwal, el único fundador que sigue. Polygon
            Labs es la empresa que desarrolla la red y vende servicios de pago. <strong>Tener POL no te da ninguna parte de
            esa empresa.</strong>
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Polygon en cifras</th><th>27 de diciembre de 2026</th></tr></thead>
            <tbody>
              <tr><td><strong>Precio de 1 POL</strong></td><td>0,052 euros</td></tr>
              <tr><td><strong><Termino slug="market-cap">Capitalización</Termino></strong></td><td>Unos 551 millones de euros, puesto 86</td></tr>
              <tr><td><strong><Termino slug="ath">Máximo</Termino> de POL</strong></td><td>1,18 euros, en marzo de 2024: hoy vale <strong>un 95,6 %</strong> menos</td></tr>
              <tr><td><strong>Máximo de MATIC</strong></td><td>2,58 euros, en diciembre de 2021: quien compró allí pierde <strong>un 98 %</strong></td></tr>
              <tr><td><strong>POL en circulación</strong></td><td>10.589 millones, sin tope</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">
          Precio, puesto y máximos: CoinGecko. Como el cambio fue uno por uno, los dos máximos se pueden comparar. Fecha de
          arranque: el primer bloque de la red. Fundadores: Fortune, 2026.
        </p>
      </GuiaSeccion>

      {/* ── 2 ── */}
      <GuiaSeccion
        id="capa-2"
        n={2}
        color="lila"
        rotulo="El error más repetido"
        titulo="¿Es Polygon una capa 2 de Ethereum? No: es una cadena lateral"
        enUnaLinea="Polygon tiene sus propios validadores: si ellos fallan o hacen trampa, Ethereum no lo detecta ni te protege."
      >
        <div className="gbc-body">
          <p>
            Muchas webs dicen que Polygon es una <Termino slug="capa-2">capa 2</Termino>. Su red principal no lo es.
            Es una <strong><Termino slug="cadena-lateral">cadena lateral</Termino></strong>: una blockchain aparte, con sus propios vigilantes, unida a Ethereum por
            un <Termino slug="bridge">puente</Termino>. La propia Polygon la describía así en 2021.
          </p>
          <p>
            La diferencia es quién vigila. Una capa 2 apunta sus cuentas en Ethereum y Ethereum puede rechazar las falsas.
            En Polygon, el resumen que llega a Ethereum vale si lo firman dos tercios de sus{" "}
            <Termino slug="validador">validadores</Termino>. <strong>Nadie comprueba allí si las cuentas cuadran.</strong>
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th></th><th>Polygon</th><th>Una capa 2, como Arbitrum</th></tr></thead>
            <tbody>
              <tr><td><strong>Quién la protege</strong></td><td>99 validadores propios, con POL en juego</td><td>Ethereum</td></tr>
              <tr><td><strong>Qué se apunta en Ethereum</strong></td><td>Un resumen firmado</td><td>Los datos de cada operación y una prueba, o un plazo para reclamar</td></tr>
              <tr><td><strong>Si los de dentro hacen trampa</strong></td><td>Podrían vaciar el puente</td><td>Ethereum puede rechazar el resultado</td></tr>
              <tr><td><strong>Si te bloquean</strong></td><td>No hay salida forzosa por Ethereum</td><td>Suele haberla, con espera</td></tr>
            </tbody>
          </table>
        </div>
        <GuiaCaptura archivo="/capturas/polygon/l2beat-polygon-pos.webp">
          L2BEAT, la web de referencia sobre capas 2, pone a Polygon en el grupo «Other» y la describe
          como una cadena lateral. En rojo, los dos puntos débiles: nadie valida las cuentas y no hay plazo para salir.
        </GuiaCaptura>
        <div className="gbc-body">
          <h3 className="gbc-sub">Cómo funciona Polygon por dentro</h3>
          <p>
            La red reparte el trabajo en dos piezas propias y una prestada. Es una red de{" "}
            <Termino slug="prueba-de-participacion">prueba de participación</Termino>: manda más quien más POL deja en
            garantía.
          </p>
        </div>
        <PanelDatos color="cielo" rotulo="El camino de una operación" titulo="Se escribe, se vota y se resume en Ethereum">
          <ol className="pol-capas gbc-pasteles">
            {CAPAS.map((c) => (
              <li key={c.nombre}>
                <strong>{c.dato}</strong>
                <h4>{c.nombre}</h4>
                <small>{c.para}</small>
                <p>{c.texto}</p>
              </li>
            ))}
          </ol>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Para ti, la <Termino slug="finalidad">finalidad</Termino> llega en segundos. Y como Polygon usa la misma máquina
            virtual que Ethereum, la <Termino slug="evm">EVM</Termino>, sirve la misma{" "}
            <Termino slug="wallet">cartera</Termino> con la misma dirección. Solo cambia la red que eliges, la número 137.
          </p>
        </div>
        <p className="gbc-fuente">
          Funcionamiento y finalidad: documentación oficial de Polygon. Validadores, segundos por bloque y minutos entre
          resúmenes: lectura propia de la red y sus contratos. Clasificación: L2BEAT, 27 de diciembre de 2026.
        </p>
      </GuiaSeccion>

      {/* ── 3 ── */}
      <GuiaSeccion
        id="usos"
        n={3}
        color="menta"
        rotulo="Lo que hay de verdad"
        titulo="Para qué se usa Polygon hoy: dólares digitales y Polymarket"
        enUnaLinea="Polygon guarda 2.880 millones en dólares digitales, pero la mitad del dinero de sus aplicaciones está en una sola: Polymarket."
      >
        <div className="gbc-body">
          <ul>
            <li><strong>Mover dólares digitales.</strong> En Polygon circulan unos 2.880 millones de dólares en <Termino slug="stablecoin">stablecoins</Termino>. Más de la mitad es USDC. Un envío cuesta unos 0,03 POL, menos de dos décimas de céntimo.</li>
            <li><strong>Apostar en Polymarket.</strong> Es un gran <Termino slug="mercado-de-prediccion">mercado de predicción</Termino>, y sus operaciones se liquidan aquí. En 2026 ha negociado más de 38.000 millones de dólares, según Polygon.</li>
            <li><strong>Finanzas y coleccionables.</strong> Las aplicaciones de <Termino slug="defi">DeFi</Termino>, como <Link href="/guias/aave">Aave</Link> o <Link href="/guias/uniswap">Uniswap</Link>, y tiendas de cromos digitales.</li>
          </ul>
          <p>
            En todas las aplicaciones de Polygon hay 594 millones de dólares, según DefiLlama. Hace un año eran 1.155
            millones: ha caído casi a la mitad. <strong>De lo que queda, 297 millones están en Polymarket.</strong> En las
            comisiones, el peso es aún mayor:
          </p>
        </div>
        <PanelDatos color="amarillo" rotulo="Comisiones de los últimos 30 días" titulo="De cada 100 dólares, 87 los cobra Polymarket">
          <ul className="pol-barras gbc-pasteles">
            {COMISIONES.map((c) => (
              <li key={c.nombre}>
                <span className="pol-barra-nombre">{c.nombre}<small>{c.que}</small></span>
                <span className="pol-barra" aria-hidden="true"><i style={{ width: `${c.ancho}%` }} /></span>
                <strong>{c.cifra}</strong>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Polymarket ha dicho dos veces que quiere irse. En diciembre de 2025 habló de montar su propia red, y en abril de
            2026 su responsable de ingeniería puso el cambio de cadena entre sus prioridades. No hay fecha. En diciembre de 2026
            seguía en Polygon, con un motor de operaciones nuevo.
          </p>
          <p>
            <strong>En España su web tiene orden de bloqueo.</strong> La dictó el Ministerio de Consumo el
            26 de mayo de 2026, porque aquí se considera juego y no tiene licencia. Lo contamos en la guía de{" "}
            <Link href="/guias/rain">Rain</Link>.
          </p>
        </div>
        <p className="gbc-fuente">
          Dinero en aplicaciones, stablecoins y comisiones (aplicaciones y red, 33 millones de dólares): DefiLlama, 27 de
          diciembre de 2026. Volumen de Polymarket: blog de Polygon, 15 de diciembre. Planes de mudanza: prensa.
        </p>
      </GuiaSeccion>

      {/* ── Anuncio de media guía ── */}
      <GuiaAnuncio producto="portfolio" variante="compacto" estado={d.estado} />

      {/* ── 4 ── */}
      <GuiaSeccion
        id="familia"
        n={4}
        color="amarillo"
        rotulo="Lo que cerró y lo que queda"
        titulo="Polygon zkEVM, Agglayer y el giro hacia los pagos"
        enUnaLinea="Polygon cerró en julio de 2026 su capa 2, la zkEVM, y ahora se dedica a los pagos con dólares digitales."
      >
        <div className="gbc-body">
          <p>
            «Polygon» ha sido el nombre de varias cosas a la vez. Esto es lo que ha pasado con cada una:
          </p>
          <ul>
            <li><strong>Polygon zkEVM: cerrada.</strong> Era la capa 2 de verdad, un <Termino slug="rollup">rollup</Termino> con <Termino slug="prueba-de-conocimiento-cero">pruebas de conocimiento cero</Termino>. Se apagó el 3 de julio de 2026.</li>
            <li><strong>Agglayer: en marcha.</strong> Conecta blockchains distintas para pasar fondos entre ellas. La versión 1.0 salió el 23 de noviembre de 2026. La lista oficial tiene 12 redes, contando Ethereum, y <strong>la red principal de Polygon no aparece</strong>.</li>
            <li><strong>Open Money Stack: el negocio nuevo.</strong> Son servicios para que otras empresas cobren y paguen con stablecoins. Para montarlo, Polygon Labs acordó en enero comprar Coinme y Sequence por unos 250 millones de dólares. La compra de Coinme se cerró en octubre, con permisos para 48 estados de Estados Unidos.</li>
          </ul>
          <p>
            El giro ha tenido coste: Polygon Labs despidió personal en enero y otra vez en julio. Su consejero delegado, Marc
            Boiron, dijo entonces que busca ser rentable en 2027.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/polygon/cierre-zkevm.webp">
          El aviso oficial del cierre. Si dejaste fondos en la zkEVM en tu propia cartera, se reclaman en Ethereum desde la
          web enlazada en esa página, hasta el 31 de diciembre de 2027.
        </GuiaCaptura>
        <GuiaNota color="amarillo">
          <div className="gbc-nota-titulo">Lo que esa web no recupera</div>
          <div className="gbc-nota-cuerpo">
            <p>Los fondos que estaban dentro de una aplicación de la zkEVM, o en una cartera{" "}
            <Termino slug="multifirma">multifirma</Termino>, no salen por ahí. Hay que pedírselos a quien llevaba esa
            aplicación.</p>
          </div>
        </GuiaNota>
        <p className="gbc-fuente">
          zkEVM y Agglayer: web y documentación oficiales de Polygon. Compras y despidos: The Block, julio y octubre de 2026,
          y Cointelegraph, enero de 2026.
        </p>
      </GuiaSeccion>

      {/* ── 5 ── */}
      <GuiaSeccion
        id="moneda"
        n={5}
        color="cielo"
        rotulo="La moneda"
        titulo="POL: sin tope, pero en 2026 se quemó casi todo lo creado"
        enUnaLinea="Cada año se crea cerca de un 2 % más de POL; en 2026 la quema de comisiones compensó 91 de cada 100, pero depende de que la red se use."
      >
        <div className="gbc-body">
          <p>
            POL sirve para pagar las comisiones de la red y para protegerla con <Termino slug="staking">staking</Termino>. No
            tiene un máximo de monedas. Cada año se crea alrededor de un 2 % más: la mitad paga a quien hace staking y la otra
            mitad va a un fondo de la comunidad.
          </p>
          <p>
            En el otro lado está la <Termino slug="quema-de-tokens">quema</Termino>. Una parte de cada comisión, la tarifa
            base, se destruye. Durante años fue calderilla. En 2026 la red se llenó y la quema se disparó:
          </p>
        </div>
        <PanelDatos color="lila" rotulo="Millones de POL, por año" titulo="Cuánto POL se crea y cuánto se quema">
          <ul className="pol-emision gbc-pasteles">
            {EMISION.map((e) => (
              <li key={e.ano}>
                <b>{e.ano}</b>
                <div className="pol-emision-filas">
                  <span>Creado</span>
                  <span className="pol-barra" aria-hidden="true"><i style={{ width: `${e.ac}%` }} /></span>
                  <strong>{e.creado}</strong>
                  <span>Quemado</span>
                  <span className="pol-barra" aria-hidden="true"><i style={{ width: `${e.aq}%` }} /></span>
                  <strong>{e.quemado}</strong>
                </div>
                <small>Se quemaron {e.de} creados</small>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Resultado: en 2026 el total de POL ha crecido menos de un 0,2 %. <strong>Eso no ha sostenido el precio</strong>,
            que ha perdido un 43 % en un año. Que haya pocas monedas nuevas no sirve de mucho si hay menos gente
            comprando.
          </p>
          <p>
            La quema tampoco está garantizada. En febrero se quemaron 28,2 millones y en noviembre, 11. Quitar la{" "}
            <Termino slug="inflacion">inflación</Termino> del todo, y recomprar POL con fondos de la tesorería, se propuso en
            el foro oficial en octubre de 2025. Se sigue debatiendo: no hemos encontrado nada aprobado.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/polygon/pol-creado-y-quemado.webp">
          Polygon explicó la quema el 23 de diciembre de 2026: 187 millones de POL en el año, un 91 % de lo creado. La
          siguiente quema se puede lanzar desde el 22 de marzo de 2027.
        </GuiaCaptura>
        <p className="gbc-fuente">
          Creado y quemado: Polygon, datos hasta el 22 de diciembre de 2026. Comprobado en Ethereum: la dirección de quema
          guarda 185,9 millones de POL, los de las dos quemas de este año.
        </p>
      </GuiaSeccion>

      {/* ── 6 ── */}
      <GuiaSeccion
        id="matic"
        n={6}
        color="lila"
        rotulo="De MATIC a POL"
        titulo="Tengo MATIC: qué hago para pasarlo a POL"
        enUnaLinea="Si tu MATIC está en tu cartera y en la red de Ethereum, te toca cambiarlo a mano en Polygon Portal: uno por uno y sin fecha límite."
      >
        <div className="gbc-body">
          <p>
            El cambio de MATIC a POL empezó el 4 de septiembre de 2024 y sigue abierto. Es siempre uno por uno. Lo que tienes
            que hacer depende de dónde esté guardado. Elige tu caso:
          </p>
        </div>
        <Practica titulo="¿Dónde tienes tus MATIC?">
          <GuidePolygonMatic />
        </Practica>
        <div className="gbc-body" style={{ marginTop: 26 }}>
          <h3 className="gbc-sub">Los casos, uno por uno</h3>
          <ul>
            <li><strong>En tu cartera, en la red de Ethereum.</strong> Te toca actuar. Se hace en portal.polygon.technology/pol-upgrade: conectas, autorizas y confirmas.</li>
            <li><strong>En tu cartera, en la red de Polygon.</strong> Ya es POL. Si aún pone MATIC, es solo el nombre que guarda tu cartera.</li>
            <li><strong>En un <Termino slug="exchange">exchange</Termino>.</strong> Lo habitual es que lo haya cambiado por ti. Si sigues viendo MATIC, pregunta a su soporte antes de moverlo.</li>
            <li><strong>En staking.</strong> No hagas nada: la documentación oficial dice que quien ya delegaba no tiene que migrar.</li>
            <li><strong>En la zkEVM.</strong> Esa red cerró. Primero se reclama en Ethereum y después se cambia.</li>
          </ul>
          <p>
            No tienes prisa: el soporte de Polygon dice que <strong>no hay fecha límite</strong>, aunque la comunidad podría
            ponerla. El 27 de diciembre de 2026 quedaban 359 millones de MATIC sin cambiar de los 10.000 millones que hubo. De
            ellos, 28 millones están destruidos. En las 24 horas anteriores se cambiaron más de 33.000.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/polygon/documentacion-migrar-a-pol.webp">
          Las instrucciones oficiales: un MATIC da un POL, y en Ethereum se hace a mano en cuatro pasos.
        </GuiaCaptura>
        <GuiaNota color="coral">
          <div className="gbc-nota-titulo">Cómo es la estafa de la «migración»</div>
          <div className="gbc-nota-cuerpo">
            <p>En agosto de 2024, días antes del cambio, unos atacantes tomaron el Discord oficial de Polygon y anunciaron un
            falso reparto de POL. Es <Termino slug="phishing">phishing</Termino>, y se repite con cada cambio de moneda.</p>
            <p>Tres reglas. Escribe tú la dirección de la web, no entres desde un anuncio ni un mensaje. Nadie necesita tu{" "}
            <Termino slug="seed-phrase">frase semilla</Termino> para migrar. Y lee la{" "}
            <Termino slug="aprobacion-de-token">autorización</Termino> antes de firmarla: tiene que ser solo para MATIC y solo
            por la cantidad que cambias.</p>
          </div>
        </GuiaNota>
        <p className="gbc-fuente">
          Pasos y plazo: documentación y soporte de Polygon. MATIC pendiente: saldo del contrato oficial de cambio en
          Ethereum, lectura propia. Ataque al Discord: The Block, 24 de agosto de 2024.
        </p>
      </GuiaSeccion>

      {/* ── 7 ── */}
      <GuiaSeccion
        id="staking"
        n={7}
        color="menta"
        rotulo="Bloquear POL"
        titulo="Staking de Polygon: cuánto rinde de verdad y qué te descuentan"
        enUnaLinea="Mil POL en staking dan unos 33 POL al año al ritmo de hoy y unos 24 desde febrero de 2027: poco más de un euro."
      >
        <div className="gbc-body">
          <p>
            Hacer staking es prestar el peso de tus POL a un validador, una{" "}
            <Termino slug="delegacion">delegación</Termino>. Él trabaja y tú cobras una parte. Se hace en la web oficial de
            staking, y hay un detalle que confunde: <strong>los POL tienen que estar en Ethereum, no en Polygon</strong>, y
            las comisiones se pagan en ETH.
          </p>
          <p>
            La red paga hoy un 3,8 % bruto al año. Es una cifra inflada por un reparto extra de comisiones que termina el 1 de
            febrero de 2027. Después está previsto que vuelva a la base, en torno a un 2,8 %. Y antes de llegar a ti pasa por
            dos descuentos:
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>1.000 POL durante un año</th><th>Al ritmo de hoy</th><th>Desde febrero de 2027</th></tr></thead>
            <tbody>
              <tr><td><strong>Lo que reparte la red</strong></td><td>38,1 POL</td><td>27,6 POL</td></tr>
              <tr><td><strong>Un 10 %, para quien envía el resumen a Ethereum</strong></td><td>−3,8</td><td>−2,8</td></tr>
              <tr><td><strong>Comisión del validador (un 5 %)</strong></td><td>−1,7</td><td>−1,2</td></tr>
              <tr><td><strong>Lo que cobras</strong></td><td><strong>32,6 POL</strong>, 1,69 €</td><td><strong>23,6 POL</strong>, 1,23 €</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Esos 1.000 POL valían 52 euros el 27 de diciembre, y un año antes, unos 92. <strong>Un 3 % en POL no compensa una
            caída del 43 % en euros.</strong> Es una cuenta orientativa: supone que el precio y el total en staking no cambian.
          </p>
          <h3 className="gbc-sub">Qué mirar antes de delegar</h3>
          <ul>
            <li><strong>La comisión.</strong> De los 99 validadores, 43 no cobraban nada y tres se quedaban con todo. Uno de esos tres es el mayor de la red, el del exchange Upbit.</li>
            <li><strong>La salida.</strong> Se esperan 80 resúmenes enviados a Ethereum. Al ritmo de hoy son unas 20 horas; la documentación calcula hasta 40.</li>
            <li><strong>El tamaño.</strong> Seis validadores reúnen la mitad del POL en staking. Elegir uno mediano ayuda a repartirlo.</li>
            <li><strong>El castigo.</strong> Polygon avisa de que el POL en staking está sujeto a <Termino slug="slashing">slashing</Termino>, la penalización por hacer trampa.</li>
          </ul>
          <p>
            Hay otra vía, sPOL: el <Termino slug="staking-liquido">staking líquido</Termino> oficial. Te da una ficha que puedes
            vender sin esperar, a cambio de fiarte de un contrato más.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/polygon/panel-staking-pol.webp">
          El panel oficial de staking el 27 de diciembre de 2026: 99 validadores y 3.768 millones de POL bloqueados, algo más
          de un tercio de todo lo que circula.
        </GuiaCaptura>
        <p className="gbc-fuente">
          Recompensas, descuento del 10 % y espera: contratos de staking en Ethereum, lectura propia. Reparto extra: propuesta
          PIP-92. Comisiones de los validadores: API oficial de staking. Rendimientos: cálculo propio.
        </p>
      </GuiaSeccion>

      {/* ── 8 ── */}
      <GuiaSeccion
        id="espana"
        n={8}
        color="amarillo"
        rotulo="Si vives en España"
        titulo="Polygon desde España: comprar POL y qué pide Hacienda"
        enUnaLinea="POL se compra con euros en Kraken, Bitvavo y Bit2Me; ojo con la red al retirarlo, y pasar de MATIC a POL puede contar como una permuta."
      >
        <div className="gbc-body">
          <p>
            El 27 de diciembre de 2026 vendían POL con euros Kraken, Bitvavo y Bit2Me, las tres autorizadas bajo{" "}
            <Termino slug="mica">MiCA</Termino>. Lo que cambia es la red por la que te lo envían, y no es un detalle: POL existe
            en Ethereum y en Polygon.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Retirar POL</th><th>Por la red de Polygon</th><th>Por la red de Ethereum</th></tr></thead>
            <tbody>
              <tr><td><strong>Kraken</strong></td><td>4 POL (unos 0,21 €)</td><td>9,17 POL (unos 0,48 €)</td></tr>
              <tr><td><strong>Bitvavo</strong></td><td>No la ofrece</td><td>19 POL (unos 0,99 €)</td></tr>
              <tr><td><strong>Para qué te sirve</strong></td><td>Usar aplicaciones y pagar comisiones</td><td>Hacer staking</td></tr>
            </tbody>
          </table>
        </div>
        <GuiaNota color="coral">
          <div className="gbc-nota-titulo">El error típico: POL en la red que no era</div>
          <div className="gbc-nota-cuerpo">
            <p>La dirección de tu cartera es la misma en las dos redes. Si retiras por Ethereum y miras en Polygon, verás cero.
            No se ha perdido: cambia de red en la cartera y ahí está. Pasarlo a Polygon exige usar el puente y pagar una
            comisión en ETH.</p>
          </div>
        </GuiaNota>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            <strong>Hacienda.</strong> Tener POL guardado no tributa. Lo que cuenta es lo que haces:
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Lo que haces</th><th>Lo que ve Hacienda</th></tr></thead>
            <tbody>
              <tr><td><strong>Cambias MATIC por POL en Ethereum</strong></td><td>En un caso parecido vio una <Termino slug="permuta">permuta</Termino> (consulta V2513-25)</td></tr>
              <tr><td><strong>Cobras el staking</strong></td><td><Termino slug="rendimiento-del-capital-mobiliario">Rendimiento del capital mobiliario</Termino>, por su valor en euros ese día (consulta V1766-22)</td></tr>
              <tr><td><strong>Cambias POL por otra moneda</strong></td><td>Una permuta: tributa como una venta</td></tr>
              <tr><td><strong>Vendes POL por euros</strong></td><td><Termino slug="ganancia-patrimonial">Ganancia o pérdida</Termino>, con el método <Termino slug="fifo">FIFO</Termino></td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            La primera fila sorprende a muchos. En la V2513-25, una persona cambió sus monedas por otras siguiendo las
            instrucciones del proyecto, y Hacienda lo trató como permuta. No hablaba de MATIC, pero el caso se parece.
          </p>
          <p>
            <strong>Con números.</strong> Compraste 500 MATIC a 0,80 €, 400 € en total. Los cambias el día que POL vale 0,052 €,
            así que recibes 26 €. Con ese criterio, ese año declaras una pérdida de 374 €, y tus POL pasan a tener un coste de
            26 €. Guarda la fecha, la cantidad y el precio.
          </p>
          <p>
            ¿Y si el cambio lo hizo solo la red de Polygon o tu exchange? No conocemos una consulta sobre ese caso. Si la
            cantidad es grande, pregúntalo antes de declarar.
          </p>
        </div>
        <p className="gbc-fuente">
          Mercados: API de cada plataforma. Retiradas: API de Bitvavo y página de comisiones de Kraken, 27 de diciembre de
          2026; la de Bit2Me no la pudimos leer. El método completo, en la guía de{" "}
          <Link href="/guias/fiscalidad-cripto-espana">fiscalidad de las criptomonedas en España</Link>.
        </p>
      </GuiaSeccion>

      {/* ── 9 ── */}
      <GuiaSeccion
        id="riesgos"
        n={9}
        color="coral"
        rotulo="Lo que puede salir mal"
        titulo="Los riesgos de Polygon"
        enUnaLinea="Polygon depende de un solo cliente, se ha atascado al menos cuatro veces desde julio de 2025 y ha demostrado que puede vaciar una dirección sin su clave."
      >
        <div className="gbc-body">
          <h3 className="gbc-sub">Salvador: la red movió fondos sin la clave de su dueño</h3>
          <p>
            En una blockchain, se supone que solo mueve el dinero quien tiene la{" "}
            <Termino slug="clave-privada">clave privada</Termino>. En diciembre de 2026, Polygon hizo una excepción con un{" "}
            <Termino slug="hard-fork">cambio de reglas</Termino>. Era dinero robado y volvió a las víctimas, pero conviene saber
            que se puede hacer.
          </p>
        </div>
        <PanelDatos color="coral" rotulo="De octubre a diciembre de 2026" titulo="Cómo salieron 70,49 millones de POL de cinco direcciones">
          <ol className="pol-hitos gbc-pasteles">
            {SALVADOR.map((s) => (
              <li key={s.fecha}>
                <b>{s.fecha}</b>
                <p>{s.texto}</p>
              </li>
            ))}
          </ol>
        </PanelDatos>
        <GuiaCaptura archivo="/capturas/polygon/pip-95-recuperacion.webp">
          La propuesta oficial, firmada por Binance y Polymarket. El propio texto la llama una medida extrema que no debería
          repetirse a menudo. El 27 de diciembre seguía marcada como borrador.
        </GuiaCaptura>
        <div className="gbc-body">
          <h3 className="gbc-sub">Los demás riesgos, con sus cifras</h3>
          <ul>
            <li><strong>El precio.</strong> POL marcó su mínimo el 22 de diciembre de 2026, a 0,0498 €. Pierde un 27 % en 30 días. Es la <Termino slug="volatilidad">volatilidad</Termino> de una <Termino slug="altcoin">altcoin</Termino>.</li>
            <li><strong>Un solo cliente.</strong> Si Polymarket se muda, se van la mitad del dinero de las aplicaciones y casi nueve de cada diez dólares en comisiones. También bajaría la quema de POL.</li>
            <li><strong>Los atascos.</strong> El 30 de julio de 2025 el voto de los validadores se paró hora y media. El 10 de septiembre, la confirmación rápida falló más de diez horas. En diciembre se quedaron parados varios nodos. Y el 12 de enero de 2026 ningún bloque fue definitivo durante más de hora y media.</li>
            <li><strong>Pocos mandan mucho.</strong> Cuatro productores escriben todos los bloques y seis validadores suman la mitad del voto. Desde octubre de 2026, para entrar como validador nuevo hace falta permiso.</li>
            <li><strong>El puente.</strong> Según L2BEAT, sus contratos se pueden cambiar al instante, sin plazo para que saques tus fondos.</li>
          </ul>
        </div>
        <p className="gbc-fuente">
          Salvador: propuesta oficial PIP-95; saldos y fechas, lectura propia de la red. Precio: CoinGecko. Atascos: página de
          estado de Polygon. Concentración: API oficial de staking y documentación. Puente y permiso: L2BEAT.
        </p>
        <DisclaimerRiesgo variante="general" />
      </GuiaSeccion>

      {/* ── 10 ── */}
      <GuiaSeccion
        id="preguntas"
        n={10}
        color="cielo"
        rotulo="Dudas sueltas"
        titulo="Preguntas frecuentes sobre Polygon"
      >
        <div className="gbc-body pol-preguntas">
          <h3>¿MATIC y POL son lo mismo?</h3>
          <p>POL es el sustituto de MATIC, a razón de uno por uno. Son dos contratos distintos en Ethereum, y por eso allí hay que cambiarlo a mano. En la red de Polygon el cambio fue automático.</p>
          <h3>¿Hay fecha límite para pasar de MATIC a POL?</h3>
          <p>No la había el 27 de diciembre de 2026. Polygon dice que la comunidad podría ponerla más adelante.</p>
          <h3>¿Cuánto cuesta cambiar MATIC por POL?</h3>
          <p>El cambio es uno por uno y solo pagas la comisión de Ethereum, en ETH: el 27 de diciembre era de uno o dos céntimos. Con la red cargada puede subir a varios euros.</p>
          <h3>¿Polygon es una capa 2?</h3>
          <p>Su red principal, no: es una cadena lateral con validadores propios. La que sí era capa 2, la zkEVM, cerró en julio de 2026.</p>
          <h3>¿Cuántos POL habrá?</h3>
          <p>No hay máximo. Se crea cerca de un 2 % al año y se quema una parte de las comisiones. En diciembre de 2026 circulaban 10.589 millones.</p>
          <h3>¿Me pueden congelar los POL?</h3>
          <p>Técnicamente, sí. En octubre de 2026 los productores de bloques vetaron cinco direcciones con fondos robados, y en diciembre un cambio de reglas permitió devolverlos.</p>
        </div>
      </GuiaSeccion>

      {/* ── Anuncio final ── */}
      <GuiaAnuncio producto="cursos" estado={d.estado} />

      {/* ── QUIZ ── */}
      <section id="quiz" className="gbc-section">
        <div className="gbc-gc">
          <h2 className="sr-only">Comprueba lo que sabes de Polygon</h2>
          {d.isRegistered ? <GuidePolygonQuiz /> : <GuideQuizCuenta slug={SLUG} />}
        </div>
      </section>

      <GuiaFinal slug={SLUG}>
        <GuideInteractions {...d.interacciones} />
      </GuiaFinal>

      <Footer />
    </div>
  );
}
