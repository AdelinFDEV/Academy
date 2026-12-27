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
import GuideMorphoBoveda from "./GuideMorphoBoveda";
import GuideMorphoQuiz from "./GuideMorphoQuiz";
import "./morpho.css";

/**
 * Guía «Qué es Morpho» (27-12-2026).
 * Consulta objetivo: «qué es morpho».
 *
 * La consulta es ambigua (también es una mariposa): el H1 y la respuesta dicen
 * desde la primera línea que se habla de préstamos con criptomonedas.
 *
 * Lo que tiene y las demás no: quién pierde cuando un mercado falla, con los
 * casos de 2025 y 2026; que el token no cobra nada, leído en el contrato; una
 * calculadora de lo que queda tras el gestor y un fallo; cómo elegir una bóveda
 * por lo que se puede retirar; y qué hay disponible desde España.
 *
 * LO QUE CADUCA, y de dónde sale cada cifra (todo leído el 27-12-2026; el
 * detalle, en informes/guia-morpho-hoja-de-datos.md):
 *  · Depositado, prestado y reparto por redes: DefiLlama.
 *  · Mercados, bóvedas, comisiones y lo que se puede retirar: API de Morpho.
 *    Esa API (GraphQL) se apaga el 31-1-2027; la sustituye una REST.
 *  · Comisión del protocolo a cero: `feeRecipient` del contrato y la API. Si la
 *    DAO la activa, cambian los apartados 6 y 10 y la pregunta 3 del quiz.
 *  · Precio, puesto y monedas en circulación: CoinGecko.
 *  · Reparto y calendario: documentación de Morpho. Lo que queda por liberar es
 *    cálculo propio y baja unos 9,1 millones al mes hasta noviembre de 2027.
 *  · Disponibilidad en España: ayuda de Kraken, web de Deblock y lista de la CNMV.
 * Al revisarla se cambian también los valores de salida de GuideMorphoBoveda.
 */
export const metadata = metadatosGuia("morpho", {
  alternates: { canonical: "/guias/morpho" },
  title: "Qué es Morpho (MORPHO): préstamos y riesgos",
  description:
    "Qué es Morpho, el protocolo de préstamos que usa Coinbase: mercados aislados, bóvedas y gestores, qué cobra quien tiene MORPHO y qué pasa si un mercado falla.",
  openGraph: {
    title: "Qué es Morpho: préstamos cripto con mercados aislados, bóvedas y gestores",
    description:
      "En qué se diferencia de Aave, quién elige dónde va tu dinero, qué da el token MORPHO y cómo mirar una bóveda antes de entrar. Con calculadora y quiz.",
    type: "article",
  },
});

const SLUG = "morpho";

const SECCIONES = [
  { id: "que-es", label: "Qué es" },
  { id: "como-funciona", label: "Cómo funciona" },
  { id: "aave", label: "Morpho y Aave" },
  { id: "bovedas", label: "Las bóvedas" },
  { id: "quien-lo-usa", label: "Quién lo usa" },
  { id: "token", label: "El token MORPHO" },
  { id: "elegir", label: "Elegir una bóveda" },
  { id: "espana", label: "Desde España" },
  { id: "riesgos", label: "Riesgos" },
  { id: "preguntas", label: "Preguntas" },
  { id: "quiz", label: "Quiz" },
];

/** Millones de dólares depositados sin contar lo prestado (DefiLlama, 27-12-2026). El ancho es sobre Ethereum. */
const REDES = [
  { nombre: "Ethereum", prestado: "1.639 M$ prestados", cifra: "3.692 M$", ancho: 100 },
  { nombre: "Base", prestado: "1.516 M$ prestados", cifra: "2.975 M$", ancho: 80.6 },
  { nombre: "Robinhood Chain", prestado: "538 M$ prestados", cifra: "700 M$", ancho: 19 },
  { nombre: "Stable", prestado: "154 M$ prestados", cifra: "408 M$", ancho: 11.1 },
  { nombre: "Arc", prestado: "77 M$ prestados", cifra: "330 M$", ancho: 8.9 },
];

/** Reparto de los 1.000 millones de MORPHO (documentación, a 7-11-2024). El ancho es sobre el mayor. */
const REPARTO = [
  { nombre: "La DAO", nota: "Lo que se vota", cifra: "35,4 %", ancho: 100 },
  { nombre: "Inversores", nota: "En tres tandas", cifra: "27,5 %", ancho: 77.7 },
  { nombre: "Fundadores", nota: "Se liberan poco a poco", cifra: "15,2 %", ancho: 42.9 },
  { nombre: "Asociación", nota: "Para el desarrollo", cifra: "6,3 %", ancho: 17.8 },
  { nombre: "Reserva", nota: "Futuros colaboradores", cifra: "5,8 %", ancho: 16.4 },
  { nombre: "Primeros colaboradores", nota: "Equipo y asesores", cifra: "4,9 %", ancho: 13.8 },
  { nombre: "Usuarios", nota: "Repartido como premio", cifra: "4,9 %", ancho: 13.8 },
];

