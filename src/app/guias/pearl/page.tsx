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
import GuidePearlDilucion from "./GuidePearlDilucion";
import GuidePearlQuiz from "./GuidePearlQuiz";
import "./pearl.css";

/**
 * Guía «Qué es Pearl crypto (PEARL)» (27-12-2026).
 * Consulta objetivo: «qué es pearl crypto».
 *
 * Lo que tiene y las demás no: la diferencia entre cálculo útil y cálculo que
 * alguien usa, con el modelo de Together que ya no se ofrece; la reserva del
 * equipo medida sobre las monedas que existían y no sobre el máximo; quién cobra
 * los bloques, leído en la cadena; las cuentas del minero con la luz española y
 * una calculadora de dilución con la fórmula de emisión del código.
 *
 * LO QUE CADUCA, y de dónde sale cada cifra (todo leído el 27-12-2026; el
 * detalle, en informes/guia-pearl-hoja-de-datos.md):
 *  · Precio, puesto, máximo y volumen: CoinGecko, en euros.
 *  · Monedas creadas: fórmula del código de Pearl en el bloque 162.779.
 *  · Potencia y cooperativas: PearlTrack. Direcciones que cobran: explorador oficial.
 *  · Tarjetas: Kryptex. Luz: Eurostat, primer semestre de 2026.
 *  · Libros de órdenes: API de Kraken, Coinbase y Gate, hacia las 17:00 UTC.
 *  · PIP-3 (borrador) y su fecha: web de propuestas y código de Pearl.
 *  · Bloqueo del equipo: acaba hacia el 9 de mayo de 2027.
 *  · Modelo en Together AI: ficha de Together.
 * No caduca: el lanzamiento, los cambios de reglas de 2026 y el estudio de junio.
 * Al revisarla se cambian también las constantes de GuidePearlDilucion y el quiz.
 */
export const metadata = metadatosGuia("pearl", {
  alternates: { canonical: "/guias/pearl" },
  title: "Qué es Pearl crypto (PEARL) y quién la usa",
  description:
    "Qué es Pearl crypto (PEARL), la moneda que se mina con cálculos de IA: cuánto trabajo sirve a alguien, cuántas monedas nacen al día y si compensa minarla.",
  openGraph: {
    title: "Qué es Pearl crypto (PEARL): la IA, la mina y las cuentas",
    description:
      "Quién aprovecha los cálculos, cuánto guarda el equipo, qué deja una tarjeta gráfica con la luz española y una calculadora de dilución. Con quiz.",
    type: "article",
  },
});

const SLUG = "pearl";

const SECCIONES = [
  { id: "que-es", label: "Qué es" },
  { id: "como-funciona", label: "Cómo funciona" },
  { id: "uso", label: "¿Alguien lo usa?" },
  { id: "moneda", label: "La moneda" },
  { id: "dilucion", label: "Tu parte" },
  { id: "minar", label: "¿Minarla?" },
  { id: "vender", label: "Vender y guardar" },
  { id: "espana", label: "Desde España" },
  { id: "riesgos", label: "Riesgos" },
  { id: "preguntas", label: "Preguntas" },
  { id: "quiz", label: "Quiz" },
];

/** Quién cobró los últimos bloques: 1.270 de los 1.336 hasta el 162.779, por dirección de cobro. */
const BLOQUES = [
  { nombre: "Kryptex", nota: "La mayor cooperativa", cifra: "43,8 %", ancho: 43.8 },
  { nombre: "Una dirección sin nombre", nota: "No figura entre las cooperativas conocidas", cifra: "17,6 %", ancho: 17.6 },
  { nombre: "PearlHash", nota: "Cooperativa", cifra: "7,5 %", ancho: 7.5 },
  { nombre: "Las otras 26 direcciones", nota: "Todas las demás juntas", cifra: "31,1 %", ancho: 31.1 },
];

/** Los cambios de reglas de 2026: alturas del código (params.go) y hora de cada bloque en la cadena. */
const CAMBIOS = [
  { fecha: "12 de junio", texto: "Se amplía el tipo de cálculo que vale para minar." },
  { fecha: "23 de julio", texto: "Vuelve a valer solo el cálculo del primer tipo." },
  { fecha: "6 de agosto", texto: "Se recorta la ventaja de quien usaba un truco para ganar más con el mismo esfuerzo." },
  { fecha: "11 de agosto", texto: "Cambia la forma de generar el azar. Quien no actualizó se quedó fuera." },
];

