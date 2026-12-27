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
import GuidePepeVenta from "./GuidePepeVenta";
import GuidePepeQuiz from "./GuidePepeQuiz";
import "./pepe.css";

/**
 * Guía «Qué es Pepe coin (PEPE)» (27-12-2026).
 * Consulta objetivo: «qué es pepe coin».
 *
 * Lo que tiene y las demás no: el lanzamiento reconstruido hora a hora en la
 * cadena (los 2 ETH del fondo, la compra del creador antes de abrir, la cartera
 * bloqueada para siempre), la salida de los 16 billones con sus firmas, lo que se
 * cobra de verdad al vender en su fondo de Uniswap y qué parte de lo negociado se
 * pagó más caro que hoy.
 *
 * LO QUE CADUCA, y de dónde sale cada cifra (todo leído el 27-12-2026; el
 * detalle, en informes/guia-pepe-hoja-de-datos.md):
 *  · Precio, puesto, capitalización y máximo: CoinGecko, en euros.
 *  · Fondo de Uniswap: reservas del contrato 0xA43f…Ec9f, bloque 26.722.464.
 *  · Reparto y carteras: Etherscan. Las etiquetas cambian.
 *  · Días y volumen por encima del precio de hoy: Binance, PEPE/USDT.
 *  · Fondo de Canary: SEC; comprobar si se ha aprobado. Valour: su página.
 *  · Retirada en Bitvavo y mercados en euros: API de cada plataforma.
 * No caduca: el lanzamiento, el contrato y lo de agosto de 2023.
 * Al revisarla se cambian también las constantes de GuidePepeVenta y el quiz.
 */
export const metadata = metadatosGuia("pepe", {
  alternates: { canonical: "/guias/pepe" },
  title: "Qué es Pepe coin (PEPE) y qué dice su contrato",
  description:
    "Qué es Pepe coin (PEPE), cómo distinguirla de las copias, qué pasó con los 16 billones de tokens de 2023 y cuánto cobrarías de verdad al vender.",
  openGraph: {
    title: "Qué es Pepe coin (PEPE): la rana, leída en la cadena",
    description:
      "El lanzamiento hora a hora, la cartera bloqueada para siempre, quién tiene los PEPE y un simulador de venta con su liquidez real. Con quiz.",
    type: "article",
  },
});

const SLUG = "pepe";

const SECCIONES = [
  { id: "que-es", label: "Qué es" },
  { id: "copias", label: "La buena y las copias" },
  { id: "lanzamiento", label: "Cómo nació" },
  { id: "agosto-2023", label: "Los 16 billones" },
  { id: "precio", label: "El precio" },
  { id: "vender", label: "¿Cuánto cobras?" },
  { id: "reparto", label: "Quién los tiene" },
  { id: "espana", label: "Desde España" },
  { id: "riesgos", label: "Riesgos" },
  { id: "preguntas", label: "Preguntas" },
  { id: "quiz", label: "Quiz" },
];

/** El 14-4-2023 en la cadena, en hora de Madrid (UTC + 2). Operaciones, en la hoja de datos. */
const HORAS = [
  { hora: "16:51", texto: "Se crea el contrato, con los 420,69 billones de PEPE de una vez." },
  { hora: "18:20", texto: "El 6,9 % va a una cartera aparte, para exchanges y futuros usos. Es la reserva del equipo." },
  { hora: "19:21", texto: "El otro 93,1 % entra en un fondo de Uniswap, junto a solo 2 ETH: unos 4.200 dólares." },
  { hora: "19:34", texto: "La cartera creadora compra 195.146 millones de PEPE por 0,001 ETH, unos 2 dólares. Nadie más podía comprar aún." },
  { hora: "21:46", texto: "Se abre al público, con un tope del 0,6 % por cartera. En el bloque siguiente, alguien gasta 27 dólares y se lleva casi ese tope." },
  { hora: "21:54", texto: "Bloquean a ese primer comprador. No ha podido mover sus PEPE desde entonces." },
  { hora: "23:08", texto: "Con el tope ya quitado, renuncian a la propiedad del contrato. Desde ahí, nadie puede cambiar sus reglas." },
];

/** Lo que costaba 1 millón de PEPE, en dólares. Binance, PEPE/USDT. `ancho`: cifra / 28,36 × 100. */
const PRECIOS = [
  { nombre: "Septiembre de 2023", nota: "El punto más bajo en Binance", cifra: "0,60 $", ancho: 2.1 },
  { nombre: "Diciembre de 2024", nota: "El récord", cifra: "28,36 $", ancho: 100 },
  { nombre: "Julio de 2026", nota: "El mínimo de este año", cifra: "2,23 $", ancho: 7.9 },
  { nombre: "27 de diciembre de 2026", nota: "Hoy", cifra: "3,80 $", ancho: 13.4 },
];

