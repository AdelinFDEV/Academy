import type { Metadata } from "next";
import { Footprints, Lightbulb, Pickaxe, Search, ShieldCheck } from "lucide-react";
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
import Practica from "@/components/guias/Practica";
import Anotacion from "@/components/cuaderno/Anotacion";
import Postit from "@/components/cuaderno/Postit";
import SimboloEstudio, { Llave } from "@/components/cuaderno/SimboloEstudio";
import { datosDeGuia } from "@/lib/guiaDatos";
import GuideMoneroObservador from "./GuideMoneroObservador";
import GuideMoneroQuiz from "./GuideMoneroQuiz";
import "./monero.css";

/**
 * Guía «Qué es Monero» (13-11-2026; revisada a fondo el 08-12-2026).
 * Consulta objetivo: «qué es monero».
 *
 * La idea que la ordena: en Monero la privacidad es obligatoria, y de ahí
 * salen su fuerza (todas las operaciones se parecen) y su problema (las
 * plataformas reguladas no pueden ofrecerla). Lo que tiene y los primeros
 * resultados en español no (Criptonoticias, Bybit, Nym, Wikipedia,
 * Blockchainreporter; leídos el 08-12-2026): el comparador de lo que ve un
 * observador, los casos reales de rastreo, el estado de FCMP++ leído en la
 * propia red, el episodio de Qubic con lo que midió un estudio independiente,
 * cómo se consigue hoy desde España ahora que ninguna plataforma autorizada
 * la vende, y Hacienda (cambiar otra criptomoneda por XMR ya es una venta).
 *
 * LO QUE CADUCA, y de dónde sale cada cifra (todo leído el 08-12-2026; el
 * detalle, en informes/guia-monero-hoja-de-datos.md):
 *  · Precio, puesto, máximo y XMR emitidos: CoinGecko.
 *  · Versión de la red, altura, potencia de minado, bloque de la emisión de
 *    cola y comisiones: un nodo público (xmrchain.net) y Blockchair.
 *  · Reparto entre pools: xmrstats.com y xmrlist.com.
 *  · FCMP++: registros de las reuniones del Monero Research Lab y las
 *    versiones de prueba publicadas.
 *  · Dónde cotiza: las API públicas de cada plataforma y el registro de ESMA.
 * Al revisarla se cambian también POOLS y la explicación de la pregunta 2 del
 * quiz, que dice que ninguna plataforma autorizada la vende. Fechas que
 * obligan a volver: el cierre de retiradas de KuCoin (31-12-2026), la
 * activación de FCMP++ (sin fecha; la estimación es junio de 2027) y el
 * 10-07-2027.
 */
export const metadata: Metadata = {
  alternates: { canonical: "/guias/monero" },
  title: "Qué es Monero (XMR): si es legal y rastreable",
  description:
    "Qué es Monero y cómo oculta quién paga y cuánto. Si se puede rastrear, cómo se consigue hoy desde España, qué cambia en julio de 2027 y qué pide Hacienda.",
  openGraph: {
    title: "Qué es Monero (XMR): privacidad obligatoria, con datos de la red",
    description:
      "Qué ve un observador en Bitcoin y qué ve en Monero, los casos reales de rastreo, por qué ya no se vende en plataformas europeas, cómo se consigue hoy y qué pide Hacienda. Con quiz.",
    type: "article",
  },
};

const SLUG = "monero";

const SECCIONES = [
  { id: "que-es", label: "Qué es" },
  { id: "que-oculta", label: "Qué oculta" },
  { id: "como-lo-hace", label: "Cómo lo hace" },
  { id: "rastreable", label: "¿Es rastreable?" },
  { id: "moneda", label: "La moneda XMR" },
  { id: "como-se-consigue", label: "Cómo se consigue" },
  { id: "espana", label: "Desde España" },
  { id: "afirmaciones", label: "Verdadero o falso" },
  { id: "riesgos", label: "Riesgos" },
  { id: "preguntas", label: "Preguntas" },
  { id: "quiz", label: "Quiz" },
];

/** Las tres técnicas, una por cada dato que Bitcoin enseña. Parámetros: tabla de actualizaciones del repositorio de Monero. */
const TECNICAS = [
  { oculta: "Quién envía", nombre: "Firmas en anillo", texto: "Tu operación se firma junto con otras quince salidas reales tomadas de la cadena. Desde fuera, cualquiera de las dieciséis pudo ser la que pagó." },
  { oculta: "Quién recibe", nombre: "Direcciones de un solo uso", texto: "Tu dirección pública no aparece nunca en la cadena. Cada pago va a una dirección nueva, creada para esa operación, que solo tú sabes reconocer como tuya." },
  { oculta: "Cuánto", nombre: "Transacciones confidenciales", texto: "La cantidad viaja cifrada. La red comprueba con matemáticas que no se ha creado dinero de la nada, sin llegar a ver la cifra." },
];

/** Las veces que se ha dicho, con pruebas o sin ellas, que se siguió una operación de Monero. */
const CASOS = [
  { cuando: "Enero de 2024", titulo: "Finlandia", texto: "En el juicio por el robo de datos de la clínica Vastaamo, la policía dijo haber seguido un pago que pasó por Monero. No explicó cómo, y la defensa lo discute." },
  { cuando: "Septiembre de 2024", titulo: "El vídeo de Chainalysis", texto: "Se filtró una formación interna de esta empresa de análisis. Enseñaba que su método se apoya en nodos propios que apuntan la dirección IP y la hora de quien se conecta a ellos." },
  { cuando: "Octubre de 2024", titulo: "Japón", texto: "La policía detuvo a 18 personas por una estafa y lo presentó como su primer caso resuelto analizando Monero. Tampoco publicó el método." },
  { cuando: "Julio de 2026", titulo: "Noruega", texto: "Según la prensa, su policía criminal afirma haber desarrollado un método propio que llevó a 28 detenciones en siete países. No hay documento público que lo describa." },
];

