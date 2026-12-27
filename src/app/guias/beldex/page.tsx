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
import GuideBeldexVenta from "./GuideBeldexVenta";
import GuideBeldexQuiz from "./GuideBeldexQuiz";
import "./beldex.css";

/**
 * Guía «Qué es Beldex (BDX)» (27-12-2026).
 * Consulta objetivo: «qué es beldex».
 *
 * Lo que tiene y las demás no: el bloque que creó 8.500 millones de BDX en 2021,
 * el tamaño del anillo medido en la cadena (10, y no los 11 del documento oficial),
 * los fallos de junio de 2026 con el aviso previo, quién sostiene los masternodes y
 * cuánto se puede vender de verdad contra las órdenes reales.
 *
 * LO QUE CADUCA, y de dónde sale cada cifra (todo leído el 27-12-2026; el
 * detalle, en informes/guia-beldex-hoja-de-datos.md):
 *  · Precio, puesto, capitalización y oferta: CoinGecko, en euros.
 *  · Masternodes, operadores, operaciones y comisiones: RPC público y explorador oficial.
 *  · Órdenes de compra: API públicas de KuCoin y BingX, 18:10 a 18:25.
 *  · Descargas: Google Play. Plataformas: API de Kraken, Bitvavo, KuCoin EU y lista de Bit2Me.
 *  · Arreglos pendientes de la auditoría y aviso #240: comprobar si se han cerrado.
 *  · La suspensión de la reserva acaba el 30-9-2028. El reglamento europeo, 10-7-2027.
 * No caduca: el origen, el bloque 742.425 y lo de junio de 2026.
 * Al revisarla se cambian también las órdenes de GuideBeldexVenta y el quiz.
 */
export const metadata = metadatosGuia("beldex", {
  alternates: { canonical: "/guias/beldex" },
  title: "Qué es Beldex (BDX): cómo funciona y riesgos",
  description:
    "Qué es Beldex (BDX), qué oculta de tus pagos y en qué se diferencia de Monero. Con sus masternodes, los fallos de 2026 y cuánto cobrarías al vender.",
  openGraph: {
    title: "Qué es Beldex (BDX): la moneda privada, leída en su cadena",
    description:
      "Los 8.500 millones creados en un bloque, los dos fallos de junio de 2026, quién sostiene la red y un simulador de venta con órdenes reales. Con quiz.",
    type: "article",
  },
});

const SLUG = "beldex";

const SECCIONES = [
  { id: "que-es", label: "Qué es" },
  { id: "privacidad", label: "Qué oculta" },
  { id: "masternodes", label: "Los masternodes" },
  { id: "uso", label: "¿Se usa?" },
  { id: "moneda", label: "La moneda" },
  { id: "fallos", label: "Junio de 2026" },
  { id: "vender", label: "¿Puedes vender?" },
  { id: "espana", label: "Desde España" },
  { id: "riesgos", label: "Riesgos" },
  { id: "preguntas", label: "Preguntas" },
  { id: "quiz", label: "Quiz" },
];

/** Descargas en Google Play (cifra exacta de la ficha), 27-12-2026. `ancho`: cifra / 1.116.728 × 100. */
const APPS = [
  { nombre: "BChat", nota: "Mensajería, a partir del código de Session", cifra: "1.116.728", ancho: 100 },
  { nombre: "Cartera de Beldex", nota: "Para guardar y enviar BDX", cifra: "74.385", ancho: 6.7 },
  { nombre: "BelNet", nota: "Oculta tu conexión; a partir de Lokinet", cifra: "67.735", ancho: 6.1 },
  { nombre: "Beldex Browser", nota: "Navegador", cifra: "43.087", ancho: 3.9 },
];

/** De dónde salen los BDX, en millones. Recompensas de la cadena, bloque a bloque. `ancho`: cifra / 8.500 × 100. */
const OFERTA = [
  { nombre: "Bloque 1", nota: "31 de enero de 2019", cifra: "1.400", ancho: 16.5 },
  { nombre: "Bloque 742.425", nota: "11 de diciembre de 2021", cifra: "8.500", ancho: 100 },
  { nombre: "Todos los demás bloques", nota: "Casi ocho años de recompensas", cifra: "54", ancho: 0.6 },
];

/** Junio de 2026, según los comunicados de Beldex y su GitHub. */
const JUNIO = [
  { hora: "10 de abril", texto: "Un usuario avisa en el GitHub de Beldex: la comprobación que limita la recompensa no se ejecuta, y se podrían crear BDX sin límite." },
  { hora: "17 de abril", texto: "El arreglo entra en el código, pero no sale en una versión para los nodos." },
  { hora: "10 de junio", texto: "Alguien empieza a crear BDX sin respaldo en BNB Chain, a través del puente: unos 38,2 millones." },
  { hora: "12 de junio", texto: "Beldex para el puente. En un día, el precio había caído de 0,069 a 0,047 euros. Al siguiente recupera casi todo." },
  { hora: "26 de junio", texto: "Un bloque paga 900 millones de BDX por error. Sale la versión 7.0.2, que ya incluye aquel arreglo de abril." },
  { hora: "27 de junio", texto: "La red deshace 1.327 bloques con un cambio de emergencia y sigue desde el bloque anterior al fallo." },
];

