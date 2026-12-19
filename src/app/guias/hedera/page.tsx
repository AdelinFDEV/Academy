import type { Metadata } from "next";
import { Layers, MessagesSquare } from "lucide-react";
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
import GuideHederaComisiones from "./GuideHederaComisiones";
import GuideHederaQuiz from "./GuideHederaQuiz";
import "./hedera.css";

/**
 * Guía «Qué es Hedera» (14-11-2026; revisada a fondo el 20-12-2026). Consulta
 * objetivo: «qué es hedera».
 *
 * Lo que tiene y las guías en español no: el hashgraph explicado con un
 * ejemplo de cuatro nodos y una marca de tiempo calculada; quién gobierna
 * hoy, nodo a nodo (incluido el de Repsol en La Rioja); una calculadora de
 * comisiones en dólares, con la subida por ocho del mensaje de HCS; la
 * actividad real medida en el nodo espejo frente a la capacidad anunciada; el
 * reparto real del staking (2,5 % máximo repartido entre más de 6.500 M); la
 * liberación de la tesorería con el salto previsto para el cuarto trimestre de
 * 2026; y lo que pide Hacienda.
 *
 * Datos leídos el 20-12-2026 en el nodo espejo público
 * (mainnet-public.mirrornode.hedera.com): 31 nodos (28 pagan la tasa entera
 * de 4.935 tinybars por HBAR y día, ≈1,80 % anual; Chainlink Labs, 2.352);
 * 13.523 M HBAR en staking, 8.656 M con derecho a recompensa; límite de
 * stake premiado de 6.500 M y 450 M por nodo; oferta liberada 44.349 M;
 * 450 M USDC emitidos (token 0.0.456858). Actividad: suma de los bloques del
 * 19-12-2026 en ese nodo espejo. Tesorería: hederacouncil.org/treasury,
 * datos del 8-12-2026 (Q4 2026 es previsión). Precio, puesto y
 * capitalización: CoinGecko, 20-12-2026. Todo, con sus fuentes, en
 * informes/guia-hedera-hoja-de-datos.md. Tarifas: docs.hedera.com «Fees»;
 * subida de HCS: blog de Hedera de julio de 2025 (v0.69, enero de 2026).
 * Staking: HIP-406. Al revisar la guía se vuelve a leer todo eso.
 */
export const metadata: Metadata = {
  alternates: { canonical: "/guias/hedera" },
  title: "Qué es Hedera (HBAR) y cómo funciona hashgraph",
  description:
    "Qué es Hedera (HBAR): por qué no es una blockchain, quién la gobierna, cuánto cuesta cada operación con calculadora, el staking sin bloqueo y qué pide Hacienda.",
  openGraph: {
    title: "Qué es Hedera (HBAR): hashgraph, el consejo de empresas y lo que cuesta usarla",
    description:
      "El hashgraph con un ejemplo, los 31 nodos que deciden, comisiones fijas en dólares, la tesorería que aún se libera, el staking sin bloqueo y Hacienda. Con quiz.",
    type: "article",
  },
};

const SLUG = "hedera";

const SECCIONES = [
  { id: "que-es", label: "Qué es" },
  { id: "hashgraph", label: "Hashgraph" },
  { id: "consejo", label: "El consejo" },
  { id: "comisiones", label: "Comisiones" },
  { id: "usos", label: "Para qué se usa" },
  { id: "hbar", label: "La moneda HBAR" },
  { id: "staking", label: "Staking" },
  { id: "espana", label: "Desde España" },
  { id: "riesgos", label: "Riesgos" },
  { id: "preguntas", label: "Preguntas" },
  { id: "quiz", label: "Quiz" },
];

const PASOS: { n: string; titulo: string; texto: string }[] = [
  { n: "1", titulo: "Ana recibe tu pago", texto: "Lo apunta en un «evento»: un registro con tu operación, la hora y una referencia a su evento anterior." },
  { n: "2", titulo: "Ana llama a Bea al azar", texto: "Le cuenta todo lo que sabe. Bea crea su propio evento, que apunta a dos padres: su último evento y el de Ana." },
  { n: "3", titulo: "Bea llama a Carla, Carla a Dani…", texto: "Cada llamada lleva lo que se sabe y el historial de quién se lo contó a quién. Es el «cotilleo sobre el cotilleo»." },
  { n: "4", titulo: "Todos tienen el mismo grafo", texto: "En pocas rondas, los cuatro guardan el mismo mapa de conversaciones. Con él, cada uno deduce cómo votarían los demás sin preguntarles." },
];

const NODOS = [
  "Google", "IBM", "Dell", "Deutsche Telekom", "LG", "Nomura", "FedEx", "Accenture", "Standard Bank",
  "Shinhan Bank", "Ubisoft", "McLaren Racing", "Chainlink Labs", "EDF", "Repsol",
];

const TARIFAS: { op: string; usd: string; ejemplo: string }[] = [
  { op: "Enviar HBAR", usd: "0,0001 $", ejemplo: "1.000 envíos: 0,10 $" },
  { op: "Enviar un token creado en Hedera", usd: "0,001 $", ejemplo: "1.000 envíos: 1 $" },
  { op: "Mensaje al servicio de consenso (HCS)", usd: "0,0008 $", ejemplo: "1 millón de mensajes: 800 $" },
  { op: "Asociar un token a tu cuenta", usd: "0,05 $", ejemplo: "Una vez por token" },
  { op: "Crear una cuenta", usd: "0,05 $", ejemplo: "Una vez" },
  { op: "Crear un token nuevo", usd: "1 $", ejemplo: "Una vez" },
];

