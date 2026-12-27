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
import GuideDashMasternode from "./GuideDashMasternode";
import GuideDashQuiz from "./GuideDashQuiz";
import "./dash.css";

/**
 * Guía «Qué es Dash (DASH)» (27-12-2026).
 * Consulta objetivo: «qué es dash». El título y el H1 dicen «criptomoneda»
 * porque «dash» a secas significa también otras cosas.
 *
 * Lo que tiene y las demás no: las cuentas de un masternode con los pagos leídos
 * en la cadena, y con calculadora; en qué se gasta el fondo común; cuántos pagos
 * se mezclan de verdad; la palabra del reglamento europeo que complica a Dash; y
 * qué plataformas europeas la venden y cuáles no.
 *
 * LO QUE CADUCA, y de dónde sale (todo leído el 27-12-2026; el detalle, en
 * informes/guia-dash-hoja-de-datos.md):
 *  · Precio, puesto, máximo y serie del año: CoinGecko, en euros.
 *  · Operaciones, comisiones y mineros: Blockchair. Reparto del bloque, fondo y
 *    mezclas (muestra de 170 bloques): explorador de Dash.
 *  · 2.182 masternodes y propuestas en votación: DashCentral.
 *  · Fondo blindado: nodos de Dash Platform. Su uso: Platform Explorer.
 *  · Dónde se vende: API de Kraken, OKX, Bitvavo y Bit2Me.
 *  · Reglamento (UE) 2024/1624: se aplica el 10-7-2027. Volver a mirarlo antes.
 *  · Próxima bajada de la recompensa: bloque 2.733.120, hacia septiembre de 2027.
 *  · Dash Core 25: previsto para el primer trimestre de 2027.
 * Al revisarla se cambian también las constantes de GuideDashMasternode y el quiz.
 */
export const metadata = metadatosGuia("dash", {
  alternates: { canonical: "/guias/dash" },
  title: "Qué es Dash, la criptomoneda de pago al instante",
  description:
    "Qué es Dash, cómo confirma un pago en segundos, cuánto gana de verdad un masternode y qué puede pasar con ella en Europa en 2027. Con calculadora.",
  openGraph: {
    title: "Qué es Dash: la criptomoneda que se paga al instante, con sus cuentas claras",
    description:
      "Cómo funcionan los masternodes, qué se mina, en qué se gasta el fondo común y qué dice la norma europea. Con calculadora y quiz.",
    type: "article",
  },
});

const SLUG = "dash";

const SECCIONES = [
  { id: "que-es", label: "Qué es" },
  { id: "origen", label: "El arranque de 2014" },
  { id: "como-funciona", label: "Cómo funciona" },
  { id: "uso", label: "Cuánto se usa" },
  { id: "privacidad", label: "Privacidad y Europa" },
  { id: "moneda", label: "La moneda y el fondo" },
  { id: "masternode", label: "Tener un masternode" },
  { id: "espana", label: "Desde España" },
  { id: "riesgos", label: "Riesgos" },
  { id: "preguntas", label: "Preguntas" },
  { id: "quiz", label: "Quiz" },
];

const PIEZAS = [
  {
    nombre: "InstantSend",
    para: "Para el que cobra",
    texto:
      "Un grupo de masternodes firma que esas monedas ya están gastadas. Desde ese momento, la red rechaza cualquier otro pago que use las mismas. Tarda unos dos segundos.",
  },
  {
    nombre: "ChainLocks",
    para: "Para toda la red",
    texto:
      "Otro grupo firma el primer bloque que ve en cada turno. Con el 60 % de las firmas, los nodos ya no aceptan otro en su lugar, y nadie puede rehacer la historia minando a escondidas.",
  },
];

/** Bloque 2.595.823, más el 20 % que se aparta para el fondo: 2,0547 DASH en total. */
const REPARTO = [
  { nombre: "Masternodes", nota: "Por turno, en la cadena principal", cifra: "37,5 %", ancho: 37.5 },
  { nombre: "Evonodos", nota: "A través de Dash Platform", cifra: "22,5 %", ancho: 22.5 },
  { nombre: "Mineros", nota: "Más las comisiones", cifra: "20 %", ancho: 20 },
  { nombre: "Fondo común", nota: "Como máximo: lo que no se gasta no se crea", cifra: "20 %", ancho: 20 },
];

/** CoinGecko, serie diaria en euros. `ancho`: precio / 73,40 × 100. */
const PRECIOS = [
  { fecha: "28 dic 2025", cifra: "37,86 €", ancho: 51.6 },
  { fecha: "9 ene 2026", cifra: "33,22 €", ancho: 45.3 },
  { fecha: "17 ene", nota: "Lo más alto del año", cifra: "73,40 €", ancho: 100 },
  { fecha: "19 ago", cifra: "25,75 €", ancho: 35.1 },
  { fecha: "6 sep", cifra: "56,35 €", ancho: 76.8 },
  { fecha: "16 dic", nota: "Lo más bajo del año", cifra: "24,59 €", ancho: 33.5 },
  { fecha: "27 dic", cifra: "28,13 €", ancho: 38.3 },
];