function Barras({ filas }: { filas: { nombre: string; nota: string; cifra: string; ancho: number }[] }) {
  return (
    <ul className="bdx-barras gbc-pasteles">
      {filas.map((f) => (
        <li key={f.nombre}>
          <span className="bdx-barra-nombre">{f.nombre}<small>{f.nota}</small></span>
          <span className="bdx-barra" aria-hidden="true"><i style={{ width: `${f.ancho}%` }} /></span>
          <strong>{f.cifra}</strong>
        </li>
      ))}
    </ul>
  );
}

export default async function BeldexPage() {
  const d = await datosDeGuia(SLUG);

  return (
    <div className="gbc-wrap">
      <GuideBreadcrumbJsonLd slug={SLUG} />
      <SiteNav {...d.nav} />

      <header className="gbc-hero">
        <h1 className="gbc-hero-title">
          Qué es Beldex (BDX)<br />
          <span className="gbc-hero-gold">y qué oculta de tus pagos</span>
        </h1>
        <p className="gbc-respuesta">
          <strong>Beldex (BDX) es una moneda de privacidad con red propia, hecha a partir del código de Monero.</strong>{" "}
          Oculta quién paga, quién cobra y cuánto. La sostienen unos 3.820 nodos que dejan 10.000 BDX en depósito. Vale
          487 millones de euros en pantalla, pero se negocia poco, y en junio de 2026 tuvo dos fallos graves.
        </p>
        <p className="gbc-revisado">Revisada el <strong>27 de diciembre de 2026</strong> · Datos leídos ese día en la red de Beldex, CoinGecko, KuCoin y BingX</p>
      </header>

      <GuiaIndice slug={SLUG} secciones={SECCIONES} />

      {/* ── 1 ── */}
      <GuiaSeccion
        id="que-es"
        n={1}
        color="cielo"
        rotulo="Lo básico"
        titulo="Qué es Beldex y quién está detrás"
        enUnaLinea="Beldex nació en 2018 como el proyecto de un exchange y hoy es una red de pagos privados con sus propias aplicaciones."
      >
        <div className="gbc-body">
          <p>
            En Bitcoin, cualquiera puede seguir el dinero de una dirección a otra. Una{" "}
            <Termino slug="moneda-de-privacidad">moneda de privacidad</Termino> tapa esa información. Querer eso es
            legítimo: tampoco enseñas el extracto del banco a quien te vende el pan.
          </p>
          <p>
            Beldex empezó de otra manera. Su web de 2018 vendía la moneda para financiar un{" "}
            <Termino slug="exchange">exchange</Termino> y tarjetas de débito. La venta al público, una{" "}
            <Termino slug="ico">ICO</Termino>, fue de junio a agosto, a entre 0,18 y 0,25 dólares por BDX. El exchange
            abrió, y en enero de 2021 se presentaba como el primero acorde con la ley islámica. Hoy
            su dirección no responde, y no hemos encontrado un aviso oficial de cierre.
          </p>
          <h3 className="gbc-sub">El código viene de otros proyectos</h3>
          <p>
            Su programa es una copia modificada del de <Link href="/guias/monero">Monero</Link>, y lo declara: es{" "}
            <Termino slug="codigo-abierto">código abierto</Termino> y se puede hacer. De Oxen, antes llamado Loki, toma
            piezas de sus nodos. Su mensajería parte de Session, y BelNet, de Lokinet. No es malo en sí. Pero conviene
            saberlo cuando se presenta como tecnología propia.
          </p>
          <h3 className="gbc-sub">Las personas y las empresas</h3>
          <p>
            El presidente es Afanddy Bin Hushni, que desde octubre de 2026 es también consejero delegado. Sustituyó a
            «Kim»: el anuncio no da su apellido. La empresa principal daba en 2022 una
            dirección en Seychelles. Las aplicaciones de Android las firma otra, de Dubái, y las de iPhone, una tercera,
            de Estonia. La estonia, según el registro de su país, <strong>no ha presentado ninguna cuenta anual</strong>{" "}
            desde que nació en 2019.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Beldex en cifras</th><th>27 de diciembre de 2026</th></tr></thead>
            <tbody>
              <tr><td><strong>Precio de 1 BDX</strong></td><td>0,0619 euros</td></tr>
              <tr><td><strong><Termino slug="market-cap">Capitalización</Termino></strong></td><td>487 millones de euros, puesto 93</td></tr>
              <tr><td><strong><Termino slug="ath">Máximo histórico</Termino></strong></td><td>0,399 euros, el 16 de diciembre de 2018. Hoy, un 84,5 % menos</td></tr>
              <tr><td><strong>En 30 días y en un año</strong></td><td>+8,3 % y −26,4 %</td></tr>
              <tr><td><strong>Cuántos circulan</strong></td><td>7.873 millones, de 9.940 creados</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">
          Precio y oferta: CoinGecko. CoinMarketCap da otro récord, 0,17 dólares en 2019. Origen: beldex.io en
          archive.org, de 2018 y 2021. Código: GitHub. Empresas: tiendas de aplicaciones y registro mercantil de Estonia.
        </p>
      </GuiaSeccion>

      {/* ── 2 ── */}
      <GuiaSeccion
        id="privacidad"
        n={2}
        color="lila"
        rotulo="Lo que se ve y lo que no"
        titulo="Cómo oculta Beldex un pago, comparado con Monero y Zcash"
        enUnaLinea="Beldex tapa quién paga, quién cobra y cuánto, pero esconde a quien paga entre diez posibles, y Monero, entre dieciséis."
      >
        <div className="gbc-body">
          <p>
            Imagina que Ana paga 500 BDX a Luis. En el{" "}
            <Termino slug="explorador-de-bloques">explorador</Termino>, la web donde se consultan los pagos, queda
            constancia de que hubo uno. Tres piezas tapan el resto, y las tres están también en Monero:
          </p>
        </div>
        <PanelDatos color="lila" rotulo="Las tres piezas" titulo="Qué tapa cada una en el pago de Ana">
          <ul className="bdx-fichas bdx-fichas--tres gbc-pasteles">
            <li>
              <h3>Quién paga</h3>
              <p>La firma de Ana se mezcla con otras nueve tomadas de la cadena. Desde fuera, cualquiera de las diez pudo pagar. Se llama firma en anillo.</p>
            </li>
            <li>
              <h3>Quién cobra</h3>
              <p>El dinero llega a una dirección de un solo uso. Solo Luis puede saber que es suya.</p>
            </li>
            <li>
              <h3>Cuánto</h3>
              <p>Los 500 BDX van cifrados. La red comprueba que las cuentas cuadran sin leer la cifra.</p>
            </li>
          </ul>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            <strong>¿Qué se ve?</strong> Que hubo un pago, a qué hora, cuánto ocupa y qué comisión llevó. Y si compraste
            en un exchange, esa empresa sabe quién eres y cuánto retiraste.
          </p>
          <h3 className="gbc-sub">Nueve señuelos, no diez</h3>
          <p>
            El documento técnico de Beldex, revisado el 16 de diciembre de 2026, habla de un anillo de once. Fuimos a la
            cadena a mirarlo. En las 262 operaciones de los últimos 150 bloques, las 641 firmas tenían <strong>un anillo de
            diez</strong>: la buena y nueve señuelos.
          </p>
          <p>
            Ese mismo documento promete transacciones «completamente inidentificables». Es exagerado. Esta técnica
            trabaja con probabilidades: cuanto menor es el{" "}
            <Termino slug="conjunto-de-anonimato">grupo en el que te escondes</Termino>, más fácil es descartar
            candidatos. Que una red se use poco tampoco ayuda.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th></th><th>Beldex</th><th>Monero</th><th>Zcash</th></tr></thead>
            <tbody>
              <tr><td><strong>¿Privada siempre?</strong></td><td>Sí, en su red</td><td>Sí</td><td>Solo si usas la parte blindada</td></tr>
              <tr><td><strong>Quien paga se esconde entre</strong></td><td>10</td><td>16</td><td>Todos los pagos blindados anteriores</td></tr>
              <tr><td><strong>Pagos al día</strong></td><td>Unos 5.000</td><td>Unos 30.000</td><td>Unos 6.850, y no todos privados</td></tr>
              <tr><td><strong>Quién mantiene la red</strong></td><td>Nodos con depósito</td><td>Mineros</td><td>Mineros</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">
          Beldex: lectura propia de su red. Las otras dos, en nuestras guías de Monero y de{" "}
          <Link href="/guias/zcash">Zcash</Link>, con datos de diciembre de 2026.
        </p>
        <GuiaNota color="amarillo">
          <div className="gbc-nota-titulo">El BDX de BNB Chain no es privado</div>
          <div className="gbc-nota-cuerpo">
            <p>
              Existe otra versión de BDX en BNB Chain, una red pública. Allí se ven la dirección, el saldo y cada
              movimiento. Solo el BDX de la red Beldex oculta algo.
            </p>
          </div>
        </GuiaNota>
      </GuiaSeccion>

      {/* ── 3 ── */}
      <GuiaSeccion
        id="masternodes"
        n={3}
        color="menta"
        rotulo="Quién mantiene la red"
        titulo="Los masternodes de Beldex: 10.000 BDX, qué cobran y quién los tiene"
        enUnaLinea="Un masternode de Beldex rinde cerca de un 17 % al año en BDX, pero el precio cayó un 26 % en ese mismo tiempo."
      >
        <div className="gbc-body">
          <p>
            Beldex no se mina desde diciembre de 2021. Funciona con{" "}
            <Termino slug="prueba-de-participacion">prueba de participación</Termino>: para validar pagos hay que dejar
            monedas en depósito. Un <Termino slug="masternode">masternode</Termino> es un ordenador siempre encendido que guarda la cadena y pone{" "}
            <strong>10.000 BDX, unos 619 euros</strong>.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/beldex/explorador-beldex.webp">
          El explorador oficial: 3.822 masternodes activos, 10.000 BDX por nodo y 6.525 nombres registrados.
        </GuiaCaptura>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <h3 className="gbc-sub">La cuenta de lo que ganas</h3>
          <p>
            Cada 30 segundos se crean 10 BDX. Los masternodes se quedan 6,25, y el resto va a una cartera que gestiona
            el proyecto. Repartido entre todos, cada nodo cobra unos 4,7 BDX al día: <strong>1.719 al año, unos 106
            euros</strong>. Es un 17,2 %.
          </p>
          <p>Ahora, lo que lo recorta:</p>
          <ul>
            <li><strong>El servidor.</strong> A 5 euros al mes ya son 60 al año: más de la mitad de lo que cobras.</li>
            <li><strong>El precio.</strong> Hace un año, 10.000 BDX valían 841 euros. Hoy valen 619. Con los 106 de premio llegas a 725: has perdido 116.</li>
            <li><strong>Más nodos, menos para cada uno.</strong> El premio total es fijo.</li>
            <li><strong>La salida.</strong> Recuperar el depósito tarda 15 días. Si la red expulsa tu nodo, son 30.</li>
          </ul>
          <h3 className="gbc-sub">¿Está repartida?</h3>
          <p>
            Contamos las direcciones que los gestionan. Hay 743 para unos 3.820 nodos. La mayor lleva 96, un 2,5 %, y las
            veinte primeras suman el 21,8 %. No está mal, aunque una persona puede usar muchas direcciones. El punto
            flojo está en dónde viven: <strong>tres empresas de alojamiento reúnen casi el 95 %</strong>, y solo OVH, el
            52,8 %.
          </p>
          <p>
            También es barata de copar. Todo lo depositado suma 38 millones de BDX, unos 2,4 millones de euros. Es lo que
            protege una red que en pantalla vale 487.
          </p>
          <p>
            En noviembre se vio. Según un aviso abierto en su GitHub, una sola dirección registró <strong>1.308 nodos en
            un día</strong>, uno de cada cuatro. Tenían direcciones de internet que no existen. La red los expulsó, junto
            a otros que cumplían. El 8 de noviembre salieron 1.087 bloques en vez de 2.880. No se sabe quién fue. Hoy esa
            dirección no tiene ninguno.
          </p>
        </div>
        <p className="gbc-fuente">
          Nodos, dueños y bloques: lectura propia de la red. El servidor a 5 euros es un ejemplo. Alojamiento: explorador
          oficial, por dirección de internet. Noviembre: aviso 240 del GitHub de Beldex.
        </p>
      </GuiaSeccion>

      <GuiaAnuncio producto="portfolio" variante="compacto" estado={d.estado} />

      {/* ── 4 ── */}
      <GuiaSeccion
        id="uso"
        n={4}
        color="amarillo"
        rotulo="Promesas y datos"
        titulo="BChat, BelNet y los pagos: cuánto se usa Beldex"
        enUnaLinea="Beldex mueve unos 5.000 pagos al día y sus validadores cobran por ellos menos de 5 euros."
      >
        <div className="gbc-body">
          <p>
            Alrededor de la moneda hay aplicaciones reales, que se descargan y se actualizan. BChat envía mensajes sin
            pedir el teléfono. BelNet esconde desde dónde te conectas. BNS vende nombres, para no copiar direcciones
            larguísimas.
          </p>
        </div>
        <PanelDatos color="amarillo" rotulo="Descargas en Google Play" titulo="BChat destaca; las demás, mucho menos">
          <Barras filas={APPS} />
        </PanelDatos>
        <p className="gbc-fuente">Google Play, 27 de diciembre de 2026.</p>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Descargar no es usar. Beldex no publica cuánta gente abre BChat cada día, y no hemos encontrado una cifra
            independiente. Una pista: en la App Store de España, ni BChat ni la cartera tienen una sola valoración.
          </p>
          <h3 className="gbc-sub">Los pagos en su red</h3>
          <p>
            En la última semana hubo una media de <strong>5.030 operaciones al día</strong>. Hace un año
            justo fueron 4.473, y el 28 de octubre pasaron de 10.000. Como todo va oculto, no se sabe si detrás hay miles
            de personas o unas pocas.
          </p>
          <p>
            Enviar cuesta muy poco: unos 0,027 BDX, menos de dos décimas de céntimo. Es bueno para ti y un problema para
            la red. En 24 horas, los validadores cobraron <strong>77,5 BDX en comisiones: 4,80 euros</strong>. En ese
            tiempo se crearon 28.800 BDX, unos 1.780 euros. A los nodos no les paga el uso: les paga la moneda nueva.
          </p>
        </div>
        <p className="gbc-fuente">Lectura propia de la red de Beldex, 21 a 27 de diciembre de 2026, sin contar los pagos de recompensa.</p>
      </GuiaSeccion>

      {/* ── 5 ── */}
      <GuiaSeccion
        id="moneda"
        n={5}
        color="cielo"
        rotulo="De dónde salen los BDX"
        titulo="La moneda BDX: 8.500 millones creados en un solo bloque"
        enUnaLinea="Más de ocho de cada diez BDX se crearon de golpe en diciembre de 2021, por decisión del equipo de Beldex."
      >
        <div className="gbc-body">
          <p>
            Se ve en su propio explorador. Beldex empezó con 1.400 millones de monedas.
            Tres años después, el 11 de diciembre de 2021, <strong>un bloque creó 8.500 millones más</strong>.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/beldex/bloque-8500-millones.webp">
          El bloque 742.425. La recompensa normal era de 6,25 BDX; en este, «Block reward» marca 8.500.000.006,25.
        </GuiaCaptura>
        <PanelDatos color="cielo" rotulo="Millones de BDX creados" titulo="Un bloque pesa más que todos los demás juntos">
          <Barras filas={OFERTA} />
        </PanelDatos>
        <p className="gbc-fuente">Lectura propia de las recompensas de la cadena, hasta el 27 de diciembre de 2026.</p>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            No fue un fallo ni un secreto. En enero de 2022 el equipo explicó que, sin eso, le habría faltado dinero
            para desarrollar el proyecto. El efecto para quien ya tenía BDX se llama{" "}
            <Termino slug="dilucion">dilución</Termino>. Si tenías el 1 % de todas las monedas, pasaste a tener el 0,14 %.
          </p>
          <p>
            Por eso el récord de 2018 engaña. Entonces había siete veces menos BDX, así que volver a ese precio exigiría
            mucho más dinero que la primera vez.
          </p>
          <h3 className="gbc-sub">¿Dónde están hoy?</h3>
          <p>
            Han ido saliendo. En octubre de 2022 <Termino slug="oferta-circulante">circulaban</Termino> 4.006 millones, y
            hoy, 7.873: casi el doble. Parte fue a inversores. La firma DWF Labs acordó en 2023 pagar 25 millones de
            dólares por 697 millones de BDX, a menos de 4 centavos cada uno.
          </p>
          <p>
            Quedan <strong>1.822 millones en dos carteras del proyecto</strong>, unos 113 millones de euros. En octubre
            anunció que no las tocará hasta el 30 de septiembre de 2028. El anuncio lo llama bloqueo en su imagen, pero
            el texto es más preciso:
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/beldex/reserva-dos-anos.webp">
          Extracto. Las carteras no piden varias firmas, y la suspensión es «un compromiso», no un cierre que imponga la
          red.
        </GuiaCaptura>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            La moneda nueva pesa poco: 10,5 millones al año, un 0,13 % de lo que circula. No hay tope. También se
            destruyen BDX, al pagar envíos rápidos o nombres: 12,8 millones en toda su historia, el 0,13 % del total.
          </p>
        </div>
        <p className="gbc-fuente">
          Explicación de 2022: «Beldex Tokenomics», publicado por el equipo el 12 de enero. DWF Labs, circulación y
          reserva: blog oficial de Beldex. Destruidos: explorador.
        </p>
      </GuiaSeccion>

      {/* ── 6 ── */}
      <GuiaSeccion
        id="fallos"
        n={6}
        color="coral"
        rotulo="Dos sustos en dos semanas"
        titulo="Junio de 2026: los dos fallos de Beldex y un aviso anterior"
        enUnaLinea="Beldex creó por error 900 millones de BDX y tuvo que deshacer 1.327 bloques; alguien había avisado de esa comprobación en abril."
      >
        <PanelDatos color="coral" rotulo="2026" titulo="De un aviso en abril a la marcha atrás de junio">
          <ul className="bdx-fechas gbc-pasteles">
            {JUNIO.map((h) => <li key={h.hora}><b>{h.hora}</b><p>{h.texto}</p></li>)}
          </ul>
        </PanelDatos>
        <p className="gbc-fuente">Blog y GitHub de Beldex. Precio: CoinGecko, valores diarios.</p>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <h3 className="gbc-sub">El puente: 38 millones sin respaldo</h3>
          <p>
            Un <Termino slug="bridge">puente</Termino> guarda monedas en una red y entrega copias en otra. Aquí alguien
            logró sacar copias sin dejar nada a cambio. Beldex insiste en que su red no se vio afectada. Pero su propio
            comunicado dice que una parte se cambió por BDX de verdad y se vendió. A los afectados les entregó un token
            nuevo, uno por uno.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/beldex/puente-38-millones.webp">
          Extracto del comunicado del 16 de junio: «aproximadamente 38,2 millones» de tokens creados sin autorización.
        </GuiaCaptura>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <h3 className="gbc-sub">Los 900 millones y la marcha atrás</h3>
          <p>
            Dos semanas después falló la red principal. Un validador cobró 900.018.906 BDX, casi una décima parte de todos los
            que existen. Beldex lanzó una <Termino slug="hard-fork">bifurcación</Termino> de
            emergencia y la cadena volvió a antes del error. Los pagos hechos en ese tramo se anularon.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/beldex/fallo-900-millones.webp">
          Extracto del comunicado del 27 de junio: 900.018.906,34 BDX en vez de 6,25, y 1.327 bloques deshechos.
        </GuiaCaptura>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Se arregló, y la moneda falsa no existe. También enseña dos cosas. Una, que{" "}
            <strong>un equipo pudo coordinar a toda la red para reescribir horas de historia</strong>. Otra, que había un
            aviso:
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/beldex/aviso-github-188.webp">
          El aviso 188, del 10 de abril: «la comprobación es código muerto» y permitiría «crear BDX sin límite».
        </GuiaCaptura>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Trataba de la misma comprobación, la que limita cuánto cobra un bloque. El arreglo tardó setenta días en
            llegar a una versión publicada, el mismo día del fallo. Beldex no ha dicho si la causa fue exactamente esa.
          </p>
          <h3 className="gbc-sub">La auditoría de después</h3>
          <p>
            En septiembre, la firma Dakara Research terminó una{" "}
            <Termino slug="auditoria-de-seguridad">auditoría</Termino> encargada por Beldex. Halló 64 problemas, cinco
            críticos, y los da por resueltos. Al publicarla, dos arreglos de gravedad alta esperaban una versión nueva.
            Concluye que el cifrado es sólido. Es buena señal, con un límite que el propio informe reconoce: no garantiza
            que no queden fallos.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── 7 ── */}
      <GuiaSeccion
        id="vender"
        n={7}
        color="lila"
        rotulo="El puesto 93, por dentro"
        titulo="¿Puedes vender tus BDX? Lo que dicen las órdenes reales"
        enUnaLinea="Beldex vale 487 millones de euros en pantalla, pero bastaban unos 38.000 en ventas para bajar su precio un 10 %."
      >
        <div className="gbc-body">
          <p>
            La capitalización multiplica el precio por las monedas. No es dinero guardado. Para vender necesitas a alguien
            comprando, y esos compradores están apuntados en el{" "}
            <Termino slug="libro-de-ordenes">libro de órdenes</Termino> de cada plataforma. Es público, así que lo leímos.
          </p>
          <p>
            Entre KuCoin y BingX pasa cerca del 70 % de lo que se negocia. El resto está en plataformas menores. Sumamos
            sus órdenes de compra ocho veces en un cuarto de hora. Con unos <strong>38.000 euros</strong> de ventas, el
            precio caía un 10 %. Es el 0,008 % de lo que Beldex vale en pantalla.
          </p>
        </div>
        <Practica titulo="Vende tus BDX contra esas órdenes">
          <GuideBeldexVenta />
        </Practica>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Vendes de golpe</th><th>En pantalla</th><th>Cobras</th><th>El precio cae</th></tr></thead>
            <tbody>
              <tr><td><strong>10.000 BDX</strong></td><td>618 €</td><td>617 €</td><td>0,5 %</td></tr>
              <tr><td><strong>100.000 BDX</strong></td><td>6.176 €</td><td>6.129 €</td><td>0,9 %</td></tr>
              <tr><td><strong>700.000 BDX</strong></td><td>43.230 €</td><td>41.523 €</td><td>22,4 %</td></tr>
              <tr><td><strong>5 millones de BDX</strong></td><td>308.786 €</td><td>44.162 €</td><td>Se acaban las órdenes</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">
          Cálculo propio con las órdenes públicas de KuCoin y BingX, 27 de diciembre de 2026, 18:25. De un mercado de KuCoin solo se
          ven los cien primeros precios. Sin comisiones.
        </p>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Con unos cientos de euros no lo notas. Importa por los grandes. Las dos carteras del proyecto guardan 1.822
            millones de BDX: con que saliera una milésima parte de golpe, no habría compradores para todo. Y cuando
            aparecen vendedores con prisa, como el 12 de junio, <strong>el precio te cae a ti</strong>.
          </p>
          <h3 className="gbc-sub">Mucho volumen y pocas órdenes</h3>
          <p>
            Hay un contraste que conviene conocer. Esos tres mercados declaran unos 5,8 millones de euros negociados al
            día: unas 150 veces lo que hay esperando hasta un 10 % más abajo. En KuCoin vimos pasar una o dos
            operaciones por segundo, casi todas de entre 4 y 16 euros.
          </p>
          <p>
            Ese ritmo es propio de programas automáticos, algo habitual y legal. <strong>No prueba que el{" "}
            <Termino slug="volumen">volumen</Termino> sea falso</strong>. Sí dice que no debes tomarlo como medida de
            cuánto podrías vender.
          </p>
          <p>
            Otro dato: el 25 de diciembre de 2026, KuCoin cerró el{" "}
            <Termino slug="contrato-perpetuo">contrato perpetuo</Termino> de BDX, que permitía apostar a su precio con
            dinero prestado.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── 8 ── */}
      <GuiaSeccion
        id="espana"
        n={8}
        color="menta"
        rotulo="Si vives en España"
        titulo="Beldex desde España: plataformas, ley europea y Hacienda"
        enUnaLinea="Kraken y Bit2Me retiraron Beldex en 2026, y desde julio de 2027 ninguna plataforma europea podrá ofrecer monedas de anonimato."
      >
        <div className="gbc-body">
          <p>
            <strong>Comprar.</strong> Miramos cuatro plataformas autorizadas en Europa bajo{" "}
            <Termino slug="mica">MiCA</Termino>. Ninguna la vendía el 27 de diciembre de 2026:
          </p>
          <ul>
            <li><strong>Kraken</strong> la tuvo desde enero, la versión de BNB Chain. Tras el fallo del puente la retiró. Cerró las salidas el 25 de septiembre y vendió los saldos que quedaban.</li>
            <li><strong>Bit2Me</strong> la marca en su lista como retirada desde el 30 de noviembre.</li>
            <li><strong>Bitvavo</strong> y la filial europea de <strong>KuCoin</strong> no la tienen. El KuCoin de la sección anterior es el internacional.</li>
          </ul>
        </div>
        <GuiaCaptura archivo="/capturas/beldex/kraken-retira-beldex.webp">
          El aviso de Kraken. Lo que no se retiró a tiempo se liquidó de forma automática.
        </GuiaCaptura>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            <strong>La norma que viene.</strong> El Reglamento (UE) 2024/1624, contra el blanqueo, se aplica desde el{" "}
            <strong>10 de julio de 2027</strong>. Prohíbe a bancos y plataformas operar con monedas de anonimato, tanto si
            ocultan siempre como si es opcional. No trae una lista con nombres. Por su diseño, Beldex encaja en la
            definición.
          </p>
          <p>
            La norma obliga a las empresas, no a ti. Tener BDX en tu propia{" "}
            <Termino slug="wallet">cartera</Termino> seguirá siendo legal. Lo que se estrecha es la puerta para
            cambiarlos por euros.
          </p>
          <p>
            <strong>Hacienda.</strong> Que la cadena oculte tus pagos no cambia lo que debes declarar. Guarda tú los
            justificantes, porque nadie podrá reconstruirlos por ti:
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Lo que haces</th><th>Lo que ve Hacienda</th></tr></thead>
            <tbody>
              <tr><td><strong>Vendes BDX por euros</strong></td><td><Termino slug="ganancia-patrimonial">Ganancia o pérdida</Termino>. Salen primero los más antiguos, el método <Termino slug="fifo">FIFO</Termino></td></tr>
              <tr><td><strong>Cambias BDX por USDT o bitcoin</strong></td><td>Una <Termino slug="permuta">permuta</Termino>: tributa como una venta, aunque no toques un euro</td></tr>
              <tr><td><strong>Cobras por un masternode</strong></td><td><Termino slug="rendimiento-del-capital-mobiliario">Rendimiento del capital mobiliario</Termino>, por su valor en euros el día que lo recibes</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">
          Plataformas: aviso y API de Kraken, API de Bitvavo y KuCoin EU, lista de activos de Bit2Me. Norma: artículos 2,
          79 y 90. El criterio del staking es el de la consulta V1766-22. El método completo, en la guía de{" "}
          <Link href="/guias/fiscalidad-cripto-espana">fiscalidad de las criptomonedas en España</Link>.
        </p>
      </GuiaSeccion>

      {/* ── 9 ── */}
      <GuiaSeccion
        id="riesgos"
        n={9}
        color="coral"
        rotulo="Lo que puede salir mal"
        titulo="Los riesgos de Beldex, con sus cifras"
        enUnaLinea="El mayor riesgo de Beldex no es que falle su cifrado, sino no encontrar dónde ni a quién venderlo."
      >
        <div className="gbc-body">
          <ul>
            <li><strong>Quedarte sin salida.</strong> Pocas órdenes de compra, dos plataformas europeas menos en 2026 y una prohibición con fecha.</li>
            <li><strong>Fallos de la red.</strong> Dos graves en junio y unos nodos que la frenaron en noviembre.</li>
            <li><strong>Poder del equipo.</strong> Creó 8.500 millones de monedas, guarda 1.822 y recibe 3,75 de cada 10 nuevas. Puede cumplir su palabra, pero la red no le obliga.</li>
            <li><strong>Seguridad barata.</strong> 2,4 millones de euros en depósito y casi todos los nodos en tres empresas.</li>
            <li><strong>Menos privacidad de la que se anuncia.</strong> Diez candidatos por firma, frente a los dieciséis de Monero.</li>
            <li><strong>Caídas.</strong> Un 84,5 % desde el récord y un 26,4 % en el último año.</li>
          </ul>
        </div>
        <GuiaNota color="coral">
          <div className="gbc-nota-titulo">Cuidado con los puentes falsos</div>
          <div className="gbc-nota-cuerpo">
            <p>
              El 21 de diciembre de 2026, Beldex avisó en X de una web que imitaba su puente para robar. Es{" "}
              <Termino slug="phishing">phishing</Termino>. El token de BNB Chain cambió de contrato en junio: el bueno
              empieza por 0x9d10 y acaba en c633. El antiguo, 0x6ad1…2181, ya no vale.
            </p>
          </div>
        </GuiaNota>
        <DisclaimerRiesgo variante="general" />
      </GuiaSeccion>

      {/* ── 10 ── */}
      <GuiaSeccion
        id="preguntas"
        n={10}
        color="cielo"
        rotulo="Dudas sueltas"
        titulo="Preguntas frecuentes sobre Beldex"
      >
        <div className="gbc-body bdx-preguntas">
          <h3>¿Beldex es lo mismo que Monero?</h3>
          <p>No. Comparte buena parte del código y la forma de ocultar pagos, pero es otra red y otra moneda. Monero se mina y Beldex usa nodos con depósito.</p>
          <h3>¿Beldex es legal en España?</h3>
          <p>Sí. Puedes tenerla y usarla. Lo que cambia en julio de 2027 es que bancos y plataformas de la Unión Europea no podrán ofrecerla.</p>
          <h3>¿Se puede minar Beldex?</h3>
          <p>No desde diciembre de 2021. Ahora los bloques los crean los masternodes, con 10.000 BDX en depósito.</p>
          <h3>¿Puedo montar un masternode con menos de 10.000 BDX?</h3>
          <p>Sí: hasta cuatro personas pueden juntar el depósito, con 2.500 BDX cada una. En la práctica no se usa. El 27 de diciembre, todos los nodos eran de una sola persona.</p>
          <h3>¿Qué es BNS?</h3>
          <p>Un registro de nombres acabados en «.bdx». Sirve para que te paguen o te escriban sin dictar una dirección. Hay unos 6.500 registrados.</p>
          <h3>¿Bondex y Beldex son lo mismo?</h3>
          <p>No. Bondex usa las siglas BDXN, muy parecidas, y es otro proyecto. Fíjate bien antes de comprar.</p>
          <h3>¿Beldex es una estafa?</h3>
          <p>No tenemos pruebas de que lo sea. Tiene red, código público, aplicaciones que funcionan y un equipo que contó sus fallos. Eso no la hace segura: el equipo concentra mucho poder, y vender una cantidad grande es difícil.</p>
        </div>
      </GuiaSeccion>

      {/* ── Anuncio final ── */}
      <GuiaAnuncio producto="cursos" estado={d.estado} />

      {/* ── QUIZ ── */}
      <section id="quiz" className="gbc-section">
        <div className="gbc-gc">
          <h2 className="sr-only">Comprueba lo que sabes de Beldex</h2>
          {d.isRegistered ? <GuideBeldexQuiz /> : <GuideQuizCuenta slug={SLUG} />}
        </div>
      </section>

      <GuiaFinal slug={SLUG}>
        <GuideInteractions {...d.interacciones} />
      </GuiaFinal>

      <Footer />
    </div>
  );
}