const REPARTO: { cat: string; pct: string; para: string }[] = [
  { cat: "Ecosistema y desarrollo abierto", pct: "50,61 %", para: "Ayudas y programas para quien construye en la red" },
  { cat: "Acuerdos de compra", pct: "25,40 %", para: "HBAR vendidos a inversores en las rondas privadas y públicas" },
  { cat: "Gobierno y operación de la red", pct: "16,23 %", para: "Fundadores, empleados, colaboradores y el propio consejo" },
  { cat: "Desarrollo inicial y licencias", pct: "7,77 %", para: "El pago por la tecnología original" },
];

export default async function HederaPage() {
  const d = await datosDeGuia(SLUG);

  return (
    <div className="gbc-wrap">
      <GuideBreadcrumbJsonLd slug={SLUG} />
      <SiteNav {...d.nav} />

      <GuiaIndice slug={SLUG} secciones={SECCIONES} />

      <header className="gbc-hero">
        <h1 className="gbc-hero-title">
          Qué es Hedera (HBAR)<br />
          <span className="gbc-hero-gold">y por qué no es una blockchain</span>
        </h1>
        <p className="gbc-respuesta">
          <SimboloEstudio tipo="estrella" margen className="gbc-respuesta-estrella" retraso={200} />
          <strong><Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>Hedera es una red pública para pagos, tokens y registros, gobernada por un consejo de grandes
          empresas.</Anotacion></strong> No encadena bloques: ordena las operaciones con un algoritmo llamado <Anotacion tipo="underline" color="var(--azul)" grosor={2} retraso={1300}>hashgraph</Anotacion>, en pocos
          segundos y con comisiones fijas en dólares. Su moneda, HBAR, paga esas comisiones y se puede poner en
          staking sin bloquearla. La red es rápida y barata; a cambio, solo una treintena de organizaciones
          deciden y validan.
        </p>
        <p className="gbc-revisado">Revisada el <strong>20 de diciembre de 2026</strong> · Datos: nodo espejo de Hedera y CoinGecko, misma fecha</p>
      </header>

      {/* ── 1 ── */}
      <GuiaSeccion
        id="que-es"
        n={1}
        color="cielo"
        rotulo="Lo básico"
        titulo="Qué es Hedera y quién está detrás"
        enUnaLinea="Hedera es una red pública para pagos, tokens y registros, gobernada por un consejo de grandes empresas, y HBAR es su moneda."
      >
          <div className="gbc-body">
            <p>
              Hedera es una <Termino slug="capa-1">red de capa 1</Termino>: tiene sus propias reglas, sus propios
              nodos y su propia moneda, el HBAR. Sirve para lo mismo que otras redes públicas: enviar dinero, crear
              tokens y ejecutar <Termino slug="smart-contract">contratos inteligentes</Termino>. Lo que cambia es
              cómo se pone de acuerdo y quién la dirige.
            </p>
            <p>
              <Anotacion tipo="bracket" lados="left" color="var(--azul)" relleno={[2, 6, 2, 6]} iteraciones={1}>
              Conviene separar tres nombres que se usan como si fueran uno. <strong>Hashgraph</strong> es el
              algoritmo que ordena las operaciones. <strong>Hedera</strong> es la red que lo usa.
              <strong> HBAR</strong> es la moneda de esa red. Cuando alguien dice «Hedera Hashgraph», mezcla los
              dos primeros.
              </Anotacion>
            </p>
            <p>
              El algoritmo lo inventó Leemon Baird, que fundó la empresa Swirlds en 2015 con Mance Harmon. La red
              abrió al público en 2019. Hoy la gobierna el Consejo de Hedera, una sociedad formada por empresas como
              Google, IBM, Dell o la española Repsol.
            </p>
          </div>
          <div className="gbc-tabla-caja">
            <table className="gbc-tabla">
              <thead><tr><th>HBAR en cifras</th><th>20 de diciembre de 2026</th></tr></thead>
              <tbody>
                <tr><td><strong>Precio de 1 HBAR</strong></td><td>0,046 euros (0,049 dólares)</td></tr>
                <tr><td><strong><Termino slug="market-cap">Capitalización</Termino></strong></td><td>Unos 2.020 millones de euros, puesto 39</td></tr>
                <tr><td><strong><Termino slug="ath">Máximo histórico</Termino></strong></td><td>0,569 dólares, el 15 de septiembre de 2021: hoy está <Anotacion tipo="circle" relleno={[4, 8]} junta retraso={300}>un 91 %</Anotacion> por debajo</td></tr>
                <tr><td><strong>HBAR liberados</strong></td><td>44.349 millones de 50.000, el 88,7 %</td></tr>
              </tbody>
            </table>
          </div>
          <p className="gbc-fuente">Precio, capitalización, puesto y máximo: CoinGecko. HBAR liberados: nodo espejo de Hedera. Los dos, el 20 de diciembre de 2026.</p>
      </GuiaSeccion>

      {/* ── 2 ── */}
      <GuiaSeccion
        id="hashgraph"
        n={2}
        color="lila"
        rotulo="Cómo funciona"
        titulo="¿Hedera es una blockchain? Cómo funciona hashgraph"
        enUnaLinea="Hedera no encadena bloques: sus nodos se cuentan lo que saben, y con ese historial común calculan el orden sin votar."
      >
          <div className="gbc-body">
            <p>
              <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>No, Hedera no es una <Termino slug="blockchain">blockchain</Termino>.</Anotacion> En una blockchain, un nodo
              elegido mete operaciones en un bloque y lo engancha al anterior: una sola fila. En Hedera, cada nodo
              va anotando lo que oye en registros pequeños, llamados eventos. Cada evento apunta a dos eventos
              anteriores, así que el resultado no es una fila, sino una red de flechas que siempre miran al pasado.
              Eso se llama <Termino slug="grafo-aciclico-dirigido">grafo acíclico dirigido</Termino>.
            </p>
            <p>
              El <Termino slug="mecanismo-de-consenso">mecanismo de consenso</Termino> se entiende mejor con un
              ejemplo. Imagina que la red tiene cuatro <Termino slug="nodo">nodos</Termino>: Ana, Bea, Carla y Dani.
              Tú le mandas un pago a Ana.
            </p>
          </div>

          <PanelDatos
            color="lila"
            icono={<MessagesSquare size={20} strokeWidth={2.6} />}
            rotulo="Cuatro nodos y un pago"
            titulo="El hashgraph, paso a paso"
          >
            <ol className="hbar-pasos gbc-pasteles">
              {PASOS.map((p) => (
                <li key={p.n}>
                  <span className="hbar-paso-n" aria-hidden="true">{p.n}</span>
                  <strong>{p.titulo}</strong>
                  <p>{p.texto}</p>
                </li>
              ))}
            </ol>
          </PanelDatos>

          <div className="gbc-body" style={{ marginTop: 26 }}>
            <p>
              <SimboloEstudio tipo="estrella" margen semilla={7} />
              Ese último paso es la clave, y se llama <strong><Anotacion tipo="box" color="var(--lila)" grosor={2} relleno={[1, 5]} junta>votación virtual</Anotacion></strong>. En otras redes, los nodos se
              mandan votos para ponerse de acuerdo. En Hedera no hace falta: <Anotacion tipo="underline" color="var(--lila)" grosor={2} retraso={500}>si todos tienen el mismo historial de
              conversaciones, cada uno puede calcular qué votaría el resto</Anotacion>. Se ahorran millones de mensajes.
            </p>
            <p>
              Falta decidir el orden. Cada operación recibe una marca de tiempo: <Anotacion tipo="underline" color="var(--azul)" grosor={2} animar={false}>la mediana de los momentos en que
              cada nodo se enteró de ella</Anotacion>. Si Ana la oyó a las 10:00:00,20, Bea a las 0,25, Carla a las 0,31 y Dani
              a las 0,90, la marca queda en 0,28. Dani, lento o tramposo, no puede arrastrarla. Ningún nodo decide
              el orden por su cuenta, y eso limita el <Termino slug="mev">MEV</Termino>, el beneficio que saca en
              otras redes quien ordena las operaciones.
            </p>
            <p>
              El sistema es <Termino slug="tolerancia-a-fallos-bizantinos">tolerante a fallos bizantinos</Termino>:
              según la documentación de Hedera, aguanta mientras los nodos honrados sumen más de dos tercios del HBAR
              en staking, porque cada nodo pesa según lo que tiene vinculado. Hedera lo presenta además como
              asíncrono (aBFT): no necesita suponer que los mensajes llegan a tiempo. La <Termino slug="finalidad">finalidad</Termino> llega en segundos y <Anotacion tipo="underline" color="var(--menta)" animar={false}>es definitiva: lo confirmado no se
              reescribe</Anotacion>.
            </p>
          </div>
          <Postit color="amarillo" giro={-2}>
            <SimboloEstudio tipo="asterisco" color="cielo" className="postit-esquina" retraso={400} />
            <div className="postit-titulo">¿Y los «bloques» que enseña el explorador?</div>
            <div className="postit-cuerpo">
              <p>
                Si abres HashScan, el <Termino slug="explorador-de-bloques">explorador de bloques</Termino> de
                Hedera, verás números de bloque. Son un envoltorio: la red agrupa lo ya ordenado cada pocos segundos
                para que las herramientas de Ethereum lo entiendan. El 20 de diciembre de 2026 iba por el bloque
                103.729.863. El consenso no depende de ellos.
              </p>
            </div>
          </Postit>
      </GuiaSeccion>

      {/* ── 3 ── */}
      <GuiaSeccion
        id="consejo"
        n={3}
        color="amarillo"
        rotulo="El gobierno"
        titulo="Quién gobierna Hedera: un consejo de hasta 39 empresas"
        enUnaLinea="Un consejo de hasta 39 empresas valida, fija las tarifas y reparte la tesorería; hoy tienen nodo 31, entre ellas Repsol."
      >
          <div className="gbc-body">
            <p>
              El Consejo de Hedera tiene un máximo de 39 miembros. Cada uno tiene un voto igual y mantiene un nodo
              de la red. Según Hedera, cada miembro puede estar como mucho dos mandatos seguidos de tres años.
            </p>
            <p>
              El consejo concentra la <Termino slug="gobernanza">gobernanza</Termino>. Decide lo que en otras redes se
              discute en foros abiertos: las actualizaciones del
              software, las tarifas, la tasa de recompensa del staking y el uso de la tesorería. <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} animar={false}>Para cambiar el
              número total de HBAR hace falta la unanimidad de todos sus miembros.</Anotacion>
            </p>
            <p>
              A 20 de diciembre de 2026, el nodo espejo público de Hedera, un servidor que guarda una copia de todo el
              historial y deja consultarlo gratis, lista <strong><Anotacion tipo="box" color="var(--lila)" grosor={2} relleno={[1, 5]} junta>31 nodos</Anotacion></strong>, todos de miembros del consejo.
              Entre ellos:
            </p>
          </div>
          <ul className="hbar-nodos" aria-label="Algunas organizaciones con nodo en Hedera">
            {NODOS.map((n) => <li key={n}>{n}</li>)}
          </ul>
          <p className="gbc-fuente">
            Fuente: nodo espejo de Hedera (endpoint «network/nodes») y hederacouncil.org, consultados el 20 de
            diciembre de 2026. Entre los 31 nodos también están Swirlds, BitGo, DLA Piper, Tata Communications o
            la Bolsa de Nairobi.
          </p>
          <div className="gbc-body" style={{ marginTop: 24 }}>
            <p>
              Hay un nodo en España. Repsol entró en el consejo el 18 de diciembre de 2025 para trabajar en
              identidad digital de proveedores y empleados, y su nodo figura alojado en La Rioja. La lista también
              cambia hacia fuera: Boeing, por ejemplo, entró en su día y hoy no tiene nodo.
            </p>
            <p>
              ¿Es eso descentralización? <Anotacion tipo="circle" retraso={300} junta>A medias.</Anotacion> A favor: los que <Termino slug="validador">validan</Termino> son organizaciones conocidas, de países
              y sectores distintos, que responden con su nombre. En contra: son 31, <Anotacion tipo="underline" color="var(--coral)" grosor={2} animar={false}>ninguno puede entrar sin
              invitación y el mismo grupo que valida fija los precios</Anotacion>. Si te suena, es porque{" "}
              <Link href="/guias/canton"> Canton Network</Link> también se gobierna con grandes instituciones. La
              diferencia es que en Hedera cualquiera puede leer todas las operaciones; en Canton, no.
            </p>
          </div>
          <Postit color="amarillo" giro={1.5}>
            <SimboloEstudio tipo="nb" color="naranja" className="postit-esquina" retraso={400} />
            <div className="postit-titulo">Patentado, después abierto: qué es Hiero</div>
            <div className="postit-cuerpo">
              <p>
                El hashgraph nació patentado por Swirlds, y durante años fue la crítica más repetida. El 19 de enero
                de 2022 el consejo anunció que había votado comprar esa propiedad intelectual y publicar el código con
                licencia Apache 2.0, que deja usarlo y modificarlo libremente. En septiembre de 2024 cedió todo el
                código de la red a LF Decentralized Trust, la rama de la Linux Foundation para estas redes, donde vive
                como el proyecto Hiero.
              </p>
              <p>
                Ojo con la conclusión: <Termino slug="codigo-abierto">código abierto</Termino> no es red abierta. Cualquiera puede leer, copiar y mejorar
                Hiero. <Anotacion tipo="underline" color="var(--lila)" grosor={2} animar={false}>Conectar un nodo a la red principal de Hedera sigue siendo cosa del consejo.</Anotacion>
              </p>
            </div>
          </Postit>
      </GuiaSeccion>

      {/* ── Anuncio de media guía ── */}
      <GuiaAnuncio producto="cursos" variante="compacto" estado={d.estado} />

      {/* ── 4 ── */}
      <GuiaSeccion
        id="comisiones"
        n={4}
        color="menta"
        rotulo="Lo que cuesta"
        titulo="Cuánto cuesta usar Hedera: comisiones fijas en dólares"
        enUnaLinea="Cada operación cuesta un precio fijo en dólares que pagas en HBAR: enviar HBAR, una diezmilésima de dólar. Pero el consejo puede cambiarlo."
      >
          <div className="gbc-body">
            <p>
              En Ethereum o en Solana, la comisión sube cuando hay atasco: pagas el <Termino slug="gas">gas</Termino>
              {" "}que marque el mercado en ese minuto. <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>En Hedera cada operación tiene un precio fijado en dólares</Anotacion>,
              publicado en la documentación oficial. Lo pagas en HBAR, al cambio del momento.
            </p>
            <p>
              La consecuencia es útil para una empresa: sabe lo que le costará un millón de operaciones antes de
              hacerlas. <Anotacion tipo="underline" color="var(--lila)" grosor={2} retraso={600}>Si el HBAR sube, paga menos HBAR; si baja, más. En dólares, lo mismo.</Anotacion>
            </p>
          </div>
          <div className="gbc-tabla-caja">
            <table className="gbc-tabla">
              <thead><tr><th>Operación</th><th>Tarifa base</th><th>Ejemplo</th></tr></thead>
              <tbody>
                {TARIFAS.map((t) => (
                  <tr key={t.op}><td><strong>{t.op}</strong></td><td>{t.usd}</td><td>{t.ejemplo}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="gbc-fuente">
            Fuente: docs.hedera.com, «Fees», tabla de la red principal, consultada el 20 de diciembre de 2026. Son
            tarifas base: firmas adicionales y el gas de los contratos las suben.
          </p>
          <GuiaCaptura archivo="/capturas/hedera/documentacion-tarifas-hedera.webp">
            La página oficial de tarifas de Hedera. Desde el modelo de «tarifas simples» (HIP-1261), cada operación
            tiene un precio base en dólares y se le suman extras según lo que haga: más firmas, más datos.
          </GuiaCaptura>

          <Practica titulo="¿Cuánto te cuestan tus operaciones en Hedera?">
            <GuideHederaComisiones />
          </Practica>

          <div className="gbc-body" style={{ marginTop: 26 }}>
            <p>
              <SimboloEstudio tipo="exclamacion" color="coral" margen />
              Ahora el matiz que no cuentan las guías que venden Hedera por barata. <Anotacion tipo="underline" color="var(--coral)" retraso={300}>«Fija» no significa «para
              siempre».</Anotacion> En julio de 2025 la red anunció que el mensaje del servicio de consenso pasaba de 0,0001 a
              0,0008 dólares, ocho veces más, con la actualización de enero de 2026. Quien enviaba un millón de mensajes pasó de pagar 100 dólares a pagar 800.
            </p>
            <p>
              Sigue siendo barato. Pero te dice algo importante sobre Hedera: <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} animar={false}>las tarifas son estables mientras el
              consejo quiera que lo sean</Anotacion>.
            </p>
          </div>
      </GuiaSeccion>

      {/* ── 5 ── */}
      <GuiaSeccion
        id="usos"
        n={5}
        color="cielo"
        rotulo="Para qué sirve"
        titulo="Para qué se usa Hedera: tokens, mensajes y contratos"
        enUnaLinea="Sirve para crear tokens, sellar mensajes en el tiempo y ejecutar contratos de Ethereum, aunque su uso real está lejos de su capacidad."
      >
          <div className="gbc-body">
            <p>Hedera ofrece tres servicios de base. Los dos primeros no necesitan programar un contrato.</p>
          </div>
          <PanelDatos
            color="cielo"
            icono={<Layers size={20} strokeWidth={2.6} />}
            rotulo="Los servicios de la red"
            titulo="Tres servicios de base"
          >
            <ul className="hbar-servicios gbc-pasteles">
              <li>
                <span className="hbar-servicio-sigla">HTS</span>
                <strong>Servicio de tokens</strong>
                <p>Crea monedas, <Termino slug="stablecoin">stablecoins</Termino> o <Termino slug="nft">NFT</Termino> con una sola operación de 1 dólar. Las reglas (quién puede emitir, congelar o cobrar comisiones) vienen de serie.</p>
              </li>
              <li>
                <span className="hbar-servicio-sigla">HCS</span>
                <strong>Servicio de consenso</strong>
                <p>Publica mensajes en un «tema» y la red les pone sello de tiempo y orden. Sirve para registros de auditoría: demostrar qué pasó y cuándo sin guardar los datos en la red.</p>
              </li>
              <li>
                <span className="hbar-servicio-sigla">EVM</span>
                <strong>Contratos inteligentes</strong>
                <p>Hedera ejecuta la <Termino slug="evm">máquina virtual de Ethereum</Termino>, así que los contratos de <Link href="/guias/ethereum">Ethereum</Link> funcionan con pocos cambios.</p>
              </li>
            </ul>
          </PanelDatos>
          <div className="gbc-body" style={{ marginTop: 26 }}>
            <p>
              ¿Cuánto se usa de verdad? Las guías suelen repetir que Hedera admite «más de 10.000 operaciones por
              segundo». <Anotacion tipo="circle" retraso={200} junta>Es capacidad, no uso.</Anotacion> Contamos un día entero en el nodo espejo público: el 19 de diciembre
              de 2026 registró <strong>862.953 operaciones</strong>, <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} animar={false}>unas 10 por segundo</Anotacion>, un milésimo de esa capacidad.
              La cifra incluye las operaciones internas que lanzan algunos contratos. Así se repartían por tipos en el
              último recuento detallado, del 13 de noviembre:
            </p>
          </div>
          <div className="gbc-tabla-caja">
            <table className="gbc-tabla">
              <thead><tr><th>Tipo de operación</th><th>El 13-11-2026</th><th>Peso</th></tr></thead>
              <tbody>
                <tr><td><strong>Envíos de HBAR y tokens</strong></td><td>494.525</td><td>74,1 %</td></tr>
                <tr><td><strong>Llamadas a contratos (nativas y de tipo Ethereum)</strong></td><td>123.290</td><td>18,5 %</td></tr>
                <tr><td><strong>Mensajes al servicio de consenso</strong></td><td>44.291</td><td>6,6 %</td></tr>
                <tr><td><strong>Resto</strong></td><td>5.713</td><td>0,9 %</td></tr>
              </tbody>
            </table>
          </div>
          <p className="gbc-fuente">
            Recuentos propios de días completos (00:00 a 24:00, hora UTC) en mainnet-public.mirrornode.hedera.com:
            el del 19 de diciembre de 2026, sumando sus 38.567 bloques; el reparto por tipos, del 13 de noviembre
            (667.819 operaciones), con el endpoint «transactions». El ritmo no es uniforme: hay minutos con diez veces
            más operaciones que otros.
          </p>
          <div className="gbc-body" style={{ marginTop: 24 }}>
            <p>
              Dos datos más, del mismo nodo espejo y del 20 de diciembre de 2026. Hay unos 450 millones de USDC
              emitidos de forma nativa en Hedera, la versión de la stablecoin de Circle para esta red. Y el uso
              empresarial suele ser discreto: Repsol, por ejemplo, entró para trabajar en identidades digitales
              verificables, que no mueven dinero ni salen en las listas de volumen.
            </p>
          </div>
      </GuiaSeccion>

      {/* ── 6 ── */}
      <GuiaSeccion
        id="hbar"
        n={6}
        color="lila"
        rotulo="La moneda"
        titulo="HBAR: 50.000 millones creados de una vez, y aún saliendo de la tesorería"
        enUnaLinea="Los 50.000 millones de HBAR existen desde el principio; circula el 88,7 % y el consejo prevé soltar otro 7 % antes de que acabe 2026."
      >
          <div className="gbc-body">
            <p>
              <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>Todos los HBAR que habrá se crearon al lanzar la red: 50.000 millones.</Anotacion> No hay minería ni emisión
              nueva. Lo que sí hay es una tesorería que los va soltando, y eso es lo que mueve la{" "}
              <Termino slug="oferta-circulante">oferta circulante</Termino>.
            </p>
            <p>
              A 20 de diciembre de 2026, el nodo espejo marca <strong>44.349 millones de HBAR liberados</strong>, el
              88,7 % del total. El informe de la tesorería del consejo, con datos del 8 de diciembre, reparte así los
              50.000 millones:
            </p>
          </div>
          <div className="gbc-tabla-caja">
            <table className="gbc-tabla">
              <thead><tr><th>Para qué</th><th>Del total</th><th>Qué incluye</th></tr></thead>
              <tbody>
                {REPARTO.map((r) => (
                  <tr key={r.cat}><td><strong>{r.cat}</strong></td><td>{r.pct}</td><td>{r.para}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="gbc-fuente">
            Fuente: hederacouncil.org/treasury, datos del 8 de diciembre de 2026. Oferta liberada: nodo espejo de
            Hedera, endpoint «network/supply», 20 de diciembre de 2026.
          </p>
          <GuiaCaptura archivo="/capturas/hedera/tesoreria-consejo-hedera.webp">
            La página de tesorería del Consejo de Hedera, con datos al 8 de diciembre de 2026. Recuerda que el total
            de 50.000 millones solo puede cambiarse con el voto unánime del consejo, y publica por trimestres lo que
            sale y lo que prevé soltar.
          </GuiaCaptura>
          <div className="gbc-body" style={{ marginTop: 24 }}>
            <p>
              Mira ahora el calendario. La <Termino slug="liberacion-de-tokens">liberación</Termino> dio un salto a
              principios de 2025, del 76,51 % al 84,45 % en un trimestre. Después fue lenta: 85,56 % al cerrar 2025
              y 87,71 % al cerrar septiembre de 2026. Y para el final del cuarto trimestre el mismo informe prevé el{" "}
              <strong> <Anotacion tipo="circle" relleno={[4, 8]} animar={false} junta>95,74 %</Anotacion></strong>, es decir, 47.871 millones.
            </p>
            <p>
              Haz la cuenta. A 20 de diciembre, la oferta liberada apenas se ha movido desde noviembre: para cumplir
              la previsión faltarían por salir <Anotacion tipo="underline" color="var(--coral)" retraso={300}>unos 3.520 millones de HBAR en once días, un 8 % más de lo que
              ya circula</Anotacion>. Casi todos, 3.828 millones, van al programa de desarrollo del ecosistema. Que salgan de la
              tesorería no significa que se vendan en el mercado: pueden ir a ayudas o a cuentas que no venden. Pero
              es oferta nueva disponible, y conviene saberlo antes de comprar.
            </p>
            <p>
              Con el precio del 20 de diciembre, 0,0487 dólares (unos 0,046 euros), los 50.000 millones valdrían
              unos 2.430 millones de dólares: es el <Termino slug="fdv">FDV</Termino>. El HBAR llegó a 0,569 dólares el 15 de
              septiembre de 2021, su máximo histórico. Hoy está un 91 % por debajo.
            </p>
          </div>
      </GuiaSeccion>

      {/* ── 7 ── */}
      <GuiaSeccion
        id="staking"
        n={7}
        color="amarillo"
        rotulo="Rendimiento"
        titulo="Staking de HBAR sin bloqueo: cuánto da y por qué baja"
        enUnaLinea="El staking de HBAR no bloquea tus monedas y rinde como mucho un 1,8 % al año, menos si hay demasiados HBAR en staking."
      >
          <div className="gbc-body">
            <p>
              <SimboloEstudio tipo="estrella" margen semilla={12} />
              El <Termino slug="staking">staking</Termino> en Hedera es el más sencillo de las redes grandes. Eliges
              un nodo desde tu cartera y toda tu cuenta queda vinculada a él. Los HBAR no salen de tu cuenta: <Anotacion tipo="underline" color="var(--lila)" grosor={2} retraso={400}>puedes
              venderlos o moverlos cuando quieras</Anotacion>. No hay periodo de bloqueo ni{" "}
              <Termino slug="slashing">slashing</Termino>, el castigo que otras redes aplican si el nodo falla.
            </p>
            <p>Tres reglas del programa, tal como las fija su propuesta técnica (HIP-406):</p>
            <Llave color="azul">
            <ul>
              <li><strong>Cuentan los días completos.</strong> El periodo va de medianoche a medianoche, hora UTC. Si pones tu cuenta en staking a las diez de la mañana, ese día no cobra.</li>
              <li><strong>La recompensa no llega sola cada día.</strong> Se acumula y se paga cuando tu cuenta se mueve: al recibir o enviar HBAR, o al cambiar de nodo.</li>
              <li><strong><Anotacion tipo="underline" color="var(--coral)" grosor={2} animar={false}>Caduca al año.</Anotacion></strong> Solo se pueden cobrar los últimos 365 días. Si no mueves la cuenta en más de un año, pierdes lo anterior.</li>
            </ul>
            </Llave>
            <p>
              ¿Cuánto rinde? El consejo fija un máximo del 2,5 % anual, pero solo para los primeros 6.500 millones de
              HBAR que cobran recompensa. Si hay más, el mismo dinero se reparte entre más. El 20 de diciembre de 2026
              el nodo espejo marcaba una tasa máxima de 4.935 tinybars por HBAR y día; un tinybar es la cien millonésima
              parte de un HBAR. Pasado a un año, un <strong><Anotacion tipo="circle" retraso={300} junta>1,80 %</Anotacion></strong>. El nodo no se queda comisión.
            </p>
            <p>
              <SimboloEstudio tipo="exclamacion" color="coral" margen semilla={5} animar={false} />
              Ojo al elegir nodo. Cada uno tiene un tope de 450 millones de HBAR premiados. Si lo supera, la recompensa
              de ese nodo se reparte entre más y su tasa baja. Ese día, 28 de los 31 nodos pagaban la tasa entera. El
              de Chainlink Labs, el más cargado, pagaba 2.352 tinybars: un 0,86 % al año.
            </p>
            <p>
              Con números: 10.000 HBAR en staking todo un año, en un nodo sin tope superado, darían unos 180 HBAR. A
              0,0487 dólares, unos 8,8 dólares. Y si mañana más gente se suma al staking, esa cifra baja. Es una{" "}
              <Termino slug="delegacion">delegación</Termino> cómoda, <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} animar={false}>pero no un tipo de interés garantizado</Anotacion>.
            </p>
          </div>
          <GuiaCaptura archivo="/capturas/hedera/hashscan-nodos-consejo.webp">
            El panel de staking de HashScan, el explorador de Hedera, el 20 de diciembre de 2026: 13.523 millones de
            HBAR vinculados a nodos, 8.656 millones con derecho a recompensa frente a un máximo premiado de 6.500
            millones, y una tasa global del 1,684 %, por debajo del máximo del 1,801 %.
          </GuiaCaptura>
          <p className="gbc-fuente">
            Fuentes: HIP-406 y docs.hedera.com, «Staking», consultadas el 20 de diciembre de 2026; nodo espejo de
            Hedera, endpoints «network/stake» y «network/nodes», misma fecha.
          </p>
      </GuiaSeccion>

      {/* ── 8 ── */}
      <GuiaSeccion
        id="espana"
        n={8}
        color="menta"
        rotulo="Desde España"
        titulo="Hedera desde España: dónde guardar HBAR y qué pide Hacienda"
        enUnaLinea="Tu cuenta es un número, los tokens se asocian antes de recibirlos y el memo del exchange no se olvida; con Hacienda, HBAR es una criptomoneda más."
      >
          <div className="gbc-body">
            <p>
              Tienes dos opciones. Dejarlos en un <Termino slug="exchange">exchange</Termino>, que los custodia por
              ti, o guardarlos tú en una cuenta propia de Hedera: es la{" "}
              <Termino slug="autocustodia">autocustodia</Termino>. Hay carteras de la red que se instalan en el
              navegador o el móvil, y carteras físicas compatibles, que son una{" "}
              <Termino slug="cold-wallet">cold wallet</Termino>. Si usas un exchange, comprueba en la web de la CNMV
              que está autorizado bajo <Termino slug="mica">MiCA</Termino>.
            </p>
            <p>Hedera tiene tres costumbres propias que pillan a quien viene de otras redes:</p>
            <ul>
              <li><strong>Tu dirección es un número.</strong> Las cuentas tienen la forma 0.0.123456. Crear una cuesta 0,05 dólares, y alguien tiene que pagarlos: tu cartera o el exchange.</li>
              <li><strong>Para recibir un token, primero lo asocias.</strong> Si alguien te envía un token de Hedera que tu cuenta no ha asociado, la operación puede fallar. Asociarlo cuesta 0,05 dólares, una sola vez.</li>
              <li><strong>El <Termino slug="memo">memo</Termino> del exchange.</strong> Muchos exchanges reciben todos los HBAR en una sola cuenta y te distinguen por un número de referencia. <Anotacion tipo="underline" color="var(--coral)" retraso={300}>Si lo olvidas al enviar, tus HBAR llegan, pero nadie sabe que son tuyos.</Anotacion> Recuperarlos depende del soporte, y tarda.</li>
            </ul>
          </div>
          <div className="gbc-body" style={{ marginTop: 26 }}>
            <p>
              Con Hacienda, HBAR es una criptomoneda más. Vender por euros, o cambiarlo por otra criptomoneda o por
              una stablecoin, genera una ganancia o pérdida patrimonial que va a la base del ahorro, aunque nunca
              hayas tocado euros. <Anotacion tipo="underline" color="var(--menta)" animar={false}>Tenerlos guardados, sin más, no tributa.</Anotacion>
            </p>
            <p>
              El staking tiene un detalle propio de Hedera. La Dirección General de Tributos trata estas
              recompensas como <Anotacion tipo="underline" color="var(--lila)" grosor={2} retraso={300}>rendimiento del capital mobiliario, valorado en euros cuando las recibes</Anotacion> (consulta
              V1766-22). Como Hedera las paga de golpe al mover la cuenta, ese día puedes cobrar meses de recompensa
              en una sola entrada. <SimboloEstudio tipo="check" color="menta" className="hbar-check" animar={false} />Apunta la fecha y el precio.
            </p>
            <p>
              Desde 2026 los exchanges de la UE informan a Hacienda de tus operaciones por la directiva DAC8. Si
              tienes más de 50.000 euros en criptomonedas custodiadas fuera de España a 31 de diciembre, toca el
              modelo 721. El método completo está en la guía de{" "}
              <Link href="/guias/fiscalidad-cripto-espana"> fiscalidad de las criptomonedas en España</Link>.
            </p>
          </div>
      </GuiaSeccion>

      {/* ── 9 ── */}
      <GuiaSeccion
        id="riesgos"
        n={9}
        color="coral"
        rotulo="Lo que puede salir mal"
        titulo="Los riesgos de Hedera y de HBAR"
        enUnaLinea="Pocos deciden mucho, sale oferta nueva de la tesorería y el uso real es modesto frente a lo que se anuncia."
      >
          <div className="gbc-body">
            <ul>
              <li><strong>Pocos deciden mucho.</strong> Treinta y una organizaciones validan, fijan tarifas y reparten la tesorería. <Anotacion tipo="underline" color="var(--coral)" grosor={2} animar={false}>Ya han multiplicado una tarifa por ocho.</Anotacion> Tú no votas.</li>
              <li><strong>Oferta que todavía sale.</strong> El consejo prevé liberar unos 3.520 millones de HBAR antes de que acabe 2026, un 8 % más de lo que circula hoy.</li>
              <li><strong>Las empresas pueden irse.</strong> Los mandatos son de seis años como mucho y algunos miembros ya no tienen nodo. Un nombre conocido en el consejo no es una promesa de uso.</li>
              <li><strong>Uso real modesto.</strong> Unas 10 operaciones por segundo el 19 de diciembre de 2026, frente a una capacidad anunciada de más de 10.000.</li>
              <li><strong>El staking puede rendir menos.</strong> Cuantos más HBAR se vinculan a nodos, menor es la tasa. No hay mínimo garantizado.</li>
              <li><strong>Errores operativos.</strong> Olvidar el memo o enviar un token a una cuenta que no lo ha asociado cuesta tiempo y, a veces, dinero.</li>
              <li><strong>El precio.</strong> La <Termino slug="volatilidad">volatilidad</Termino> es la de cualquier criptomoneda: <Anotacion tipo="underline" color="var(--coral)" retraso={200}>está un 91 % por debajo de su máximo de 2021</Anotacion>.</li>
            </ul>
          </div>
          <DisclaimerRiesgo variante="general" />
      </GuiaSeccion>

      {/* ── 10 ── */}
      <GuiaSeccion
        id="preguntas"
        n={10}
        color="cielo"
        rotulo="Dudas sueltas"
        titulo="Preguntas frecuentes sobre Hedera"
      >
        <div className="gbc-body hbar-preguntas">
          <h3>¿Hedera y HBAR son lo mismo?</h3>
          <p>No. Hedera es la red; HBAR, su moneda. Hashgraph es el algoritmo con el que la red ordena las operaciones.</p>
          <h3>¿Hedera es una blockchain?</h3>
          <p>No en sentido estricto. No encadena bloques: ordena las operaciones con un grafo de eventos. Los «bloques» del explorador son un envoltorio para las herramientas de Ethereum.</p>
          <h3>¿Quién controla Hedera?</h3>
          <p>El Consejo de Hedera, de hasta 39 empresas. El 20 de diciembre de 2026 tenían nodo 31, entre ellas Google, IBM, Dell y Repsol.</p>
          <h3>¿Cuántos HBAR hay?</h3>
          <p>50.000 millones, todos creados al lanzar la red. Circulan 44.349 millones, el 88,7 %, y el consejo prevé soltar unos 3.520 millones más antes de que acabe 2026.</p>
          <h3>¿Cuánto da el staking de HBAR?</h3>
          <p>Como mucho un 1,80 % al año, sin bloqueo ni slashing. Si un nodo supera su tope, su tasa baja.</p>
          <h3>¿Por qué un exchange me pide un memo para enviar HBAR?</h3>
          <p>Porque recibe los HBAR de muchos clientes en una sola cuenta. Sin el memo, tus monedas llegan, pero nadie sabe que son tuyas.</p>
        </div>
      </GuiaSeccion>

      {/* ── Anuncio final ── */}
      <GuiaAnuncio producto="portfolio" estado={d.estado} />

      {/* ── QUIZ ── */}
      <section id="quiz" className="gbc-section">
        <div className="gbc-gc">
          <h2 className="sr-only">Comprueba lo que sabes de Hedera</h2>
          {d.isRegistered ? <GuideHederaQuiz /> : <GuideQuizCuenta slug={SLUG} />}
        </div>
      </section>

      <GuiaFinal slug={SLUG}>
        <GuideInteractions {...d.interacciones} />
      </GuiaFinal>

      <Footer />
    </div>
  );
}
