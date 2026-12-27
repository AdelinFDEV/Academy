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
import GuideInternetComputerNeurona from "./GuideInternetComputerNeurona";
import GuideInternetComputerQuiz from "./GuideInternetComputerQuiz";
import "./internet-computer.css";

/**
 * Guía «Qué es Internet Computer (ICP)» (27-12-2026).
 * Consulta objetivo: «qué es internet computer». «Qué es ICP» a secas la busca
 * gente de marketing, medicina y electricidad: se cubre, pero no es la principal.
 *
 * Lo que tiene y las demás no: las reglas del staking desde abril de 2026 (dos
 * años de tope, no ocho), el ajuste que hoy recorta un 10 % al cobrar, la cuenta
 * de lo que se crea frente a lo que se quema, cuánta gente la usa de verdad, los
 * parones de 2026 y cómo acabó el pleito por el informe de Arkham.
 *
 * LO QUE CADUCA, y de dónde sale cada cifra (todo leído el 27-12-2026; el
 * detalle, en informes/guia-internet-computer-hoja-de-datos.md):
 *  · Nodos, subredes, proveedores, uso, rendimientos y propuestas: API del panel
 *    oficial (ic-api.internetcomputer.org).
 *  · Oferta y quema: API del libro de cuentas (ledger-api.internetcomputer.org).
 *  · Costes en ciclos, plazos y bonos: docs.internetcomputer.org.
 *  · Precio, puesto y máximo: CoinGecko. Caída de 2021 día a día: Coinbase.
 *  · Dinero en aplicaciones: DefiLlama.
 *  · Parones: status.internetcomputer.org.
 *  · Entre diciembre de 2026 y febrero de 2027 se dan de baja nodos antiguos:
 *    hay que volver a contar el apartado 3.
 * Al revisarla se cambian también las constantes de GuideInternetComputerNeurona.
 */
export const metadata = metadatosGuia("internet-computer", {
  alternates: { canonical: "/guias/internet-computer" },
  title: "Qué es Internet Computer (ICP) y cómo funciona",
  description:
    "Qué es Internet Computer (ICP), la red que aloja aplicaciones enteras: quién pone las máquinas, qué pagan sus neuronas en 2026 y por qué cayó un 99 %.",
  openGraph: {
    title: "Qué es Internet Computer (ICP): la red que aloja aplicaciones enteras",
    description:
      "Canisters y ciclos sin jerga, cuánta gente la usa, qué rinde bloquear ICP después de los cambios de 2026 y qué pasó en 2021. Con calculadora y quiz.",
    type: "article",
  },
});

const SLUG = "internet-computer";

const SECCIONES = [
  { id: "que-es", label: "Qué es" },
  { id: "como-funciona", label: "Cómo funciona" },
  { id: "maquinas", label: "Las máquinas" },
  { id: "ciclos", label: "Quién paga" },
  { id: "uso", label: "Uso real" },
  { id: "moneda", label: "La moneda ICP" },
  { id: "neuronas", label: "Neuronas" },
  { id: "espana", label: "Desde España" },
  { id: "riesgos", label: "Riesgos" },
  { id: "preguntas", label: "Preguntas" },
  { id: "quiz", label: "Quiz" },
];

/** Millones de ICP en 12 meses (27-12-2025 a 27-12-2026). El ancho es sobre lo creado. */
const CUENTA = [
  { nombre: "Creados", nota: "Votantes y máquinas", cifra: "14,87 M", ancho: 100 },
  { nombre: "Quemados", nota: "Ciclos y comisiones", cifra: "0,72 M", ancho: 4.9 },
  { nombre: "Suma a la oferta", nota: "Un 2,59 % más", cifra: "14,15 M", ancho: 95.1 },
];

