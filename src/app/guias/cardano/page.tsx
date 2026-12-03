import type { Metadata } from "next";
import { BarChart3, Footprints, Route } from "lucide-react";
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
import Anotacion from "@/components/cuaderno/Anotacion";
import Postit from "@/components/cuaderno/Postit";
import SimboloEstudio, { Llave } from "@/components/cuaderno/SimboloEstudio";
import { datosDeGuia } from "@/lib/guiaDatos";
import GuideCardanoStaking from "./GuideCardanoStaking";
import GuideCardanoQuiz from "./GuideCardanoQuiz";
import "./cardano.css";

/**
 * Guía «Qué es Cardano» (13-11-2026; revisada a fondo el 03-12-2026).
 * Consulta objetivo: «qué es cardano».
 *
 * Está planteada como respuestas a las preguntas que la gente se hace de
 * verdad sobre Cardano (por qué va despacio, cuánto rinde el staking, si se
 * puede perder ADA), y no como una ficha técnica. Lo que tiene y las demás
 * no: el rendimiento medido en la propia red y lo que queda tras descontar las
 * monedas nuevas, el staking paso a paso con la regla del voto, cómo elegir
 * un pool, el ángulo de Hacienda y las críticas con sus cifras.
 *
 * LO QUE CADUCA, y de dónde sale cada cifra (todo leído el 03-12-2026):
 *  · Rendimiento, reserva, tesorería, saturación, pools, votos: Koios
 *    (api.koios.rest: epoch_info, totals, epoch_params, drep_epoch_summary).
 *  · Precio, puesto y máximo histórico: CoinGecko.
 *  · Dinero en aplicaciones (TVL): DefiLlama.
 *  · Leios y Dijkstra: cardano.org/hardforks e iog.io.
 * Al revisarla se cambian también RENDIMIENTO y PRECIO en GuideCardanoStaking
 * y la pregunta 3 del quiz.
 */
export const metadata: Metadata = {
  alternates: { canonical: "/guias/cardano" },
  title: "Qué es Cardano (ADA) y cuánto rinde su staking",
  description:
    "Qué es Cardano y cómo funciona ADA: por qué avanza despacio, cuánto rinde su staking con calculadora, cómo delegar paso a paso, Hacienda y sus críticas.",
  openGraph: {
    title: "Qué es Cardano (ADA): cómo funciona, cuánto rinde su staking y qué se le critica",
    description:
      "El método de Cardano, su staking sin bloqueo con calculadora, cómo delegar y elegir pool, quién decide en la red, Hacienda y las críticas con cifras. Con quiz y logro.",
    type: "article",
  },
};

const SLUG = "cardano";

const SECCIONES = [
  { id: "que-es", label: "Qué es" },
  { id: "despacio", label: "Por qué va despacio" },
  { id: "billetes", label: "Cómo funciona" },
  { id: "staking", label: "Cuánto rinde" },
  { id: "pool", label: "Cómo delegar" },
  { id: "gobierno", label: "Quién decide" },
  { id: "ada", label: "Cuántos ADA hay" },
  { id: "espana", label: "Desde España" },
  { id: "criticas", label: "Críticas y riesgos" },
  { id: "preguntas", label: "Preguntas" },
  { id: "quiz", label: "Quiz" },
];

/** Las cinco etapas del plan de Cardano. Fechas: cardano.org/hardforks. */
const ETAPAS = [
  { nombre: "Byron", cuando: "Sep 2017", que: "Nace la red. Solo sirve para enviar y recibir ADA, y la mantienen sus creadores." },
  { nombre: "Shelley", cuando: "Jul 2020", que: "Llega el staking: la red pasa a manos de quien tiene ADA y de cientos de pools independientes." },
  { nombre: "Goguen", cuando: "Sep 2021", que: "Contratos inteligentes. Cuatro años después del lanzamiento, ya se pueden crear aplicaciones." },
  { nombre: "Basho", cuando: "En curso", que: "Hacerla más rápida. Aquí entran Hydra, ya disponible, y Leios, en pruebas desde 2026." },
  { nombre: "Voltaire", cuando: "2024-2025", que: "El gobierno pasa a la comunidad: los cambios, y las propias actualizaciones, se votan con ADA." },
];

/** Cómo se delega, en orden. Depósito y plazos: parámetros de la red y cardano.org. */
const PASOS = [
  { titulo: "Ten los ADA en tu propia cartera", texto: "Una cartera de Cardano en la que la frase de recuperación la guardas tú. Desde un exchange no delegas tú: delega él." },
  { titulo: "Registra tu clave de staking", texto: "La cartera lo hace al delegar por primera vez. La red retiene un depósito de 2 ADA, que recuperas si un día te das de baja." },
  { titulo: "Elige un pool y delega", texto: "Firmas una operación que cuesta unas 0,17 ADA. Tus monedas no se mueven de tu cartera." },
  { titulo: "Delega también tu voto", texto: "Sin este paso no puedes retirar lo que ganes. Eliges un representante, o una de las dos opciones automáticas: abstenerte o «sin confianza»." },
  { titulo: "Espera el primer cobro", texto: "Llega entre 15 y 20 días después. Desde entonces cobras cada cinco días, y lo cobrado se suma solo a lo delegado." },
];

