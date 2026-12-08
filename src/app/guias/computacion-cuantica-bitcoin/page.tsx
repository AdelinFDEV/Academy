import type { Metadata } from "next";
import { CalendarDays, Footprints } from "lucide-react";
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
import GuiaCita from "@/components/guias/GuiaCita";
import Anotacion from "@/components/cuaderno/Anotacion";
import Postit from "@/components/cuaderno/Postit";
import SimboloEstudio, { Llave } from "@/components/cuaderno/SimboloEstudio";
import { datosDeGuia } from "@/lib/guiaDatos";
import GuideCuanticaDireccion from "./GuideCuanticaDireccion";
import GuideCuanticaQuiz from "./GuideCuanticaQuiz";
import "./computacion-cuantica-bitcoin.css";

/**
 * Guía «Computación cuántica y Bitcoin» (06-12-2026).
 * Consulta objetivo: «computación cuántica bitcoin».
 *
 * Nace del aviso de la NSA del 2 de diciembre de 2026 y del pánico de esa
 * semana, pero está escrita para durar: qué puede romper un ordenador cuántico
 * y qué no, cómo se robaría un bitcoin, qué direcciones están expuestas y qué
 * hace cada red. Lo que tiene y las demás no: la cronología separando hecho de
 * rumor, la prueba de qué dirección está expuesta, el calendario de cada red,
 * las capturas de las fuentes y lo que mira Hacienda si mueves o vendes.
 *
 * La hoja de datos, con cada fuente y lo que NO se pudo confirmar, está en
 * `informes/guia-computacion-cuantica-bitcoin-hoja-de-datos.md`.
 *
 * LO QUE CADUCA, y de dónde sale cada cifra (leído el 5 y 6-12-2026):
 *  · Precio de Bitcoin y subidas de QRL, QANX y QTC: CoinGecko.
 *  · Aviso y declaración conjunta: nsa.gov (capturas en public/capturas/).
 *  · Cúbits necesarios y bitcoin expuestos: Google Quantum AI, 31-3-2026.
 *  · Borradores de Bitcoin: declaración del 3-12-2026 (stacker.news) y el
 *    repositorio de BIP. A partir de febrero de 2027 hay que mirar si salieron.
 *  · Solana y XRP: sus anuncios del 3-12-2026. Solana vence el 31-3-2027.
 * Al revisarla se cambian también la pregunta 3 del quiz y, si cambia qué
 * direcciones están expuestas, CASOS en GuideCuanticaDireccion.
 */
export const metadata: Metadata = {
  alternates: { canonical: "/guias/computacion-cuantica-bitcoin" },
  title: "Computación cuántica y Bitcoin: ¿peligro real?",
  description:
    "Qué puede romper la computación cuántica en Bitcoin y qué no: el aviso de la NSA, qué direcciones están expuestas, las fechas de cada red y qué hacer tú hoy.",
  openGraph: {
    title: "Computación cuántica y Bitcoin: ¿puede romper su criptografía?",
    description:
      "El aviso de la NSA de diciembre de 2026 separando hecho de rumor, cómo se robaría un bitcoin, qué direcciones están expuestas y qué prepara cada red. Con quiz y logro.",
    type: "article",
  },
};

const SLUG = "computacion-cuantica-bitcoin";

const SECCIONES = [
  { id: "que-paso", label: "Qué pasó" },
  { id: "que-es", label: "Qué es" },
  { id: "que-protege", label: "Qué protege a Bitcoin" },
  { id: "robo", label: "Cómo sería el robo" },
  { id: "cuando", label: "Cuándo" },
  { id: "redes", label: "Qué hace cada red" },
  { id: "poscuanticas", label: "Criptos poscuánticas" },
  { id: "que-hacer", label: "Qué hacer tú" },
  { id: "riesgos", label: "Riesgos" },
  { id: "preguntas", label: "Preguntas" },
  { id: "quiz", label: "Quiz" },
];

/** La semana del aviso. Cada línea, con su fuente en la hoja de datos. */
const DIAS = [
  {
    dia: "Lun 30 nov",
    titulo: "Un ataque teórico, y no contra Bitcoin",
    texto: "Anthropic publica un trabajo matemático con un ataque teórico a varios de los cifrados poscuánticos nuevos. Necesita un ordenador cuántico que no existe, y no toca ni RSA ni Bitcoin.",
  },
  {
    dia: "Mié 2 dic",
    titulo: "El aviso de la NSA",
    texto: "La agencia pide a los sistemas de seguridad nacional de Estados Unidos acelerar el paso a la criptografía poscuántica. No dice que nada esté roto ni nombra Bitcoin.",
  },
  {
    dia: "Jue 3 dic",
    titulo: "Pánico, desmentidos y fechas",
    texto: "Bitcoin cae hasta un 13,7 % dentro del día. El Financial Times publica que los hallazgos no comprometen RSA-2048. Nueve colaboradores de Bitcoin, Solana y Ripple anuncian plazos.",
  },
  {
    dia: "Sáb 5 dic",
    titulo: "El mínimo",
    texto: "Bitcoin toca los 41.334 dólares: un 31 % menos que tres días antes, sin que nadie haya enseñado un solo ataque que funcione.",
  },
];

