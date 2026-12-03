import { PowerOff, Scale } from "lucide-react";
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
import Anotacion from "@/components/cuaderno/Anotacion";
import Postit from "@/components/cuaderno/Postit";
import SimboloEstudio, { Llave } from "@/components/cuaderno/SimboloEstudio";
import PanelDatos from "@/components/guias/PanelDatos";
import GuiaSeccion from "@/components/guias/GuiaSeccion";
import { datosDeGuia } from "@/lib/guiaDatos";
import GuideSolanaCostes from "./GuideSolanaCostes";
import GuideSolanaQuiz from "./GuideSolanaQuiz";
import "./solana.css";

/**
 * Guía «Qué es Solana» (13-11-2026). Consulta objetivo: «qué es solana».
 *
 * El ángulo: Solana es un intercambio, velocidad a cambio de exigencia y de
 * un historial de caídas. Lo que tiene y las demás no: la tabla de paradas
 * con fecha, duración y causa; el depósito de las cuentas («rent»), que nadie
 * explica; y la cuenta de qué parte del staking es inflación.
 *
 * Al revisarla, empezar por «Alpenglow» y por la inflación: es lo que cambia.
 */
export const metadata: Metadata = {
  alternates: { canonical: "/guias/solana" },
  title: "Qué es Solana: velocidad, caídas y riesgos",
  description:
    "Qué es Solana y por qué es tan rápida: su reloj, lo que cuesta una transacción, las seis caídas de la red con fecha y causa, el staking de SOL y sus riesgos.",
  openGraph: {
    title: "Qué es Solana (SOL): por qué es tan rápida y qué ha pagado por ello",
    description:
      "El reloj de Solana, comisiones con calculadora, las caídas de la red una a una, Alpenglow, el staking de SOL y los errores típicos. Con quiz y logro.",
    type: "article",
  },
};

const SLUG = "solana";

const SECCIONES = [
  { id: "que-es", label: "Qué es" },
  { id: "velocidad", label: "Por qué es rápida" },
  { id: "costes", label: "Lo que cuesta" },
  { id: "caidas", label: "Las caídas" },
  { id: "validadores", label: "Quién la valida" },
  { id: "sol", label: "La moneda SOL" },
  { id: "ethereum", label: "Solana o Ethereum" },
  { id: "errores", label: "Errores típicos" },
  { id: "riesgos", label: "Riesgos" },
  { id: "quiz", label: "Quiz" },
];

/** Paradas completas de la red principal. Fuente: informes de incidencias de Solana. */
const CAIDAS = [
  { fecha: "14 sep 2021", horas: "17 h", causa: "Una avalancha de transacciones de bots en el lanzamiento de un token desbordó la red." },
  { fecha: "30 abr 2022", horas: "7 h", causa: "Bots compitiendo por acuñar NFT llegaron a enviar millones de peticiones por segundo." },
  { fecha: "1 jun 2022", horas: "4,5 h", causa: "Un fallo de programación en un tipo de transacción poco habitual hizo que los validadores no se pusieran de acuerdo." },
  { fecha: "30 sep 2022", horas: "6 h", causa: "Un validador mal configurado produjo bloques duplicados y destapó un fallo al resolver el conflicto." },
  { fecha: "25 feb 2023", horas: "19 h", causa: "Un bloque anormalmente grande saturó el sistema que reparte los bloques entre validadores." },
  { fecha: "6 feb 2024", horas: "5 h", causa: "Un fallo en la parte que carga los programas dejó a los validadores en bucle." },
];
/** Las horas de una parada, como número («4,5 h» → 4,5). */
const horasDe = (h: string) => Number(h.replace(" h", "").replace(",", "."));
const HORAS_MAX = Math.max(...CAIDAS.map((c) => horasDe(c.horas)));
const HORAS_TOTALES = CAIDAS.reduce((s, c) => s + horasDe(c.horas), 0);