export default async function GuiaInternetComputer() {
  const d = await datosDeGuia(SLUG);

  return (
    <div className="gbc-wrap">
      <GuideBreadcrumbJsonLd slug={SLUG} />
      <SiteNav {...d.nav} />

      <header className="gbc-hero">
        <h1 className="gbc-hero-title">
          Qué es Internet Computer (ICP):
          <br />
          <span className="gbc-hero-gold">la red que aloja aplicaciones enteras</span>
        </h1>
        <p className="gbc-respuesta">
          <strong>Internet Computer es una red que guarda y ejecuta aplicaciones completas, con su web, su programa y
          sus datos, en máquinas repartidas por el mundo.</strong>{" "}
          Su moneda, ICP, paga ese gasto y da voto a quien la bloquea. La tecnología funciona; el uso es pequeño, y el
          precio está un 99,8 % por debajo de su máximo de 2021.
        </p>
        <p className="gbc-revisado">
          Revisada el <strong>27 de diciembre de 2026</strong> · 1,33 € por ICP · puesto 69 por tamaño
        </p>
      </header>

      <GuiaIndice slug={SLUG} secciones={SECCIONES} />

      {/* ── 1 ── */}
      <GuiaSeccion
        id="que-es"
        n={1}
        color="cielo"
        rotulo="Lo básico"
        titulo="Qué es Internet Computer y quién está detrás"
        enUnaLinea="Una red de una fundación suiza que quiere ser una nube sin dueño: donde otras guardan cuentas, esta guarda programas enteros."
      >
        <div className="gbc-body">
          <p>
            Casi todas las webs que usas viven en ordenadores alquilados a unas pocas empresas, como Amazon o Google.
            Internet Computer quiere hacer ese mismo trabajo con una{" "}
            <Termino slug="blockchain">blockchain</Termino>. Muchas máquinas guardan copias idénticas de la aplicación y
            se vigilan entre ellas.
          </p>
          <p>
            Es una <Termino slug="capa-1">capa 1</Termino>, o sea, una red propia que no depende de otra. La diferencia
            está en lo que cabe dentro. En <Link href="/guias/ethereum">Ethereum</Link> se guardan saldos y programas
            pequeños, y la página web que ves suele estar en un servidor normal. En Internet Computer también la página
            puede salir de la red.
          </p>
          <h3 className="gbc-sub">Un ejemplo</h3>
          <p>
            Ana monta una libreta de notas. En una nube normal, la empresa que alquila el servidor puede cerrarla. En
            Internet Computer, la web, el programa y las notas están copiados en 13 máquinas de dueños distintos. Ninguno
            puede apagarla por su cuenta ni cambiar una nota sin que los demás lo vean.
          </p>
          <h3 className="gbc-sub">DFINITY y Dominic Williams</h3>
          <p>
            El proyecto nació en 2016 en la fundación DFINITY, una entidad suiza sin ánimo de lucro con sede en Zúrich.
            La fundó Dominic Williams, que sigue siendo su cara visible. La red se abrió al público en mayo de 2021.
          </p>
          <p>
            DFINITY escribe buena parte del código y propuso el gran cambio de 2026. Pero no decide sola: los cambios se
            votan, y no siempre salen por mucho margen, como verás en la{" "}
            <a href="#moneda">parte de la moneda</a>.
          </p>
        </div>
        <p className="gbc-fuente">
          Fundación, sede y fundador: web de DFINITY. Copias por aplicación: documentación oficial y panel de la red.
        </p>
      </GuiaSeccion>

      {/* ── 2 ── */}
      <GuiaSeccion
        id="como-funciona"
        n={2}
        color="lila"
        rotulo="Por dentro"
        titulo="Cómo funciona Internet Computer: canisters y subredes"
        enUnaLinea="Cada aplicación vive en cajas llamadas canisters, y cada caja se copia en un grupo fijo de máquinas que se ponen de acuerdo."
      >
        <div className="gbc-body">
          <p>
            Tres piezas bastan para entenderla. Los nombres suenan raros; las ideas, no tanto.
          </p>
        </div>
        <PanelDatos color="lila" rotulo="Las tres piezas" titulo="De qué está hecha la red">
          <ul className="icp-fichas gbc-pasteles">
            <li>
              <span className="icp-ficha-letra" aria-hidden="true">1</span>
              <h3>Canister</h3>
              <small>La caja</small>
              <p>Guarda juntos el programa y sus datos. Puede servir una web. Había 1,18 millones en marcha.</p>
            </li>
            <li>
              <span className="icp-ficha-letra" aria-hidden="true">2</span>
              <h3>Subred</h3>
              <small>El grupo de máquinas</small>
              <p>Casi siempre 13 ordenadores que ejecutan lo mismo a la vez. Había 41 grupos así.</p>
            </li>
            <li>
              <span className="icp-ficha-letra" aria-hidden="true">3</span>
              <h3>Firma común</h3>
              <small>«Chain-key» en inglés</small>
              <p>Cada subred firma con una sola clave, partida entre sus máquinas. Ninguna la tiene entera.</p>
            </li>
          </ul>
        </PanelDatos>
        <div className="gbc-body">
          <p>
            Un canister es un <Termino slug="smart-contract">contrato inteligente</Termino> con mucha más memoria. Y una{" "}
            <Termino slug="subred">subred</Termino> es como una pequeña blockchain que trabaja en paralelo con las demás.
            Si hace falta más espacio, se añade otra.
          </p>
          <h3 className="gbc-sub">Leer es rápido; escribir tarda un poco</h3>
          <p>
            Ver una página es leer: responde una sola máquina, en menos de una décima de segundo, y no cuesta nada.
            Guardar algo es escribir: todo el grupo tiene que ponerse de acuerdo. La{" "}
            <Termino slug="finalidad">finalidad</Termino>, el momento en que ya no hay vuelta atrás, llega en uno o dos
            segundos.
          </p>
          <h3 className="gbc-sub">La firma común permite tocar otras redes</h3>
          <p>
            Con esa clave partida, un programa de Internet Computer puede tener una dirección de Bitcoin y mover lo que
            hay en ella. Ninguna empresa guarda la llave. Así funciona ckBTC, un{" "}
            <Termino slug="token-envuelto">token envuelto</Termino>: por cada ckBTC hay un bitcoin guardado en una
            dirección que controla la red.
          </p>
          <p>
            Es distinto de un <Termino slug="bridge">puente</Termino> normal, donde confías en una empresa o en un grupo
            pequeño de firmantes. Aquí confías en las máquinas de la subred. Para recuperar tus bitcoins, el mínimo es
            de 0,0005 BTC, y suelen tardar entre una y dos horas.
          </p>
        </div>
        <GuiaNota color="menta">
          <div className="gbc-nota-titulo">«Alojado en la red» no quiere decir que nadie pueda cambiarlo</div>
          <div className="gbc-nota-cuerpo">
            <p>Quien crea un canister suele conservar permiso para actualizarlo, como en cualquier{" "}
            <Termino slug="contrato-actualizable">contrato actualizable</Termino>. Algunas aplicaciones ceden ese permiso
            a una votación de sus usuarios. Conviene mirarlo antes de confiarle algo.</p>
          </div>
        </GuiaNota>
        <p className="gbc-fuente">
          Diseño, tiempos y ckBTC: documentación oficial. Canisters y subredes: panel de la red, 27 de diciembre de 2026.
        </p>
      </GuiaSeccion>

      {/* ── 3 ── */}
      <GuiaSeccion
        id="maquinas"
        n={3}
        color="menta"
        rotulo="Quién la sostiene"
        titulo="Quién pone las máquinas y qué supone"
        enUnaLinea="Las ponen 63 proveedores aprobados en votación: repartidos por el mundo, pero pocos, conocidos y en grupos de 13."
      >
        <div className="gbc-body">
          <p>
            En muchas redes cualquiera puede encender un <Termino slug="nodo">nodo</Termino>. Aquí no. El proveedor tiene
            que identificarse, comprar un servidor que cumpla unos requisitos y ponerlo en un centro de datos. Después, la red
            vota si lo admite. A cambio cobra una cantidad fija al mes, pagada con ICP nuevos.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/internet-computer/panel-red.webp">
          El panel oficial el 27 de diciembre de 2026: 41 subredes, con 611 máquinas de 63 proveedores en 81 centros de
          datos y 31 países.
        </GuiaCaptura>
        <div className="gbc-body">
          <p>
            Lo bueno: los grupos se eligen para mezclar dueños, edificios y países. En España hay 13 máquinas, entre
            Barcelona y Madrid, y diez estaban en servicio.
          </p>
          <p>
            Lo discutible: cada grupo es pequeño. Una subred de 13 aguanta cuatro máquinas que fallen o hagan trampas;
            es la regla del tercio, o <Termino slug="tolerancia-a-fallos-bizantinos">tolerancia a fallos
            bizantinos</Termino>. <strong>Si cinco proveedores se ponen de acuerdo, pueden parar esa subred.</strong> Y
            tu aplicación vive en una sola.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Tamaño del grupo</th><th>Cuántas subredes</th><th>Fallos que aguanta</th></tr></thead>
            <tbody>
              <tr><td><strong>7 máquinas</strong></td><td>2</td><td>2</td></tr>
              <tr><td><strong>13 máquinas</strong></td><td>35</td><td>4</td></tr>
              <tr><td><strong>34 máquinas</strong></td><td>3</td><td>11</td></tr>
              <tr><td><strong>40 máquinas</strong></td><td>1: la que gobierna la red</td><td>13</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body">
          <h3 className="gbc-sub">Una prueba que salió mal</h3>
          <p>
            DFINITY llamó dos veces a los proveedores, por sorpresa, para ver si responderían ante una avería grave.
            Varios no contestaron en 24 horas. Los que sí lo hicieron no llegaban al mínimo necesario para recuperar la
            subred principal. En julio de 2026 se aprobó recortar a la mitad, durante tres meses, el pago de quienes fallaron en
            las dos.
          </p>
          <h3 className="gbc-sub">Las nubes privadas</h3>
          <p>
            Desde 2026 una empresa o un país puede montar su propio grupo de máquinas con esta tecnología. El panel
            contaba 118, con 475 ordenadores. DFINITY presentó en enero una subred solo con proveedores de Suiza, y
            Pakistán ha anunciado la suya.
          </p>
        </div>
        <p className="gbc-fuente">
          Máquinas, dueños y tamaños: panel de la red, 27 de diciembre de 2026. Los fallos que aguanta cada grupo son un
          cálculo propio con la regla oficial. Prueba de respuesta: propuesta 142724. Suiza y Pakistán: Tech.eu, julio de
          2026.
        </p>
      </GuiaSeccion>

      {/* ── 4 ── */}
      <GuiaSeccion
        id="ciclos"
        n={4}
        color="amarillo"
        rotulo="El gasto"
        titulo="Los ciclos: paga quien crea la aplicación, no tú"
        enUnaLinea="El creador compra ciclos quemando ICP y los carga en su programa; si se acaban, la aplicación se congela."
      >
        <div className="gbc-body">
          <p>
            En Ethereum o en <Link href="/guias/solana">Solana</Link>, cada vez que haces algo pagas una comisión. Aquí
            el gasto corre por cuenta de quien ha creado la aplicación, como en una web normal. Por eso puedes usarla sin
            tener monedas ni instalar una <Termino slug="wallet">wallet</Termino>.
          </p>
          <p>
            Ese gasto se paga en <strong>ciclos</strong>, que son como el saldo de un móvil de prepago. Se consiguen
            destruyendo ICP y no se pueden volver a convertir. Su precio no sigue a la moneda: un billón de ciclos vale
            siempre lo mismo que un DEG, una unidad del Fondo Monetario Internacional. Son unos 1,37 dólares.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Qué paga el creador</th><th>Cuánto, en una subred de 13</th></tr></thead>
            <tbody>
              <tr><td><strong>Crear un canister</strong></td><td>Unos 0,68&nbsp;dólares</td></tr>
              <tr><td><strong>Guardar 1&nbsp;GB durante un año</strong></td><td>Unos 13,68&nbsp;dólares</td></tr>
              <tr><td><strong>Procesar un mensaje que escribe</strong></td><td>Desde 0,0000068&nbsp;dólares</td></tr>
              <tr><td><strong>Que alguien lea</strong></td><td>Gratis, por ahora</td></tr>
            </tbody>
          </table>
        </div>
        <GuiaCaptura archivo="/capturas/internet-computer/ciclos.webp">
          La página oficial de costes: un billón de ciclos (un «trillion» en inglés) equivale a un DEG, unos 1,37 dólares.
        </GuiaCaptura>
        <div className="gbc-body">
          <p>
            Guardar datos cuesta dos veces y media más que a principios de 2026. Lo subió una votación de febrero, para
            quemar más ICP. Y el precio tiene su lógica: pagas trece copias, no una.
          </p>
          <p>
            <strong>Lo que esto cambia para ti:</strong> si el creador se cansa y deja de recargar, la aplicación se
            congela. Tus datos dependen de que alguien siga pagando, igual que en cualquier otra web.
          </p>
        </div>
        <p className="gbc-fuente">
          Precios de los ciclos: documentación oficial, 27 de diciembre de 2026. Subida del almacenamiento: propuesta
          140538 y documento Mission 70.
        </p>
      </GuiaSeccion>

      <GuiaAnuncio producto="portfolio" variante="compacto" estado={d.estado} />

      {/* ── 5 ── */}
      <GuiaSeccion
        id="uso"
        n={5}
        color="cielo"
        rotulo="Sin adornos"
        titulo="Para qué se usa hoy Internet Computer"
        enUnaLinea="Hay aplicaciones que funcionan y una IA que las crea, pero pocos usuarios al día y muy poco dinero dentro."
      >
        <div className="gbc-body">
          <p>
            La red presume de miles de operaciones por segundo. Son sobre todo mensajes entre programas, no gente pagando.
            Para ver el uso de verdad, sirven más estas tres cifras de diciembre de 2026:
          </p>
        </div>
        <PanelDatos color="cielo" rotulo="Diciembre de 2026" titulo="Cuánta gente la usa">
          <ul className="icp-cifras gbc-pasteles">
            <li><strong>3.217</strong><span>inicios de sesión al día, de media, con el acceso oficial de la red (Internet Identity)</span></li>
            <li><strong>3.105</strong><span>cuentas distintas que movieron ICP al día, de media</span></li>
            <li><strong>254</strong><span>bitcoins dentro de la red como ckBTC. En noviembre de 2025 eran 405</span></li>
          </ul>
        </PanelDatos>
        <div className="gbc-body">
          <p>
            Hay más actividad que esa, porque una aplicación puede usar otro sistema de acceso. Pero da una idea del
            tamaño. Internet Identity suma 3,4 millones de identidades creadas, pero casi ninguna entra a diario.
          </p>
          <h3 className="gbc-sub">Caffeine: pides una aplicación y te la hace</h3>
          <p>
            Es la gran apuesta de DFINITY. Escribes lo que quieres, una inteligencia artificial programa la aplicación y
            la publica en Internet Computer. Existe y se puede usar: hay un plan sin cuota con 7,50 dólares de saldo de
            bienvenida, y otro de 20 dólares al mes si pagas el año.
          </p>
          <p>
            Lo que falta es saber cuánto se usa. Durante la fase de pruebas de 2025, DFINITY habló de más de 15.000
            personas. No hemos encontrado una cifra oficial y reciente de usuarios ni de aplicaciones activas.
          </p>
          <h3 className="gbc-sub">El dinero en aplicaciones financieras</h3>
          <p>
            Aquí la distancia es enorme. El <Termino slug="tvl">TVL</Termino>, el dinero depositado en aplicaciones de{" "}
            <Termino slug="defi">DeFi</Termino>, era de 5,67 millones de dólares. Hace un año eran 10,65, y su máximo, en
            enero de 2024, fue de 101,9 millones.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Red</th><th>Dinero en aplicaciones</th><th>Quién paga el uso</th><th>Qué la distingue</th></tr></thead>
            <tbody>
              <tr><td><strong>Ethereum</strong></td><td>33.831&nbsp;M$</td><td>Quien la usa</td><td>Donde está casi todo el dinero</td></tr>
              <tr><td><strong>Solana</strong></td><td>4.106&nbsp;M$</td><td>Quien la usa</td><td>Pagos y compraventas rápidas</td></tr>
              <tr><td><strong><Link href="/guias/near">NEAR</Link></strong></td><td>106,3&nbsp;M$</td><td>Quien la usa</td><td>Operar entre varias redes</td></tr>
              <tr><td><strong>Internet Computer</strong></td><td>5,67&nbsp;M$</td><td>Quien crea la aplicación</td><td>Aloja la web y los datos</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body">
          <p>
            Tampoco la confundas con <Link href="/guias/render">Render</Link>, que alquila tarjetas gráficas para crear
            imágenes o entrenar modelos. Internet Computer aloja programas: es un servidor, no una fábrica de cálculo.
          </p>
        </div>
        <p className="gbc-fuente">
          Uso: panel oficial, media del 1 al 26 de diciembre de 2026. Dinero en aplicaciones: DefiLlama, 27 de diciembre
          de 2026. Caffeine: su página de precios y VentureBeat.
        </p>
      </GuiaSeccion>

      {/* ── 6 ── */}
      <GuiaSeccion
        id="moneda"
        n={6}
        color="lila"
        rotulo="La moneda"
        titulo="La moneda ICP: cuánta se crea y cuánta se quema"
        enUnaLinea="Se crean unas veinte monedas por cada una que se quema, y el plan para cambiarlo acaba 2026 lejos de su meta."
      >
        <div className="gbc-body">
          <p>
            ICP, la moneda de Internet Computer, sirve para tres cosas: comprar ciclos, votar los cambios de la red y pagar a quien vota y a quien pone las
            máquinas. Circulaban 560,1 millones el 27 de diciembre de 2026 y no hay un máximo fijado. Su{" "}
            <Termino slug="market-cap">capitalización</Termino> era de 747 millones de euros.
          </p>
          <p>
            Comprar ciclos destruye ICP: es la <Termino slug="quema-de-tokens">quema</Termino> de la que tanto se habla.
            La pregunta útil es si compensa lo que se crea. Hoy, ni de lejos:
          </p>
        </div>
        <PanelDatos color="lila" rotulo="Doce meses, en millones de ICP" titulo="Lo que entra y lo que sale">
          <ul className="icp-barras gbc-pasteles">
            {CUENTA.map((c) => (
              <li key={c.nombre}>
                <span className="icp-barra-nombre">{c.nombre}<small>{c.nota}</small></span>
                <span className="icp-barra" aria-hidden="true"><i style={{ width: `${c.ancho}%` }} /></span>
                <strong>{c.cifra}</strong>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <div className="gbc-body">
          <p>
            Ese 2,59 % es la <Termino slug="inflacion">inflación</Termino> de un año. El anterior fue del 3,43 %, así que
            va a menos. Hay un detalle que conviene conocer: quienes votan han dejado sin cobrar recompensas por unos
            97 millones de ICP. Aún no existen como moneda. Son un 17 % de la oferta, y pueden salir cuando sus dueños
            quieran.
          </p>
          <h3 className="gbc-sub">Mission 70: el plan de 2026</h3>
          <p>
            En enero, DFINITY propuso bajar la inflación un 70 % antes de acabar 2026: del 9,72 % al 2,92 %. Una parte
            saldría de pagar menos a votantes y proveedores. La otra, de que se usara más la red y se quemara más ICP.
          </p>
          <p>
            La votación decisiva cerró el 24 de marzo y salió por poco: 51 % a favor y 49 % en contra de los votos
            emitidos. El 20 de abril, el reparto diario a los votantes bajó de 86.608 a 54.802 ICP.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/internet-computer/propuesta-140888.webp">
          La propuesta 140888 en el panel oficial: 126,31 millones de votos a favor y 121,17 en contra. Casi la mitad del
          poder de voto no participó.
        </GuiaCaptura>
        <div className="gbc-body">
          <p>
            <strong>Lo aprobado está en marcha; la meta, lejos.</strong> Con lo que se repartía a finales de diciembre, la
            inflación rondaba el 4,7 %, según nuestra cuenta. Es la mitad que antes, no un 70 % menos. Falla la parte del
            uso: el plan pedía quemar 0,77 DEG de ciclos por segundo, y la media de diciembre fue de 0,11.
          </p>
          <p>
            Y hay un círculo incómodo. A los proveedores se les debe una cantidad fija en dinero corriente. Si ICP baja,
            hacen falta más monedas para pagar lo mismo. En julio se puso un límite a ese efecto.
          </p>
        </div>
        <p className="gbc-fuente">
          Oferta y quema: libro de cuentas de la red, del 27 de diciembre de 2025 al 27 de diciembre de 2026. Plan: documento
          Mission 70. El 4,7 % es una estimación propia: reparto diario a votantes, más el pago de diciembre a
          proveedores, menos la quema, todo llevado a un año.
        </p>
      </GuiaSeccion>

      {/* ── 7 ── */}
      <GuiaSeccion
        id="neuronas"
        n={7}
        color="menta"
        rotulo="Bloquear ICP"
        titulo="Las neuronas de ICP: cuánto pagan y cuánto tardas en salir"
        enUnaLinea="Bloqueas ICP para votar y cobras entre un 2,2 % y un 6,6 % al año, antes de un recorte que ahora es del 10 %."
      >
        <div className="gbc-body">
          <p>
            Es el <Termino slug="staking">staking</Termino> de Internet Computer, con nombre propio. Bloqueas ICP y creas una{" "}
            <strong>neurona</strong>, que tiene voto en el sistema de <Termino slug="gobernanza">gobernanza</Termino>, el
            NNS. Se cobra por votar. Puedes hacerlo tú o copiar el voto de otra neurona.
          </p>
          <p>
            Muchas guías siguen hablando de ocho años de bloqueo. <strong>Desde abril de 2026 el máximo son dos
            años</strong>, y el mínimo, dos semanas.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/internet-computer/gobernanza.webp">
          Lo que pagaba cada plazo, según el panel oficial: del 2,21 % a dos semanas al 6,63 % a dos años.
        </GuiaCaptura>
        <PanelDatos color="menta" rotulo="Paso a paso" titulo="La vida de una neurona">
          <ol className="icp-pasos gbc-pasteles">
            <li><h3>La creas</h3><p>Desde 1 ICP, en la aplicación oficial del NNS. Eliges el plazo.</p></li>
            <li><h3>Votas, o sigues a alguien</h3><p>Cada seis meses tienes que votar o confirmar a quién sigues. Si no, vas perdiendo voto y recompensa.</p></li>
            <li><h3>Acumulas recompensa</h3><p>No llega en ICP. Se llama «madurez» y es un derecho a recibirlos.</p></li>
            <li><h3>La conviertes</h3><p>Tarda siete días. La red aplica un ajuste que va del −10 % al +2 % según cómo se mueva el precio.</p></li>
            <li><h3>Pides salir</h3><p>Ahí empieza la cuenta atrás. Con un plazo de dos años, esperas dos años.</p></li>
          </ol>
        </PanelDatos>
        <div className="gbc-body">
          <p>
            <strong>El último paso es el que más se malinterpreta.</strong> El plazo no va corriendo mientras cobras. Es
            una puerta con retardo: con dos años de plazo, para salir en 2028 hay que pedirlo en 2026.
          </p>
        </div>
        <Practica titulo="¿Compensa bloquear tus ICP?">
          <GuideInternetComputerNeurona />
        </Practica>
        <div className="gbc-body">
          <p>
            Con 1.000 ICP a dos años, el panel anuncia un 6,63 %. Tras el recorte del 10 % quedan 59,6 ICP, unos 79 € al
            precio de hoy. Como la oferta crece un 2,59 %, tu trozo de la red aumenta un 3,3 %.
          </p>
          <p>
            A seis meses el resultado cambia de signo: cobras 22,4 ICP y tu trozo encoge un 0,3 %. Es la{" "}
            <Termino slug="dilucion">dilución</Termino>. Con estas cifras hacen falta unos nueve meses de plazo para
            empatar.
          </p>
          <p>
            Y todo eso se queda pequeño al lado del precio. ICP perdió un 49,1 % en el último año. Quien cobró un 6 % en
            ICP acabó, aun así, con cerca de la mitad de su dinero.
          </p>
        </div>
        <p className="gbc-fuente">
          Plazos, votos y ajuste: documentación oficial. Rendimientos y ajuste vigente (−10 %): panel de la red, 26 y 27 de
          diciembre de 2026. La calculadora y los ejemplos son un cálculo propio.
        </p>
      </GuiaSeccion>

      {/* ── 8 ── */}
      <GuiaSeccion
        id="espana"
        n={8}
        color="amarillo"
        rotulo="Si vives en España"
        titulo="ICP desde España: comprar, retirar y Hacienda"
        enUnaLinea="Se compra con euros en Kraken, Bitvavo y Bit2Me; lo que cobra tu neurona tributa aunque no vendas."
      >
        <div className="gbc-body">
          <p>
            <strong>Comprar.</strong> El 27 de diciembre de 2026 tenían ICP con euros tres{" "}
            <Termino slug="exchange">exchanges</Termino> autorizados bajo <Termino slug="mica">MiCA</Termino>: Kraken,
            Bitvavo y Bit2Me. Sacarlos de Bitvavo costaba 0,21 ICP, unos 28 céntimos.
          </p>
          <p>
            <strong>Guardar.</strong> Los ICP van por su propia red. Al retirarlos, comprueba que el destino es una cuenta
            de Internet Computer. Hay versiones de ICP en otras redes, y mandarlas a una dirección equivocada puede costarte
            el dinero.
          </p>
          <p>
            <strong>Hacienda.</strong>{" "}
            Tener ICP guardado no tributa. Lo que cuenta es lo que haces con ellos:
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Lo que haces</th><th>Lo que ve Hacienda</th></tr></thead>
            <tbody>
              <tr><td><strong>Cobras la recompensa de una neurona</strong></td><td><Termino slug="rendimiento-del-capital-mobiliario">Rendimiento del capital mobiliario</Termino>, por su valor en euros ese día (consulta V1766-22)</td></tr>
              <tr><td><strong>Cambias ICP por ckBTC u otra moneda</strong></td><td>Una <Termino slug="permuta">permuta</Termino>: tributa como una venta</td></tr>
              <tr><td><strong>Vendes ICP por euros</strong></td><td><Termino slug="ganancia-patrimonial">Ganancia o pérdida</Termino>, con el método <Termino slug="fifo">FIFO</Termino></td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body">
          <p>
            Queda una duda sin respuesta oficial: si la madurez tributa cuando se acumula o cuando la conviertes en ICP. No
            conocemos una consulta de Hacienda sobre este caso. Si la cantidad es importante, pregunta a un asesor.
          </p>
        </div>
        <p className="gbc-fuente">
          Mercados en euros y comisión de retirada: API de cada plataforma, 27 de diciembre de 2026. El método completo, en
          la guía de <Link href="/guias/fiscalidad-cripto-espana">fiscalidad de las criptomonedas en España</Link>.
        </p>
      </GuiaSeccion>

      {/* ── 9 ── */}
      <GuiaSeccion
        id="riesgos"
        n={9}
        color="coral"
        rotulo="Lo que puede salir mal"
        titulo="Los riesgos de ICP y la caída de 2021"
        enUnaLinea="Perdió casi todo su valor en semanas, sigue cerca de mínimos, se usa poco y en 2026 varias subredes se pararon."
      >
        <div className="gbc-body">
          <h3 className="gbc-sub">Qué pasó en 2021</h3>
          <p>
            ICP empezó a cotizar el 10 de mayo de 2021, en plena euforia, y ese día marcó 575,73 €, su{" "}
            <Termino slug="ath">máximo histórico</Termino>. Un mes después, el 11 de junio, cerró en Coinbase a 48 €.
          </p>
          <p>
            El 28 de junio, la empresa Arkham publicó un informe. Decía que direcciones que atribuía a DFINITY y a
            personas cercanas habían enviado a los exchanges 18,9 millones de ICP, unos 3.600 millones de dólares.{" "}
            <strong>La propia Arkham avisó de que no podía confirmar de quién eran ni que se hubieran vendido.</strong> El
            New York Times lo contó ese mismo día.
          </p>
          <p>
            DFINITY lo negó. Un portavoz dijo que no había que confundir mover monedas para guardarlas con venderlas. En
            2022 demandó por difamación a Arkham y al periódico.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Cuándo</th><th>Qué decidieron los jueces</th></tr></thead>
            <tbody>
              <tr><td><strong>Noviembre de 2023</strong></td><td>Un juez de Nueva York rechaza la demanda de DFINITY</td></tr>
              <tr><td><strong>Julio de 2024</strong></td><td>El tribunal de apelación lo confirma: DFINITY no explicó de forma creíble que se publicara sabiendo que era falso</td></tr>
              <tr><td><strong>Marzo de 2025</strong></td><td>Un juez de California rechaza otra demanda, la de los inversores contra DFINITY: llegó fuera de plazo y no acreditaba el fraude</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body">
          <p>
            Ningún tribunal ha dicho que el informe fuera cierto. Tampoco que fuera falso. Lo que ocurrió con esas monedas
            sigue sin aclararse.
          </p>
          <h3 className="gbc-sub">Los riesgos de hoy</h3>
          <ul>
            <li><strong>El precio.</strong> Vale un 99,8 % menos que en su máximo. El 16 de diciembre de 2026 tocó su mínimo histórico, 1,23 €. Esa <Termino slug="volatilidad">volatilidad</Termino> no la arregla ninguna recompensa.</li>
            <li><strong>El uso no llega.</strong> Si la red no se usa más, la quema seguirá siendo simbólica y la oferta seguirá creciendo.</li>
            <li><strong>Los parones.</strong> En 2026 al menos cuatro subredes dejaron de aceptar cambios: en enero, febrero, julio y octubre. La de febrero estuvo parada más de nueve horas.</li>
            <li><strong>ckBTC también se paró.</strong> El 1 de septiembre su registro estuvo detenido unas 22 horas. Quien tenía ckBTC no pudo moverlos.</li>
            <li><strong>Integraciones que se cierran.</strong> En otoño se votó retirar la versión de Dogecoin: solo había unos 150 dólares dentro.</li>
            <li><strong>El peso de DFINITY.</strong> Escribe buena parte del código, resuelve las averías y propone los cambios. Si le va mal, la red lo nota.</li>
            <li><strong>El bloqueo.</strong> Una neurona a dos años tarda dos años en devolverte tus ICP, pase lo que pase con el precio.</li>
          </ul>
        </div>
        <p className="gbc-fuente">
          Precio: CoinGecko y Coinbase. Informe de Arkham, del 28 de junio de 2021; respuesta de DFINITY, en Trending Topics.
          Demandas: texto de la decisión de apelación y Decrypt. Parones: página oficial de estado de la red.
        </p>
        <DisclaimerRiesgo variante="general" />
      </GuiaSeccion>

      {/* ── 10 ── */}
      <GuiaSeccion
        id="preguntas"
        n={10}
        color="cielo"
        rotulo="Dudas sueltas"
        titulo="Preguntas frecuentes sobre Internet Computer"
      >
        <div className="gbc-body icp-preguntas">
          <h3>¿Qué es ICP en criptomonedas?</h3>
          <p>Son las siglas de Internet Computer Protocol, y también el nombre de su moneda. Paga el gasto de las aplicaciones y da voto a quien la bloquea.</p>
          <h3>¿Necesito ICP para usar una aplicación de la red?</h3>
          <p>No. El gasto lo paga quien la creó. Solo te harán falta si la propia aplicación cobra algo en esa moneda.</p>
          <h3>¿Por qué cayó tanto ICP?</h3>
          <p>Empezó a cotizar en plena euforia de 2021, a un precio altísimo, y se hundió en un mes. No hay una causa probada. Arkham señaló a personas cercanas al proyecto y DFINITY lo niega.</p>
          <h3>¿Cuántos ICP hay y cuál es el máximo?</h3>
          <p>Había 560,1 millones el 27 de diciembre de 2026. No existe un máximo: cada día se crean para pagar a votantes y proveedores, y se queman unos pocos.</p>
          <h3>¿Puedo perder mis ICP en una neurona?</h3>
          <p>La red no te los quita si votas mal o dejas de votar; solo cobras menos. Lo que sí puedes perder es valor mientras esperas a salir, o el acceso si pierdes tus claves.</p>
          <h3>¿Internet Computer sustituirá a Amazon o a Google?</h3>
          <p>Hoy no hay datos que lo apunten. Tiene 611 máquinas en servicio y unos pocos miles de usuarios al día. Puede servir a quien valore no depender de una sola empresa.</p>
        </div>
      </GuiaSeccion>

      <GuiaAnuncio producto="cursos" estado={d.estado} />

      <section id="quiz" className="gbc-section">
        <div className="gbc-gc">
          <h2 className="sr-only">Comprueba lo que sabes de Internet Computer</h2>
          {d.isRegistered ? <GuideInternetComputerQuiz /> : <GuideQuizCuenta slug={SLUG} />}
        </div>
      </section>

      <GuiaFinal slug={SLUG}>
        <GuideInteractions {...d.interacciones} />
      </GuiaFinal>
      <Footer />
    </div>
  );
}