/** Reparto de la potencia de minado entre pools. xmrstats.com y xmrlist.com, 8-12-2026. `ancho`: cuota / 28,7 × 100. */
const POOLS = [
  { nombre: "SupportXMR", cifra: "28,7 %", ancho: 100 },
  { nombre: "Nanopool", cifra: "19,8 %", ancho: 69 },
  { nombre: "Kryptex", cifra: "15,0 %", ancho: 52 },
  { nombre: "HashVault", cifra: "11,1 %", ancho: 39 },
  { nombre: "C3Pool", cifra: "9,0 %", ancho: 31 },
  { nombre: "P2Pool", cifra: "8,0 %", ancho: 28 },
];

/** Conseguir XMR hoy desde España, sin ninguna plataforma autorizada que lo venda. */
const PASOS = [
  { titulo: "Instala una cartera oficial o reconocida", texto: "La web del proyecto lista la suya (Monero GUI) y otras como Cake Wallet, Feather o Monerujo. Apunta las palabras de recuperación en papel antes de recibir nada." },
  { titulo: "Compra otra criptomoneda en una plataforma autorizada", texto: "Con euros, en una plataforma que figure en el registro de la CNMV. Lo habitual es bitcoin o litecoin, que se envían barato." },
  { titulo: "Retírala a una cartera tuya", texto: "Así el cambio a Monero no lo haces desde la plataforma, sino desde una dirección que controlas tú." },
  { titulo: "Cámbiala por XMR", texto: "Con un intercambio entre particulares, un intercambio atómico o un servicio de cambio rápido. Cada vía tiene su coste y su riesgo: están justo debajo." },
  { titulo: "Apunta la operación ese mismo día", texto: "Fecha, cuánto diste, cuánto recibiste y su valor en euros. Para Hacienda ese cambio ya es una venta, y la cadena de Monero no te lo va a recordar." },
];

type Veredicto = "cierto" | "falso" | "a-medias";
/** Lo que se oye de Monero, con su veredicto. */
const AFIRMACIONES: { frase: string; veredicto: Veredicto; texto: string }[] = [
  { frase: "«Solo la usan delincuentes»", veredicto: "falso", texto: "Se usa en mercados ilegales, y negarlo sería mentir: según TRM Labs, el 48 % de los mercados de la internet oscura abiertos en 2025 solo aceptaba Monero. Pero el grueso del dinero ilícito va por otro lado: según Chainalysis, el 84 % se movió en stablecoins, que son públicas." },
  { frase: "«Tener Monero es ilegal en España»", veredicto: "falso", texto: "Tenerla, recibirla y enviarla desde tu propia cartera es legal. Lo que se ha cerrado es dónde comprarla y venderla con euros." },
  { frase: "«Se mina con un ordenador normal»", veredicto: "cierto", texto: "Su algoritmo, RandomX, está diseñado para los procesadores corrientes y penaliza las máquinas especializadas. Que sea rentable depende de lo que pagues por la luz, y en España rara vez lo es." },
  { frase: "«Como Bitcoin, tiene un máximo de monedas»", veredicto: "falso", texto: "No lo tiene. Desde junio de 2022 se crean 0,6 XMR por bloque, para siempre. Es una emisión pequeña, que en porcentaje baja cada año." },
  { frase: "«Un proyecto llamado Qubic tomó el control de la red»", veredicto: "a-medias", texto: "En 2025 reescribió 18 bloques, y eso es grave. Pero un estudio independiente midió su potencia entre el 23 % y el 34 %: nunca tuvo la mayoría sostenida que anunciaba. Dejó de minar Monero en abril de 2026." },
  { frase: "«Con Monero, Hacienda no se entera»", veredicto: "falso", texto: "La obligación de declarar no depende de que te vean. Y casi siempre se entra y se sale por un sitio que sí te identifica." },
];

const ROTULO: Record<Veredicto, string> = { cierto: "Cierto", falso: "Falso", "a-medias": "A medias" };

