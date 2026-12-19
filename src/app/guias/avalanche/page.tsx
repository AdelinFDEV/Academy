import type { Metadata } from "next";
import { Activity, Flame, Layers, Users } from "lucide-react";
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
import Anotacion from "@/components/cuaderno/Anotacion";
import Postit from "@/components/cuaderno/Postit";
import SimboloEstudio, { Llave } from "@/components/cuaderno/SimboloEstudio";
import { datosDeGuia } from "@/lib/guiaDatos";
import GuideAvalancheStaking from "./GuideAvalancheStaking";
import GuideAvalancheQuiz from "./GuideAvalancheQuiz";
import "./avalanche.css";

/**
 * Guía «Qué es Avalanche» (14-11-2026; revisada a fondo el 19-12-2026).
 * Consulta objetivo: «qué es avalanche».
 *
 * La consulta es ambigua (también es un grupo, un coche, un fenómeno de
 * montaña): el H1 y el primer párrafo dicen desde la primera línea que se habla
 * de la criptomoneda AVAX.
 *
 * Lo que tiene y las demás no: una calculadora del staking con la fórmula
 * oficial y los cambios de Helicon (22-09-2026), el error de enviar AVAX por la
 * cadena equivocada, y los datos de uso real de las L1, no solo la promesa.
 *
 * LO QUE CADUCA, y de dónde sale cada cifra (todo leído el 19-12-2026; el
 * detalle, en informes/guia-avalanche-hoja-de-datos.md):
 *  · Emitidos, validadores, staking y comisión mediana: la P-Chain
 *    (api.avax.network).
 *  · Staking, quema, valor en aplicaciones y actividad: el explorador oficial.
 *  · Precio, puesto y máximo: CoinGecko. Helicon y tasas: documentación oficial.
 *  · L1, tokenización, stablecoins y DEX: Blockworks Advisory, tercer
 *    trimestre de 2026 (heredado; se cambia cuando salga el del cuarto).
 * Al revisarla se cambian también OFERTA_ACTUAL y el precio de
 * GuideAvalancheStaking y el quiz.
 */
export const metadata: Metadata = {
  alternates: { canonical: "/guias/avalanche" },
  title: "Qué es Avalanche (AVAX): cadenas, L1 y staking",
  description:
    "Qué es Avalanche (AVAX), la red de tres cadenas compatible con Ethereum: cómo funciona, sus L1, lo que rinde el staking (con calculadora) y qué pide Hacienda.",
  openGraph: {
    title: "Qué es Avalanche (AVAX): las tres cadenas, las L1 y lo que rinde el staking",
    description:
      "Para qué sirven la X, la P y la C, cómo decide la red preguntando a 20 validadores al azar, quién usa sus L1 y cuánto rinde bloquear AVAX tras Helicon. Con quiz.",
    type: "article",
  },
};

const SLUG = "avalanche";

const SECCIONES = [
  { id: "que-es", label: "Qué es" },
  { id: "cadenas", label: "Las tres cadenas" },
  { id: "consenso", label: "Consenso" },
  { id: "l1", label: "Las L1" },
  { id: "usos", label: "Para qué se usa" },
  { id: "moneda", label: "La moneda AVAX" },
  { id: "staking", label: "Staking" },
  { id: "espana", label: "Desde España" },
  { id: "riesgos", label: "Riesgos" },
  { id: "preguntas", label: "Preguntas" },
  { id: "quiz", label: "Quiz" },
];

const CADENAS = [
  {
    letra: "X",
    nombre: "X-Chain",
    para: "Crear e intercambiar activos",
    direccion: "X-avax1…",
    texto: "Guarda y mueve AVAX y otros activos con reglas sencillas. Es rápida y barata, pero no ejecuta programas.",
  },
  {
    letra: "P",
    nombre: "P-Chain",
    para: "Coordinar a los validadores",
    direccion: "P-avax1…",
    texto: <>Lleva la cuenta de quién valida, cuánto tiene en <Termino slug="staking">staking</Termino> y qué L1 existen. Aquí se bloquean los AVAX y aquí se da de alta una red nueva.</>,
  },
  {
    letra: "C",
    nombre: "C-Chain",
    para: "Ejecutar contratos inteligentes",
    direccion: "0x…",
    texto: <>La que usa casi todo el mundo: aplicaciones, <Termino slug="stablecoin">stablecoins</Termino>, fondos <Termino slug="tokenizacion">tokenizados</Termino>. Funciona como Ethereum, con sus mismas <Termino slug="wallet">carteras</Termino>.</>,
  },
];

