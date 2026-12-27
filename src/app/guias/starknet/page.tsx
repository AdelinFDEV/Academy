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
import GuideStarknetStaking from "./GuideStarknetStaking";
import GuideStarknetQuiz from "./GuideStarknetQuiz";
import "./starknet.css";

/**
 * Guía «Qué es Starknet» (27-12-2026).
 * Consulta objetivo: «qué es starknet».
 *
 * Lo que tiene y las demás no: el plan de dejar Ethereum como capa base y en
 * qué punto está; cuánto se tarda de verdad en salir, medido en la cadena; por
 * qué se fue el 85 % del dinero; y una calculadora que compara el staking con
 * los STRK nuevos que salen a circular.
 *
 * LO QUE CADUCA, y de dónde sale (todo leído el 27-12-2026; el detalle, en
 * informes/guia-starknet-hoja-de-datos.md):
 *  · Precio, puesto y circulación: CoinGecko.
 *  · Etapa, valor asegurado y operaciones: ETHBEAT (antes L2BEAT).
 *  · Dinero en aplicaciones y comisiones de la red: DefiLlama.
 *  · Staking: contratos de la red. Al revisarlo se cambian también las
 *    constantes de GuideStarknetStaking.
 *  · Liberaciones: documentación de STRK. Terminan el 15-3-2027: ese día cambian
 *    los apartados 5, 6 y 9 y la pregunta 3 del quiz.
 *  · Starknet L1: foro oficial. Si se vota en firme o sale la red de pruebas,
 *    cambian la respuesta de arriba, el apartado 7 y la pregunta 4 del quiz.
 *  · Espera para salir y coste por operación: mediciones propias.
 */
export const metadata = metadatosGuia("starknet", {
  alternates: { canonical: "/guias/starknet" },
  title: "Qué es Starknet (STRK) y cómo funciona",
  description:
    "Qué es Starknet, la capa 2 de Ethereum que demuestra sus cuentas con matemáticas: quién la controla, qué da el staking de STRK y su plan de ser capa 1.",
  openGraph: {
    title: "Qué es Starknet (STRK): la capa 2 que demuestra sus cuentas",
    description:
      "Cómo funciona, cuánto se tarda en salir a Ethereum, por qué se fue el 85 % del dinero y qué deja el staking. Con calculadora y quiz.",
    type: "article",
  },
});

const SLUG = "starknet";

const SECCIONES = [
  { id: "que-es", label: "Qué es" },
  { id: "como-funciona", label: "Cómo funciona" },
  { id: "uso", label: "Para qué se usa" },
  { id: "quien-manda", label: "Quién manda" },
  { id: "token", label: "El token STRK" },
  { id: "staking", label: "Staking" },
  { id: "capa-1", label: "El plan de capa 1" },
  { id: "espana", label: "Desde España" },
  { id: "riesgos", label: "Riesgos" },
  { id: "preguntas", label: "Preguntas" },
  { id: "quiz", label: "Quiz" },
];

/** Millones de dólares depositados en las aplicaciones de la red (DefiLlama). El ancho es sobre el mayor. */
const DEPOSITADO = [
  { nombre: "Diciembre de 2025", nota: "Hace un año", cifra: "238,8 M$", ancho: 100 },
  { nombre: "19 de octubre", nota: "Tres días antes de la marcha", cifra: "159 M$", ancho: 66.6 },
  { nombre: "8 de noviembre", nota: "Ya sin Extended", cifra: "36 M$", ancho: 15.1 },
  { nombre: "27 de diciembre", nota: "Al revisar la guía", cifra: "36,5 M$", ancho: 15.3 },
];

/** Reparto de los 10.000 millones de STRK iniciales (documentación oficial). El ancho es sobre el mayor. */
const REPARTO = [
  { nombre: "Equipo y colaboradores", nota: "Se libera cada mes", cifra: "20,0 %", ancho: 100 },
  { nombre: "Inversores", nota: "Se libera cada mes", cifra: "18,2 %", ancho: 90.7 },
  { nombre: "Ayudas a proyectos", nota: "Las da la fundación", cifra: "12,9 %", ancho: 64.5 },
  { nombre: "StarkWare", nota: "La empresa creadora", cifra: "10,8 %", ancho: 53.7 },
  { nombre: "Reservas de la fundación", nota: "Para el futuro", cifra: "10,0 %", ancho: 49.9 },
  { nombre: "Reparto a usuarios", nota: "El airdrop de 2024 salió de aquí", cifra: "9,0 %", ancho: 44.9 },
  { nombre: "Devolución de comisiones", nota: "Descuentos a usuarios", cifra: "9,0 %", ancho: 44.9 },
  { nombre: "Tesorería y donaciones", nota: "8,1 % y 2 %", cifra: "10,1 %", ancho: 50.4 },
];

