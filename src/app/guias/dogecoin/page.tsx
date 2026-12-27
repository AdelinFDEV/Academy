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
import PanelDatos from "@/components/guias/PanelDatos";
import GuiaSeccion from "@/components/guias/GuiaSeccion";
import GuiaCaptura from "@/components/guias/GuiaCaptura";
import Practica from "@/components/guias/Practica";
import GuiaNota from "@/components/guias/GuiaNota";
import { datosDeGuia } from "@/lib/guiaDatos";
import GuideDogecoinCuenta from "./GuideDogecoinCuenta";
import GuideDogecoinQuiz from "./GuideDogecoinQuiz";
import "./dogecoin.css";

/**
 * Guía «Qué es Dogecoin» (27-12-2026). Consulta objetivo: «qué es dogecoin».
 *
 * Lo que tiene y las demás no: la inflación con el ritmo real de los bloques
 * (no con el teórico de uno por minuto), una lectura propia de 2.017 bloques
 * para saber con quién se mina, quién paga a esos mineros, el estado de House
 * of Doge según sus documentos ante la SEC, y la cuenta de «¿llegará a 1 euro?»
 * sin pronóstico.
 *
 * LO QUE CADUCA, y de dónde sale cada cifra (todo leído el 27-12-2026; el
 * detalle, en informes/guia-dogecoin-hoja-de-datos.md):
 *  · Precio, puesto, capitalización y máximo: CoinGecko, en euros.
 *  · Oferta, inflación, comisiones, reparto, cooperativas y operaciones:
 *    dogechain.com.
 *  · Bloques minados con Litecoin: lectura propia de la red, bloques 6.514.001
 *    a 6.516.017.
 *  · Precios de los episodios de Musk: Binance, DOGE/USDT, en dólares.
 *  · House of Doge, CleanCore y Grayscale: documentos ante la SEC. 21Shares: su
 *    página del fondo.
 *  · Retirada en Bitvavo y mercados en euros: API de cada plataforma.
 * Al revisarla se cambian también las constantes de GuideDogecoinCuenta y el
 * quiz.
 */