export default async function GuiaMorpho() {
  const d = await datosDeGuia(SLUG);

  return (
    <div className="gbc-wrap">
      <GuideBreadcrumbJsonLd slug={SLUG} />
      <SiteNav {...d.nav} />

      <header className="gbc-hero">
        <h1 className="gbc-hero-title">
          Qué es Morpho:
          <br />
          <span className="gbc-hero-gold">préstamos cripto en mercados separados</span>
        </h1>
        <p className="gbc-respuesta">
          <strong>Morpho es un protocolo de préstamos con criptomonedas: unos depositan y cobran intereses, otros piden
          prestado dejando una garantía.</strong>{" "}
          Cada mercado funciona aparte, así que un fallo se queda en los suyos. Quien elige dónde va tu dinero suele ser
          un gestor, y su token, MORPHO, hoy no cobra nada.
        </p>
        <p className="gbc-revisado">
          Revisada el <strong>27 de diciembre de 2026</strong> · 9.030 millones de dólares depositados · 1,46 € por MORPHO
        </p>
      </header>

      <GuiaIndice slug={SLUG} secciones={SECCIONES} />

      {/* ── 1 ── */}
      <GuiaSeccion
        id="que-es"
        n={1}
        color="cielo"
        rotulo="Lo básico"
        titulo="Qué es Morpho y quién está detrás"
        enUnaLinea="Un programa para prestar y pedir prestado sin banco, creado en Francia y convertido en el segundo mayor de su clase."
      >
        <div className="gbc-body">
          <p>
            Morpho es <Termino slug="defi">DeFi</Termino>: servicios financieros que funcionan con programas, sin una
            empresa que guarde el dinero. En concreto, hace <Termino slug="lending">lending</Termino>, que es prestar a
            cambio de un interés. Las reglas están escritas en{" "}
            <Termino slug="smart-contract">contratos inteligentes</Termino> de Ethereum y de otras redes compatibles.
          </p>
          <p>
            Es el segundo protocolo de préstamos por dinero depositado, según DefiLlama. El 27 de diciembre de 2026 tenía
            9.030 millones de dólares de <Termino slug="tvl">TVL</Termino>, por detrás de los 14.430 de{" "}
            <Link href="/guias/aave">Aave</Link>. Esa cuenta deja fuera los 4.320 millones que ya estaban prestados. Su
            máximo fue de 11.630 millones, el 5 de noviembre de 2026.
          </p>
          <h3 className="gbc-sub">De ayudante de Aave a competidor</h3>
          <p>
            Morpho empezó en 2022 encima de otros dos protocolos, Aave y Compound. Buscaba a alguien que quisiera
            prestar y a alguien que quisiera pedir, y los unía para que los dos salieran ganando. Era un optimizador. En
            enero de 2024 estrenó sus propios mercados, y aquel primer producto se retiró en octubre de 2025.
          </p>
        </div>
        <PanelDatos color="cielo" rotulo="Tres etapas" titulo="Qué ha sido Morpho desde 2022">
          <ul className="mor-fichas gbc-pasteles">
            <li>
              <span className="mor-ficha-letra" aria-hidden="true">1</span>
              <h3>El optimizador</h3>
              <small>2022</small>
              <p>Mejoraba los tipos de Compound y Aave uniendo a las dos partes. Ya no se usa.</p>
            </li>
            <li>
              <span className="mor-ficha-letra" aria-hidden="true">2</span>
              <h3>Morpho Blue</h3>
              <small>Enero de 2024</small>
              <p>Mercados propios de tipo variable. Es donde está casi todo el dinero.</p>
            </li>
            <li>
              <span className="mor-ficha-letra" aria-hidden="true">3</span>
              <h3>Midnight</h3>
              <small>Julio de 2026</small>
              <p>Préstamos a tipo fijo y con fecha de fin. Tenía 178 millones de dólares.</p>
            </li>
          </ul>
        </PanelDatos>
        <div className="gbc-body">
          <h3 className="gbc-sub">La asociación y la empresa</h3>
          <p>
            Lo dirige la Morpho Association, una asociación francesa sin ánimo de lucro. Su cara visible es Paul Frambot,
            uno de los fundadores. Por ley no puede tener accionistas ni repartir beneficios.
          </p>
          <p>
            En junio de 2026 reunió 175 millones de dólares de Paradigm, a16z crypto, Ribbit y otros fondos. No
            compraron acciones, porque no las hay: compraron tokens MORPHO, según contó la revista Fortune.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/morpho/ronda-175.webp">
          El comunicado del 9 de junio de 2026: la asociación reúne 175 millones de dólares. No dice cuánto tiempo deben
          guardar sus tokens los inversores.
        </GuiaCaptura>
        <p className="gbc-fuente">
          Dinero depositado, préstamos, máximo y fechas de arranque: DefiLlama, 27 de diciembre de 2026. Fundación y
          financiación: blog de Morpho; la compra de tokens, Fortune a través de The Block.
        </p>
      </GuiaSeccion>

      {/* ── 2 ── */}
      <GuiaSeccion
        id="como-funciona"
        n={2}
        color="lila"
        rotulo="Paso a paso"
        titulo="Cómo funciona un préstamo en Morpho"
        enUnaLinea="Cada mercado une una garantía con una moneda prestada y un límite que nadie puede cambiar; si lo cruzas, te liquidan."
      >
        <div className="gbc-body">
          <p>
            Un mercado de Morpho es una pareja: una moneda que se deja como garantía, o{" "}
            <Termino slug="colateral">colateral</Termino>, y otra que se presta. Al crearlo se fijan también el límite
            de deuda, la fórmula del interés y el <Termino slug="oraculo">oráculo</Termino>, que es quien informa del
            precio. Después <strong>nadie puede tocar nada de eso</strong>, ni la propia asociación.
          </p>
          <p>
            El mayor de todos está en la red Base. La garantía es cbBTC, el bitcoin que guarda Coinbase convertido en{" "}
            <Termino slug="token-envuelto">token envuelto</Termino>. Se presta USDC, una{" "}
            <Termino slug="stablecoin">stablecoin</Termino> que sigue al dólar. Tenía 1.115 millones de dólares
            depositados y 990 prestados.
          </p>
          <h3 className="gbc-sub">Un ejemplo con 10.000 €</h3>
          <p>
            Marta tiene bitcoin por valor de 10.000 € y no quiere venderlo. Lo deja en un mercado con un límite del 86 %
            y pide 5.000 €. Su <Termino slug="ltv">LTV</Termino>, lo que debe entre lo que vale su garantía, es del 50 %.
          </p>
          <p>
            Si bitcoin cae, ese porcentaje sube. Marta cruza el límite cuando su garantía vale 5.814 €: son 5.000 entre
            0,86. Hasta ahí hay una caída del 41,9 %. Si hubiera pedido 8.000 €, bastaría con un 7 %.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Pides, con 10.000 € de garantía</th><th>LTV</th><th>Te liquidan si la garantía vale menos de</th><th>Caída que aguantas</th></tr></thead>
            <tbody>
              <tr><td><strong>3.000&nbsp;€</strong></td><td>30&nbsp;%</td><td>3.488&nbsp;€</td><td>65,1&nbsp;%</td></tr>
              <tr><td><strong>5.000&nbsp;€</strong></td><td>50&nbsp;%</td><td>5.814&nbsp;€</td><td>41,9&nbsp;%</td></tr>
              <tr><td><strong>7.000&nbsp;€</strong></td><td>70&nbsp;%</td><td>8.140&nbsp;€</td><td>18,6&nbsp;%</td></tr>
              <tr><td><strong>8.000&nbsp;€</strong></td><td>80&nbsp;%</td><td>9.302&nbsp;€</td><td>7&nbsp;%</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body">
          <h3 className="gbc-sub">Qué pasa si cruzas el límite</h3>
          <p>
            Llega la <Termino slug="liquidacion">liquidación</Termino>. Cualquiera puede pagar tu deuda, entera o en
            parte, y quedarse a cambio con garantía tuya por ese valor más un premio. Con un límite del 86 %, el premio es
            de un 4,4 %. Por una deuda de 5.000 € te quitan unos 5.219 € de bitcoin.
          </p>
          <p>
            No hay llamada ni segundo aviso. Los intereses se suman a la deuda, así que tu precio de liquidación sube un
            poco cada día aunque no hagas nada. Quien pide vigila su{" "}
            <Termino slug="factor-de-salud">factor de salud</Termino>: por debajo de 1, liquidan.
          </p>
          <h3 className="gbc-sub">Tipo variable y tipo fijo</h3>
          <p>
            En los mercados normales el interés cambia según cuánto dinero esté prestado: es la{" "}
            <Termino slug="tasa-de-utilizacion">tasa de utilización</Termino>. Si casi todo está fuera, pedir se encarece
            y prestar se paga mejor.
          </p>
          <p>
            Midnight, estrenado en julio de 2026, hace otra cosa: pactas el tipo y la fecha de devolución desde el
            principio. En los artículos de 2025 se llamaba «Morpho V2». Si llega el día y no has pagado, te pueden
            liquidar aunque tu garantía valga de sobra.
          </p>
        </div>
        <p className="gbc-fuente">
          Reglas y premio de liquidación: documentación de Morpho. Cifras del mercado cbBTC/USDC de Base: API de Morpho, 27
          de diciembre de 2026. La tabla es un cálculo propio y no cuenta los intereses.
        </p>
      </GuiaSeccion>

      {/* ── 3 ── */}
      <GuiaSeccion
        id="aave"
        n={3}
        color="menta"
        rotulo="La comparación"
        titulo="Morpho y Aave: en qué se diferencian de verdad"
        enUnaLinea="En Aave el riesgo lo decide una votación para todos; en Morpho lo eliges tú, o el gestor en quien confías."
      >
        <div className="gbc-body">
          <p>
            Piensa en dos edificios. En el de Aave hay una sola piscina: todos nadan en la misma agua y los vecinos votan
            quién entra. En el de Morpho hay miles de piscinas pequeñas, cada una con su llave. Si una se
            contamina, las demás siguen limpias. Pero nadie revisa el agua por ti.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th></th><th>Morpho</th><th>Aave</th></tr></thead>
            <tbody>
              <tr><td><strong>Dónde está tu dinero</strong></td><td>En mercados separados, de dos monedas cada uno</td><td>En un fondo común con muchas monedas</td></tr>
              <tr><td><strong>Quién admite una garantía</strong></td><td>Cualquiera puede crear un mercado, sin permiso</td><td>La votación de su comunidad</td></tr>
              <tr><td><strong>¿Pueden cambiar las reglas?</strong></td><td>No en un mercado ya creado</td><td>Sí, votando</td></tr>
              <tr><td><strong>Si una garantía se hunde</strong></td><td>Pierden los que prestaron en ese mercado</td><td>La pérdida puede llegar a todo el fondo de esa moneda</td></tr>
              <tr><td><strong>Tu garantía</strong></td><td>No se presta ni da intereses</td><td>Se puede prestar y cobra intereses</td></tr>
              <tr><td><strong>Para retirar</strong></td><td>Dependes del dinero libre de tus mercados</td><td>Dependes del dinero libre de todo el fondo</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body">
          <p>
            Ninguno es más seguro por diseño. El de Morpho limita hasta dónde llega un fallo. A cambio, reparte la{" "}
            <Termino slug="liquidez">liquidez</Termino> en trozos pequeños y te deja a ti la tarea de saber qué hay en
            cada uno.
          </p>
          <p>
            Diciembre de 2026 lo enseñó bien. Bitcoin cayó un 34 % en ocho días. Aave, Spark y Morpho liquidaron en
            Ethereum 759 millones de dólares y la deuda sin cobrar fue de 29 céntimos. Eso sí: tres de los cinco mercados de
            Morpho analizados se quedaron sin dinero para retirar en algún momento, nunca más de siete minutos seguidos.
          </p>
        </div>
        <p className="gbc-fuente">
          Diseño: documentación de Morpho y de Aave. Caída de diciembre: estudio de Galaxy Research, leído en ChainCatcher.
        </p>
      </GuiaSeccion>

      {/* ── 4 ── */}
      <GuiaSeccion
        id="bovedas"
        n={4}
        color="amarillo"
        rotulo="La puerta de entrada"
        titulo="Las bóvedas de Morpho y quién las gestiona"
        enUnaLinea="Una bóveda reparte tu dinero entre mercados que elige un gestor: su acierto, su comisión y sus errores son los tuyos."
      >
        <div className="gbc-body">
          <p>
            Elegir mercados uno a uno es trabajo de especialista. Lo cómodo es entrar en una <strong><Termino slug="boveda">bóveda</Termino></strong> («vault» en inglés): un
            fondo común de una sola moneda que presta en varios mercados a la vez. Depositas USDC, por ejemplo, y recibes
            participaciones que suben de valor con los intereses.
          </p>
          <p>
            Detrás hay un gestor, o «curator»: una empresa que decide en qué mercados se entra y con qué tope. Los más
            conocidos son Steakhouse y Gauntlet. El gestor no guarda tu dinero, pero puede colocarlo en
            un mercado malo. Morpho no lo supervisa ni responde por él.
          </p>
          <h3 className="gbc-sub">Lo que cobran</h3>
          <p>
            Cada bóveda fija su comisión. El contrato permite hasta el 50 % de los intereses y hasta el 5 % anual de lo
            depositado. En la práctica hay de todo. Estas tres prestaban dólares o euros digitales el 27 de diciembre:
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Bóveda</th><th>Tiene</th><th>Se podía retirar ya</th><th>Comisión</th><th>Rendía al año, ya descontada</th></tr></thead>
            <tbody>
              <tr><td><strong>Steakhouse High Yield USDC</strong> (Base)</td><td>401&nbsp;M$</td><td>27&nbsp;M$ (6,7&nbsp;%)</td><td>25&nbsp;% de los intereses</td><td>3,07&nbsp;%, de un 4,11&nbsp;%</td></tr>
              <tr><td><strong>Steakhouse Prime USDC</strong> (Base)</td><td>308&nbsp;M$</td><td>125&nbsp;M$ (40,6&nbsp;%)</td><td>Ninguna</td><td>4,37&nbsp;%</td></tr>
              <tr><td><strong>Steakhouse Prime EURCV</strong> (Ethereum, en euros)</td><td>165&nbsp;M$</td><td>122&nbsp;M$ (73,6&nbsp;%)</td><td>Ninguna</td><td>3&nbsp;%</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body">
          <p>
            Ese día, la bóveda que se llama «de alto rendimiento» daba menos que su hermana sin comisión, y casi todo su
            dinero estaba prestado. El nombre no dice nada: hay que mirar las cifras. El{" "}
            <Termino slug="apy">APY</Termino> cambia a diario y no es una promesa.
          </p>
        </div>
        <Practica titulo="¿Cuánto te queda, y cuánto borra un fallo?">
          <GuideMorphoBoveda />
        </Practica>
        <div className="gbc-body">
          <p>
            Con los datos de salida, 10.000 € al 4,11 % y un gestor que cobra el 25 %, ganas 308 € en un año. Si un
            mercado con el 10 % de la bóveda se hunde y no se recupera nada, pierdes 1.000 €. Son más de tres años de
            intereses. Por eso importa más en qué se presta que medio punto de rendimiento.
          </p>
        </div>
        <p className="gbc-fuente">
          Bóvedas, comisiones y dinero disponible: API de Morpho, 27 de diciembre de 2026. Topes de comisión:
          documentación de Morpho. No son recomendaciones: sirven para enseñar qué mirar.
        </p>
      </GuiaSeccion>

      {/* ── Primer anuncio ── */}
      <GuiaAnuncio producto="portfolio" variante="compacto" estado={d.estado} />

      {/* ── 5 ── */}
      <GuiaSeccion
        id="quien-lo-usa"
        n={5}
        color="cielo"
        rotulo="Los usos reales"
        titulo="Quién usa Morpho sin que lo veas"
        enUnaLinea="Coinbase, Kraken o Robinhood ponen la pantalla y Morpho hace el trabajo por debajo; el riesgo sigue siendo del cliente."
      >
        <div className="gbc-body">
          <p>
            Buena parte de su tamaño viene de empresas que lo llevan dentro de sus aplicaciones. El cliente ve
            un botón de «pedir prestado» o «ganar intereses» y no siempre sabe qué hay debajo.
          </p>
          <ul>
            <li><strong>Coinbase.</strong> Presta USDC a quien deja su bitcoin como garantía. En septiembre de 2026 declaró más de 1.400 millones de dólares en préstamos vivos, con unos 3.000 millones de garantía. Lo ha anunciado para Estados Unidos y Reino Unido.</li>
            <li><strong>Kraken.</strong> Su producto DeFi Earn lleva los depósitos a bóvedas que usan Morpho, entre otros protocolos.</li>
            <li><strong>Robinhood.</strong> Lo usa en su producto de intereses y en su propia red, que ya es la tercera de la lista de abajo.</li>
            <li><strong>Société Générale.</strong> Su filial de criptoactivos emite EURCV, una stablecoin en euros. Según la Autoridad Bancaria Europea, más de la mitad de las que existían en julio de 2026 estaba en una bóveda de Morpho.</li>
          </ul>
        </div>
        <PanelDatos color="cielo" rotulo="Mercados de tipo variable, por red" titulo="Tres de cada cuatro dólares, en Ethereum y Base">
          <ul className="mor-barras gbc-pasteles">
            {REDES.map((r) => (
              <li key={r.nombre}>
                <span className="mor-barra-nombre">{r.nombre} <small>{r.prestado}</small></span>
                <span className="mor-barra" aria-hidden="true"><i style={{ width: `${r.ancho}%` }} /></span>
                <strong>{r.cifra}</strong>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <div className="gbc-body">
          <p>
            <Link href="/guias/ethereum">Ethereum</Link> va primero, seguido de Base, la{" "}
            <Termino slug="capa-2">capa 2</Termino> de Coinbase. La cifra grande es lo que hay depositado sin contar lo
            que ya está prestado. Que un nombre conocido use Morpho no añade una garantía: si un mercado falla, la empresa
            no está obligada a cubrirlo salvo que lo diga su contrato.
          </p>
        </div>
        <p className="gbc-fuente">
          Redes: DefiLlama, 27 de diciembre de 2026. Coinbase: datos de la empresa publicados por The Block, 22 de
          septiembre de 2026. Kraken y Robinhood: web de Morpho. EURCV: informe EBA/Rep/2026/22.
        </p>
      </GuiaSeccion>

      {/* ── 6 ── */}
      <GuiaSeccion
        id="token"
        n={6}
        color="lila"
        rotulo="La moneda"
        titulo="El token MORPHO: qué te da y qué no"
        enUnaLinea="MORPHO da voto y nada más: la comisión del protocolo está a cero y todavía salen al mercado unos 9 millones de tokens al mes."
      >
        <div className="gbc-body">
          <p>
            MORPHO es un <Termino slug="token-de-gobernanza">token de gobernanza</Termino>. Sirve para votar en la{" "}
            <Termino slug="dao">DAO</Termino>, la comunidad que decide sobre el protocolo. No hace falta tenerlo para
            prestar ni para pedir. El 27 de diciembre de 2026 valía 1,46 €, un 64 % menos que en su máximo de enero de 2025,
            y era la criptomoneda número 61 por <Termino slug="market-cap">capitalización</Termino>.
          </p>
          <h3 className="gbc-sub">Hoy no cobra nada</h3>
          <p>
            En un año, los prestatarios pagaron unos 242 millones de dólares de intereses en Morpho. Fueron para los que
            prestan y para los gestores. <strong>Al token le tocó cero.</strong> El contrato permite que la DAO se
            quede hasta el 25 % de esos intereses, pero esa comisión sigue sin activarse. Lo hemos leído en el propio
            contrato, en Ethereum y en Base.
          </p>
          <p>
            Puede cambiar. El 7 de diciembre de 2026 Frambot anunció que la asociación abrirá el debate para activar
            comisiones, sin fecha ni porcentaje. Su idea es reinvertir ese dinero, no repartirlo. El folleto
            del token lo dice claro: no da dividendos, ni intereses, ni una parte de la asociación.
          </p>
          <h3 className="gbc-sub">Un solo activo, sin accionistas</h3>
          <p>
            En muchos proyectos hay dos dueños: los del token y los accionistas de la empresa, que se llevan lo bueno. En
            junio de 2025 Morpho anunció que lo cerraba. La empresa que lo desarrollaba pasaba a ser entera de la
            asociación, y MORPHO quedaba como único activo. Evita ese conflicto. No convierte el token en una acción.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/morpho/blog-token-unico.webp">
          El comunicado del 6 de junio de 2025, firmado por Paul Frambot: «el único activo de Morpho» será su token.
        </GuiaCaptura>
        <PanelDatos color="lila" rotulo="Reparto de los 1.000 millones de MORPHO" titulo="Casi la mitad, para inversores, fundadores y primeros colaboradores">
          <ul className="mor-barras gbc-pasteles">
            {REPARTO.map((r) => (
              <li key={r.nombre}>
                <span className="mor-barra-nombre">{r.nombre} <small>{r.nota}</small></span>
                <span className="mor-barra" aria-hidden="true"><i style={{ width: `${r.ancho}%` }} /></span>
                <strong>{r.cifra}</strong>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <div className="gbc-body">
          <h3 className="gbc-sub">Lo que falta por salir</h3>
          <p>
            Circulan 710 millones de MORPHO de un máximo de 1.000. La{" "}
            <Termino slug="liberacion-de-tokens">liberación</Termino> que queda es la de los fundadores y la última tanda de
            inversores. Son 219 millones de tokens que salen poco a poco durante dos años, desde noviembre de 2025.
          </p>
          <p>
            Según nuestro cálculo son unos 9,1 millones al mes, unos 13 millones de euros al precio de hoy. Faltarían unos
            99 millones, el 14 % de lo que circula, y terminarían en noviembre de 2027. La documentación
            deja margen a los fundadores hasta mayo de 2028. Que se liberen no significa que se vendan.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/morpho/token-reparto.webp">
          El calendario oficial de inversores («Strategic Partners») y fundadores («Founders»), con sus fechas de bloqueo.
        </GuiaCaptura>
        <div className="gbc-body">
          <h3 className="gbc-sub">Pocos votos para mucho dinero</h3>
          <p>
            En abril de 2026 la DAO votó dar a la asociación 150 millones de MORPHO, el 15 % de todos los que
            existirán, para gastar hasta 2030. Salió con 4,3 millones de votos a favor y ninguno en contra: menos del
            0,5 % del total. Las decisiones grandes las toma muy poca gente.
          </p>
        </div>
        <p className="gbc-fuente">
          Precio y oferta: CoinGecko, 27 de diciembre de 2026. Intereses: DefiLlama, últimos doce meses. Comisión: contrato de
          Morpho Blue y API de Morpho. Anuncio de Frambot: crypto.news. Reparto: documentación de Morpho, a 7 de noviembre de 2024. Votación:
          Snapshot, propuesta MIP 131.
        </p>
      </GuiaSeccion>

      {/* ── 7 ── */}
      <GuiaSeccion
        id="elegir"
        n={7}
        color="menta"
        rotulo="Lo que harás tú"
        titulo="Cómo mirar una bóveda de Morpho antes de entrar"
        enUnaLinea="Primero en qué presta y cuánto se puede retirar; el rendimiento, lo último."
      >
        <div className="gbc-body">
          <p>
            El rendimiento es lo que más llama la atención y lo que menos dice. La ficha de una bóveda se lee mejor en este
            orden:
          </p>
        </div>
        <PanelDatos color="menta" rotulo="Siete pasos" titulo="Del riesgo al rendimiento, no al revés">
          <ol className="mor-pasos gbc-pasteles">
            <li><h3>Mira la moneda que prestas</h3><p>Es la que te devolverán. Si es una stablecoin, comprueba quién la emite. Un fallo suyo te afecta aunque la bóveda lo haga todo bien.</p></li>
            <li><h3>Lee la lista de garantías</h3><p>Bitcoin y ether son fáciles de vender en una caída. Una stablecoin nueva que promete un 12 % no lo es. Si no entiendes una garantía, ya tienes tu respuesta.</p></li>
            <li><h3>Compara lo que tiene con lo que se puede retirar</h3><p>Es la cifra de liquidez. Con 401 millones dentro y 27 libres, el que llegue tarde espera.</p></li>
            <li><h3>Busca al gestor</h3><p>Cuánto lleva, cuánto dinero maneja y si estuvo en los casos del apartado de riesgos. Cualquiera puede crear una bóveda y ponerle un nombre serio.</p></li>
            <li><h3>Mira la comisión y el plazo de los cambios</h3><p>La mayoría de los cambios del gestor lleva una espera, el «timelock». Es tu margen para salir si no te gusta lo que viene.</p></li>
            <li><h3>Prueba con poco, ida y vuelta</h3><p>Deposita una cantidad pequeña y retírala entera. Así compruebas la red, el coste y que sabes salir.</p></li>
            <li><h3>Vuelve cada semana</h3><p>Las garantías y el dinero libre cambian. Lo que miraste al entrar caduca.</p></li>
          </ol>
        </PanelDatos>
        <div className="gbc-body">
          <p>
            Para usar la aplicación necesitas una <Termino slug="wallet">wallet</Termino> propia, la moneda que
            vas a prestar y un poco de ETH para el <Termino slug="gas">gas</Termino>. Entra siempre escribiendo la dirección
            a mano. Al depositar firmas primero una{" "}
            <Termino slug="aprobacion-de-token">aprobación</Termino>: limítala a la cantidad que vas a meter.
          </p>
        </div>
        <GuiaNota color="amarillo">
          <div className="gbc-nota-titulo">Un rendimiento raro suele ser una avería</div>
          <div className="gbc-nota-cuerpo">
            <p>Si un mercado paga un 40 % de repente, lo normal es que nadie pueda sacar su dinero. El interés sube solo
            cuando todo está prestado, y a veces esos intereses no los va a pagar nadie.</p>
          </div>
        </GuiaNota>
      </GuiaSeccion>

      {/* ── 8 ── */}
      <GuiaSeccion
        id="espana"
        n={8}
        color="amarillo"
        rotulo="Si vives en España"
        titulo="Morpho desde España: qué puedes usar y qué pide Hacienda"
        enUnaLinea="El token se compra con euros en plataformas autorizadas; el protocolo no lo autoriza nadie, y los intereses tributan."
      >
        <div className="gbc-body">
          <p>
            <strong>Comprar MORPHO.</strong> El 27 de diciembre de 2026 lo vendían con euros Kraken, Bitvavo y Bit2Me, tres{" "}
            <Termino slug="exchange">exchanges</Termino> autorizados bajo <Termino slug="mica">MiCA</Termino>. Bitvavo cobra
            0,65 MORPHO por retirarlo, unos 95 céntimos, y solo por la red Ethereum. Recuerda que comprar el token no
            es prestar: son dos cosas distintas.
          </p>
          <p>
            <strong>Prestar o pedir.</strong> Esto es lo que hemos podido comprobar:
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Vía</th><th>¿Disponible en España?</th><th>Lo que debes saber</th></tr></thead>
            <tbody>
              <tr><td><strong>Aplicación de Morpho</strong></td><td>No lo aclara: pide que lo compruebes tú</td><td>La asociación avisa de que no es una entidad regulada</td></tr>
              <tr><td><strong>Préstamos de Coinbase</strong></td><td>No nos consta</td><td>Solo hemos encontrado anuncios para Estados Unidos y Reino Unido</td></tr>
              <tr><td><strong>DeFi Earn de Kraken</strong></td><td>Sí en el Espacio Económico Europeo, según su ayuda</td><td>No todo va a Morpho, y avisa de que puede haber esperas para retirar</td></tr>
              <tr><td><strong>Deblock</strong></td><td>Sí: está en la lista de la CNMV</td><td>Presta tus euros convertidos en EURCV. Su web dice que esa parte no está cubierta por MiCA</td></tr>
            </tbody>
          </table>
        </div>
        <GuiaNota color="coral">
          <div className="gbc-nota-titulo">No es una cuenta remunerada</div>
          <div className="gbc-nota-cuerpo">
            <p>Aunque la pantalla parezca la de un banco, no hay fondo de garantía de depósitos. MiCA regula a quien te
            vende o te guarda criptomonedas, no a un protocolo que funciona solo.</p>
          </div>
        </GuiaNota>
        <div className="gbc-body">
          <h3 className="gbc-sub">Lo que ve Hacienda</h3>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Lo que haces</th><th>Cómo tributa</th></tr></thead>
            <tbody>
              <tr><td><strong>Cobras intereses por prestar</strong></td><td><Termino slug="rendimiento-del-capital-mobiliario">Rendimiento del capital mobiliario</Termino>, en euros (consulta V0648-24)</td></tr>
              <tr><td><strong>Pagas intereses por un préstamo</strong></td><td>No se restan de los que cobras (V0648-24)</td></tr>
              <tr><td><strong>Entras en una bóveda y recibes participaciones</strong></td><td>Sin aclarar: ninguna consulta dice si es un cambio de moneda</td></tr>
              <tr><td><strong>Cambias una criptomoneda por otra</strong></td><td>Una <Termino slug="permuta">permuta</Termino>: tributa como una venta</td></tr>
              <tr><td><strong>Vendes MORPHO por euros</strong></td><td><Termino slug="ganancia-patrimonial">Ganancia o pérdida</Termino>, con el método <Termino slug="fifo">FIFO</Termino></td></tr>
              <tr><td><strong>Te liquidan la garantía</strong></td><td>Lo prudente es tratarlo como una venta; no hay consulta específica</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">
          Mercados en euros: API de cada plataforma, 27 de diciembre de 2026. Autorizaciones: lista de la CNMV. Disponibilidad:
          ayuda de Kraken, web de Deblock y aviso legal de Morpho. El método para declarar, en la guía de{" "}
          <Link href="/guias/fiscalidad-cripto-espana">fiscalidad de las criptomonedas en España</Link>.
        </p>
      </GuiaSeccion>

      {/* ── 9 ── */}
      <GuiaSeccion
        id="riesgos"
        n={9}
        color="coral"
        rotulo="Lo que puede salir mal"
        titulo="Los riesgos de Morpho, con lo que ya ha pasado"
        enUnaLinea="El programa ha aguantado; lo que ha fallado son garantías malas, precios que no se movían y dinero que no se podía sacar."
      >
        <div className="gbc-body">
          <p>
            No hemos encontrado ningún robo que rompiera los contratos de los mercados de Morpho. Las pérdidas han llegado
            por otro sitio: lo que alguien aceptó como garantía. Estos son los casos que conviene conocer:
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Cuándo</th><th>Qué pasó</th><th>Quién lo pagó</th></tr></thead>
            <tbody>
              <tr><td><strong>Abril de 2025</strong></td><td>Una actualización defectuosa de la página web dejó al descubierto 2,6 millones de dólares de un usuario</td><td>Nadie: un tercero los interceptó y los devolvió</td></tr>
              <tr><td><strong>Noviembre de 2025</strong></td><td>Stream Finance perdió 93 millones y su dólar, xUSD, se hundió. Había mercados que lo aceptaban</td><td>Una bóveda de MEV Capital en Arbitrum: unos 700.000 dólares sin cobrar</td></tr>
              <tr><td><strong>Marzo de 2026</strong></td><td>Alguien creó 80 millones de USR sin respaldo. En algunos mercados el precio estaba fijado y siguió dándolo por bueno</td><td>Unas 15 bóvedas tenían más de 10.000 dólares ahí, según Frambot</td></tr>
              <tr><td><strong>Junio de 2026</strong></td><td>msUSD cayó de 1 dólar a 6 céntimos. El oráculo se paró y no hubo ni una liquidación</td><td>Depositantes de una bóveda de AlphaPING: unos 18 millones atrapados</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body">
          <p>El patrón se repite, y deja cuatro riesgos claros:</p>
          <ul>
            <li><strong>Deuda sin cobrar.</strong> Si la garantía vale menos que el préstamo, hay <Termino slug="deuda-incobrable">deuda incobrable</Termino>. No hay un fondo que la cubra: se reparte entre los que prestaron. En las bóvedas antiguas (V1.1) ni siquiera se descuenta, y pierde el último que sale.</li>
            <li><strong>No poder salir.</strong> El dinero prestado no se puede retirar. En la bóveda de euros EURCV, una sola dirección tenía el 84 % el 27 de diciembre. Ese día no habría podido sacarlo todo de golpe.</li>
            <li><strong>El precio que no se mueve.</strong> El oráculo se elige al crear el mercado y no se cambia. Si se equivoca o se para, nadie liquida a tiempo cuando llega un <Termino slug="depeg">depeg</Termino>.</li>
            <li><strong>El gestor.</strong> Elige bien o mal con tu dinero, y puede cobrar por los intereses. No está obligado a compensarte.</li>
          </ul>
          <p>
            Quien compra el token carga con otros: la <Termino slug="volatilidad">volatilidad</Termino> de cualquier{" "}
            <Termino slug="altcoin">altcoin</Termino>, los tokens que faltan por salir y que nadie le ha prometido un
            ingreso. Las stablecoins con más rendimiento tienen sus propios riesgos: los contamos con USDe en la guía de{" "}
            <Link href="/guias/ethena">Ethena</Link>.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/morpho/riesgos-documentacion.webp">
          La propia documentación lo avisa: puede haber deuda sin cobrar («Bad Debt») y falta de dinero para retirar
          («Liquidity Risk»).
        </GuiaCaptura>
        <p className="gbc-fuente">
          Abril de 2025: Cointelegraph. Stream: Entropy Advisors, en el foro de Arbitrum. USR y msUSD: Protos; el oráculo parado, análisis de Webacy sobre
          los contratos. Bóvedas: documentación y API de Morpho, 27 de diciembre de 2026.
        </p>
        <DisclaimerRiesgo variante="general" />
      </GuiaSeccion>

      {/* ── 10 ── */}
      <GuiaSeccion
        id="preguntas"
        n={10}
        color="cielo"
        rotulo="Dudas sueltas"
        titulo="Preguntas frecuentes sobre Morpho"
      >
        <div className="gbc-body mor-preguntas">
          <h3>¿Morpho es seguro?</h3>
          <p>Sus contratos están auditados y ofrecen hasta 2,5 millones de dólares a quien encuentre un fallo. Eso no te protege de una garantía mala. El riesgo cambia mucho de una bóveda a otra.</p>
          <h3>¿Puedo perder dinero solo por depositar?</h3>
          <p>Sí. Si un mercado de tu bóveda acaba con deuda sin cobrar, el valor de tu participación baja. También puedes tener que esperar para retirar.</p>
          <h3>¿Tengo que comprar MORPHO para usar el protocolo?</h3>
          <p>No. Para prestar necesitas la moneda de esa bóveda; para pedir, la garantía. El token solo sirve para votar.</p>
          <h3>¿El token MORPHO da intereses?</h3>
          <p>No por tenerlo. No reparte nada ni tiene <Termino slug="staking">staking</Termino> propio. Si alguien te ofrece un rendimiento por él, pregunta de dónde sale.</p>
          <h3>¿Morpho es una empresa?</h3>
          <p>No tiene accionistas. Lo impulsa una asociación francesa sin ánimo de lucro, y los contratos de los mercados funcionan sin que nadie pueda cambiarlos.</p>
          <h3>¿En qué se parece a Uniswap?</h3>
          <p>Los dos son programas abiertos que cualquiera puede usar. <Link href="/guias/uniswap">Uniswap</Link> sirve para cambiar una moneda por otra; Morpho, para prestarla o pedirla.</p>
        </div>
      </GuiaSeccion>

      {/* ── Anuncio final ── */}
      <GuiaAnuncio producto="cursos" estado={d.estado} />

      {/* ── QUIZ ── */}
      <section id="quiz" className="gbc-section">
        <div className="gbc-gc">
          <h2 className="sr-only">Comprueba lo que sabes de Morpho</h2>
          {d.isRegistered ? <GuideMorphoQuiz /> : <GuideQuizCuenta slug={SLUG} />}
        </div>
      </section>

      <GuiaFinal slug={SLUG}>
        <GuideInteractions {...d.interacciones} />
      </GuiaFinal>
      <Footer />
    </div>
  );
}