export default async function PearlPage() {
  const d = await datosDeGuia(SLUG);

  return (
    <div className="gbc-wrap">
      <GuideBreadcrumbJsonLd slug={SLUG} />
      <SiteNav {...d.nav} />

      <header className="gbc-hero">
        <h1 className="gbc-hero-title">
          Qué es Pearl crypto (PEARL)<br />
          <span className="gbc-hero-gold">y quién aprovecha sus cálculos</span>
        </h1>
        <p className="gbc-respuesta">
          <strong>Pearl crypto (PEARL) es una moneda con red propia que se mina con tarjetas gráficas, haciendo el mismo
          tipo de cálculo que usa la inteligencia artificial.</strong> La red comprueba que el cálculo se hizo, pero no que
          alguien lo necesitara. Tiene ocho meses de vida y a este ritmo habrá un 67 % más de monedas dentro de un año.
        </p>
        <p className="gbc-revisado">Revisada el <strong>27 de diciembre de 2026</strong> · Datos leídos ese día en la red de Pearl, en su código y en CoinGecko</p>
      </header>

      <GuiaIndice slug={SLUG} secciones={SECCIONES} />

      {/* ── 1 ── */}
      <GuiaSeccion
        id="que-es"
        n={1}
        color="cielo"
        rotulo="Lo básico"
        titulo="Qué es Pearl crypto y quién está detrás"
        enUnaLinea="Pearl crypto es una red parecida a Bitcoin que cambia el acertijo de los mineros por cálculos de inteligencia artificial."
      >
        <div className="gbc-body">
          <p>
            Pearl es una <Termino slug="blockchain">blockchain</Termino> propia, encendida el 27 de abril de 2026. Su
            programa parte del código de Bitcoin. Sirve para enviar su moneda, PEARL, y poco más: no hay préstamos, ni
            aplicaciones, ni staking.
          </p>
          <p>
            <strong>¿Quién la hace?</strong> Pearl Research Labs, una empresa de Israel. La dirige Omri Weinstein, doctor
            por Princeton. La idea viene de un artículo científico de abril de 2025 que firma con el criptógrafo Ilan
            Komargodski.
          </p>
          <p>
            <strong>¿Quién la paga?</strong> En octubre de 2026, el diario israelí TheMarker publicó que había reunido unos
            130 millones de dólares, según la prensa que lo cita. Entre los inversores nombra a Lightspeed, Ribbit Capital
            y Square Peg. No hemos encontrado que la empresa lo confirme.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Pearl crypto en cifras</th><th>27 de diciembre de 2026</th></tr></thead>
            <tbody>
              <tr><td><strong>Precio de 1 PEARL</strong></td><td>1,29 euros</td></tr>
              <tr><td><strong><Termino slug="market-cap">Capitalización</Termino></strong></td><td>538 millones de euros, puesto 86</td></tr>
              <tr><td><strong><Termino slug="ath">Máximo histórico</Termino></strong></td><td>2,28 euros, el 23 de noviembre de 2026</td></tr>
              <tr><td><strong>Mínimo</strong></td><td>0,12 euros, el 23 de julio de 2026</td></tr>
              <tr><td><strong>En 30 días</strong></td><td>−17 %</td></tr>
              <tr><td><strong>Monedas creadas</strong></td><td>420 millones, de un máximo de 2.100</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">CoinGecko, en euros. Hay precios desde el 22 de junio de 2026, así que aún no existe variación de un año.</p>
        <GuiaNota color="amarillo">
          <div className="gbc-nota-titulo">Pearl no es la única con ese nombre</div>
          <div className="gbc-nota-cuerpo">
            <p>
              En Coinbase y Kraken, la moneda de esta guía se llama <strong>PEARL</strong>. En Coinbase, «PRL» es Perle,
              un token de Solana que no tiene nada que ver. El lío viene de que Pearl usó antes las siglas PRL, y su web y
              muchos mineros aún las usan. La señal segura es la dirección: las de Pearl empiezan por «prl1».
            </p>
          </div>
        </GuiaNota>
      </GuiaSeccion>

      {/* ── 2 ── */}
      <GuiaSeccion
        id="como-funciona"
        n={2}
        color="lila"
        rotulo="Sin fórmulas"
        titulo="Cómo funciona Pearl crypto: minar multiplicando tablas"
        enUnaLinea="El minero de Pearl multiplica tablas de números y, si el resultado trae premio, escribe el bloque y cobra."
      >
        <div className="gbc-body">
          <p>
            En Bitcoin, los <Termino slug="minero">mineros</Termino> repiten una cuenta que solo sirve para competir. Es la{" "}
            <Termino slug="prueba-de-trabajo">prueba de trabajo</Termino>: protege la red, pero el resultado se tira.
          </p>
          <p>
            Pearl propone otra cuenta: multiplicar tablas de números enormes. Es justo lo que hace una tarjeta gráfica
            cuando un modelo como ChatGPT te contesta. El equipo lo llama <strong>prueba de trabajo útil</strong>.
          </p>
          <ol>
            <li>El minero elige dos tablas y las multiplica con un poco de ruido añadido, para que no pueda hacer trampas.</li>
            <li>Cada trozo del resultado es un boleto de lotería. Si uno trae premio, ha encontrado un bloque.</li>
            <li>Publica una <Termino slug="prueba-de-conocimiento-cero">prueba matemática</Termino> de que hizo el cálculo, sin enseñar las tablas.</li>
            <li>Al final quita el ruido y recupera el resultado limpio, por si lo quería para algo.</li>
          </ol>
          <h3 className="gbc-sub">Útil no significa usado</h3>
          <p>
            Imagina un gimnasio que te paga por pedalear en una bici que produce luz. Un contador comprueba que pedaleas.
            Pero el contador <strong>no mira si hay una bombilla enchufada</strong>.
          </p>
          <p>
            Pearl funciona igual. El minero puede usar las tablas de un modelo real, que contesta a un cliente. O puede
            inventarse los números y tirar el resultado. Cobra lo mismo en los dos casos.
          </p>
        </div>
        <PanelDatos color="lila" rotulo="La clave de toda la guía" titulo="Dos preguntas que parecen la misma">
          <ul className="prl-fichas gbc-pasteles">
            <li>
              <h3>¿Se hizo el cálculo?</h3>
              <strong>Sí, seguro</strong>
              <p>La red lo comprueba en cada bloque. Sin prueba válida, no hay premio.</p>
            </li>
            <li>
              <h3>¿Lo quería alguien?</h3>
              <strong>No se sabe</strong>
              <p>La red no lo pregunta, y nada en el bloque lo dice.</p>
            </li>
          </ul>
        </PanelDatos>
        <p className="gbc-fuente">Documento técnico de Pearl y su borrador PIP-3, leídos el 27 de diciembre de 2026.</p>
      </GuiaSeccion>

      {/* ── 3 ── */}
      <GuiaSeccion
        id="uso"
        n={3}
        color="amarillo"
        rotulo="Lo que dicen los datos"
        titulo="Para qué se usa Pearl crypto hoy de verdad"
        enUnaLinea="El único estudio que lo ha medido no encontró trabajo útil, y el modelo de IA con el que Pearl se dio a conocer ya no se ofrece como al principio."
      >
        <div className="gbc-body">
          <p>
            En junio de 2026, el investigador Abhinaba Basu midió la red. Su conclusión: <strong>«cero cálculo útil de
            inteligencia artificial»</strong>. Miró 8.012 equipos de una cooperativa de mineros y no encontró rastro de
            modelos en el programa que más usaban. Después minó con números al azar, y la cooperativa le aceptó 44 envíos.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/pearl/estudio-trabajo-util.webp">
          El resumen del estudio. Dice que unas 320.000 tarjetas equivalentes gastaban 112 megavatios sin producir cálculo útil.
        </GuiaCaptura>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Tiene límites. Es de un solo autor, está pendiente de revisión y es de junio, cuando la red tenía la cuarta
            parte de potencia que hoy. Tampoco vio toda la red: esa cooperativa era una quinta parte. No hemos encontrado
            una medición más reciente que podamos comprobar.
          </p>
          <h3 className="gbc-sub">Lo que dice el equipo</h3>
          <p>
            Dice dos cosas que no encajan. En su blog asegura que cada moneda se minó con cálculos «que sirvieron a una
            petición real». En su documento técnico reconoce que Pearl atrae potencia «que no necesariamente tiene trabajo
            útil», y plantea un mercado que la conecte con clientes. Ese mercado aún no existe.
          </p>
          <h3 className="gbc-sub">El escaparate: Together AI</h3>
          <p>
            En mayo de 2026, Together AI, una empresa que alquila modelos, sacó uno con Pearl dentro. Costaba más de un 25 %
            menos, y las monedas minadas pagaban la rebaja. La web de Pearl sigue diciendo que está activo. La ficha de
            Together dice otra cosa:
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/pearl/together-modelo-no-disponible.webp">
          «Este modelo no está disponible en la API sin servidor de Together»: ya no se puede usar pagando por consulta, que
          es como salió.
        </GuiaCaptura>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Pearl Research vende ahora diez modelos de IA en su propia web. No publica cuántos clientes tiene ni qué parte
            de los bloques sale de ahí. <strong>Sin ese dato, nadie de fuera puede decir cuánto trabajo es útil.</strong>
          </p>
        </div>
        <p className="gbc-fuente">Estudio: arXiv 2606.04819, versión 2. Webs de Pearl Research y Together AI, 27 de diciembre de 2026.</p>
      </GuiaSeccion>

      {/* ── 4 ── */}
      <GuiaSeccion
        id="moneda"
        n={4}
        color="menta"
        rotulo="Cuántas hay y quién las tiene"
        titulo="La moneda de Pearl crypto: reparto rápido y mucha por salir"
        enUnaLinea="Solo existe el 20 % de los PEARL, y el equipo y sus socios guardaban uno de cada cuatro en noviembre de 2026."
      >
        <div className="gbc-body">
          <p>
            Todos los PEARL salen de la minería. No hubo venta previa ni monedas reservadas al nacer. Cada bloque crea hoy
            unos 2.066, y llega uno cada tres minutos y pico. El premio baja un poco en cada bloque, sin el corte brusco
            del <Termino slug="halving">halving</Termino> de Bitcoin. Es su{" "}
            <Termino slug="curva-de-emision">curva de emisión</Termino>.
          </p>
        </div>
        <PanelDatos color="menta" rotulo="Cada día" titulo="Nacen 920.500 PEARL, 1,19 millones de euros">
          <ul className="prl-fichas gbc-pasteles">
            <li>
              <h3>Frente a un día flojo</h3>
              <strong>28 %</strong>
              <p>El 27 de diciembre se negociaron 4,3 millones de euros. Lo recién creado equivale a más de una cuarta parte.</p>
            </li>
            <li>
              <h3>Frente a un día medio</h3>
              <strong>9 %</strong>
              <p>La media del último mes fue de 13,2 millones al día. No todo lo creado se vende, pero la luz se paga en euros.</p>
            </li>
          </ul>
        </PanelDatos>
        <p className="gbc-fuente">Emisión: fórmula del código de Pearl en el bloque 162.779. Volumen: CoinGecko.</p>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <h3 className="gbc-sub">Los primeros seis días</h3>
          <p>
            La red arrancó con la minería muy fácil. Debía sacar un bloque cada 194 segundos y los sacó a toda velocidad.{" "}
            <strong>En menos de seis días creó 121,7 millones de monedas, el 29 % de todas las que hay hoy.</strong> A su
            ritmo normal habría tardado 90 días.
          </p>
          <p>
            No fue un accidente. El documento técnico explica que buscaba dar una oportunidad a los primeros mineros y
            asegurar recursos al equipo. Cualquiera podía minar desde el primer minuto, pero había que enterarse a tiempo.
          </p>
          <h3 className="gbc-sub">El 4,6 % que en realidad es un 26 %</h3>
          <p>
            El equipo cuenta en su web que él y sus socios tenían unos 98 millones de PEARL el 9 de noviembre de 2026. Lo
            presenta como «alrededor del 4,6 %». Ese porcentaje se calcula sobre los 2.100 millones que habrá al final.
          </p>
          <p>
            Aquel día solo se habían creado 373 millones. Sobre esos, <strong>son el 26 %: uno de cada cuatro</strong>.
            Dice que los minó o los compró a precio de mercado, y que Pearl Research no ha vendido ninguno.
          </p>
          <p>
            También promete no mover al menos la mitad de lo de la empresa y su equipo durante seis meses. El plazo acaba
            hacia el <strong>9 de mayo de 2027</strong>. Es una promesa: no hemos encontrado un bloqueo escrito en la red.
          </p>
        </div>
        <p className="gbc-fuente">Reserva: preguntas frecuentes de la web de Pearl Research. Fechas y bloques: lectura propia de la red. Porcentaje: cálculo propio.</p>
      </GuiaSeccion>

      <GuiaAnuncio producto="portfolio" variante="compacto" estado={d.estado} />

      {/* ── 5 ── */}
      <GuiaSeccion
        id="dilucion"
        n={5}
        color="lila"
        rotulo="Haz tú la cuenta"
        titulo="Cuánto se encoge tu parte si guardas PEARL"
        enUnaLinea="Si la red de Pearl vale lo mismo dentro de un año, 1.000 euros se quedan en 600, porque habrá un 67 % más de monedas."
      >
        <div className="gbc-body">
          <p>
            Que haya un máximo de 2.100 millones suena a escasez. Pero falta por salir el 80 %. Cada moneda nueva hace más
            pequeña tu porción de la misma tarta. Se llama dilución, y es una forma de{" "}
            <Termino slug="inflacion">inflación</Termino>.
          </p>
        </div>
        <Practica titulo="¿Qué pasa con tus PEARL si los guardas?">
          <GuidePearlDilucion />
        </Practica>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Los guardas</th><th>Monedas que habrá</th><th>1 PEARL, si la red vale igual</th><th>1.000 € se quedan en</th></tr></thead>
            <tbody>
              <tr><td><strong>Hoy</strong></td><td>420 millones</td><td>1,29 €</td><td>1.000 €</td></tr>
              <tr><td><strong>6 meses</strong></td><td>573 millones</td><td>0,95 €</td><td>734 €</td></tr>
              <tr><td><strong>1 año</strong></td><td>700 millones</td><td>0,77 €</td><td>600 €</td></tr>
              <tr><td><strong>2 años</strong></td><td>900 millones</td><td>0,60 €</td><td>467 €</td></tr>
              <tr><td><strong>4 años</strong></td><td>1.167 millones</td><td>0,46 €</td><td>360 €</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">Cálculo propio con la fórmula de emisión del código y un bloque cada 194 segundos.</p>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            No es un pronóstico. En noviembre, PEARL marcó su récord mientras nacían monedas cada día. La tabla dice otra
            cosa: para que tu parte no pierda valor en un año, <strong>la red entera tiene que valer un 67 % más</strong>.
          </p>
          <p>
            Por eso conviene mirar el <Termino slug="fdv">valor con todas las monedas creadas</Termino>. A 1,29 euros, los
            2.100 millones de PEARL sumarían unos 2.700 millones de euros, cinco veces la capitalización que ves.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── 6 ── */}
      <GuiaSeccion
        id="minar"
        n={6}
        color="cielo"
        rotulo="Las cuentas, con la luz de aquí"
        titulo="¿Compensa minar Pearl crypto en casa?"
        enUnaLinea="Con la luz de un hogar español, una RTX 3090 pierde dinero y una RTX 4090 deja poco más de un euro al día, sin contar la tarjeta."
      >
        <div className="gbc-body">
          <p>
            Casi nadie mina solo. Los mineros se juntan en <Termino slug="pool-de-mineria">cooperativas</Termino>, suman su potencia (el{" "}
            <Termino slug="hash-rate">hash rate</Termino>) y se reparten los premios. Esta es la cuenta de un día entero,
            con la luz a 0,25 euros por kilovatio hora:
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Tarjeta gráfica</th><th>Cobras</th><th>Pagas de luz</th><th>Queda al día</th></tr></thead>
            <tbody>
              <tr><td><strong>RTX 3090</strong> (320 vatios)</td><td>1,67 €</td><td>1,93 €</td><td>−0,25 €</td></tr>
              <tr><td><strong>RTX 4090</strong> (450 vatios)</td><td>4,07 €</td><td>2,71 €</td><td>1,36 €</td></tr>
              <tr><td><strong>RTX 5090</strong> (525 vatios)</td><td>4,74 €</td><td>3,16 €</td><td>1,58 €</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">
          Cálculo propio. Tarjetas y comisión del 3 %: Kryptex. Potencia de la red: 97,16 EH/s, PearlTrack. Luz: Eurostat, hogares
          españoles, primer semestre de 2026. Falta el consumo del resto del ordenador.
        </p>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Bien ajustada, una 4090 puede gastar bastante menos y dejar cerca de 2 euros. Aun así, mira el precio de la
            tarjeta. Kryptex cifra una 5090 en 5.698 dólares: a 1,58 euros al día, <strong>tardarías unos nueve años en
            recuperarla</strong>. Y cada día hay más monedas, y quizá más mineros.
          </p>
          <h3 className="gbc-sub">El cambio que dejaría fuera a la mayoría de tarjetas</h3>
          <p>
            El equipo prepara un cambio de reglas, el PIP-3. Pasaría a un tipo de cálculo con decimales, más parecido al que
            usa la IA. El borrador <strong>solo admite dos familias de Nvidia, Hopper y Blackwell</strong>. La RTX 5090 es
            Blackwell. Las series 20, 30 y 40 y las tarjetas de AMD no figuran.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/pearl/pip3-tarjetas-admitidas.webp">
          La propuesta oficial, aún en borrador: su contenido puede cambiar antes de aprobarse.
        </GuiaCaptura>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Ya funciona en la red de pruebas. En la principal no tiene fecha: el código dice que «no está programado». En
            noviembre, Kryptex hablaba de un plazo de cuatro a ocho semanas. <strong>Comprar hoy una 4090 para minar PEARL es
            apostar a que ese borrador cambie.</strong>
          </p>
          <h3 className="gbc-sub">Quién encuentra los bloques</h3>
          <p>
            Miramos a qué dirección fue el premio de los últimos bloques, unos tres días de red. Dos direcciones cobraron
            seis de cada diez:
          </p>
        </div>
        <PanelDatos color="cielo" rotulo="1.270 bloques de finales de diciembre" titulo="Dos direcciones suman el 61 %">
          <ul className="prl-barras gbc-pasteles">
            {BLOQUES.map((b) => (
              <li key={b.nombre}>
                <span className="prl-barra-nombre">{b.nombre}<small>{b.nota}</small></span>
                <span className="prl-barra" aria-hidden="true"><i style={{ width: `${b.ancho}%` }} /></span>
                <strong>{b.cifra}</strong>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <GuiaCaptura archivo="/capturas/pearl/cooperativas-mineria-pearl.webp">
          El panel de PearlTrack el mismo día: en 24 horas, Kryptex encontró cerca del 46 % de los bloques.
        </GuiaCaptura>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Importa por la seguridad. Quien controla más de la mitad de la potencia puede deshacer pagos recientes, el
            llamado <Termino slug="ataque-del-51">ataque del 51 %</Termino>. Kryptex reúne a más de 33.000 mineros que pueden
            irse, así que no es un solo dueño. Pero está cerca de la línea.
          </p>
          <p>
            ¿Y cuánto gasta todo esto? Nadie lo sabe con exactitud. Si toda la red usara tarjetas RTX 4090, serían unos 127
            megavatios; con RTX 3090, unos 220. Es una estimación nuestra.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── 7 ── */}
      <GuiaSeccion
        id="vender"
        n={7}
        color="amarillo"
        rotulo="Antes de entrar, mira la salida"
        titulo="Dónde se vende Pearl crypto y cómo se guarda"
        enUnaLinea="PEARL está en Kraken y Coinbase desde noviembre de 2026, pero vender 17.000 euros de golpe en Kraken baja el precio un 2 %."
      >
        <div className="gbc-body">
          <p>
            Hasta noviembre de 2026 solo estaba en plataformas pequeñas. El día 13 entraron Kraken y Coinbase. Lo que importa
            es cuánto dinero espera al otro lado cuando vendes, la <Termino slug="liquidez">liquidez</Termino>:
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Plataforma</th><th>Venta que baja el precio un 2 %</th></tr></thead>
            <tbody>
              <tr><td><strong>Kraken</strong></td><td>Unos 17.000 €</td></tr>
              <tr><td><strong>Gate</strong></td><td>Unos 34.000 €</td></tr>
              <tr><td><strong>Coinbase</strong></td><td>Unos 49.000 €</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">Órdenes de compra abiertas la tarde del 27 de diciembre de 2026, un domingo de vacaciones. Cambian cada minuto.</p>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Con 200 euros no lo notarás. Con una venta grande de otro, sí: pagas tú la caída. Si vendes, usa una orden con
            precio límite en vez de vender a lo que haya.
          </p>
          <h3 className="gbc-sub">Guardarlos en tu cartera</h3>
          <ul>
            <li><strong>El programa oficial</strong> es Pearl Wallet, para Windows, Mac y Linux. Bájalo solo desde la web o el GitHub del proyecto.</li>
            <li><strong>No busques «el contrato» de Pearl.</strong> Es una moneda con red propia y no lo tiene. En NEAR circula una versión representada, que es otra cosa.</li>
            <li><strong>Copia las palabras de recuperación</strong> en papel. Quien tenga esa <Termino slug="seed-phrase">frase</Termino> tiene tus monedas.</li>
            <li><strong>Prueba con poco.</strong> Coinbase espera 60 bloques para dar por bueno un ingreso: algo más de tres horas.</li>
          </ul>
        </div>
      </GuiaSeccion>

      {/* ── 8 ── */}
      <GuiaSeccion
        id="espana"
        n={8}
        color="menta"
        rotulo="Si vives en España"
        titulo="Pearl crypto desde España: comprar y Hacienda"
        enUnaLinea="De las plataformas autorizadas que revisamos, Kraken es la que ofrece PEARL en España; vender tributa, y sobre lo que cobras al minar no hay criterio publicado para la renta."
      >
        <div className="gbc-body">
          <p>
            <strong>Comprar.</strong> Kraken, <Termino slug="exchange">exchange</Termino> autorizado bajo{" "}
            <Termino slug="mica">MiCA</Termino>, tiene página de compra de PEARL para España. Su mercado va en dólares, no
            en euros, así que mira el cambio que te aplica. Avisa de que puede haber restricciones por país: compruébalo en
            tu cuenta.
          </p>
          <p>
            Bitvavo no la tiene, y en Bit2Me no encontramos su página. La licencia controla a la plataforma. No dice que la
            moneda sea buena.
          </p>
          <p><strong>Hacienda.</strong> Guardar PEARL no tributa. Esto, sí:</p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Lo que haces</th><th>Lo que ve Hacienda</th></tr></thead>
            <tbody>
              <tr><td><strong>Vendes PEARL por euros</strong></td><td><Termino slug="ganancia-patrimonial">Ganancia o pérdida</Termino>. Salen primero los más antiguos, el método <Termino slug="fifo">FIFO</Termino></td></tr>
              <tr><td><strong>Los cambias por otra cripto</strong></td><td>Una <Termino slug="permuta">permuta</Termino>: tributa como una venta, aunque no toques un euro</td></tr>
              <tr><td><strong>Los minas</strong></td><td>Es <Termino slug="actividad-economica">actividad económica</Termino> en el IAE. Para la renta no hay consulta publicada: lo prudente es declarar cada cobro como ingreso, a su valor en euros de ese día, y preguntar a un asesor</td></tr>
              <tr><td><strong>Vendes lo que minaste</strong></td><td>Otra ganancia o pérdida, contada desde el valor del día en que lo cobraste</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Ejemplo: compraste 100 PEARL en el récord, a 2,28 euros, y vendes a 1,29. Pierdes 99 euros, que se restan de
            otras ganancias. Si los minaste cuando valían 2,28, con esa lectura prudente habrías declarado 228 euros de ingreso,
            aunque hoy valgan 129.
          </p>
        </div>
        <p className="gbc-fuente">
          Mercados: API de Kraken y Bitvavo, 27 de diciembre de 2026. Minería: Dirección General de Tributos, consulta V3625-16,
          sobre el IAE y el IVA. El método completo, en la guía de{" "}
          <Link href="/guias/fiscalidad-cripto-espana">fiscalidad de las criptomonedas en España</Link>.
        </p>
      </GuiaSeccion>

      {/* ── 9 ── */}
      <GuiaSeccion
        id="riesgos"
        n={9}
        color="coral"
        rotulo="Lo que puede salir mal"
        titulo="Los riesgos de Pearl crypto"
        enUnaLinea="Pearl crypto es muy nueva, crea monedas deprisa, cambia de reglas a menudo y tiene pocas puertas de salida."
      >
        <div className="gbc-body">
          <ul>
            <li><strong>Ocho meses de vida.</strong> En ese tiempo ha valido 0,12 y 2,28 euros. No ha pasado por un mercado bajista largo.</li>
            <li><strong>Un 67 % más de monedas en un año.</strong> Si no entra dinero nuevo al mismo ritmo, el precio baja solo.</li>
            <li><strong>El uso no está demostrado.</strong> El valor se apoya en que la IA necesite Pearl, y hoy no hay un dato público que lo mida.</li>
            <li><strong>La reserva del equipo.</strong> Son 98 millones de monedas, unos 126 millones de euros. El bloqueo cubre al menos la mitad de lo que tienen la empresa y su equipo, no lo de sus socios, y acaba en mayo de 2027.</li>
            <li><strong>Minería concentrada.</strong> Dos direcciones cobraron el 61 % de los bloques que miramos.</li>
            <li><strong>Pocas salidas.</strong> En Kraken, 17.000 euros de venta bastan para bajar el precio un 2 %.</li>
          </ul>
          <h3 className="gbc-sub">Una red que aún se está arreglando</h3>
          <p>En sus primeros cuatro meses cambió cuatro veces las reglas de minado:</p>
        </div>
        <PanelDatos color="coral" rotulo="Verano de 2026" titulo="Cuatro cambios en dos meses">
          <ul className="prl-horas gbc-pasteles">
            {CAMBIOS.map((c) => <li key={c.fecha}><b>{c.fecha}</b><p>{c.texto}</p></li>)}
          </ul>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            El 13 de octubre salió una versión que corregía varios fallos de seguridad avisados desde fuera. Pedía a todos
            los operadores actualizar «lo antes posible». El 16 de diciembre llegó otra. Corregir es bueno. También muestra
            que el código es joven.
          </p>
        </div>
        <GuiaNota color="coral">
          <div className="gbc-nota-titulo">Desconfía de quien «mina por ti»</div>
          <div className="gbc-nota-cuerpo">
            <p>
              Ninguna web puede prometerte un porcentaje fijo por minar PEARL: lo que se cobra cambia cada día. Y nadie
              serio te pide la frase de recuperación.
            </p>
          </div>
        </GuiaNota>
        <p className="gbc-fuente">Precio: CoinGecko. Cambios de reglas: código de Pearl y fecha de cada bloque en la red. Versiones: GitHub del proyecto.</p>
        <DisclaimerRiesgo variante="general" />
      </GuiaSeccion>

      {/* ── 10 ── */}
      <GuiaSeccion
        id="preguntas"
        n={10}
        color="cielo"
        rotulo="Dudas sueltas"
        titulo="Preguntas frecuentes sobre Pearl crypto"
      >
        <div className="gbc-body prl-preguntas">
          <h3>¿PRL y PEARL son la misma moneda?</h3>
          <p>En la red de Pearl, sí: PRL son sus siglas antiguas. En un exchange, no te fíes. En Coinbase, PRL es Perle, otra moneda distinta.</p>
          <h3>¿En qué se diferencia Pearl de Bittensor?</h3>
          <p>Pearl paga por hacer un tipo de cálculo, lo use alguien o no. <Link href="/guias/bittensor">Bittensor</Link> paga según la nota que unos validadores ponen al resultado. Los dos dependen de que haya clientes de verdad.</p>
          <h3>¿Se puede hacer staking con PEARL?</h3>
          <p>No. La red solo paga a quien mina. Si una web te ofrece un interés por tus PEARL, lo paga ella y tus monedas quedan en sus manos.</p>
          <h3>¿Se puede minar con el móvil o con el procesador?</h3>
          <p>No de forma que compense. Se compite contra tarjetas gráficas que hacen cientos de billones de intentos por segundo.</p>
          <h3>¿Está protegida contra los ordenadores cuánticos?</h3>
          <p>A medias. La red admite firmas pensadas para resistirlos y el equipo dice que Pearl es poscuántica. Pero su cartera aún no las usa: en octubre de 2026 retiró un intento a medio hacer que nunca llegó a funcionar. No des por hecho que tus monedas ya están protegidas.</p>
          <h3>¿Pearl crypto es una estafa?</h3>
          <p>No hemos visto señales de ello: el código es público, sus autores firman con nombre y la minería está abierta. Lo dudoso es el uso real, y si la demanda podrá con tantas monedas nuevas.</p>
        </div>
      </GuiaSeccion>

      {/* ── Anuncio final ── */}
      <GuiaAnuncio producto="cursos" estado={d.estado} />

      {/* ── QUIZ ── */}
      <section id="quiz" className="gbc-section">
        <div className="gbc-gc">
          <h2 className="sr-only">Comprueba lo que sabes de Pearl crypto</h2>
          {d.isRegistered ? <GuidePearlQuiz /> : <GuideQuizCuenta slug={SLUG} />}
        </div>
      </section>

      <GuiaFinal slug={SLUG}>
        <GuideInteractions {...d.interacciones} />
      </GuiaFinal>

      <Footer />
    </div>
  );
}
