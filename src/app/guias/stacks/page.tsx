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
import GuideStacksCalc from "./GuideStacksCalc";
import GuideStacksQuiz from "./GuideStacksQuiz";
import "./stacks.css";

/**
 * Guía «Qué es Stacks» (27-12-2026).
 * Consulta objetivo: «qué es stacks». «Stacks» también es una palabra inglesa y
 * el nombre de otras empresas: el H1 y la primera frase dicen que es la
 * criptomoneda STX.
 *
 * Lo que añade y no vimos en los resultados en español: las reglas de PoX-5
 * (julio de 2026), con los bonos cobrando antes; lo que ha pagado cada ciclo,
 * leído en el contrato; cuánto tiene que caer STX para perder (calculadora);
 * quién guarda los bitcoins de sBTC y cuánto ha bajado; la emisión de hoy; y
 * Hacienda.
 *
 * LO QUE CADUCA, y de dónde sale (todo leído el 27-12-2026; el detalle, en
 * informes/guia-stacks-hoja-de-datos.md):
 *  · Precio, puesto, máximo y variaciones en euros: CoinGecko.
 *  · Pago por ciclo, bonos y STX bloqueados: contrato pox-5 y API de Hiro.
 *    También en GuideStacksCalc (cinco cifras) y en el quiz.
 *  · sBTC: contrato sbtc-token, contrato sbtc-registry (15 firmantes, 11
 *    firmas) y la dirección de Bitcoin, que cambia con cada relevo.
 *  · Firmantes de la red y operaciones al día: API de Hiro.
 *  · Dinero en aplicaciones: DefiLlama. Usuarios al día: informe de Stacks del
 *    tercer trimestre.
 *  · Emisión: SIP-031 y SIP-045. Cambia con PoX-6, previsto para 2027.
 *  · Mercados y retirada: API de Kraken y Bitvavo, web de Bit2Me.
 */
export const metadata = metadatosGuia("stacks", {
  alternates: { canonical: "/guias/stacks" },
  title: "Qué es Stacks (STX): la capa de Bitcoin",
  description:
    "Qué es Stacks (STX), qué toma de Bitcoin y qué no, quién guarda los bitcoins de sBTC y cuánto paga de verdad bloquear STX, con calculadora y riesgos.",
  openGraph: {
    title: "Qué es Stacks (STX): lo que toma de Bitcoin y lo que paga bloquearlo",
    description:
      "Cómo funciona, por qué paga en bitcoin, quién guarda los fondos de sBTC y cuánto tiene que caer STX para que pierdas. Con calculadora y quiz.",
    type: "article",
  },
});

const SLUG = "stacks";

const SECCIONES = [
  { id: "que-es", label: "Qué es" },
  { id: "como-funciona", label: "Cómo funciona" },
  { id: "capa-2", label: "¿Es una capa 2?" },
  { id: "sbtc", label: "Qué es sBTC" },
  { id: "uso", label: "Uso real" },
  { id: "moneda", label: "La moneda STX" },
  { id: "staking", label: "Bloquear STX" },
  { id: "espana", label: "Desde España" },
  { id: "riesgos", label: "Riesgos" },
  { id: "preguntas", label: "Preguntas" },
  { id: "quiz", label: "Quiz" },
];

const PASOS = [
  { titulo: "Los mineros pujan", texto: "Gastan bitcoin de verdad en la red Bitcoin. Quien más pone tiene más opciones de ganar el turno." },
  { titulo: "Uno gana el turno", texto: "Durante unos diez minutos crea los bloques y se lleva STX nuevos y las comisiones." },
  { titulo: "Los firmantes aprueban", texto: "Cada bloque necesita el visto bueno de firmantes que sumen el 70 % del peso." },
  { titulo: "Bitcoin lo sella", texto: "La huella de lo ocurrido en ese turno queda anotada en Bitcoin en el siguiente." },
];

/** sBTC en circulación. `ancho`: cifra / 4.528 × 100. */
const SBTC = [
  { fecha: "2 de marzo", cifra: "4.528", ancho: 100 },
  { fecha: "14 de abril", cifra: "4.101", ancho: 90.6 },
  { fecha: "30 de julio", cifra: "2.799", ancho: 61.8 },
  { fecha: "29 de noviembre", cifra: "2.491", ancho: 55 },
  { fecha: "27 de diciembre", cifra: "1.130", ancho: 25 },
];

/** STX nuevos por bloque de Bitcoin. `ancho`: cifra / 1.140 × 100. */
const EMISION = [
  { nombre: "Para los mineros", que: "Premio por crear bloques", cifra: "1.000 STX", ancho: 87.7 },
  { nombre: "Para la Dotación", que: "La caja común del proyecto", cifra: "1.140 STX", ancho: 100 },
];