export default async function SolanaPage() {
  const d = await datosDeGuia(SLUG);

  return (
    <div className="gbc-wrap">
      <GuideBreadcrumbJsonLd slug={SLUG} />
      <SiteNav {...d.nav} />

      <GuiaIndice slug={SLUG} secciones={SECCIONES} />

      <header className="gbc-hero">
        <h1 className="gbc-hero-title">
          Qué es Solana<br />
          <span className="gbc-hero-gold">y qué ha pagado por ser tan rápida</span>
        </h1>
        <p className="gbc-respuesta">
          <SimboloEstudio tipo="estrella" margen className="gbc-respuesta-estrella" retraso={200} />
          <strong><Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>Solana es una blockchain diseñada para ser rápida y barata</Anotacion></strong>: confirma operaciones en
          segundos y cada una cuesta una fracción de céntimo. Lo consigue pidiendo ordenadores muy potentes a
          quienes la mantienen, y eso tiene un precio: <Anotacion tipo="underline" color="var(--coral)" grosor={2} retraso={1300}>menos gente puede validarla, y la red se ha parado entera
          varias veces</Anotacion>. Su moneda es <strong>SOL</strong>.
        </p>
        <p className="gbc-revisado">Revisada el <strong>13 de noviembre de 2026</strong> · Datos técnicos: solana.com e informes de incidencias de la red</p>
      </header>

      {/* ── 1 ── */}
      <GuiaSeccion
        id="que-es"
        n={1}
        color="cielo"
        rotulo="Lo básico"
        titulo="Qué es Solana y para qué se usa"
        enUnaLinea="Solana es una red para ejecutar programas que apuesta por hacerlo todo en una sola cadena, rápida y barata."
      >
        <div className="gbc-body">
          <p>
            Solana es una <Termino slug="blockchain">blockchain</Termino> sobre la que se pueden ejecutar
            programas, igual que en Ethereum. La ideó Anatoly Yakovenko, un ingeniero que venía de Qualcomm, en
            2017, y la red principal arrancó en marzo de 2020.
          </p>
          <p>
            Su apuesta es distinta a la de casi todas las demás. En vez de repartir el trabajo entre varias
            redes, Solana intenta que <strong><Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>una sola red lo aguante todo</Anotacion></strong>, exprimiendo al máximo los
            ordenadores que la sostienen.
          </p>
          <p>Eso la ha hecho fuerte en los usos donde la velocidad y el coste mandan:</p>
          <Llave color="azul">
          <ul>
            <li><strong>Pagos con <Termino slug="stablecoin">stablecoins</Termino></strong>: mover dólares digitales cuesta menos de un céntimo.</li>
            <li><strong>Intercambio de monedas</strong> en un <Termino slug="dex">exchange descentralizado</Termino>, con órdenes que se ejecutan casi al instante.</li>
            <li><strong>Memecoins</strong>: crear y lanzar una moneda cuesta casi nada, para bien y para mal.</li>
            <li><strong><Termino slug="nft">NFT</Termino> y juegos</strong>, donde hay muchas operaciones pequeñas.</li>
          </ul>
          </Llave>
        </div>
      </GuiaSeccion>

      {/* ── 2 ── */}
      <GuiaSeccion
        id="velocidad"
        n={2}
        color="lila"
        rotulo="Cómo funciona"
        titulo="Por qué Solana es tan rápida: un reloj y muchas cajas"
        pegatina="/cuaderno/cronometro-pegatina.webp"
        enUnaLinea="Un reloj común ordena las operaciones y la red atiende muchas a la vez: de ahí un bloque nuevo cada 0,4 segundos."
      >
        <div className="gbc-body">
          <p>Dos ideas explican casi toda su velocidad.</p>
          <h3 className="gbc-sub">Un reloj que todos comparten</h3>
          <p>
            En la mayoría de las redes, los ordenadores gastan tiempo en ponerse de acuerdo sobre el orden de
            las operaciones: cuál llegó antes y cuál después. Solana les da un reloj común, llamado{" "}
            <strong> <Anotacion tipo="box" color="var(--lila)" grosor={2} relleno={[1, 5]} junta retraso={200}>prueba de historia</Anotacion></strong>. Es una cuenta que solo se puede hacer paso a paso, así que{" "}
            <Anotacion tipo="underline" color="var(--lila)" grosor={2} animar={false}>cada operación queda sellada con el momento exacto en que entró</Anotacion>. Con el orden ya resuelto, no hay
            que discutirlo.
          </p>
          <h3 className="gbc-sub">Muchas cajas abiertas a la vez</h3>
          <p>
            Ethereum procesa las operaciones de una en una, como un supermercado con una sola caja. Solana
            mira antes qué cuentas toca cada operación y atiende en paralelo las que no se pisan entre sí. Dos
            pagos entre personas distintas no tienen por qué esperar el uno al otro.
          </p>
          <p>
            El resultado: un bloque nuevo cada 0,4 segundos, aproximadamente. <Anotacion tipo="underline" color="var(--coral)" grosor={2} retraso={200}>La cifra de 65.000 operaciones
            por segundo que se repite por ahí es un máximo teórico.</Anotacion> En el día a día la red procesa entre mil y
            unos pocos miles, que sigue siendo muchísimo más que Ethereum.
          </p>
        </div>
        <Postit color="amarillo" giro={-1.5}>
          <SimboloEstudio tipo="nb" color="naranja" className="postit-esquina" retraso={400} />
          <div className="postit-titulo">Lo que cambió el 21 de octubre de 2026</div>
          <div className="postit-cuerpo">
            <p>Ese día se activó <strong>Alpenglow</strong>, el mayor cambio en la historia de la red: sustituye el
            sistema con el que los validadores votaban y daban por definitivo cada bloque. El objetivo declarado
            es que una operación sea irreversible en unos 150 milisegundos, frente a los casi 13 segundos de
            antes. Ojo: 150 milisegundos es el <Anotacion tipo="underline" color="var(--coral)" grosor={2} animar={false}><strong>objetivo de diseño</strong>, no una cifra ya medida</Anotacion>. El día
            del estreno, el panel oficial marcaba varios segundos (solana.com y Cointelegraph, octubre de 2026).</p>
          </div>
        </Postit>
      </GuiaSeccion>

      {/* ── 3 ── */}
      <GuiaSeccion
        id="costes"
        n={3}
        color="amarillo"
        rotulo="Lo que cuesta de verdad"
        titulo="Cuánto cuesta una transacción en Solana"
        enUnaLinea="Una operación cuesta menos de un céntimo, pero cada moneda nueva que recibes retiene unos 0,002 SOL de fianza."
      >
        <div className="gbc-body">
          <p>
            La comisión base es fija: <strong><Anotacion tipo="circle" junta retraso={200}>0,000005 SOL por firma</Anotacion></strong>, y casi todas las operaciones
            llevan una sola. Con la red muy cargada puedes añadir una propina para pasar antes, pero incluso
            así se habla de céntimos.
          </p>
          <p>
            Lo que casi nadie te cuenta es el <strong><Anotacion tipo="underline" color="var(--azul)" grosor={2} animar={false}>depósito</Anotacion></strong>. La primera vez que recibes una moneda
            nueva, Solana te abre una pequeña cuenta para guardarla y te retiene unos{" "}
            <strong> 0,002 SOL</strong> como fianza por el espacio que ocupa. <Anotacion tipo="underline" color="var(--lila)" grosor={2} retraso={300}>No es una comisión: lo recuperas
            si cierras esa cuenta.</Anotacion> Pero si entras con el SOL justo, esa fianza es lo que te deja a medias.
          </p>
        </div>

        <GuideSolanaCostes />

        <p className="gbc-fuente">
          <SimboloEstudio tipo="asterisco" color="cielo" className="sol-fuente-asterisco" animar={false} />
          Comisión base y depósito de una cuenta de token, según la documentación de Solana. La propina de
          prioridad no está incluida: depende de lo llena que esté la red en ese momento.
        </p>
      </GuiaSeccion>

      {/* ── 4 ── */}
      <GuiaSeccion
        id="caidas"
        n={4}
        color="cielo"
        rotulo="La otra cara"
        titulo="Las caídas de Solana: cuántas ha habido y por qué"
        enUnaLinea="Solana se ha parado seis veces, casi 60 horas en total; la más reciente de la lista es de febrero de 2024."
      >
        <div className="gbc-body">
          <p>
            Una caída, aquí, significa que la red entera deja de producir bloques: nadie puede enviar, vender
            ni retirar nada hasta que los validadores la reinician a mano. <Anotacion tipo="underline" color="var(--lila)" grosor={2} retraso={300}>Tu dinero no se pierde, pero se
            queda quieto</Anotacion>, y eso en plena caída de precios importa.
          </p>
          <p>Solana ha tenido <Anotacion tipo="circle" junta retraso={600}>seis paradas completas</Anotacion>. Estas son, con lo que duraron:</p>
        </div>

        {/* El registro de paradas (30-11-2026, rehecho: antes eran filas
            blancas que se camuflaban con la hoja). Panel coral con el total,
            una línea de tiempo con el año en cada nodo y, en cada parada,
            una barra que compara lo que duró con la más larga. */}
        <PanelDatos
          color="coral"
          icono={<PowerOff size={20} strokeWidth={2.6} />}
          rotulo="Registro de paradas"
          titulo={<>{CAIDAS.length} paradas · {HORAS_TOTALES.toLocaleString("es-ES")} h sin funcionar</>}
        >
          <ol className="sol-paradas-lista gbc-pasteles">
            {CAIDAS.map((c) => {
              const h = horasDe(c.horas);
              return (
                <li key={c.fecha} className="sol-parada">
                  <span className="sol-parada-nodo" aria-hidden="true">{c.fecha.slice(-4)}</span>
                  <div className="sol-parada-tarjeta">
                    <div className="sol-parada-top">
                      <span className="sol-parada-fecha">{c.fecha}</span>
                      <span className="sol-parada-horas">{c.horas}</span>
                    </div>
                    <p className="sol-parada-causa">{c.causa}</p>
                    <span className="sol-parada-barra" aria-hidden="true"><i style={{ width: `${(h / HORAS_MAX) * 100}%` }} /></span>
                  </div>
                </li>
              );
            })}
          </ol>
        </PanelDatos>
        <p className="gbc-fuente">
          Duración aproximada de cada parada completa, según los informes de incidencias publicados por Solana.
          No se incluyen los episodios de lentitud en los que la red siguió funcionando.
        </p>

        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            Dos lecturas, las dos ciertas. La mala: <Anotacion tipo="underline" color="var(--coral)" grosor={2} animar={false}>casi 60 horas parada en total</Anotacion>, cuando Bitcoin y Ethereum no
            se han detenido así en ese tiempo. La buena: cinco de las seis ocurrieron en año y medio, entre
            2021 y principios de 2023, y <Anotacion tipo="underline" color="var(--menta)" grosor={2} animar={false}>la más reciente de la lista es de febrero de 2024</Anotacion>.
          </p>
          <p>
            Parte de la mejora viene de no depender de un solo programa. Durante años, todos los validadores
            usaban el mismo: un fallo en él tumbaba la red entera. Desde diciembre de 2025 existe un segundo,{" "}
            <strong> Firedancer</strong>, escrito desde cero por otro equipo.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── Anuncio de media guía ── */}
      <GuiaAnuncio producto="cursos" variante="compacto" estado={d.estado} />

      {/* ── 5 ── */}
      <GuiaSeccion
        id="validadores"
        n={5}
        color="menta"
        rotulo="Quién la mantiene"
        titulo="Quién valida Solana y por qué importa"
        enUnaLinea="Validar Solana exige un servidor profesional: es el precio de su velocidad y la crítica que más se le hace."
      >
        <div className="gbc-body">
          <p>
            Solana funciona con <Termino slug="prueba-de-participacion">prueba de participación</Termino>: los
            bloques los proponen y comprueban los <Termino slug="validador">validadores</Termino>, que dejan
            SOL bloqueado como fianza. Quien tiene SOL puede <Termino slug="delegacion">delegarlo</Termino> en uno y repartirse lo que gana.
          </p>
          <p>
            La pega es lo que cuesta ser validador. La documentación de Solana pide un servidor con 256 GB de
            memoria o más y una conexión muy rápida: <Anotacion tipo="underline" color="var(--coral)" grosor={2} retraso={200}>un equipo profesional, no el ordenador de casa</Anotacion>. Un <Termino slug="nodo">nodo</Termino>{" "}
            de Bitcoin, en cambio, funciona en un miniordenador doméstico.
          </p>
          <p>
            <Anotacion tipo="bracket" lados="left" color="var(--lila)" relleno={[2, 6, 2, 6]} iteraciones={1}>
              Cuanto más cuesta participar, menos gente lo hace, y más se parece la red a un grupo de empresas
              especializadas. Es el precio de la velocidad, y es la crítica que más se le hace a Solana.
            </Anotacion>
          </p>
        </div>
      </GuiaSeccion>

      {/* ── 6 ── */}
      <GuiaSeccion
        id="sol"
        n={6}
        color="amarillo"
        rotulo="La moneda"
        titulo="Para qué sirve SOL y cuánto rinde su staking"
        enUnaLinea="El staking de SOL paga algo más de un 5 %, pero casi todo es SOL recién creado: lo que ganas de verdad ronda el 1,6 %."
      >
        <div className="gbc-body">
          <p>
            SOL se usa para tres cosas: pagar las comisiones, cubrir los depósitos de las cuentas y hacer{" "}
            <Termino slug="staking">staking</Termino>. <Anotacion tipo="underline" color="var(--coral)" grosor={2} animar={false}>No tiene un máximo de monedas.</Anotacion> La red crea SOL nuevo
            cada año para pagar a los validadores, con una <Termino slug="inflacion">inflación</Termino> que
            empezó en el 8 % y baja un 15 % cada año, hasta quedarse en el 1,5 %.
          </p>
          <p>
            A mediados de 2026 esa inflación rondaba el 3,7 %, y el staking pagaba algo más de un 5 % antes
            de la comisión del validador, con cerca de dos tercios de todo el SOL delegado (Solana Compass,
            2026).
          </p>
        </div>
        {/* La cuenta del staking (30-11-2026, rehecha: antes eran tres
            fichas sueltas). Un panel con su cabecera, la operación en una
            línea y tres barras a la misma escala: lo que paga el staking,
            cuánto de eso es solo SOL nuevo y lo que queda de verdad. */}
        <PanelDatos
          color="lila"
          icono={<Scale size={20} strokeWidth={2.6} />}
          rotulo="La cuenta que casi nunca se enseña"
          titulo="Lo que rinde el staking, de verdad"
        >
          <p className="sol-cuenta-op" aria-label="5,3 % menos 3,7 % igual a 1,6 %">
            <span className="es-paga">≈ 5,3 %</span>
            <i aria-hidden="true">−</i>
            <span className="es-nuevo">≈ 3,7 %</span>
            <i aria-hidden="true">=</i>
            <span className="es-real">≈ 1,6 %</span>
          </p>
          <ul className="sol-cuenta-barras">
            <li className="es-paga">
              <span className="sol-cuenta-nombre">Lo que paga el staking</span>
              <span className="sol-cuenta-barra" aria-hidden="true"><i style={{ width: "100%" }} /></span>
              <strong>≈ 5,3 %</strong>
            </li>
            <li className="es-nuevo">
              <span className="sol-cuenta-nombre">De eso, SOL nuevo que se crea</span>
              <span className="sol-cuenta-barra" aria-hidden="true"><i style={{ width: `${(3.7 / 5.3) * 100}%` }} /></span>
              <strong>≈ 3,7 %</strong>
            </li>
            <li className="es-real">
              <span className="sol-cuenta-nombre">Lo que ganas de verdad</span>
              <span className="sol-cuenta-barra" aria-hidden="true"><i style={{ width: `${(1.6 / 5.3) * 100}%` }} /></span>
              <strong><Anotacion tipo="circle" junta retraso={300}>≈ 1,6 %</Anotacion></strong>
            </li>
          </ul>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 22 }}>
          <p>
            <SimboloEstudio tipo="estrella" color="naranja" margen semilla={12} animar={false} />
            Esa cuenta es la que casi nunca se enseña. <Anotacion tipo="underline" color="var(--lila)" grosor={2} retraso={300}>La mayor parte de lo que «rinde» el staking es SOL
            recién creado</Anotacion>, que <Termino slug="dilucion">diluye</Termino> a todo el mundo. Quien hace staking mantiene su parte del pastel y gana
            un poco; quien no lo hace, la va perdiendo. Y todo ello en SOL, cuyo precio se mueve mucho más que
            ese 1,6 %.
          </p>
          <p>
            Si declaras en España, lo que cobras por el staking tributa al recibirlo. Está explicado en la
            guía de <Link href="/guias/fiscalidad-cripto-espana">fiscalidad de las criptomonedas</Link>.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── 7 ── */}
      <GuiaSeccion
        id="ethereum"
        n={7}
        color="lila"
        rotulo="La comparación"
        titulo="Solana o Ethereum: qué cambia para ti"
        enUnaLinea="Solana es más rápida y barata; Ethereum no se ha parado nunca y guarda la mayor parte del dinero."
      >
        <div className="gbc-body">
          <p>
            Las dos sirven para lo mismo, ejecutar programas, y han tomado caminos opuestos.
            <Link href="/guias/ethereum"> Ethereum</Link> mantiene su red principal lenta y fácil de validar, y
            manda el tráfico a otras redes construidas encima. <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>Solana lo hace todo en una.</Anotacion>
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th></th><th>Solana</th><th>Ethereum</th></tr></thead>
            <tbody>
              <tr><td><strong>Una operación sencilla</strong></td><td>Menos de un céntimo</td><td>De céntimos a varios euros, según la hora; céntimos en sus <Termino slug="capa-2">capas 2</Termino></td></tr>
              <tr><td><strong>Un bloque nuevo</strong></td><td>Cada 0,4 segundos</td><td>Cada 12 segundos</td></tr>
              <tr><td><strong>Paradas completas</strong></td><td><Anotacion tipo="underline" color="var(--coral)" grosor={2} animar={false}>Seis, la última de la lista en 2024</Anotacion></td><td>Ninguna</td></tr>
              <tr><td><strong>Montar un validador</strong></td><td>Servidor profesional</td><td>Un ordenador normal y 32 ETH</td></tr>
              <tr><td><strong>Dónde está el dinero</strong></td><td>Menos que en Ethereum</td><td>La mayor parte de las <Termino slug="defi">finanzas descentralizadas</Termino></td></tr>
            </tbody>
          </table>
        </div>
      </GuiaSeccion>

      {/* ── 8 ── */}
      <GuiaSeccion
        id="errores"
        n={8}
        color="menta"
        rotulo="El error típico"
        titulo="En qué se equivoca la gente con Solana"
        enUnaLinea="Lee antes de firmar, no trates una memecoin como una inversión y entra siempre con algo de SOL de margen."
      >
        <div className="gbc-body">
          <ul>
            <li>
              <strong><Anotacion tipo="underline" error color="var(--coral)" grosor={2.5} iteraciones={1}>Tratar una memecoin como una inversión.</Anotacion></strong> En Solana, lanzar una moneda cuesta
              minutos y céntimos. La inmensa mayoría sube, quien la creó vende y se queda en nada: es el
              mecanismo de un <Termino slug="pump-and-dump">pump and dump</Termino>.
            </li>
            <li>
              <strong><Anotacion tipo="underline" error color="var(--coral)" grosor={2.5} iteraciones={1} retraso={250}>Firmar sin leer.</Anotacion></strong> Como todo es rápido y barato, se firma sin mirar. Una web
              falsa que imita a una conocida puede pedirte una firma que le da el control de tus monedas. Es{" "}
              <Termino slug="phishing">phishing</Termino>, y es el robo más frecuente.
            </li>
            <li>
              <strong><Anotacion tipo="underline" error color="var(--coral)" grosor={2.5} iteraciones={1} retraso={500}>Entrar con el SOL justo.</Anotacion></strong> Entre comisiones y depósitos de cuentas, quien llega
              con lo exacto se queda sin poder mover nada. <SimboloEstudio tipo="check" color="menta" className="sol-check" animar={false} />Deja siempre un pequeño margen.
            </li>
            <li>
              <strong><Anotacion tipo="underline" error color="var(--coral)" grosor={2.5} iteraciones={1} animar={false}>Creer que barato es lo mismo que seguro.</Anotacion></strong> Que una operación cueste un céntimo no
              dice nada de la aplicación en la que la haces.
            </li>
          </ul>
        </div>
      </GuiaSeccion>

      {/* ── 9 ── */}
      <GuiaSeccion
        id="riesgos"
        n={9}
        color="coral"
        rotulo="Lo que puede salir mal"
        titulo="Los riesgos de Solana"
        enUnaLinea="Solana puede volver a pararse, está en pocas manos y SOL ya cayó más de un 95 % una vez."
      >
        <div className="gbc-body">
          <ul>
            <li><strong>Que vuelva a pararse.</strong> Lleva tiempo sin hacerlo, pero un sistema tan exigido tiene menos margen ante un fallo.</li>
            <li><strong>La concentración.</strong> Pocos validadores, caros de mantener, y un cambio tan profundo como Alpenglow recién estrenado.</li>
            <li><strong>La dilución.</strong> No hay un máximo de SOL: <Anotacion tipo="underline" color="var(--coral)" grosor={2} retraso={200}>quien lo tiene parado pierde peso cada año</Anotacion>.</li>
            <li><strong>El ruido.</strong> Buena parte de la actividad son memecoins. Si esa moda se enfría, las cifras de uso se enfrían con ella.</li>
            <li><strong>El precio.</strong> SOL cayó <Anotacion tipo="circle" junta retraso={400}>más de un 95 %</Anotacion> entre 2021 y finales de 2022. Esa <Termino slug="volatilidad">volatilidad</Termino> forma parte del activo.</li>
          </ul>
        </div>
        <DisclaimerRiesgo variante="general" />
      </GuiaSeccion>

      {/* ── Anuncio final ── */}
      <GuiaAnuncio producto="portfolio" estado={d.estado} />

      {/* ── QUIZ ── */}
      <section id="quiz" className="gbc-section">
        <div className="gbc-gc">
          <h2 className="sr-only">Comprueba lo que sabes de Solana</h2>
          {d.isRegistered ? <GuideSolanaQuiz /> : <GuideQuizCuenta slug={SLUG} />}
        </div>
      </section>

      <GuiaFinal slug={SLUG}>
        <GuideInteractions {...d.interacciones} />
      </GuiaFinal>

      <Footer />
    </div>
  );
}