export default async function GuiaStarknet() {
  const d = await datosDeGuia(SLUG);

  return (
    <div className="gbc-wrap">
      <GuideBreadcrumbJsonLd slug={SLUG} />
      <SiteNav {...d.nav} />

      <header className="gbc-hero">
        <h1 className="gbc-hero-title">
          Qué es Starknet:
          <br />
          <span className="gbc-hero-gold">la capa 2 que demuestra sus cuentas</span>
        </h1>
        <p className="gbc-respuesta">
          <strong>Starknet es una capa 2 de Ethereum: hace las operaciones aparte, más baratas, y le envía una prueba
          matemática de que están bien.</strong>{" "}
          Su moneda, STRK, paga las comisiones y se usa en staking. En un año ha perdido el 85 % del dinero de sus
          aplicaciones, y estudia crear su propia red base.
        </p>
        <p className="gbc-revisado">
          Revisada el <strong>27 de diciembre de 2026</strong> · 0,0565 € por STRK · puesto 98 por valor de mercado
        </p>
      </header>

      <GuiaIndice slug={SLUG} secciones={SECCIONES} />

      {/* ── 1 ── */}
      <GuiaSeccion
        id="que-es"
        n={1}
        color="cielo"
        rotulo="Lo básico"
        titulo="Qué es Starknet y quién está detrás"
        enUnaLinea="Una red que trabaja encima de Ethereum, creada por la empresa israelí StarkWare."
      >
        <div className="gbc-body">
          <p>
            Usar <Link href="/guias/ethereum">Ethereum</Link> directamente es lento y, en días de mucha demanda, caro.
            Una <Termino slug="capa-2">capa 2</Termino> hace el trabajo aparte y solo deja en Ethereum el resultado.
            Starknet es una de ellas. En ella funcionan <Termino slug="smart-contract">contratos inteligentes</Termino>:
            programas para cambiar monedas, prestar o jugar.
          </p>
          <p>
            La creó StarkWare. Su consejero delegado, Eli Ben-Sasson, es uno de los inventores de los STARK, las pruebas
            matemáticas que le dan nombre. La red abrió en pruebas en noviembre de 2021. Aparte está la Fundación
            Starknet, que reparte ayudas y organiza las votaciones.
          </p>
          <h3 className="gbc-sub">Cuánto cuesta usarla</h3>
          <p>
            Hemos mirado 252 operaciones del 26 y el 27 de diciembre de 2026. La de en medio pagó 0,107 STRK de{" "}
            <Termino slug="gas">gas</Termino>, unos 0,6 céntimos de euro. Ocho de cada diez pagaron entre 0,1 y 4,5
            céntimos.
          </p>
        </div>
        <PanelDatos color="cielo" rotulo="No son lo mismo" titulo="Tres nombres que se confunden">
          <ul className="stk-fichas gbc-pasteles">
            <li>
              <span className="stk-ficha-letra" aria-hidden="true">1</span>
              <h3>Starknet</h3>
              <small>La red</small>
              <p>Donde se hacen las operaciones. Está abierta a cualquiera.</p>
            </li>
            <li>
              <span className="stk-ficha-letra" aria-hidden="true">2</span>
              <h3>STRK</h3>
              <small>La moneda</small>
              <p>Paga las comisiones, se pone en staking y sirve para votar.</p>
            </li>
            <li>
              <span className="stk-ficha-letra" aria-hidden="true">3</span>
              <h3>StarkWare</h3>
              <small>La empresa</small>
              <p>La creadora. Tener STRK no te da ninguna parte de ella.</p>
            </li>
          </ul>
        </PanelDatos>
      </GuiaSeccion>

      {/* ── 2 ── */}
      <GuiaSeccion
        id="como-funciona"
        n={2}
        color="lila"
        rotulo="La tecnología"
        titulo="Cómo funciona Starknet, sin fórmulas"
        enUnaLinea="Agrupa miles de operaciones y entrega un certificado que solo puede existir si todas están bien hechas."
      >
        <div className="gbc-body">
          <p>
            Imagina que un alumno entrega un millón de sumas. El profesor puede repetirlas todas, o pedirle un
            certificado que solo se puede fabricar si no hay ningún error. Starknet hace lo segundo, y Ethereum es el
            profesor: comprueba el certificado y no repite las sumas.
          </p>
          <p>
            Ese certificado es una prueba STARK. Pertenece a la familia de las{" "}
            <Termino slug="prueba-de-conocimiento-cero">pruebas de conocimiento cero</Termino>, la misma que usa{" "}
            <Link href="/guias/zcash">Zcash</Link> para ocultar pagos. Aquí no sirve para ocultar, sino para comprimir.
            Por eso Starknet es un <Termino slug="rollup">rollup</Termino> de los llamados «ZK».
          </p>
          <h3 className="gbc-sub">Starknet y Arbitrum: por qué una tarda horas y otra, días</h3>
          <p>
            Arbitrum es otra capa 2 y sigue el camino contrario: da por buenas las cuentas y deja unos días para
            protestar. Si nadie protesta, valen. Starknet no necesita esos días, porque las cuentas llegan ya probadas.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Qué comparas</th><th>Starknet</th><th>Arbitrum</th></tr></thead>
            <tbody>
              <tr><td><strong>Cómo convence a Ethereum</strong></td><td>Con una prueba matemática</td><td>Con un plazo para protestar</td></tr>
              <tr><td><strong>Sacar fondos por el puente oficial</strong></td><td>1 h 45 min de media; 3 horas, lo más que medimos</td><td>Unos 6,4 días</td></tr>
              <tr><td><strong>Cartera</strong></td><td>Una propia, como Ready o Braavos</td><td>La misma que en Ethereum</td></tr>
              <tr><td><strong>Operaciones al día</strong></td><td>357.000 de media en 30 días</td><td>1,59 millones de media en 30 días</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">
          Esperas: medición propia en los contratos de Ethereum. La de Starknet cubre 40 actualizaciones del 26 y el 27 de
          diciembre de 2026, y al terminar aún hay que reclamar los fondos en Ethereum. Operaciones: ETHBEAT.
        </p>
        <div className="gbc-body">
          <h3 className="gbc-sub">Cuentas que son programas</h3>
          <p>
            En Ethereum, una cuenta normal obedece a una sola <Termino slug="clave-privada">clave privada</Termino>. En
            Starknet, cada cuenta es un pequeño programa. Eso permite aprobar con la huella del móvil o poner un límite
            diario, si tu <Termino slug="wallet">cartera</Termino> lo ofrece.
          </p>
          <p>
            También permite pagar la comisión con otra moneda. La red solo cobra en STRK desde septiembre de 2025, pero
            un intermediario, llamado «paymaster», puede adelantarlo y cobrarte a ti en dólares digitales. No todas las
            aplicaciones lo incluyen: ten siempre unos pocos STRK.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── 3 ── */}
      <GuiaSeccion
        id="uso"
        n={3}
        color="menta"
        rotulo="El uso real"
        titulo="Para qué se usa Starknet de verdad"
        enUnaLinea="Para cambiar monedas, prestar y usar bitcoin, pero con mucho menos dinero que hace un año."
      >
        <div className="gbc-body">
          <p>
            El 27 de diciembre de 2026 había 36,5 millones de dólares en las aplicaciones de Starknet. Es su{" "}
            <Termino slug="tvl">TVL</Termino>, y la deja en el puesto 35 entre todas las redes. Un año antes eran 238,8
            millones. La caída tiene, sobre todo, un nombre.
          </p>
          <p>
            Extended, un mercado de <Termino slug="contrato-perpetuo">contratos perpetuos</Termino>, se mudó a otra red,
            Arc, el 22 de octubre de 2026. El día 11 guardaba 118,8 millones de dólares en Starknet: la mayor parte
            de lo que había.
          </p>
        </div>
        <PanelDatos color="menta" rotulo="Dinero en sus aplicaciones, en dólares" titulo="Un 85 % menos en un año">
          <ul className="stk-barras gbc-pasteles">
            {DEPOSITADO.map((f) => (
              <li key={f.nombre}>
                <span className="stk-barra-nombre">{f.nombre}<small>{f.nota}</small></span>
                <span className="stk-barra" aria-hidden="true"><i style={{ width: `${f.ancho}%` }} /></span>
                <strong>{f.cifra}</strong>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <GuiaCaptura archivo="/capturas/starknet/extended-arc.webp">
          El aviso de Extended: desde el 22 de octubre de 2026 liquida en Arc, la red de Circle, y ya no en Starknet.
        </GuiaCaptura>
        <div className="gbc-body">
          <p>
            Lo que queda está repartido. Las mayores son Ekubo, para cambiar monedas (17,7 millones), Vesu, para prestar
            (14,2), y Endur, para staking (10,3). La red cobró 2.525 dólares en comisiones el 26 de diciembre, y
            151.474 en 30 días.
          </p>
          <p>
            La actividad subió en diciembre, y conviene mirarla con calma. Pasó de unas 102.000 operaciones el 26 de
            noviembre a 922.514 el 6 de diciembre, en plena subida del precio. El día 26 ya eran 190.174.
          </p>
          <h3 className="gbc-sub">Bitcoin en Starknet: en quién confías</h3>
          <p>
            La red quiere ser un sitio donde usar bitcoin para prestar o cobrar un rendimiento. Pero el bitcoin no sale
            de su red: lo que usas es un <Termino slug="token-envuelto">token envuelto</Termino>, un recibo. El suyo se
            llama strkBTC, y detrás hay cinco entidades que manejan el puente con sus firmas. El proyecto lo presenta como una
            primera fase. Hoy, si esas entidades fallan, el recibo puede no valer lo que dice.
          </p>
          <h3 className="gbc-sub">Pagos ocultos con STRK20</h3>
          <p>
            Desde abril de 2026 puedes meter fondos en una bolsa común y moverlos dentro sin que se vean ni el saldo ni
            el destino. Las entradas y las salidas siguen siendo públicas. Además, existe una{" "}
            <Termino slug="clave-de-visualizacion">clave de lectura</Termino> en manos de un tercero, que puede abrir tu
            historial ante una petición legal. Es privacidad frente a curiosos, no frente a un juez. A 8 de diciembre la
            habían usado 3.807 direcciones.
          </p>
        </div>
        <p className="gbc-fuente">
          Dinero y comisiones: DefiLlama. Operaciones: ETHBEAT. STRK20: panel de Cumulo publicado en el foro de Starknet y
          blog oficial.
        </p>
      </GuiaSeccion>

      {/* ── Anuncio compacto ── */}
      <GuiaAnuncio producto="portfolio" variante="compacto" estado={d.estado} />

      {/* ── 4 ── */}
      <GuiaSeccion
        id="quien-manda"
        n={4}
        color="amarillo"
        rotulo="Descentralización"
        titulo="Quién manda hoy en Starknet"
        enUnaLinea="Las cuentas las protege la matemática. Las reglas y el orden de las operaciones, todavía StarkWare y un consejo."
      >
        <div className="gbc-body">
          <p>
            La prueba garantiza que nadie se inventa saldos. No garantiza quién escribe las normas. Eso lo mide ETHBEAT,
            antes L2BEAT, que puntúa las capas 2 de la etapa 0 a la 2. Starknet está en la <strong>etapa 1</strong> desde
            mayo de 2025: tiene protecciones, pero aún depende de personas.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/starknet/ethbeat.webp">
          La ficha de Starknet en ETHBEAT: etapa 1 y un sector en rojo, el de la ventana de salida. El icono rojo indica que
          no supera la prueba de poder salir si el Consejo de Seguridad desaparece.
        </GuiaCaptura>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Quién</th><th>Qué puede hacer</th><th>Cuánto margen tienes</th></tr></thead>
            <tbody>
              <tr><td><strong>StarkWare</strong>, con 2 de 6 firmas</td><td>Cambiar el contrato principal</td><td>8 días para marcharte</td></tr>
              <tr><td><strong>Consejo de Seguridad</strong>, con 9 de 12 firmas</td><td>Lo mismo, para emergencias</td><td>Ninguno: es inmediato</td></tr>
              <tr><td><strong>Los secuenciadores</strong></td><td>Ordenar las operaciones o dejarlas fuera</td><td>No hay salida forzosa por tu cuenta</td></tr>
              <tr><td><strong>Los validadores</strong></td><td>Confirmar que siguen la red</td><td>Aún no fabrican bloques</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body">
          <p>
            Hay tres <Termino slug="secuenciador">secuenciadores</Termino>, los ordenadores que ponen en fila las
            operaciones, y los tres los lleva StarkWare. La propia documentación dice que la red sigue centralizada y que
            el paso de tareas a los validadores va por fases: ahora está en la segunda de cuatro.
          </p>
          <p>
            El Consejo reúne a doce miembros de StarkWare y de otras empresas del sector, con una{" "}
            <Termino slug="multifirma">multifirma</Termino>. Tres de ellos bastan para obligar a incluir una operación
            que los secuenciadores estén ignorando.
          </p>
        </div>
        <p className="gbc-fuente">Permisos: ETHBEAT y documentación de Starknet, 27 de diciembre de 2026.</p>
      </GuiaSeccion>

      {/* ── 5 ── */}
      <GuiaSeccion
        id="token"
        n={5}
        color="cielo"
        rotulo="La moneda"
        titulo="El token STRK: para qué sirve y quién lo tiene"
        enUnaLinea="Paga comisiones, se pone en staking y vota. Casi la mitad del reparto inicial fue para la empresa, su equipo y sus inversores."
      >
        <div className="gbc-body">
          <p>
            STRK cuesta 0,0565 €, un 98,6 % menos que su máximo: 4,09 € el 20 de febrero de 2024, el día que salió. Hay
            8.076 millones en la <Termino slug="oferta-circulante">oferta circulante</Termino>. No existe un tope fijo,
            porque el staking crea monedas nuevas.
          </p>
          <p>
            Las comisiones no se destruyen: las cobra quien ordena las operaciones. Y son pequeñas. En un año la red ingresó
            1,85 millones de dólares. En ese tiempo, el staking crea STRK por valor de unos 10 millones, al precio de
            hoy.
          </p>
        </div>
        <PanelDatos color="cielo" rotulo="Los 10.000 millones iniciales" titulo="Equipo, inversores y StarkWare: 49 %">
          <ul className="stk-barras gbc-pasteles">
            {REPARTO.map((f) => (
              <li key={f.nombre}>
                <span className="stk-barra-nombre">{f.nombre}<small>{f.nota}</small></span>
                <span className="stk-barra" aria-hidden="true"><i style={{ width: `${f.ancho}%` }} /></span>
                <strong>{f.cifra}</strong>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <div className="gbc-body">
          <h3 className="gbc-sub">Las tres liberaciones que quedan</h3>
          <p>
            Lo del equipo y los inversores estaba bloqueado y sale poco a poco, un{" "}
            <Termino slug="vesting">vesting</Termino>. Desde abril de 2025 son hasta 127 millones de STRK el día 15 de
            cada mes. Quedan tres: enero, febrero y marzo de 2027. Suman 381 millones, unos 21,5 millones de euros y un
            4,7 % de lo que circula. Que salgan no significa que se vendan, pero ya se pueden vender.
          </p>
          <h3 className="gbc-sub">El airdrop de 2024 y las quejas</h3>
          <p>
            El estreno fue un <Termino slug="airdrop">airdrop</Termino>: más de 700 millones de STRK para casi 1,3
            millones de direcciones. Se reclamaron unos 500. Mucha gente se quedó fuera por no tener 0,005 ETH en su
            cuenta el día de la foto.
          </p>
          <p>
            También molestó el calendario. Unos 1.300 millones del equipo y los inversores iban a salir de golpe en abril de 2024, dos
            meses después. Tras las críticas, StarkWare lo cambió por 64 millones al mes.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/starknet/aviso-token-strk.webp">
          La documentación oficial, en el recuadro amarillo: el token sirve para usar la red y «no está pensado como
          inversión» (traducido del inglés).
        </GuiaCaptura>
        <p className="gbc-fuente">
          Precio y circulación: CoinGecko. Reparto y calendario: documentación de Starknet. Airdrop: blog oficial y balance
          publicado por Eli Ben-Sasson en julio de 2024.
        </p>
      </GuiaSeccion>

      {/* ── 6 ── */}
      <GuiaSeccion
        id="staking"
        n={6}
        color="menta"
        rotulo="Con tus STRK"
        titulo="Staking de STRK: lo que cobras y lo que lo recorta"
        enUnaLinea="Un 7,2 % bruto al año, pagado con monedas nuevas. Por eso tu parte del total apenas se mueve."
      >
        <div className="gbc-body">
          <p>
            Hacer <Termino slug="staking">staking</Termino> es dejar tus STRK apartados para apoyar a la red y cobrar por
            ello. Con 20.000 STRK puedes montar un <Termino slug="validador">validador</Termino>. Con menos, delegas en
            uno que ya existe: es la <Termino slug="delegacion">delegación</Termino>, y no tiene mínimo.
          </p>
          <p>
            Hay 1.765 millones de STRK en staking, el 22 % de los que circulan. El rendimiento es del 7,2 % anual, y a eso
            se le resta la comisión del validador. Si tu validador no cumple en una{" "}
            <Termino slug="epoca">época</Termino>, que aquí dura una hora, no cobras esa hora.
          </p>
          <h3 className="gbc-sub">La cuenta completa, con 10.000 STRK</h3>
          <p>
            Son 565 €. Con una comisión del 10 %, en un año cobras unos 649 STRK, un 6,5 %. Pero en ese año salen a
            circular unos 551 millones nuevos, un 6,8 % más: 170 de la emisión y 381 de las liberaciones. Tu parte del
            total baja un 0,3 %. Sin staking bajaría un 6,4 %.
          </p>
          <p>
            Es decir, el staking sirve más para compensar la <Termino slug="dilucion">dilución</Termino> que para ganar. Y en
            euros manda el precio: si STRK baja más de un 6,1 %, pierdes todo lo cobrado.
          </p>
        </div>
        <Practica titulo="¿Te compensa el staking de STRK?">
          <GuideStarknetStaking />
        </Practica>
        <div className="gbc-body">
          <h3 className="gbc-sub">Salir tarda siete días</h3>
          <p>
            Cuando pides la salida, tus STRK pasan 7 días parados. No cobran y no los puedes vender, aunque el precio se
            hunda. Existe el <Termino slug="staking-liquido">staking líquido</Termino>, como el de Endur: te da un recibo
            que puedes vender antes. A cambio, sumas el riesgo de otro contrato.
          </p>
          <p>
            Fíjate también en dónde delegas. Tres validadores reúnen un tercio del poder, y diez, el 76,5 %. Elegir uno
            pequeño y fiable ayuda a repartirlo.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/starknet/staking.webp">
          El panel de staking: 1.765 millones de STRK, un 7,21 % y 109 validadores activos de 279. El 13,58 % de bitcoin
          se paga en STRK, así que depende de su precio.
        </GuiaCaptura>
        <p className="gbc-fuente">
          Cantidades y emisión: contratos de la red, 27 de diciembre de 2026. Reglas: documentación de Starknet. Reparto entre
          validadores: panel de Endur. El crecimiento de la circulación es cálculo nuestro.
        </p>
      </GuiaSeccion>

      {/* ── 7 ── */}
      <GuiaSeccion
        id="capa-1"
        n={7}
        color="lila"
        rotulo="Lo que viene"
        titulo="El plan de Starknet para ser capa 1"
        enUnaLinea="StarkWare quiere una red base propia, resistente a ordenadores cuánticos. No está aprobada ni auditada."
      >
        <div className="gbc-body">
          <p>
            El 8 de octubre de 2026 StarkWare dijo que exploraba separar Starknet de Ethereum. Sería una{" "}
            <Termino slug="capa-1">capa 1</Termino>: una red que se protege sola. En el sondeo de ese mes votó a favor el
            93,5 %. Pero no era vinculante, y la nota oficial aclara que no aprueba el cambio.
          </p>
          <p>
            <strong>Hoy Starknet sigue siendo una capa 2 de Ethereum.</strong> Lo que hay es esto:
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Lo que se propone</th><th>En qué punto está</th></tr></thead>
            <tbody>
              <tr><td><strong>Red propia con <Termino slug="prueba-de-trabajo">prueba de trabajo</Termino></strong>, aprovechando a los mineros de Bitcoin (<Termino slug="mineria-fusionada">minería fusionada</Termino>)</td><td>Propuesta, con un sondeo abierto a finales de diciembre</td></tr>
              <tr><td><strong>Código de la nueva red</strong></td><td>Público desde el 9 de diciembre: «inicial y sin auditar»</td></tr>
              <tr><td><strong>Votación que lo apruebe</strong></td><td>Pendiente y sin fecha</td></tr>
              <tr><td><strong>Lanzamiento</strong></td><td>El objetivo es el primer trimestre de 2027. Es un objetivo, no un compromiso</td></tr>
              <tr><td><strong>Token nuevo</strong></td><td>No: seguiría siendo STRK</td></tr>
            </tbody>
          </table>
        </div>
        <GuiaCaptura archivo="/capturas/starknet/votacion-l1.webp">
          La consulta en el foro oficial. El primer párrafo ya avisa de que es un sondeo no vinculante.
        </GuiaCaptura>
        <div className="gbc-body">
          <h3 className="gbc-sub">El motivo: los ordenadores cuánticos</h3>
          <p>
            Las pruebas STARK se apoyan en <Termino slug="funcion-hash">funciones hash</Termino>, que aguantan bien un
            ataque de <Termino slug="computacion-cuantica">computación cuántica</Termino>. Lo que depende de Ethereum,
            como el puente, no lo aguanta todavía. Tampoco las cuentas normales de Starknet, que hoy firman con{" "}
            <Termino slug="curva-eliptica">curva elíptica</Termino>. Cambiar esa firma es posible, pero es opcional. Lo
            contamos en la guía de{" "}
            <Link href="/guias/criptomonedas-poscuanticas">criptomonedas poscuánticas</Link>.
          </p>
          <h3 className="gbc-sub">No todos están de acuerdo</h3>
          <p>
            El equipo de gobernanza de L2BEAT votó en contra. Su argumento: apoyarse en Ethereum es parte de la seguridad
            de Starknet, y una red nueva tendría que ganarse esa confianza desde cero.
          </p>
          <h3 className="gbc-sub">¿Por eso ha subido el precio?</h3>
          <p>
            No se sabe con certeza. STRK pasó de 0,0282 € el 27 de noviembre a 0,0565 € un mes después. La subida empezó
            el 3 de diciembre, el día en que StarkWare publicó su visión y anunció el fichaje de un asesor conocido. Las
            fechas coinciden, pero la prensa que siguió la subida no encontró una causa confirmada.
          </p>
          <p>
            Y hubo sacudidas: 0,0588 € el día 6 y 0,0347 el 13. Además, sigue a la mitad de los 0,1098 € que tocó el 12
            de octubre.
          </p>
        </div>
        <p className="gbc-fuente">
          Foro y web de Starknet, y su repositorio público. Precios diarios: CoinGecko.
        </p>
      </GuiaSeccion>

      {/* ── 8 ── */}
      <GuiaSeccion
        id="espana"
        n={8}
        color="amarillo"
        rotulo="Si vives en España"
        titulo="Comprar STRK desde España y pasarlo a Starknet"
        enUnaLinea="Se compra con euros en plataformas autorizadas. El error caro está en la red de la retirada."
      >
        <div className="gbc-body">
          <p>
            El 27 de diciembre de 2026 vendían STRK con euros Kraken, Bitvavo y Bit2Me, tres{" "}
            <Termino slug="exchange">exchanges</Termino> autorizados bajo <Termino slug="mica">MiCA</Termino>. Si solo
            quieres tenerlo, no necesitas la red Starknet. Si lo quieres usar, sí, y ahí hay un detalle.
          </p>
          <p>
            <strong>STRK existe en dos redes:</strong> Ethereum y Starknet. Bitvavo, por ejemplo, solo lo envía por
            Ethereum, y cobra 17 STRK, unos 96 céntimos.
          </p>
        </div>
        <PanelDatos color="amarillo" rotulo="Paso a paso" titulo="De tu exchange a Starknet, sin perder nada">
          <ol className="stk-pasos gbc-pasteles">
            <li><h3>Mira la red de la retirada</h3><p>Si pone Starknet, puedes enviar directo a tu cartera de Starknet. Si pone Ethereum, no.</p></li>
            <li><h3>Prepara la cartera correcta</h3><p>Ready, Braavos o Xverse para Starknet. Su dirección es distinta de la que tienes en Ethereum.</p></li>
            <li><h3>Si va por Ethereum, usa el puente</h3><p>Recibe en tu cartera de Ethereum y pásalo con StarkGate, el puente oficial. Necesitas algo de ETH para la comisión.</p></li>
            <li><h3>Prueba con poco</h3><p>Un envío pequeño primero. Si un depósito se atasca en StarkGate, cancelarlo lleva unos cinco días.</p></li>
          </ol>
        </PanelDatos>
        <div className="gbc-body">
          <p>
            Para volver, el <Termino slug="bridge">puente</Termino> oficial tarda unas horas y pide un segundo paso: reclamar
            los fondos en Ethereum. Hay puentes de terceros más rápidos, que te adelantan el dinero. A cambio, confías
            también en ellos.
          </p>
          <h3 className="gbc-sub">Lo que ve Hacienda</h3>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Lo que haces</th><th>Cómo tributa</th></tr></thead>
            <tbody>
              <tr><td><strong>Cobras staking</strong></td><td><Termino slug="rendimiento-del-capital-mobiliario">Rendimiento del capital mobiliario</Termino>, en euros del día en que lo recibes (consulta V1766-22)</td></tr>
              <tr><td><strong>Vendes STRK por euros</strong></td><td><Termino slug="ganancia-patrimonial">Ganancia o pérdida</Termino>, con el método <Termino slug="fifo">FIFO</Termino></td></tr>
              <tr><td><strong>Lo cambias por otra criptomoneda</strong></td><td>Una <Termino slug="permuta">permuta</Termino>: tributa como una venta</td></tr>
              <tr><td><strong>Entras en staking líquido y recibes un recibo</strong></td><td>Sin aclarar: no nos consta una consulta específica</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">
          Mercados y retiradas: API de cada plataforma. El método para declarar, en la guía de{" "}
          <Link href="/guias/fiscalidad-cripto-espana">fiscalidad de las criptomonedas en España</Link>.
        </p>
      </GuiaSeccion>

      {/* ── 9 ── */}
      <GuiaSeccion
        id="riesgos"
        n={9}
        color="coral"
        rotulo="Antes de poner dinero"
        titulo="Los riesgos de Starknet, con cifras"
        enUnaLinea="Se ha parado, depende de pocas manos, y salen a circular más monedas cada mes."
      >
        <div className="gbc-body">
          <h3 className="gbc-sub">La red se ha parado</h3>
          <p>
            Cuando ocurre, no puedes mover nada. Y al volver se han borrado operaciones que ya parecían hechas:
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Fecha</th><th>Qué pasó</th><th>Actividad borrada</th></tr></thead>
            <tbody>
              <tr><td><strong>5 de enero de 2026</strong></td><td>Parada de 4 h 35 min</td><td>18 minutos</td></tr>
              <tr><td><strong>2 de septiembre de 2025</strong></td><td>Unas 9 horas parada o a medias, tras una actualización</td><td>Alrededor de hora y media</td></tr>
              <tr><td><strong>4 de abril de 2024</strong></td><td>Unas 4 horas</td><td>No nos consta</td></tr>
            </tbody>
          </table>
        </div>
        <GuiaCaptura archivo="/capturas/starknet/incidente-enero.webp">
          El informe oficial del 5 de enero de 2026: bloques detenidos y dieciocho minutos de actividad anulados.
        </GuiaCaptura>
        <div className="gbc-body">
          <p>
            En enero, el sistema de pruebas detectó el error antes de que llegara a Ethereum. Esa parte funcionó. Desde
            entonces, la página de estado no recoge otra parada de la red principal.
          </p>
          <h3 className="gbc-sub">Las aplicaciones pueden fallar aunque la red no</h3>
          <p>
            En febrero de 2025 robaron unos 9,5 millones de dólares a zkLend, una aplicación de préstamos de Starknet. El
            fallo estaba en su contrato, que redondeaba mal. Cerró en junio, con unos 200.000 dólares para los afectados.
            La prueba matemática no te protege de esto: demuestra que el programa se ejecutó tal cual, no que esté bien
            escrito.
          </p>
        </div>
        <GuiaNota color="coral">
          <div className="gbc-nota-titulo">Los otros cuatro</div>
          <div className="gbc-nota-cuerpo">
            <p><strong>Pocas manos.</strong> Nueve personas o empresas del Consejo pueden cambiar el contrato sin avisar.</p>
            <p><strong>Más monedas.</strong> La circulación puede crecer cerca de un 6,8 % en los próximos doce meses.</p>
            <p><strong>Poco negocio.</strong> 151.474 dólares de comisiones en 30 días, para una moneda que vale 456 millones de euros.</p>
            <p><strong>Un cambio a medias.</strong> Si se aprueba la capa 1, la seguridad pasaría a depender de una red sin historial.</p>
          </div>
        </GuiaNota>
        <DisclaimerRiesgo variante="general" />
      </GuiaSeccion>

      {/* ── 10 ── */}
      <GuiaSeccion
        id="preguntas"
        n={10}
        color="cielo"
        rotulo="Dudas sueltas"
        titulo="Preguntas frecuentes sobre Starknet"
      >
        <div className="gbc-body stk-preguntas">
          <h3>¿Starknet es una capa 1 o una capa 2?</h3>
          <p>A 27 de diciembre de 2026 es una capa 2 de Ethereum. Hay un plan para crear una capa 1 propia, pero falta la votación formal.</p>
          <h3>¿Starknet y StarkWare son lo mismo?</h3>
          <p>No. StarkWare es la empresa que la creó y que lleva sus secuenciadores. Starknet es la red. Comprar STRK no te hace accionista de StarkWare.</p>
          <h3>¿Puedo usar MetaMask en Starknet?</h3>
          <p>No como en otras capas 2. Las cuentas y las direcciones son distintas, así que lo normal es usar una cartera propia de Starknet, como Ready o Braavos.</p>
          <h3>¿Cuántos STRK hay?</h3>
          <p>Unos 10.206 millones creados, de los que circulan 8.076. No hay un máximo fijo: el staking crea unos 170 millones al año con el ritmo actual.</p>
          <h3>¿Se puede reclamar todavía el airdrop?</h3>
          <p>No. El plazo del reparto de 2024 terminó. Si una web o un mensaje te ofrece reclamarlo ahora, trátalo como una estafa y no conectes tu cartera.</p>
          <h3>¿Me pueden quitar STRK por hacer staking?</h3>
          <p>La documentación no describe hoy un castigo sobre lo depositado, solo dejar de cobrar. Las reglas pueden cambiar en las próximas fases.</p>
        </div>
      </GuiaSeccion>

      {/* ── Anuncio final ── */}
      <GuiaAnuncio producto="cursos" estado={d.estado} />

      {/* ── QUIZ ── */}
      <section id="quiz" className="gbc-section">
        <div className="gbc-gc">
          <h2 className="sr-only">Comprueba lo que sabes de Starknet</h2>
          {d.isRegistered ? <GuideStarknetQuiz /> : <GuideQuizCuenta slug={SLUG} />}
        </div>
      </section>

      <GuiaFinal slug={SLUG}>
        <GuideInteractions {...d.interacciones} />
      </GuiaFinal>
      <Footer />
    </div>
  );
}