/** Dinero depositado en aplicaciones (TVL), en millones de dólares. DefiLlama, 3-12-2026.
 *  `cifra` va escrita: toLocaleString("es-ES") no pone el punto a los números de cuatro cifras. */
const TVL = [
  { red: "Ethereum", millones: 34_521, cifra: "34.521" },
  { red: "Solana", millones: 4_437, cifra: "4.437" },
  { red: "Cardano", millones: 42, cifra: "42" },
];
const TVL_MAX = Math.max(...TVL.map((t) => t.millones));

export default async function CardanoPage() {
  const d = await datosDeGuia(SLUG);

  return (
    <div className="gbc-wrap">
      <GuideBreadcrumbJsonLd slug={SLUG} />
      <SiteNav {...d.nav} />

      <GuiaIndice slug={SLUG} secciones={SECCIONES} />

      <header className="gbc-hero">
        <h1 className="gbc-hero-title">
          Qué es Cardano (ADA)<br />
          <span className="gbc-hero-gold">y cuánto rinde de verdad su staking</span>
        </h1>
        <p className="gbc-respuesta">
          <SimboloEstudio tipo="estrella" margen className="gbc-respuesta-estrella" retraso={200} />
          <strong><Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>Cardano es una blockchain para crear aplicaciones, construida despacio y a base de investigación
          revisada por otros científicos.</Anotacion></strong> Su moneda es <strong>ADA</strong>. Quien la tiene puede
          ponerla a rendir <Anotacion tipo="underline" color="var(--azul)" grosor={2} retraso={1300}>sin sacarla de su cartera y sin bloquearla</Anotacion>, a cambio de en torno a un 2 % al año.
          A Cardano se le reconoce el rigor y se le reprochan la lentitud y el poco uso.
        </p>
        <p className="gbc-revisado">Revisada el <strong>3 de diciembre de 2026</strong> · Datos: cardano.org, Input Output, Koios, DefiLlama y CoinGecko</p>
      </header>

      {/* ── 1 ── */}
      <GuiaSeccion
        id="que-es"
        n={1}
        color="cielo"
        rotulo="Lo básico"
        titulo="Qué es Cardano y quién está detrás"
        enUnaLinea="Cardano es una red para crear aplicaciones, y ADA, su moneda, sirve para pagar comisiones, hacer staking y votar."
      >
        <div className="gbc-body">
          <p>
            Cardano es una <Termino slug="blockchain">blockchain</Termino> pública, como Ethereum: <Anotacion tipo="underline" color="var(--azul)" grosor={2} retraso={300}>un registro
            compartido sobre el que se mueve dinero y se ejecutan programas</Anotacion>. Se lanzó en septiembre de 2017.
          </p>
          <p>
            La puso en marcha Charles Hoskinson, que había sido uno de los fundadores de Ethereum y salió del
            proyecto en 2014. Su empresa, Input Output, se encarga de la investigación y de buena parte del
            desarrollo. Junto a ella están la Fundación Cardano, que cuida del proyecto, y Emurgo, que busca
            empresas que lo usen. Desde 2024 se suma Intersect, una organización de miembros que coordina las
            actualizaciones y administra el presupuesto que aprueba la comunidad.
          </p>
          <p>
            Los nombres vienen de la historia de las matemáticas: Cardano, por Gerolamo Cardano, un matemático
            del siglo XVI; ADA, por Ada Lovelace, considerada la primera programadora.
          </p>
          <p>ADA, la moneda de Cardano, sirve para tres cosas dentro de la red:</p>
          <ul>
            <li><strong>Pagar las comisiones.</strong> Una transferencia sencilla cuesta unas 0,17 ADA, unos dos céntimos de euro en diciembre de 2026.</li>
            <li><strong>Hacer staking.</strong> Respaldas a quien valida la red y cobras una parte de lo que gana.</li>
            <li><strong>Votar.</strong> Cada ADA es un voto sobre los cambios de la red y sobre el gasto de su fondo común.</li>
          </ul>
        </div>

        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Cardano en cifras</th><th>Diciembre de 2026</th></tr></thead>
            <tbody>
              <tr><td><strong>Puesto por <Termino slug="market-cap">capitalización</Termino></strong></td><td>18.º</td></tr>
              <tr><td><strong>Precio de 1 ADA</strong></td><td>0,13 € (0,138 dólares)</td></tr>
              <tr><td><strong>ADA delegados en staking</strong></td><td>21.542 millones, el 55 % de los emitidos</td></tr>
              <tr><td><strong>Pools que produjeron algún bloque</strong></td><td>933 en una época de cinco días</td></tr>
              <tr><td><strong>Operaciones al día</strong></td><td>Unas 23.000</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">
          Precio y puesto: CoinGecko, 3 de diciembre de 2026. Staking, pools y operaciones: datos de la red en las
          épocas 669 a 671, leídos en Koios.
        </p>
      </GuiaSeccion>

      {/* ── 2 ── */}
      <GuiaSeccion
        id="despacio"
        n={2}
        color="lila"
        rotulo="La pregunta de siempre"
        titulo="¿Por qué Cardano avanza tan despacio?"
        enUnaLinea="Cardano publica y revisa cada pieza antes de construirla: gana solidez y pierde años frente a sus rivales."
      >
        <div className="gbc-body">
          <p>
            <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>Porque lo eligió así.</Anotacion> La mayoría de los proyectos programan primero y corrigen después. Cardano
            hace lo contrario: <Anotacion tipo="underline" color="var(--azul)" grosor={2} animar={false}>antes de construir una pieza, publica un estudio que explica cómo debería
            funcionar, y lo somete a la revisión de otros investigadores</Anotacion>, como se hace en la ciencia.
          </p>
          <p>
            Su <Termino slug="mecanismo-de-consenso">sistema para validar bloques</Termino>, <strong>Ouroboros</strong>, se presentó en 2017 en
            Crypto, uno de los congresos de criptografía de referencia, con una demostración matemática de su
            seguridad. Fue de los primeros de su tipo en pasar ese examen.
          </p>
          <p>
            El método tiene una ventaja y un coste. La ventaja: <Anotacion tipo="underline" color="var(--menta)" grosor={2} animar={false}>en nueve años la red no ha tenido ninguna parada completa</Anotacion>,
            aunque sí un susto serio, que está en el apartado de riesgos. El
            coste: <Anotacion tipo="underline" color="var(--lila)" grosor={2} retraso={600}>los contratos inteligentes llegaron cuatro años después del lanzamiento</Anotacion>, cuando otras redes
            ya tenían miles de aplicaciones y a sus usuarios. El plan se divide en cinco etapas:
          </p>
        </div>

        <PanelDatos
          color="amarillo"
          icono={<Route size={20} strokeWidth={2.6} />}
          rotulo="La hoja de ruta"
          titulo="Cinco etapas, de 2017 a hoy"
        >
          <ol className="ada-etapas gbc-pasteles">
            {ETAPAS.map((e, i) => (
              <li key={e.nombre}>
                <span className="ada-etapa-n">{i + 1}</span>
                <span className="ada-etapa-nombre">{e.nombre}<small>{e.cuando}</small></span>
                <span className="ada-etapa-que">{e.que}</span>
              </li>
            ))}
          </ol>
        </PanelDatos>

        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            Las dos últimas siguen abiertas. <strong>Leios</strong>, la pieza que debe multiplicar la capacidad,
            funciona desde junio de 2026 en una red de pruebas pública, donde llegó a procesar unas seis veces
            más que la red actual. Llegará a la red principal con una actualización llamada Dijkstra. En
            diciembre de 2026 apuntaba al primer trimestre de 2027 y seguía sin fecha.
          </p>
          <p>
            Cada una de esas actualizaciones es un <Termino slug="hard-fork">hard fork</Termino>: todos los
            ordenadores de la red cambian de reglas a la vez. La última, van Rossem, entró en julio de 2026.
          </p>
        </div>
        <p className="gbc-fuente">
          Etapas y actualizaciones: cardano.org. Pruebas de Leios: Input Output, 27 de agosto de 2026.
        </p>
      </GuiaSeccion>

      {/* ── 3 ── */}
      <GuiaSeccion
        id="billetes"
        n={3}
        color="menta"
        rotulo="Por dentro"
        titulo="Cómo funciona Cardano: monedas como billetes"
        pegatina="/cuaderno/lupa-pegatina.webp"
        enUnaLinea="Cardano lleva las cuentas con billetes, como Bitcoin: sabes lo que pagas antes de enviar, y programar encima es más difícil."
      >
        <div className="gbc-body">
          <p>
            Hay dos formas de llevar las cuentas en una blockchain. Ethereum usa <strong>saldos</strong>, como
            un banco: tu cuenta tiene 100 y, si pagas 30, pasa a tener 70.
          </p>
          <p>
            Cardano usa <strong><Anotacion tipo="circle" junta retraso={300}>billetes</Anotacion></strong>, como Bitcoin. No tienes «100 ADA»: tienes, por ejemplo, un
            billete de 60 y otro de 40. Para pagar 30 entregas el de 40 y recibes 10 de cambio. Cada operación
            gasta unos billetes y crea otros nuevos. A cada uno de esos billetes se le llama{" "}
            <Termino slug="utxo">UTXO</Termino>.
          </p>
          <p>Parece un detalle técnico, pero tiene dos efectos que notas como usuario:</p>
          <Llave color="azul" semilla={8}>
          <ul>
            <li><strong><Anotacion tipo="underline" color="var(--menta)" grosor={2} animar={false}>Sabes lo que vas a pagar antes de enviar.</Anotacion></strong> La comisión se calcula por adelantado y, si la operación va a fallar, tu cartera lo ve antes de enviarla y no te cuesta nada.</li>
            <li><strong><Anotacion tipo="underline" color="var(--coral)" grosor={2} animar={false}>Programar es más difícil.</Anotacion></strong> Dos personas no pueden gastar el mismo billete a la vez, así que las aplicaciones con mucha gente necesitan un diseño más cuidadoso. Es una de las razones de que tenga menos aplicaciones.</li>
          </ul>
          </Llave>
          <p>
            Sobre esa base se ejecutan los <Termino slug="smart-contract">contratos inteligentes</Termino>, y
            con ellos las aplicaciones de finanzas descentralizadas (<Termino slug="defi">DeFi</Termino>) y
            las <Termino slug="stablecoin">stablecoins</Termino>.
          </p>
          <p>
            Alrededor de la red principal hay dos piezas con nombre propio. <strong>Hydra</strong> es
            su <Termino slug="capa-2">capa 2</Termino>: canales donde un grupo cerrado opera casi al instante y
            ajusta cuentas después en Cardano. Existe desde 2025 y su uso real todavía es pequeño.{" "}
            <strong>Midnight</strong> es una red hermana centrada en la privacidad, creada por Input Output.
            Su moneda, NIGHT, nació en diciembre de 2025 dentro de Cardano, y su red principal arrancó en
            marzo de 2026.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── Anuncio de media guía ── */}
      <GuiaAnuncio producto="cursos" variante="compacto" estado={d.estado} />

      {/* ── 4 ── */}
      <GuiaSeccion
        id="staking"
        n={4}
        color="amarillo"
        rotulo="Lo que rinde de verdad"
        titulo="Cuánto rinde el staking de Cardano, con tu cifra"
        enUnaLinea="El staking de ADA rinde en torno a un 2 % al año en monedas, sin bloqueo ni castigos; descontada la emisión, unas tres décimas."
      >
        <div className="gbc-body">
          <p>
            El staking de Cardano rinde <strong><Anotacion tipo="box" color="var(--lila)" grosor={2} relleno={[1, 4]} animar={false}>en torno a un 2 % al año</Anotacion></strong>, cobrado en ADA. Es poco
            frente a otras redes, y tiene una explicación: es de los que menos riesgo le piden a quien delega.
          </p>
          <p>
            Cardano se valida con <Termino slug="prueba-de-participacion">prueba de participación</Termino>:
            los bloques los producen los <Termino slug="pool-de-staking">pools de staking</Termino>, y cuanto más ADA respalda a un pool, más
            bloques le tocan. Hacer <Termino slug="staking">staking</Termino> es prestar tu respaldo a uno de
            ellos y repartirse lo que gana.
          </p>
          <p>Lo que lo distingue de casi todas las demás redes son tres cosas:</p>
          <ul>
            <li><strong><Anotacion tipo="underline" color="var(--lila)" grosor={2} retraso={300}>Tu ADA no sale de tu <Termino slug="wallet">cartera</Termino>.</Anotacion></strong> <Termino slug="delegacion">Delegas</Termino> el derecho a validar, no las monedas. El pool no puede tocarlas.</li>
            <li><strong>No hay bloqueo.</strong> Puedes gastar o vender en cualquier momento, sin plazo de espera.</li>
            <li><strong><Anotacion tipo="underline" color="var(--lila)" grosor={2} animar={false}>No hay castigo.</Anotacion></strong> Si tu pool funciona mal, <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={700}>dejas de cobrar esos días, pero no pierdes monedas.</Anotacion> En otras redes, un fallo del <Termino slug="validador">validador</Termino> puede costarte parte de lo delegado: es el <Termino slug="slashing">slashing</Termino>.</li>
          </ul>
          <p>
            La cifra sale de la propia red. En la <Termino slug="epoca">época</Termino> 669, a finales de
            noviembre de 2026, Cardano repartió 6,14 millones de ADA entre los 21.496 millones delegados. Como
            un año tiene 73 épocas de cinco días, eso equivale a un <strong>2,1 % anual</strong>, ya descontado
            lo que se quedan los pools. Pon tu cifra:
          </p>
        </div>

        <GuideCardanoStaking />

        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            El ejemplo de partida: con 5.000 ADA al 2,1 % cobras 105 ADA en un año, 1,44 cada época. A 0,13 €
            por moneda son unos 13,65 € al año. Lo cobrado se suma solo a lo delegado, así que también rinde.
          </p>
          <p>
            <SimboloEstudio tipo="estrella" color="naranja" margen semilla={12} animar={false} />
            Y hay una cuenta que casi nunca se enseña. Ese 2,1 % no sale de la nada: son ADA que pasan de la
            reserva a la circulación. La reserva baja unos 9,7 millones de ADA cada época, unos 707 millones al
            año: un <strong>1,8 %</strong> de todas las monedas emitidas. <Anotacion tipo="underline" color="var(--lila)" grosor={2} retraso={300}>Quien delega gana un 2,1 % en monedas
            mientras el total crece un 1,8 %</Anotacion>, así que su parte del pastel sube unas tres décimas.
            Quien no delega pierde ese 1,8 % de peso cada año: es la <Termino slug="dilucion">dilución</Termino>.
          </p>
        </div>
        <p className="gbc-fuente">
          Cálculo propio con datos de la red (reparto y ADA delegados de la época 669; reserva de las épocas
          661 a 671), leídos en Koios el 3 de diciembre de 2026.
        </p>

        <Postit color="amarillo" giro={-1.5}>
          <SimboloEstudio tipo="nb" color="naranja" className="postit-esquina" retraso={400} />
          <div className="postit-titulo">Lo que la calculadora no puede decirte</div>
          <div className="postit-cuerpo">
            <p><Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} animar={false}>El rendimiento se cobra en ADA, no en euros.</Anotacion> Si tienes 5.000 ADA y ganas 105 en un año, tienes
            más monedas. Lo que valgan depende del precio, y <Anotacion tipo="underline" color="var(--coral)" grosor={2} animar={false}>ADA valía en diciembre de 2026 un 95 % menos que en
            su máximo de 2021</Anotacion>. El staking no te protege de eso: un 2 % al año no compensa una caída así.</p>
          </div>
        </Postit>
      </GuiaSeccion>

      {/* ── 5 ── */}
      <GuiaSeccion
        id="pool"
        n={5}
        color="cielo"
        rotulo="Cómo hacerlo bien"
        titulo="Cómo hacer staking de ADA y elegir un pool sin equivocarte"
        enUnaLinea="Delega desde tu propia cartera, delega también tu voto y elige un pool mediano que produzca bloques cada época."
      >
        <div className="gbc-body">
          <p>
            Hacer staking de ADA son cinco pasos que se dan una sola vez, desde la propia cartera. El cuarto
            es el que casi nadie cuenta, y <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>sin él no puedes retirar lo que ganes</Anotacion>.
          </p>
        </div>

        <PanelDatos
          color="lila"
          icono={<Footprints size={20} strokeWidth={2.6} />}
          rotulo="Paso a paso"
          titulo="Delegar tus ADA, en cinco pasos"
        >
          <ol className="ada-pasos gbc-pasteles">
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
            Sobre el cuarto paso: desde la actualización de enero de 2025, <Anotacion tipo="underline" color="var(--lila)" grosor={2} animar={false}>la red solo deja retirar las
            recompensas a quien ha delegado también su voto</Anotacion>. Las recompensas se acumulan igual mientras
            tanto, y no se pierden. La regla existe para que quien cobra participe, aunque sea absteniéndose,
            en el gobierno de la red. En marzo de 2026 se propuso eliminarla, pero en diciembre seguía en vigor.
          </p>
          <p>
            Queda elegir pool. Hay miles y casi todos rinden parecido: la diferencia entre acertar y fallar
            son décimas. Aun así conviene mirar cuatro cosas, y todas se ven en la cartera antes de delegar.
          </p>
        </div>

        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Qué mirar</th><th>Por qué importa</th><th>La referencia, en diciembre de 2026</th></tr></thead>
            <tbody>
              <tr><td><strong>Que no esté saturado</strong></td><td>Cada pool tiene un tope de ADA. Si lo supera, lo que reparte baja para todos sus delegadores.</td><td>El tope ronda los 78 millones de ADA</td></tr>
              <tr><td><strong>Lo que cobra</strong></td><td>Un pool se queda una cantidad fija por época y un porcentaje del resto. Un 0 % puede ser un gancho que sube después.</td><td>El fijo mínimo es de 170 ADA por época</td></tr>
              <tr><td><strong>Que produzca bloques</strong></td><td>Un pool muy pequeño puede pasar varias épocas sin que le toque ninguno, y esas épocas no cobras.</td><td>933 pools produjeron alguno en una época, de 2.877 registrados</td></tr>
              <tr><td><strong>Quién lo lleva</strong></td><td>Muchos pools son de una sola empresa con varios nombres. Repartir el staking mantiene la red en muchas manos.</td><td>Mira el operador, no solo el nombre</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">
          Tope de saturación, fijo mínimo y recuento de pools: parámetros y bloques de la red en las épocas 670 y
          671, leídos en Koios el 3 de diciembre de 2026.
        </p>

        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            El fijo pesa más de lo que parece. Un bloque paga de media unas 285 ADA. Si un pool pequeño produce
            uno solo en toda la época, <Anotacion tipo="underline" color="var(--coral)" grosor={2} animar={false}>los 170 del fijo se llevan casi el 60 %</Anotacion> antes de repartir nada. En un
            pool que produce veinte, ese mismo fijo no llega al 3 %. Por eso un pool diminuto con un porcentaje
            del 0 % puede rendir menos que uno mediano que cobra un 3 %.
          </p>
        </div>

        <Postit color="coral" giro={1.5}>
          <SimboloEstudio tipo="exclamacion" color="coral" className="postit-esquina" semilla={11} retraso={300} />
          <div className="postit-titulo">El error típico: hacer staking desde un exchange</div>
          <div className="postit-cuerpo">
            <p>Un <Termino slug="exchange">exchange</Termino> te ofrece «staking de ADA» con un botón, y a veces
            con un porcentaje más alto. Pero ahí las monedas no están en tu cartera: las tiene el exchange, y{" "}
            <Anotacion tipo="underline" color="var(--lila)" grosor={2} animar={false}>las ventajas de Cardano desaparecen</Anotacion>. Si el exchange bloquea las retiradas o quiebra, tu ADA va con
            él. Hacerlo desde tu propia cartera es <Termino slug="autocustodia">autocustodia</Termino>: <Anotacion tipo="underline" color="var(--menta)" grosor={2} animar={false}>cuesta
            diez minutos más y las monedas siguen siendo tuyas.</Anotacion> A cambio, guardar bien
            la <Termino slug="seed-phrase">frase de recuperación</Termino> pasa a ser cosa tuya.</p>
          </div>
        </Postit>
      </GuiaSeccion>

      {/* ── 6 ── */}
      <GuiaSeccion
        id="gobierno"
        n={6}
        color="lila"
        rotulo="Quién manda"
        titulo="Quién decide en Cardano: el voto de quien tiene ADA"
        enUnaLinea="Los cambios y el gasto de la tesorería se votan con ADA, pero dos de cada tres monedas con voto se abstienen."
      >
        <div className="gbc-body">
          <p>
            Durante años, los cambios en Cardano los decidían sus tres entidades fundadoras. Eso terminó entre
            septiembre de 2024 y enero de 2025, con dos actualizaciones que entregaron el <Termino slug="gobernanza">gobierno</Termino> a la
            comunidad.
          </p>
          <p>Desde entonces, <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>cualquier cambio importante necesita el visto bueno de tres grupos</Anotacion>:</p>
          <Llave color="azul" semilla={9}>
          <ul>
            <li><strong>Los representantes.</strong> Cada persona con ADA puede delegar su voto en un representante, llamado DRep, igual que delega su staking. También puede registrarse como representante y votar ella misma.</li>
            <li><strong>Los operadores de pools</strong>, que son quienes hacen funcionar la red.</li>
            <li><strong>Un comité constitucional</strong>, que comprueba que lo aprobado respeta la constitución del proyecto, en vigor desde febrero de 2025.</li>
          </ul>
          </Llave>
          <p>
            También se vota en qué se gasta la <Termino slug="tesoreria">tesorería</Termino>: un fondo común que
            recibe el 20 % de lo que la red reparte en cada época y paga el desarrollo. En diciembre de 2026
            guardaba 1.437 millones de ADA.
          </p>
          <p>
            El riesgo es el de cualquier votación: <Anotacion tipo="underline" color="var(--coral)" grosor={2} animar={false}>si vota poca gente, deciden unos pocos con mucho ADA.</Anotacion>{" "}
            Y vota poca. De los 16.092 millones de ADA con el voto delegado, 10.518 millones están en la
            abstención automática: dos de cada tres. Quien de verdad decide son los representantes que suman
            los otros 5.400 millones, en torno al 14 % de todas las monedas emitidas.
          </p>
        </div>
        <p className="gbc-fuente">
          Tesorería y reparto del voto: datos de la red en la época 671, leídos en Koios el 3 de diciembre de 2026.
          Órganos de gobierno: documentación de Cardano.
        </p>
      </GuiaSeccion>

      {/* ── 7 ── */}
      <GuiaSeccion
        id="ada"
        n={7}
        color="menta"
        rotulo="La moneda"
        titulo="Cuántos ADA existen y de dónde salen las recompensas"
        enUnaLinea="Hay un máximo de 45.000 millones de ADA y ya existe el 87 %: lo que paga el staking sale de una reserva que se va vaciando."
      >
        <div className="gbc-body">
          <p>
            ADA tiene un máximo fijado en el protocolo: <strong><Anotacion tipo="circle" junta retraso={300}>45.000 millones</Anotacion></strong>. En diciembre
            de 2026 ya se habían emitido 39.029 millones, el 87 %, y la mayor parte está{" "}
            <Termino slug="oferta-circulante">en circulación</Termino>. Los 5.971 millones restantes están guardados en una reserva, y de ahí sale lo
            que se paga por el staking.
          </p>
          <p>
            Cada época se libera un 0,3 % de lo que queda en la reserva, así que la cantidad repartida
            baja poco a poco con los años. <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={800}>Por eso el rendimiento del staking de Cardano tiende a ir a menos.</Anotacion>{" "}
            Cuando la reserva se agote, las recompensas saldrán solo de las comisiones.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th></th><th>Cardano (ADA)</th></tr></thead>
            <tbody>
              <tr><td><strong>Máximo de monedas</strong></td><td>45.000 millones</td></tr>
              <tr><td><strong>Ya emitidas</strong></td><td>39.029 millones (87 %)</td></tr>
              <tr><td><strong>En la reserva</strong></td><td>5.971 millones</td></tr>
              <tr><td><strong>Unidad más pequeña</strong></td><td>1 lovelace = 0,000001 ADA</td></tr>
              <tr><td><strong>Una época</strong></td><td>5 días</td></tr>
              <tr><td><strong>Primera recompensa</strong></td><td>Entre 15 y 20 días después de delegar</td></tr>
              <tr><td><strong>Plazo para retirar lo delegado</strong></td><td>Ninguno</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">
          Emisión y reserva: datos de la red en la época 671, leídos en Koios el 3 de diciembre de 2026. Plazos:
          cardano.org.
        </p>
      </GuiaSeccion>

      {/* ── 8 ── */}
      <GuiaSeccion
        id="espana"
        n={8}
        color="amarillo"
        rotulo="Si declaras en España"
        titulo="Cardano desde España: cómo se compra y qué paga a Hacienda"
        enUnaLinea="Compra en una plataforma autorizada y apunta cada cobro de staking: tributa por su valor en euros el día en que lo recibes."
      >
        <div className="gbc-body">
          <p>
            Desde España, ADA se compra en una plataforma autorizada, y sus recompensas de staking tributan
            cada vez que se cobran, aunque no las vendas. Son dos cosas que conviene tener claras antes de
            delegar.
          </p>
          <p>
            <strong>La compra.</strong> Desde el 1 de julio de 2026, en España solo pueden vender criptomonedas
            las plataformas autorizadas bajo el reglamento europeo <Termino slug="mica">MiCA</Termino>. Antes de
            enviar dinero, comprueba que la tuya figura en el registro de la CNMV. Después, lo que distingue a
            Cardano es sacar los ADA a tu cartera para delegarlos tú.
          </p>
          <p>
            <strong>Los impuestos.</strong> El criterio de la Dirección General de Tributos, desde la consulta
            V1766-22, es que lo cobrado por staking es un{" "}
            <Termino slug="rendimiento-del-capital-mobiliario">rendimiento del capital mobiliario</Termino>. Se
            valora en euros el día en que lo recibes y va a la base del ahorro.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Lo que haces</th><th>Lo que ve Hacienda</th></tr></thead>
            <tbody>
              <tr><td><strong>Cobras una recompensa de staking</strong></td><td>Un rendimiento, por su valor en euros ese día. En Cardano son hasta 73 cobros al año</td></tr>
              <tr><td><strong>Vendes ADA o lo cambias por otra criptomoneda</strong></td><td>Una <Termino slug="ganancia-patrimonial">ganancia o pérdida patrimonial</Termino>, calculada con el método <Termino slug="fifo">FIFO</Termino></td></tr>
              <tr><td><strong>Delegas, cambias de pool o delegas tu voto</strong></td><td>Nada: las monedas no cambian de manos</td></tr>
              <tr><td><strong>Guardas los ADA en tu propia cartera</strong></td><td>No cuentan para el <Termino slug="modelo-721">modelo 721</Termino>, que solo mira lo que te guarda una plataforma extranjera</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            Con el ejemplo de antes: 105 ADA cobrados en un año, a 0,13 €, son 13,65 € de rendimiento. Al
            19 % del primer tramo del ahorro, unos 2,60 € de impuesto. La cantidad es pequeña; el trabajo
            está en apuntar cada cobro con su fecha y su valor. Cómo se hace, y qué ocurre al vender, está en
            la guía de <Link href="/guias/fiscalidad-cripto-espana">fiscalidad cripto en España</Link>.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── 9 ── */}
      <GuiaSeccion
        id="criticas"
        n={9}
        color="coral"
        rotulo="Lo que puede salir mal"
        titulo="Lo que se le critica a Cardano, y sus riesgos"
        enUnaLinea="Cardano es sólida y está muy repartida, pero se usa poco, y el precio de ADA pesa mucho más que su staking."
      >
        <div className="gbc-body">
          <p>
            La crítica principal a Cardano cabe en una frase: <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>mucho rigor y poco uso</Anotacion>. El dinero depositado en sus
            aplicaciones, lo que se mide con el <Termino slug="tvl">TVL</Termino>, es una fracción mínima del
            de sus rivales:
          </p>
        </div>

        <PanelDatos
          color="amarillo"
          icono={<BarChart3 size={20} strokeWidth={2.6} />}
          rotulo="Dinero depositado en aplicaciones"
          titulo="Cardano, 42 millones de dólares: el puesto 33"
        >
          <ul className="ada-barras gbc-pasteles">
            {TVL.map((t) => (
              <li key={t.red}>
                <span className="ada-barra-nombre">{t.red}</span>
                <span className="ada-barra" aria-hidden="true"><i style={{ width: `${(t.millones / TVL_MAX) * 100}%` }} /></span>
                <strong>{t.cifra} M$</strong>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <p className="gbc-fuente">
          Valor depositado en aplicaciones de cada red, en millones de dólares. DefiLlama, 3 de diciembre de 2026.
        </p>

        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            La barra de Cardano casi no se ve, y esa es la noticia: Ethereum guarda unas 800 veces más y
            Solana, unas 100. <Anotacion tipo="underline" color="var(--coral)" grosor={2} animar={false}>Una red segura que se usa poco vale menos de lo que su tecnología promete.</Anotacion>{" "}
            El resto de críticas y riesgos:
          </p>
          <ul>
            <li><strong>Llega tarde.</strong> Cada mejora tarda años. Para cuando Cardano estrena algo, sus competidores llevan tiempo ofreciéndolo.</li>
            <li><strong>Depende mucho de una persona.</strong> Charles Hoskinson es la cara del proyecto, y sus opiniones mueven el ánimo de la comunidad más de lo que debería en una red descentralizada.</li>
            <li><strong>El rendimiento baja.</strong> El 2 % del staking irá a menos a medida que se vacíe la reserva.</li>
            <li><strong>El precio.</strong> ADA marcó su <Termino slug="ath">máximo histórico</Termino>, 3,09 dólares, en septiembre de 2021. El 3 de diciembre de 2026 valía 0,138: un 95 % menos. Esa <Termino slug="volatilidad">volatilidad</Termino> pesa mucho más que el staking.</li>
            <li><strong>Sin fondo cotizado al contado.</strong> A diferencia de Bitcoin y Ethereum, en diciembre de 2026 ADA no tenía ninguno aprobado en Estados Unidos. Grayscale retiró su solicitud en agosto de 2026, según el registro de la SEC.</li>
          </ul>
          <p>
            <Anotacion tipo="bracket" lados="left" color="var(--menta)" relleno={[2, 6, 2, 6]} iteraciones={1}>
              Y lo que tiene a favor, para ser justos: no ha sufrido paradas completas, su staking es de los
              que menos riesgo piden a quien delega, y es de las redes repartidas entre más operadores
              distintos.
            </Anotacion>
          </p>
          <p>
            Tampoco es infalible. El 21 de noviembre de 2025 una operación defectuosa partió la cadena en dos
            durante unas 14 horas. Unos <Termino slug="nodo">nodos</Termino> la aceptaban y otros no, hasta que
            los operadores actualizaron sus programas. No se perdieron fondos y los bloques siguieron saliendo,
            pero varios exchanges pausaron los depósitos y las retiradas de ADA mientras duró.
          </p>
        </div>
        <p className="gbc-fuente">
          Precio y máximo: CoinGecko, 3 de diciembre de 2026. Incidente de 2025: informes de Intersect y de cardano.org.
        </p>
        <DisclaimerRiesgo variante="general" />
      </GuiaSeccion>

      {/* ── 10 ── */}
      <GuiaSeccion
        id="preguntas"
        n={10}
        color="cielo"
        rotulo="Dudas sueltas"
        titulo="Preguntas frecuentes sobre Cardano y ADA"
        pegatina="/cuaderno/pregunta-pegatina.webp"
      >
        <div className="gbc-body ada-preguntas">
          <h3>¿Se puede perder ADA haciendo staking?</h3>
          <p>
            Por el staking en sí, no: tus monedas no salen de tu cartera, no se bloquean y la red no castiga a
            quien delega. Lo que sí puedes perder es valor, si el precio cae, o las propias monedas, si pierdes
            la frase de recuperación o las dejas en un exchange que falla.
          </p>
          <h3>¿Cuál es el mínimo para hacer staking de ADA?</h3>
          <p>
            La red no pone mínimo. Necesitas el depósito de 2 ADA, que se recupera, y unas décimas para las
            comisiones. Otra cosa es que compense: con 100 ADA al 2,1 % cobrarías unas 2 ADA en todo un año.
          </p>
          <h3>¿Cardano es mejor que Ethereum o que Solana?</h3>
          <p>
            Son apuestas distintas. Cardano ofrece comisiones previsibles y un staking sin bloqueo ni
            castigos. <Link href="/guias/ethereum">Ethereum</Link> y <Link href="/guias/solana">Solana</Link>{" "}
            tienen lo que a Cardano le falta: aplicaciones con mucho dinero y muchos usuarios dentro.
          </p>
          <h3>¿ADA tiene un máximo de monedas?</h3>
          <p>
            Sí: 45.000 millones, fijados en el protocolo. En diciembre de 2026 ya existía el 87 %, y el resto
            sale poco a poco de la reserva para pagar el staking y llenar la tesorería.
          </p>
          <h3>¿Cada cuánto se cobra el staking de Cardano?</h3>
          <p>
            Cada cinco días, al cerrar cada época. El primer cobro tarda más, entre 15 y 20 días, porque la
            red trabaja con una foto de las delegaciones tomada dos épocas antes.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── Anuncio final ── */}
      <GuiaAnuncio producto="portfolio" estado={d.estado} />

      {/* ── QUIZ ── */}
      <section id="quiz" className="gbc-section">
        <div className="gbc-gc">
          <h2 className="sr-only">Comprueba lo que sabes de Cardano</h2>
          {d.isRegistered ? <GuideCardanoQuiz /> : <GuideQuizCuenta slug={SLUG} />}
        </div>
      </section>

      <GuiaFinal slug={SLUG}>
        <GuideInteractions {...d.interacciones} />
      </GuiaFinal>

      <Footer />
    </div>
  );
}
