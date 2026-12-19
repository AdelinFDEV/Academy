import type { Metadata } from "next";
import { CalendarClock, Snowflake } from "lucide-react";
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
import GuideGramStaking from "./GuideGramStaking";
import GuideGramQuiz from "./GuideGramQuiz";
import "./toncoin.css";

/**
 * Guía «Qué es Toncoin (ahora Gram)» (14-11-2026; revisada a fondo el
 * 20-12-2026). Consulta objetivo: «qué es toncoin». El slug es `toncoin` y no `gram` a propósito: la gente sigue
 * buscando el nombre viejo, y «gram» a secas compite con la unidad de peso.
 *
 * Lo que tiene y las demás no: el cambio de nombre explicado con lo que debe
 * hacer quien tenía TON (nada) y la estafa que lo acompaña; la cuenta de la
 * inflación tras los bloques seis veces más rápidos, con una calculadora de
 * staking frente a dilución; la descongelación del 21-02-2027; y la cartera
 * de Telegram frente a la autocustodia, con su efecto en Hacienda (modelo 721).
 *
 * Al revisarla: precio y capitalización (CoinGecko), inflación y parte en
 * staking, número de validadores y de fragmentos, estado del caso Durov en
 * Francia y lo que haya pasado con las monedas descongeladas. Datos y
 * fuentes: informes/guia-toncoin-hoja-de-datos.md.
 */
export const metadata: Metadata = {
  alternates: { canonical: "/guias/toncoin" },
  title: "Qué es Toncoin (ahora Gram), la red de Telegram",
  description:
    "Qué es Toncoin y por qué ahora se llama Gram: qué hacer si tenías TON, su relación con Telegram, cuánto da el staking, sus riesgos y cómo tributa en España.",
  openGraph: {
    title: "Qué es Toncoin, ahora Gram (GRAM): la moneda de la red ligada a Telegram",
    description:
      "El cambio de nombre sin letra pequeña, la historia desde 2018, la cartera de Telegram, una calculadora de staking frente a dilución y Hacienda. Con quiz.",
    type: "article",
  },
};

const SLUG = "toncoin";

const SECCIONES = [
  { id: "que-es", label: "Qué es" },
  { id: "historia", label: "Historia" },
  { id: "telegram", label: "Telegram" },
  { id: "red", label: "Cómo funciona" },
  { id: "staking", label: "Staking" },
  { id: "oferta", label: "Quién la tiene" },
  { id: "espana", label: "En España" },
  { id: "riesgos", label: "Riesgos" },
  { id: "preguntas", label: "Preguntas" },
  { id: "quiz", label: "Quiz" },
];

const HITOS = [
  { fecha: "2018", texto: "Telegram vende por adelantado 2.900 millones de «grams» a 171 inversores y recauda unos 1.700 millones de dólares." },
  { fecha: "Octubre de 2019", texto: "La SEC, el supervisor de valores de Estados Unidos, demanda a Telegram por vender un valor sin registrarlo." },
  { fecha: "Marzo de 2020", texto: "Un juez de Nueva York prohíbe entregar los grams a los compradores." },
  { fecha: "Mayo y junio de 2020", texto: "Durov da por cerrado el proyecto. El acuerdo con la SEC obliga a devolver 1.224 millones de dólares y a pagar una multa de 18,5." },
  { fecha: "2020-2021", texto: "Una comunidad de desarrolladores relanza el código como The Open Network. Su moneda se llama Toncoin." },
  { fecha: "Septiembre de 2023", texto: "Telegram anuncia que pondrá una cartera de TON en sus menús, para los usuarios de fuera de Estados Unidos." },
  { fecha: "24 de agosto de 2024", texto: "Detienen a Durov al aterrizar en París. Toncoin cae alrededor de un 14 % en menos de un día." },
  { fecha: "Enero de 2025", texto: "TON pasa a ser la única blockchain asociada a Telegram para sus mini apps, pagos y coleccionables." },
  { fecha: "Abril y mayo de 2026", texto: "Bloques unas seis veces más rápidos, comisiones seis veces más baratas y Telegram como mayor validador." },
  { fecha: "15 de junio de 2026", texto: "Toncoin pasa a llamarse Gram, con el ticker GRAM, tras una votación con el 81,22 % a favor." },
  { fecha: "31 de agosto de 2026", texto: "Empieza el reparto de la Gram Wallet, una cartera sin custodia dentro de Telegram." },
];