export default async function DashPage() {
  const d = await datosDeGuia(SLUG);

  return (
    <div className="gbc-wrap">
      <GuideBreadcrumbJsonLd slug={SLUG} />
      <SiteNav {...d.nav} />

      <header className="gbc-hero">
        <h1 className="gbc-hero-title">
          Qué es Dash,<br />
          <span className="gbc-hero-gold">la criptomoneda que se paga al instante</span>
        </h1>
        <p className="gbc-respuesta">
          <strong>Dash es una criptomoneda de 2014 pensada para pagar: un envío queda confirmado en unos dos segundos y
          cuesta menos de un céntimo.</strong> Lo consigue con unos 2.200 ordenadores que bloquean 1.000 DASH o más y cobran
          por vigilar la red. Funciona, pero se usa menos que hace un año, y una norma europea puede sacarla de las
          plataformas en 2027.
        </p>
        <p className="gbc-revisado">Revisada el <strong>27 de diciembre de 2026</strong> · Pagos y repartos leídos ese día en la propia cadena</p>
      </header>

      <GuiaIndice slug={SLUG} secciones={SECCIONES} />

      {/* ── 1 ── */}
      <GuiaSeccion
        id="que-es"
        n={1}
        color="cielo"
        rotulo="Lo básico"
        titulo="Qué es Dash y quién está detrás"
        enUnaLinea="Es dinero digital para pagar, con mineros como Bitcoin y una segunda capa de ordenadores que confirma al momento."
      >
        <div className="gbc-body">
          <p>
            Dash es una <Termino slug="blockchain">blockchain</Termino> con su propia moneda, el DASH. El nombre junta{" "}
            <em>digital</em> y <em>cash</em>, «efectivo digital», y eso resume la idea: pagar sin banco, rápido y barato.
          </p>
          <p>
            Nació del código de <Link href="/guias/litecoin">Litecoin</Link>, que a su vez viene del de Bitcoin. Lo que
            añadió fue una segunda capa: los <Termino slug="masternode">masternodes</Termino>, ordenadores siempre
            encendidos que dejan monedas en depósito, hacen tareas para la red y cobran por ello.
          </p>
          <h3 className="gbc-sub">Quién la lleva hoy</h3>
          <p>
            La creó el programador Evan Duffield. Hoy la desarrolla sobre todo <strong>Dash Core Group</strong>, un equipo que
            no vive de inversores: cobra de un fondo que se llena con monedas nuevas. Los dueños de masternodes votan en qué
            se gasta. Hay más entidades, como la Dash Investment Foundation, pero la mayor parte del dinero va a ese equipo.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Dash en cifras</th><th>27 de diciembre de 2026</th></tr></thead>
            <tbody>
              <tr><td><strong>Precio de 1 DASH</strong></td><td>28,13 euros. Ha bajado un 25,5 % en un año</td></tr>
              <tr><td><strong><Termino slug="market-cap">Capitalización</Termino></strong></td><td>Unos 362 millones de euros, puesto 102</td></tr>
              <tr><td><strong><Termino slug="ath">Máximo histórico</Termino></strong></td><td>1.257,39 euros, en diciembre de 2017. Está un 97,8 % por debajo</td></tr>
              <tr><td><strong>DASH en circulación</strong></td><td>12,9 millones, de 18,9 como máximo</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">Precio, puesto, máximo y monedas: CoinGecko, en euros, 27 de diciembre de 2026.</p>
      </GuiaSeccion>

      {/* ── 2 ── */}
      <GuiaSeccion
        id="origen"
        n={2}
        color="amarillo"
        rotulo="La mancha del expediente"
        titulo="El arranque de 2014: dos millones de monedas en 34 horas"
        enUnaLinea="En día y medio se crearon casi dos millones de DASH; el equipo lo llama error y sus críticos no se lo creen."
      >
        <div className="gbc-body">
          <p>
            La red arrancó en enero de 2014 con el nombre de XCoin. Al poco pasó a llamarse Darkcoin, y en 2015, Dash. Sus
            primeras horas aún se discuten.
          </p>
          <p>
            En <strong>unas 34 horas se crearon cerca de 1,99 millones de monedas</strong>. Hoy serían el 15 % de todas las
            que circulan. Las cobraron quienes estaban minando ese fin de semana.
          </p>
          <h3 className="gbc-sub">Qué explica el equipo</h3>
          <p>Dash Core Group publicó su versión, y da dos causas:</p>
          <ul>
            <li><strong>Minar era demasiado fácil.</strong> La <Termino slug="dificultad-de-minado">dificultad</Termino> inicial venía heredada de Litecoin y era muy baja, así que salían bloques sin parar. Es la causa principal.</li>
            <li><strong>Un fallo en el premio.</strong> Durante 469 bloques se pagaron 500 monedas en vez de 56. Por esa vía salieron unas 208.000 de más.</li>
          </ul>
        </div>
        <GuiaCaptura archivo="/capturas/dash/instamine-aclaracion.webp">
          La explicación de Dash Core Group. Admite el error y niega que hubiera monedas reservadas antes del lanzamiento.
        </GuiaCaptura>
        <div className="gbc-body">
          <p>
            Duffield propuso repartir monedas para compensarlo, y la comunidad de entonces lo rechazó. Los críticos sostienen
            que fue a propósito. No está probado.
          </p>
          <p>
            Tampoco se sabe cuántas de esas monedas siguen en las mismas manos: en doce años han podido venderse muchas
            veces. Lo que sí importa es que aquí <strong>quien tiene muchas monedas puede montar masternodes, cobrar y votar</strong>.
            Un reparto inicial tan desigual pesa más que en otras redes.
          </p>
        </div>
        <p className="gbc-fuente">
          Cifras y explicación: aclaración de Dash Core Group. Horas y pagos de los bloques 1, 3.396, 4.033 y 4.501,
          comprobados en el explorador de Dash.
        </p>
      </GuiaSeccion>

      {/* ── 3 ── */}
      <GuiaSeccion
        id="como-funciona"
        n={3}
        color="lila"
        rotulo="Por dentro"
        titulo="Cómo funciona Dash: mineros, masternodes y pagos en segundos"
        enUnaLinea="Los mineros crean los bloques; los masternodes firman los pagos y los bloques para que nadie los deshaga."
      >
        <div className="gbc-body">
          <p>
            La base se parece a Bitcoin. Los <Termino slug="minero">mineros</Termino> gastan electricidad para crear un bloque
            cada 2,6 minutos, con el sistema de <Termino slug="prueba-de-trabajo">prueba de trabajo</Termino>. Usan un
            algoritmo propio, X11, y máquinas hechas solo para eso, los <Termino slug="asic">ASIC</Termino>.
          </p>
          <p>
            Encima trabajan los masternodes. Se organizan en grupos elegidos al azar, y cada grupo firma en común. De ahí
            salen las dos piezas que distinguen a Dash:
          </p>
        </div>
        <PanelDatos color="lila" rotulo="Lo que hacen los masternodes" titulo="Dos firmas, dos problemas resueltos">
          <ul className="dsh-posturas gbc-pasteles">
            {PIEZAS.map((p) => (
              <li key={p.nombre}>
                <h3>{p.nombre}</h3>
                <b>{p.para}</b>
                <p>{p.texto}</p>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <div className="gbc-body">
          <p>
            En la práctica, un bar puede dar por bueno tu pago antes de que exista el bloque. Miramos diez
            operaciones de dos bloques recién minados, y <strong>las diez llevaban ya esa firma</strong>.
          </p>
          <h3 className="gbc-sub">Lo que no garantizan</h3>
          <p>
            La confianza no desaparece: se traslada a los masternodes. Si alguien controlara una mayoría muy amplia, podría
            firmar mal o dejar de firmar. Y un exchange puede pedirte que esperes igualmente: la rapidez de la red no lo obliga.
          </p>
          <h3 className="gbc-sub">Dash, Litecoin y Bitcoin, con los mismos datos</h3>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th></th><th>Dash</th><th>Litecoin</th><th>Bitcoin</th></tr></thead>
            <tbody>
              <tr><td><strong>Primera garantía</strong></td><td>Unos 2 segundos</td><td>Unos 2,4 minutos</td><td>Unos 9 minutos</td></tr>
              <tr><td><strong>Comisión habitual</strong></td><td>0,0003 $</td><td>0,0003 $</td><td>0,01 $</td></tr>
              <tr><td><strong>Operaciones en 24 horas</strong></td><td>9.247</td><td>148.443</td><td>970.880</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body">
          <p>
            Mira la segunda fila. <strong>Ser barata ya no distingue a Dash.</strong> Su ventaja es el tiempo de espera, y la
            tercera fila dice que a poca gente le basta para elegirla.
          </p>
        </div>
        <p className="gbc-fuente">
          InstantSend y ChainLocks: documentación de Dash. Comisión mediana, operaciones y ritmo de los bloques en 24 horas:
          Blockchair, 27 de diciembre de 2026. En Litecoin y Bitcoin, la primera garantía es entrar en un bloque.
        </p>
      </GuiaSeccion>

      {/* ── 4 ── */}
      <GuiaSeccion
        id="uso"
        n={4}
        color="menta"
        rotulo="Lo que dice la cadena"
        titulo="Para qué se usa Dash hoy de verdad"
        enUnaLinea="En diciembre de 2026 hubo unas 10.600 operaciones al día, un 60 % menos que un año antes."
      >
        <div className="gbc-body">
          <p>
            Se puede pagar con Dash en comercios que aceptan cripto, comprar tarjetas regalo o mandar dinero a otra persona.
            Cuánta gente lo hace es otra cosa.
          </p>
          <p>
            En diciembre de 2025 la red movía unas 26.200 operaciones al día. En diciembre de 2026, unas 10.600. Entre medias
            hubo un pico enorme en febrero, con más de 330.000 en un solo día. No hemos encontrado qué lo causó, y
            desapareció solo.
          </p>
          <p>
            Además, una de cada cuatro no es un pago: es un paso para mezclar monedas, que verás en el apartado siguiente.
          </p>
          <h3 className="gbc-sub">Cuidado con «50 millones de comercios»</h3>
          <p>
            En enero de 2026 se anunció que Dash entraba en AEON Pay, una pasarela que dice llegar a 50 millones de comercios.
            Esa cifra es de la pasarela entera, no de tiendas que cobren en Dash. Quien paga usa DASH; <strong>el comercio
            puede no enterarse</strong>.
          </p>
          <h3 className="gbc-sub">Dash Platform: la segunda red</h3>
          <p>
            Desde 2024 hay otra red al lado, Dash Platform, también llamada Evolution. Sirve para usar nombres en vez de
            direcciones largas, crear tokens y guardar datos de aplicaciones. La sostienen los evonodos, masternodes con 4.000
            DASH en depósito.
          </p>
          <p>
            Funciona, y se usa poco. Del 15 al 24 de diciembre registró 3.183 operaciones, <strong>unas 350 al día</strong>.
            Desde su lanzamiento se han creado unas 5.600 identidades. Va a más: a primeros de marzo eran unas 40 operaciones al día.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/dash/plataforma-uso.webp">
          El explorador de Dash Platform, el 27 de diciembre de 2026: varios bloques seguidos sin ninguna operación.
        </GuiaCaptura>
        <p className="gbc-fuente">
          Operaciones por mes y por día: Blockchair. Dash Platform: Platform Explorer. Comercios: anuncio de AEON Pay, enero
          de 2026.
        </p>
      </GuiaSeccion>

      <GuiaAnuncio producto="portfolio" variante="compacto" estado={d.estado} />

      {/* ── 5 ── */}
      <GuiaSeccion
        id="privacidad"
        n={5}
        color="lila"
        rotulo="Lo que más se malinterpreta"
        titulo="¿Es Dash anónima? Su privacidad y la norma europea de 2027"
        enUnaLinea="Un pago normal con Dash se ve entero; la privacidad es optativa, y la ley europea también cuenta la optativa."
      >
        <div className="gbc-body">
          <p>
            <strong>Por defecto, no.</strong> Un pago normal deja a la vista las dos direcciones y la cantidad, igual que en
            Bitcoin. Querer que no todo el mundo vea tu saldo es legítimo, y Dash ofrece dos maneras:
          </p>
          <ul>
            <li><strong>CoinJoin, desde los primeros años.</strong> Varias personas juntan monedas de cantidades iguales en una misma operación. Quien mira ve que entran y salen, pero no de quién es cada una. El dinero no sale de tu cartera.</li>
            <li><strong>Pagos blindados, desde julio de 2026.</strong> Ocultan cantidad y participantes con <Termino slug="prueba-de-conocimiento-cero">pruebas de conocimiento cero</Termino>, la tecnología que usa <Link href="/guias/zcash">Zcash</Link>. Solo existen en Dash Platform.</li>
          </ul>
        </div>
        <GuiaCaptura archivo="/capturas/dash/anuncio-pagos-blindados.webp">
          El anuncio de los pagos blindados en dash.org, el 4 de agosto de 2026.
        </GuiaCaptura>
        <div className="gbc-body">
          <h3 className="gbc-sub">Cuánto se usa</h3>
          <p>
            En nuestra muestra, 643 de 2.550 operaciones tenían la forma de una mezcla: <strong>una de cada cuatro</strong>.
            Eso no significa que mezcle uno de cada cuatro usuarios, porque cada mezcla necesita varias rondas.
          </p>
          <p>
            En el fondo blindado hay unos 79.000 DASH, algo más de dos millones de euros. Es el 0,6 % de los que circulan. La
            protección depende de cuánta gente lo use, lo que se llama{" "}
            <Termino slug="conjunto-de-anonimato">conjunto de anonimato</Termino>. Y a Dash Platform llegó un solo ingreso de
            44.000 DASH el 22 de noviembre, así que el dinero puede ser de muy pocos.
          </p>
          <h3 className="gbc-sub">Qué dice Europa</h3>
          <p>
            El Reglamento (UE) 2024/1624 se aplica <strong>desde el 10 de julio de 2027</strong>. Prohíbe a las plataformas
            tener cuentas que permitan ocultar operaciones, en particular con «monedas de mejora del anonimato». Son las que
            llevan de serie funciones para ocultar los datos de un envío, «ya sea de forma sistemática u optativa».
          </p>
          <p>
            El proyecto suele defender que Dash no es una{" "}
            <Termino slug="moneda-de-privacidad">moneda de privacidad</Termino>, porque la cadena es transparente y mezclar es
            opcional. La palabra «optativa» debilita mucho ese argumento.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Lo que está escrito</th><th>Lo que es interpretación</th></tr></thead>
            <tbody>
              <tr><td>La definición incluye funciones optativas</td><td>Que Dash encaje en ella. A nosotros nos parece que sí</td></tr>
              <tr><td>El reglamento no nombra ninguna moneda</td><td>Si bastaría con aceptar solo pagos transparentes</td></tr>
              <tr><td>Obliga a plataformas y bancos</td><td>Cuándo la retiraría cada plataforma, si lo hace</td></tr>
              <tr><td>No prohíbe tenerla en tu cartera</td><td>Lo fácil que será venderla por euros después</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">
          Norma: artículos 2, 79 y 90 del Reglamento (UE) 2024/1624. Mezclas: muestra de 170 bloques del 20 al 27 de
          diciembre de 2026. Fondo blindado: consulta a tres nodos de Dash Platform, 27 de diciembre.
        </p>
      </GuiaSeccion>

      {/* ── 6 ── */}
      <GuiaSeccion
        id="moneda"
        n={6}
        color="cielo"
        rotulo="Cuántas hay y quién las cobra"
        titulo="La moneda DASH: emisión, fondo común y precio"
        enUnaLinea="Se crean unos 1.120 DASH al día como máximo, y los mineros solo se llevan la quinta parte."
      >
        <div className="gbc-body">
          <p>
            Cada bloque trae 2,05 DASH nuevos. Lo raro es el reparto. En Bitcoin se los lleva enteros el minero; aquí,
            uno de cada cinco:
          </p>
        </div>
        <PanelDatos color="cielo" rotulo="Bloque 2.595.823, 27 de diciembre de 2026" titulo="A quién van las monedas nuevas">
          <ul className="dsh-barras gbc-pasteles">
            {REPARTO.map((r) => (
              <li key={r.nombre}>
                <span className="dsh-barra-nombre">{r.nombre}<small>{r.nota}</small></span>
                <span className="dsh-barra" aria-hidden="true"><i style={{ width: `${r.ancho}%` }} /></span>
                <strong>{r.cifra}</strong>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <GuiaCaptura archivo="/capturas/dash/bloque-reparto.webp">
          Las tres salidas de abajo son el minero, Dash Platform y el masternode de turno. La parte del fondo no aparece: se
          paga una vez al mes.
        </GuiaCaptura>
        <div className="gbc-body">
          <p>
            Esa cantidad baja <strong>un 7,14 % cada 210.240 bloques</strong>, algo más de un año. La última bajada fue el 16
            de agosto de 2026 y la próxima caerá hacia septiembre de 2027. Hoy la{" "}
            <Termino slug="inflacion">inflación</Termino> ronda el 3,2 % al año, y nunca habrá más de 18,9 millones.
          </p>
          <h3 className="gbc-sub">El fondo común y en qué se gasta</h3>
          <p>
            Cada mes, unos 30 días, se pueden gastar hasta 6.828 DASH, unos 192.000 euros. Cualquiera puede pedir dinero: presentar una
            propuesta cuesta 1 DASH. Se paga si los votos a favor superan a los que van en contra en al menos un 10 % del total de votos.
          </p>
          <p>
            En 2026 se repartieron unos 82.100 DASH. <strong>Unos 60.500, el 74 %, fueron para Dash Core Group.</strong> El
            resto se va en marketing, traducciones y equipos locales. También se rechazan cosas: una película pedía 882
            DASH y no salió.
          </p>
          <p>
            Es una financiación estable, con una pega: depende del precio. El sueldo del equipo se fija en DASH, y si la moneda
            cae a la mitad, el presupuesto también.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/dash/fondo-comun.webp">
          Propuestas en votación en DashCentral. La del equipo principal pide 4.832 DASH al mes.
        </GuiaCaptura>
        <PanelDatos color="cielo" rotulo="Precio de 1 DASH, en euros" titulo="Un año de subidas y bajadas bruscas">
          <ul className="dsh-barras gbc-pasteles">
            {PRECIOS.map((p) => (
              <li key={p.fecha}>
                <span className="dsh-barra-nombre">{p.fecha}{p.nota ? <small>{p.nota}</small> : null}</span>
                <span className="dsh-barra" aria-hidden="true"><i style={{ width: `${p.ancho}%` }} /></span>
                <strong>{p.cifra}</strong>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <div className="gbc-body">
          <p>
            En enero se dobló en ocho días y en septiembre volvió a subir con fuerza. La prensa lo relacionó con nuevos acuerdos
            de pago, con la conferencia del proyecto y con la moda de las monedas de privacidad. Coinciden en fecha, pero nadie
            ha demostrado que fueran la causa. Las dos veces, el precio acabó más abajo de donde empezó.
          </p>
        </div>
        <p className="gbc-fuente">
          Reparto y fondo: explorador de Dash, bloque 2.595.823 y los doce pagos mensuales de 2026. Propuestas: DashCentral.
          Precios: CoinGecko, serie diaria en euros.
        </p>
      </GuiaSeccion>

      {/* ── 7 ── */}
      <GuiaSeccion
        id="masternode"
        n={7}
        color="amarillo"
        rotulo="Las cuentas"
        titulo="Tener un masternode de Dash: cuánto se gana y qué lo recorta"
        enUnaLinea="Hacen falta 28.130 euros, se cobran unos 70 DASH al año y una caída del precio del 7 % se los come."
      >
        <div className="gbc-body">
          <p>
            Un masternode pide 1.000 DASH y un servidor encendido todo el día. El 27 de diciembre había 2.182, contando los
            361 evonodos. En total guardan 3,27 millones de monedas, <strong>una de cada cuatro</strong> de las que circulan.
          </p>
          <p>
            Cobran por turnos: 0,77 DASH cada vez, más o menos una vez cada cuatro días. Los evonodos cobran además la parte
            de Dash Platform.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Al ritmo de hoy</th><th>Masternode</th><th>Evonodo</th></tr></thead>
            <tbody>
              <tr><td><strong>Depósito</strong></td><td>1.000 DASH: 28.130 €</td><td>4.000 DASH: 112.520 €</td></tr>
              <tr><td><strong>Premios en un año</strong></td><td>Unos 70 DASH, el 7,0 %</td><td>Unos 326 DASH, el 8,1 %</td></tr>
              <tr><td><strong>En euros, si el precio no se mueve</strong></td><td>Unos 1.980 €</td><td>Unos 9.160 €</td></tr>
              <tr><td><strong>Votos</strong></td><td>1</td><td>4</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body">
          <h3 className="gbc-sub">Lo que se come ese 7 %</h3>
          <ul>
            <li><strong>El precio.</strong> En el último año cayó un 25,5 %. Un masternode de 28.130 euros habría perdido unos 7.170 con esa caída, y los premios no llegan a 1.800.</li>
            <li><strong>Las monedas nuevas.</strong> La cantidad de DASH crece cerca de un 3,2 % al año. Casi la mitad del premio solo compensa eso.</li>
            <li><strong>La bajada anual.</strong> En cada recorte cobras un 7,14 % menos, salvo que se vayan otros masternodes.</li>
            <li><strong>El servidor.</strong> Lo pagas en euros, suba o baje la moneda. Si falla mucho, la red te deja sin cobrar.</li>
          </ul>
        </div>
        <Practica titulo="Las cuentas de un masternode a un año">
          <GuideDashMasternode />
        </Practica>
        <div className="gbc-body">
          <p>
            Con los datos de partida sale una pérdida de unos 5.570 euros. Son 7.170 que se van con el precio, más 120 de
            servidor, menos 1.730 de premios. Si el precio no se moviera, ganarías unos 1.860.
          </p>
          <h3 className="gbc-sub">Dónde está tu dinero mientras tanto</h3>
          <p>
            Los DASH siguen en tu <Termino slug="wallet">cartera</Termino> y puedes moverlos cuando quieras, aunque entonces el
            masternode deja de existir. La <Termino slug="clave-privada">clave privada</Termino> del depósito no tiene por qué
            estar en el servidor.
          </p>
          <p>
            Desde diciembre de 2026 la propia red deja juntar el depósito entre varias personas. Es más seguro que mandar tus
            monedas a una empresa que promete «participaciones»: ahí quien tiene los DASH es ella, y tú, una promesa.
          </p>
        </div>
        <p className="gbc-fuente">
          Masternodes: DashCentral. Pagos: explorador de Dash. Cálculo propio con 546 bloques al día, sin contar la próxima
          bajada ni los impuestos.
        </p>
      </GuiaSeccion>

      {/* ── 8 ── */}
      <GuiaSeccion
        id="espana"
        n={8}
        color="menta"
        rotulo="En la práctica"
        titulo="Dónde comprar Dash en España y qué ve Hacienda"
        enUnaLinea="Kraken la vende con euros; Bitvavo y Bit2Me no la ofrecen, y se mueve poco dinero."
      >
        <div className="gbc-body">
          <p>
            El 27 de diciembre de 2026 miramos los datos públicos de cuatro{" "}
            <Termino slug="exchange">exchanges</Termino> europeos:
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Plataforma</th><th>¿DASH con euros?</th><th>Movido en 24 horas</th></tr></thead>
            <tbody>
              <tr><td><strong>Kraken</strong></td><td>Sí, también para España</td><td>Unos 32.000 €</td></tr>
              <tr><td><strong>OKX Europa</strong></td><td>Sí</td><td>Unos 650 €</td></tr>
              <tr><td><strong>Bitvavo</strong></td><td>No está en su lista. No hemos encontrado el motivo</td><td>Nada</td></tr>
              <tr><td><strong>Bit2Me</strong></td><td>No se negocia. Sus datos la marcan como retirada el 21 de abril de 2025</td><td>Nada</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body">
          <p>
            Con tan poco movimiento, una orden grande mueve el precio en tu contra: eso es tener poca{" "}
            <Termino slug="liquidez">liquidez</Termino>. Si compras, usa una orden con precio límite. Kraken y OKX
            tienen licencia <Termino slug="mica">MiCA</Termino>, la norma europea; en cualquier otra, compruébalo antes.
          </p>
          <p>
            Para sacar tus DASH, manda primero una cantidad pequeña. Las direcciones de Dash suelen empezar por X. La red de la moneda
            tiene que ser Dash en los dos lados.
          </p>
          <h3 className="gbc-sub">Lo que ve Hacienda</h3>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Lo que haces</th><th>Cómo tributa</th></tr></thead>
            <tbody>
              <tr><td><strong>Comprar y guardar DASH</strong></td><td>No tributa en el IRPF</td></tr>
              <tr><td><strong>Vender por euros</strong></td><td><Termino slug="ganancia-patrimonial">Ganancia o pérdida</Termino>, contando primero lo que compraste antes (<Termino slug="fifo">FIFO</Termino>)</td></tr>
              <tr><td><strong>Cambiarlos por otra cripto o pagar con ellos</strong></td><td>También: en el cambio es una <Termino slug="permuta">permuta</Termino>, y tributa aunque no toques euros</td></tr>
              <tr><td><strong>Cobrar de un masternode</strong></td><td>Lo prudente es declararlo como <Termino slug="rendimiento-del-capital-mobiliario">rendimiento del capital mobiliario</Termino>, por su valor el día que lo recibes</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body">
          <p>
            Sobre la última fila hay una duda. Tributos trató así el staking en la consulta V1766-22, pero no hemos encontrado
            ninguna sobre masternodes. Si montas varios y los gestionas como un negocio, podría verse como una{" "}
            <Termino slug="actividad-economica">actividad económica</Termino>. Con ese dinero en juego, pregunta a un asesor.
          </p>
          <p>
            Un ejemplo de venta: compras 10 DASH a 28,13 euros y los vendes a 40. Ganas 118,70 euros y tributas por ellos.
            Usar CoinJoin no cambia nada: las monedas siguen siendo tuyas y lo que ganes se declara igual. El resto está en la
            guía de <Link href="/guias/fiscalidad-cripto-espana">fiscalidad cripto en España</Link>.
          </p>
        </div>
        <p className="gbc-fuente">
          Disponibilidad y movimiento: API públicas de Kraken, OKX, Bitvavo y Bit2Me, 27 de diciembre de 2026. Permuta:
          consulta V0999-18 de la Dirección General de Tributos.
        </p>
      </GuiaSeccion>

      {/* ── 9 ── */}
      <GuiaSeccion
        id="riesgos"
        n={9}
        color="coral"
        rotulo="Lo que puede salir mal"
        titulo="Los riesgos de Dash, con cifras"
        enUnaLinea="Menos uso, puertas que se cierran, minería en tres manos y un precio un 97,8 % por debajo de su máximo."
      >
        <div className="gbc-body">
          <ul>
            <li><strong>El precio.</strong> Mil euros invertidos en el máximo de 2017 hoy son 22. Para recuperarlos, tendría que multiplicarse por 45.</li>
            <li><strong>Que la retiren.</strong> En 2026 Kraken la quitó a sus clientes de la India y de Emiratos. En Europa la fecha que hay que mirar es julio de 2027.</li>
            <li><strong>Los masternodes mandan mucho.</strong> Firman los pagos, cobran el 60 % de las monedas nuevas y deciden el gasto. El que tiene 100 vota 100 veces.</li>
            <li><strong>La minería está en tres manos.</strong> Del 20 al 27 de diciembre, F2Pool, ViaBTC y AntPool firmaron el 91 % de los bloques. ChainLocks reduce el peligro de un <Termino slug="ataque-del-51">ataque del 51 %</Termino>, pero no el de que se pongan de acuerdo para no incluir pagos.</li>
            <li><strong>Depende de un equipo.</strong> Uno solo se lleva el 74 % del fondo.</li>
          </ul>
        </div>
        <GuiaNota color="coral">
          <div className="gbc-nota-titulo">La red ya se ha parado</div>
          <div className="gbc-nota-cuerpo">
            <p>
              En mayo de 2023 una actualización salió mal y <strong>la red estuvo unas 16 horas sin crear bloques</strong>.
              Mientras tanto, los pagos no se confirmaban.
            </p>
            <p>
              El 14 de diciembre de 2026 llegó otro cambio grande de reglas, un{" "}
              <Termino slug="hard-fork">hard fork</Termino>. Un día después hubo que publicar un arreglo: un fallo en el sistema
              de votos podía partir la red al pagar el fondo del mes. Se corrigió a tiempo.
            </p>
          </div>
        </GuiaNota>
        <div className="gbc-body">
          <p>
            A largo plazo está la <Termino slug="computacion-cuantica">computación cuántica</Termino>. El proyecto quiere
            tener firmas resistentes a mediados de marzo de 2027, y a día de hoy no hay nada activado.
          </p>
          <p>
            Lo que tiene a favor: casi trece años de vida, pagos rápidos que funcionan y un desarrollo que se paga solo.
            Si buscas privacidad por defecto, mira <Link href="/guias/monero">Monero</Link>. Si buscas pagos baratos con más
            uso, compárala con Litecoin y con <Link href="/guias/bitcoin-cash">Bitcoin Cash</Link>.
          </p>
        </div>
        <p className="gbc-fuente">
          Precio: CoinGecko, en euros. Retiradas: avisos de Kraken. Mineros: Blockchair, 4.233 bloques. Parada de 2023: resumen
          del propio equipo y prensa. Arreglo de diciembre: notas de Dash Core 24.0.7.
        </p>
        <DisclaimerRiesgo variante="general" />
      </GuiaSeccion>

      {/* ── 10 ── */}
      <GuiaSeccion id="preguntas" n={10} color="cielo" rotulo="Dudas sueltas" titulo="Preguntas frecuentes sobre Dash">
        <div className="gbc-body dsh-preguntas">
          <h3>¿Dash es lo mismo que Dashcoin o que DoorDash?</h3>
          <p>No. Dash es la moneda DASH, la que antes se llamó XCoin y Darkcoin. Dashcoin es otra moneda, y DoorDash, una empresa de reparto.</p>
          <h3>¿Se puede minar Dash en casa?</h3>
          <p>Con un ordenador normal, no compensa: compites con máquinas hechas solo para X11. Y los mineros se quedan una quinta parte de las monedas nuevas.</p>
          <h3>¿Se puede hacer staking con Dash?</h3>
          <p>La red no tiene <Termino slug="staking">staking</Termino> como tal. Lo más parecido es un masternode, entero o a medias. Si una plataforma te ofrece «staking de DASH», pregunta quién guarda las monedas.</p>
          <h3>¿Es ilegal tener Dash en España?</h3>
          <p>No. Puedes tenerla, enviarla y venderla. La norma de 2027 pone obligaciones a las plataformas, no a ti.</p>
          <h3>¿Puede Dash volver a su máximo?</h3>
          <p>Nadie lo sabe. Con las monedas que hay ahora, a 1.257 euros valdría unos 16.200 millones, 45 veces más que hoy.</p>
          <h3>¿Qué pasa con mis DASH si mi plataforma la retira?</h3>
          <p>Lo normal es que avise y dé un plazo para vender o sacar las monedas. Kraken dio a sus clientes de Emiratos tres meses, y vendió lo que quedaba. Tenerlas en tu propia cartera evita esa prisa.</p>
        </div>
      </GuiaSeccion>

      {/* ── Anuncio final ── */}
      <GuiaAnuncio producto="cursos" estado={d.estado} />

      {/* ── QUIZ ── */}
      <section id="quiz" className="gbc-section">
        <div className="gbc-gc">
          <h2 className="sr-only">Comprueba lo que sabes de Dash</h2>
          {d.isRegistered ? <GuideDashQuiz /> : <GuideQuizCuenta slug={SLUG} />}
        </div>
      </section>

      <GuiaFinal slug={SLUG}>
        <GuideInteractions {...d.interacciones} />
      </GuiaFinal>

      <Footer />
    </div>
  );
}