export const metadata: Metadata = {
  alternates: { canonical: "/guias/dogecoin" },
  title: "Qué es Dogecoin (DOGE) y cuánto se crea al año",
  description:
    "Qué es Dogecoin (DOGE), quién lo creó y cómo funciona: cuántas monedas nuevas salen cada año, quién lo mina, qué haría falta para 1 euro y qué pide Hacienda.",
  openGraph: {
    title: "Qué es Dogecoin (DOGE): la broma de 2013, medida por dentro",
    description:
      "Su inflación real, por qué se mina junto a Litecoin, quién guarda los DOGE, qué hizo Elon Musk con el precio y la cuenta del euro. Con quiz.",
    type: "article",
    images: [{ url: "/guias/dogecoin-cuaderno.webp", width: 1600, height: 845, alt: "Portada de la guía: ¿Qué es Dogecoin?" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Qué es Dogecoin (DOGE): la broma de 2013, medida por dentro",
    description:
      "Su inflación real, por qué se mina junto a Litecoin, quién guarda los DOGE, qué hizo Elon Musk con el precio y la cuenta del euro. Con quiz.",
    images: ["/guias/dogecoin-cuaderno.webp"],
  },
};

const SLUG = "dogecoin";

const SECCIONES = [
  { id: "que-es", label: "Qué es" },
  { id: "red", label: "Cómo funciona" },
  { id: "usos", label: "Para qué se usa" },
  { id: "emision", label: "Cuántos hay" },
  { id: "un-euro", label: "¿Llegará a 1 euro?" },
  { id: "reparto", label: "Quién los tiene" },
  { id: "musk", label: "Elon Musk" },
  { id: "espana", label: "Desde España" },
  { id: "riesgos", label: "Riesgos" },
  { id: "preguntas", label: "Preguntas" },
  { id: "quiz", label: "Quiz" },
];

/** Lo que cobran al día los mineros de Scrypt. Cálculo propio: 1.363 bloques × 10.000 DOGE y 576 bloques × 6,25 LTC, a precios del 27-12-2026. */
const PAGA = [
  { nombre: "Dogecoin", nota: "13,6 millones de DOGE", cifra: "616.000 €", ancho: 100 },
  { nombre: "Litecoin", nota: "3.600 LTC", cifra: "144.000 €", ancho: 23.4 },
];

/** Inflación de los doce meses siguientes, a 4.980 M de DOGE al año. dogechain.com/supply. `ancho`: cifra / 3,16 × 100. */
const INFLACION = [
  { nombre: "Hoy", cifra: "3,16 %", ancho: 100 },
  { nombre: "Dentro de 5 años", cifra: "2,73 %", ancho: 86.4 },
  { nombre: "Dentro de 10 años", cifra: "2,40 %", ancho: 75.9 },
  { nombre: "Dentro de 20 años", cifra: "1,94 %", ancho: 61.4 },
];

/** Reparto por direcciones. dogechain.com/top. */
const REPARTO = [
  { nombre: "Las 10 mayores", cifra: "44,31 %", ancho: 44.31 },
  { nombre: "De la 11 a la 100", cifra: "21,70 %", ancho: 21.7 },
  { nombre: "De la 101 a la 1.000", cifra: "16,99 %", ancho: 16.99 },
  { nombre: "Todas las demás", cifra: "17,00 %", ancho: 17 },
];

function Barras({ filas }: { filas: { nombre: string; nota?: string; cifra: string; ancho: number }[] }) {
  return (
    <ul className="doge-barras gbc-pasteles">
      {filas.map((f) => (
        <li key={f.nombre}>
          <span className="doge-barra-nombre">{f.nombre}{f.nota && <small>{f.nota}</small>}</span>
          <span className="doge-barra" aria-hidden="true"><i style={{ width: `${f.ancho}%` }} /></span>
          <strong>{f.cifra}</strong>
        </li>
      ))}
    </ul>
  );
}

export default async function DogecoinPage() {
  const d = await datosDeGuia(SLUG);

  return (
    <div className="gbc-wrap">
      <GuideBreadcrumbJsonLd slug={SLUG} />
      <SiteNav {...d.nav} />

      <header className="gbc-hero">
        <h1 className="gbc-hero-title">
          Qué es Dogecoin (DOGE)<br />
          <span className="gbc-hero-gold">y qué queda detrás de la broma</span>
        </h1>
        <p className="gbc-respuesta">
          <strong>Dogecoin es una criptomoneda con red propia que nació en 2013 como una broma sobre un perro.</strong>{" "}
          Sirve para enviar dinero por menos de un céntimo y se mina junto a Litecoin. No tiene un máximo de monedas:
          cada año se crean unos 4.980 millones más. Ninguna empresa está detrás, y su precio depende sobre todo de la
          atención que recibe.
        </p>
        <p className="gbc-revisado">Revisada el <strong>27 de diciembre de 2026</strong> · Datos leídos en la propia red y en su explorador ese día</p>
      </header>

      <GuiaIndice slug={SLUG} secciones={SECCIONES} />

      {/* ── 1 ── */}
      <GuiaSeccion
        id="que-es"
        n={1}
        color="cielo"
        rotulo="Lo básico"
        titulo="Qué es Dogecoin y quién lo creó"
        enUnaLinea="Dogecoin lo crearon dos informáticos en 2013 para reírse de las criptomonedas; los dos lo dejaron pronto y hoy lo mantienen voluntarios."
      >
        <div className="gbc-body">
          <p>
            A Dogecoin se la considera la primera <Termino slug="memecoin">memecoin</Termino>. Su imagen es Kabosu, la perra
            japonesa del meme «doge». Pero no es solo un dibujo: tiene su propia{" "}
            <Termino slug="blockchain">blockchain</Termino>, en marcha desde diciembre de 2013.
          </p>
          <p>
            La idea fue de Jackson Palmer, que compró el dominio. El programa lo escribió Billy Markus, a partir del de
            otras monedas. En 2014 los dos dejaron el desarrollo.
          </p>
          <ul>
            <li><strong>Billy Markus</strong> contó en 2021 que vendió todos sus DOGE en 2015, tras quedarse sin trabajo. Le dio para un coche usado. Sigue hablando de Dogecoin en X.</li>
            <li><strong>Jackson Palmer</strong> no quiere saber nada. En julio de 2021 dijo que no volvería y que el sector sirve para enriquecer a unos pocos. No hemos encontrado que haya cambiado de idea.</li>
          </ul>
          <p>
            Desde entonces, el <Termino slug="codigo-abierto">código, que es abierto</Termino>, lo cuida un grupo pequeño
            de voluntarios. La Fundación Dogecoin apoya el proyecto, pero no puede cambiar las reglas por su cuenta.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Dogecoin en cifras</th><th>27 de diciembre de 2026</th></tr></thead>
            <tbody>
              <tr><td><strong>Precio de 1 DOGE</strong></td><td>0,045 euros: con 1 euro compras unos 22</td></tr>
              <tr><td><strong><Termino slug="market-cap">Capitalización</Termino></strong></td><td>7.103 millones de euros, puesto 14</td></tr>
              <tr><td><strong><Termino slug="ath">Máximo histórico</Termino></strong></td><td>0,60 euros, el 7 de mayo de 2021: hoy está <strong>un 92,5 %</strong> por debajo</td></tr>
              <tr><td><strong>En el último año</strong></td><td>Ha perdido un 57,2 %</td></tr>
              <tr><td><strong>Monedas que existen</strong></td><td>157.333 millones, sin máximo</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">Precio, capitalización y máximo: CoinGecko. Monedas: explorador Dogechain. Historia: la enciclopedia de dogecoin.com y lo dicho por sus creadores.</p>
      </GuiaSeccion>

      {/* ── 2 ── */}
      <GuiaSeccion
        id="red"
        n={2}
        color="lila"
        rotulo="Por dentro"
        titulo="Cómo funciona Dogecoin y por qué se mina con Litecoin"
        enUnaLinea="Dogecoin tiene bloques propios, uno por minuto, pero la potencia que los protege viene casi toda de los mineros de Litecoin."
      >
        <div className="gbc-body">
          <p>
            Dogecoin funciona como <Link href="/guias/bitcoin">Bitcoin</Link>: hay <Termino slug="minero">mineros</Termino> que compiten por escribir cada
            bloque, un sistema llamado <Termino slug="prueba-de-trabajo">prueba de trabajo</Termino>. Cambian tres
            cosas: el ritmo, la recompensa y el <Termino slug="algoritmo-de-minado">algoritmo</Termino>, que es Scrypt,
            el mismo de <Link href="/guias/litecoin">Litecoin</Link>.
          </p>
          <p>
            Ese parecido la salvó. En 2014 perdía mineros y era cada vez más fácil de atacar. Desde septiembre de ese
            año acepta la <Termino slug="mineria-fusionada">minería fusionada</Termino>: la misma máquina, con la misma
            luz, trabaja a la vez para las dos redes.
          </p>
          <p>
            Lo comprobamos leyendo 2.017 bloques seguidos, de los días 26 y 27 de diciembre de 2026.{" "}
            <strong>En 2.009, el 99,6 %, el trabajo venía de un bloque de Litecoin.</strong> Y quien paga la fiesta es
            Dogecoin:
          </p>
        </div>
        <PanelDatos color="lila" rotulo="Lo que cobran al día esos mineros" titulo="De cada 100 euros, 81 llegan en DOGE">
          <Barras filas={PAGA} />
        </PanelDatos>
        <p className="gbc-fuente">Cálculo propio, sin comisiones: los bloques de un día de cada red por su recompensa, a precios de CoinGecko del 27 de diciembre de 2026.</p>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Es una dependencia mutua. Dogecoin usa máquinas que por sí sola no tendría aseguradas, y Litecoin conserva
            mineros gracias a los DOGE. El punto débil es otro: tres <Termino slug="pool-de-mineria">cooperativas</Termino>, F2Pool, AntPool y ViaBTC, firmaron el
            76,3 % de los bloques de la última semana.
          </p>
          <h3 className="gbc-sub">En qué se parece a Bitcoin y a Shiba Inu</h3>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th></th><th>Dogecoin</th><th>Bitcoin</th><th>Shiba Inu</th></tr></thead>
            <tbody>
              <tr><td><strong>Red</strong></td><td>Propia</td><td>Propia</td><td>Ninguna: es un <Termino slug="erc-20">token de Ethereum</Termino></td></tr>
              <tr><td><strong>Quién la protege</strong></td><td>Mineros, junto a Litecoin</td><td>Mineros propios</td><td>Los <Termino slug="validador">validadores</Termino> de Ethereum</td></tr>
              <tr><td><strong>Un bloque</strong></td><td>Cada minuto</td><td>Cada 10 minutos</td><td>El de Ethereum</td></tr>
              <tr><td><strong>Máximo de monedas</strong></td><td>No tiene</td><td>21 millones</td><td>No crea nuevas</td></tr>
              <tr><td><strong>Monedas nuevas al año</strong></td><td>Un 3,16 %</td><td>Un 0,8 %, y baja a la mitad cada cuatro años</td><td>0 %</td></tr>
              <tr><td><strong>Vale en total</strong></td><td>7.103 M€</td><td>933.914 M€</td><td>1.751 M€</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">M€: millones de euros. Capitalización: CoinGecko, 27 de diciembre de 2026. Reglas de Dogecoin: su código público. Emisión de Bitcoin: cálculo propio con 450 monedas nuevas al día.</p>
      </GuiaSeccion>

      {/* ── 3 ── */}
      <GuiaSeccion
        id="usos"
        n={3}
        color="menta"
        rotulo="Uso real"
        titulo="Para qué sirve Dogecoin hoy"
        enUnaLinea="Dogecoin sirve para mandar cantidades pequeñas por menos de un céntimo; casi nada más se hace todavía en su red."
      >
        <div className="gbc-body">
          <p>
            Su uso real es enviar DOGE de una <Termino slug="wallet">cartera</Termino> a otra. Aquí cumple: es barato y
            bastante rápido. Esto es lo que se pagaba y se esperaba el 27 de diciembre de 2026.
          </p>
        </div>
        <PanelDatos color="menta" rotulo="Un envío de Dogecoin, medido" titulo="Unos 0,6 céntimos, y un minuto para el primer bloque">
          <ul className="doge-fichas gbc-pasteles">
            <li>
              <h3>Lo que cuesta</h3>
              <strong>0,14 DOGE</strong>
              <p>La mitad de los envíos pagó eso o menos en los últimos 1.000 bloques. Son unos 0,6 céntimos de euro, envíes 5 euros o 5.000.</p>
            </li>
            <li>
              <h3>Lo que tarda</h3>
              <strong>63 segundos</strong>
              <p>Es la media real entre dos bloques en el último año. El objetivo es un minuto justo.</p>
            </li>
            <li>
              <h3>Lo que esperas</h3>
              <strong>40 bloques</strong>
              <p>Los que piden Kraken y Bitvavo antes de darte el dinero por bueno: unos 42 minutos.</p>
            </li>
          </ul>
        </PanelDatos>
        <p className="gbc-fuente">Comisión y ritmo: explorador Dogechain, 27 de diciembre de 2026. <Termino slug="confirmacion">Confirmaciones</Termino>: Kraken y Bitvavo.</p>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Se usa, pero este año no crecía. En noviembre de 2026 hubo 957.959 operaciones, unas 32.000 al día. Fueron un 8 %
            menos que un año antes. Y las direcciones activas cada día bajaron de 52.812 a 39.903. La
            semana de Navidad rompió la tendencia, con 623.092 operaciones; no hemos encontrado la causa.
          </p>
          <p>
            Fuera de los envíos hay poco. Dogecoin no ejecuta{" "}
            <Termino slug="smart-contract">contratos inteligentes</Termino>, así que no tiene préstamos ni aplicaciones
            propias como Ethereum. Tampoco tiene <Termino slug="staking">staking</Termino>: si te ofrecen un interés por tus DOGE, lo paga una empresa,
            no la red.
          </p>
          <h3 className="gbc-sub">Lo que se está construyendo en 2026</h3>
          <ul>
            <li><strong>DogeOS</strong>, una <Termino slug="capa-2">segunda capa</Termino> con aplicaciones al estilo de Ethereum. Está en pruebas desde el 30 de septiembre de 2026, sin fecha para la red definitiva.</li>
            <li><strong><Termino slug="criptografia-poscuantica">Firmas a prueba de ordenadores cuánticos</Termino>.</strong> Hay ensayos en la red desde abril de 2026 y una propuesta en debate. Aún no protegen tus monedas.</li>
          </ul>
        </div>
      </GuiaSeccion>

      {/* ── 4 ── */}
      <GuiaSeccion
        id="emision"
        n={4}
        color="amarillo"
        rotulo="La moneda"
        titulo="Cuántos Dogecoin hay y cuántos se crean cada año"
        enUnaLinea="Hay 157.333 millones de DOGE y cada año nacen unos 4.980 millones más, para siempre: un 3,16 % ahora, y un porcentaje menor cada año."
      >
        <div className="gbc-body">
          <p>
            Cada bloque crea 10.000 DOGE para el minero que lo escribe. Es así desde febrero de 2015 y no hay{" "}
            <Termino slug="halving">halving</Termino>: la cantidad no baja nunca.
          </p>
          <p>
            Verás a menudo que salen 5.256 millones al año. Es la cuenta con un bloque por minuto exacto. En la
            práctica tardan 63,4 segundos, y salen unos <strong>4.980 millones: 13,6 millones al día</strong>. A
            precio de hoy son unos 616.000 euros diarios. Si los mineros los vendieran todos, alguien tendría que
            comprarlos para que el precio no bajara.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/dogecoin/emision-dogecoin-dogechain.webp">
          El contador del explorador: las monedas que existen, las que nacen al día y la inflación de los próximos doce
          meses. En inglés, «billion» son mil millones.
        </GuiaCaptura>
        <PanelDatos color="amarillo" rotulo="Monedas nuevas de cada año, en porcentaje" titulo="Nacen las mismas, pero pesan cada vez menos">
          <Barras filas={INFLACION} />
        </PanelDatos>
        <p className="gbc-fuente">Explorador Dogechain, 27 de diciembre de 2026, al ritmo de bloques del último año.</p>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Esa <Termino slug="inflacion">inflación</Termino> tiene una razón de ser: paga a los mineros. Bitcoin
            confía en que algún día basten las comisiones; Dogecoin prefiere pagar siempre. A cambio, quien guarda DOGE
            ve cómo su parte se encoge un poco cada año.
          </p>
          <p>
            ¿Se puede cambiar? Sí, con el acuerdo de quienes usan el programa. Pero cuidado con los titulares sobre un
            recorte a 1.000 DOGE por bloque. La propuesta la abrió un usuario en enero de 2025. Al día siguiente se
            pasó a la zona de debate, y no se ha aprobado.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/dogecoin/propuesta-recorte-github.webp">
          La propuesta del recorte, en el GitHub de Dogecoin: cerrada como tarea y movida a debate.
        </GuiaCaptura>
      </GuiaSeccion>

      <GuiaAnuncio producto="portfolio" variante="compacto" estado={d.estado} />

      {/* ── 5 ── */}
      <GuiaSeccion
        id="un-euro"
        n={5}
        color="cielo"
        rotulo="Haz tú la cuenta"
        titulo="¿Puede llegar Dogecoin a 1 euro?"
        enUnaLinea="A 1 euro, todo Dogecoin valdría hoy unos 157.000 millones de euros: 22 veces más que ahora y un 17 % de lo que vale Bitcoin."
      >
        <div className="gbc-body">
          <p>
            Nadie sabe si llegará. Lo que sí se puede saber es <strong>qué tendría que pasar</strong>. El precio de una
            moneda engaña: 0,045 euros parece barato, pero hay 157.333 millones. Lo que cuenta es el total.
          </p>
          <p>
            Su récord fue de 0,60 euros, así que nunca ha valido 1 euro. Y cada año hace falta más dinero para el mismo
            precio, porque hay más monedas que comprar.
          </p>
        </div>
        <Practica titulo="La cuenta del precio y de tu parte">
          <GuideDogecoinCuenta />
        </Practica>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Un ejemplo. Con 10.000 DOGE y diez años por delante, habría 207.133 millones de monedas. Para valer 1 euro,
            Dogecoin tendría que valer 207.133 millones en total: 29 veces lo de hoy. Y tu parte del conjunto sería un
            76 % de la actual. Esa pérdida de peso se llama <Termino slug="dilucion">dilución</Termino>.
          </p>
          <p>
            Prueba ahora con 0,60 euros y «Hoy»: sale el dinero que haría falta para volver al récord, unas 13 veces lo
            que vale Dogecoin.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── 6 ── */}
      <GuiaSeccion
        id="reparto"
        n={6}
        color="lila"
        rotulo="Quién los tiene"
        titulo="Quién guarda los DOGE: direcciones, fondos y empresas"
        enUnaLinea="Diez direcciones guardan el 44 % de los DOGE, aunque varias serían de plataformas con clientes; los fondos y las empresas cuentan muy poco."
      >
        <PanelDatos color="lila" rotulo="Reparto por direcciones" titulo="Mil direcciones guardan el 83 % de los DOGE">
          <Barras filas={REPARTO} />
        </PanelDatos>
        <p className="gbc-fuente">Explorador Dogechain, 27 de diciembre de 2026, bloque 6.516.019.</p>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            <strong>Una dirección no es una persona.</strong> La primera tiene el 17,27 % y los analistas se la atribuyen
            a la plataforma Robinhood, que guardaría ahí monedas de sus clientes. No está confirmado. La octava es un
            pozo sin salida: 1.855 millones de DOGE <Termino slug="quema-de-tokens">destruidos</Termino> en 2014 para crear otra moneda.
          </p>
          <p>
            Así que el dato no prueba que diez <Termino slug="whale">ballenas</Termino> manden en el precio. Lo que sí
            enseña es que muchísimos DOGE dependen de unas pocas empresas.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/dogecoin/reparto-dogecoin-dogechain.webp">
          El reparto en el explorador, que avisa: un exchange puede guardar dinero de clientes en varias direcciones.
        </GuiaCaptura>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <h3 className="gbc-sub">Los ETF de Dogecoin: casi vacíos</h3>
          <p>
            Estados Unidos tiene <Termino slug="etp">fondos cotizados</Termino> en bolsa que guardan DOGE, y han atraído muy poco dinero. El de
            Grayscale, lanzado en noviembre de 2025, tenía 144,9 millones de DOGE el 30 de septiembre de 2026, el 0,09 % de los que existen. El
            de 21Shares tenía 1,2 millones de dólares en Nochebuena. Bitwise anunció en septiembre el cierre del suyo.
          </p>
          <h3 className="gbc-sub">House of Doge: la empresa «oficial» que ya no lo es</h3>
          <p>
            Era el brazo comercial de la Fundación y llegó a cotizar en el Nasdaq. En octubre de 2026 perdió la licencia
            para usar la marca, y tenía hasta el 31 de diciembre para dejar el nombre. Dejó de cotizar en noviembre, y en
            diciembre un acreedor le reclamó 5,8 millones de dólares por impago.
          </p>
          <p>
            Otra empresa, CleanCore, se presentaba como la <Termino slug="tesoreria">tesorería</Termino> oficial de Dogecoin. En julio de 2026 vendió casi
            todos sus DOGE. <strong>A la red no le pasó nada:</strong> siguió sacando un bloque por minuto. Dogecoin
            no pertenece a ninguna de ellas, y por eso la palabra «oficial» no garantiza nada.
          </p>
        </div>
        <p className="gbc-fuente">Documentos de House of Doge, CleanCore, Grayscale y Bitwise ante la SEC, el supervisor de la bolsa de Estados Unidos, de septiembre a diciembre de 2026. Página del fondo de 21Shares, dato del 24 de diciembre.</p>
      </GuiaSeccion>

      {/* ── 7 ── */}
      <GuiaSeccion
        id="musk"
        n={7}
        color="amarillo"
        rotulo="El factor Musk"
        titulo="Qué tiene que ver Elon Musk con Dogecoin"
        enUnaLinea="Elon Musk no creó Dogecoin ni lo dirige, pero el precio saltó varias veces con sus mensajes, y algunas de esas subidas duraron días."
      >
        <GuiaCaptura archivo="/capturas/dogecoin/tuit-elon-musk-dogecoin.webp" estrecha>
          El mensaje del 4 de febrero de 2021. Ese día, Dogecoin subió un 42 %.
        </GuiaCaptura>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Qué pasó</th><th>Ese día, en dólares</th><th>Y después</th></tr></thead>
            <tbody>
              <tr><td><strong>4-2-2021.</strong> Lo llama la moneda del pueblo</td><td>De 0,037 a 0,053</td><td>Tres meses después, el récord: 0,73</td></tr>
              <tr><td><strong>8-5-2021.</strong> Presenta un programa de humor y bromea con Dogecoin</td><td>Llega a 0,74 y cierra a 0,64</td><td>Cuatro días después, 0,39</td></tr>
              <tr><td><strong>14-12-2021.</strong> Tesla lo aceptará para su tienda de regalos</td><td>De 0,157 a 0,191</td><td>Un año después valía menos de la mitad</td></tr>
              <tr><td><strong>3-4-2023.</strong> El perro sustituye al logo de Twitter</td><td>De 0,079 a 0,096</td><td>Cuatro días después, 0,082</td></tr>
              <tr><td><strong>12-11-2024.</strong> Trump anuncia el departamento DOGE</td><td>De 0,351 a 0,380</td><td>Toca 0,48 en diciembre; hoy, 0,048</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">Precios de apertura y cierre de DOGE en Binance, en dólares y con el día en hora universal. Que coincidan en el tiempo no prueba que todo el movimiento sea por Musk.</p>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Unos inversores le pidieron 258.000 millones de dólares por manipular el precio. Un juez de Nueva York
            rechazó la demanda en agosto de 2024: entendió que sus mensajes eran exageraciones que un inversor razonable no
            tomaría por hechos. Los demandantes retiraron el recurso ese noviembre.
          </p>
        </div>
        <GuiaNota color="amarillo">
          <div className="gbc-nota-titulo">El DOGE del Gobierno no es esta moneda</div>
          <div className="gbc-nota-cuerpo">
            <p>
              El Departamento de Eficiencia Gubernamental de Estados Unidos usó las mismas siglas, como un guiño. Nunca
              emitió DOGE ni los respaldó, y su mandato terminó el 4 de julio de 2026.
            </p>
          </div>
        </GuiaNota>
      </GuiaSeccion>

      {/* ── 8 ── */}
      <GuiaSeccion
        id="espana"
        n={8}
        color="menta"
        rotulo="Si vives en España"
        titulo="Dogecoin desde España: comprar, retirar y Hacienda"
        enUnaLinea="DOGE se compra con euros en Kraken, Bitvavo y Bit2Me; solo pagas impuestos cuando lo vendes, lo cambias o lo gastas con ganancia."
      >
        <div className="gbc-body">
          <p>
            <strong>Comprar.</strong> El 27 de diciembre de 2026 tenían DOGE con euros Kraken, Bitvavo y Bit2Me, tres{" "}
            <Termino slug="exchange">exchanges</Termino> autorizados bajo <Termino slug="mica">MiCA</Termino>.
          </p>
          <p>
            <strong>Retirar.</strong> Bitvavo cobra 6,3 DOGE, unos 29 céntimos, y pide sacar al menos 23. Elige siempre
            la red Dogecoin: las direcciones habituales empiezan por D. Un «DOGE» en Ethereum o BNB Chain es una copia de
            un tercero, un <Termino slug="token-envuelto">token envuelto</Termino>.
          </p>
          <p>
            <strong>Hacienda.</strong> Guardar DOGE no tributa. Lo que cuenta es lo que haces con ellos:
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Lo que haces</th><th>Lo que ve Hacienda</th></tr></thead>
            <tbody>
              <tr><td><strong>Vendes DOGE por euros</strong></td><td><Termino slug="ganancia-patrimonial">Ganancia o pérdida</Termino>. Se venden primero los más antiguos, el método <Termino slug="fifo">FIFO</Termino></td></tr>
              <tr><td><strong>Cambias DOGE por otra moneda</strong></td><td>Una <Termino slug="permuta">permuta</Termino>: tributa como una venta</td></tr>
              <tr><td><strong>Pagas algo con DOGE</strong></td><td>También es entregar una moneda que ha subido o bajado: se calcula igual</td></tr>
              <tr><td><strong>Los pasas a tu cartera</strong></td><td>Nada: siguen siendo tuyos. Guarda el registro</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Ejemplo: compraste 5.000 DOGE a 0,10 euros y los vendes a 0,045. Pagaste 500 y recibes 225. Declaras una
            pérdida de 275 euros, que <Termino slug="compensacion-de-perdidas">se resta de tus ganancias</Termino> con otras inversiones.
          </p>
        </div>
        <p className="gbc-fuente">
          Mercados y retirada: API de cada plataforma, 27 de diciembre de 2026. El método completo, en la guía de{" "}
          <Link href="/guias/fiscalidad-cripto-espana">fiscalidad de las criptomonedas en España</Link>.
        </p>
      </GuiaSeccion>

      {/* ── 9 ── */}
      <GuiaSeccion
        id="riesgos"
        n={9}
        color="coral"
        rotulo="Lo que puede salir mal"
        titulo="Los riesgos de Dogecoin"
        enUnaLinea="Dogecoin vale un 92,5 % menos que en 2021, crea monedas sin fin, vive de la atención y depende de los mineros de otra red."
      >
        <div className="gbc-body">
          <ul>
            <li><strong>El precio.</strong> Quien puso 100 euros en el máximo de 2021 tiene hoy unos 7,50. Esa <Termino slug="volatilidad">volatilidad</Termino> puede repetirse.</li>
            <li><strong>Nada lo sostiene.</strong> No hay ingresos ni beneficios. Si la gente pierde el interés, no queda un negocio que valorar.</li>
            <li><strong>La emisión.</strong> Unos 13,6 millones de DOGE nuevos cada día, y los mineros suelen vender una parte para pagar la luz.</li>
            <li><strong>La minería, en pocas manos.</strong> Tres cooperativas suman el 76,3 % de los bloques. Si se pusieran de acuerdo, podrían intentar un <Termino slug="ataque-del-51">ataque del 51 %</Termino>. No hemos encontrado ninguno que haya tenido éxito.</li>
            <li><strong>Los puentes.</strong> El 20 de diciembre de 2026 robaron en doge.gay, un <Termino slug="bridge">puente</Termino> de un particular que llevaba DOGE a otras redes. La prensa calcula entre 2,9 y 4,9 millones de dólares. La red de Dogecoin no falló.</li>
            <li><strong>Los ordenadores cuánticos.</strong> El 72 % de los DOGE está en direcciones con la <Termino slug="clave-publica">clave pública</Termino> a la vista. Hoy no es un peligro, y es el mismo problema que explicamos en <Link href="/guias/computacion-cuantica-bitcoin">la guía de computación cuántica y Bitcoin</Link>.</li>
          </ul>
        </div>
        <GuiaNota color="coral">
          <div className="gbc-nota-titulo">Nadie duplica tus DOGE</div>
          <div className="gbc-nota-cuerpo">
            <p>
              Si un vídeo «en directo» de Musk promete devolverte el doble de lo que envíes, es una estafa. Un envío de
              Dogecoin no se puede deshacer. Tampoco des a nadie tu <Termino slug="seed-phrase">frase de recuperación</Termino>.
            </p>
          </div>
        </GuiaNota>
        <p className="gbc-fuente">Precio: CoinGecko. Minería y claves a la vista: explorador Dogechain, 27 de diciembre de 2026. Robo del puente: prensa especializada.</p>
        <DisclaimerRiesgo variante="general" />
      </GuiaSeccion>

      {/* ── 10 ── */}
      <GuiaSeccion
        id="preguntas"
        n={10}
        color="cielo"
        rotulo="Dudas sueltas"
        titulo="Preguntas frecuentes sobre Dogecoin"
      >
        <div className="gbc-body doge-preguntas">
          <h3>¿Dogecoin y DOGE son lo mismo?</h3>
          <p>Sí. Dogecoin es el nombre de la red y de la moneda, y DOGE son sus siglas en los exchanges. En Kraken también verás XDG.</p>
          <h3>¿Quién es el dueño de Dogecoin?</h3>
          <p>Nadie. El código es público y lo mantienen voluntarios. Ni Elon Musk, ni la Fundación Dogecoin, ni House of Doge pueden crear monedas ni cambiar las reglas solos.</p>
          <h3>¿Dogecoin tiene un límite de monedas?</h3>
          <p>No. Se crean 10.000 por bloque, sin fecha de fin. Lo que está limitado es el ritmo: unos 4.980 millones al año.</p>
          <h3>¿Se puede minar Dogecoin en casa?</h3>
          <p>Con un ordenador normal, no compensa. Hace falta un <Termino slug="asic">ASIC</Termino> de Scrypt. Uno de 16 GH/s sacaba unos 99 DOGE al día, unos 4,50 euros, y gastaba más de luz. Solo cobrando también los LTC puede salir a cuenta.</p>
          <h3>¿Es mejor Dogecoin o Shiba Inu?</h3>
          <p>Son cosas distintas. Dogecoin tiene red propia, mineros y crea monedas cada día. Shiba Inu es un token de Ethereum que ya no crea más. Las dos dependen de la atención y han perdido más del 90 % desde su máximo.</p>
          <h3>¿Dogecoin puede desaparecer?</h3>
          <p>La red sigue mientras haya mineros y <Termino slug="nodo">nodos</Termino>, y lleva en marcha desde 2013. Lo que sí puede pasar es que su precio caiga mucho y se use menos.</p>
          <h3>¿En qué se diferencia de Bitcoin Cash para pagar?</h3>
          <p>Los dos cuestan céntimos o menos. Bitcoin Cash tiene un tope de 21 millones y bloques cada diez minutos; Dogecoin no tiene tope y saca uno por minuto. Lo contamos en <Link href="/guias/bitcoin-cash">la guía de Bitcoin Cash</Link>.</p>
        </div>
      </GuiaSeccion>

      {/* ── Anuncio final ── */}
      <GuiaAnuncio producto="cursos" estado={d.estado} />

      {/* ── QUIZ ── */}
      <section id="quiz" className="gbc-section">
        <div className="gbc-gc">
          <h2 className="sr-only">Comprueba lo que sabes de Dogecoin</h2>
          {d.isRegistered ? <GuideDogecoinQuiz /> : <GuideQuizCuenta slug={SLUG} />}
        </div>
      </section>

      <GuiaFinal slug={SLUG}>
        <GuideInteractions {...d.interacciones} />
      </GuiaFinal>

      <Footer />
    </div>
  );
}