export default async function ToncoinPage() {
  const d = await datosDeGuia(SLUG);

  return (
    <div className="gbc-wrap">
      <GuideBreadcrumbJsonLd slug={SLUG} />
      <SiteNav {...d.nav} />

      <GuiaIndice slug={SLUG} secciones={SECCIONES} />

      <header className="gbc-hero">
        <h1 className="gbc-hero-title">
          Qué es Toncoin, ahora Gram (GRAM)<br />
          <span className="gbc-hero-gold">la moneda de la red ligada a Telegram</span>
        </h1>
        <p className="gbc-respuesta">
          <SimboloEstudio tipo="estrella" margen className="gbc-respuesta-estrella" retraso={200} />
          <strong><Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>Toncoin es la moneda de TON, una blockchain que diseñó Telegram, y desde el 15 de junio de 2026
          se llama Gram, con el ticker GRAM.</Anotacion></strong> Solo cambiaron el nombre y el logotipo: <Anotacion tipo="underline" color="var(--lila)" grosor={2} animar={false}>si tenías TON, ahora
          tienes los mismos Gram sin hacer nada</Anotacion>. Sirve para pagar comisiones, hacer staking y comprar dentro de
          Telegram, y su valor depende mucho de lo que decida la empresa de Pavel Durov.
        </p>
        <p className="gbc-revisado">Revisada el <strong>20 de diciembre de 2026</strong> · Datos de red medidos ese día</p>
      </header>

      {/* ── 1 ── */}
      <GuiaSeccion
        id="que-es"
        n={1}
        color="cielo"
        rotulo="Lo básico"
        titulo="Qué es Toncoin y por qué ahora se llama Gram"
        enUnaLinea="Toncoin es la moneda de la red TON, nacida en Telegram, y desde junio de 2026 se llama Gram; si tenías TON, no tienes que hacer nada."
      >
          <div className="gbc-body">
            <p>
              TON es una <Termino slug="capa-1">capa 1</Termino>: una <Termino slug="blockchain">blockchain</Termino>{" "}
              propia, con sus <Termino slug="smart-contract">contratos inteligentes</Termino> y sus aplicaciones, como
              Ethereum o Solana. Toncoin era el nombre de su moneda. Con ella se pagan las <Termino slug="gas">comisiones</Termino> de cada
              operación, se protege la red mediante <Termino slug="staking">staking</Termino> y se compran nombres de
              usuario, regalos y anuncios dentro de Telegram.
            </p>
            <p>
              Fuera de Telegram, TON funciona como cualquier otra red. Tiene sus propios tokens, que allí se llaman
              jettons, entre ellos el USDT de Tether, una <Termino slug="stablecoin">stablecoin</Termino> que llegó a
              TON en 2024. Tiene aplicaciones <Termino slug="defi">DeFi</Termino>, como los{" "}
              <Termino slug="dex">DEX</Termino> STON.fi y DeDust, y carteras independientes de Telegram, como
              Tonkeeper.
            </p>
            <p>
              El nombre nuevo no es nuevo. «Gram» era como llamaba Telegram a su moneda en el documento técnico
              original de la red, y el código de la red lo conservó. Telegram propuso recuperarlo, la votación estuvo
              abierta del 1 al 8 de junio de 2026 y salió con el <Anotacion tipo="circle" relleno={[4, 8]} animar={false} junta>81,22 %</Anotacion> del poder de voto a favor. El voto se
              pesaba por las monedas que cada cartera tenía el 31 de mayo.
            </p>
            <p>
              La red sigue llamándose TON, o The Open Network. <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>Lo que cambió el 15 de junio a las 12:00 UTC fue el
              nombre de la moneda, su ticker y su logotipo.</Anotacion> Exchanges, carteras y webs de datos tuvieron hasta el 22
              de junio para actualizarse, y durante tres meses podían mostrarla como «Gram (prev. Toncoin)», que es
              como la sigue listando CoinGecko en diciembre de 2026.
            </p>
          </div>
          <GuiaCaptura archivo="/capturas/toncoin/durov-cambio-nombre-gram.webp" estrecha>
            El anuncio de Pavel Durov en su canal, el 1 de junio de 2026: la moneda de TON pasa a llamarse Gram, el
            nombre del documento técnico original, y la red sigue llamándose TON. Lo presentó como el paso 4 de 7 de
            su plan.
          </GuiaCaptura>
          <Postit color="coral" giro={1.5}>
            <SimboloEstudio tipo="exclamacion" color="coral" className="postit-esquina" retraso={400} />
            <div className="postit-titulo">Si tenías TON, no tienes que hacer nada</div>
            <div className="postit-cuerpo">
              <p>
                No hubo canje, ni <Termino slug="bridge">puente</Termino>, ni reclamación, ni monedas nuevas: 10 TON son ahora 10 GRAM, con la misma
                dirección y la misma clave. Por eso <Anotacion tipo="underline" color="var(--coral)" grosor={2} animar={false}>cualquier web, bot o mensaje que te pida «reclamar tus GRAM» o
                «migrar tus TON» es <Termino slug="phishing">phishing</Termino></Anotacion>. Lo advirtió la propia red al anunciar
                el cambio, y es la estafa que acompaña a cada cambio de nombre de una criptomoneda.
              </p>
            </div>
          </Postit>
      </GuiaSeccion>

      {/* ── 2 ── */}
      <GuiaSeccion
        id="historia"
        n={2}
        color="lila"
        rotulo="De dónde viene"
        titulo="De Gram a Toncoin y vuelta a Gram: la historia en once fechas"
        enUnaLinea="Telegram la creó en 2018, la SEC la tumbó en 2020, la comunidad la relanzó y en 2026 Telegram volvió a tomar el mando."
      >
          <div className="gbc-body">
            <p>
              La moneda ha dado una vuelta completa. Nació como el proyecto estrella de Telegram, Estados Unidos
              lo tumbó, la comunidad lo resucitó con otro nombre y, ocho años después, Telegram ha vuelto a tomar
              el mando y le ha devuelto el nombre de origen.
            </p>
          </div>
          <PanelDatos
            color="lila"
            icono={<CalendarClock size={20} strokeWidth={2.6} />}
            rotulo="De 2018 a hoy"
            titulo="La historia de la moneda en once fechas"
          >
            <ol className="gram-hitos gbc-pasteles">
              {HITOS.map((h) => (
                <li key={h.fecha}>
                  <span className="gram-hito-fecha">{h.fecha}</span>
                  <p>{h.texto}</p>
                </li>
              ))}
            </ol>
          </PanelDatos>
          <p className="gbc-fuente">
            Fuentes: comunicados de la SEC de octubre de 2019 y del 26 de junio de 2020. Canal oficial de Pavel
            Durov, mensajes del 12-05-2020, 14-09-2023, 21-01-2025, 09-04-2026, 04-05-2026 y 31-08-2026. Canal
            oficial de la red, sobre la votación (1-8 de junio de 2026). Caída del 24-08-2024: DL News, con datos de CoinGecko.
          </p>
          <div className="gbc-body" style={{ marginTop: 24 }}>
            <p>
              La venta de 2018 fue una <Termino slug="ico">ICO</Termino> privada, una de las mayores de la época.
              La SEC sostuvo que los compradores no querían una moneda para usarla, sino revenderla con beneficio,
              y que <Anotacion tipo="underline" color="var(--coral)" grosor={2} animar={false}>eso la convertía en un valor</Anotacion>. Telegram devolvió el dinero y se apartó. Entre 2020 y 2026, la
              red de Toncoin la impulsó la TON Foundation, una fundación independiente con sede en Suiza.
            </p>
          </div>
          <GuiaCaptura archivo="/capturas/toncoin/durov-fin-proyecto-2020.webp" estrecha>
            El mensaje de Durov del 12 de mayo de 2020: Telegram abandona su proyecto de blockchain, el que iba a
            emitir una moneda llamada Gram. Seis años después, el nombre volvió.
          </GuiaCaptura>
          <div className="gbc-body">
            <p>
              Ese reparto de papeles terminó en mayo de 2026. Durov anunció que <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>Telegram sustituía a la fundación
              como «fuerza motriz» de la red y se convertía en su mayor validador</Anotacion>. Lo presentó como el tercero de
              siete pasos de un plan que llama MTONGA, siglas en inglés de «hacer TON grande otra vez». El cambio
              de nombre fue el cuarto.
            </p>
          </div>
      </GuiaSeccion>

      {/* ── 3 ── */}
      <GuiaSeccion
        id="telegram"
        n={3}
        color="amarillo"
        rotulo="La relación con Telegram"
        titulo="Qué tiene que ver Toncoin con Telegram, y qué cartera te conviene"
        enUnaLinea="Telegram usa la red para casi todo su dinero, y te deja elegir entre una cartera con custodia y la Gram Wallet, en la que la clave es tuya."
      >
          <div className="gbc-body">
            <p>
              Más que ninguna otra criptomoneda con una empresa. TON no es Telegram, pero desde enero de 2025 es su
              única blockchain asociada, y la aplicación la usa en casi todo lo que tiene que ver con dinero:
            </p>
            <Llave color="azul" semilla={6}>
            <ul>
              <li><strong>Stars.</strong> La moneda interna para pagar en las mini apps, que son aplicaciones que se abren dentro del chat sin instalar nada. Quien cobra en Stars retira sus ganancias en Gram.</li>
              <li><strong>Nombres y números.</strong> Los alias y los números anónimos se compran y se venden en Fragment, una plataforma de subastas que funciona sobre TON.</li>
              <li><strong>Regalos coleccionables.</strong> Se pueden convertir en <Termino slug="nft">NFT</Termino> de TON y venderse fuera de la aplicación.</li>
              <li><strong>Anuncios.</strong> En la mayoría de países, la publicidad de Telegram se paga con esta moneda.</li>
            </ul>
            </Llave>
            <p>
              Para guardarla dentro de Telegram hay dos caminos, y no se parecen. El que conoce más gente es el bot
              Wallet, una mini app de terceros que Telegram puso en sus menús en 2023. En su modo principal es{" "}
              <strong><Anotacion tipo="circle" relleno={[4, 8]} animar={false} junta>custodio</Anotacion></strong>: la empresa guarda las claves y tú ves un saldo, como en un{" "}
              <Termino slug="exchange">exchange</Termino>. El nuevo es la <strong>Gram Wallet</strong>, que Telegram
              empezó a repartir el 31 de agosto de 2026. Es una <Termino slug="wallet">cartera</Termino> sin custodia:{" "}
              <Anotacion tipo="underline" color="var(--lila)" grosor={2} retraso={300}>la <Termino slug="clave-privada">clave privada</Termino> vive en tu teléfono</Anotacion>.
            </p>
          </div>
          <div className="gbc-tabla-caja">
            <table className="gbc-tabla">
              <thead><tr><th></th><th>Wallet en modo custodio</th><th>Gram Wallet, sin custodia</th></tr></thead>
              <tbody>
                <tr><td><strong>Quién guarda las claves</strong></td><td>La empresa que lo opera</td><td>Tú, en tu dispositivo</td></tr>
                <tr><td><strong>Si pierdes el móvil o el acceso</strong></td><td>Recuperas la cuenta con su soporte</td><td>Solo con tu <Termino slug="seed-phrase">frase de recuperación</Termino></td></tr>
                <tr><td><strong>Si la empresa congela o cierra</strong></td><td>Tus monedas quedan dentro</td><td>No le afecta: las monedas están en la cadena</td></tr>
                <tr><td><strong>Verificación de identidad</strong></td><td>Suele pedirla para operar con euros</td><td>No la pide para usarla</td></tr>
                <tr><td><strong>Para Hacienda (España)</strong></td><td>Saldo en una entidad extranjera: cuenta para el modelo 721</td><td>No entra en el modelo 721</td></tr>
              </tbody>
            </table>
          </div>
          <p className="gbc-fuente">
            Canal de Pavel Durov, 31 de agosto de 2026: la Gram Wallet empezó a llegar a «un grupo selecto» de
            usuarios. El 11 de noviembre escribió que se habían activado más de un millón en 48 horas. El detalle
            del modelo 721 está más abajo, en la sección de España.
          </p>
          <GuiaCaptura archivo="/capturas/toncoin/durov-gram-wallet.webp" estrecha>
            El aviso del 31 de agosto de 2026: la Gram Wallet, sin custodia, empieza a llegar a un grupo de usuarios
            de Telegram. Los validadores aprobaron el contrato que la hace funcionar.
          </GuiaCaptura>
          <div className="gbc-body" style={{ marginTop: 24 }}>
            <p>
              Ninguna de las dos es la buena para todo el mundo. La <Termino slug="autocustodia">autocustodia</Termino>{" "}
              te quita el riesgo de la empresa y te da el de perder la clave tú mismo. Para unos euros de prueba, la
              comodidad pesa más. Para una cantidad que te dolería perder, <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>apunta la frase de recuperación en papel
              antes de recibir nada</Anotacion>, porque Telegram no puede devolvértela.
            </p>
          </div>
      </GuiaSeccion>

      {/* ── Anuncio de media guía ── */}
      <GuiaAnuncio producto="portfolio" variante="compacto" estado={d.estado} />

      {/* ── 4 ── */}
      <GuiaSeccion
        id="red"
        n={4}
        color="menta"
        rotulo="Por dentro"
        titulo="Cómo funciona la red TON: fragmentos que se abren solos y validadores"
        enUnaLinea="Una cadena maestra coordina, las de trabajo se parten en fragmentos según la demanda, y 390 validadores cierran un bloque cada 0,4 segundos."
      >
          <div className="gbc-body">
            <p>
              TON funciona con <Termino slug="prueba-de-participacion">prueba de participación</Termino>: en vez de
              mineros, la protegen <Termino slug="validador">validadores</Termino> que bloquean monedas como garantía.
              Su rasgo de diseño propio es cómo reparte el trabajo. <Anotacion tipo="underline" color="var(--azul)" grosor={2} animar={false}>Hay una cadena maestra que coordina y lleva la
              cuenta de todo</Anotacion>, y debajo, las cadenas de trabajo donde ocurren las operaciones.
            </p>
            <p>
              Cada cadena de trabajo puede partirse en fragmentos cuando se satura y volver a juntarse cuando baja
              la carga. Es el <Termino slug="sharding">sharding</Termino> dinámico, y la diferencia con otras redes
              fragmentadas, como <Link href="/guias/near">NEAR</Link>, es que <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>aquí el número de fragmentos no está
              fijado: lo decide la demanda de cada momento</Anotacion>. El 20 de diciembre de 2026, con poco tráfico, la cadena
              principal de trabajo seguía funcionando con un solo fragmento, que pedía juntarse y no partirse.
            </p>
          </div>
          <div className="gbc-tabla-caja">
            <table className="gbc-tabla">
              <thead><tr><th>Dato</th><th>Valor</th><th>De dónde sale</th></tr></thead>
              <tbody>
                <tr><td><strong>Un bloque cada</strong></td><td>0,405 segundos</td><td>200.000 bloques de la cadena maestra en 81.019 s</td></tr>
                <tr><td><strong>Comisión de un envío</strong></td><td>0,00039 GRAM, fija</td><td>Durov, mayo de 2026</td></tr>
                <tr><td><strong>Validadores elegidos</strong></td><td>390, con un máximo de 400</td><td>Configuración de la red</td></tr>
                <tr><td><strong>Mínimo para validar</strong></td><td>300.000 GRAM; el validador elegido más pequeño tenía unos 720.700</td><td>Configuración de la red y lista de validadores</td></tr>
                <tr><td><strong>Bloqueado en la ronda en curso</strong></td><td>702 millones de GRAM, el 13 % de las monedas</td><td>Contrato del elector</td></tr>
                <tr><td><strong>Duración de cada <Termino slug="epoca">turno</Termino></strong></td><td>Unas 18 horas</td><td>Configuración de la red</td></tr>
              </tbody>
            </table>
          </div>
          <p className="gbc-fuente">
            Medido el 20 de diciembre de 2026 en la configuración pública de la red (parámetros 15, 16, 17 y 34)
            y en su cadena maestra, a través de la interfaz pública de tonapi. La documentación de TON fija el salto de
            abril de 2026 en un bloque cada 2,5 segundos antes y unos 0,4 después.
          </p>
          <div className="gbc-body" style={{ marginTop: 24 }}>
            <p>
              La comisión casi nula tiene una lectura menos bonita. Con 0,00039 monedas por envío, <Anotacion tipo="underline" color="var(--coral)" grosor={2} retraso={200}>las comisiones
              no pagan la seguridad de la red</Anotacion>. La paga la emisión de monedas nuevas, y eso es lo que explica la
              sección siguiente.
            </p>
          </div>
      </GuiaSeccion>

      {/* ── 5 ── */}
      <GuiaSeccion
        id="staking"
        n={5}
        color="cielo"
        rotulo="El rendimiento, sin trampa"
        titulo="¿Cuánto da el staking de Toncoin, y de dónde sale?"
        enUnaLinea="El staking rinde en torno al 15-17 % porque la red emite cerca de un 4 % al año y lo reparte entre menos de un cuarto de las monedas."
      >
          <div className="gbc-body">
            <p>
              En diciembre de 2026, <Anotacion tipo="circle" retraso={200} junta>entre un 15 y un 17 % anual</Anotacion> en monedas: Tonstakers anuncia hasta un 15 % y Staking
              Rewards da algo más de un 17 %. Antes de 2026 rondaba el 4-5 %. <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={600}>La subida no salió de ningún negocio: salió de los bloques más rápidos.</Anotacion> La red paga
              1,7 GRAM por cada bloque de la cadena maestra y 1 por cada bloque de trabajo, la misma cantidad de
              siempre. Al producir unas seis veces más bloques, crea unas seis veces más monedas.
            </p>
            <p>
              La cuenta es sencilla. Con un bloque cada 0,405 segundos, salen unos 210 millones de monedas nuevas al
              año sobre 5.304 millones: una <Termino slug="inflacion">inflación</Termino> cercana al 4 %. Antes de 2026, los servicios de
              staking la daban en torno al 0,6 %, y la misma cuenta con un bloque cada 2,5 segundos da algo más
              de eso: la emisión se ha multiplicado por seis. Esas monedas se reparten entre la parte de la oferta
              que está en staking, en torno a un 23 %. Por eso el rendimiento es tan alto: 4 dividido entre 0,23 da
              algo más de un 17 %, antes de la comisión del servicio.
            </p>
            <p>
              <SimboloEstudio tipo="exclamacion" color="coral" margen semilla={6} animar={false} />
              La consecuencia es la parte que no sale en los anuncios. <Anotacion tipo="underline" color="var(--lila)" grosor={2} retraso={300}>Quien no hace staking no gana nada, pero sí
              pierde peso</Anotacion>: tiene las mismas monedas sobre una oferta que crece cada año. Es{" "}
              <Termino slug="dilucion">dilución</Termino>. Mueve los controles y mira cuánto cambia tu parte de la
              red en cada caso:
            </p>
          </div>

          <Practica titulo="Staking o quieto: ¿qué pasa con tu parte de la red?">
            <GuideGramStaking />
          </Practica>

          <div className="gbc-body" style={{ marginTop: 26 }}>
            <p>
              Pon 1.000 Gram, una emisión del 4 % y un 23 % de la oferta en staking. A tres años, sin comisiones,
              acabas con unos 1.620 Gram y tu parte de la red crece un 44 %. Si no haces nada,
              sigues con 1.000 y tu parte baja un 11 %. Ninguna de las dos cifras dice nada del precio: <Anotacion tipo="underline" color="var(--coral)" grosor={2} animar={false}>si la
              moneda cae, puedes tener más Gram y menos euros</Anotacion>.
            </p>
            <p>
              Un particular no llega al millón de monedas que pide un validador, así que delega. Esa{" "}
              <Termino slug="delegacion">delegación</Termino> tiene tres formas. Los contratos de un solo
              nominador, pensados para grandes tenedores. Los grupos de nominadores, hasta 40 por grupo y 10.000
              monedas de mínimo, que la documentación ya da por anticuados. Y el{" "}
              <Termino slug="staking-liquido">staking líquido</Termino>, que acepta poco dinero y te da a cambio
              una ficha, como tsTON, que puedes seguir usando. <Anotacion tipo="underline" color="var(--azul)" grosor={2} animar={false}>Nominador es como llama TON a quien delega.</Anotacion> Cada
              servicio se queda una parte de la recompensa, y si el validador falla o la red lo multa, lo que se
              llama <Termino slug="slashing">slashing</Termino>, cobras menos.
            </p>
          </div>
          <p className="gbc-fuente">
            Emisión: cálculo propio con la recompensa por bloque (parámetro 14 de la configuración de la red) y el
            ritmo de bloques medido el 20 de diciembre de 2026. Rendimiento y parte en staking: Tonstakers y Staking
            Rewards, diciembre de 2026; Coinbase da una parte en staking mayor, de un 27-28 %, y con ella el
            rendimiento baja. La inflación de antes de 2026: documentación de staking de Blockdaemon y de Tonstakers. Formas de delegar y
            mínimos: documentación oficial de TON.
          </p>
      </GuiaSeccion>

      {/* ── 6 ── */}
      <GuiaSeccion
        id="oferta"
        n={6}
        color="lila"
        rotulo="Concentración"
        titulo="Quién tiene los Gram: la mitad de la oferta no circula"
        enUnaLinea="Algo más de la mitad de los Gram circula, y unos 1.081 millones congelados pueden moverse desde el 21 de febrero de 2027."
      >
          <div className="gbc-body">
            <p>
              Existen unos 5.304 millones de monedas, pero CoinGecko solo cuenta como{" "}
              <Termino slug="oferta-circulante">oferta circulante</Termino> 2.927 millones, <Anotacion tipo="circle" retraso={200} junta>el 55 %</Anotacion>. Con un precio
              de 0,72 euros (0,77 dólares), eso da una <Termino slug="market-cap">capitalización</Termino> de unos 2.110
              millones de euros, en el puesto 38 del mercado, a 20 de diciembre de 2026. El{" "}
              <Termino slug="ath">máximo histórico</Termino> de Toncoin fue de 8,25 dólares, el 14 de junio de 2024:
              el precio actual está <Anotacion tipo="underline" color="var(--coral)" grosor={2} animar={false}>un 91 % por debajo</Anotacion>.
            </p>
            <p>
              Casi todas las monedas se repartieron entre 2020 y 2022 por{" "}
              <Termino slug="prueba-de-trabajo">prueba de trabajo</Termino>: los{" "}
              <Termino slug="minero">mineros</Termino> competían por sacarlas de unos contratos que las guardaban
              desde el inicio. Un análisis de la firma Whiterabbit, de marzo de 2023, concluyó que <Anotacion tipo="underline" color="var(--coral)" grosor={2} animar={false}>unas 248
              direcciones conectadas entre sí se llevaron más del 85 %</Anotacion>. La TON Foundation negó tener lazos estrechos
              con esos mineros. Lo que no se discute son tres datos públicos:
            </p>
          </div>
          <PanelDatos
            color="lila"
            icono={<Snowflake size={20} strokeWidth={2.6} />}
            rotulo="Lo que no circula"
            titulo="Tres datos de la oferta que conviene saber"
          >
            <ul className="gram-datos gbc-pasteles">
              <li>
                <strong>1.081 millones</strong>
                <p>de monedas en 171 carteras de los primeros mineros, congeladas por votación de los validadores en febrero de 2023. Nunca habían hecho un envío.</p>
              </li>
              <li>
                <strong><Anotacion tipo="box" color="var(--lila)" grosor={2} relleno={[1, 5]} retraso={300} junta>21-02-2027</Anotacion></strong>
                <p>es el día en que esas carteras pueden volver a moverse, a las 09:00 UTC. Son cerca de una quinta parte de todas las monedas.</p>
              </li>
              <li>
                <strong>≈ 10 %</strong>
                <p>de la oferta es el tope que Telegram dijo en 2024 que quería mantener: vendería el excedente a inversores con bloqueos de uno a cuatro años.</p>
              </li>
            </ul>
          </PanelDatos>
          <p className="gbc-fuente">
            Congelación: canal oficial de The Open Network, mensaje con el resultado de la votación (febrero de
            2023, con el 91,75 % a favor). Análisis de Whiterabbit: ForkLog, 30 de marzo de 2023. Tope del 10 %: canal de Pavel Durov, 29 de febrero de 2024. Precio, oferta y máximo: CoinGecko.
          </p>
          <div className="gbc-body" style={{ marginTop: 24 }}>
            <p>
              Nadie sabe qué harán los dueños de esas carteras congeladas, ni si siguen teniendo las claves. Pero{" "}
              <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>una quinta parte de la oferta que puede llegar al mercado en una fecha conocida</Anotacion> es justo el tipo de
              cosa que conviene saber antes de comprar, y no después. Es lo que en otras monedas se llama una{" "}
              <Termino slug="liberacion-de-tokens">liberación de tokens</Termino>.
            </p>
          </div>
      </GuiaSeccion>

      {/* ── 7 ── */}
      <GuiaSeccion
        id="espana"
        n={7}
        color="amarillo"
        rotulo="Desde España"
        titulo="Toncoin en España: Hacienda, MiCA y la cartera de Telegram"
        enUnaLinea="El cambio de nombre no tributa; el staking y las ventas, sí. Y un saldo en una cartera con custodia cuenta para el modelo 721."
      >
          <div className="gbc-body">
            <p>
              <strong><Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>El cambio de nombre no se declara.</Anotacion></strong> Para Hacienda, lo que tributa es vender o
              permutar. Pasar de Toncoin a Gram no fue ninguna de las dos cosas: no se entregó una moneda a cambio
              de otra, solo cambió la etiqueta. <Anotacion tipo="underline" color="var(--menta)" grosor={2} animar={false}>Tu precio y tu fecha de compra siguen siendo los mismos</Anotacion>, y los
              necesitarás cuando vendas.
            </p>
            <p>
              <strong>Las recompensas de staking, sí.</strong> Hacienda las trata como un rendimiento: <Anotacion tipo="underline" color="var(--lila)" grosor={2} retraso={300}>se declaran
              por su valor en euros el día que las recibes</Anotacion>, aunque no vendas nada. Y ese valor pasa a ser su precio
              de compra para cuando las vendas. Con una red que paga en cada turno de 18 horas, eso son cientos de
              apuntes al año. Lo práctico es usar el historial que exportan los servicios de staking.
            </p>
            <p>
              <strong>Dónde las guardas también cuenta.</strong> El modelo 721 obliga a informar de las
              criptomonedas que tienes en entidades extranjeras que las custodian, si el total supera los 50.000
              euros a 31 de diciembre. Un saldo en el bot Wallet en modo custodio entra en ese cálculo. <Anotacion tipo="underline" color="var(--azul)" grosor={2} animar={false}>Una Gram
              Wallet sin custodia, no</Anotacion>, porque nadie la guarda por ti. Cómo se calcula cada ganancia, con el método{" "}
              <Termino slug="fifo">FIFO</Termino>, lo tienes en la guía de{" "}
              <Link href="/guias/fiscalidad-cripto-espana">fiscalidad de las criptomonedas en España</Link>.
            </p>
            <p>
              En cuanto a <Termino slug="mica">MiCA</Termino>, el reglamento europeo no prohíbe ni autoriza monedas
              sueltas. Regula a las empresas que las venden o las guardan. Desde el 1 de julio de 2026 no queda
              periodo transitorio en ningún país de la UE: <Anotacion tipo="underline" color="var(--azul)" grosor={2} animar={false}>quien te ofrezca Gram desde España necesita su
              autorización</Anotacion>. Compruébalo en el registro de la CNMV o en el de ESMA antes de mandar dinero, sobre todo
              si la oferta te llega por un canal o un bot de Telegram. Kraken, por ejemplo, la tiene en par directo con
              el euro, todavía con su ticker viejo, TON: el 20 de diciembre de 2026 cotizaba a 0,72 euros.
            </p>
          </div>
      </GuiaSeccion>

      {/* ── 8 ── */}
      <GuiaSeccion
        id="riesgos"
        n={8}
        color="coral"
        rotulo="Lo que puede salir mal"
        titulo="Los riesgos de Toncoin, ahora Gram"
        enUnaLinea="Depende de una empresa y de una persona, emite más moneda que antes y tiene una quinta parte de la oferta a punto de descongelarse."
      >
          <div className="gbc-body">
            <ul>
              <li><strong>Depende de una empresa y de una persona.</strong> Telegram es su mayor validador y su principal cliente. <Anotacion tipo="underline" color="var(--coral)" grosor={2} animar={false}>La detención de Durov en 2024 tumbó el precio en horas.</Anotacion> Francia le levantó las restricciones de viaje en noviembre de 2025, pero la investigación sobre Telegram sigue abierta.</li>
              <li><strong>La emisión subió de golpe.</strong> Cerca del 4 % anual desde 2026. Si no haces staking, pierdes peso cada año; si lo haces, cobras en una moneda que se diluye.</li>
              <li><strong>La oferta está concentrada.</strong> Casi la mitad no circula, y <Anotacion tipo="underline" color="var(--lila)" grosor={2} retraso={200}>una quinta parte puede moverse a partir del 21 de febrero de 2027</Anotacion>.</li>
              <li><strong>La red ha cambiado mucho y muy rápido.</strong> Bloques nuevos, comisiones nuevas, <Termino slug="mecanismo-de-consenso">mecanismo de consenso</Termino> nuevo y cartera nueva en seis meses. El código recién estrenado es donde aparecen los fallos.</li>
              <li><strong>Las estafas viven donde vive la moneda.</strong> Bots que «migran» tus TON, falsos <Termino slug="airdrop">airdrops</Termino> y <Anotacion tipo="underline" color="var(--coral)" grosor={2} animar={false}>mini apps que piden tu frase de recuperación</Anotacion>. Telegram tiene más de mil millones de usuarios, y los estafadores también lo saben.</li>
              <li><strong>El precio.</strong> Su <Termino slug="volatilidad">volatilidad</Termino> es alta: cayó un 91 % desde su máximo de 2024, y en noviembre de 2026 llegó a subir un 12 % en un solo día, según el propio Durov.</li>
            </ul>
          </div>
          <DisclaimerRiesgo variante="general" />
      </GuiaSeccion>

      {/* ── 9 ── */}
      <GuiaSeccion
        id="preguntas"
        n={9}
        color="menta"
        rotulo="Dudas sueltas"
        titulo="Preguntas frecuentes sobre Toncoin y Gram"
      >
        <div className="gbc-body gram-preguntas">
          <h3>¿Toncoin y Gram son la misma moneda?</h3>
          <p>Sí. El 15 de junio de 2026 la moneda cambió de nombre, de ticker y de logotipo, pero no de red ni de dirección. 10 TON son 10 GRAM.</p>
          <h3>¿Tengo que hacer algo con mis TON?</h3>
          <p>Nada. No hubo canje ni migración. Si alguien te pide «reclamar» o «migrar» tus monedas, es una estafa.</p>
          <h3>¿Qué relación tiene con Telegram?</h3>
          <p>Telegram diseñó la red, la abandonó en 2020 y desde 2026 es su mayor validador y su principal impulsor. Usa la moneda para pagos, nombres, regalos y anuncios.</p>
          <h3>¿Cuánto da el staking de Gram?</h3>
          <p>En diciembre de 2026, entre un 15 y un 17 % anual en monedas, antes de comisiones. Sale de una emisión cercana al 4 %: si no haces staking, tu parte de la red se diluye.</p>
          <h3>¿Qué pasa el 21 de febrero de 2027?</h3>
          <p>Pueden volver a moverse 1.081 millones de monedas congeladas desde 2023, cerca de una quinta parte del total. Nadie sabe si sus dueños las venderán.</p>
          <h3>¿La Gram Wallet de Telegram es segura?</h3>
          <p>No tiene custodia: la clave vive en tu teléfono. Telegram no puede congelarla, pero tampoco devolvértela si pierdes la frase de recuperación.</p>
        </div>
      </GuiaSeccion>

      {/* ── Anuncio final ── */}
      <GuiaAnuncio producto="cursos" estado={d.estado} />

      {/* ── QUIZ ── */}
      <section id="quiz" className="gbc-section">
        <div className="gbc-gc">
          <h2 className="sr-only">Comprueba lo que sabes de Toncoin y Gram</h2>
          {d.isRegistered ? <GuideGramQuiz /> : <GuideQuizCuenta slug={SLUG} />}
        </div>
      </section>

      <GuiaFinal slug={SLUG}>
        <GuideInteractions {...d.interacciones} />
      </GuiaFinal>

      <Footer />
    </div>
  );
}
