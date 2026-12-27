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
import GuideXdcMasternode from "./GuideXdcMasternode";
import GuideXdcQuiz from "./GuideXdcQuiz";
import "./xdc.css";

/**
 * Guía «Qué es XDC Network (XDC)» (27-12-2026).
 * Consulta objetivo: «xdc network» (recoge también «qué es xdc network»).
 *
 * Lo que tiene y las demás no: lo que se anuncia frente a lo que se ve en la
 * cadena, leído nodo a nodo y bloque a bloque; el rendimiento real de un
 * masternode, con calculadora; la mentira de «aprobada por ISO 20022»; que hoy
 * no se quema nada; y quién tiene los XDC que no circulan.
 *
 * LO QUE CADUCA, y de dónde sale cada cifra (todo leído el 27-12-2026; el
 * detalle, en informes/guia-xdc-hoja-de-datos.md):
 *  · Nodos, dueños, reparto, ritmo de bloques y plazo de retirada: la propia
 *    cadena, contrato 0x…88 y bloque 110790207.
 *  · Precio, puesto y circulante: CoinGecko.
 *  · Direcciones, comisiones y operaciones por día: xdcscan.com.
 *  · Dinero en aplicaciones, stablecoins y Prime Staking: DefiLlama (API).
 *  · USDC: Circle. ETP: 21shares, 23-12-2026.
 *  · Quema y recompensas nuevas: solo en la red de pruebas (v3.0.0-testnet-3,
 *    24-12-2026). Si llegan a la red principal cambian los apartados 5 y 6, la
 *    calculadora y las preguntas 3 y 4 del quiz.
 *  · Próxima salida anual de monedas: hacia febrero de 2027.
 */
export const metadata = metadatosGuia("xdc", {
  alternates: { canonical: "/guias/xdc" },
  title: "XDC Network: qué es, uso real y moneda XDC",
  description:
    "Qué es XDC Network, cuánto se usa de verdad, qué hay de cierto en lo de ISO 20022 y Ripple, y cuánto rinde un masternode de 10 millones de XDC en euros.",
  openGraph: {
    title: "Qué es XDC Network (XDC) y cuánto se usa de verdad",
    description:
      "Lo que se anuncia y lo que se ve en la red, el bulo de ISO 20022, quién tiene las monedas y las cuentas reales de un masternode. Con calculadora y quiz.",
    type: "article",
  },
});

const SLUG = "xdc";

const SECCIONES = [
  { id: "que-es", label: "Qué es" },
  { id: "como-funciona", label: "Cómo funciona" },
  { id: "uso-real", label: "Uso real" },
  { id: "iso-20022", label: "ISO 20022 y Ripple" },
  { id: "moneda", label: "La moneda XDC" },
  { id: "masternode", label: "Masternodes" },
  { id: "sin-masternode", label: "Con menos dinero" },
  { id: "espana", label: "Desde España" },
  { id: "riesgos", label: "Riesgos" },
  { id: "preguntas", label: "Preguntas" },
  { id: "quiz", label: "Quiz" },
];

/** Dueños de los 108 nodos activos. Cadena, época del bloque 110790207. `ancho`: nodos / 50 × 100. */
const DUENOS = [
  { nombre: "0x7c7a…4E51", que: "Sin nombre en el explorador", cifra: "26 nodos", ancho: 52 },
  { nombre: "0x2aF5…29Cb", que: "Sin nombre en el explorador", cifra: "16 nodos", ancho: 32 },
  { nombre: "0x8FDa…8529", que: "Sin nombre en el explorador", cifra: "16 nodos", ancho: 32 },
  { nombre: "Los demás", que: "47 direcciones", cifra: "50 nodos", ancho: 100 },
];

/** Reparto de los 37.500 millones iniciales. Libro blanco europeo, apartado D.9. `ancho`: porcentaje / 40 × 100. */
const REPARTO = [
  { nombre: "Fundadores y equipo", que: "15.000 millones", cifra: "40 %", ancho: 100 },
  { nombre: "Ecosistema", que: "10.000 millones", cifra: "27 %", ancho: 67 },
  { nombre: "Primeros inversores", que: "10.000 millones, y exchanges", cifra: "27 %", ancho: 67 },
  { nombre: "Imprevistos", que: "2.500 millones", cifra: "7 %", ancho: 15 },
];