/** Reparto. Etherscan, 27-12-2026: suma por etiquetas de las 25 mayores carteras. `ancho`: el propio porcentaje. */
const REPARTO = [
  { nombre: "Exchanges con nombre", nota: "Binance sola, el 18,7 %", cifra: "31,5 %", ancho: 31.5 },
  { nombre: "Carteras grandes sin identificar", nota: "Once, entre las 25 mayores", cifra: "19,8 %", ancho: 19.8 },
  { nombre: "Destruidos", nota: "En una dirección sin salida", cifra: "1,6 %", ancho: 1.6 },
  { nombre: "El fondo de Uniswap", nota: "El principal", cifra: "0,7 %", ancho: 0.7 },
  { nombre: "Todas las demás", nota: "Unas 583.000 carteras", cifra: "46,3 %", ancho: 46.3 },
];

function Barras({ filas }: { filas: { nombre: string; nota: string; cifra: string; ancho: number }[] }) {
  return (
    <ul className="pepe-barras gbc-pasteles">
      {filas.map((f) => (
        <li key={f.nombre}>
          <span className="pepe-barra-nombre">{f.nombre}<small>{f.nota}</small></span>
          <span className="pepe-barra" aria-hidden="true"><i style={{ width: `${f.ancho}%` }} /></span>
          <strong>{f.cifra}</strong>
        </li>
      ))}
    </ul>
  );
}