/** Operaciones de julio a septiembre de 2026. Blockworks Advisory. `ancho`: cifra / 39,3 × 100. */
const L1_ACTIVAS = [
  { nombre: "Gunzilla (GUNZ)", que: "Videojuego Off the Grid", cifra: "39,3 M", ancho: 100 },
  { nombre: "Dexalot", que: "Exchange con libro de órdenes", cifra: "20,7 M", ancho: 53 },
  { nombre: "Henesys", que: "MapleStory Universe, de Nexon", cifra: "15,8 M", ancho: 40 },
];

/** Julio a septiembre de 2026. Blockworks Advisory. `ancho`: cifra / 2,62 M × 100. */
const BALANZA = [
  { nombre: "Creados en recompensas", cifra: "2,62 M AVAX", ancho: 100 },
  { nombre: "Quemados en la C-Chain", cifra: "59.126 AVAX", ancho: 2.3 },
];

export default async function AvalanchePage() {
  const d = await datosDeGuia(SLUG);

  return (
    <div className="gbc-wrap">
      <GuideBreadcrumbJsonLd slug={SLUG} />
      <SiteNav {...d.nav} />

      <GuiaIndice slug={SLUG} secciones={SECCIONES} />

      <header className="gbc-hero">
        <h1 className="gbc-hero-title">
          Qué es Avalanche (AVAX), la criptomoneda<br />
          <span className="gbc-hero-gold">y la red de tres cadenas que hay detrás</span>
        </h1>
        <p className="gbc-respuesta">
          <SimboloEstudio tipo="estrella" margen className="gbc-respuesta-estrella" retraso={200} />
          <strong><Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>Avalanche es una blockchain para ejecutar aplicaciones, y AVAX es su criptomoneda.</Anotacion></strong> Se
          divide en tres cadenas con tareas distintas, y la que más se usa, la C-Chain, funciona igual que Ethereum.
          Confirma las operaciones en torno a un segundo{" "}
          <Anotacion tipo="underline" color="var(--azul)" grosor={2} retraso={1300}>preguntando a validadores elegidos al azar</Anotacion>, y deja que cualquier empresa monte su propia red
          conectada a ella. AVAX paga las comisiones, que se queman, y se bloquea en staking para proteger la red.
        </p>
        <p className="gbc-revisado">Revisada el <strong>19 de diciembre de 2026</strong> · Datos leídos en la propia red y en su explorador oficial ese día</p>
      </header>

      {/* ── 1 ── */}
      <GuiaSeccion
        id="que-es"
        n={1}
        color="cielo"
        rotulo="Lo básico"
        titulo="Qué es Avalanche y quién está detrás"
        enUnaLinea="Avalanche es una red propia para aplicaciones, lanzada en 2020 por Ava Labs, cuya moneda AVAX vale hoy un 95,5 % menos que en su máximo."
      >
        <div className="gbc-body">
          <p>
            Si has buscado «qué es Avalanche» pensando en criptomonedas, es esto: una{" "}
            <Termino slug="blockchain">blockchain</Termino> de <Termino slug="capa-1">primera capa</Termino>, con red y{" "}
            <Termino slug="validador">validadores</Termino> propios, sobre la que se ejecutan{" "}
            <Termino slug="smart-contract">contratos inteligentes</Termino>. Su moneda se llama AVAX. No tiene relación
            con el grupo de música, el coche ni las avalanchas de nieve.
          </p>
          <p>
            La red principal arrancó el 21 de septiembre de 2020. La desarrolló Ava Labs, una empresa de Nueva York
            fundada por Emin Gün Sirer, profesor de informática en la Universidad Cornell, junto a Kevin Sekniqi y Ted
            Yin. Hoy la impulsan Ava Labs y la Fundación Avalanche, pero el código es abierto y cualquiera con AVAX
            suficientes puede validar.
          </p>
          <p>
            Avalanche compite en la misma liga que <Link href="/guias/ethereum">Ethereum</Link> o{" "}
            <Link href="/guias/solana">Solana</Link>: redes donde se construyen aplicaciones de dinero.{" "}
            <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={200}>Su rasgo propio no es ser la más rápida, sino la forma de organizarse.</Anotacion> Divide el
            trabajo en tres cadenas y permite que cada empresa tenga una red a medida sin salir del ecosistema.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Avalanche en cifras</th><th>19 de diciembre de 2026</th></tr></thead>
            <tbody>
              <tr><td><strong>Precio de 1 AVAX</strong></td><td>5,74 euros (6,12 dólares)</td></tr>
              <tr><td><strong><Termino slug="market-cap">Capitalización</Termino></strong></td><td>Unos 2.566 millones de euros, puesto 28</td></tr>
              <tr><td><strong><Termino slug="ath">Máximo histórico</Termino></strong></td><td>144,96 dólares, el 21 de noviembre de 2021: hoy está <Anotacion tipo="circle" relleno={[4, 8]} junta retraso={300}>un 95,5 %</Anotacion> por debajo</td></tr>
              <tr><td><strong>AVAX emitidos</strong></td><td>477,26 millones de un máximo de 720</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">Precio, capitalización y máximo: CoinGecko. Emitidos: la propia red (P-Chain). Tope: documentación oficial de Avalanche.</p>
      </GuiaSeccion>

      {/* ── 2 ── */}
      <GuiaSeccion
        id="cadenas"
        n={2}
        color="lila"
        rotulo="Cómo está montada"
        titulo="Las tres cadenas de Avalanche: X, P y C"
        enUnaLinea="Avalanche tiene tres cadenas: la X mueve activos, la P organiza a los validadores y la C ejecuta aplicaciones igual que Ethereum."
      >
        <div className="gbc-body">
          <p>
            Avalanche no es una cadena, sino tres, que juntas forman lo que el proyecto llama la red primaria. Cada una
            hace un trabajo, tiene su propio saldo y su propio formato de dirección. Los validadores mantienen las tres
            a la vez.
          </p>
        </div>
        <PanelDatos
          color="cielo"
          icono={<Layers size={20} strokeWidth={2.6} />}
          rotulo="La red primaria"
          titulo="Tres cadenas, tres trabajos"
        >
          <ul className="avax-cadenas gbc-pasteles">
            {CADENAS.map((c) => (
              <li key={c.letra}>
                <span className="avax-cadena-letra" aria-hidden="true">{c.letra}</span>
                <h3>{c.nombre}</h3>
                <small>{c.para}</small>
                <p>{c.texto}</p>
                <code>{c.direccion}</code>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 26 }}>
          <h3 className="gbc-sub">Por qué la C-Chain es compatible con Ethereum</h3>
          <p>
            La C-Chain ejecuta la máquina virtual de Ethereum, la <Termino slug="evm">EVM</Termino>: el mismo
            «procesador» que interpreta los programas de Ethereum.{" "}
            <Anotacion tipo="underline" color="var(--lila)" grosor={2} retraso={200}>Un contrato escrito para Ethereum funciona en Avalanche sin reescribirlo.</Anotacion> Las direcciones
            tienen el mismo formato, 0x seguido de 40 caracteres, y MetaMask se conecta añadiendo la red con su
            identificador, el 43114.
          </p>
          <p>
            <Anotacion tipo="underline" color="var(--coral)" animar={false}>Ser compatible no significa ser parte de Ethereum.</Anotacion> Avalanche no es una{" "}
            <Termino slug="capa-2">capa 2</Termino>: no apunta nada en Ethereum ni toma prestada su seguridad. Tus ETH
            no aparecen en Avalanche, y un USDC de Avalanche no es el mismo que uno de Ethereum aunque tu cartera use la
            misma dirección en las dos.
          </p>
        </div>
        <Postit color="coral" giro={1.5}>
          <SimboloEstudio tipo="exclamacion" color="coral" className="postit-esquina" retraso={400} />
          <div className="postit-titulo">El error típico: enviar AVAX por la cadena que no toca</div>
          <div className="postit-cuerpo">
            <p>Al retirar AVAX de un <Termino slug="exchange">exchange</Termino>, algunos te dejan elegir entre la X-Chain
            y la C-Chain.{" "}
            <Anotacion tipo="underline" color="var(--lila)" grosor={2} animar={false}>Si lo que quieres es usar aplicaciones, elige la C-Chain</Anotacion>: lo que llegue a la X-Chain no se ve
            en MetaMask y tendrás que traspasarlo. Una dirección 0x es de la C-Chain; una que empieza por «X-avax1», de
            la X-Chain. Para hacer staking, los AVAX tienen que estar en la P-Chain: carteras como Core, la de Ava
            Labs, hacen ese traspaso por ti.</p>
          </div>
        </Postit>
        <p className="gbc-fuente">Cadenas e identificador de red: documentación oficial de la red primaria.</p>
      </GuiaSeccion>

      {/* ── 3 ── */}
      <GuiaSeccion
        id="consenso"
        n={3}
        color="amarillo"
        rotulo="Por dentro"
        titulo="Cómo funciona Avalanche: preguntar a 20 validadores al azar"
        enUnaLinea="Cada validador pregunta a 20 al azar y, tras 20 rondas seguidas con 15 respuestas iguales, el bloque es definitivo en torno a un segundo."
      >
        <div className="gbc-body">
          <p>
            Toda blockchain necesita un <Termino slug="mecanismo-de-consenso">mecanismo de consenso</Termino>: una forma
            de que miles de ordenadores que no se fían entre sí acuerden qué ha pasado.{" "}
            <Termino slug="bitcoin">Bitcoin</Termino> lo resuelve con <Termino slug="prueba-de-trabajo">minería</Termino>.
            La mayoría de redes de <Termino slug="prueba-de-participacion">prueba de participación</Termino>, con rondas
            de votación en las que participa todo el conjunto de validadores. Avalanche hace otra cosa:{" "}
            <Anotacion tipo="circle" junta retraso={200}>muestreo aleatorio</Anotacion>.
          </p>
          <p>
            Funciona como un rumor que se confirma. Cada validador que duda entre dos bloques{" "}
            <Anotacion tipo="box" color="var(--lila)" grosor={2} relleno={[1, 5]} retraso={500}>pregunta a 20 validadores elegidos al azar</Anotacion> cuál prefieren, ponderados por lo que
            cada uno tiene en staking. Si 15 de los 20 le dan la misma respuesta, cuenta un acierto y vuelve a preguntar.{" "}
            <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} animar={false}>Cuando suma 20 aciertos seguidos, la decisión es definitiva.</Anotacion>
          </p>
        </div>
        <PanelDatos
          color="lila"
          icono={<Users size={20} strokeWidth={2.6} />}
          rotulo="Las tres cifras del consenso"
          titulo="Preguntar, contar y repetir"
        >
          <ol className="avax-rondas gbc-pasteles">
            <li><strong>20</strong><span>validadores en cada muestra, elegidos al azar según su staking</span></li>
            <li><strong>15</strong><span>respuestas iguales para que la consulta cuente como acierto</span></li>
            <li><strong>20</strong><span>aciertos seguidos para dar el bloque por definitivo</span></li>
          </ol>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Cuando Avalanche acepta un bloque,{" "}
            <Anotacion tipo="underline" color="var(--azul)" grosor={2} retraso={200}>no hay vuelta atrás</Anotacion>: eso es la <Termino slug="finalidad">finalidad</Termino>. En Bitcoin se suele
            esperar una hora para darlo por seguro, y en Ethereum la finalidad formal llega a los unos 13 minutos. Un
            exchange puede abonar un depósito en Avalanche casi al momento, sin esperar varias{" "}
            <Termino slug="confirmacion">confirmaciones</Termino>.
          </p>
          <p>
            El método tiene una condición, como todos:{" "}
            <Anotacion tipo="underline" color="var(--coral)" animar={false}>funciona mientras la mayor parte de lo que hay en staking esté en manos de validadores honrados</Anotacion>.
            El 19 de diciembre de 2026 había 610 validadores, y los 15 mayores reunían el 22,7 % del peso.
          </p>
        </div>
        <p className="gbc-fuente">
          Parámetros del consenso: documentación oficial, «Snowman Consensus». Validadores y peso: lectura propia de la
          P-Chain, 19 de diciembre de 2026.
        </p>
      </GuiaSeccion>

      {/* ── Anuncio de media guía ── */}
      <GuiaAnuncio producto="portfolio" variante="compacto" estado={d.estado} />

      {/* ── 4 ── */}
      <GuiaSeccion
        id="l1"
        n={4}
        color="menta"
        rotulo="Redes a medida"
        titulo="Qué son las Avalanche L1 (antes, subredes) y quién las usa"
        enUnaLinea="Una Avalanche L1 es la blockchain propia de una empresa dentro del ecosistema: desde 2024 es barata de montar, pero solo tan segura como sus validadores."
      >
        <div className="gbc-body">
          <p>
            <Anotacion tipo="underline" color="var(--azul)" grosor={2} retraso={200}>Una Avalanche L1 es una blockchain propia que una empresa o un proyecto monta dentro del ecosistema.</Anotacion>{" "}
            Elige sus validadores, sus reglas, su moneda para pagar comisiones y, si quiere, quién puede usarla.
          </p>
          <p>
            Hasta 2024 se llamaban <Termino slug="subred">subredes</Termino>, y cada validador debía validar también la
            red primaria, con 2.000 AVAX bloqueados. La actualización Etna lo cambió el 16 de diciembre de 2024:{" "}
            <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} animar={false}>los validadores de una L1 ya no bloquean los 2.000 AVAX ni validan la red primaria.</Anotacion> Pagan
            una cuota continua a la P-Chain, que empezó en torno a 1,33 AVAX al mes por validador. Se comunican entre sí
            con un sistema de mensajes propio, sin <Termino slug="bridge">puentes</Termino> de terceros.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th></th><th>Avalanche L1</th><th>Capa 2 de Ethereum</th><th><Termino slug="sharding">Fragmentos</Termino> de NEAR</th></tr></thead>
            <tbody>
              <tr><td><strong>Quién la protege</strong></td><td>Sus propios validadores</td><td>Ethereum, donde apunta sus resultados</td><td>Los validadores de toda la red</td></tr>
              <tr><td><strong>Quién la crea</strong></td><td>Cualquier proyecto que pague la cuota</td><td>Cualquier proyecto, con su propio equipo</td><td>La propia red</td></tr>
              <tr><td><strong>Reglas propias</strong></td><td>Sí: permisos, moneda de comisiones, máquina virtual</td><td>Limitadas: hereda las de Ethereum</td><td>No</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body" style={{ marginTop: 20 }}>
          <p>
            <Anotacion tipo="underline" color="var(--coral)" retraso={200}>Una L1 de Avalanche con diez validadores es tan segura como esos diez validadores, ni más ni menos.</Anotacion>{" "}
            Estas fueron las más activas de julio a septiembre de 2026:
          </p>
        </div>
        <PanelDatos
          color="amarillo"
          icono={<Activity size={20} strokeWidth={2.6} />}
          rotulo="Operaciones de julio a septiembre de 2026"
          titulo="Dos de las tres más activas son videojuegos"
        >
          <ul className="avax-barras gbc-pasteles">
            {L1_ACTIVAS.map((l) => (
              <li key={l.nombre}>
                <span className="avax-barra-nombre">{l.nombre}<small>{l.que}</small></span>
                <span className="avax-barra" aria-hidden="true"><i style={{ width: `${l.ancho}%` }} /></span>
                <strong>{l.cifra}</strong>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <p className="gbc-fuente">
          Etna y cuota: blog de Avalanche, diciembre de 2024. Actividad: Blockworks Advisory, tercer trimestre de 2026.
          El 19 de diciembre, Dexalot y Gunzilla seguían entre las cadenas con más bloques del explorador oficial.
        </p>
      </GuiaSeccion>

      {/* ── 5 ── */}
      <GuiaSeccion
        id="usos"
        n={5}
        color="cielo"
        rotulo="Lo que hay de verdad"
        titulo="Para qué se usa Avalanche hoy: fondos tokenizados, juegos y pagos"
        enUnaLinea="Avalanche gana gestoras y juegos, con 419 millones de dólares en sus aplicaciones, pero pierde usuarios de a pie."
      >
        <div className="gbc-body">
          <p>
            El uso que más ha crecido en Avalanche no es especulativo.{" "}
            <Anotacion tipo="underline" color="var(--azul)" grosor={2} retraso={200}>Es la tokenización</Anotacion>: convertir un activo tradicional, como una participación en un fondo de
            deuda pública, en una ficha que se mueve por la cadena.
          </p>
          <ul>
            <li><strong>Fondos de gestoras grandes.</strong> A 30 de septiembre de 2026 había 1.220 millones de dólares en activos tokenizados en la C-Chain. El mayor, BUIDL, de BlackRock: 486,5 millones solo en Avalanche.</li>
            <li><strong>Valores en Japón y Estados Unidos.</strong> Progmat, la plataforma japonesa de valores tokenizados, terminó de mudarse a su propia L1 en julio de 2026. Dinari ofrece acciones estadounidenses tokenizadas desde la suya.</li>
            <li><strong>Videojuegos.</strong> Cada partida genera muchas operaciones pequeñas, y una red propia evita competir por espacio con el resto.</li>
            <li><strong>Pagos con stablecoins.</strong> En la C-Chain circulaban 2.560 millones de dólares en 26 monedas estables.</li>
            <li><strong>Finanzas descentralizadas.</strong> Las aplicaciones de <Termino slug="defi">DeFi</Termino> guardaban 419,3 millones de dólares el 19 de diciembre de 2026, repartidos en 485 aplicaciones.</li>
          </ul>
          <p>
            Ahora, la otra cara. Las direcciones activas al día de la C-Chain pasaron de unas 621.000 de media en el
            segundo trimestre de 2026 a unas 144.000 en el tercero. El 19 de diciembre la red procesaba unas 20
            operaciones por segundo, con 13,3 de media en el último mes.{" "}
            <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>Avalanche está ganando empresas y perdiendo, por ahora, usuarios de a pie.</Anotacion>
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/avalanche/explorador-avalanche.webp">
          El explorador oficial de Avalanche el 19 de diciembre de 2026: 226,4 millones de AVAX en staking, 5,2
          millones quemados y 419,3 millones de dólares en aplicaciones. Entre los últimos bloques, Dexalot y Gunzilla.
        </GuiaCaptura>
        <p className="gbc-fuente">
          Tokenización, stablecoins y direcciones: Blockworks Advisory, tercer trimestre de 2026; no las hemos auditado.
          Valor en aplicaciones y operaciones por segundo: explorador oficial, 19 de diciembre de 2026.
        </p>
      </GuiaSeccion>

      {/* ── 6 ── */}
      <GuiaSeccion
        id="moneda"
        n={6}
        color="amarillo"
        rotulo="La moneda"
        titulo="AVAX: un tope de 720 millones y comisiones que se queman"
        enUnaLinea="Nunca habrá más de 720 millones de AVAX y toda comisión se quema, pero hoy se crean unas 44 veces más AVAX de los que se queman."
      >
        <div className="gbc-body">
          <p>
            AVAX tiene tres usos: pagar comisiones en las tres cadenas, bloquearse en staking para validar y pagar la
            cuota de los validadores de las L1. Nunca habrá más de{" "}
            <Anotacion tipo="circle" junta retraso={200}>720 millones</Anotacion>. La mitad, 360 millones, se creó al arrancar. La otra mitad se va creando para
            pagar el staking, cada vez más despacio: la fórmula reparte una fracción de lo que falta por emitir. El 19
            de diciembre de 2026 había 477,26 millones emitidos; quedan 242,7 millones por crear.
          </p>
          <p>
            <Anotacion tipo="underline" color="var(--azul)" grosor={2} retraso={200}>Toda comisión que pagas en AVAX en la red primaria se destruye</Anotacion>: es una{" "}
            <Termino slug="quema-de-tokens">quema de tokens</Termino> total. En total se han quemado unos 5,2 millones.
            Pero la balanza del último trimestre medido es clara:
          </p>
        </div>
        <PanelDatos
          color="coral"
          icono={<Flame size={20} strokeWidth={2.6} />}
          rotulo="Julio a septiembre de 2026"
          titulo="Se crea unas 44 veces más de lo que se quema"
        >
          <ul className="avax-barras gbc-pasteles">
            {BALANZA.map((b) => (
              <li key={b.nombre}>
                <span className="avax-barra-nombre">{b.nombre}</span>
                <span className="avax-barra" aria-hidden="true"><i style={{ width: `${b.ancho}%` }} /></span>
                <strong>{b.cifra}</strong>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            <Anotacion tipo="underline" color="var(--lila)" grosor={2} retraso={200}>La quema existe, pero hoy no frena casi nada</Anotacion>, y AVAX sigue teniendo{" "}
            <Termino slug="inflacion">inflación</Termino>.{" "}
            <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={700}>Lo que limita la emisión es el tope de 720 millones, no la quema.</Anotacion>
          </p>
        </div>
        <p className="gbc-fuente">
          Tope: documentación oficial, «AVAX Token». Emitidos: P-Chain. Quemado en total: explorador oficial. Balanza del
          trimestre: Blockworks Advisory.
        </p>
      </GuiaSeccion>

      {/* ── 7 ── */}
      <GuiaSeccion
        id="staking"
        n={7}
        color="lila"
        rotulo="Lo que cambió con Helicon"
        titulo="Staking de AVAX: cuánto rinde, cuánto pide y qué cambió con Helicon"
        enUnaLinea="Un año de staking en AVAX rinde en torno a un 6 % bruto; Helicon premia aún más los bloqueos largos y no hay castigo, pero sí todo o nada."
      >
        <div className="gbc-body">
          <p>
            Hacer staking en Avalanche es bloquear AVAX en la P-Chain durante un plazo fijo: montando tu validador o
            con una <Termino slug="delegacion">delegación</Termino> en el de otro, que se queda una comisión. La
            actualización Helicon, activada el 22 de septiembre de 2026, cambió varias reglas:
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/avalanche/documentacion-helicon.webp">
          La tabla oficial de Helicon: staking que se renueva solo, 90 % de tiempo activo para cobrar, validar desde 48
          horas y la tasa mínima de emisión, del 10 % al 7,5 % en 90 días.
        </GuiaCaptura>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th></th><th>Validar</th><th>Delegar</th></tr></thead>
            <tbody>
              <tr><td><strong>Mínimo</strong></td><td>2.000 AVAX</td><td>25 AVAX</td></tr>
              <tr><td><strong>Plazo</strong></td><td>De 48 horas a 1 año</td><td>De 2 semanas a 1 año, dentro del plazo del validador</td></tr>
              <tr><td><strong>Salida anticipada</strong></td><td>No existe</td><td>No existe</td></tr>
              <tr><td><strong>Condición para cobrar</strong></td><td><Termino slug="nodo">Nodo</Termino> activo <Anotacion tipo="circle" relleno={[4, 8]} junta retraso={200}>el 90 %</Anotacion> del tiempo</td><td>Que tu validador cumpla esa misma condición</td></tr>
              <tr><td><strong>Comisión</strong></td><td>Cobras la de tus delegadores</td><td>Pagas la del validador, del 2 % en adelante</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <h3 className="gbc-sub">Sin castigo, pero todo o nada</h3>
          <p>
            Avalanche no aplica <Termino slug="slashing">slashing</Termino>:{" "}
            <Anotacion tipo="underline" color="var(--menta)" animar={false}>la red no te quita lo depositado aunque el validador falle</Anotacion>.{" "}
            <Anotacion tipo="underline" color="var(--lila)" grosor={2} retraso={200}>Lo que pierde es la recompensa, y la pierde entera: por debajo del 90 % de tiempo activo no hay pago parcial.</Anotacion>
          </p>
          <h3 className="gbc-sub">El plazo pesa más de lo que parece</h3>
          <p>
            <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>La fórmula paga más por año cuanto más largo es el bloqueo</Anotacion>, y Helicon ha ensanchado la
            diferencia. Desde el 21 de diciembre de 2026, dos semanas cobran a una tasa del 7,673 % y un año entero, del
            12 %. Con la oferta de hoy, un año bloqueado rinde en torno a un 6,1 % bruto.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/avalanche/documentacion-token-avax.webp">
          La documentación oficial: la tasa de emisión de 48 horas baja del 10,011 % al 7,525 %, la de dos semanas al
          7,673 %, y la de un año se queda en el 12 %.
        </GuiaCaptura>
        <Practica titulo="¿Cuánto te daría el staking de AVAX?">
          <GuideAvalancheStaking />
        </Practica>
        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            Con los valores por defecto: delegas 1.000 AVAX durante un año en un validador con la comisión mediana de la
            red, un 5 %. Al terminar recibes unos 58 AVAX además de los tuyos, un 5,8 %. Si delegas solo dos semanas,
            recibes 1,42 AVAX. El 19 de diciembre de 2026 había 227,1 millones de AVAX en staking, el 47,6 % de lo
            emitido, en 610 validadores y 45.690 delegaciones.
          </p>
        </div>
        <Postit color="coral" giro={-1.5}>
          <SimboloEstudio tipo="exclamacion" color="coral" className="postit-esquina" semilla={9} retraso={300} />
          <div className="postit-titulo">El rendimiento está en AVAX, y AVAX ha perdido la mitad en un año</div>
          <div className="postit-cuerpo">
            <p><Anotacion tipo="underline" color="var(--coral)" grosor={2} animar={false}>Un 6 % al año en AVAX no compensa una caída del precio</Anotacion>, y durante el plazo no puedes
            vender lo bloqueado. Además, cada AVAX nuevo que reparte el staking aumenta la oferta: quien no hace staking
            ve cómo su parte de la red se encoge.</p>
          </div>
        </Postit>
        <p className="gbc-fuente">
          Reglas de Helicon y tasas: documentación oficial, «Helicon Upgrade» y «AVAX Token». Staking, validadores y
          comisión mediana: lectura propia de la P-Chain, 19 de diciembre de 2026. Rendimientos: cálculo propio con la
          fórmula oficial.
        </p>
      </GuiaSeccion>

      {/* ── 8 ── */}
      <GuiaSeccion
        id="espana"
        n={8}
        color="menta"
        rotulo="Si vives en España"
        titulo="Avalanche desde España: comprar AVAX y qué pide Hacienda"
        enUnaLinea="AVAX se compra con euros en Kraken, Bitvavo y Bit2Me; la recompensa del staking tributa el día que llega, al final del plazo."
      >
        <div className="gbc-body">
          <p>
            <strong>Comprar.</strong> El 19 de diciembre de 2026 tenían AVAX con euros Kraken, Bitvavo y Bit2Me, las tres
            autorizadas bajo <Termino slug="mica">MiCA</Termino>. Bitvavo cobra 0,055 AVAX, unos 32 céntimos, por
            retirarlo, y solo lo envía por la C-Chain.
          </p>
          <p>
            <strong>Hacienda.</strong>{" "}
            <Anotacion tipo="underline" color="var(--menta)" retraso={200}>Tener AVAX guardado no tributa.</Anotacion> Lo que cuenta es lo que haces con ellos:
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Lo que haces</th><th>Lo que ve Hacienda</th></tr></thead>
            <tbody>
              <tr><td><strong>Cobras el staking</strong></td><td><Termino slug="rendimiento-del-capital-mobiliario">Rendimiento del capital mobiliario</Termino>, el día que llega: en Avalanche, todo al final del plazo (consulta V1766-22)</td></tr>
              <tr><td><strong>Pasas AVAX de la X-Chain a la C-Chain</strong></td><td>Nada: siguen siendo los mismos AVAX. Guarda el registro</td></tr>
              <tr><td><strong>Cambias AVAX por otra moneda</strong></td><td>Una <Termino slug="permuta">permuta</Termino>: tributa como una venta</td></tr>
              <tr><td><strong>Vendes AVAX por euros</strong></td><td><Termino slug="ganancia-patrimonial">Ganancia o pérdida</Termino>, con el método <Termino slug="fifo">FIFO</Termino></td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">
          Mercados en euros: API de cada plataforma, 19 de diciembre de 2026. Si bloqueas un año en noviembre de 2026, la
          recompensa cae en la renta de 2027. El método completo, en la guía de{" "}
          <Link href="/guias/fiscalidad-cripto-espana">fiscalidad de las criptomonedas en España</Link>.
        </p>
      </GuiaSeccion>

      {/* ── 9 ── */}
      <GuiaSeccion
        id="riesgos"
        n={9}
        color="coral"
        rotulo="Lo que puede salir mal"
        titulo="Los riesgos de Avalanche"
        enUnaLinea="AVAX vale un 95,5 % menos que en 2021, sigue creando monedas, pierde usuarios de a pie y sus L1 no heredan la seguridad de la red."
      >
        <div className="gbc-body">
          <Llave color="azul" semilla={9}>
          <ul>
            <li><strong>El precio.</strong> El 19 de diciembre de 2026 cotizaba un 95,5 % por debajo de su máximo de 2021, y la mitad que hace un año. Esa <Termino slug="volatilidad">volatilidad</Termino> es la de cualquier <Termino slug="altcoin">altcoin</Termino>.</li>
            <li><strong>La dilución.</strong> Quedan 242,7 millones de AVAX por crear, y <Anotacion tipo="underline" color="var(--coral)" retraso={200}>la quema de comisiones no compensa ni una pequeña parte</Anotacion>.</li>
            <li><strong>El uso de a pie, a la baja.</strong> Las direcciones activas de la C-Chain cayeron más de dos tercios en un trimestre. La tesis depende de empresas cuyos proyectos tardan años y pueden irse a otra red.</li>
            <li><strong>Pocas L1 hacen mucho.</strong> Gunzilla sola hizo más operaciones que las dos L1 siguientes juntas. Si una de ellas se marcha, se nota.</li>
            <li><strong>Las L1 no heredan la seguridad.</strong> Una L1 pequeña puede tener pocos validadores, y si fallan, la red primaria no responde por ella.</li>
            <li><strong>El bloqueo.</strong> <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} animar={false}>Lo que pones en staking no se puede sacar antes de tiempo</Anotacion>, aunque el precio se hunda ese mismo día.</li>
          </ul>
          </Llave>
        </div>
        <p className="gbc-fuente">Precio: CoinGecko, 19 de diciembre de 2026. Uso de la red y de las L1: Blockworks Advisory, tercer trimestre de 2026.</p>
        <DisclaimerRiesgo variante="general" />
      </GuiaSeccion>

      {/* ── 10 ── */}
      <GuiaSeccion
        id="preguntas"
        n={10}
        color="cielo"
        rotulo="Dudas sueltas"
        titulo="Preguntas frecuentes sobre Avalanche"
      >
        <div className="gbc-body avax-preguntas">
          <h3>¿Avalanche y AVAX son lo mismo?</h3>
          <p>Avalanche es la red; AVAX, su moneda. Paga las comisiones, se bloquea en staking y paga la cuota de los validadores de las L1.</p>
          <h3>¿Qué cadena elijo al retirar AVAX?</h3>
          <p>La C-Chain, si vas a usarla en MetaMask o en aplicaciones. Su dirección empieza por 0x. La X-Chain y la P-Chain tienen direcciones que empiezan por X- y P-.</p>
          <h3>¿Cuántos AVAX habrá?</h3>
          <p>Como máximo 720 millones. El 19 de diciembre de 2026 había 477,26 millones emitidos, menos unos 5,2 millones ya quemados.</p>
          <h3>¿Puedo perder mis AVAX haciendo staking?</h3>
          <p>No por la red: no hay slashing. Puedes perder la recompensa si tu validador no está activo el 90 % del tiempo, y lo que valga AVAX al acabar el plazo.</p>
          <h3>¿Qué cambió Helicon?</h3>
          <p>Desde el 22 de septiembre de 2026 se puede validar desde 48 horas, hace falta un 90 % de tiempo activo, el staking de los validadores se renueva solo y los bloqueos cortos cobran menos.</p>
          <h3>¿Avalanche es una capa 2 de Ethereum?</h3>
          <p>No. Es una red propia, compatible con los programas y las carteras de Ethereum, pero con su propia seguridad.</p>
        </div>
      </GuiaSeccion>

      {/* ── Anuncio final ── */}
      <GuiaAnuncio producto="cursos" estado={d.estado} />

      {/* ── QUIZ ── */}
      <section id="quiz" className="gbc-section">
        <div className="gbc-gc">
          <h2 className="sr-only">Comprueba lo que sabes de Avalanche</h2>
          {d.isRegistered ? <GuideAvalancheQuiz /> : <GuideQuizCuenta slug={SLUG} />}
        </div>
      </section>

      <GuiaFinal slug={SLUG}>
        <GuideInteractions {...d.interacciones} />
      </GuiaFinal>

      <Footer />
    </div>
  );
}