export default async function XdcPage() {
  const d = await datosDeGuia(SLUG);

  return (
    <div className="gbc-wrap">
      <GuideBreadcrumbJsonLd slug={SLUG} />
      <SiteNav {...d.nav} />

      <header className="gbc-hero">
        <h1 className="gbc-hero-title">
          Qué es XDC Network (XDC)<br />
          <span className="gbc-hero-gold">y cuánto se usa de verdad</span>
        </h1>
        <p className="gbc-respuesta">
          <strong>XDC Network es una red de bloques pensada para el comercio internacional: facturas, préstamos y pagos entre
          empresas.</strong> Su moneda, XDC, paga las comisiones y recompensa a los 108 ordenadores que la mantienen. Funciona
          desde 2019 y tiene socios conocidos, pero el uso que se puede comprobar es pequeño: 1,6 millones de dólares en sus
          aplicaciones y unos 6 € de comisiones al día.
        </p>
        <p className="gbc-revisado">Revisada el <strong>27 de diciembre de 2026</strong> · Nodos y bloques leídos ese día en la propia red</p>
      </header>

      <GuiaIndice slug={SLUG} secciones={SECCIONES} />

      {/* ── 1 ── */}
      <GuiaSeccion
        id="que-es"
        n={1}
        color="cielo"
        rotulo="Lo básico"
        titulo="Qué es XDC Network y quién está detrás"
        enUnaLinea="Una red para mover facturas y pagos de empresas, creada por la firma XinFin, de Singapur."
      >
        <div className="gbc-body">
          <p>
            Una empresa vende mercancía y tarda meses en cobrar. Mientras tanto, enseña la factura a un banco para que le
            adelante el dinero. Ese negocio, la financiación del comercio, sigue lleno de papeles.
          </p>
          <p>
            La idea de XDC Network es convertir esas facturas en fichas digitales, lo que se llama{" "}
            <Termino slug="tokenizacion">tokenización</Termino>. Así, un inversor de otro país podría financiarlas sin que los
            documentos den la vuelta al mundo.
          </p>
          <h3 className="gbc-sub">Quién la creó</h3>
          <p>
            La empresa es XinFin Fintech, registrada en Singapur en junio de 2017. La dirigen dos de sus cofundadores: Atul
            Khekade, a cargo de la tecnología, y Ritesh Kakkad, que además fue el primer inversor.
          </p>
          <p>
            Hubo una venta privada en 2017 y otra pública, una <Termino slug="ico">ICO</Termino>, en febrero de 2018. La prensa de
            entonces habló de unos 15 millones de dólares. Quien compró recibió XDCE, un token provisional en{" "}
            <Link href="/guias/ethereum">Ethereum</Link>, que se cambiaba uno a uno por XDC.
          </p>
          <p>
            La <Termino slug="mainnet">red principal</Termino> arrancó el 1 de junio de 2019. En 2021 se sumó una fundación, creada
            con una donación de XinFin. El 27 de diciembre de 2026, XDC era la criptomoneda número 89 por tamaño, con unos 506
            millones de euros.
          </p>
        </div>
        <p className="gbc-fuente">
          Historia y dirección: libro blanco europeo de XDC, septiembre de 2025. Precio y puesto: CoinGecko.
        </p>
      </GuiaSeccion>

      {/* ── 2 ── */}
      <GuiaSeccion
        id="como-funciona"
        n={2}
        color="lila"
        rotulo="Por dentro"
        titulo="Cómo funciona XDC Network y quién la controla"
        enUnaLinea="La mantienen 108 nodos que se identifican y depositan 10 millones de XDC, y tres direcciones controlan más de la mitad."
      >
        <div className="gbc-body">
          <p>
            XDC Network usa <Termino slug="prueba-de-participacion">prueba de participación</Termino>: para crear bloques hay que dejar monedas
            en depósito. Aquí a esos <Termino slug="validador">validadores</Termino> se les llama <Termino slug="masternode">masternodes</Termino>.
          </p>
        </div>
        <PanelDatos color="lila" rotulo="La red, el 27 de diciembre de 2026" titulo="378 nodos con depósito, y solo 108 trabajan">
          <ul className="xdc-piezas gbc-pasteles">
            <li><strong>108</strong><b>Activos</b><span>Crean los bloques y cobran la recompensa.</span></li>
            <li><strong>266</strong><b>En reserva</b><span>Esperan por si falla uno. No entran en el reparto.</span></li>
            <li><strong>4</strong><b>Apartados</b><span>Fallaron y descansan unas horas sin cobrar.</span></li>
          </ul>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Sabe ejecutar los mismos programas que Ethereum, porque es compatible con su <Termino slug="evm">máquina virtual</Termino>.
            Los bloques salen cada 2 segundos sobre el papel. En los últimos 30 días la media fue de 2,6.
          </p>
          <h3 className="gbc-sub">Quiénes son esos nodos</h3>
          <p>
            Cada nodo tiene que identificarse, con un <Termino slug="kyc">KYC</Termino>, y bloquear 10 millones de XDC. Eran unos
            224.000 € ese día. La red presume de operadores conocidos: Deutsche Telekom, SBI, NTT DOCOMO Global o MoneyGram, que
            entró en octubre de 2026.
          </p>
          <p>
            Pero al mirar qué dirección es la dueña de cada nodo activo, el reparto cambia de aspecto:
          </p>
        </div>
        <PanelDatos color="lila" rotulo="Dueños de los 108 nodos activos" titulo="Tres direcciones suman 58 nodos: el 54 %">
          <ul className="xdc-barras gbc-pasteles">
            {DUENOS.map((r) => (
              <li key={r.nombre}>
                <span className="xdc-barra-nombre">{r.nombre}<small>{r.que}</small></span>
                <span className="xdc-barra" aria-hidden="true"><i style={{ width: `${r.ancho}%` }} /></span>
                <strong>{r.cifra}</strong>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            No se sabe quién está detrás. Podrían ser empresas que guardan nodos de muchos clientes. Aun así, el dato importa:
            para dar un bloque por definitivo hacen falta dos tercios de los nodos, 72 de 108. Si esas tres direcciones se
            apagaran a la vez, la red no podría seguir con normalidad.
          </p>
          <h3 className="gbc-sub">Quién cambia las reglas</h3>
          <p>
            Los programadores publican una versión nueva y cada nodo decide si la instala. El código ya trae una lista negra de
            unas 60 direcciones que no pueden operar. Es decir, bloquear a alguien es posible, y se ha hecho.
          </p>
        </div>
        <p className="gbc-fuente">
          Nodos, depósitos y dueños: contrato de validadores de la red, leído el 27 de diciembre de 2026. La lista de activos
          cambia cada 40 minutos, más o menos. Lista negra: código oficial, versión 2.7.1.
        </p>
      </GuiaSeccion>

      {/* ── 3 ── */}
      <GuiaSeccion
        id="uso-real"
        n={3}
        color="menta"
        rotulo="Lo que se anuncia y lo que se ve"
        titulo="Para qué se usa XDC Network de verdad"
        enUnaLinea="Lo más sólido son 53 millones de dólares en USDC; los 1.000 millones en activos que se anuncian no hemos podido comprobarlos."
      >
        <div className="gbc-body">
          <p>
            XDC Network publica acuerdos casi cada mes. Un acuerdo no es uso, así que hemos puesto cada titular al lado de lo que
            enseñan los datos públicos:
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Lo que se anuncia</th><th>Lo que se puede ver</th></tr></thead>
            <tbody>
              <tr><td><strong>Más de 1.000 millones de dólares en activos</strong></td><td>RWA.xyz, el contador más usado, marca cero. Ojo: no parece seguir bien esta red</td></tr>
              <tr><td><strong>USDC emitido por Circle</strong></td><td>Es cierto: 53,1 millones de dólares</td></tr>
              <tr><td><strong>Cerca de un millón de operaciones al día</strong></td><td>El 87 % de nuestra muestra eran firmas automáticas de los nodos</td></tr>
              <tr><td><strong>Aplicaciones financieras</strong></td><td>1,57 millones de dólares depositados, sin contar el staking líquido</td></tr>
              <tr><td><strong>MoneyGram, validador</strong></td><td>Opera un nodo. El anuncio no habla de mover por aquí el dinero de sus clientes</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <h3 className="gbc-sub">Los 1.000 millones</h3>
          <p>
            La cifra sale de notas de prensa y contenido patrocinado. Buena parte sería deuda de empresas brasileñas registrada
            por la firma VERT. Puede ser verdad, pero no hay un contador independiente que lo confirme.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/xdc/rwa-xdc.webp">
          La ficha de XDC en RWA.xyz, a cero. También marca cero en monedas estables, y ahí sabemos que hay más de 50 millones:
          es la prueba de que a este contador le faltan datos de la red.
        </GuiaCaptura>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <h3 className="gbc-sub">El dinero que sí está</h3>
          <p>
            En <Termino slug="stablecoin">stablecoins</Termino> hay unos 104 millones de dólares. La mitad es USDC, repartido entre
            4.324 direcciones. Casi todo lo demás es otra moneda, USDf: 49,8 millones en manos de solo tres direcciones.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/xdc/circle-usdc.webp">
          Circle, la empresa que emite USDC, confirma 53,12 millones de dólares sobre XDC Network. Lo lanzó en septiembre de 2025.
        </GuiaCaptura>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <h3 className="gbc-sub">Las comisiones, el mejor termómetro</h3>
          <p>
            Las firmas de los nodos no pagan, así que las comisiones enseñan la actividad del resto. En los últimos 30 días
            sumaron 8.541 XDC: <strong>unos 192 € en un mes, algo más de 6 € al día</strong>. Que sea tan barato es bueno para
            quien la usa. También significa que hoy la red vive de crear monedas, no de lo que cobra.
          </p>
        </div>
        <p className="gbc-fuente">
          Muestra propia de 240 bloques de diciembre de 2026, con 6.846 operaciones. Aplicaciones y stablecoins: DefiLlama.
          Titulares y comisiones: XDCScan. Todo del 27 de diciembre de 2026.
        </p>
      </GuiaSeccion>

      {/* ── 4 ── */}
      <GuiaSeccion
        id="iso-20022"
        n={4}
        color="amarillo"
        rotulo="Verdad o bulo"
        titulo="XDC, ISO 20022, SWIFT y Ripple: qué es cierto"
        enUnaLinea="ISO 20022 es un formato de mensajes entre bancos: no aprueba monedas, ni XDC ni ninguna otra."
      >
        <div className="gbc-body">
          <p>
            Es el argumento que más circula en redes: «XDC está aprobada por ISO 20022 y los bancos tendrán que usarla». No es así.
          </p>
          <p>
            <strong>ISO 20022 es una norma para escribir mensajes financieros.</strong> Dice en qué casilla va el importe y en cuál
            el nombre del que paga, para que todos los bancos se entiendan. Una moneda no es un mensaje, y por eso no existe una
            lista oficial de «monedas aprobadas».
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Lo que se dice</th><th>Lo que hay</th></tr></thead>
            <tbody>
              <tr><td><strong>«XDC cumple ISO 20022»</strong></td><td>Lo dice la propia red: se diseñó para ser compatible y explica cómo traducir esos mensajes. Es una herramienta, no un sello</td></tr>
              <tr><td><strong>«SWIFT usa XDC»</strong></td><td>No hemos encontrado ningún acuerdo. Que SWIFT use la norma no la une a una moneda</td></tr>
              <tr><td><strong>«R3 paga con XDC»</strong></td><td>Hubo un puente con Corda, la red para bancos de R3. La web oficial lo llama ahora «información heredada» y pide confirmar si sigue activo</td></tr>
              <tr><td><strong>«Es la hermana de XRP»</strong></td><td>Son redes y empresas distintas. No consta ningún acuerdo con Ripple</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            La confusión con <Link href="/guias/xrp">XRP</Link> viene de que las dos hablan de bancos y salen juntas en las mismas
            listas. Compiten por un terreno parecido, y ninguna necesita a la otra.
          </p>
        </div>
        <GuiaNota>
          <div className="gbc-nota-titulo">Un truco para no picar</div>
          <div className="gbc-nota-cuerpo">
            <p>
              Cuando leas «aprobada», pregunta por quién y busca el documento. Si solo aparecen vídeos y publicaciones de gente que
              tiene la moneda, ya sabes lo que vale.
            </p>
          </div>
        </GuiaNota>
        <p className="gbc-fuente">
          Documentación oficial de XDC Network sobre ISO 20022 y página del puente con Corda, leídas el 27 de diciembre de 2026.
        </p>
      </GuiaSeccion>

      <GuiaAnuncio producto="portfolio" variante="compacto" estado={d.estado} />

      {/* ── 5 ── */}
      <GuiaSeccion
        id="moneda"
        n={5}
        color="cielo"
        rotulo="Cuántas hay y quién las tiene"
        titulo="La moneda XDC: para qué sirve y quién la guarda"
        enUnaLinea="Se crean pocas monedas nuevas; lo que pesa son los 15.500 millones que aún no circulan, y una sola dirección guarda la mayoría."
      >
        <div className="gbc-body">
          <p>
            XDC sirve para tres cosas: pagar las comisiones de XDC Network, hacer de depósito en los masternodes y cobrar la recompensa. Mover USDC
            por la red gasta una fracción de céntimo en XDC, así que <strong>más uso no obliga a comprar mucha moneda</strong>.
          </p>
          <h3 className="gbc-sub">Por qué hay más de 37.500 millones</h3>
          <p>
            XDC Network nació con 37.500 millones ya creados, y muchas páginas lo dan como máximo. No lo es: no hay tope. Cada reparto a
            los nodos crea 5.000 XDC más, y con unos 123.000 repartos salen los 615 millones de diferencia.
          </p>
          <p>
            Hoy existen 38.115 millones. El último año se crearon 73, un 0,2 %. Por ese lado, la{" "}
            <Termino slug="inflacion">inflación</Termino> es mínima.
          </p>
        </div>
        <PanelDatos color="cielo" rotulo="Los primeros 37.500 millones" titulo="Cómo se repartieron en 2019">
          <ul className="xdc-barras gbc-pasteles">
            {REPARTO.map((r) => (
              <li key={r.nombre}>
                <span className="xdc-barra-nombre">{r.nombre}<small>{r.que}</small></span>
                <span className="xdc-barra" aria-hidden="true"><i style={{ width: `${r.ancho}%` }} /></span>
                <strong>{r.cifra}</strong>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <h3 className="gbc-sub">Lo que de verdad aumenta la oferta</h3>
          <p>
            Circulan 22.570 millones. Hace un año eran 18.533: <strong>un 22 % más</strong>. Más de la mitad de esa subida se apuntó
            de golpe el 23 de diciembre de 2026. Parte serían monedas que ya se habían movido y que CoinGecko ha empezado a contar.
          </p>
          <p>
            Fuera de la <Termino slug="oferta-circulante">oferta circulante</Termino> quedan 15.545 millones, el 41 % del total. Una
            sola dirección guarda 12.446 millones, y en otoño sacó 1.000 millones. El explorador no pone su nombre.
          </p>
          <p>
            Según el libro blanco, los fundadores liberan un 3 % al año y puede salir hasta un 5 % del total adicional. Ese 5 %
            serían 1.900 millones. Ningún programa lo impide: el calendario depende de que el equipo lo cumpla.
          </p>
          <h3 className="gbc-sub">¿Se quema XDC?</h3>
          <p>
            Hoy no. Muchas webs, y hasta el libro blanco, hablan de una <Termino slug="quema-de-tokens">quema</Termino> de
            comisiones. Lo comprobamos en seis bloques: la comisión entera fue al dueño del nodo. La quema tenía fecha para la
            noche del 24 de diciembre de 2026, pero solo en la red de pruebas.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/xdc/nota-quema-pruebas.webp">
          La nota oficial del 24 de diciembre de 2026. Avisa de que es una versión solo para pruebas y de que, sin ella, toda la
          comisión va al dueño del nodo. En la red principal no hay fecha.
        </GuiaCaptura>
        <p className="gbc-fuente">
          Reparto inicial: libro blanco europeo de XDC, apartado D.9. Circulante: CoinGecko. Saldos y repartos: la propia red. Todo
          consultado el 27 de diciembre de 2026.
        </p>
      </GuiaSeccion>

      {/* ── 6 ── */}
      <GuiaSeccion
        id="masternode"
        n={6}
        color="lila"
        rotulo="Las cuentas"
        titulo="Cuánto rinde un masternode de XDC, en euros"
        enUnaLinea="Un nodo activo gana cerca de un 6 % al año en XDC; basta con que la moneda caiga otro tanto para no ganar nada."
      >
        <div className="gbc-body">
          <p>Para montar uno te piden cuatro cosas:</p>
          <ul>
            <li><strong>10 millones de XDC.</strong> Unos 224.390 € a 0,0224 € cada uno.</li>
            <li><strong>Identificarte</strong> con un documento que sube a la red.</li>
            <li><strong>Un servidor</strong> siempre encendido, con al menos 1 TB de disco rápido.</li>
            <li><strong>Suerte con el puesto.</strong> Solo cobran 108 y ya hay 266 esperando.</li>
          </ul>
          <h3 className="gbc-sub">Lo que se promete y lo que sale</h3>
          <p>
            La documentación calcula unos 60.000 XDC al mes, un 7,3 % anual. La cuenta da por hecho un bloque cada 2 segundos. Con
            los repartos que hubo de verdad, sale menos:
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Ritmo de la red</th><th>XDC al año</th><th>Rinde</th><th>En euros</th></tr></thead>
            <tbody>
              <tr><td><strong>El de la documentación</strong></td><td>730.000</td><td>7,3 %</td><td>16.380 €</td></tr>
              <tr><td><strong>El del último año</strong></td><td>608.417</td><td>6,1 %</td><td>13.652 €</td></tr>
              <tr><td><strong>El del último mes</strong></td><td>565.250</td><td>5,7 %</td><td>12.684 €</td></tr>
              <tr><td><strong>Nodo en reserva</strong></td><td>0</td><td>0 %</td><td>0 €</td></tr>
            </tbody>
          </table>
        </div>
        <GuiaCaptura archivo="/capturas/xdc/recompensas-documentacion.webp">
          El cálculo oficial: 41,67 XDC por reparto y 48 repartos al día. En el último año la media fue de 40 al día.
        </GuiaCaptura>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <h3 className="gbc-sub">Lo que se lo come</h3>
          <p>
            <strong>El precio.</strong> Quien compró 10 millones hace un año pagó unos 422.600 €. Hoy valen 224.390 €. Aunque su
            nodo cobrara todo el año, los 13.652 € de recompensa no tapan el agujero: pierde unos 184.500 €.
          </p>
          <p>
            La espera también cuenta. Al darte de baja, el depósito sigue bloqueado 1.296.000 bloques. Serían 30 días a 2 segundos
            por bloque; al ritmo del último mes, unos 39.
          </p>
          <p>Prueba con tus números. Si dejas el precio quieto verás la recompensa limpia; si lo bajas, cuánto aguanta:</p>
        </div>
        <Practica titulo="¿Te salen las cuentas de un masternode?">
          <GuideXdcMasternode />
        </Practica>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <h3 className="gbc-sub">Lo que puede cambiar</h3>
          <p>
            XDC Network prueba otro reparto, que también pagaría a los nodos de reserva. La documentación ya lo cuenta como propuesta,
            con un 10 % para los activos y un 8 % para la reserva. En la red principal todavía no funciona. Si alguien te vende hoy
            ese 8 %, pregúntale de dónde sale.
          </p>
        </div>
        <p className="gbc-fuente">
          Repartos contados en la red: 14.602 en el último año y 1.115 en los últimos 30 días. Requisitos y cálculo oficial:
          documentación de XDC Network. Precio de CoinGecko, 27 de diciembre de 2026.
        </p>
      </GuiaSeccion>

      {/* ── 7 ── */}
      <GuiaSeccion
        id="sin-masternode"
        n={7}
        color="menta"
        rotulo="Con menos dinero"
        titulo="Staking de XDC sin 10 millones y el producto de bolsa"
        enUnaLinea="Hay staking líquido que apunta al 4,5 % y un producto cotizado que cobra un 2,5 % al año."
      >
        <div className="gbc-body">
          <h3 className="gbc-sub">Staking líquido</h3>
          <p>
            Un protocolo junta el dinero de muchos, monta los nodos y te da un recibo que puedes vender. Es el{" "}
            <Termino slug="staking-liquido">staking líquido</Termino>. En XDC Network el mayor es Prime Staking, con 4,9 millones de
            dólares. Hace un mes tenía 6,1.
          </p>
          <p>Lo que recorta la ganancia:</p>
          <ul>
            <li><strong>Rinde menos que un nodo.</strong> Su objetivo es un 4,5 % anual, y no está garantizado.</li>
            <li><strong>Salir puede tardar.</strong> Si hay dinero libre es inmediato. Si no, hay una cola, con unos 35 días de espera de la red.</li>
            <li><strong>Vender el recibo</strong> evita la cola, pero quizá a un precio peor.</li>
            <li><strong>El programa puede fallar.</strong> Está auditado, y eso reduce el riesgo sin quitarlo.</li>
          </ul>
          <p>
            Con 1.000 € y un 4,5 %, ganas 45 € al año si XDC no se mueve. Una caída del 5 % ya te deja en pérdidas.
          </p>
          <h3 className="gbc-sub">El ETP de 21shares</h3>
          <p>
            Es un <Termino slug="etp">producto cotizado</Termino> que compra XDC y se negocia como una acción, en Euronext París y
            Ámsterdam. Existe desde julio de 2025, con el código ISIN CH1464217285.
          </p>
          <p>
            Cobra un 2,50 % anual y hace staking con las monedas. El 23 de diciembre de 2026 guardaba 8,8 millones de dólares, y
            había perdido un 62 % desde que salió. Un ETF en Estados Unidos no existe, y en el registro de la SEC no aparece ninguna
            solicitud.
          </p>
        </div>
        <p className="gbc-fuente">
          Prime Staking: su documentación y DefiLlama. ETP: ficha de 21shares, 23 de diciembre de 2026. ETF: buscador de la SEC,
          formularios S-1, 27 de diciembre de 2026.
        </p>
      </GuiaSeccion>

      {/* ── 8 ── */}
      <GuiaSeccion
        id="espana"
        n={8}
        color="amarillo"
        rotulo="Si vives en España"
        titulo="Cómo comprar XDC desde España y qué ve Hacienda"
        enUnaLinea="Se compra con euros en Kraken, Bitvavo y Bit2Me, aunque se mueve poco dinero; guardar no tributa y las recompensas sí."
      >
        <div className="gbc-body">
          <p>
            El 27 de diciembre de 2026 la ofrecían con euros tres <Termino slug="exchange">exchanges</Termino>:
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Plataforma</th><th>Mínimo</th><th>Vendido en 24 horas</th></tr></thead>
            <tbody>
              <tr><td><strong>Kraken</strong></td><td>200 XDC, unos 4,50 €</td><td>Unos 33.400 €</td></tr>
              <tr><td><strong>Bitvavo</strong></td><td>5 €</td><td>Unos 15.500 €</td></tr>
              <tr><td><strong>Bit2Me</strong></td><td>Míralo en su web</td><td>No lo publica</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Fíjate en la última columna. Con tan poca <Termino slug="liquidez">liquidez</Termino>, una compra de miles de euros mueve
            el precio en tu contra. Los 10 millones de un masternode son dos semanas de todo lo que se vende en Bitvavo.
          </p>
          <h3 className="gbc-sub">Al sacarla a tu cartera</h3>
          <p>
            Bitvavo cobraba 14 XDC por la retirada, unos 0,31 €. Usa la red XDC, no la de Ethereum. Las direcciones pueden empezar
            por «xdc» o por «0x», y son la misma: solo cambia el principio. Haz antes un envío pequeño.
          </p>
          <h3 className="gbc-sub">Lo que ve Hacienda</h3>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Lo que haces</th><th>Cómo tributa</th></tr></thead>
            <tbody>
              <tr><td><strong>Guardar XDC</strong></td><td>No tributa</td></tr>
              <tr><td><strong>Vender por euros</strong></td><td><Termino slug="ganancia-patrimonial">Ganancia o pérdida</Termino>, contando primero lo que compraste antes (<Termino slug="fifo">FIFO</Termino>)</td></tr>
              <tr><td><strong>Cambiarla por otra cripto</strong></td><td>Es una <Termino slug="permuta">permuta</Termino>: tributa aunque no toques euros</td></tr>
              <tr><td><strong>Cobrar staking</strong></td><td><Termino slug="rendimiento-del-capital-mobiliario">Rendimiento del capital mobiliario</Termino>, por su valor el día que lo recibes (consulta V1766-22)</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Hay una trampa. Declaras la recompensa al precio del día que llega. Si luego XDC cae, el impuesto ya está puesto, y la
            pérdida solo cuenta cuando vendes. Con un masternode propio, pregunta a un asesor si lo tuyo es una actividad económica.
          </p>
        </div>
        <p className="gbc-fuente">
          API públicas de Kraken y Bitvavo, web de Bit2Me y volúmenes de CoinGecko, 27 de diciembre de 2026. El método completo,
          en la guía de <Link href="/guias/fiscalidad-cripto-espana">fiscalidad de las criptomonedas en España</Link>.
        </p>
      </GuiaSeccion>

      {/* ── 9 ── */}
      <GuiaSeccion
        id="riesgos"
        n={9}
        color="coral"
        rotulo="Lo que puede salir mal"
        titulo="Los riesgos de XDC Network, con cifras"
        enUnaLinea="La red casi se paró un día entero en 2025, el poder está en pocas manos y aún falta por salir el 41 % de las monedas."
      >
        <div className="gbc-body">
          <h3 className="gbc-sub">Ya se ha atascado</h3>
          <p>
            Hemos buscado huecos en la hora de los bloques de XDC Network. Estos son los momentos más serios que hemos encontrado:
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Cuándo</th><th>Qué pasó</th></tr></thead>
            <tbody>
              <tr><td><strong>25 y 26 de diciembre de 2025</strong></td><td>En unas 23 horas salieron 1.719 bloques, cuando lo normal eran 40.000. El mayor hueco duró casi 6 horas. Circle marcó la red como parada</td></tr>
              <tr><td><strong>Del 10 al 13 de enero de 2026</strong></td><td>Un bloque cada 11 segundos de media, unas cinco veces más lento de lo normal</td></tr>
              <tr><td><strong>8 y 9 de diciembre de 2026</strong></td><td>Fireblocks, que guarda criptos de empresas, bloqueó XDC unas 10 horas por fallos. La red siguió, más lenta</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            No se perdieron monedas, pero durante horas apenas se podían mover. Los programadores publicaron un arreglo el 26 de
            diciembre de 2025. No hemos encontrado una explicación oficial de lo ocurrido.
          </p>
          <h3 className="gbc-sub">Los otros cuatro</h3>
          <ul>
            <li><strong>Las monedas que faltan por salir.</strong> 15.545 millones, frente a los 22.570 que circulan. Si salen y nadie las compra, el precio baja: es la <Termino slug="dilucion">dilución</Termino>.</li>
            <li><strong>Pocas manos.</strong> Tres direcciones tienen el 54 % de los nodos activos, y una guarda el 33 % de todos los XDC.</li>
            <li><strong>Uso que no llega.</strong> Vale 506 millones de euros y cobra unos 6 € al día. El precio descuenta un futuro que aún no se ve.</li>
            <li><strong>El precio.</strong> Ha caído un 46,9 % en un año y un 86,4 % desde su máximo, 0,1648 € el 20 de agosto de 2021.</li>
          </ul>
        </div>
        <GuiaNota color="coral">
          <div className="gbc-nota-titulo">Un 6 % no compensa un −47 %</div>
          <div className="gbc-nota-cuerpo">
            <p>
              Si te ofrecen rendimiento en XDC, recuerda que te pagan en la misma moneda que puede caer. Mira primero el precio y
              después el porcentaje.
            </p>
          </div>
        </GuiaNota>
        <p className="gbc-fuente">
          Paradas: hora de cada bloque en la propia red, y páginas de estado de Circle y Fireblocks. Precio: CoinGecko, en euros,
          27 de diciembre de 2026.
        </p>
        <DisclaimerRiesgo variante="general" />
      </GuiaSeccion>

      {/* ── 10 ── */}
      <GuiaSeccion
        id="preguntas"
        n={10}
        color="cielo"
        rotulo="Dudas rápidas"
        titulo="Preguntas frecuentes sobre XDC"
      >
        <div className="gbc-body xdc-preguntas">
          <h3>¿XDC y XinFin son lo mismo?</h3>
          <p>
            XinFin es la empresa y el nombre antiguo del proyecto. XDC Network es la red, y XDC su moneda. Si ves «XinFin Network»,
            es la misma red.
          </p>
          <h3>¿XDC es de Ripple?</h3>
          <p>No. La creó XinFin en Singapur, tiene su propia red y su propia moneda, y no consta ningún acuerdo con Ripple.</p>
          <h3>¿Puedo minar XDC?</h3>
          <p>
            No. Las monedas nuevas van a los 108 masternodes activos y a la fundación. Con menos dinero, la alternativa es el staking
            líquido.
          </p>
          <h3>¿Cuántas XDC habrá como máximo?</h3>
          <p>
            No hay máximo. Existen 38.115 millones y el último año se crearon 73 millones.
          </p>
          <h3>Tengo XDCE antiguos, ¿sirven?</h3>
          <p>
            XDCE era el token provisional en Ethereum. El canje era de uno por uno. Consulta en la web oficial si sigue abierto y no
            hagas caso a quien te escriba ofreciéndolo: es un gancho típico de estafa.
          </p>
          <h3>¿Merece la pena XDC?</h3>
          <p>
            Depende de si crees que el comercio internacional acabará usando XDC Network. Los socios existen, pero el uso que se puede
            medir sigue siendo pequeño. Las señales que lo cambiarían son concretas: más comisiones, más dinero depositado y un
            contador independiente que confirme los activos.
          </p>
        </div>
      </GuiaSeccion>

      <GuiaAnuncio producto="cursos" estado={d.estado} />

      <section id="quiz" className="gbc-section">
        <div className="gbc-gc">
          <h2 className="sr-only">Quiz sobre XDC Network</h2>
          {d.isRegistered ? <GuideXdcQuiz /> : <GuideQuizCuenta slug={SLUG} />}
        </div>
      </section>

      <GuiaFinal slug={SLUG}>
        <GuideInteractions {...d.interacciones} />
      </GuiaFinal>
      <Footer />
    </div>
  );
}
