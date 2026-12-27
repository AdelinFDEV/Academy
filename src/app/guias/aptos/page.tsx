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
import GuideAptosStaking from "./GuideAptosStaking";
import GuideAptosQuiz from "./GuideAptosQuiz";
import "./aptos.css";

/**
 * Guía «Qué es Aptos» (27-12-2026). Consulta objetivo: «qué es aptos», la
 * criptomoneda (el H1 lo aclara: «aptos» también es un adjetivo).
 *
 * Lo que tiene y las demás no: la velocidad real leída en la red frente a la de
 * laboratorio, de quién son las operaciones (el 97 %, de Decibel), qué cambios de 2026 están activos y cuáles son promesa (el tope de
 * 2.100 millones no está en el código), cuántos APT nuevos salen cada mes, el
 * staking con todo lo que lo recorta y una calculadora, y España.
 *
 * LO QUE CADUCA, y de dónde sale cada cifra (todo leído el 27-12-2026; el
 * detalle, en informes/guia-aptos-hoja-de-datos.md):
 *  · Precio, circulación y comparación a un año: CoinGecko.
 *  · Tope, rendimiento, bloqueo, validadores y votaciones: la propia red
 *    (api.mainnet.aptoslabs.com).
 *  · Operaciones, direcciones y picos: datos del explorador oficial, 30 días.
 *  · Reparto de las operaciones: muestra propia de 9.497, del 20 al 27-12, leída
 *    en aptos-rest.publicnode.com.
 *  · Dinero en aplicaciones y stablecoins: API de DefiLlama. BUIDL y otros
 *    activos tradicionales: rwa.xyz.
 *  · Los 210 millones que la fundación prometió bloquear y Shelby: ¿siguen en
 *    promesa y en beta?
 * Al revisarla se cambian también las constantes de GuideAptosStaking.
 */
export const metadata = metadatosGuia("aptos", {
  alternates: { canonical: "/guias/aptos" },
  title: "Qué es Aptos (APT): uso real, staking y riesgos",
  description:
    "Qué es Aptos (APT), la red de los exingenieros de Facebook: su velocidad real, quién la usa hoy, cuánto rinde el staking y por qué ha caído un 98 %.",
  openGraph: {
    title: "Qué es Aptos (APT) y qué queda de sus promesas",
    description:
      "La velocidad anunciada frente a la real, qué cambios de 2026 funcionan ya y cuánto deja el staking después de todo lo que lo recorta. Con calculadora y quiz.",
    type: "article",
  },
});

const SLUG = "aptos";

const SECCIONES = [
  { id: "que-es", label: "Qué es" },
  { id: "como-funciona", label: "Cómo funciona" },
  { id: "velocidad", label: "Velocidad real" },
  { id: "uso", label: "Uso real" },
  { id: "cambios", label: "Cambios de 2026" },
  { id: "moneda", label: "La moneda APT" },
  { id: "staking", label: "Staking" },
  { id: "espana", label: "Desde España" },
  { id: "riesgos", label: "Riesgos" },
  { id: "preguntas", label: "Preguntas" },
  { id: "quiz", label: "Quiz" },
];

const PASOS = [
  { n: "1", titulo: "Todos a la vez", texto: "La red reparte las operaciones del bloque y las ejecuta al mismo tiempo, sin preguntar quién toca qué." },
  { n: "2", titulo: "Revisión", texto: "Después mira si alguna leyó un saldo que otra acababa de cambiar." },
  { n: "3", titulo: "Repetir lo justo", texto: "Solo se rehace la que se equivocó. El resultado es el mismo que si hubieran ido en fila." },
];

/** Reparto de los 1.000 millones iniciales, publicado el 18-10-2022. */
const REPARTO = [
  { nombre: "Comunidad", que: "La gestiona sobre todo la fundación", cifra: "51 %", ancho: 51.02 },
  { nombre: "Equipo", que: "Quienes construyeron la red", cifra: "19 %", ancho: 19 },
  { nombre: "Fundación", que: "Aptos Foundation", cifra: "16,5 %", ancho: 16.5 },
  { nombre: "Inversores", que: "Los de las rondas de 2022", cifra: "13,5 %", ancho: 13.48 },
];

/** CoinGecko, precio en euros del 28-12-2025 al 27-12-2026. */
const CAIDAS = [
  { nombre: "Aptos", cifra: "−78,5 %", ancho: 78.5 },
  { nombre: "Sui", cifra: "−56,5 %", ancho: 56.5 },
  { nombre: "Solana", cifra: "−46,4 %", ancho: 46.4 },
  { nombre: "Bitcoin", cifra: "−37,4 %", ancho: 37.4 },
];