export default async function PepePage() {
  const d = await datosDeGuia(SLUG);

  return (
    <div className="gbc-wrap">
      <GuideBreadcrumbJsonLd slug={SLUG} />
      <SiteNav {...d.nav} />

      <header className="gbc-hero">
        <h1 className="gbc-hero-title">
          Qué es Pepe coin (PEPE)<br />
          <span className="gbc-hero-gold">y qué hay detrás de la rana</span>
        </h1>
        <p className="gbc-respuesta">
          <strong>Pepe coin (PEPE) es una moneda meme que vive en la red Ethereum desde abril de 2023.</strong> Usa la
          rana Pepe, pero su autor no tiene nada que ver. No da ingresos ni sirve para nada concreto: su propia web la
          llama «completamente inútil». Vale lo que otra persona pague por ella, y hoy está un 86,6 % por debajo de su
          récord.
        </p>
        <p className="gbc-revisado">Revisada el <strong>27 de diciembre de 2026</strong> · Datos leídos ese día en la cadena de Ethereum y en CoinGecko</p>
      </header>

      <GuiaIndice slug={SLUG} secciones={SECCIONES} />

      {/* ── 1 ── */}
      <GuiaSeccion
        id="que-es"
        n={1}
        color="cielo"
        rotulo="Lo básico"
        titulo="Qué es Pepe coin y quién la creó"
        enUnaLinea="Pepe coin es un token de Ethereum sin uso propio, creado por personas anónimas y sin relación con el autor de la rana."
      >
        <div className="gbc-body">
          <p>
            Pepe coin es una <Termino slug="memecoin">memecoin</Termino>: una moneda que nace de una broma de internet. No
            tiene red propia, como sí tiene Dogecoin. Es un <Termino slug="erc-20">token ERC-20</Termino>, es decir, una
            lista de saldos dentro de <Link href="/guias/ethereum">Ethereum</Link>.
          </p>
          <p>
            <strong>¿Para qué sirve?</strong> Para comprarla, venderla y enviarla. No hay un producto detrás, ni ingresos,
            ni staking en su contrato. Lo dice la propia web oficial:
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/pepe/web-oficial-aviso-sin-valor.webp">
          El aviso de pepe.vip, traducido: «Es una moneda meme sin valor propio ni expectativa de ganancia. No hay equipo
          formal ni hoja de ruta. La moneda es completamente inútil y solo para entretenerse».
        </GuiaCaptura>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            <strong>¿Quién está detrás?</strong> No se sabe con certeza. Los creadores no dieron sus nombres. En 2023 se
            señaló en redes a una persona concreta, pero no hemos encontrado prueba ni confirmación, y por eso no la
            nombramos.
          </p>
          <p>
            <strong>¿Y el autor de la rana?</strong> Pepe the Frog es un personaje de Matt Furie, de su cómic <em>Boy’s
            Club</em>. En mayo de 2023 le preguntaron por la moneda y contestó: «¿Qué es Pepecoin?». La web del token
            reconoce que no hay relación. Los derechos del dibujo siguen siendo suyos, y ya los ha defendido en los
            tribunales contra otros. No hemos encontrado ninguna demanda contra este token.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Pepe coin en cifras</th><th>27 de diciembre de 2026</th></tr></thead>
            <tbody>
              <tr><td><strong>Precio de 1 PEPE</strong></td><td>0,00000354 euros: con 1 euro compras unos 282.000</td></tr>
              <tr><td><strong><Termino slug="market-cap">Capitalización</Termino></strong></td><td>1.491 millones de euros, puesto 49</td></tr>
              <tr><td><strong><Termino slug="ath">Máximo histórico</Termino></strong></td><td>0,00002649 euros, el 9 de diciembre de 2024</td></tr>
              <tr><td><strong>Cuántos hay</strong></td><td>420,69 billones, y no se pueden crear más</td></tr>
              <tr><td><strong>En el último año</strong></td><td>Casi igual: −0,4 %</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">Precio, puesto y máximo: CoinGecko, en euros. Cantidad: contrato en Ethereum. Matt Furie: prensa de mayo de 2023.</p>
        <GuiaNota color="amarillo">
          <div className="gbc-nota-titulo">Un billón, aquí, es un millón de millones</div>
          <div className="gbc-nota-cuerpo">
            <p>
              420,69 billones son 420.690.000.000.000. En inglés verás «420.69 trillion»: es la misma cifra, porque su
              «trillion» es nuestro billón, y su «billion» son mil millones.
            </p>
          </div>
        </GuiaNota>
      </GuiaSeccion>

      {/* ── 2 ── */}
      <GuiaSeccion
        id="copias"
        n={2}
        color="amarillo"
        rotulo="No te equivoques de rana"
        titulo="Pepe, Pepecoin y las copias: cómo reconocer la buena"
        enUnaLinea="El nombre y el dibujo los copia cualquiera; lo único que identifica a Pepe coin es la dirección de su contrato."
      >
        <div className="gbc-body">
          <p>
            Al buscar «pepe» en CoinGecko salen 25 monedas con ranas y nombres parecidos, y hay más fuera. Dos de ellas
            se llaman casi igual y no tienen nada que ver:
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Nombre</th><th>Siglas</th><th>Qué es</th><th>Puesto</th></tr></thead>
            <tbody>
              <tr><td><strong>Pepe</strong></td><td>PEPE</td><td>La de esta guía: token de Ethereum de 2023</td><td>49</td></tr>
              <tr><td><strong>PepeCoin</strong></td><td>PEPECOIN</td><td>Otra moneda, con otro contrato</td><td>1.085</td></tr>
              <tr><td><strong>Pepecoin</strong></td><td>PEP</td><td>Red propia de 2024, copiada del código de Dogecoin</td><td>1.264</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">CoinGecko, 27 de diciembre de 2026.</p>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>El <Termino slug="smart-contract">contrato</Termino> de la buena, en Ethereum, es este:</p>
          <p className="pepe-contrato">0x6982508145454Ce325dDbE47a25d4ec3d2311933</p>
          <p>
            Compáralo entero, no solo el principio y el final: hay estafadores que fabrican direcciones parecidas. Se
            llama <Termino slug="envenenamiento-de-direcciones">envenenamiento de direcciones</Termino>. Si compras en un
            exchange conocido, esa comprobación ya está hecha.
          </p>
          <p>
            CoinGecko lista también versiones en Solana, BNB Chain, Arbitrum y Avalanche. Tienen otra dirección, y al
            retirar o recibir hay que elegir la misma red en los dos lados.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── 3 ── */}
      <GuiaSeccion
        id="lanzamiento"
        n={3}
        color="lila"
        rotulo="El 14 de abril de 2023, en la cadena"
        titulo="Cómo se lanzó Pepe coin, hora a hora"
        enUnaLinea="Pepe salió con 2 ETH de fondo y hoy nadie puede tocar sus reglas, pero su creador compró antes que el público y bloqueó al primer comprador."
      >
        <div className="gbc-body">
          <p>
            La web dice que fue un lanzamiento «sin preventa, con cero impuestos, la liquidez quemada y el contrato
            renunciado». Fuimos a comprobarlo operación por operación. Todo ocurrió en algo más de seis horas:
          </p>
        </div>
        <PanelDatos color="lila" rotulo="Hora de Madrid" titulo="Del contrato vacío a un contrato sin dueño">
          <ul className="pepe-horas gbc-pasteles">
            {HORAS.map((h) => <li key={h.hora}><b>{h.hora}</b><p>{h.texto}</p></li>)}
          </ul>
        </PanelDatos>
        <p className="gbc-fuente">Lectura propia de Ethereum, bloques 17.046.105 a 17.047.934. Dólares: precio del ETH en Binance a esa hora.</p>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <h3 className="gbc-sub">La compra de 2 dólares del creador</h3>
          <p>
            No hubo preventa, es cierto. Pero hasta las 21:46 el contrato solo dejaba operar a su dueño, y su dueño
            compró. Una semana después, otra cartera que había recibido esos PEPE los vendió por unos 22,9 ETH:{" "}
            <strong>casi 45.000 dólares por una compra de 2</strong>.
          </p>
          <h3 className="gbc-sub">La cartera bloqueada para siempre</h3>
          <p>
            El contrato tenía una lista negra: su dueño podía impedir que una cartera enviara o recibiera PEPE. La usó una
            sola vez, siete minutos después de la primera compra del público. No hemos encontrado una explicación oficial.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/pepe/lista-negra-pepe-blockscout.webp">
          La operación del bloqueo: la cartera creadora («Pepe: Deployer») usa la función «blacklist». La hora sale con
          una de adelanto sobre la de Madrid.
        </GuiaCaptura>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Esa cartera pagó 27 dólares y guarda 2,52 billones de PEPE, unos <strong>8,9 millones de euros que no puede
            mover</strong>. Como el contrato ya no tiene dueño, nadie puede sacarla de la lista. Tampoco se puede añadir a
            nadie más.
          </p>
          <h3 className="gbc-sub">Qué garantiza un contrato renunciado, y qué no</h3>
        </div>
        <PanelDatos color="lila" rotulo="Leído en su código" titulo="Protege las reglas, no tu dinero">
          <ul className="pepe-fichas gbc-pasteles">
            <li>
              <h3>Sí garantiza</h3>
              <p>Que nadie puede crear más PEPE, cobrar un impuesto por comprar o vender, ni bloquear carteras nuevas.</p>
            </li>
            <li>
              <h3>No garantiza</h3>
              <p>El precio, quién acumula los tokens, ni que alguien arregle un problema. Lo que quedó escrito, bueno o malo, no se toca.</p>
            </li>
          </ul>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Con la liquidez pasa algo parecido. No la quemaron en sentido estricto: enviaron el recibo que permite
            retirarla al propio contrato de Pepe, que no tiene ninguna función para sacarlo. El efecto es el mismo.
            Supone el 99,4 % del fondo, así que el equipo no puede vaciarlo y desaparecer.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── 4 ── */}
      <GuiaSeccion
        id="agosto-2023"
        n={4}
        color="cielo"
        rotulo="El episodio que lo cambió todo"
        titulo="Agosto de 2023: los 16 billones de PEPE que salieron del equipo"
        enUnaLinea="El 60 % de la reserva del equipo de Pepe salió hacia los exchanges en una tarde; el código no falló, fallaron las personas."
      >
        <div className="gbc-body">
          <p>
            ¿Recuerdas el 6,9 % que se guardó el equipo? En mayo de 2023 pasó a una{" "}
            <Termino slug="multifirma">cartera multifirma</Termino>, que pide varias firmas para mover el dinero. Esta
            pedía cinco de ocho.
          </p>
          <p>
            El 24 de agosto, a las 22:34 de Madrid, <strong>salieron 16,05 billones de PEPE</strong>, unos 15 millones de
            dólares entonces. En esa hora, el precio cayó cerca de un 10 %. Poco después, la cartera pasó a pedir solo dos
            firmas. Dos días más tarde habló la cuenta oficial:
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/pepe/comunicado-equipo-pepe.webp" estrecha>
          El comunicado. En la carta de la izquierda, el último fundador culpa a tres antiguos compañeros.
        </GuiaCaptura>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Según ese mensaje, tres exmiembros volvieron «a mis espaldas», se llevaron los tokens para venderlos y se
            borraron de la cartera. Es la versión de una de las partes. No hemos encontrado una sentencia ni una respuesta
            de los señalados.
          </p>
          <p>
            Un detalle no cuadra: la carta dice que hacían falta tres firmas de cuatro. <strong>La cadena dice cinco de
            ocho</strong>. Puede que una misma persona tuviera varias, pero no está aclarado.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Qué pasó con la reserva</th><th>PEPE</th></tr></thead>
            <tbody>
              <tr><td><strong>24 de agosto de 2023.</strong> Salen hacia exchanges</td><td>16,05 billones</td></tr>
              <tr><td><strong>26 de agosto.</strong> El resto pasa a una cartera nueva</td><td>10,70 billones</td></tr>
              <tr><td><strong>24 de octubre.</strong> Se destruye una parte, en una <Termino slug="quema-de-tokens">quema</Termino></td><td>6,90 billones</td></tr>
              <tr><td><strong>22 de diciembre.</strong> La mayor parte de lo que queda cambia de cartera</td><td>3,21 billones</td></tr>
              <tr><td><strong>Hoy.</strong> Lo que conserva esa última cartera</td><td>2,12 billones: 7,5 millones de euros</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">Lectura propia de las carteras en Ethereum. Comunicado: cuenta @pepecoineth, 26 de agosto de 2023. Precio: Binance.</p>
      </GuiaSeccion>

      <GuiaAnuncio producto="portfolio" variante="compacto" estado={d.estado} />

      {/* ── 5 ── */}
      <GuiaSeccion
        id="precio"
        n={5}
        color="menta"
        rotulo="Sin noticias también se mueve"
        titulo="Por qué sube y baja Pepe coin, y qué haría falta para 1 céntimo"
        enUnaLinea="El precio de Pepe coin depende de cuánta gente mira y compra; a 1 céntimo valdría más que todas las criptomonedas juntas."
      >
        <PanelDatos color="menta" rotulo="Lo que costaba 1 millón de PEPE" titulo="De 60 centavos a 28 dólares, y de vuelta a menos de 4">
          <Barras filas={PRECIOS} />
        </PanelDatos>
        <p className="gbc-fuente">Binance, PEPE frente al dólar digital USDT, 27 de diciembre de 2026.</p>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Una empresa publica resultados. Pepe coin no tiene nada que publicar: ni ventas, ni producto, ni emisión nueva. Por
            eso el precio puede moverse mucho sin una noticia. Influyen la atención en redes, el humor de todo el mercado
            y unas pocas órdenes grandes.
          </p>
          <p>
            Se nota en los datos. En 1.332 días de mercado en Binance, el precio cambió más de un 10 % en 138: uno de cada
            diez. En 18 pasó del 25 %. Esa <Termino slug="volatilidad">volatilidad</Termino> va en los dos sentidos.
          </p>
          <h3 className="gbc-sub">¿Llegará Pepe a 1 céntimo?</h3>
          <p>
            No hacemos pronósticos, pero la cuenta es sencilla. Hay 420,69 billones de tokens. A 1 céntimo cada uno serían{" "}
            <strong>4,2 billones de euros</strong>. Es 2.825 veces el precio de hoy, 4,5 veces lo que vale Bitcoin y 2,5
            veces lo que valen todas las criptomonedas juntas.
          </p>
          <p>
            Destruir tokens tampoco lo arregla. En toda su historia se ha enviado a la dirección sin salida el 1,6 %. Un
            precio con muchos ceros no es un precio barato: es una tarta cortada en más trozos.
          </p>
        </div>
        <p className="gbc-fuente">Capitalizaciones: CoinGecko, 27 de diciembre de 2026. Bitcoin, 933.914 millones de euros; todo el mercado, 1,68 billones.</p>
      </GuiaSeccion>

      {/* ── 6 ── */}
      <GuiaSeccion
        id="vender"
        n={6}
        color="lila"
        rotulo="Haz tú la prueba"
        titulo="Cuánto cobras de verdad si vendes muchos PEPE"
        enUnaLinea="Pepe vale 1.491 millones de euros en pantalla, pero su mayor fondo de Uniswap solo tiene 11 millones en ETH para pagar a quien vende."
      >
        <div className="gbc-body">
          <p>
            La capitalización multiplica el último precio por todos los tokens. No es dinero guardado en ningún sitio. Para
            vender hace falta alguien que compre, y eso se llama <Termino slug="liquidez">liquidez</Termino>.
          </p>
          <p>
            En <Link href="/guias/uniswap">Uniswap</Link>, quien compra es un{" "}
            <Termino slug="liquidity-pool">fondo de liquidez</Termino>: una hucha con PEPE y ETH. Tú metes PEPE y sacas
            ETH. Cuantos más metes, menos ETH te da por cada uno.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/pepe/fondo-uniswap-pepe.webp">
          El fondo principal: 3,1 billones de PEPE por un lado y 7.400 ETH por el otro. La mitad de esos 23,5 millones de
          dólares son los propios PEPE.
        </GuiaCaptura>
        <Practica titulo="Vende tus PEPE en ese fondo">
          <GuidePepeVenta />
        </Practica>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Vendes de golpe</th><th>En pantalla</th><th>Cobras</th><th>El precio cae</th></tr></thead>
            <tbody>
              <tr><td><strong>100 millones</strong></td><td>356 €</td><td>355 €</td><td>Casi nada</td></tr>
              <tr><td><strong>10.000 millones</strong></td><td>35.580 €</td><td>35.359 €</td><td>0,6 %</td></tr>
              <tr><td><strong>100.000 millones</strong></td><td>355.800 €</td><td>343.657 €</td><td>6,2 %</td></tr>
              <tr><td><strong>16 billones</strong></td><td>57,1 millones €</td><td>9,2 millones €</td><td>97,4 %</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">Cálculo propio con las reservas del fondo en el bloque 26.722.464 y el ETH a 1.493 euros. Incluye la comisión del 0,3 %.</p>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Con 100 euros, este efecto no lo vas a notar. Importa por otra razón: <strong>una{" "}
            <Termino slug="whale">ballena</Termino> con prisa te baja el precio a ti</strong>. Es el{" "}
            <Termino slug="impacto-en-el-precio">impacto en el precio</Termino>.
          </p>
          <p>
            Es un caso extremo, claro. Una venta así se reparte entre plataformas, y entrarían compradores a aprovechar la
            rebaja. Pero en Binance tampoco sobra dinero: esa misma tarde, en su mercado de PEPE con USDT, bastaban unos
            1,8 millones de dólares en ventas para bajar el precio un 10 %.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── 7 ── */}
      <GuiaSeccion
        id="reparto"
        n={7}
        color="amarillo"
        rotulo="Ganadores y perdedores"
        titulo="Quién tiene los PEPE y quién compró caro"
        enUnaLinea="Las 25 mayores carteras de Pepe suman el 54 %, y el 92 % de lo negociado en Binance se pagó más caro que hoy."
      >
        <PanelDatos color="amarillo" rotulo="Reparto de los 420,69 billones" titulo="Casi un tercio está en grandes exchanges">
          <Barras filas={REPARTO} />
        </PanelDatos>
        <p className="gbc-fuente">Etherscan, 27 de diciembre de 2026, según sus etiquetas. Suma 99,9 % por el redondeo.</p>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Que Binance tenga el 18,7 % no la convierte en dueña: ahí están los PEPE de sus clientes. Lo que pide más
            cuidado son las carteras sin nombre. La mayor guarda el 6,5 % ella sola, unos 96 millones de euros, y no se
            sabe de quién es.
          </p>
          <p>
            Por abajo, la mayoría tiene muy poco. De 583.000 carteras, <strong>seis de cada diez guardan menos de 10
            dólares</strong>. Solo un 4 % pasa de 1.000.
          </p>
          <h3 className="gbc-sub">La otra cara de los que se hicieron ricos</h3>
        </div>
        <PanelDatos color="amarillo" rotulo="Tres historias de Pepe" titulo="La que se cuenta y las que no">
          <ul className="pepe-fichas pepe-fichas--tres gbc-pasteles">
            <li>
              <h3>La famosa</h3>
              <strong>2.184 $</strong>
              <p>Es lo que gastó al principio una cartera que ganó 10 millones, según la firma Lookonchain. Llegó a tener 43 y no vendió en lo alto.</p>
            </li>
            <li>
              <h3>La bloqueada</h3>
              <strong>27 $</strong>
              <p>El primer comprador del público. Hoy tendría 8,9 millones de euros, si pudiera venderlos.</p>
            </li>
            <li>
              <h3>La corriente</h3>
              <strong>100 €</strong>
              <p>Puestos en el récord de diciembre de 2024, hoy son 13. Nadie hace un titular con eso.</p>
            </li>
          </ul>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            ¿Cuántos compraron caro? La cadena no lo dice de cada persona, y las estimaciones que circulan se contradicen.
            Sí se puede medir otra cosa. De los 229.000 millones de dólares negociados en Binance desde mayo de 2023,{" "}
            <strong>el 92 % se cruzó en días con un precio medio más alto que el de hoy</strong>. Y el 73 %, a más del
            doble.
          </p>
          <p>
            Eso no significa que el 92 % pierda: muchos vendieron a tiempo. Significa que casi todo el dinero entró cuando
            Pepe ya era famoso, no en su primera noche.
          </p>
        </div>
        <p className="gbc-fuente">Volumen: cálculo propio con las 1.332 sesiones de PEPE/USDT en Binance. Lookonchain: publicado en marzo de 2025.</p>
      </GuiaSeccion>

      {/* ── 8 ── */}
      <GuiaSeccion
        id="espana"
        n={8}
        color="menta"
        rotulo="Si vives en España"
        titulo="Pepe coin desde España: comprar, comisiones y Hacienda"
        enUnaLinea="Pepe se compra con euros en Kraken, Bitvavo y Bit2Me; si lo guardas en tu cartera, necesitas ETH para poder moverlo."
      >
        <div className="gbc-body">
          <p>
            <strong>Comprar.</strong> El 27 de diciembre de 2026 tenían PEPE con euros Kraken, Bitvavo y Bit2Me, tres{" "}
            <Termino slug="exchange">exchanges</Termino> autorizados bajo <Termino slug="mica">MiCA</Termino>, la ley
            europea. Esa licencia controla a la plataforma. No dice que la moneda sea buena.
          </p>
          <p>
            <strong>Retirar.</strong> Bitvavo cobra 270.000 PEPE, menos de 1 euro, y solo por la red Ethereum. Es una
            cantidad fija: si retiras 10 euros, se va casi un 10 %.
          </p>
          <p>
            <strong>Mover.</strong> En tu propia <Termino slug="wallet">cartera</Termino>, cada operación se paga en ETH,
            no en PEPE. Sin ETH, tus PEPE no se mueven. Esa comisión se llama <Termino slug="gas">gas</Termino> y no
            depende de cuánto envíes:
          </p>
        </div>
        <PanelDatos color="menta" rotulo="Cambiar PEPE por ETH en Uniswap" titulo="El mismo cambio, de 1 céntimo a 22 euros">
          <ul className="pepe-fichas gbc-pasteles">
            <li>
              <h3>Un día tranquilo</h3>
              <strong>1 céntimo</strong>
              <p>El 27 de diciembre de 2026, con la red casi vacía.</p>
            </li>
            <li>
              <h3>Un día de fiebre</h3>
              <strong>22 euros</strong>
              <p>Con el gas que pagó el equipo de Pepe el 4 de mayo de 2023, en plena subida. Si tenías 50 euros, casi la mitad.</p>
            </li>
          </ul>
        </PanelDatos>
        <p className="gbc-fuente">Cálculo propio: 140.000 unidades de gas, a 0,05 y a 104 gwei, con el ETH a 1.493 euros. Aparte va el 0,3 % del fondo.</p>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p><strong>Hacienda.</strong> Tener PEPE no tributa. Lo que cuenta es lo que haces con ellos:</p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Lo que haces</th><th>Lo que ve Hacienda</th></tr></thead>
            <tbody>
              <tr><td><strong>Vendes PEPE por euros</strong></td><td><Termino slug="ganancia-patrimonial">Ganancia o pérdida</Termino>. Salen primero los más antiguos, el método <Termino slug="fifo">FIFO</Termino></td></tr>
              <tr><td><strong>Cambias PEPE por ETH u otra moneda</strong></td><td>Una <Termino slug="permuta">permuta</Termino>: tributa como una venta, aunque no toques un euro</td></tr>
              <tr><td><strong>Los pasas a tu cartera</strong></td><td>Nada: siguen siendo tuyos. Guarda el registro</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Ejemplo: pusiste 500 euros en el récord y vendes hoy por 67. Declaras una pérdida de 433 euros, que se resta de
            lo que ganaras con otras ventas. Si no vendes, no hay pérdida que declarar.
          </p>
        </div>
        <p className="gbc-fuente">
          Mercados y retirada: API de Kraken y Bitvavo y web de Bit2Me, 27 de diciembre de 2026. El método completo, en la guía de{" "}
          <Link href="/guias/fiscalidad-cripto-espana">fiscalidad de las criptomonedas en España</Link>.
        </p>
      </GuiaSeccion>

      {/* ── 9 ── */}
      <GuiaSeccion
        id="riesgos"
        n={9}
        color="coral"
        rotulo="Lo que puede salir mal"
        titulo="Los riesgos de Pepe coin"
        enUnaLinea="Pepe coin no tiene nada que sostenga su precio, está en pocas manos y hasta su web oficial fue una trampa en 2025."
      >
        <div className="gbc-body">
          <ul>
            <li><strong>Puede ir a casi cero.</strong> No hay ingresos, producto ni activos detrás. Si la atención se va, no queda nada que valorar.</li>
            <li><strong>Las caídas son enormes.</strong> Del récord a julio de 2026 perdió un 92 % en dólares.</li>
            <li><strong>Pocas manos.</strong> Las diez mayores direcciones suman el 38 %, contando exchanges y los tokens destruidos.</li>
            <li><strong>El reparto inicial, en duda.</strong> En diciembre de 2025, la firma de análisis Bubblemaps dijo que cerca del 30 % de los tokens quedó al nacer en carteras conectadas entre sí. Es su análisis, y no lo hemos podido comprobar.</li>
            <li><strong>Nadie responde.</strong> No hay empresa, equipo con nombre ni atención al cliente.</li>
            <li><strong>Los derechos de la rana.</strong> El personaje es de Matt Furie. Si algún día reclamara, podría afectar a la marca y a quien la usa. Hoy no consta que lo haya hecho.</li>
          </ul>
          <h3 className="gbc-sub">El ataque a la web oficial</h3>
          <p>
            El 4 de diciembre de 2025, la empresa de seguridad Blockaid avisó de que la web de Pepe contenía{" "}
            <Termino slug="malware">código malicioso</Termino>. Llevaba a una página falsa que pedía conectar la cartera
            para vaciarla. El contrato y los tokens no se vieron afectados. No hemos encontrado un comunicado del equipo.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/pepe/blockaid-web-pepe.webp" estrecha>
          El aviso de Blockaid. «Inferno Drainer» es un programa hecho para vaciar carteras.
        </GuiaCaptura>
        <GuiaNota color="coral">
          <div className="gbc-nota-titulo">Ni la web oficial necesita tu cartera</div>
          <div className="gbc-nota-cuerpo">
            <p>
              Pepe no reparte premios ni pide «validar» nada. Si una página te lo pide, ciérrala: una sola{" "}
              <Termino slug="aprobacion-de-token">aprobación</Termino> mal dada basta para perder los tokens. Y tu{" "}
              <Termino slug="seed-phrase">frase de recuperación</Termino> no se escribe en ninguna web.
            </p>
          </div>
        </GuiaNota>
        <p className="gbc-fuente">Precio: Binance. Reparto: Etherscan. Ataque: Blockaid y prensa, 4 de diciembre de 2025. Bubblemaps: 10 de diciembre de 2025.</p>
        <DisclaimerRiesgo variante="general" />
      </GuiaSeccion>

      {/* ── 10 ── */}
      <GuiaSeccion
        id="preguntas"
        n={10}
        color="cielo"
        rotulo="Dudas sueltas"
        titulo="Preguntas frecuentes sobre Pepe coin"
      >
        <div className="gbc-body pepe-preguntas">
          <h3>¿Pepe coin tiene algún impuesto por comprar o vender?</h3>
          <p>No. Su contrato no se queda ninguna parte y ya no se puede cambiar. Pagas la comisión del exchange, o el gas y el 0,3 % del fondo si usas Uniswap.</p>
          <h3>¿Reparte un 1 % entre quienes la guardan, o quema tokens sola?</h3>
          <p>No, aunque lo leerás en varias webs. En su código no hay reparto ni quema automática. La gran quema, de 6,9 billones, la hizo el equipo a mano en octubre de 2023.</p>
          <h3>¿Hay un ETF de Pepe coin?</h3>
          <p>En Estados Unidos, no. La gestora Canary lo solicitó en abril de 2026 y corrigió la solicitud en octubre; seguía sin aprobar el 27 de diciembre. En Suecia cotiza desde 2025 un <Termino slug="etp">ETP</Termino> de Valour, con un 1,9 % de comisión anual y unos 673.000 dólares dentro.</p>
          <h3>¿Se puede minar Pepe coin?</h3>
          <p>No. Todos los tokens se crearon el primer día. La que se mina es Pepecoin (PEP), que es otra moneda.</p>
          <h3>¿Se puede hacer staking con Pepe?</h3>
          <p>Su contrato no paga nada por guardar. Si una web te ofrece un interés, lo paga ella con sus reglas, y tus PEPE quedan en sus manos.</p>
          <h3>¿En qué se diferencia Pepe de Dogecoin y Shiba Inu?</h3>
          <p>Dogecoin tiene red propia y crea monedas cada día. Shiba Inu es un token de Ethereum, como Pepe, pero con proyectos propios alrededor. Pepe es la más simple: un token fijo y nada más.</p>
          <h3>¿Pepe coin es una estafa?</h3>
          <p>Hoy no hay trampa en su código: se puede comprar y vender, y su web avisa de que no vale para nada. Eso no la hace segura. La mayor parte de la reserva del equipo ya salió una vez hacia los exchanges, y tú puedes perder casi todo.</p>
        </div>
      </GuiaSeccion>

      {/* ── Anuncio final ── */}
      <GuiaAnuncio producto="cursos" estado={d.estado} />

      {/* ── QUIZ ── */}
      <section id="quiz" className="gbc-section">
        <div className="gbc-gc">
          <h2 className="sr-only">Comprueba lo que sabes de Pepe coin</h2>
          {d.isRegistered ? <GuidePepeQuiz /> : <GuideQuizCuenta slug={SLUG} />}
        </div>
      </section>

      <GuiaFinal slug={SLUG}>
        <GuideInteractions {...d.interacciones} />
      </GuiaFinal>

      <Footer />
    </div>
  );
}