export default async function MoneroPage() {
  const d = await datosDeGuia(SLUG);

  return (
    <div className="gbc-wrap">
      <GuideBreadcrumbJsonLd slug={SLUG} />
      <SiteNav {...d.nav} />

      <GuiaIndice slug={SLUG} secciones={SECCIONES} />

      <header className="gbc-hero">
        <h1 className="gbc-hero-title">
          Qué es Monero (XMR)<br />
          <span className="gbc-hero-gold">y qué hay de cierto en lo que se dice</span>
        </h1>
        <p className="gbc-respuesta">
          <SimboloEstudio tipo="estrella" margen className="gbc-respuesta-estrella" retraso={200} />
          <strong><Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>Monero es una criptomoneda diseñada para que nadie pueda ver quién paga, quién cobra ni
          cuánto.</Anotacion></strong> En Bitcoin todo eso es público. En Monero queda oculto por defecto, en todas las
          operaciones. <Anotacion tipo="underline" color="var(--menta)" grosor={2} retraso={1300}>Tenerla es legal en España</Anotacion>, pero en diciembre de 2026 ninguna plataforma autorizada en
          Europa la vende, y desde julio de 2027 lo tendrán prohibido.
        </p>
        <p className="gbc-revisado">Revisada el <strong>8 de diciembre de 2026</strong> · Datos: la red de Monero, su laboratorio de investigación, CoinGecko y la normativa europea</p>
      </header>

      {/* ── 1 ── */}
      <GuiaSeccion
        id="que-es"
        pegatina="/cuaderno/moneda-caja-pegatina.webp"
        n={1}
        color="cielo"
        rotulo="Lo básico"
        titulo="Qué es Monero y qué problema resuelve"
        enUnaLinea="Monero es dinero digital privado por defecto: lo que en Bitcoin puede leer cualquiera, aquí no lo ve nadie."
      >
        <div className="gbc-body">
          <p>
            Monero es una <Termino slug="moneda-de-privacidad">moneda de privacidad</Termino>: una criptomoneda
            hecha para que sus pagos no se puedan leer desde fuera. Su moneda se abrevia XMR.
          </p>
          <p>
            <Anotacion tipo="underline" color="var(--coral)" grosor={2} retraso={300}>Mucha gente cree que Bitcoin es anónimo.</Anotacion> No lo es. Su{" "}
            <Termino slug="blockchain">blockchain</Termino> es <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={900}>un libro abierto</Anotacion>: cualquiera puede consultar
            todas las operaciones de la historia, con su origen, su destino y su importe. Lo único que no
            aparece es tu nombre, y eso dura hasta que alguien une una dirección contigo.
          </p>
          <p>
            Pasa más de lo que parece. Le das tu dirección a alguien para que te pague, y esa persona puede
            ver cuánto tienes y qué haces con ello. Si compraste en un{" "}
            <Termino slug="exchange">exchange</Termino> con tu DNI, el exchange sabe adónde fue cada moneda que
            retiraste.
          </p>
          <p>
            Monero nació en abril de 2014 para cerrar esa ventana. Su nombre significa «moneda» en esperanto.
            No tiene empresa detrás, ni monedas reservadas para sus creadores, y su fundador firmaba con un
            seudónimo. La mantiene un grupo de desarrolladores, su programa es de{" "}
            <Termino slug="codigo-abierto">código abierto</Termino> y se financia con donaciones de su
            comunidad.
          </p>
        </div>

        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Monero en cifras</th><th>8 de diciembre de 2026</th></tr></thead>
            <tbody>
              <tr><td><strong>Puesto por <Termino slug="market-cap">capitalización</Termino></strong></td><td>15.º</td></tr>
              <tr><td><strong>Precio de 1 XMR</strong></td><td>313 € (340 dólares)</td></tr>
              <tr><td><strong>XMR que existen</strong></td><td>18,84 millones, y sin tope</td></tr>
              <tr><td><strong>XMR nuevos al día</strong></td><td>432, un 0,84 % al año</td></tr>
              <tr><td><strong>Operaciones al día</strong></td><td>Unas 30.000</td></tr>
              <tr><td><strong>Comisión típica</strong></td><td>En torno a 1 céntimo de euro</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">
          Precio, puesto y monedas: CoinGecko, 8 de diciembre de 2026. Emisión y comisión: datos de un nodo
          público de la red, el mismo día; el porcentaje anual es nuestro. Operaciones: media de 30 días de
          Coin Metrics.
        </p>
      </GuiaSeccion>

      {/* ── 2 ── */}
      <GuiaSeccion
        id="que-oculta"
        n={2}
        color="lila"
        rotulo="La diferencia, a la vista"
        titulo="Qué ve un observador en Bitcoin y qué ve en Monero"
        enUnaLinea="En Bitcoin un tercero lee quién paga, quién cobra y cuánto; en Monero solo ve que hubo una operación y cuándo."
      >
        <div className="gbc-body">
          <p>
            La forma más rápida de entenderlo es mirar la misma operación en las dos redes. Ana le paga a
            Luis. Un tercero, que no conoce a ninguno, consulta el{" "}
            <Termino slug="explorador-de-bloques">explorador de bloques</Termino>:
          </p>
        </div>

        <Practica titulo="Ana paga a Luis: ¿qué ve un tercero?">
          <GuideMoneroObservador />
        </Practica>

        <div className="gbc-tabla-caja" style={{ marginTop: 26 }}>
          <table className="gbc-tabla">
            <thead><tr><th>Dato</th><th>En Bitcoin</th><th>En Monero</th></tr></thead>
            <tbody>
              <tr><td><strong>Quién paga</strong></td><td>La dirección exacta</td><td>Una de dieciséis posibles</td></tr>
              <tr><td><strong>Quién cobra</strong></td><td>La dirección exacta</td><td>Una dirección de un solo uso</td></tr>
              <tr><td><strong>Cuánto</strong></td><td>La cantidad exacta</td><td>Cifrada</td></tr>
              <tr><td><strong>Saldo y pagos anteriores</strong></td><td>Todos, a la vista</td><td>No se pueden enlazar</td></tr>
              <tr><td><strong>Fecha y comisión</strong></td><td>Visibles</td><td>Visibles</td></tr>
            </tbody>
          </table>
        </div>

        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            La palabra clave es <strong><Anotacion tipo="circle" junta>por defecto</Anotacion></strong>. Otras monedas ofrecen privacidad como una
            opción que se activa: es el caso de Zcash, que explica la <Link href="/guias/zcash">guía de Zcash</Link>.
            Si es opcional, muchos no la usan, y quien la usa destaca. <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={700}>En Monero no se puede desactivar, así que
            todas las operaciones se parecen entre sí.</Anotacion>
          </p>
          <p>
            De ahí sale una propiedad que tiene nombre: <Anotacion tipo="underline" color="var(--azul)" grosor={2} animar={false}><Termino slug="fungibilidad">fungibilidad</Termino></Anotacion>. Significa que una moneda vale
            exactamente lo mismo que otra, porque ninguna arrastra historial. Un billete de 20 euros es
            fungible. Un bitcoin que pasó por una dirección marcada puede ser rechazado por un exchange. Un
            monero, no: nadie sabe por dónde pasó.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── 3 ── */}
      <GuiaSeccion
        id="como-lo-hace"
        pegatina="/cuaderno/corro-patitos-pegatina.webp"
        n={3}
        color="menta"
        rotulo="Por dentro"
        titulo="Cómo funciona Monero: tres técnicas, una para cada dato"
        enUnaLinea="Firmas en anillo, direcciones de un solo uso y cantidades cifradas: la primera es la más débil, y su relevo aún no ha llegado."
      >
        <div className="gbc-body">
          <p>
            Monero no funciona con un único truco. Usa tres técnicas, y cada una tapa una de las tres cosas que
            Bitcoin enseña.
          </p>
        </div>

        <PanelDatos
          color="amarillo"
          icono={<ShieldCheck size={20} strokeWidth={2.6} />}
          rotulo="Qué tapa cada una"
          titulo="Tres datos ocultos, tres técnicas"
        >
          <ol className="xmr-fichas xmr-fichas--tres gbc-pasteles">
            {TECNICAS.map((t, i) => (
              <li key={t.nombre}>
                <span aria-hidden="true">{i + 1}</span>
                <small>Oculta: {t.oculta}</small>
                <h3>{t.nombre}</h3>
                <p>{t.texto}</p>
              </li>
            ))}
          </ol>
        </PanelDatos>
        <p className="gbc-fuente">
          Dieciséis firmantes por operación desde agosto de 2022, y cantidades cifradas obligatorias desde
          septiembre de 2017: tabla de actualizaciones del repositorio oficial de Monero.
        </p>

        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            <Anotacion tipo="underline" color="var(--coral)" grosor={2} retraso={300}>La primera es la más débil de las tres.</Anotacion> Dieciséis candidatos son pocos, y con suficiente
            información de fuera se pueden ir descartando. Ese grupo entre el que te escondes es tu{" "}
            <Termino slug="conjunto-de-anonimato">conjunto de anonimato</Termino>.
          </p>
          <p>
            Por eso el proyecto prepara desde 2024 un cambio de fondo, conocido como FCMP++. Sustituiría el
            grupo de dieciséis por todas las salidas que han existido en la cadena, más de cien millones. Hay
            webs que lo dan por activado. <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>No lo está: el 8 de diciembre de 2026 la red principal sigue en la
            versión de agosto de 2022.</Anotacion>
          </p>
          <p>
            El cambio se prueba en una red de ensayo, cuya última versión es de octubre de 2026, y pasa por
            auditorías externas. No hay fecha oficial. El 2 de diciembre, uno de sus desarrolladores hablaba
            de junio de 2027, y él mismo lo daba por optimista. Será un{" "}
            <Termino slug="hard-fork">hard fork</Termino>: todos los programas tendrán que actualizarse.
          </p>
          <p>
            Hay además una puerta que se abre desde dentro. Cada cartera tiene una{" "}
            <Termino slug="clave-de-visualizacion">clave de visualización</Termino>:{" "}
            <Anotacion tipo="underline" color="var(--azul)" grosor={2} animar={false}>si se la das a alguien, puede ver lo que has recibido, pero no gastarlo</Anotacion>. Sirve para que un
            asesor, un auditor o una administración comprueben tus cuentas. La privacidad de Monero es tuya,
            y tú decides a quién se la levantas.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── Anuncio de media guía ── */}
      <GuiaAnuncio producto="portfolio" variante="compacto" estado={d.estado} />

      {/* ── 4 ── */}
      <GuiaSeccion
        id="rastreable"
        n={4}
        color="amarillo"
        rotulo="La pregunta de siempre"
        titulo="¿Monero es rastreable? Lo que se ha visto de verdad"
        enUnaLinea="Nadie ha enseñado un método que rompa su criptografía: los casos conocidos se apoyan en la conexión, los exchanges y los descuidos."
      >
        <div className="gbc-body">
          <p>
            Monero es, con diferencia, la criptomoneda grande más difícil de seguir. <Anotacion tipo="underline" color="var(--lila)" grosor={2} retraso={200}>«Imposible de rastrear» es
            otra cosa</Anotacion>, y varias policías dicen haberlo conseguido en casos concretos. Esto es lo que se
            sabe:
          </p>
        </div>

        <PanelDatos
          color="lila"
          icono={<Search size={20} strokeWidth={2.6} />}
          rotulo="Las veces que se ha dicho"
          titulo="Cuatro casos, ningún método publicado"
        >
          <ol className="xmr-fichas gbc-pasteles">
            {CASOS.map((c, i) => (
              <li key={c.titulo}>
                <span aria-hidden="true">{i + 1}</span>
                <small>{c.cuando}</small>
                <h3>{c.titulo}</h3>
                <p>{c.texto}</p>
              </li>
            ))}
          </ol>
        </PanelDatos>
        <p className="gbc-fuente">
          Los cuatro casos se conocen por la prensa especializada, que cita a las policías y a los tribunales
          de cada país. Ninguno de los métodos se ha hecho público.
        </p>

        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            Lo que tienen en común es por dónde entran. Ninguno enseña la criptografía rota.{" "}
            <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>La cadena protege; lo que haces alrededor, no.</Anotacion> Los puntos débiles conocidos son tres:
          </p>
          <Llave color="azul" semilla={7}>
          <ul>
            <li><strong>El servidor al que te conectas.</strong> Tu cartera habla con un <Termino slug="nodo">nodo</Termino> de la red. Si no es tuyo, quien lo gestiona ve tu dirección IP y la hora de cada envío.</li>
            <li><strong>La entrada y la salida.</strong> Si compras o vendes en una plataforma que te pide el documento en su proceso de <Termino slug="kyc">KYC</Termino>, ese extremo lleva tu nombre.</li>
            <li><strong>Las cantidades y las horas.</strong> Cambiar una cifra exacta por Monero y volver a cambiarla al rato deja una coincidencia que no depende de la cadena.</li>
          </ul>
          </Llave>
          <p>
            También se ha intentado por la fuerza. En marzo de 2024 alguien inundó la red de operaciones, que
            casi se triplicaron. Un investigador del proyecto calculó que, si el objetivo era descartar
            señuelos, cada operación habría quedado escondida entre unas cinco salidas en vez de dieciséis. Es
            una de las razones por las que FCMP++ corre prisa.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── 5 ── */}
      <GuiaSeccion
        id="moneda"
        pegatina="/cuaderno/portatil-minero-pegatina.webp"
        n={5}
        color="cielo"
        rotulo="La moneda"
        titulo="Cómo se crea XMR: minería para todos y emisión sin fin"
        enUnaLinea="Monero se mina con procesadores corrientes y no tiene tope: salen 432 XMR al día, menos de un 1 % al año."
      >
        <div className="gbc-body">
          <p>
            Monero usa <Termino slug="prueba-de-trabajo">prueba de trabajo</Termino>, como Bitcoin: los{" "}
            <Termino slug="minero">mineros</Termino> compiten con cálculo y quien acierta añade el bloque. Sale
            uno cada dos minutos. Las diferencias están en dos decisiones de diseño.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th></th><th>Bitcoin</th><th>Monero</th></tr></thead>
            <tbody>
              <tr><td><strong>Con qué se mina</strong></td><td><Termino slug="asic">Máquinas especializadas</Termino>, en naves industriales</td><td>Procesadores corrientes: el <Termino slug="algoritmo-de-minado">algoritmo</Termino> RandomX, desde noviembre de 2019</td></tr>
              <tr><td><strong>Cuántas monedas habrá</strong></td><td>21 millones como máximo</td><td><Anotacion tipo="underline" color="var(--lila)" grosor={2} animar={false}>Sin tope</Anotacion>: 0,6 XMR por bloque para siempre, desde junio de 2022</td></tr>
              <tr><td><strong>Cuántas hay</strong></td><td>Cerca de 20 millones</td><td>18,84 millones</td></tr>
              <tr><td><strong>Monedas nuevas al día</strong></td><td>Unas 450 BTC</td><td>432 XMR</td></tr>
              <tr><td><strong>Inflación anual</strong></td><td>En torno al 0,8 %, y bajando hasta cero</td><td>0,84 %, y bajando poco a poco sin llegar a cero</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">
          Emisión de cola desde el bloque 2.641.623, del 9 de junio de 2022, y RandomX desde el 30 de noviembre
          de 2019: datos de la propia cadena y de su repositorio. Monedas en circulación: CoinGecko, 8 de
          diciembre de 2026.
        </p>

        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            <SimboloEstudio tipo="estrella" color="naranja" margen semilla={12} animar={false} />
            Con números: salen 720 bloques al día, a 0,6 XMR cada uno. Son 432 XMR nuevos, unos{" "}
            <strong>135.000 euros diarios</strong> a 313 € la moneda. En un año, 157.680 XMR: una{" "}
            <Termino slug="inflacion">inflación</Termino> del 0,84 %. <Anotacion tipo="underline" color="var(--lila)" grosor={2} retraso={300}>Que no tenga tope no significa que se
            imprima sin control</Anotacion>: la cifra es fija, así que el porcentaje baja cada año.
          </p>
          <p>
            Esa emisión perpetua tiene una razón. Cuando Bitcoin deje de crear monedas, sus mineros vivirán
            solo de las comisiones, y nadie sabe si bastará. <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>Monero optó por garantizar un pago mínimo para
            siempre.</Anotacion>
          </p>
          <p>
            Lo de minar con cualquier ordenador también tiene su cruz. Como no hacen falta máquinas caras, la
            potencia de la red es modesta, y reunirla no es imposible. La seguridad de una red así depende de
            que nadie junte más de la mitad del <Termino slug="hash-rate">hash rate</Termino>: es lo que se
            llama un <Termino slug="ataque-del-51">ataque del 51 %</Termino>.
          </p>
          <p>
            En agosto de 2025, un proyecto llamado Qubic anunció que lo había logrado. El 14 de septiembre
            reescribió 18 bloques, más de media hora de historial, y dejó sin efecto algo más de cien
            operaciones. Kraken llegó a pausar los depósitos. Un estudio independiente midió después su
            potencia: <Anotacion tipo="underline" color="var(--menta)" grosor={2} animar={false}>entre el 23 % y el 34 %, sin mayoría sostenida</Anotacion>.
          </p>
          <p>
            Qubic dejó de minar Monero en abril de 2026. Las defensas que se propusieron entonces siguen en
            debate, sin activar. Hoy la potencia se reparte así, y ningún grupo pasa del 30 %:
          </p>
        </div>

        <PanelDatos
          color="menta"
          icono={<Pickaxe size={20} strokeWidth={2.6} />}
          rotulo="Quién mina Monero"
          titulo="Seis grupos suman más del 90 %; ninguno, la mitad"
        >
          <ul className="xmr-barras gbc-pasteles">
            {POOLS.map((p) => (
              <li key={p.nombre}>
                <span className="xmr-barra-nombre">{p.nombre}</span>
                <span className="xmr-barra" aria-hidden="true"><i style={{ width: `${p.ancho}%` }} /></span>
                <strong>{p.cifra}</strong>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <p className="gbc-fuente">
          Reparto entre grupos de minería: xmrstats.com y xmrlist.com, 8 de diciembre de 2026. Los 18 bloques:
          registro de incidencias del repositorio de Monero, septiembre de 2025. Estudio sobre Qubic:
          publicado en arXiv en diciembre de 2025.
        </p>
      </GuiaSeccion>

      {/* ── 6 ── */}
      <GuiaSeccion
        id="como-se-consigue"
        n={6}
        color="lila"
        rotulo="Cómo hacerlo bien"
        titulo="Cómo se compra y se usa Monero hoy, paso a paso"
        enUnaLinea="Hoy Monero no se compra con euros en una plataforma autorizada: se cambia por otra criptomoneda, y cada vía tiene su coste."
      >
        <div className="gbc-body">
          <p>
            Comprar Monero ya no es como comprar bitcoin. <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>El 8 de diciembre de 2026 no hemos encontrado ninguna
            plataforma autorizada en Europa que la venda.</Anotacion> Miramos una a una Coinbase, Bitstamp, OKX,
            Bitvavo, Bitpanda, Bit2Me, Bybit, Crypto.com y KuCoin: ninguna tiene XMR. Kraken sí, pero no para
            clientes europeos.
          </p>
          <p>
            Lo que queda es un rodeo: comprar otra criptomoneda y cambiarla por XMR desde tu propia{" "}
            <Termino slug="wallet">cartera</Termino>. Guardarla tú es{" "}
            <Termino slug="autocustodia">autocustodia</Termino>, y aquí no es una opción: es la única forma.
          </p>
        </div>

        <PanelDatos
          color="cielo"
          icono={<Footprints size={20} strokeWidth={2.6} />}
          rotulo="Paso a paso"
          titulo="De tus euros a XMR, en cinco pasos"
        >
          <ol className="xmr-fichas gbc-pasteles">
            {PASOS.map((p, i) => (
              <li key={p.titulo}>
                <span aria-hidden="true">{i + 1}</span>
                <h3>{p.titulo}</h3>
                <p>{p.texto}</p>
              </li>
            ))}
          </ol>
        </PanelDatos>

        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            Las palabras del primer paso son tu <Termino slug="seed-phrase">frase semilla</Termino>: quien las
            tenga, tiene tus XMR. El cuarto paso es el delicado, y hay tres formas de darlo:
          </p>
        </div>

        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Vía</th><th>Cómo funciona</th><th>Lo que cuesta y lo que arriesgas</th></tr></thead>
            <tbody>
              <tr><td><strong>Servicio de cambio rápido</strong></td><td>Envías una criptomoneda y te devuelven XMR en minutos</td><td>Entre el 0,5 % y el 2 %. Custodia tu dinero durante el cambio y puede retenerlo para pedirte datos</td></tr>
              <tr><td><strong>Intercambio atómico</strong></td><td>Cambias bitcoin por XMR con otra persona; el programa garantiza que o se hacen los dos envíos o ninguno</td><td>Sin intermediario, pero con un sobreprecio que ronda el 3 % y poca oferta</td></tr>
              <tr><td><strong>Mercado entre particulares</strong></td><td>Un <Termino slug="dex">exchange descentralizado</Termino> como Haveno pone en contacto a comprador y vendedor</td><td>En torno al 1 %. En 2026 sufrió dos ataques, con pérdidas de unos 8.500 XMR</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">
          Plataformas: sus listados públicos y el registro europeo de proveedores autorizados, 8 de diciembre
          de 2026. Costes de cada vía y ataques a Haveno: webs especializadas en Monero, de septiembre a
          diciembre de 2026; son orientativos y cambian.
        </p>

        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            <strong>Para usarla.</strong> Un pago cuesta en torno a un céntimo de euro y entra en unos dos
            minutos. Lo que recibes queda bloqueado diez bloques, unos veinte minutos, antes de poder
            gastarlo. Para la mejor privacidad, tu cartera debería conectarse a un nodo tuyo y no a uno ajeno.
          </p>
          <p>
            <strong>Y para volver a euros.</strong> El camino es el mismo al revés: XMR por otra
            criptomoneda, y esa por euros en una plataforma. <Anotacion tipo="underline" color="var(--coral)" grosor={2} animar={false}>Si la compras, piensa primero por dónde vas a
            salir.</Anotacion>
          </p>
        </div>
      </GuiaSeccion>

      {/* ── 7 ── */}
      <GuiaSeccion
        id="espana"
        n={7}
        color="menta"
        rotulo="Si declaras en España"
        titulo="Monero desde España: si es legal y qué pide Hacienda"
        enUnaLinea="Tener Monero es legal; cambiar otra criptomoneda por XMR ya es una venta, y el historial tienes que guardarlo tú."
      >
        <div className="gbc-body">
          <p>
            <SimboloEstudio tipo="check" color="menta" margen semilla={6} retraso={200} />
            <Anotacion tipo="underline" color="var(--menta)" grosor={2} retraso={300}>Sí, Monero es legal en España: ninguna ley española ni europea prohíbe a un particular tenerla.</Anotacion> Lo
            que la regulación ha cerrado no es la moneda: son las puertas de entrada y de salida, es decir,
            las empresas.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Cuándo</th><th>Qué pasó</th><th>Qué supone para ti</th></tr></thead>
            <tbody>
              <tr><td><strong>Febrero de 2024</strong></td><td>Binance retira Monero en todo el mundo</td><td>Se va el mercado con más <Termino slug="volumen">volumen</Termino>; el precio cae un 36 % en un día</td></tr>
              <tr><td><strong>Octubre de 2024</strong></td><td>Kraken deja de ofrecerla en el Espacio Económico Europeo</td><td>Se va la principal plataforma regulada que la vendía en euros</td></tr>
              <tr><td><strong>Noviembre de 2026</strong></td><td>MEXC y KuCoin la retiran con dos semanas de diferencia</td><td>Menos sitios donde cambiarla, también fuera de Europa</td></tr>
              <tr><td><strong><Anotacion tipo="box" color="var(--lila)" grosor={2} relleno={[1, 4]} animar={false}>10 de julio de 2027</Anotacion></strong></td><td>Empieza a aplicarse el reglamento europeo contra el blanqueo</td><td>Ningún banco ni plataforma de la UE podrá operar con monedas de anonimato</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">
          Retiradas: avisos oficiales de Binance, Kraken, MEXC y KuCoin. Caída del 6 de febrero de 2024: de
          165 a 105 dólares, en Bitfinex. Cuarta fila: artículos 79 y 90 del Reglamento (UE) 2024/1624.
        </p>
        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            Conviene leer bien a quién obliga esa norma. <Anotacion tipo="underline" color="var(--lila)" grosor={2} animar={false}>Obliga a las empresas: plataformas, custodios, bancos.</Anotacion>{" "}
            No convierte en delito que tú tengas XMR en una cartera propia, ni que se lo envíes a otra
            persona. En la práctica, casi todo su efecto ya ha llegado: las plataformas se fueron antes de la
            fecha.
          </p>
          <p>
            <strong>Y Hacienda.</strong> El error más caro con Monero no es técnico.{" "}
            <Anotacion tipo="underline" error color="var(--coral)" grosor={2.5} iteraciones={1} retraso={300}>Es creer que, como no se ve, no se declara.</Anotacion> La ley no distingue entre monedas públicas y
            privadas, y no hay ninguna consulta de la Dirección General de Tributos sobre monedas de
            privacidad: se aplica el criterio general.
          </p>
        </div>

        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Lo que haces</th><th>Lo que ve Hacienda</th></tr></thead>
            <tbody>
              <tr><td><strong>Cambias bitcoin por XMR</strong></td><td>Una <Termino slug="permuta">permuta</Termino>: has vendido el bitcoin, con su <Termino slug="ganancia-patrimonial">ganancia o pérdida</Termino></td></tr>
              <tr><td><strong>Cambias XMR por otra criptomoneda o por euros</strong></td><td>Otra ganancia o pérdida, calculada con el método <Termino slug="fifo">FIFO</Termino></td></tr>
              <tr><td><strong>Pagas algo con XMR</strong></td><td>Lo mismo: entregar la moneda es transmitirla</td></tr>
              <tr><td><strong>Guardas XMR en tu propia cartera</strong></td><td>No cuenta para el <Termino slug="modelo-721">modelo 721</Termino>, que solo mira lo que te guarda una plataforma extranjera</td></tr>
            </tbody>
          </table>
        </div>

        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            La primera fila es la que casi nadie espera. Como hoy Monero se consigue cambiando otra
            criptomoneda, <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>el propio hecho de comprarla ya genera una operación que declarar</Anotacion>. Un ejemplo:
            compraste bitcoin por 500 € y, cuando vale 626 €, lo cambias por 2 XMR. Has ganado 126 €, y al
            19 % del primer tramo del ahorro son unos 24 €. Tus 2 XMR quedan apuntados con un coste de 626 €.
          </p>
          <p>
            <Anotacion tipo="underline" color="var(--coral)" grosor={2} animar={false}>Aquí la privacidad juega en tu contra.</Anotacion> Con Bitcoin puedes demostrar tu historial con la propia
            cadena. Con Monero tienes que haberlo guardado tú. Sin ese registro no puedes calcular tu
            ganancia ni justificar el origen del dinero ante un banco.
          </p>
        </div>

        <Postit color="amarillo" giro={-1.5}>
          <SimboloEstudio tipo="nb" color="naranja" className="postit-esquina" retraso={400} />
          <div className="postit-titulo">Lo que conviene guardar desde el primer día</div>
          <div className="postit-cuerpo">
            <p><Anotacion tipo="underline" color="var(--menta)" grosor={2} animar={false}>Justificante de cada cambio, con fecha y valor en euros.</Anotacion> Y las claves de
            visualización de tus carteras, que permiten probar lo recibido si te lo piden. El método de
            cálculo está en la guía de{" "}
            <Link href="/guias/fiscalidad-cripto-espana">fiscalidad de las criptomonedas en España</Link>.</p>
          </div>
        </Postit>
        <p className="gbc-fuente">
          Permuta: consulta V0999-18 de la Dirección General de Tributos. El ejemplo es nuestro.
        </p>
      </GuiaSeccion>

      {/* ── 8 ── */}
      <GuiaSeccion
        id="afirmaciones"
        n={8}
        color="cielo"
        rotulo="Lo que se dice"
        titulo="Seis cosas que se dicen de Monero, y cuáles son verdad"
        enUnaLinea="Ni es solo de delincuentes ni es ilegal tenerla; tampoco tiene tope de monedas, ni te esconde de Hacienda."
      >
        <div className="gbc-body">
          <p><SimboloEstudio tipo="flecha" color="azul" margen giro={40} semilla={5} animar={false} />Pocas criptomonedas arrastran tantas frases hechas, a favor y en contra. Aquí van las seis más repetidas.</p>
        </div>
        <PanelDatos
          color="coral"
          icono={<Lightbulb size={20} strokeWidth={2.6} />}
          rotulo="Lo que se oye, y lo que pasa"
          titulo="Una es cierta, una a medias y cuatro son falsas"
        >
          <ul className="xmr-afirmaciones gbc-pasteles">
            {AFIRMACIONES.map((a) => (
              <li key={a.frase}>
                <div className="xmr-afirmacion-cab">
                  <p className="xmr-afirmacion-frase">{a.frase}</p>
                  <span className={`xmr-veredicto xmr-veredicto--${a.veredicto}`}>{ROTULO[a.veredicto]}</span>
                </div>
                <p>{a.texto}</p>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <p className="gbc-fuente">
          Dinero ilícito en <Termino slug="stablecoin">stablecoins</Termino>: informe de Chainalysis sobre delitos con criptomonedas, enero
          de 2026, con datos de 2025. Mercados de la internet oscura: informe de TRM Labs citado por la prensa
          en febrero de 2026.
        </p>
      </GuiaSeccion>

      {/* ── 9 ── */}
      <GuiaSeccion
        id="riesgos"
        n={9}
        color="coral"
        rotulo="Lo que puede salir mal"
        titulo="Los riesgos de Monero y de XMR"
        enUnaLinea="Cada vez hay menos sitios donde cambiarla, su red ya fue reorganizada una vez y XMR vale un 57 % menos que en enero."
      >
        <div className="gbc-body">
          <p>
            Los riesgos de Monero son de dos tipos: los de la red, que afectan a quien la usa, y los de la
            moneda, que afectan a quien compra XMR.
          </p>
          <Llave color="azul" semilla={9}>
          <ul>
            <li><strong>La salida se estrecha.</strong> Cada plataforma que la retira reduce la <Termino slug="liquidez">liquidez</Termino>. El 8 de diciembre de 2026 se negociaban unos 40 millones de dólares al día: <Anotacion tipo="underline" color="var(--coral)" grosor={2} retraso={300}>dieciséis veces menos que Zcash</Anotacion>.</li>
            <li><strong>Las vías que quedan tienen su propio riesgo.</strong> Un servicio de cambio puede retener tu dinero, y los mercados entre particulares han sufrido ataques.</li>
            <li><strong>La regulación puede ir a más.</strong> Hoy obliga a las empresas. Nada garantiza que se quede ahí.</li>
            <li><strong>Su red ya ha sido reorganizada.</strong> Lo de 2025 demostró que su potencia de minado no es inalcanzable, y las defensas propuestas no se han activado.</li>
            <li><strong>Un fallo oculto sería difícil de ver.</strong> Como las cantidades van cifradas, un error que permitiera crear monedas podría tardar en detectarse. En 2017 el proyecto corrigió uno así antes de que nadie lo usara en Monero.</li>
            <li><strong><Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} animar={false}>La privacidad no es total.</Anotacion></strong> Tu conexión, el servidor al que te conectas y lo que haces antes y después dejan rastro.</li>
            <li><strong>El precio.</strong> Su <Termino slug="volatilidad">volatilidad</Termino> es la de cualquier criptomoneda, agravada por un mercado pequeño. XMR marcó su <Termino slug="ath">máximo histórico</Termino>, 798 dólares, el 14 de enero de 2026. El 8 de diciembre valía 340: <Anotacion tipo="circle" junta animar={false}>un 57 % menos</Anotacion>.</li>
          </ul>
          </Llave>
          <p>
            Sobre esa última caída: en los treinta días anteriores XMR perdió un 44 %, pero bitcoin perdió un
            37 % en el mismo plazo. La mayor parte fue del mercado entero, y las retiradas de MEXC y KuCoin
            pusieron el resto.
          </p>
        </div>
        <p className="gbc-fuente">
          Precio, máximo y volumen negociado: CoinGecko, 8 de diciembre de 2026. Fallo de 2017: aviso del
          propio proyecto, mayo de 2017.
        </p>
        <DisclaimerRiesgo variante="general" />
      </GuiaSeccion>

      {/* ── 10 ── */}
      <GuiaSeccion
        id="preguntas"
        n={10}
        color="lila"
        rotulo="Dudas sueltas"
        titulo="Preguntas frecuentes sobre Monero y XMR"
      >
        <div className="gbc-body xmr-preguntas">
          <h3>¿Monero es anónima al 100 %?</h3>
          <p>
            No. Su cadena oculta quién paga, quién cobra y cuánto, pero tu conexión, la plataforma por la que
            entras o sales y tus propios descuidos pueden delatarte. Es muy privada, no invisible.
          </p>
          <h3>¿Por qué Binance y Kraken retiraron Monero?</h3>
          <p>
            Por la regulación. Una plataforma tiene que poder identificar el origen y el destino del dinero de
            sus clientes, y con Monero no puede. Binance la retiró en todo el mundo en febrero de 2024, y
            Kraken, en Europa, en octubre de ese año.
          </p>
          <h3>¿Cuántos Monero hay?</h3>
          <p>
            En diciembre de 2026, 18,84 millones. No hay un máximo: cada día se crean 432 XMR, y así seguirá.
            Eso hoy es un 0,84 % al año, y el porcentaje baja con el tiempo.
          </p>
          <h3>¿Se puede minar Monero con un PC?</h3>
          <p>
            Sí. Su algoritmo está pensado para procesadores normales. Otra cosa es que compense: con el precio
            de la luz en España, lo habitual es gastar más en electricidad de lo que se gana.
          </p>
          <h3>¿Qué cartera se usa para Monero?</h3>
          <p>
            La oficial es Monero GUI, para ordenador. La web del proyecto lista también Cake Wallet, Feather y
            Monerujo, entre otras, y admite los dispositivos de Ledger y de Trezor como{" "}
            <Termino slug="cold-wallet">cartera fría</Termino>.
          </p>
          <h3>¿Monero resiste a los ordenadores cuánticos?</h3>
          <p>
            Todavía no. El 5 de diciembre de 2026 uno de sus investigadores publicó una hoja de ruta en tres
            etapas, sin fechas, que acaba en un protocolo resistente. El problema de fondo lo explica la guía
            de <Link href="/guias/computacion-cuantica-bitcoin">computación cuántica y Bitcoin</Link>.
          </p>
          <h3>¿Monero o Zcash?</h3>
          <p>
            Monero es privada siempre, y por eso ha salido de casi todas las plataformas. Zcash deja elegir,
            lo que le permite seguir cotizando en euros, a cambio de que menos de un tercio de sus monedas
            esté protegido. Son dos respuestas distintas al mismo problema.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── Anuncio final ── */}
      <GuiaAnuncio producto="cursos" estado={d.estado} />

      {/* ── QUIZ ── */}
      <section id="quiz" className="gbc-section">
        <div className="gbc-gc">
          <h2 className="sr-only">Comprueba lo que sabes de Monero</h2>
          {d.isRegistered ? <GuideMoneroQuiz /> : <GuideQuizCuenta slug={SLUG} />}
        </div>
      </section>

      <GuiaFinal slug={SLUG}>
        <GuideInteractions {...d.interacciones} />
      </GuiaFinal>

      <Footer />
    </div>
  );
}