/** Muestra propia: 9.497 operaciones de usuario, del 20 al 27-12-2026. */
const OPERACIONES = [
  { nombre: "Decibel", que: "Un solo mercado de futuros", cifra: "97 %", ancho: 96.9 },
  { nombre: "Todo lo demás", que: "Envíos, staking, otras aplicaciones", cifra: "3 %", ancho: 3.1 },
];

export default async function AptosPage() {
  const d = await datosDeGuia(SLUG);

  return (
    <div className="gbc-wrap">
      <GuideBreadcrumbJsonLd slug={SLUG} />
      <SiteNav {...d.nav} />

      <header className="gbc-hero">
        <h1 className="gbc-hero-title">
          Qué es Aptos (APT), la criptomoneda<br />
          <span className="gbc-hero-gold">de los exingenieros de Facebook</span>
        </h1>
        <p className="gbc-respuesta">
          <strong>Aptos es una blockchain rápida y barata, y APT es su criptomoneda.</strong> La crearon dos antiguos
          empleados de Meta, la dueña de Facebook. Procesa muchas operaciones a la vez y cobra mucho menos de un céntimo por cada una. Funciona, pero hoy 97 de cada 100 operaciones son de una sola aplicación, y APT vale un 98 %
          menos que en su máximo.
        </p>
        <p className="gbc-revisado">Revisada el <strong>27 de diciembre de 2026</strong> · Datos leídos ese día en la propia red</p>
      </header>

      <GuiaIndice slug={SLUG} secciones={SECCIONES} />

      {/* ── 1 ── */}
      <GuiaSeccion
        id="que-es"
        n={1}
        color="cielo"
        rotulo="Lo básico"
        titulo="Qué es Aptos y quién lo creó"
        enUnaLinea="Aptos es una red propia, abierta en octubre de 2022 con 350 millones de dólares de inversores y la tecnología que Facebook no pudo estrenar."
      >
        <div className="gbc-body">
          <p>
            Aptos es una <Termino slug="blockchain">blockchain</Termino> de{" "}
            <Termino slug="capa-1">primera capa</Termino>: tiene red, <Termino slug="validador">validadores</Termino> y
            moneda propios. Ejecuta <Termino slug="smart-contract">contratos inteligentes</Termino>, programas que mueven
            dinero solos. Si el concepto te suena nuevo, empieza por{" "}
            <Link href="/guias/que-es-la-blockchain">qué es la blockchain</Link>.
          </p>
          <p>
            Su origen está en Diem, la moneda digital que Facebook preparó durante años y abandonó por la presión de los
            reguladores. Dos personas de aquel proyecto, Mo Shaikh y Avery Ching, fundaron Aptos Labs para aprovechar la
            tecnología. En 2022 reunieron 350 millones de dólares. La segunda ronda la lideró, entre otros, el fondo de
            FTX, el <Termino slug="exchange">exchange</Termino> que quebró ese mismo noviembre.
          </p>
          <p>
            Shaikh dejó la empresa el 19 de diciembre de 2024. Desde entonces la dirige Ching. Aptos Labs desarrolla la
            tecnología, y la Fundación Aptos reparte ayudas y publica las propuestas de cambio.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Aptos en cifras</th><th>27 de diciembre de 2026</th></tr></thead>
            <tbody>
              <tr><td><strong>Precio de 1 APT</strong></td><td>0,32 euros: con 40 euros compras unos 125</td></tr>
              <tr><td><strong><Termino slug="market-cap">Capitalización</Termino></strong></td><td>Unos 287 millones de euros, puesto 116</td></tr>
              <tr><td><strong><Termino slug="ath">Máximo histórico</Termino></strong></td><td>18,26 euros, el 26 de enero de 2023: hoy está <strong>un 98,2 %</strong> por debajo</td></tr>
              <tr><td><strong>Mínimo histórico</strong></td><td>0,27 euros, el 5 de diciembre de 2026</td></tr>
              <tr><td><strong>En el último año</strong></td><td>Un 78,5 % menos, en euros</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">Precio: CoinGecko. Financiación y marcha de Shaikh: The Block, julio de 2022 y diciembre de 2024.</p>
      </GuiaSeccion>

      {/* ── 2 ── */}
      <GuiaSeccion
        id="como-funciona"
        n={2}
        color="lila"
        rotulo="Con un ejemplo"
        titulo="Cómo funciona Aptos: todos los pagos a la vez"
        enUnaLinea="Aptos ejecuta muchas operaciones al mismo tiempo, revisa después si se han pisado y repite solo las que fallan."
      >
        <div className="gbc-body">
          <p>
            Piensa en un supermercado con una sola caja: da igual lo rápido que cobren, todos esperan. Así funcionan las
            redes que procesan las operaciones de una en una. Aptos abre muchas cajas, con un sistema llamado Block-STM.
          </p>
          <p>
            Ana paga a Luis y Eva paga a Marcos. Son cuentas distintas, así que nada impide hacerlo a la vez. ¿Y si Ana
            paga a Luis y, en el mismo instante, Luis gasta ese dinero? Ahí el orden importa, y se resuelve así:
          </p>
        </div>
        <PanelDatos color="cielo" rotulo="Block-STM, sin tecnicismos" titulo="Primero se hace, luego se comprueba">
          <ol className="apt-pasos gbc-pasteles">
            {PASOS.map((p) => (
              <li key={p.n}>
                <span className="apt-paso-n" aria-hidden="true">{p.n}</span>
                <h3>{p.titulo}</h3>
                <p>{p.texto}</p>
              </li>
            ))}
          </ol>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 26 }}>
          <h3 className="gbc-sub">Move, el lenguaje que venía de Facebook</h3>
          <p>
            Los programas de Aptos se escriben en <Termino slug="lenguaje-move">Move</Termino>. Trata las monedas como
            objetos físicos: se mueven de un dueño a otro, pero no se copian ni se borran por descuido. Eso evita algunos
            errores graves. No evita todos: en 2024 robaron 25,5 millones de dólares a una aplicación escrita en Move.
          </p>
          <h3 className="gbc-sub">Quién mantiene la red: 77 validadores</h3>
          <p>
            Usa <Termino slug="prueba-de-participacion">prueba de participación</Termino>: crea bloques quien bloquea APT,
            un millón como mínimo, unos 320.000 euros. A bloquearlos para eso se le llama <Termino slug="staking">staking</Termino>. El 27 de diciembre había 77 validadores. El mayor tenía el 3,6 %
            del peso.
          </p>
          <p>
            Para detener una red así basta con que se paren validadores que sumen más de un tercio. En Aptos lo suman los{" "}
            <strong>13 mayores</strong>. Y sus ordenadores están sobre todo en Europa y Norteamérica.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/aptos/validadores.webp">
          El explorador oficial: 77 validadores, 715 millones de APT bloqueados y un 2,6 % de recompensa anual.
        </GuiaCaptura>
        <p className="gbc-fuente">
          Block-STM: artículo técnico de sus autores, 2022. Validadores y peso: lectura propia de la red, 27 de diciembre de
          2026. No sabemos si alguno pertenece al mismo dueño que otro.
        </p>
      </GuiaSeccion>

      {/* ── 3 ── */}
      <GuiaSeccion
        id="velocidad"
        n={3}
        color="menta"
        rotulo="Lo anunciado y lo real"
        titulo="¿Es Aptos tan rápido como dicen?"
        enUnaLinea="En el laboratorio llegó a 170.000 operaciones por segundo; en la calle hace unas 110, porque no le piden más."
      >
        <PanelDatos color="lila" rotulo="Operaciones por segundo" titulo="Tres cifras que se suelen mezclar">
          <ul className="apt-cifras gbc-pasteles">
            <li><strong>170.000</strong><span>en una prueba de laboratorio de sus creadores, con pagos sencillos</span></li>
            <li><strong>2.434</strong><span>en el mejor momento de los últimos 30 días, el 4 de diciembre</span></li>
            <li><strong>110</strong><span>de media en esos 30 días, en la red real</span></li>
          </ul>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            La primera no es mentira, pero mide otra cosa. Mide solo la parte que ejecuta operaciones, en un ordenador
            potente y sin una red mundial que se ponga de acuerdo. En esa prueba, cuando muchas operaciones chocaban
            entre sí, la cifra bajaba a 80.000.
          </p>
          <p>
            Que la media sea 110 no significa que la red vaya lenta. Significa que tiene sitio de sobra. Es una autopista
            de muchos carriles con poco tráfico.
          </p>
          <h3 className="gbc-sub">En qué se diferencia de Sui y de Solana</h3>
          <p>
            Las tres procesan operaciones a la vez. Cambia el modo de evitar choques, y cambia mucho el dinero que
            guardan sus aplicaciones:
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th></th><th>Aptos</th><th>Sui</th><th>Solana</th></tr></thead>
            <tbody>
              <tr><td><strong>Cómo evita los choques</strong></td><td>Ejecuta y comprueba después</td><td>Mira qué objetos toca cada operación</td><td>Mira antes qué cuentas toca cada operación</td></tr>
              <tr><td><strong>Lenguaje</strong></td><td>Move</td><td>Su propia versión de Move</td><td>Rust, sobre todo</td></tr>
              <tr><td><strong>Origen</strong></td><td>Exempleados de Meta</td><td>Exempleados de Meta</td><td>Un exingeniero de Qualcomm</td></tr>
              <tr><td><strong>Dinero en sus aplicaciones</strong></td><td>26,5 millones de dólares</td><td>392 millones</td><td>4.121 millones</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body">
          <p>
            Ninguna fila dice cuál es mejor inversión. Cada una tiene su guía:{" "}
            <Link href="/guias/sui">Sui</Link> y <Link href="/guias/solana">Solana</Link>.
          </p>
        </div>
        <p className="gbc-fuente">
          Prueba de laboratorio: artículo de Block-STM, con 32 núcleos. Media y pico: datos del explorador de Aptos, del 27 de
          noviembre al 26 de diciembre de 2026. Dinero en aplicaciones: DefiLlama, 27 de diciembre.
        </p>
      </GuiaSeccion>

      {/* ── 4 ── */}
      <GuiaSeccion
        id="uso"
        n={4}
        color="amarillo"
        rotulo="Lo que hay de verdad"
        titulo="Para qué se usa Aptos hoy"
        enUnaLinea="Casi todas las operaciones son de una sola aplicación, Decibel; el resto de la red guarda dólares digitales y poco más."
      >
        <div className="gbc-body">
          <p>
            La red hace 9,5 millones de operaciones al día. Suena a multitud, así que leímos una muestra de casi 9.500,
            repartidas a lo largo de la última semana. Esto es lo que hay dentro:
          </p>
        </div>
        <PanelDatos color="cielo" rotulo="Del 20 al 27 de diciembre de 2026" titulo="De quién son las operaciones de Aptos">
          <ul className="apt-barras gbc-pasteles">
            {OPERACIONES.map((r) => (
              <li key={r.nombre}>
                <span className="apt-barra-nombre">{r.nombre}<small>{r.que}</small></span>
                <span className="apt-barra" aria-hidden="true"><i style={{ width: `${r.ancho}%` }} /></span>
                <strong>{r.cifra}</strong>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            Decibel es un mercado de <Termino slug="futuros">futuros</Termino> impulsado por la propia Aptos Labs. Cuatro de
            cada diez operaciones de la red solo actualizan sus precios. Las demás son sobre todo órdenes que se ponen y
            se quitan. <strong>Tres direcciones envían el 88 % del total.</strong> Eso no es gente pagando el café: son
            programas automáticos.
          </p>
          <p>
            No es una trampa: un mercado así funciona con robots, también fuera de las criptomonedas. Pero si lees que Aptos
            hace millones de operaciones al día, ya sabes de qué son. Las hacen unas 27.200 direcciones diarias.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/aptos/actividad.webp">
          Los datos del explorador oficial. A la izquierda, las operaciones de cada día; a la derecha, las direcciones que
          las hacen.
        </GuiaCaptura>
        <div className="gbc-body" style={{ marginTop: 26 }}>
          <h3 className="gbc-sub">Dólares digitales: lo que más pesa</h3>
          <p>
            En Aptos hay unos 687 millones de dólares en <Termino slug="stablecoin">stablecoins</Termino>, monedas que
            siguen al dólar. Dos tercios son USDT. Tiene sentido: un envío cuesta unos 0,00005 euros. Pero ese dinero
            entra y sale deprisa: el 3 de diciembre eran 1.023 millones.
          </p>
          <h3 className="gbc-sub">Aplicaciones: un 98 % menos</h3>
          <p>
            El dinero depositado en sus aplicaciones de <Termino slug="defi">finanzas descentralizadas</Termino>, el{" "}
            <Termino slug="tvl">TVL</Termino>, tocó 1.305 millones de dólares en diciembre de 2024. En enero de 2026 eran
            448 millones. Hoy son <strong>26,5 millones</strong>.
          </p>
          <p>
            De ellos, 19,3 están en Decibel. Es decir, casi tres de cada cuatro dólares.
          </p>
          <h3 className="gbc-sub">BlackRock y los fondos tradicionales</h3>
          <p>
            BlackRock ofrece en Aptos una parte de BUIDL, su fondo de deuda estadounidense convertido en{" "}
            <Termino slug="tokenizacion">tokens</Termino>. Quedan 48,7 millones de dólares. En octubre de 2025 la prensa
            hablaba de más de 500. En total hay 82 millones en activos así, repartidos entre 402 titulares.
          </p>
          <p>
            Verás también 584 millones más. Son sobre todo préstamos anotados en la red, que no se pueden transferir. Y
            ojo: que BlackRock use Aptos no significa que compre APT.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/aptos/rwa-aptos.webp">
          La ficha de Aptos en rwa.xyz: 82,11 millones de dólares que se pueden mover y 583,75 que solo están anotados.
        </GuiaCaptura>
        <p className="gbc-fuente">
          Operaciones al día y direcciones: explorador de Aptos, media de 30 días. Reparto y coste: muestra propia de 9.497
          operaciones, leídas en un nodo público; es una estimación.
          Stablecoins y aplicaciones: DefiLlama; rwa.xyz cuenta 566 millones en stablecoins, con otro método. BUIDL: rwa.xyz.
        </p>
      </GuiaSeccion>

      <GuiaAnuncio producto="portfolio" variante="compacto" estado={d.estado} />

      {/* ── 5 ── */}
      <GuiaSeccion
        id="cambios"
        n={5}
        color="cielo"
        rotulo="Hecho o prometido"
        titulo="Qué ha cambiado en Aptos en 2026, y qué sigue siendo una promesa"
        enUnaLinea="El recorte del staking y la subida de comisiones ya funcionan; el máximo de monedas está votado, pero no programado."
      >
        <div className="gbc-body">
          <p>
            En febrero, la fundación presentó un plan para que se crearan menos APT. No todo está hecho.
            Hemos mirado pieza por pieza qué funciona ya en la red:
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>El cambio</th><th>Cómo está hoy</th></tr></thead>
            <tbody>
              <tr><td><strong>El staking baja del 5,19 % al 2,6 %</strong></td><td>Activo desde marzo de 2026</td></tr>
              <tr><td><strong>Comisiones diez veces más altas</strong></td><td>Activo desde marzo. Aun así, siguen por debajo de un céntimo</td></tr>
              <tr><td><strong>Máximo de 2.100 millones de APT</strong></td><td><strong>Aprobado en marzo, sin programar.</strong> El código de la red no tiene ese límite</td></tr>
              <tr><td><strong>La fundación bloquea 210 millones de APT para siempre</strong></td><td>Anunciado en octubre. No hemos encontrado las direcciones ni una prueba en la red</td></tr>
              <tr><td><strong>Recomprar APT en el mercado</strong></td><td>Solo «en estudio»</td></tr>
              <tr><td><strong>Firmas resistentes a ordenadores cuánticos</strong></td><td>Activadas el 21 de diciembre, como opción</td></tr>
              <tr><td><strong>Shelby, almacenamiento de datos</strong></td><td>Beta privada, para clientes elegidos</td></tr>
            </tbody>
          </table>
        </div>
        <GuiaCaptura archivo="/capturas/aptos/propuesta-tope.webp">
          El texto que se votó. Dice «Code implementation will follow upon approval»: el código vendrá después de aprobarse.
        </GuiaCaptura>
        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            <strong>¿Importa que no esté programado?</strong> Hoy, poco: hay 1.214 millones y al ritmo actual harían falta
            décadas para llegar a 2.100. Pero un límite votado es una intención. Uno programado lo hace cumplir la red.
          </p>
          <p>
            Las firmas nuevas protegen de un peligro futuro, que explicamos en la guía de{" "}
            <Link href="/guias/criptomonedas-poscuanticas">criptomonedas poscuánticas</Link>.
          </p>
          <h3 className="gbc-sub">Qué es Shelby</h3>
          <p>
            Es un servicio para guardar archivos y leerlos rápido, pensado para empresas de inteligencia artificial. Lo
            presentaron en 2025 Aptos Labs y Jump como un sistema descentralizado. Al abrir la beta, en octubre de 2026,
            su equipo escribió que la descentralización «no podía ser la primera condición». Su web no explica qué ganaría
            quien tiene APT.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/aptos/shelby-beta.webp">
          El anuncio de Shelby, del 1 de octubre de 2026: de la red de pruebas a una beta privada.
        </GuiaCaptura>
        <p className="gbc-fuente">
          Votaciones 183, 184, 185 y 208, código y tasa: lectura propia de la red, 27 de diciembre de 2026. Plan: propuesta
          AIP-140 de la fundación. Bloqueo de los 210 millones: prensa, octubre de 2026.
        </p>
      </GuiaSeccion>

      {/* ── 6 ── */}
      <GuiaSeccion
        id="moneda"
        n={6}
        color="lila"
        rotulo="La moneda"
        titulo="Para qué sirve APT y por qué ha caído tanto"
        enUnaLinea="APT paga comisiones, se bloquea y vota; en un año han salido a circular un 19,5 % más, y la causa exacta de la caída no se puede demostrar."
      >
        <div className="gbc-body">
          <p>
            APT sirve para tres cosas: pagar las comisiones, o <Termino slug="gas">gas</Termino>; bloquearlo en staking; y votar los cambios, la{" "}
            <Termino slug="gobernanza">gobernanza</Termino>. No es una acción: no te da parte de Aptos Labs ni de lo que
            gane.
          </p>
          <p>
            Casi todas las comisiones se <Termino slug="quema-de-tokens">queman</Termino>. Son unos 6.300 APT al día, apenas
            2.000 euros. El staking crea hasta 50.900 al día. <strong>Se crea ocho veces más de lo que se quema.</strong>
          </p>
          <h3 className="gbc-sub">Quién recibió los primeros 1.000 millones</h3>
        </div>
        <PanelDatos color="menta" rotulo="Octubre de 2022" titulo="El reparto inicial de APT">
          <ul className="apt-barras gbc-pasteles">
            {REPARTO.map((r) => (
              <li key={r.nombre}>
                <span className="apt-barra-nombre">{r.nombre}<small>{r.que}</small></span>
                <span className="apt-barra" aria-hidden="true"><i style={{ width: `${r.ancho}%` }} /></span>
                <strong>{r.cifra}</strong>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            Se criticó mucho, por dos motivos. El reparto se publicó un día antes de que APT empezara a venderse. Y los APT
            bloqueados del equipo y los inversores ya cobraban staking, con recompensas que sí podían vender.
          </p>
          <h3 className="gbc-sub">Los desbloqueos: qué cambió en octubre de 2026</h3>
          <p>
            Equipo e inversores recibían sus APT poco a poco, durante cuatro años. Ese{" "}
            <Termino slug="vesting">calendario</Termino> terminó en octubre de 2026. Se nota: antes salían a circular unos
            12,7 millones de APT al mes, y ahora unos 6. Siguen saliendo los de la comunidad y la fundación, con un plan de
            diez años.
          </p>
          <p>
            Circulan 896 millones de los 1.214 que existen. <strong>Faltan por salir unos 318 millones</strong>, más de uno
            por cada tres que ya circulan.
          </p>
          <h3 className="gbc-sub">Por qué ha caído APT</h3>
          <p>
            Nadie puede demostrar cuánto pesó cada motivo. Lo que sí se puede medir es qué pasaba mientras caía. Todo el
            mercado bajó en el último año, pero Aptos bajó más:
          </p>
        </div>
        <PanelDatos color="cielo" rotulo="Un año, en euros" titulo="La caída, comparada">
          <ul className="apt-barras gbc-pasteles">
            {CAIDAS.map((r) => (
              <li key={r.nombre}>
                <span className="apt-barra-nombre">{r.nombre}</span>
                <span className="apt-barra" aria-hidden="true"><i style={{ width: `${r.ancho}%` }} /></span>
                <strong>{r.cifra}</strong>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 26 }}>
          <ul>
            <li><strong>Había más APT en venta.</strong> Los que circulan pasaron de 750 a 896 millones en un año, un 19,5 % más.</li>
            <li><strong>Se fue el dinero de sus aplicaciones.</strong> Perdieron un 94 % solo desde enero.</li>
            <li><strong>Mantenerlo rinde menos.</strong> El staking paga la mitad desde marzo.</li>
          </ul>
          <p>
            Las tres cosas empujan a la baja. También puede ser al revés: que el dinero se fuera porque el precio caía.
            Desconfía de quien te dé una causa única.
          </p>
        </div>
        <p className="gbc-fuente">
          Reparto: Aptos Foundation, a través de The Block y Finst. Circulación y precios: CoinGecko, 27 de diciembre de 2026; el
          ritmo mensual es un cálculo propio. Comisiones: explorador de Aptos. Creación: tasa y APT bloqueados, leídos en la red.
        </p>
      </GuiaSeccion>

      {/* ── 7 ── */}
      <GuiaSeccion
        id="staking"
        n={7}
        color="menta"
        rotulo="Lo que queda de verdad"
        titulo="Staking de APT: cuánto rinde y qué lo recorta"
        enUnaLinea="La red paga un 2,6 % al año; tras la comisión queda algo menos, y basta una bajada del 2,3 % para borrarlo."
      >
        <div className="gbc-body">
          <p>
            No hace falta un millón de APT. Puedes prestar tu peso a un validador, lo que se llama{" "}
            <Termino slug="delegacion">delegar</Termino>, desde unos 11 APT: 3,50 euros. Las recompensas se suman solas cada
            dos horas.
          </p>
          <p><strong>Qué se come ese 2,6 %:</strong></p>
          <ul>
            <li><strong>La comisión del validador.</strong> La del medio es del 7,5 % de tus recompensas, y te deja un 2,4 %.</li>
            <li><strong>Los APT nuevos.</strong> Al ritmo de los dos últimos meses, los que circulan crecen un 8 % al año. Tu 2,4 % no lo alcanza: tu parte del total encoge, y eso es <Termino slug="dilucion">dilución</Termino>.</li>
            <li><strong>El precio.</strong> Cobras en APT. Si APT baja más de un 2,3 %, acabas el año con menos euros.</li>
            <li><strong>Los impuestos.</strong> Lo que cobras tributa aunque no lo vendas.</li>
          </ul>
        </div>
        <GuiaNota color="amarillo">
          <div className="gbc-nota-titulo">Mira la comisión antes de elegir</div>
          <div className="gbc-nota-cuerpo">
            <p>El 27 de diciembre, 46 de los 77 validadores admitían delegación. Casi todos cobraban entre el 2 y el 12 % de las
            recompensas. <strong>Uno cobraba el 100 %</strong>: con él no ganarías nada. La comisión puede subir, pero como
            mucho diez puntos cada vez que se renueva el plazo.</p>
          </div>
        </GuiaNota>
        <Practica titulo="¿Qué te queda del staking de APT?">
          <GuideAptosStaking />
        </Practica>
        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            Con los valores de partida: bloqueas 1.000 APT, que son 320 euros, con una comisión del 8 %. En un año cobras
            23,9 APT. Si el precio baja un 20 %, esos APT valen 6,12 euros, pero los tuyos han perdido 64.{" "}
            <strong>Acabas con unos 58 euros menos.</strong>
          </p>
          <h3 className="gbc-sub">Cuánto tardas en salir</h3>
          <p>
            Hasta 14 días. Cada validador tiene un plazo de dos semanas que se renueva solo. Si pides salir el primer día,
            esperas casi todo; si lo pides el último, casi nada. Mientras tanto sigues cobrando, pero no puedes vender.
          </p>
          <p>
            La red no aplica <Termino slug="slashing">slashing</Termino>, según su documentación. Si tu validador falla,
            cobras menos, pero no pierdes tus APT.
          </p>
        </div>
        <p className="gbc-fuente">
          Tasa, plazo, comisiones y mínimo: lectura propia de la red y de sus contratos, 27 de diciembre de 2026. El contrato pide 10 APT; se
          recomienda uno más porque descuenta una pequeña cantidad al entrar.
        </p>
      </GuiaSeccion>

      {/* ── 8 ── */}
      <GuiaSeccion
        id="espana"
        n={8}
        color="amarillo"
        rotulo="Si vives en España"
        titulo="Aptos desde España: dónde comprar APT y qué pide Hacienda"
        enUnaLinea="APT se compra con euros en Kraken, Bitvavo y Bit2Me, y lo que cobras en staking tributa por su valor de ese día."
      >
        <div className="gbc-body">
          <p>
            <strong>Comprar.</strong> El 27 de diciembre de 2026, Kraken, Bitvavo y Bit2Me tenían mercado directo de APT con
            euros.
          </p>
          <p>
            <strong>Sacarlo a tu <Termino slug="wallet">cartera</Termino>.</strong> Bitvavo cobra alrededor de 1 APT, algo más de 30 céntimos, y pide retirar un poco más de 3. No hemos podido leer lo que cobran las otras dos. Envíalo por la red
            Aptos y prueba antes con poco.
          </p>
          <p>
            <strong>En la bolsa.</strong> En Europa hay <Termino slug="etp">ETP</Termino> que siguen a APT, muy pequeños: el
            de Bitwise ronda los 1,9 millones de dólares y el de 21Shares, los 0,3. En Estados Unidos no hay{" "}
            <Termino slug="etf-de-bitcoin">ETF</Termino> de Bitwise: lo pidió en marzo de 2025 y{" "}
            <strong>retiró la solicitud el 19 de noviembre de 2026</strong>.
          </p>
          <p><strong>Hacienda.</strong> Tener APT guardado no tributa. Lo demás, sí:</p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Lo que haces</th><th>Lo que ve Hacienda</th></tr></thead>
            <tbody>
              <tr><td><strong>Cobras APT del staking</strong></td><td><Termino slug="rendimiento-del-capital-mobiliario">Rendimiento del capital mobiliario</Termino>, por su valor en euros ese día (consulta V1766-22)</td></tr>
              <tr><td><strong>Cambias APT por otra cripto</strong></td><td>Una <Termino slug="permuta">permuta</Termino>: tributa como una venta</td></tr>
              <tr><td><strong>Vendes APT por euros</strong></td><td><Termino slug="ganancia-patrimonial">Ganancia o pérdida</Termino>, con el método <Termino slug="fifo">FIFO</Termino></td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">
          Mercados: API de Kraken, Bitvavo y Bit2Me. Retirada del ETF: escrito de Bitwise ante la SEC. El método completo, en la
          guía de <Link href="/guias/fiscalidad-cripto-espana">fiscalidad de las criptomonedas en España</Link>.
        </p>
      </GuiaSeccion>

      {/* ── 9 ── */}
      <GuiaSeccion
        id="riesgos"
        n={9}
        color="coral"
        rotulo="Lo que puede salir mal"
        titulo="Los riesgos de Aptos, con cifras"
        enUnaLinea="Uso concentrado en una aplicación, más monedas por salir, promesas pendientes y una red que ya se paró cinco horas."
      >
        <div className="gbc-body">
          <ul>
            <li><strong>El precio.</strong> Para volver a su máximo, APT tendría que multiplicarse por 57.</li>
            <li><strong>Poco dinero dentro.</strong> Quedan 26,5 millones de dólares en sus aplicaciones, y casi tres cuartas partes están en Decibel.</li>
            <li><strong>Depende de una aplicación.</strong> Decibel hace el 97 % de las operaciones. Si cerrara o se fuera a otra red, Aptos quedaría casi en silencio.</li>
            <li><strong>Más monedas en camino.</strong> Hay 318 millones de APT que aún no circulan, y hoy ningún programa impide crear más.</li>
            <li><strong>Mucha competencia.</strong> Sui, Solana y otras buscan a los mismos usuarios con promesas parecidas.</li>
            <li><strong>Peso repartido entre pocos.</strong> Trece validadores juntos podrían detener la red.</li>
          </ul>
          <h3 className="gbc-sub">Lo que ya ha fallado</h3>
          <p>
            <strong>18 de octubre de 2023: cinco horas parada.</strong> Un cambio en el programa hacía que los ordenadores
            de la red llegaran a resultados distintos. No se perdió ninguna operación ya confirmada.
          </p>
          <p>
            <strong>15 de noviembre de 2024: el robo a Thala.</strong> Se llevaron 25,5 millones de dólares de esta
            aplicación. El atacante los devolvió a cambio de 300.000. Falló el contrato de Thala, no la red.
          </p>
          <p>
            <strong>25 de febrero de 2026: un fallo grave, corregido a tiempo.</strong> La empresa de seguridad Hexens avisó
            de un error en el corazón de la red. Se arregló en horas y no hubo robo. Hexens lo considera crítico; Aptos cree que
            aprovecharlo era muy improbable.
          </p>
          <p>No hemos encontrado otra parada de la red ni otro robo grande en ella hasta el 27 de diciembre de 2026.</p>
        </div>
        <p className="gbc-fuente">
          Parada: The Block e informe de la fundación, consultado a través de un buscador. Thala: The Block y registro de robos
          de DefiLlama. Fallo de 2026: prensa, julio de 2026. Lo demás, en las secciones anteriores.
        </p>
        <DisclaimerRiesgo variante="general" />
      </GuiaSeccion>

      {/* ── 10 ── */}
      <GuiaSeccion id="preguntas" n={10} color="cielo" rotulo="Dudas sueltas" titulo="Preguntas frecuentes sobre Aptos">
        <div className="gbc-body apt-preguntas">
          <h3>¿Aptos y APT son lo mismo?</h3>
          <p>Aptos es la red y APT, su moneda. Cuando compras en un exchange, compras APT.</p>
          <h3>¿Aptos es de Facebook?</h3>
          <p>No. La fundaron antiguos empleados de Meta con la tecnología abierta de Diem, pero es una empresa aparte.</p>
          <h3>¿Aptos y Sui son la misma red?</h3>
          <p>No. Comparten origen y una versión del lenguaje Move, pero tienen redes, monedas y equipos distintos.</p>
          <h3>¿Cuántos APT puede haber?</h3>
          <p>Hay 1.214 millones. Se votó un máximo de 2.100, pero el 27 de diciembre de 2026 no estaba programado.</p>
          <h3>¿Cuánto APT necesito para hacer staking?</h3>
          <p>Unos 11 APT para delegar, cerca de 3,50 euros. Para ser validador, un millón.</p>
          <h3>¿Puede APT volver a 18 euros?</h3>
          <p>Nadie lo sabe. Con los APT que circulan hoy, a ese precio valdría unos 16.100 millones de euros, frente a los 287 actuales.</p>
        </div>
      </GuiaSeccion>

      {/* ── Anuncio final ── */}
      <GuiaAnuncio producto="cursos" estado={d.estado} />

      {/* ── QUIZ ── */}
      <section id="quiz" className="gbc-section">
        <div className="gbc-gc">
          <h2 className="sr-only">Comprueba lo que sabes de Aptos</h2>
          {d.isRegistered ? <GuideAptosQuiz /> : <GuideQuizCuenta slug={SLUG} />}
        </div>
      </section>

      <GuiaFinal slug={SLUG}>
        <GuideInteractions {...d.interacciones} />
      </GuiaFinal>

      <Footer />
    </div>
  );
}