/** Qué hacer, en orden. Nada de esto depende de que el ordenador cuántico llegue. */
const PASOS = [
  { titulo: "No vendas por un titular", texto: "Ningún comunicado dice que Bitcoin esté roto. Vender con una caída del 31 % convierte un susto en una pérdida real." },
  { titulo: "Mira cómo empieza tu dirección", texto: "Las que empiezan por bc1q, por 1 o por 3 esconden la clave pública hasta que gastas. Las bc1p (Taproot) la enseñan desde el principio." },
  { titulo: "No reutilices direcciones", texto: "Al gastar desde una dirección, su clave pública queda publicada para siempre. Lo que vuelvas a recibir ahí ya no está escondido. Tu cartera te da una nueva cada vez: úsala." },
  { titulo: "Mantén la cartera al día", texto: "Cuando Bitcoin apruebe direcciones resistentes, mudarte será una actualización de la cartera y un envío a ti mismo. Con una cartera abandonada no podrás." },
  { titulo: "Desconfía de quien te meta prisa", texto: "Nadie legítimo te va a pedir tus 12 o 24 palabras para «migrar a una dirección cuántica». Quien lo haga quiere robarte hoy, sin esperar a ningún ordenador." },
];

export default async function ComputacionCuanticaBitcoinPage() {
  const d = await datosDeGuia(SLUG);

  return (
    <div className="gbc-wrap">
      <GuideBreadcrumbJsonLd slug={SLUG} />
      <SiteNav {...d.nav} />

      <GuiaIndice slug={SLUG} secciones={SECCIONES} />

      <header className="gbc-hero">
        <h1 className="gbc-hero-title">
          Computación cuántica y Bitcoin:<br />
          <span className="gbc-hero-gold">¿puede romper su criptografía?</span>
        </h1>
        <p className="gbc-respuesta">
          <SimboloEstudio tipo="estrella" margen className="gbc-respuesta-estrella" retraso={200} />
          <strong><Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>Hoy no: ningún ordenador cuántico puede romper la criptografía de Bitcoin</Anotacion></strong>,
          y en diciembre de 2026 nadie ha enseñado un ataque que funcione. La amenaza de la computación cuántica
          es real, pero a años vista. Una máquina con cientos de miles de cúbits podría{" "}
          <Anotacion tipo="underline" color="var(--azul)" grosor={2} retraso={1300}>sacar una clave privada a partir de su clave pública</Anotacion>,
          y unos 6,9 millones de bitcoin ya tienen la suya a la vista. Bitcoin, Solana y XRP han puesto fecha a
          sus defensas.
        </p>
        <p className="gbc-revisado">Revisada el <strong>6 de diciembre de 2026</strong> · Datos: NSA, Google Quantum AI, CoinGecko y los anuncios de cada red</p>
      </header>

      {/* ── 1 ── */}
      <GuiaSeccion
        id="que-paso"
        n={1}
        color="cielo"
        rotulo="Lo que pasó de verdad"
        titulo="Qué pasó en diciembre de 2026 con la NSA y Bitcoin"
        enUnaLinea="La NSA pidió acelerar la criptografía poscuántica sin decir que nada estuviera roto, y Bitcoin cayó un 31 % en tres días."
      >
        <div className="gbc-body">
          <p>
            El 2 de diciembre de 2026, la NSA, la agencia de seguridad de Estados Unidos, pidió{" "}
            <Anotacion tipo="underline" color="var(--azul)" grosor={2} retraso={300}>acelerar el paso a la{" "}
            <Termino slug="criptografia-poscuantica">criptografía poscuántica</Termino></Anotacion>. El mercado lo leyó como
            «la computación cuántica ha roto <Termino slug="bitcoin">Bitcoin</Termino>», y no es lo que dice.
          </p>
          <p>
            La nota explica que varias empresas de inteligencia artificial habían comunicado al gobierno
            descubrimientos que afectan a la seguridad de «algunos sistemas criptográficos en uso». Va dirigida
            a los sistemas de seguridad nacional. <strong>No dice qué se ha descubierto, no dice que nada esté
            roto y no nombra Bitcoin.</strong>
          </p>
        </div>

        <GuiaCaptura archivo="/capturas/computacion-cuantica-bitcoin/aviso-nsa.webp">
          La nota de prensa de la NSA. El titular habla de los sistemas de seguridad nacional, y el segundo
          párrafo, de descubrimientos que afectan a «algunos» sistemas criptográficos.
        </GuiaCaptura>

        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            Ese mismo día, la NSA firmó una declaración con otras dos agencias: la oficina de ciberseguridad
            de la Casa Blanca (ONCD) y la agencia de ciberseguridad civil (CISA). En ella dicen que esos avances{" "}
            <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={600}>«no suponen una amenaza inmediata y generalizada»</Anotacion> para
            la criptografía actual. Esa frase casi no salió en los titulares. Así fue la semana:
          </p>
        </div>

        <PanelDatos
          color="lila"
          icono={<CalendarDays size={20} strokeWidth={2.6} />}
          rotulo="La semana del aviso"
          titulo="Del trabajo teórico al mínimo de Bitcoin, en cinco días"
        >
          <ol className="cq-dias gbc-pasteles">
            {DIAS.map((x) => (
              <li key={x.dia}>
                <span className="cq-dia-fecha">{x.dia}</span>
                <h3>{x.titulo}</h3>
                <p>{x.texto}</p>
              </li>
            ))}
          </ol>
        </PanelDatos>

        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Momento</th><th>Precio de 1 bitcoin</th><th>Frente al día del aviso</th></tr></thead>
            <tbody>
              <tr><td><strong>Miércoles 2, a mediodía</strong></td><td>59.968 $</td><td>—</td></tr>
              <tr><td><strong>Jueves 3, mínimo del día</strong></td><td>51.289 $</td><td>−14 %</td></tr>
              <tr><td><strong>Sábado 5, mínimo de la semana</strong></td><td>41.334 $</td><td>−31 %</td></tr>
              <tr><td><strong>Sábado 5, por la noche</strong></td><td>43.266 $</td><td>−28 %</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">
          Precios en dólares, datos por horas de CoinGecko en horario UTC, leídos el 5 de diciembre de 2026.
          Cronología: nota de la NSA y declaración conjunta del 2 de diciembre, Financial Times y The New York
          Times del 3 de diciembre.
        </p>

        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            Dicho con dinero: quien tenía 1.000 dólares en bitcoin el miércoles tenía 689 el sábado a
            mediodía. <Anotacion tipo="underline" color="var(--coral)" grosor={2} animar={false}>Esa caída la provocó el miedo, no un ataque.</Anotacion> El
            jueves, el Financial Times publicó, citando a dos personas al tanto, que los hallazgos de OpenAI y
            de Anthropic no comprometen <Termino slug="rsa">RSA</Termino>-2048, el cifrado más usado en
            internet. Y Bitcoin ni siquiera usa RSA.
          </p>
          <p>
            Queda una parte que nadie ha aclarado. Las empresas no han publicado qué encontraron, y The New
            York Times contó, con fuentes anónimas, que la NSA les pidió limitar esa investigación a un equipo
            pequeño coordinado con la agencia. Mientras eso siga en secreto, nadie de fuera puede valorarlo.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── 2 ── */}
      <GuiaSeccion
        id="que-es"
        n={2}
        color="lila"
        rotulo="Lo básico"
        titulo="Qué es la computación cuántica y por qué amenaza a la criptografía"
        enUnaLinea="Un ordenador cuántico no es más rápido en todo: gana en problemas muy concretos, y uno de ellos sostiene las firmas de Bitcoin."
      >
        <div className="gbc-body">
          <p>
            La <Termino slug="computacion-cuantica">computación cuántica</Termino> es una forma distinta de calcular:{" "}
            <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>no hace más deprisa lo mismo que tu ordenador, resuelve de otra manera unos pocos problemas concretos.</Anotacion>{" "}
            Para ver una película o llevar una hoja de cálculo no sirve de nada.
          </p>
          <p>
            Un ordenador normal trabaja con bits, que valen 0 o 1. Uno cuántico trabaja con{" "}
            <Termino slug="cubit">cúbits</Termino>, que pueden estar en una mezcla de los dos valores a la vez
            mientras dura el cálculo. Bien aprovechado, eso permite explorar muchísimas combinaciones de un
            golpe. Mal aprovechado, solo da ruido: los cúbits son frágiles y se equivocan mucho.
          </p>
          <p>
            La criptografía que protege internet y las criptomonedas se apoya en operaciones fáciles de hacer
            y casi imposibles de deshacer. Multiplicar dos números enormes es fácil; averiguar cuáles eran a
            partir del resultado llevaría a un ordenador normal más tiempo del que tiene el universo.
          </p>
          <p>
            En 1994, el matemático Peter Shor demostró que un ordenador cuántico lo bastante grande sí puede
            deshacer esas operaciones en un tiempo razonable. Es el{" "}
            <Termino slug="algoritmo-de-shor">algoritmo de Shor</Termino>, y{" "}
            <Anotacion tipo="underline" color="var(--lila)" grosor={2} animar={false}>es la razón de toda esta preocupación</Anotacion>: desde
            entonces se sabe cómo hacerlo con computación cuántica, y lo que falta es la máquina.
          </p>
        </div>

        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th></th><th>Ordenador normal</th><th>Ordenador cuántico</th></tr></thead>
            <tbody>
              <tr><td><strong>Unidad</strong></td><td>Bit: 0 o 1</td><td>Cúbit: una mezcla de 0 y 1 mientras calcula</td></tr>
              <tr><td><strong>En qué gana</strong></td><td>En casi todo lo cotidiano</td><td>En unos pocos problemas matemáticos</td></tr>
              <tr><td><strong>Su punto débil</strong></td><td>Hay problemas que no acaba nunca</td><td>Los cúbits fallan y hay que corregirlos</td></tr>
              <tr><td><strong>Frente a las firmas de Bitcoin</strong></td><td>No puede con ellas</td><td>Podría, si llega a tener el tamaño suficiente</td></tr>
            </tbody>
          </table>
        </div>
      </GuiaSeccion>

      {/* ── 3 ── */}
      <GuiaSeccion
        id="que-protege"
        n={3}
        color="menta"
        rotulo="Por dentro"
        titulo="Qué protege a Bitcoin: firmas y huellas, no RSA"
        enUnaLinea="Bitcoin se apoya en dos piezas: las firmas de curva elíptica, vulnerables a un ordenador cuántico, y las funciones hash, que aguantan."
      >
        <div className="gbc-body">
          <p>
            Bitcoin no usa RSA. Se apoya en dos piezas distintas, y{" "}
            <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>la computación cuántica solo amenaza de verdad a una de ellas</Anotacion>.
            Por eso un titular de «han roto RSA» no es un titular sobre Bitcoin.
          </p>
          <Llave color="azul" semilla={5}>
          <ul>
            <li>
              <strong>La firma.</strong> Para gastar unas monedas tienes que demostrar que tienes su{" "}
              <Termino slug="clave-privada">clave privada</Termino>, sin enseñarla. Eso es una{" "}
              <Termino slug="firma-digital">firma digital</Termino>. Bitcoin las hace con una{" "}
              <Termino slug="curva-eliptica">curva elíptica</Termino> llamada secp256k1.
            </li>
            <li>
              <strong>La huella.</strong> Una <Termino slug="funcion-hash">función hash</Termino> convierte
              cualquier dato en una huella de tamaño fijo que no se puede deshacer. Bitcoin la usa para enlazar
              los bloques, para la <Termino slug="prueba-de-trabajo">minería</Termino> y para crear tus direcciones.
            </li>
          </ul>
          </Llave>
          <p>
            El algoritmo de Shor ataca a la primera: con la <Termino slug="clave-publica">clave pública</Termino> delante,
            un ordenador cuántico grande podría calcular la privada. A la segunda apenas le afecta. El mejor
            ataque cuántico conocido contra una huella, el algoritmo de Grover, solo reduce su seguridad a la
            mitad de bits: de 256 a 128, que sigue estando fuera del alcance de cualquier máquina.
          </p>
        </div>

        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Pieza</th><th>Para qué sirve en Bitcoin</th><th>Frente a la computación cuántica</th></tr></thead>
            <tbody>
              <tr><td><strong>Firma de curva elíptica</strong></td><td>Demostrar que las monedas son tuyas</td><td>Vulnerable, si la clave pública está a la vista</td></tr>
              <tr><td><strong>Función hash (SHA-256)</strong></td><td>Direcciones, bloques y minería</td><td>Aguanta: pierde la mitad de los bits y le sobran</td></tr>
              <tr><td><strong>RSA</strong></td><td>Nada: Bitcoin no lo usa</td><td>Vulnerable, pero no es problema de Bitcoin</td></tr>
            </tbody>
          </table>
        </div>

        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            Esto explica el detalle más discutido del aviso. Su guía técnica manda inventariar las curvas
            elípticas que no sean dos muy grandes, P-384 y P-521. La de Bitcoin es de 256 bits y entra en ese
            grupo, aunque el texto no la nombra. Para unos es una señal de alarma; para otros, una tabla que
            lleva años escrita así. Las dos lecturas están más abajo, con nombre y apellidos.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── 4 ── */}
      <GuiaSeccion
        id="robo"
        n={4}
        color="amarillo"
        rotulo="El ataque, paso a paso"
        titulo="Cómo se robaría un bitcoin con un ordenador cuántico"
        enUnaLinea="Hace falta ver la clave pública: unos 6,9 millones de bitcoin la tienen a la vista, y el resto la esconde hasta que se gasta."
      >
        <div className="gbc-body">
          <p>
            Para robar un bitcoin con computación cuántica, <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>el atacante necesita ver la clave pública de esas monedas</Anotacion>.
            Sin ella no tiene de dónde partir. Y en la mayoría de las direcciones la clave pública no se ve.
          </p>
          <p>
            Una dirección normal de Bitcoin no es la clave pública: es su huella. Como la huella no se puede
            deshacer, la clave queda escondida. Solo se publica cuando gastas, porque la red la necesita para
            comprobar tu firma. Desde ese momento, <strong>esa</strong> dirección ya no esconde nada.
          </p>
          <p>Por eso no todas las monedas corren el mismo riesgo ante la computación cuántica. Depende del tipo de dirección:</p>
        </div>

        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Dónde están las monedas</th><th>¿Se ve la clave pública?</th><th>Qué significa</th></tr></thead>
            <tbody>
              <tr><td><strong>Dirección bc1q, 1 o 3, de la que nunca has gastado</strong></td><td>No</td><td>Es la situación más protegida que existe hoy</td></tr>
              <tr><td><strong>La misma dirección, reutilizada después de gastar</strong></td><td>Sí</td><td>Lo que vuelvas a recibir ahí queda expuesto</td></tr>
              <tr><td><strong>Dirección bc1p (<Termino slug="taproot">Taproot</Termino>)</strong></td><td>Sí, desde el principio</td><td>Es más moderna, pero no esconde la clave</td></tr>
              <tr><td><strong>Monedas de 2009 y 2010, pagadas a la clave directamente</strong></td><td>Sí, desde siempre</td><td>Aquí están las atribuidas a <Termino slug="satoshi">Satoshi Nakamoto</Termino></td></tr>
              <tr><td><strong>Monedas en un <Termino slug="exchange">exchange</Termino></strong></td><td>Depende del exchange</td><td>No lo decides tú: decide quien las guarda</td></tr>
            </tbody>
          </table>
        </div>

        <GuideCuanticaDireccion />

        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            ¿Cuántas monedas están en el lado malo de esa tabla? Según el trabajo que Google Quantum AI
            publicó el 31 de marzo de 2026, unos <strong><Anotacion tipo="circle" junta retraso={300}>6,9 millones de bitcoin</Anotacion></strong>,
            alrededor de un tercio de todos los que existen. Dentro están los atribuidos a Satoshi, cerca de
            un millón, que nadie ha movido nunca.
          </p>
          <p>
            Ese mismo trabajo calcula la máquina necesaria: <strong>menos de 500.000 cúbits físicos</strong>,
            trabajando unos minutos, para sacar una clave privada de una curva de 256 bits. Son unas 20 veces
            menos de lo que se estimaba antes, y por eso el plazo se ha acortado.
          </p>
        </div>

        <GuiaCaptura archivo="/capturas/computacion-cuantica-bitcoin/google-quantum-ai.webp">
          El artículo de Google Quantum AI, firmado por Ryan Babbush y Hartmut Neven, con la estimación de los
          500.000 cúbits y la cifra de bitcoin expuestos.
        </GuiaCaptura>

        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            <SimboloEstudio tipo="estrella" color="naranja" margen semilla={12} animar={false} />
            Para ponerlo en escala: Willow, el chip que Google presentó en diciembre de 2024, tenía 105
            cúbits. <Anotacion tipo="underline" color="var(--lila)" grosor={2} retraso={300}>De 105 a 500.000 hay un salto de unas 4.700 veces</Anotacion>,
            y no basta con sumar cúbits: tienen que fallar muy poco y trabajar coordinados. Es un problema de
            ingeniería enorme, y a la vez uno en el que se está invirtiendo muchísimo dinero.
          </p>
          <p>
            «Unos minutos» importa por un motivo. Una operación de Bitcoin espera unos diez minutos en la{" "}
            <Termino slug="mempool">mempool</Termino> antes de su primera{" "}
            <Termino slug="confirmacion">confirmación</Termino>, con la clave pública ya a la vista. Una
            máquina tan rápida podría, en teoría, atacar también ahí. Es el caso más difícil, y aun así es el
            que obliga a cambiar las firmas de Bitcoin, y no solo a mover monedas.
          </p>
        </div>
        <p className="gbc-fuente">
          Cúbits necesarios y bitcoin expuestos: Google Quantum AI, 31 de marzo de 2026. Willow: anuncio de
          Google de diciembre de 2024. La cifra de 6,9 millones mide exposición, no pérdida segura: lo
          advierte Glassnode en su propio recuento.
        </p>

        <Postit color="amarillo" giro={-1.5}>
          <SimboloEstudio tipo="nb" color="naranja" className="postit-esquina" retraso={400} />
          <div className="postit-titulo">Expuesto no es lo mismo que perdido</div>
          <div className="postit-cuerpo">
            <p><Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} animar={false}>Que una clave pública se vea no permite robar nada hoy.</Anotacion> Hace
            falta una máquina que todavía no existe. La diferencia está en el día después: quien tenga las
            monedas en una dirección expuesta tendrá que mudarlas antes, y las que nadie pueda mudar, como las
            de carteras perdidas, se quedarán ahí.</p>
          </div>
        </Postit>
      </GuiaSeccion>

      {/* ── Anuncio de media guía ── */}
      <GuiaAnuncio producto="cursos" variante="compacto" estado={d.estado} />

      {/* ── 5 ── */}
      <GuiaSeccion
        id="cuando"
        n={5}
        color="cielo"
        rotulo="La pregunta del millón"
        titulo="Cuándo podría la computación cuántica romper Bitcoin"
        enUnaLinea="Nadie lo sabe: las previsiones van desde 2028 hasta varias décadas, y ni los expertos leen igual el aviso de la NSA."
      >
        <div className="gbc-body">
          <p>
            Nadie sabe cuándo, y <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>quien te dé una fecha exacta te está dando una opinión</Anotacion>.
            Las previsiones serias van desde 2028 hasta varias décadas. Google, una de las empresas que lideran la computación cuántica,
            ha fijado 2029 para tener migrados sus propios sistemas.
          </p>
          <p>
            Lo único oficial es lo que firmaron las tres agencias el día del aviso:
          </p>
        </div>

        <GuiaCaptura archivo="/capturas/computacion-cuantica-bitcoin/declaracion-conjunta.webp">
          La declaración conjunta de la ONCD, la NSA y la CISA. Más abajo, el texto dice que los avances «no
          suponen una amenaza inmediata y generalizada» para la criptografía en uso.
        </GuiaCaptura>

        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            A partir de ahí, los expertos se dividen. Estas son las posturas que más se han repetido, cada una
            con su autor:
          </p>
        </div>

        <ul className="gbc-citas gbc-pasteles">
          <li>
            <GuiaCita persona="rob-joyce" fuente="en X, el 3 de diciembre de 2026" traducida>
              No hay ninguna rotura de RSA. La criptografía de curva elíptica sigue siendo sólida. Esto es una
              llamada estratégica a las armas. No es una emergencia táctica.
            </GuiaCita>
          </li>
          <li>
            <GuiaCita persona="filippo-valsorda" fuente="tras leer la guía técnica del aviso, en diciembre de 2026" parafrasis>
              Leyendo el aviso entre líneas, las curvas elípticas de 256 bits están probablemente rotas o son
              bastante más débiles de lo que se creía. No habla de la curva de Bitcoin en concreto.
            </GuiaCita>
          </li>
          <li>
            <GuiaCita persona="adam-back" fuente="en X, en diciembre de 2026" parafrasis>
              El aviso no dice nada nuevo sobre las curvas de 256 bits: la tabla que las deja fuera es de
              2016. Bitcoin no está bajo ataque, y la respuesta ya está en marcha.
            </GuiaCita>
          </li>
          <li>
            <GuiaCita persona="nic-carter" fuente="en X, en diciembre de 2026" parafrasis>
              Bitcoin va por detrás de Ethereum, Solana y Zcash en prepararse, y la amenaza cuántica puede
              llegar entre 2028 y 2033.
            </GuiaCita>
          </li>
          <li>
            <GuiaCita persona="vitalik-buterin" fuente="en X, el 4 de diciembre de 2026" parafrasis>
              En la parte de Ethereum que toca al usuario, el cambio a firmas resistentes es bastante sencillo
              y ya se entiende bien.
            </GuiaCita>
          </li>
        </ul>
        <p className="gbc-fuente">
          La primera es una cita literal traducida. Las demás son resúmenes de lo que cada uno ha publicado,
          según lo recogen Bitcoin.com, Crypto Briefing, BeInCrypto y CoinMarketCap Academy.
        </p>

        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            Lo que tienen en común pesa más que lo que los separa. <Anotacion tipo="underline" color="var(--menta)" grosor={2} animar={false}>Ninguno dice que hoy se pueda robar un bitcoin</Anotacion>,
            y ninguno dice que no haya que hacer nada. Discuten cuánta prisa hay.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── 6 ── */}
      <GuiaSeccion
        id="redes"
        n={6}
        color="lila"
        rotulo="Los planes, con fecha"
        titulo="Qué está haciendo cada red contra la computación cuántica"
        enUnaLinea="Bitcoin tendrá borradores antes de febrero de 2027; Solana promete proteger los activos en marzo de 2027 y XRP lo hace prioridad del año."
      >
        <div className="gbc-body">
          <p>
            La defensa existe y se llama criptografía poscuántica: firmas nuevas, que funcionan en ordenadores
            normales y que no se conoce cómo romper con uno cuántico. Estados Unidos aprobó sus primeros
            estándares en agosto de 2024. <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>El problema no es inventarlas: es cambiar una red en marcha sin romperla.</Anotacion>
          </p>
          <p>
            En Bitcoin nadie manda, así que un cambio empieza con una propuesta escrita, un{" "}
            <Termino slug="bip">BIP</Termino>, que se discute en público durante meses o años. El 3 de
            diciembre, nueve colaboradores habituales del código firmaron esta declaración:
          </p>
        </div>

        <GuiaCaptura archivo="/capturas/computacion-cuantica-bitcoin/declaracion-bitcoin.webp">
          La declaración de los nueve, entre ellos Pieter Wuille y Matt Corallo. Dicen que no conocen ningún
          ataque concreto ni tienen información reservada, y prometen borradores antes de que acabe enero de 2027.
        </GuiaCaptura>

        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            Hay que leerla con cuidado. Prometen <strong>borradores</strong>: un esquema de firma, su encaje
            en el lenguaje de Bitcoin y al menos un tipo de dirección nuevo. Firman a título personal, y{" "}
            <Anotacion tipo="underline" color="var(--coral)" grosor={2} animar={false}>la adopción dependerá de los usuarios, como con cualquier propuesta</Anotacion>.
            Es un plazo para proponer, no para activar.
          </p>
          <p>
            El cambio se plantea como un <Termino slug="soft-fork">soft fork</Termino>: una actualización que
            no parte la red ni crea una moneda nueva. Ya hay dos borradores sobre la mesa. El BIP 360 propone
            un tipo de dirección que no enseña la clave pública. El BIP 361 va más lejos: cinco años después
            de activarse, dejaría de aceptar las firmas antiguas, salvo por un mecanismo de rescate. Ninguno
            de los dos está aprobado.
          </p>
        </div>

        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Red</th><th>Qué ha prometido</th><th>Para cuándo</th></tr></thead>
            <tbody>
              <tr><td><strong>Bitcoin</strong></td><td>Borradores de firma poscuántica y de un tipo de dirección nuevo</td><td>Antes de acabar enero de 2027. Sin fecha de activación</td></tr>
              <tr><td><strong><Link href="/guias/solana">Solana</Link></strong></td><td>Proteger los activos con claves de recuperación poscuánticas</td><td>Final del primer trimestre de 2027</td></tr>
              <tr><td><strong>Solana, el consenso</strong></td><td>Cambiar las firmas con las que votan sus <Termino slug="validador">validadores</Termino></td><td>Finales de 2027</td></tr>
              <tr><td><strong><Link href="/guias/xrp">XRP Ledger</Link></strong></td><td>Firmas resistentes, ya en una red de pruebas</td><td>Prioridad de 2027; antes apuntaba a 2028</td></tr>
              <tr><td><strong><Link href="/guias/ethereum">Ethereum</Link></strong></td><td>Una propuesta para que cada cuenta pueda cambiar de firma</td><td>Sin fecha oficial contrastada</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">
          Bitcoin: declaración conjunta del 3 de diciembre de 2026 y repositorio de BIP. Solana: anuncio de la
          Fundación Solana del 3 de diciembre. XRP: anuncio de Brad Garlinghouse del 3 de diciembre, recogido
          por CoinDesk. Ethereum: publicación de Vitalik Buterin del 4 de diciembre.
        </p>

        <GuiaCaptura archivo="/capturas/computacion-cuantica-bitcoin/tuit-solana.webp" estrecha>
          El anuncio de Solana en X: los activos son seguros hoy frente a los ataques conocidos y estarán
          protegidos con criptografía poscuántica al acabar el primer trimestre de 2027.
        </GuiaCaptura>

        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            Solana puede ir más deprisa porque su desarrollo está más concentrado. Su plan permite registrar
            claves de recuperación con varios de los estándares estadounidenses a la vez, por si uno falla.
            Según la Fundación, quien tiene SOL no necesita hacer nada por ahora. Un aviso: las 18.500
            operaciones por segundo que se citan de sus pruebas salen de una red de ensayo, no de la real.
          </p>
          <p>
            Las firmas nuevas tienen un coste. Ocupan mucho más: una firma de Bitcoin son 64 bytes, y las
            poscuánticas van de varios cientos a varios miles. En una red donde el espacio de cada bloque es
            limitado, eso significa menos operaciones por bloque o comisiones más altas. Por eso Solana tuvo
            que ampliar antes el tamaño máximo de sus operaciones, de 1.232 a 4.096 bytes.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── 7 ── */}
      <GuiaSeccion
        id="poscuanticas"
        n={7}
        color="amarillo"
        rotulo="Lo que subió con el miedo"
        titulo="Las criptomonedas poscuánticas que se dispararon"
        enUnaLinea="QRL, QANX y QTC subieron entre un 78 % y un 127 % en una semana, pero son proyectos muy pequeños y la subida la trajo el pánico."
      >
        <div className="gbc-body">
          <p>
            Mientras Bitcoin caía, unas pocas criptomonedas que se anuncian como resistentes a la computación
            cuántica <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>subieron entre un 78 % y un 127 % en siete días</Anotacion>.
            Antes de verlas como un refugio, mira su tamaño:
          </p>
        </div>

        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Criptomoneda</th><th>Subida en 7 días</th><th>Puesto</th><th><Termino slug="market-cap">Capitalización</Termino></th></tr></thead>
            <tbody>
              <tr><td><strong>Quantus (QTC)</strong></td><td>+127 %</td><td>590.º</td><td>24 millones de dólares</td></tr>
              <tr><td><strong>Quantum Resistant Ledger (QRL)</strong></td><td>+93 %</td><td>176.º</td><td>138 millones de dólares</td></tr>
              <tr><td><strong>QANplatform (QANX)</strong></td><td>+78 %</td><td>532.º</td><td>27 millones de dólares</td></tr>
              <tr><td><strong>Bitcoin, para comparar</strong></td><td>−26 %</td><td>1.º</td><td>872.000 millones de dólares</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">
          CoinGecko, 5 de diciembre de 2026 a las 22:47 UTC. La subida es la de los siete días anteriores.
        </p>

        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            La más antigua es QRL, que funciona desde junio de 2018 con firmas basadas en hash. Su versión
            2.0, compatible con las aplicaciones de Ethereum, seguía sin fecha de lanzamiento. Las otras dos
            son más pequeñas todavía: toda Quantus vale menos de lo que Bitcoin movía en un minuto cualquiera
            de esa semana.
          </p>
          <p>Tres cosas a tener claras antes de comprar una de estas:</p>
          <ul>
            <li><strong>Una subida del 100 % en una semana es el patrón del <Termino slug="fomo">FOMO</Termino>.</strong> En monedas tan pequeñas, unas pocas compras mueven mucho el precio, y unas pocas ventas lo hunden igual de rápido.</li>
            <li><strong>Que una red sea resistente no hace valiosa a su moneda.</strong> El valor depende de que alguien la use. Si Bitcoin y Ethereum adoptan firmas poscuánticas, esa ventaja desaparece.</li>
            <li><strong>El nombre no demuestra nada.</strong> Circulan listas de «diez blockchains poscuánticas» donde la mayoría están por debajo del puesto 700. Que un proyecto lleve «quantum» en el nombre no dice cómo firma.</li>
          </ul>
          <p>
            De catorce proyectos que se anuncian así, solo cinco firman con criptografía poscuántica desde su
            primer bloque. Los repasamos uno a uno, con sus cifras, en la guía de{" "}
            <Link href="/guias/criptomonedas-poscuanticas">criptomonedas poscuánticas</Link>.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── 8 ── */}
      <GuiaSeccion
        id="que-hacer"
        n={8}
        color="menta"
        rotulo="Lo que depende de ti"
        titulo="Qué puedes hacer hoy con tus bitcoin"
        enUnaLinea="No vendas por un titular, no reutilices direcciones y mantén tu cartera al día: mover monedas entre carteras tuyas no tributa."
      >
        <div className="gbc-body">
          <p>
            Frente a la computación cuántica, hoy no hay nada urgente que hacer, y <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>lo más caro que puedes hacer es actuar con prisa</Anotacion>.
            Lo sensato son cinco hábitos que sirven igual con ordenador cuántico o sin él:
          </p>
        </div>

        <PanelDatos
          color="cielo"
          icono={<Footprints size={20} strokeWidth={2.6} />}
          rotulo="Paso a paso"
          titulo="Cinco hábitos frente a la computación cuántica"
        >
          <ol className="cq-pasos gbc-pasteles">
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
            Si tienes las monedas en tu propia <Termino slug="wallet">cartera</Termino>, la{" "}
            <Termino slug="seed-phrase">frase de recuperación</Termino> sigue siendo lo que de verdad hay que
            proteger. En diciembre de 2026 es muchísimo más probable perder bitcoin por un{" "}
            <Termino slug="phishing">engaño</Termino> que por un ordenador cuántico.
          </p>
          <p>
            <strong>Y si declaras en España</strong>, cada decisión tiene su lectura fiscal. Conviene saberla
            antes de mover nada:
          </p>
        </div>

        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Lo que haces</th><th>Lo que ve Hacienda</th></tr></thead>
            <tbody>
              <tr><td><strong>Mueves bitcoin a otra dirección tuya</strong></td><td>Nada: no cambian de dueño. Guarda el justificante del envío</td></tr>
              <tr><td><strong>Vendes en plena caída</strong></td><td>Una <Termino slug="ganancia-patrimonial">ganancia o pérdida patrimonial</Termino>. La pérdida solo existe si vendes por debajo de lo que te costó</td></tr>
              <tr><td><strong>Cambias bitcoin por una cripto «poscuántica»</strong></td><td>Una <Termino slug="permuta">permuta</Termino>: tributa como una venta, aunque no pases por euros</td></tr>
              <tr><td><strong>Vendes con pérdida y recompras enseguida</strong></td><td>Esa pérdida se puede restar de otras ganancias, con los límites de la <Termino slug="compensacion-de-perdidas">compensación de pérdidas</Termino>. Sobre la recompra no hay criterio oficial claro</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            Un ejemplo. Compraste 0,1 bitcoin por 4.000 € y, asustado, lo cambias por QRL cuando vale 3.800 €.
            Has cerrado una pérdida de 200 € y tienes una moneda que subió un 93 % en una semana. Si baja,
            pierdes dos veces. El detalle de cada caso está en la guía de{" "}
            <Link href="/guias/fiscalidad-cripto-espana">fiscalidad cripto en España</Link>.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── 9 ── */}
      <GuiaSeccion
        id="riesgos"
        n={9}
        color="coral"
        rotulo="Lo que puede salir mal"
        titulo="Los riesgos de la computación cuántica para Bitcoin, y lo que no se sabe"
        enUnaLinea="El riesgo cercano no es la máquina: es el pánico, las estafas que lo aprovechan y una migración que en Bitcoin puede tardar años."
      >
        <div className="gbc-body">
          <p>
            El riesgo más cercano de la computación cuántica para Bitcoin{" "}
            <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>no es la máquina, es lo que la gente hace por miedo a ella</Anotacion>.
            Estos son los riesgos, de más cercano a más lejano:
          </p>
          <ul>
            <li><strong>El pánico.</strong> Un comunicado que no nombraba Bitcoin le costó un 31 % en tres días. Si usas <Termino slug="apalancamiento">apalancamiento</Termino>, una caída así te cierra la posición antes de que llegue el desmentido.</li>
            <li><strong>Las estafas.</strong> Webs y mensajes que ofrecen «migrar tus monedas a una dirección cuántica» y piden la frase de recuperación. No existe todavía ninguna dirección así en Bitcoin.</li>
            <li><strong>El secreto.</strong> Nadie fuera de las empresas y del gobierno sabe qué se descubrió. Puede ser menos de lo temido o más, y mientras no se publique, cualquier valoración es una conjetura.</li>
            <li><strong>La lentitud de Bitcoin.</strong> Su último gran cambio, Taproot, tardó años desde la propuesta hasta la activación. Borradores en enero no son firmas nuevas en febrero.</li>
            <li><strong>Las monedas que nadie puede mudar.</strong> Las de carteras perdidas y las atribuidas a Satoshi se quedarán donde están. Decidir qué pasa con ellas, si se dejan a merced del primero que llegue o se inutilizan, es una discusión que Bitcoin aún no ha resuelto.</li>
            <li><strong>Que lo nuevo también falle.</strong> Las firmas poscuánticas son jóvenes. El trabajo del 30 de noviembre era precisamente un ataque teórico contra varias de ellas.</li>
          </ul>
          <p>
            <Anotacion tipo="bracket" lados="left" color="var(--menta)" relleno={[2, 6, 2, 6]} iteraciones={1}>
              Y lo que juega a favor: el ataque se conoce desde 1994, las defensas están estandarizadas desde
              2024, y un ordenador cuántico capaz de esto rompería antes la banca, el correo y los
              certificados de media internet. Bitcoin no sería el primer problema de nadie.
            </Anotacion>
          </p>
        </div>
        <DisclaimerRiesgo variante="general" />
      </GuiaSeccion>

      {/* ── 10 ── */}
      <GuiaSeccion
        id="preguntas"
        n={10}
        color="cielo"
        rotulo="Dudas sueltas"
        titulo="Preguntas frecuentes sobre computación cuántica y Bitcoin"
      >
        <div className="gbc-body cq-preguntas">
          <h3>¿Ha roto ya la computación cuántica la criptografía de Bitcoin?</h3>
          <p>
            No. En diciembre de 2026 no hay ningún ataque demostrado contra las firmas de Bitcoin, ni con un
            ordenador cuántico ni con inteligencia artificial. Lo dicen la declaración de las agencias
            estadounidenses y los propios desarrolladores, que afirman no conocer ningún ataque concreto.
          </p>
          <h3>¿Qué es el «día Q»?</h3>
          <p>
            Es el nombre que se da al día en que exista un ordenador cuántico capaz de romper la criptografía
            actual. No tiene fecha. Las estimaciones que más se citan van de 2028 a varias décadas.
          </p>
          <h3>¿Tengo que mover mis bitcoin a otra dirección?</h3>
          <p>
            Hoy no hace falta. Si están en una dirección de la que nunca has gastado, la clave pública sigue
            escondida. Lo que sí conviene es dejar de reutilizar direcciones y tener la cartera actualizada
            para cuando existan las direcciones nuevas.
          </p>
          <h3>¿La minería de Bitcoin también está en peligro?</h3>
          <p>
            Mucho menos. La minería usa funciones hash, y contra ellas la computación cuántica solo consigue una
            ventaja moderada. Lo vulnerable son las firmas, que es lo que demuestra de quién son las monedas.
          </p>
          <h3>¿La computación cuántica afecta igual a Ethereum, Solana o XRP?</h3>
          <p>
            Sí: todas firman con curvas elípticas. La diferencia está en lo rápido que pueden cambiar. Solana
            y XRP han puesto fechas en 2027; Bitcoin ha prometido borradores para enero de ese año.
          </p>
          <h3>¿Merece la pena comprar una criptomoneda poscuántica por si acaso?</h3>
          <p>
            Es una apuesta de mucho riesgo, no un seguro. Son proyectos pequeños que subieron con el pánico, y
            su ventaja desaparece si las redes grandes adoptan firmas resistentes. Tu tranquilidad depende más
            de cómo guardas tus monedas que de cuál compras.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── Anuncio final ── */}
      <GuiaAnuncio producto="premium" estado={d.estado} />

      {/* ── QUIZ ── */}
      <section id="quiz" className="gbc-section">
        <div className="gbc-gc">
          <h2 className="sr-only">Comprueba lo que sabes de computación cuántica y Bitcoin</h2>
          {d.isRegistered ? <GuideCuanticaQuiz /> : <GuideQuizCuenta slug={SLUG} />}
        </div>
      </section>

      <GuiaFinal slug={SLUG}>
        <GuideInteractions {...d.interacciones} />
      </GuiaFinal>

      <Footer />
    </div>
  );
}