/** Satoshis por STX en cada ciclo, contrato pox-5. `ancho`: cifra / 1,62 × 100. */
const CICLOS = [
  { nombre: "Ciclo 141", que: "Agosto", cifra: "0,76 sats", ancho: 46.9 },
  { nombre: "Ciclo 143", que: "Septiembre", cifra: "0,90 sats", ancho: 55.9 },
  { nombre: "Ciclo 145", que: "Octubre", cifra: "1,62 sats", ancho: 100 },
  { nombre: "Ciclo 147", que: "Noviembre", cifra: "1,17 sats", ancho: 72.1 },
  { nombre: "Ciclo 149", que: "Diciembre", cifra: "1,04 sats", ancho: 64.6 },
];

export default async function StacksPage() {
  const d = await datosDeGuia(SLUG);

  return (
    <div className="gbc-wrap">
      <GuideBreadcrumbJsonLd slug={SLUG} />
      <SiteNav {...d.nav} />

      <header className="gbc-hero">
        <h1 className="gbc-hero-title">
          Qué es Stacks (STX), la criptomoneda<br />
          <span className="gbc-hero-gold">que se apoya en Bitcoin y reparte bitcoin</span>
        </h1>
        <p className="gbc-respuesta">
          <strong>Stacks es una red para ejecutar aplicaciones que deja su historial sellado en Bitcoin, y STX es
          su criptomoneda.</strong> Quien bloquea STX cobra en bitcoin, que ponen los mineros de la red. Bitcoin
          protege ese historial, pero no vigila las aplicaciones ni guarda los fondos: de eso responden otros.
        </p>
        <p className="gbc-revisado">Revisada el <strong>27 de diciembre de 2026</strong> · Pagos, firmantes y bitcoins guardados, leídos ese día en las propias redes</p>
      </header>

      <GuiaIndice slug={SLUG} secciones={SECCIONES} />

      {/* ── 1 ── */}
      <GuiaSeccion
        id="que-es"
        n={1}
        color="cielo"
        rotulo="Lo básico"
        titulo="Qué es Stacks y quién está detrás"
        enUnaLinea="Una red de aplicaciones apoyada en Bitcoin, nacida como Blockstack en 2013, cuya moneda vale un 95,3 % menos que en su máximo de 2024."
      >
        <div className="gbc-body">
          <p>
            <Termino slug="bitcoin">Bitcoin</Termino> sirve para guardar y enviar dinero, y poco más. No tiene
            préstamos, ni intercambios, ni programas complejos. Stacks es otra{" "}
            <Termino slug="blockchain">blockchain</Termino>, pegada a ella, que sí ejecuta{" "}
            <Termino slug="smart-contract">contratos inteligentes</Termino>.
          </p>
          <p>
            Piensa en un notario que solo sella documentos. Al lado hay una oficina donde se firman los contratos. Cada
            diez minutos, la oficina lleva un resumen al notario y él lo sella.{" "}
            <strong>El notario garantiza que nadie cambie los papeles después, pero no lee lo que dicen.</strong>{" "}
            Bitcoin es el notario; Stacks, la oficina.
          </p>
          <h3 className="gbc-sub">De Blockstack a Stacks Labs</h3>
          <p>
            Muneeb Ali y Ryan Shea fundaron Blockstack en 2013, cuando estudiaban en Princeton. La red actual arrancó en
            enero de 2021. La empresa pasó a llamarse Hiro, y hoy quien más desarrolla la red es Stacks Labs. Ali la
            dirige desde el 15 de octubre de 2026.
          </p>
          <h3 className="gbc-sub">La venta que aprobó el supervisor de Estados Unidos</h3>
          <p>
            En julio de 2019, la SEC, que vigila allí los mercados, dio vía libre a su venta de monedas. Fue la primera
            aprobada con la norma llamada Regulation A+. Recaudó unos 15,5 millones de dólares, a precios de entre 0,12 y
            0,30 dólares por STX. Hoy vale 0,18:{" "}
            <strong>quien pagó 0,30 dólares hace siete años sigue perdiendo.</strong>
          </p>
          <p>
            La SEC investigó después a la empresa. En julio de 2024 le comunicó que cerraba el caso sin proponer
            sanción. Eso no es una absolución: solo dice que, con lo que sabía entonces, no iba a actuar.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>STX en cifras</th><th>27 de diciembre de 2026</th></tr></thead>
            <tbody>
              <tr><td><strong>Precio de 1 STX</strong></td><td>0,1676 euros (0,18 dólares)</td></tr>
              <tr><td><strong><Termino slug="market-cap">Capitalización</Termino></strong></td><td>Unos 317 millones de euros, puesto 112</td></tr>
              <tr><td><strong><Termino slug="ath">Máximo histórico</Termino></strong></td><td>3,59 euros, el 1 de abril de 2024: hoy está <strong>un 95,3 %</strong> por debajo</td></tr>
              <tr><td><strong>Último mes y último año</strong></td><td>−31,0 % y −25,5 %, en euros</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            <strong>¿Por qué ha caído este mes?</strong> Casi todo ocurrió entre el 3 y el 6 de diciembre: STX perdió un
            27 % y bitcoin, otro 27 %. Bitcoin recuperó después una parte y STX no. No hemos encontrado ninguna causa
            propia de Stacks que se pueda demostrar.
          </p>
        </div>
        <p className="gbc-fuente">
          Precio y variaciones: CoinGecko. Historia, venta de 2019 y cierre de la investigación: The Block; la web de la
          SEC no se pudo consultar. Cargo de Muneeb Ali: informe de Stacks del tercer trimestre de 2026.
        </p>
      </GuiaSeccion>

      {/* ── 2 ── */}
      <GuiaSeccion
        id="como-funciona"
        n={2}
        color="lila"
        rotulo="Por dentro"
        titulo="Cómo funciona: mineros que gastan bitcoin para ganar STX"
        enUnaLinea="Los mineros pagan bitcoin por el turno, los firmantes aprueban cada bloque y Bitcoin guarda la huella de todo."
      >
        <div className="gbc-body">
          <p>
            Un <Termino slug="minero">minero</Termino> de Bitcoin gasta electricidad. Uno de Stacks gasta bitcoins. Ese
            bitcoin no se destruye: va a quienes bloquean sus STX. El sistema se llama «prueba de transferencia», o PoX.
          </p>
        </div>
        <PanelDatos color="cielo" rotulo="Un turno, paso a paso" titulo="Qué pasa cada diez minutos, más o menos">
          <ol className="stx-pasos gbc-pasteles">
            {PASOS.map((p, i) => (
              <li key={p.titulo}>
                <span className="stx-paso-n" aria-hidden="true">{i + 1}</span>
                <h3>{p.titulo}</h3>
                <p>{p.texto}</p>
              </li>
            ))}
          </ol>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 26 }}>
          <h3 className="gbc-sub">Qué cambió la actualización Nakamoto</h3>
          <p>
            Hasta octubre de 2024 había un bloque de Stacks por cada bloque de Bitcoin: esperabas diez minutos o más.
            Con Nakamoto, el ganador crea muchos bloques en su turno y tu operación entra en segundos.
          </p>
          <p>
            Hay dos niveles de seguridad. Primero, el sí de los firmantes, que es casi inmediato. Después, el sello de
            Bitcoin en el turno siguiente. A partir de ahí,{" "}
            <strong>para borrar tu operación habría que reescribir Bitcoin</strong>. Eso es tomar prestada su{" "}
            <Termino slug="finalidad">finalidad</Termino>.
          </p>
          <h3 className="gbc-sub">Los firmantes son pocos y muy desiguales</h3>
          <p>
            En el ciclo actual hay 37 firmantes. Los dos mayores suman el 32,6 % del peso. Como hace falta un 70 % para
            aprobar un bloque, si esos dos se apagan, la red se detiene. Ya ha pasado, como cuentan los riesgos.
          </p>
        </div>
        <p className="gbc-fuente">
          Funcionamiento: documentación oficial de Stacks. Firmantes y su peso: API de Hiro, ciclo 150, 27 de diciembre de
          2026.
        </p>
      </GuiaSeccion>

      {/* ── 3 ── */}
      <GuiaSeccion
        id="capa-2"
        n={3}
        color="menta"
        rotulo="La gran discusión"
        titulo="¿Es Stacks una capa 2 de Bitcoin? Lo que hereda y lo que no"
        enUnaLinea="Hereda de Bitcoin un historial muy difícil de borrar, pero no la revisión de sus contratos ni la custodia de los fondos."
      >
        <div className="gbc-body">
          <p>
            Una <Termino slug="capa-2">capa 2</Termino> es una red montada sobre otra que se apoya en su seguridad. La
            documentación oficial usa esa etiqueta. Otros la discuten, y los dos tienen parte de razón: depende de qué exijas para
            merecer el nombre.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Pregunta</th><th>Respuesta</th><th>Quién responde</th></tr></thead>
            <tbody>
              <tr><td><strong>¿Se puede borrar lo ya sellado?</strong></td><td>Solo reescribiendo Bitcoin</td><td>Bitcoin</td></tr>
              <tr><td><strong>¿Y si alguien aprueba algo falso?</strong></td><td>Bitcoin no lo sabe ni lo rechaza</td><td>Los firmantes y los nodos de Stacks</td></tr>
              <tr><td><strong>¿Puedes sacar tus bitcoins tú solo?</strong></td><td>No, si los pasaste a sBTC</td><td>Los firmantes de sBTC</td></tr>
              <tr><td><strong>¿Funcionaría sin Bitcoin?</strong></td><td>No: los turnos se deciden allí</td><td>Bitcoin</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            <strong>A favor</strong> de llamarla capa 2: no puede vivir sin Bitcoin y su historial queda anclado allí. Una{" "}
            <Termino slug="cadena-lateral">cadena lateral</Termino> normal no ofrece eso.
          </p>
          <p>
            <strong>En contra</strong>: no puedes recuperar tus bitcoins sin permiso de nadie. En{" "}
            <Termino slug="lightning-network">Lightning</Termino>, sí. En un{" "}
            <Termino slug="rollup">rollup</Termino> de <Link href="/guias/ethereum">Ethereum</Link> bien hecho, también.
            Lo admite un documento del propio proyecto, que actualizó Muneeb Ali: con la definición de Ethereum, «not a
            clear L2», no es claramente una capa 2.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/stacks/es-capa-2.webp">
          El documento «Is Stacks a Bitcoin L2?», en el repositorio del proyecto. El cuarto párrafo reconoce que los
          firmantes deciden si puedes retirar tus bitcoins.
        </GuiaCaptura>
        <p className="gbc-fuente">Documento «stacks-l2.md», repositorio de Stacks en GitHub, escrito antes de la actualización Nakamoto. Documentación oficial sobre la finalidad de Bitcoin.</p>
      </GuiaSeccion>

      {/* ── 4 ── */}
      <GuiaSeccion
        id="sbtc"
        n={4}
        color="amarillo"
        rotulo="Tu bitcoin, dentro"
        titulo="Qué es sBTC y quién guarda los bitcoins"
        enUnaLinea="Un sBTC es un recibo de un bitcoin que custodian 15 empresas; hacen falta 11 firmas para moverlo, y hoy circulan unos 1.130."
      >
        <div className="gbc-body">
          <p>
            Bitcoin no puede salir de su red. Para usarlo aquí, envías tus bitcoins a una dirección y recibes la misma
            cantidad en sBTC: un <Termino slug="token-envuelto">token envuelto</Termino>, es decir, un recibo. Al
            devolverlo, te entregan los bitcoins.
          </p>
          <p>
            Esa dirección es una <Termino slug="multifirma">multifirma</Termino>. La controlan 15 firmantes elegidos, y{" "}
            <strong>once de ellos tienen que estar de acuerdo</strong>. No son los mismos que aprueban los bloques. En
            diciembre de 2026 entraron cinco nuevos, entre ellos Meria, una plataforma francesa.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/stacks/firmantes-sbtc.webp">
          El anuncio oficial del 22 de diciembre de 2026: Meria, Republic, Four Pillars, Blueprint y Validation Cloud se
          suman a quienes custodian los bitcoins.
        </GuiaCaptura>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <h3 className="gbc-sub">¿Están ahí los bitcoins? Sí, y se puede mirar</h3>
          <p>
            El 27 de diciembre circulaban 1.129,67 sBTC. Seguimos en Bitcoin el rastro de la dirección que los respalda:
            guardaba 1.129,67 bitcoins. Cuadra.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/stacks/respaldo-sbtc.webp">
          La dirección que respalda sBTC en mempool.space, un explorador público de Bitcoin. Cambia cada vez que se
          relevan los firmantes.
        </GuiaCaptura>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>Lo que no va tan bien es la demanda. En diez meses ha salido el 75 %:</p>
        </div>
        <PanelDatos color="coral" rotulo="sBTC en circulación, 2026" titulo="De 4.528 a 1.130 en diez meses">
          <ul className="stx-barras gbc-pasteles">
            {SBTC.map((s) => (
              <li key={s.fecha}>
                <span className="stx-barra-nombre">{s.fecha}</span>
                <span className="stx-barra" aria-hidden="true"><i style={{ width: `${s.ancho}%` }} /></span>
                <strong>{s.cifra}</strong>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            <strong>El último bajón lo explica casi por completo un solo destino.</strong> Entre el 4 y el 5 de diciembre
            salieron 1.339 bitcoins hacia una misma dirección. No sabemos de quién es ni por qué se fue. Sí enseña que
            sBTC depende de muy pocos clientes grandes.
          </p>
          <h3 className="gbc-sub">Entrar, salir y compararlo</h3>
          <p>
            Entrar pide un mínimo de 0,001 bitcoins, unos 47 euros, según la documentación. Salir tarda al menos seis
            bloques de Bitcoin, alrededor de una hora. Hay topes: 51 bitcoins por retirada y 151 en total cada 150
            bloques, más o menos un día. No son fijos: la gran salida de diciembre los superó con creces.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th></th><th>Bitcoin en tu cartera</th><th>sBTC</th><th>WBTC</th></tr></thead>
            <tbody>
              <tr><td><strong>Quién lo guarda</strong></td><td>Tú</td><td>15 firmantes, con 11 firmas</td><td>Una custodia profesional, con BitGo al frente</td></tr>
              <tr><td><strong>Dónde se usa</strong></td><td>En Bitcoin</td><td>En Stacks</td><td>Sobre todo en Ethereum</td></tr>
              <tr><td><strong>Cuánto circula</strong></td><td>—</td><td>1.130</td><td>Unos 117.500</td></tr>
              <tr><td><strong>Si falla quien lo guarda</strong></td><td>Solo dependes de ti</td><td>Puedes perderlo</td><td>Puedes perderlo</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">
          Circulación y firmas: contratos de sBTC. Salida de diciembre: mempool.space. Topes:
          servicio oficial de depósitos de sBTC. WBTC: CoinGecko. Todo, el 27 de diciembre de 2026.
        </p>
      </GuiaSeccion>

      {/* ── Anuncio de media guía ── */}
      <GuiaAnuncio producto="portfolio" variante="compacto" estado={d.estado} />

      {/* ── 5 ── */}
      <GuiaSeccion
        id="uso"
        n={5}
        color="cielo"
        rotulo="Lo que hay de verdad"
        titulo="Para qué se usa hoy: préstamos con bitcoin y poco más"
        enUnaLinea="Hay 42 millones de dólares en sus aplicaciones, casi todo en una de préstamos, y en torno a mil usuarios activos al día."
      >
        <div className="gbc-body">
          <p>
            La idea es poner bitcoin a trabajar con <Termino slug="defi">finanzas descentralizadas</Termino>. Esto es lo
            que se usa:
          </p>
          <ul>
            <li><strong>Zest, <Termino slug="lending">préstamos</Termino>.</strong> Dejas bitcoin como garantía y pides dólares digitales. Guarda 32,9 millones de dólares: casi 8 de cada 10 que hay en la red.</li>
            <li><strong>Granite, también préstamos.</strong> 5,8 millones.</li>
            <li><strong>Bitflow, un <Termino slug="dex">intercambio</Termino>.</strong> 1,7 millones. En el último mes, todos los intercambios de la red movieron 12,6 millones.</li>
            <li><strong>StackingDAO.</strong> Bloquea tus STX o tu bitcoin y te da un recibo que puedes usar mientras tanto. Son 49,4 millones, que se cuentan aparte.</li>
          </ul>
          <p>
            El total, 42 millones, queda lejos de los 194,2 millones de abril de 2024. La red procesó unas 21.700
            operaciones al día en la segunda quincena de diciembre, contando las técnicas.{" "}
            <strong>El propio proyecto cifra en 1.010 sus usuarios activos al día</strong>, de julio a septiembre. Es
            una red pequeña.
          </p>
          <h3 className="gbc-sub">La novedad de 2026: los bonos de bitcoin</h3>
          <p>
            Desde septiembre, grandes inversores bloquean bitcoin durante unos seis meses y cobran un objetivo del 3 % al
            año. Tienen que añadir STX por el 5 % de ese valor. Ya hay 2.774 bitcoins en cuatro bonos. Una parte entra
            por medio de sBTC; el resto se queda bloqueado en la red Bitcoin, a nombre de su dueño.
          </p>
          <p>
            La entrada directa está reservada a una lista de invitados, con un mínimo de 50 bitcoins. El resto solo entra
            a través de grupos, y esos usan sBTC.
          </p>
        </div>
        <p className="gbc-fuente">
          Dinero en aplicaciones: DefiLlama. Operaciones: API de Hiro, media del 16 al 26 de diciembre. Usuarios: informe
          de Stacks del tercer trimestre. Bonos: contrato pox-5 y resumen oficial del 15 de diciembre.
        </p>
      </GuiaSeccion>

      {/* ── 6 ── */}
      <GuiaSeccion
        id="moneda"
        n={6}
        color="lila"
        rotulo="La moneda"
        titulo="STX: para qué sirve, cuántos se crean y quién los tiene"
        enUnaLinea="Hay 1.893 millones de STX, no existe un máximo fijo y al ritmo de diciembre se crea cerca de un 5 % más cada año."
      >
        <div className="gbc-body">
          <p>
            STX paga las comisiones, premia a los mineros, da peso a los firmantes y acompaña a los bonos. A diferencia
            de Bitcoin, <strong>no tiene un tope escrito para siempre</strong>. En 2026 se ha visto bien.
          </p>
          <p>
            En abril, el premio de los mineros bajó de 1.000 a 500 STX por bloque de Bitcoin. En julio, otra votación lo
            devolvió a 1.000 y quitó las bajadas previstas. Votaron 87 personas o entidades, con 181,5 millones de STX,
            y casi todo fue un sí. A eso se suma la Dotación, una caja para financiar el proyecto, aprobada en 2025:
          </p>
        </div>
        <PanelDatos color="amarillo" rotulo="STX nuevos por cada bloque de Bitcoin" titulo="Lo que marcan las reglas: 2.140 en total">
          <ul className="stx-barras gbc-pasteles">
            {EMISION.map((e) => (
              <li key={e.nombre}>
                <span className="stx-barra-nombre">{e.nombre}<small>{e.que}</small></span>
                <span className="stx-barra" aria-hidden="true"><i style={{ width: `${e.ancho}%` }} /></span>
                <strong>{e.cifra}</strong>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Sobre el papel son 2.140 STX cada diez minutos. En la práctica entran menos: la Dotación solo cobra si hay
            turno, y uno de cada tres bloques de Bitcoin se quedó sin él. Medimos diez días de diciembre y salen unos
            1.770 por bloque. A ese ritmo serían 93 millones al año,
            un 4,9 % de lo que hay. Es <Termino slug="inflacion">inflación</Termino>, y la paga quien no bloquea.
          </p>
          <p>
            <strong>¿Quién los tiene?</strong> Cerca de 1,5 millones de direcciones. La mayor guarda 345,9 millones de
            STX, el 18,3 % del total. No hemos podido comprobar de quién es. Una dirección así puede ser de un{" "}
            <Termino slug="exchange">exchange</Termino>, con monedas de miles de clientes.
          </p>
        </div>
        <p className="gbc-fuente">
          Emisión: propuestas SIP-031 y SIP-045. Circulación y direcciones: API de Hiro, 27 de diciembre de
          2026. Ritmo real: cálculo propio con la circulación del 17 y del 27 de diciembre.
        </p>
      </GuiaSeccion>

      {/* ── 7 ── */}
      <GuiaSeccion
        id="staking"
        n={7}
        color="menta"
        rotulo="Cobrar en bitcoin"
        titulo="Bloquear STX: cuánto paga, cómo se hace y cuándo pierdes"
        enUnaLinea="Mil STX, unos 168 euros, cobraron en el último ciclo cerca de 49 céntimos en bitcoin; una caída del 7 % en un año se lo come."
      >
        <div className="gbc-body">
          <p>
            Bloqueas STX, ayudas a dar peso a un firmante y cobras una parte del bitcoin de los mineros. Durante años se
            llamó <em>stacking</em>. Desde julio de 2026 el proyecto lo llama{" "}
            <Termino slug="staking">staking</Termino>, y cambiaron las reglas:
          </p>
          <ul>
            <li><strong>Sin mínimo para ti.</strong> Eliges un gestor, que sí necesita reunir 50.000 STX entre todos. Cada uno puede poner su propio mínimo.</li>
            <li><strong>Por ciclos de dos semanas.</strong> De 1 a 96. Puedes pedir la salida antes: los STX se liberan al empezar el ciclo siguiente.</li>
            <li><strong>Tus STX no se mueven.</strong> Se bloquean en tu cuenta y el gestor nunca los tiene. No hay <Termino slug="slashing">castigo</Termino> que te los quite.</li>
            <li><strong>Cobras en sBTC</strong>, salvo que el gestor permita recibir bitcoin normal.</li>
          </ul>
          <h3 className="gbc-sub">Lo que ha pagado de verdad</h3>
          <p>
            Lo leímos en el contrato, no en un anuncio. La cifra son <Termino slug="satoshi">satoshis</Termino>, las
            cienmillonésimas de bitcoin, por cada STX bloqueado:
          </p>
        </div>
        <PanelDatos color="cielo" rotulo="Pago por STX y ciclo, antes de la comisión" titulo="Subió hasta octubre y ha bajado un 35 %">
          <ul className="stx-barras gbc-pasteles">
            {CICLOS.map((c) => (
              <li key={c.nombre}>
                <span className="stx-barra-nombre">{c.nombre}<small>{c.que}</small></span>
                <span className="stx-barra" aria-hidden="true"><i style={{ width: `${c.ancho}%` }} /></span>
                <strong>{c.cifra}</strong>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Con 1.000 STX, el último ciclo dejó 1.044 satoshis: unos 49 céntimos. Repetido un año entero y al precio de
            hoy, equivale a un 7,3 % bruto. Ese porcentaje sale alto, en parte, porque STX se ha abaratado. Y no está
            garantizado, por tres motivos:
          </p>
          <ul>
            <li><strong>Depende de los mineros.</strong> Gastan bitcoin para ganar STX nuevos. Si STX vale menos, les interesa pujar menos.</li>
            <li><strong>Los bonos cobran antes.</strong> Con un 3 % anual, los de hoy piden unos 3,3 bitcoins por ciclo. De lo que sobra, el 85 % es para quien solo bloquea STX: 4,96 bitcoins en el último ciclo. El otro 15 % va a una reserva.</li>
            <li><strong>El gestor se queda su parte.</strong> Y puede cambiarla.</li>
          </ul>
        </div>
        <GuiaCaptura archivo="/capturas/stacks/elegir-gestor.webp">
          La documentación oficial avisa: algunos gestores pueden subir su comisión hasta el 99,99 %, y otros tienen el
          techo en el 5 %. Mira ese techo antes de elegir.
        </GuiaCaptura>
        <Practica titulo="¿Cuánto tiene que caer STX para que pierdas?">
          <GuideStacksCalc />
        </Practica>
        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            Con los valores de partida: 1.000 STX durante 25 ciclos, casi un año, y un gestor que cobra el 5 %. Recibes
            unos 24.800 satoshis, 11,58 euros. Eso tapa una bajada de STX del 6,9 %. Si cae un 25 %, como en el último
            año, <strong>acabas perdiendo 30,32 euros</strong> de los 167,60 que tenías.
          </p>
          <h3 className="gbc-sub">Cómo se hace, en cuatro pasos</h3>
          <ol>
            <li>Pasa tus STX a una <Termino slug="wallet">cartera</Termino> tuya, como Leather o Xverse. Deja unos pocos sin bloquear para comisiones.</li>
            <li>Entra en su apartado de staking y compara gestores: comisión de hoy, techo y cada cuánto pagan.</li>
            <li>Elige cantidad y ciclos. En los últimos 100 bloques de cada ciclo, unas 17 horas, no se puede entrar ni salir.</li>
            <li>Comprueba en la cartera que el bloqueo aparece. Que la operación se envíe no significa que haya funcionado.</li>
          </ol>
        </div>
        <p className="gbc-fuente">
          Pagos y bonos: contrato pox-5, ciclos 141 a 149, leído el 27 de diciembre de 2026. Reglas: documentación
          oficial. Equivalencias en euros y porcentajes: cálculo propio.
        </p>
      </GuiaSeccion>

      {/* ── 8 ── */}
      <GuiaSeccion
        id="espana"
        n={8}
        color="amarillo"
        rotulo="Si vives en España"
        titulo="Stacks desde España: comprar STX y qué pide Hacienda"
        enUnaLinea="STX se compra con euros en Kraken, Bitvavo y Bit2Me; cada cobro en bitcoin tributa por lo que vale el día que llega."
      >
        <div className="gbc-body">
          <p>
            <strong>Comprar.</strong> El 27 de diciembre de 2026 ofrecían STX con euros Kraken, Bitvavo y Bit2Me, las
            tres autorizadas bajo <Termino slug="mica">MiCA</Termino>. Bitvavo cobra 1,9 STX por retirarlo, unos 32
            céntimos, con un mínimo de 6.
          </p>
          <p>
            <strong>Enviar.</strong> Una dirección normal de Stacks empieza por «SP». Si mandas STX a un exchange, mira
            si te pide un <Termino slug="memo">memo</Termino>: es el código que dice que el ingreso es tuyo. Sin él,
            puede quedarse perdido.
          </p>
          <p>
            <strong>Hacienda.</strong> Tener STX o bloquearlo no es una venta. Lo que cuenta es esto:
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Lo que haces</th><th>Lo que ve Hacienda</th></tr></thead>
            <tbody>
              <tr><td><strong>Cobras por bloquear STX</strong></td><td><Termino slug="rendimiento-del-capital-mobiliario">Rendimiento del capital mobiliario</Termino>: los euros que vale el bitcoin el día que lo recibes (consulta V1766-22, sobre staking en general)</td></tr>
              <tr><td><strong>Vendes después ese bitcoin</strong></td><td><Termino slug="ganancia-patrimonial">Ganancia o pérdida</Termino>, contando como coste lo que ya declaraste al cobrarlo</td></tr>
              <tr><td><strong>Cambias STX por otra cripto</strong></td><td>Una <Termino slug="permuta">permuta</Termino>: tributa como una venta</td></tr>
              <tr><td><strong>Vendes STX por euros</strong></td><td>Ganancia o pérdida, con el método <Termino slug="fifo">FIFO</Termino></td></tr>
              <tr><td><strong>Pasas bitcoin a sBTC</strong></td><td>No hay un criterio publicado para este caso. Guarda el rastro</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Un ejemplo: cobras 1.000 satoshis cuando bitcoin está a 46.670 euros. Declaras 47 céntimos. Es poco, pero
            hay gestores que pagan cada semana: son 52 apuntes al año. Descarga el historial con frecuencia.
          </p>
        </div>
        <p className="gbc-fuente">
          Mercados y retirada: API de Kraken y Bitvavo y web de Bit2Me, 27 de diciembre de 2026. El método completo, en la
          guía de <Link href="/guias/fiscalidad-cripto-espana">fiscalidad de las criptomonedas en España</Link>.
        </p>
      </GuiaSeccion>

      {/* ── 9 ── */}
      <GuiaSeccion
        id="riesgos"
        n={9}
        color="coral"
        rotulo="Lo que puede salir mal"
        titulo="Los riesgos de Stacks, con fechas y cifras"
        enUnaLinea="La red se ha parado varias veces, ALEX perdió 12,6 millones de dólares en dos robos y todo depende de pocos firmantes."
      >
        <div className="gbc-body">
          <ul>
            <li><strong>El precio.</strong> Ha caído un 95,3 % desde abril de 2024. Cobrar en bitcoin no te protege de la <Termino slug="volatilidad">volatilidad</Termino> de STX.</li>
            <li><strong>Paradas.</strong> La red estuvo unas 9 horas sin bloques en junio de 2024. En 2025 se detuvo tres veces: casi 5 horas el 19 de mayo, 7 horas y 41 minutos el 23 de mayo y unas 5 horas el 8 de julio. En esta última, dos grandes firmantes no habían actualizado su programa.</li>
            <li><strong>Robos en aplicaciones.</strong> ALEX, un intercambio, perdió unos 4,3 millones de dólares en mayo de 2024 y 8,3 millones el 6 de junio de 2025. La primera vez robaron claves; la segunda, usaron un fallo de su contrato. Zest perdió cerca de un millón en abril de 2024.</li>
            <li><strong>Los custodios de sBTC.</strong> Si once firmantes se ponen de acuerdo para robar, o les roban las claves, los bitcoins se van. Un cambio en Stacks no podría recuperarlos.</li>
            <li><strong>Reglas que cambian.</strong> El premio de los mineros cambió dos veces en 2026, y para 2027 se prepara otra revisión.</li>
            <li><strong>Un freno en pocas manos.</strong> La Dotación controla quién entra en los bonos. Puede también pausar los pagos, y volver a activarlos exigiría un <Termino slug="hard-fork">cambio de toda la red</Termino>.</li>
          </ul>
        </div>
        <GuiaCaptura archivo="/capturas/stacks/parada-mayo.webp">
          El informe oficial de la parada del 23 de mayo de 2025: 7 horas y 41 minutos sin un solo bloque, por un fallo al
          recibir operaciones muy grandes.
        </GuiaCaptura>
        <GuiaNota color="coral">
          <div className="gbc-nota-titulo">«Un fallo creó STX de la nada»: no fue eso</div>
          <div className="gbc-nota-cuerpo">
            <p>En abril de 2023 se descubrió un error que dejaba apuntar más STX bloqueados de los que tenías. No creó
            monedas: infló el peso de una dirección, que cobró de más a costa del resto. Se corrigió con varias
            actualizaciones.</p>
          </div>
        </GuiaNota>
        <p className="gbc-fuente">
          Paradas de 2025 y fallo de 2023: foro oficial de Stacks. Parada de 2024: Decrypt. Robos de ALEX: The Block y
          CoinDesk, con cifras de ALEX; otras estimaciones del segundo robo son más altas. Zest: prensa. Custodia y pausa: propuesta
          SIP-045 y documentación oficial.
        </p>
        <DisclaimerRiesgo variante="general" />
      </GuiaSeccion>

      {/* ── 10 ── */}
      <GuiaSeccion
        id="preguntas"
        n={10}
        color="cielo"
        rotulo="Dudas sueltas"
        titulo="Preguntas frecuentes sobre Stacks"
      >
        <div className="gbc-body stx-preguntas">
          <h3>¿STX y sBTC son lo mismo?</h3>
          <p>No. STX es la moneda de la red y su precio va por libre. sBTC es un recibo de bitcoin, pensado para valer lo mismo que un bitcoin.</p>
          <h3>¿Comprar STX es como comprar bitcoin?</h3>
          <p>No. No te da derecho a ningún bitcoin. En el último mes, bitcoin bajó un 14,7 % en euros y STX, un 31,0 %.</p>
          <h3>¿Puedo perder STX al bloquearlo?</h3>
          <p>La red no te los quita. Puedes perder dinero si baja su precio, y no puedes vender hasta que termine el ciclo en marcha.</p>
          <h3>¿Qué es el stacking y en qué se diferencia del staking?</h3>
          <p>Es el nombre antiguo. En otras redes te pagan con monedas nuevas de la misma red. Aquí te pagan con bitcoin que ponen los mineros.</p>
          <h3>¿Cuántos STX habrá?</h3>
          <p>No hay un máximo fijo. Circulan unos 1.893 millones, y al ritmo de diciembre se añadirían unos 93 millones al año.</p>
          <h3>¿Qué cartera sirve para STX?</h3>
          <p>Leather y Xverse guardan STX, sBTC y bitcoin con tu propia clave. Si pierdes la frase de recuperación, nadie te los devuelve.</p>
        </div>
      </GuiaSeccion>

      {/* ── Anuncio final ── */}
      <GuiaAnuncio producto="cursos" estado={d.estado} />

      {/* ── QUIZ ── */}
      <section id="quiz" className="gbc-section">
        <div className="gbc-gc">
          <h2 className="sr-only">Comprueba lo que sabes de Stacks</h2>
          {d.isRegistered ? <GuideStacksQuiz /> : <GuideQuizCuenta slug={SLUG} />}
        </div>
      </section>

      <GuiaFinal slug={SLUG}>
        <GuideInteractions {...d.interacciones} />
      </GuiaFinal>

      <Footer />
    </div>
  );
}
