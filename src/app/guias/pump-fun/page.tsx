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
import GuidePumpFunCurva from "./GuidePumpFunCurva";
import GuidePumpFunQuiz from "./GuidePumpFunQuiz";
import "./pump-fun.css";

/**
 * Guía «Qué es Pump.fun» (27-12-2026).
 * Consulta objetivo: «qué es pump fun».
 *
 * Decisión del dueño: se explica la plataforma y su riesgo. No se nombra ningún
 * meme, ni se enseña a lanzar uno o a «cazarlos». No lo cambies al revisarla.
 *
 * Lo que tiene y las demás no: un simulador de la curva con la venta del
 * creador; la lectura correcta de «cuántos pierden» (dos estudios que parecen
 * contradecirse); lo que se libera de PUMP cada mes frente a lo que se recompra;
 * y la petición de la clave privada desde noviembre de 2026.
 *
 * LO QUE CADUCA, y de dónde sale cada cifra (todo leído el 27-12-2026; el
 * detalle, en informes/guia-pump-fun-hoja-de-datos.md):
 *  · Comisiones: pump.fun/docs/fees (versión del 7-12-2026). CAMBIAN A MENUDO:
 *    es lo primero que hay que revisar, con COMISION del simulador.
 *  · Parámetros de la curva: cuenta Global del programa, leída en Solana.
 *  · Supervivencia: Bitquery (hasta el 7-10-2026) y Jumpbit (act. 26-12-2026).
 *  · Carteras: Dune (@oladee) por Protos y CoinGecko por CryptoPotato.
 *  · Precio y oferta de PUMP: CoinGecko, y el total, en Solana.
 *  · Reparto, liberaciones, ingresos y recompras: DefiLlama. El programa de
 *    recompra dura hasta abril de 2027.
 *  · Demanda: orden de 31-8-2026, caso 1:25-cv-00880 (S.D.N.Y.). SIGUE ABIERTA.
 *  · Avisos: FCA, CNMV y registro MiCA de ESMA.
 *  · Mercados en euros y retirada: API de Kraken y Bitvavo; web de Bit2Me.
 * Si cambia el precio de SOL, se rehacen SOL_EUR, los ejemplos y el quiz.
 */
export const metadata = metadatosGuia("pump-fun", {
  alternates: { canonical: "/guias/pump-fun" },
  title: "Qué es Pump.fun y dónde se pierde el dinero",
  description:
    "Qué es Pump.fun, la web que crea memecoins en Solana: cómo funciona su curva, qué comisiones cobra, cuántas monedas sobreviven y qué es PUMP. Con simulador.",
  openGraph: {
    title: "Qué es Pump.fun: la curva, las comisiones y quién sale ganando",
    description:
      "Cómo se fija el precio, qué pasa cuando vende el creador, cuántas monedas pasan del primer día y qué derechos da PUMP. Con simulador y quiz.",
    type: "article",
  },
});

const SLUG = "pump-fun";

const SECCIONES = [
  { id: "que-es", label: "Qué es" },
  { id: "curva", label: "La curva" },
  { id: "simulador", label: "Simulador" },
  { id: "supervivencia", label: "Cuántas sobreviven" },
  { id: "moneda", label: "La moneda PUMP" },
  { id: "ingresos", label: "Ingresos y recompras" },
  { id: "antes", label: "Antes de entrar" },
  { id: "espana", label: "Desde España" },
  { id: "riesgos", label: "Riesgos y demanda" },
  { id: "preguntas", label: "Preguntas" },
  { id: "quiz", label: "Quiz" },
];

/** Bitquery: monedas de Pump.fun del 1-11-2025 al 7-10-2026. */
const SUPERVIVENCIA = [
  { nombre: "Creadas y negociadas", nota: "8.984.141 monedas", valor: "100", ancho: 100 },
  { nombre: "Con vida tras el primer día", nota: "El 79 % ya no se movió", valor: "21", ancho: 21 },
  { nombre: "Graduadas", nota: "Una de cada 58", valor: "1,7", ancho: 1.7 },
  { nombre: "Activas en la quinta semana", nota: "Diez operaciones: una de cada 437", valor: "0,2", ancho: 0.2 },
];

/** DefiLlama, «Pump» (grupo entero), ingresos por mes en millones de dólares. */
const INGRESOS = [
  { nombre: "Enero de 2025", nota: "El mejor mes", valor: 149.8 },
  { nombre: "Julio de 2025", nota: "El peor desde septiembre de 2024", valor: 20.2 },
  { nombre: "Octubre de 2026", nota: "El mejor de este año", valor: 62.4 },
  { nombre: "Noviembre de 2026", nota: "El último mes completo", valor: 39.0 },
];

export default async function GuiaPumpFun() {
  const d = await datosDeGuia(SLUG);

  return (
    <div className="gbc-wrap">
      <GuideBreadcrumbJsonLd slug={SLUG} />
      <SiteNav {...d.nav} />

      <header className="gbc-hero">
        <h1 className="gbc-hero-title">
          Qué es Pump.fun
          <br />
          <span className="gbc-hero-gold">y dónde se pierde el dinero</span>
        </h1>
        <p className="gbc-respuesta">
          <strong>Pump.fun es una web donde cualquiera crea una criptomoneda en menos de un minuto, casi gratis.</strong>{" "}
          Funciona sobre Solana y casi todo lo que sale de ella son memecoins. El precio lo pone una fórmula: sube con
          cada compra y baja con cada venta. Por eso gana quien vende antes, y cuatro de cada cinco monedas no pasan del
          primer día.
        </p>
        <p className="gbc-revisado">
          Revisada el <strong>27 de diciembre de 2026</strong> · No nombramos ni recomendamos ninguna memecoin
        </p>
      </header>

      <GuiaIndice slug={SLUG} secciones={SECCIONES} />

      {/* ── 1 ── */}
      <GuiaSeccion
        id="que-es"
        n={1}
        color="cielo"
        rotulo="Lo básico"
        titulo="Qué es Pump.fun y quién está detrás"
        enUnaLinea="Es una fábrica de monedas abierta a todo el mundo, y también el mercado donde se compran y se venden."
      >
        <div className="gbc-body">
          <p>
            Pump.fun es una <strong>lanzadera de tokens</strong>: subes una imagen, eliges un nombre y la moneda existe y
            se puede comprar. Todo ocurre en la red <Link href="/guias/solana">Solana</Link>. Nadie revisa la idea ni pide
            un proyecto detrás.
          </p>
          <p>
            Lo que sale de ahí son, sobre todo, <Termino slug="memecoin">memecoins</Termino>: monedas que nacen de una
            broma y valen lo que alguien quiera pagar ese día.
          </p>
          <p>
            Abrió en enero de 2024. La fundaron Alon Cohen, Dylan Kerler y Noah Tweedale. Según sus términos, la
            desarrolla Baton Corporation, una empresa inglesa. La dueña, y quien cobra las comisiones, es Bracket Company,
            de las Islas Vírgenes Británicas.
          </p>
          <h3 className="gbc-sub">Pump.fun, PumpSwap y PUMP no son lo mismo</h3>
        </div>
        <PanelDatos color="cielo" rotulo="Tres nombres parecidos" titulo="Qué es cada cosa">
          <ul className="pmp-pasos gbc-pasteles">
            <li>
              <b>Pump.fun</b>
              <p>La web y la app donde se crean monedas y se compran las recién nacidas.</p>
            </li>
            <li>
              <b>PumpSwap</b>
              <p>Su mercado propio, al que pasan las pocas monedas que completan la primera fase.</p>
            </li>
            <li>
              <b>PUMP</b>
              <p>La moneda de la empresa. No es una memecoin creada por un usuario, y tiene su propia sección más abajo.</p>
            </li>
          </ul>
        </PanelDatos>
        <div className="gbc-body">
          <p>
            En 2026 la app añadió apuestas sobre hechos futuros y{" "}
            <Termino slug="contrato-perpetuo">contratos perpetuos</Termino>, que van por{" "}
            <Link href="/guias/hyperliquid">Hyperliquid</Link>. Aquí nos quedamos con lo que la hizo famosa: la fábrica de
            monedas.
          </p>
        </div>
        <p className="gbc-fuente">
          Términos de uso y documentación de Pump.fun; orden judicial del 31 de agosto de 2026.
        </p>
      </GuiaSeccion>

      {/* ── 2 ── */}
      <GuiaSeccion
        id="curva"
        n={2}
        color="lila"
        rotulo="Cómo funciona"
        titulo="Cómo funciona la curva de Pump.fun"
        enUnaLinea="Un programa vende los tokens por una fórmula: cada compra encarece el siguiente y cada venta lo abarata."
      >
        <div className="gbc-body">
          <p>
            Una moneda nueva no tiene compradores ni vendedores esperando. Pump.fun lo resuelve con una{" "}
            <strong><Termino slug="curva-de-emision">curva de emisión</Termino></strong> (<em>bonding curve</em>, en inglés). Es un programa que guarda los tokens y
            los vende él mismo, a un precio que sale de una cuenta. Es la misma cuenta que usan los{" "}
            <Termino slug="amm">creadores de mercado automáticos</Termino>, como{" "}
            <Link href="/guias/uniswap">Uniswap</Link>.
          </p>
        </div>
        <PanelDatos color="lila" rotulo="La vida de una moneda" titulo="De la creación a la «graduación»">
          <ol className="pmp-pasos gbc-pasteles">
            <li>
              <span className="pmp-paso-n" aria-hidden="true">1</span>
              <b>Se crea</b>
              <p>
                Nacen 1.000 millones de tokens. Pump.fun no cobra por crearla: solo se paga la red y un pequeño depósito.
              </p>
            </li>
            <li>
              <span className="pmp-paso-n" aria-hidden="true">2</span>
              <b>Se vende en la curva</b>
              <p>Salen a la venta 793 millones. El primero paga el precio más bajo; el último, casi 15 veces más.</p>
            </li>
            <li>
              <span className="pmp-paso-n" aria-hidden="true">3</span>
              <b>Se gradúa, si llega</b>
              <p>Al reunir unos 85 SOL, cerca de 4.780 €, pasa sola a PumpSwap y sigue cotizando allí.</p>
            </li>
          </ol>
        </PanelDatos>
        <div className="gbc-body">
          <p>
            En la graduación, el dinero reunido pasa a ser la <Termino slug="liquidez">liquidez</Termino> del nuevo mercado,
            y el creador no puede llevársela. Suena a garantía, pero solo cubre eso. El creador y los primeros compradores
            siguen pudiendo vender sus tokens cuando quieran.
          </p>
          <h3 className="gbc-sub">«Sin preventa» no quiere decir «en igualdad»</h3>
          <p>
            Pump.fun presume de que no hay preventa ni reparto para el equipo. Es cierto, pero el creador puede comprar
            antes que nadie. Con la moneda recién creada, el 10 % de todos los tokens cuesta unos 173 €, y el 20 %, unos
            387 €.
          </p>
          <h3 className="gbc-sub">Las comisiones de hoy</h3>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Qué haces</th><th>Qué pagas</th><th>Quién lo cobra</th></tr></thead>
            <tbody>
              <tr><td><strong>Comprar o vender en la curva</strong></td><td className="es-num">1,25 %</td><td>0,95 % Pump.fun y 0,30 % el creador</td></tr>
              <tr><td><strong>Hacerlo desde su web o su app</strong></td><td className="es-num">0,45 % más</td><td>Pump.fun, desde el 17 de octubre de 2026</td></tr>
              <tr><td><strong>Operar en el mismo bloque en que nace</strong></td><td className="es-num">1 % más</td><td>Pump.fun. El creador está exento</td></tr>
              <tr><td><strong>Operar en PumpSwap, frente a SOL</strong></td><td className="es-num">1,25 % a 0,30 %</td><td>Baja cuanto más vale la moneda</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body">
          <p>
            En la práctica pagas un 1,70 % al entrar y otro 1,70 % al salir. Si compras 100 € y vendes al instante, sin que
            nadie más opere, te vuelven 96,63 €.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/pump-fun/comisiones-oficiales.webp">
          La página oficial de comisiones, actualizada el 7 de diciembre de 2026. Crear una moneda no tiene comisión de la
          plataforma, y graduarla cuesta 0,015 SOL.
        </GuiaCaptura>
        <p className="gbc-fuente">
          Comisiones: página oficial, versión del 7 de diciembre de 2026. Tokens y reservas de la curva: leídos en el
          programa de Solana. Los importes en euros son cálculo propio, con SOL a 56,27 €.
        </p>
      </GuiaSeccion>

      {/* ── 3 ── */}
      <GuiaSeccion
        id="simulador"
        n={3}
        color="menta"
        rotulo="Pruébalo sin dinero"
        titulo="Con cuánto sales si el creador vende antes que tú"
        enUnaLinea="Lo que ves en pantalla no es tuyo hasta que vendes, y cada persona que vende antes te lo recorta."
      >
        <Practica titulo="La curva, contigo dentro">
          <GuidePumpFunCurva />
        </Practica>
        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            Un ejemplo con los mismos números. El creador compra 300 €, tú 100 € y después llegan otros con 500 €. Tu
            pantalla marca unos 158 €. Lo que cobras depende de cuándo vendes:
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla pmp-tabla-corta">
            <thead><tr><th>Quién vende antes que tú</th><th>Tú sacas</th><th>Resultado</th></tr></thead>
            <tbody>
              <tr><td><strong>Nadie</strong></td><td className="es-num">146,03 €</td><td className="es-num">+46,03 €</td></tr>
              <tr><td><strong>El creador</strong>, que se lleva 467 €</td><td className="es-num">98,10 €</td><td className="es-num">−1,90 €</td></tr>
              <tr><td><strong>El creador y todos los demás</strong></td><td className="es-num">69,51 €</td><td className="es-num">−30,49 €</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body">
          <p>
            La moneda es la misma en los tres casos. Tampoco hay engaño en la fórmula: el dinero que saca uno es el que
            puso otro, menos las comisiones. Para que alguien gane, otro tiene que comprar después, y más caro.
          </p>
          <h3 className="gbc-sub">Los que llegan antes que tú</h3>
          <p>
            Hay programas que compran en la primera fracción de segundo. Y hay creadores que compran a la vez con varias{" "}
            <Termino slug="wallet">carteras</Termino>, para que parezca que hay más gente. En septiembre de 2026, en el
            29 % de los lanzamientos ya había otra cartera comprando en el mismo bloque. En el 11,5 % se llevaron
            al menos una décima parte de los tokens.
          </p>
          <p>
            La cadena no dice si esas carteras son de la misma persona. Lo que sí dice es que, cuando tú ves la moneda,
            ellas ya la tienen más barata.
          </p>
        </div>
        <p className="gbc-fuente">
          Ejemplos: cálculo propio con la fórmula de la curva y el 1,70 % por operación. Compras en el primer bloque:
          Jumpbit, con datos de la cadena; la empresa vende herramientas para lanzar monedas.
        </p>
      </GuiaSeccion>

      <GuiaAnuncio producto="portfolio" variante="compacto" estado={d.estado} />

      {/* ── 4 ── */}
      <GuiaSeccion
        id="supervivencia"
        n={4}
        color="amarillo"
        rotulo="Las cifras reales"
        titulo="Cuántas monedas sobreviven y cuánta gente pierde"
        enUnaLinea="Una de cada 58 se gradúa, y en marzo de 2026 la mitad de las carteras perdió dinero."
      >
        <div className="gbc-body">
          <p>
            Del 1 al 25 de diciembre de 2026 se crearon 1,25 millones de monedas en Pump.fun, casi 50.000 al día. La mejor
            medición de lo que pasa después es de Bitquery, que siguió once meses de lanzamientos en la cadena.
          </p>
        </div>
        <PanelDatos color="amarillo" rotulo="Noviembre de 2025 a octubre de 2026" titulo="De cada 100 monedas de Pump.fun">
          <ul className="pmp-barras gbc-pasteles">
            {SUPERVIVENCIA.map((s) => (
              <li key={s.nombre}>
                <span className="pmp-barra-nombre">{s.nombre}<small>{s.nota}</small></span>
                <span className="pmp-barra" aria-hidden="true"><i style={{ width: `${s.ancho}%` }} /></span>
                <strong>{s.valor}</strong>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <div className="gbc-body">
          <p>
            La mitad tuvo su última operación unos <strong>tres minutos</strong> después de nacer. Y pocas manos hacen
            muchas monedas: una de cada 200 carteras creadoras firmó casi la mitad de los lanzamientos.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/pump-fun/estudio-bitquery.webp">
          El estudio de Bitquery. El titular dice: «Pump.fun: 1 de cada 58 monedas se gradúa, el 79 % muere tras el primer
          día».
        </GuiaCaptura>
        <div className="gbc-body">
          <h3 className="gbc-sub">Cuánta gente pierde: dos estudios que parecen contradecirse</h3>
          <p>
            Circula que «el 96 % pierde dinero en Pump.fun». Es una mala lectura. El dato original, de marzo de 2026, dice
            otra cosa: el <strong>50,6 % de las carteras perdió</strong>, un 45 % ganó 500 dólares o menos y solo un 4 %
            ganó más.
          </p>
          <p>
            CoinGecko contó aparte lo que pasó en abril de 2026: el 73 % cerró el mes con ganancias. En junio de 2025 había
            sido el 30 %. Pero ese estudio solo mira lo que se vendió. Quien se quedó con una moneda muerta en la cartera no
            aparece como perdedor.
          </p>
          <p>
            Con todo, ambos coinciden en algo: casi nadie gana mucho. En aquel abril, el mejor mes reciente, solo el 5,4 %
            pasó de 1.000 dólares. Y una cartera no es una persona: los programas automáticos usan muchas.
          </p>
        </div>
        <p className="gbc-fuente">
          Lanzamientos de diciembre: Jumpbit. Supervivencia: Bitquery, del 1 de noviembre de 2025 al 7 de octubre de 2026.
          Carteras: panel de Dune de @oladee, contado por Protos, y CoinGecko, contado por CryptoPotato.
        </p>
      </GuiaSeccion>

      {/* ── 5 ── */}
      <GuiaSeccion
        id="moneda"
        n={5}
        color="cielo"
        rotulo="La moneda de la empresa"
        titulo="Qué es PUMP y qué derechos da"
        enUnaLinea="PUMP es la moneda de la plataforma, y su propio anuncio oficial dice que no da derecho a sus ingresos."
      >
        <div className="gbc-body">
          <p>
            PUMP salió a la venta el 12 de julio de 2025, a 0,004 dólares. La <Termino slug="ico">venta pública</Termino>{" "}
            estaba prevista para tres días y se agotó en 12 minutos.
          </p>
          <p>
            Hoy cuesta 0,00315 dólares, un 21 % menos que entonces. En euros son 0,00293 €, un 61 % por debajo de su máximo
            del 14 de septiembre de 2025. Aun así, vale un 84 % más que hace un año. Es la número 62 por{" "}
            <Termino slug="market-cap">capitalización</Termino>, con 1.019 millones de euros.
          </p>
          <h3 className="gbc-sub">Por qué hay tres cifras de cuántas existen</h3>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Cifra</th><th>Millones de PUMP</th><th>Qué significa</th></tr></thead>
            <tbody>
              <tr><td><strong>Máxima</strong></td><td className="es-num">1.000.000</td><td>Las que se crearon en 2025. No se pueden crear más</td></tr>
              <tr><td><strong>Total</strong></td><td className="es-num">814.967</td><td>Las que quedan tras quemar unos 185.000 millones</td></tr>
              <tr><td><strong>En circulación</strong></td><td className="es-num">347.108</td><td>Las que ya se pueden comprar y vender</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body">
          <p>
            Entre la segunda y la tercera hay casi 468.000 millones de PUMP fuera del mercado, más de los que circulan. Una
            parte tiene fecha de salida.
          </p>
          <h3 className="gbc-sub">Lo que queda por salir al mercado</h3>
          <p>
            El equipo se quedó el 20 % y los inversores de antes, el 13 %. Los suyos estuvieron{" "}
            <Termino slug="vesting">bloqueados</Termino> un año. En julio de 2026 se liberaron 82.500 millones, según el
            calendario de DefiLlama. Desde entonces salen unos <strong>6.875 millones cada mes, hasta julio de 2029</strong>.
            Es cerca del 2 % de lo que hoy circula. La próxima tanda llega hacia el 12 de enero de 2027.
          </p>
          <p>
            Otro 24 % está reservado para la comunidad, sin fecha de reparto. No hemos encontrado un calendario publicado
            por la propia empresa.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/pump-fun/anuncio-quema.webp">
          El anuncio oficial del 28 de abril de 2026. El segundo párrafo dice que PUMP no representa acciones, ni deuda, ni
          derecho a ingresos, beneficios o dividendos.
        </GuiaCaptura>
        <p className="gbc-fuente">
          Precio y oferta: CoinGecko, 27 de diciembre de 2026; el total, comprobado en Solana. Venta: The Block y
          Blockworks. Reparto y calendario: DefiLlama.
        </p>
      </GuiaSeccion>

      {/* ── 6 ── */}
      <GuiaSeccion
        id="ingresos"
        n={6}
        color="lila"
        rotulo="El negocio"
        titulo="Cuánto gana Pump.fun y qué hace con ese dinero"
        enUnaLinea="Ingresó 486 millones de dólares en un año, y dice dedicar cerca de la mitad a comprar y destruir PUMP."
      >
        <div className="gbc-body">
          <p>
            Pump.fun cobra en cada operación, gane quien gane. Por eso su negocio va bien aunque la mayoría de las monedas
            muera el primer día. Desde que abrió ha ingresado 1.455 millones de dólares. Pero depende del ambiente:
          </p>
        </div>
        <PanelDatos color="lila" rotulo="Ingresos por mes" titulo="En millones de dólares">
          <ul className="pmp-barras gbc-pasteles">
            {INGRESOS.map((m) => (
              <li key={m.nombre}>
                <span className="pmp-barra-nombre">{m.nombre}<small>{m.nota}</small></span>
                <span className="pmp-barra" aria-hidden="true"><i style={{ width: `${(m.valor / 149.8) * 100}%` }} /></span>
                <strong>{m.valor.toLocaleString("es-ES", { minimumFractionDigits: 1 })}</strong>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <div className="gbc-body">
          <h3 className="gbc-sub">Qué cambió en abril de 2026</h3>
          <p>
            Hasta entonces, la mayor parte de los ingresos se usaba en{" "}
            <Termino slug="recompra-de-tokens">recomprar PUMP</Termino>. El 28 de abril de 2026 la empresa{" "}
            <Termino slug="quema-de-tokens">quemó</Termino> todo lo comprado, unos 370 millones de dólares. También rebajó
            la parte: durante un año dedica cerca del 50 % de sus ingresos netos a comprar y quemar.
          </p>
          <p>
            Ponlo al lado de las liberaciones. En los últimos 30 días las recompras sumaron 13,3 millones de dólares: a
            precio de hoy, unos 4.200 millones de PUMP. En un mes se liberan 6.875 millones.{" "}
            <strong>Sale más de lo que se quema.</strong> Que se liberen no obliga a venderlos, pero ya se puede.
          </p>
        </div>
        <GuiaNota color="amarillo">
          <div className="gbc-nota-titulo">Que la empresa gane no quiere decir que ganes tú</div>
          <div className="gbc-nota-cuerpo">
            <p>
              Quien tiene PUMP no cobra nada de esos ingresos. El propio anuncio avisa de que no hay que comprarlo esperando
              un beneficio por las recompras, y de que el equipo puede comprar y vender por su cuenta.
            </p>
          </div>
        </GuiaNota>
        <p className="gbc-fuente">
          Ingresos y recompras: DefiLlama, todo el grupo Pump, 27 de diciembre de 2026. Quema: The Block y anuncio oficial.
          La comparación con las liberaciones es cálculo propio.
        </p>
      </GuiaSeccion>

      {/* ── 7 ── */}
      <GuiaSeccion
        id="antes"
        n={7}
        color="menta"
        rotulo="Si aun así vas a entrar"
        titulo="Qué comprobar antes de poner dinero en Pump.fun"
        enUnaLinea="Usa una cartera aparte, no pegues tu clave principal y cuenta con perder todo lo que metas."
      >
        <PanelDatos color="menta" rotulo="Para no perder más de lo previsto" titulo="Cuatro cuidados">
          <ol className="pmp-pasos pmp-pasos--dos gbc-pasteles">
            <li>
              <span className="pmp-paso-n" aria-hidden="true">1</span>
              <b>Una cartera solo para esto</b>
              <p>Con una cantidad pequeña, que no necesites. Tus ahorros, en otra que nunca conectes a esta web.</p>
            </li>
            <li>
              <span className="pmp-paso-n" aria-hidden="true">2</span>
              <b>La dirección, no el nombre</b>
              <p>Cualquiera puede repetir un nombre y una imagen. Lo único que no se copia es la dirección del token.</p>
            </li>
            <li>
              <span className="pmp-paso-n" aria-hidden="true">3</span>
              <b>Cuánto tienen los demás</b>
              <p>Si unas pocas carteras juntan gran parte de los tokens, su venta hunde el precio. Lo viste en el simulador.</p>
            </li>
            <li>
              <span className="pmp-paso-n" aria-hidden="true">4</span>
              <b>De dónde viene el mercado</b>
              <p>Estar en PumpSwap no prueba que la moneda se graduara. Cualquiera puede abrir allí un mercado y vaciarlo.</p>
            </li>
          </ol>
        </PanelDatos>
        <div className="gbc-body">
          <h3 className="gbc-sub">El truco de la falsa graduada</h3>
          <p>
            Bitquery encontró 451.402 mercados de PumpSwap abiertos a mano, sin pasar por la curva. Imitan a una moneda
            graduada, con los mismos 85 SOL dentro. La diferencia es que su dueño sí puede retirar el dinero:{" "}
            <strong>el 99 % acabó vaciado, y la mitad en unos 12 minutos</strong>.
          </p>
        </div>
        <GuiaNota color="coral">
          <div className="gbc-nota-titulo">Pump.fun puede pedirte tu clave privada</div>
          <div className="gbc-nota-cuerpo">
            <p>
              Desde el 30 de noviembre de 2026, entrar en la web con una cartera externa exige añadir un correo o una cuenta
              de Google, Apple o GitHub. Para conservar la cuenta, la web pide pegar la{" "}
              <Termino slug="clave-privada">clave privada</Termino>, que se guarda cifrada en otra empresa, Privy.
            </p>
            <p>
              Quien tiene esa clave mueve tu dinero, y sus términos avisan de que quizá no se pueda retirar después. La
              alternativa oficial es crear una cuenta nueva y enviarle solo lo que vayas a usar. Si te la piden por mensaje,
              correo o en otra web, es una estafa.
            </p>
          </div>
        </GuiaNota>
        <p className="gbc-fuente">
          Mercados sin curva: Bitquery, del 30 de octubre de 2025 al 5 de julio de 2026. Cambio de acceso: página oficial de
          Pump.fun y sección 30 de sus términos.
        </p>
      </GuiaSeccion>

      {/* ── 8 ── */}
      <GuiaSeccion
        id="espana"
        n={8}
        color="amarillo"
        rotulo="Euros e impuestos"
        titulo="Pump.fun desde España: PUMP con euros y Hacienda"
        enUnaLinea="Cada compra y cada venta de una memecoin con SOL es una operación que hay que declarar."
      >
        <div className="gbc-body">
          <p>
            <strong>La plataforma.</strong> Sus términos vetan el Reino Unido, pero no España. Aun así, Pump.fun no aparece en
            el registro europeo de empresas autorizadas bajo <Termino slug="mica">MiCA</Termino>. Si algo sale mal, no
            cuentes con las protecciones que esa norma exige a las autorizadas.
          </p>
          <p>
            <strong>La moneda PUMP.</strong> El 27 de diciembre de 2026 se podía comprar con euros en Kraken, Bitvavo y Bit2Me,
            que sí están en ese registro. Bitvavo cobra 190 PUMP por sacarlos, unos 56 céntimos.
          </p>
          <h3 className="gbc-sub">Qué pide Hacienda</h3>
          <p>
            Las memecoins de Pump.fun se suelen comprar con SOL, no con euros. Y cambiar una cripto por otra ya cuenta:
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Lo que haces</th><th>Lo que ve Hacienda</th></tr></thead>
            <tbody>
              <tr><td><strong>Compras una memecoin con SOL</strong></td><td>Una <Termino slug="permuta">permuta</Termino>: ganas o pierdes con el SOL que entregas</td></tr>
              <tr><td><strong>La vendes y te vuelve SOL</strong></td><td>Otra permuta: ganas o pierdes con la memecoin</td></tr>
              <tr><td><strong>Vendes PUMP por euros</strong></td><td><Termino slug="ganancia-patrimonial">Ganancia o pérdida</Termino>, con el método <Termino slug="fifo">FIFO</Termino></td></tr>
              <tr><td><strong>Se queda en tu cartera sin valer nada</strong></td><td>Nada todavía: la pérdida llega cuando la vendes</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body">
          <p>
            Cuarenta memecoins compradas y vendidas en un mes son 80 operaciones, cada una con su precio en euros de ese
            día. Que sean pequeñas no las borra. Descarga tu historial cada mes: reconstruirlo un año
            después, con monedas que ya no cotizan, es mucho peor. Los tramos y las casillas están en la guía de{" "}
            <Link href="/guias/fiscalidad-cripto-espana">fiscalidad cripto en España</Link>.
          </p>
        </div>
        <p className="gbc-fuente">
          Registro MiCA de ESMA, actualizado hasta el 22 de diciembre de 2026. Mercados: API de Kraken y Bitvavo, y web de
          Bit2Me, 27 de diciembre de 2026.
        </p>
      </GuiaSeccion>

      {/* ── 9 ── */}
      <GuiaSeccion
        id="riesgos"
        n={9}
        color="coral"
        rotulo="Lo que puede salir mal"
        titulo="Los riesgos de Pump.fun: la demanda, los avisos y el robo"
        enUnaLinea="Hay una demanda abierta en Estados Unidos, sin sentencia, y el supervisor británico pide evitar la plataforma."
      >
        <div className="gbc-body">
          <h3 className="gbc-sub">La demanda colectiva en Estados Unidos</h3>
          <p>
            Varios compradores demandaron a Baton en enero de 2025. Calculan que los particulares han perdido entre 4.000 y
            5.500 millones de dólares. El 31 de agosto de 2026, un tribunal federal de Nueva York decidió qué parte sigue.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Lo que reclamaban</th><th>Lo que decidió el tribunal</th></tr></thead>
            <tbody>
              <tr><td><strong>Vender valores sin registrar</strong></td><td>Desestimado</td></tr>
              <tr><td><strong>Que Solana Labs y su fundación respondieran</strong></td><td>Desestimado: quedan fuera</td></tr>
              <tr><td><strong>Actuar como una organización delictiva</strong> (ley RICO)</td><td>Sigue adelante contra Baton y sus tres fundadores, por dos de los demandantes</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body">
          <p>
            Que siga adelante no quiere decir que esté probado: son acusaciones, y no hay sentencia. No hemos encontrado
            novedades posteriores.
          </p>
          <h3 className="gbc-sub">Los avisos de los supervisores</h3>
          <p>
            La FCA, el supervisor británico, publicó un aviso el 3 de diciembre de 2024: Pump.fun no está autorizada y pide
            evitar tratar con ella. Sus términos vetan hoy a quien vive en el Reino Unido. En el buscador de entidades advertidas de la CNMV no
            hay ninguna entrada con ese nombre. Eso no equivale a un visto bueno.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/pump-fun/aviso-fca.webp">
          El aviso de la FCA: «Deberías evitar tratar con esta empresa y tener cuidado con las estafas» (traducción propia).
        </GuiaCaptura>
        <div className="gbc-body">
          <h3 className="gbc-sub">El robo de 2024 y las retransmisiones</h3>
          <p>
            En mayo de 2024 un exempleado usó sus permisos para llevarse unos 12.300 SOL de las curvas, 1,9 millones de
            dólares. Lo hizo con <Termino slug="prestamo-flash">préstamos instantáneos</Termino>. Fue condenado a seis años
            en Londres, en diciembre de 2025.
          </p>
          <p>
            En noviembre de 2024 la empresa suspendió sus retransmisiones en directo, porque algunos usuarios emitían
            contenido dañino para promocionar monedas. Volvieron en abril de 2025, con normas de moderación.
          </p>
        </div>
        <PanelDatos color="coral" rotulo="En resumen" titulo="Las cuatro maneras más comunes de perder">
          <ul className="pmp-pasos pmp-pasos--dos gbc-pasteles">
            <li><b>Llegar tarde</b><p>El creador y los programas ya compraron más barato. Cuando venden, el precio cae contigo dentro.</p></li>
            <li><b>No poder salir</b><p>La mitad de las monedas deja de moverse a los tres minutos. Sin compradores no hay a quién vender.</p></li>
            <li><b>Pagar muchas veces</b><p>Un 3,4 % por ida y vuelta. Con 20 idas y vueltas sin ganar ni perder, se va la mitad del dinero.</p></li>
            <li><b>Fiarte de lo que ves</b><p>Compras cruzadas, nombres copiados y falsas graduadas imitan a una moneda con público.</p></li>
          </ul>
        </PanelDatos>
        <p className="gbc-fuente">
          Orden de 31 de agosto de 2026, caso 1:25-cv-00880, tribunal del distrito sur de Nueva York. Avisos: FCA y CNMV.
          Robo: The Block y Decrypt. Retransmisiones: The Block.
        </p>
        <DisclaimerRiesgo variante="general" />
      </GuiaSeccion>

      {/* ── 10 ── */}
      <GuiaSeccion
        id="preguntas"
        n={10}
        color="cielo"
        rotulo="Dudas rápidas"
        titulo="Preguntas frecuentes sobre Pump.fun"
        enUnaLinea="Crear una moneda es casi gratis; lo caro es comprar la de otro."
      >
        <div className="gbc-body pmp-preguntas">
          <h3>¿Pump.fun es una estafa?</h3>
          <p>
            La plataforma hace lo que dice: crea monedas y cobra por cada operación. Muchas de las monedas que salen de ella
            sí buscan quedarse con el dinero de quien compra. Y no hay nadie que las revise antes.
          </p>
          <h3>¿Cuánto cuesta crear una moneda?</h3>
          <p>
            Pump.fun no cobra por crearla. Se paga la comisión de Solana y un pequeño depósito en SOL. Por eso nacen casi
            50.000 al día, y por eso que una moneda exista no significa nada.
          </p>
          <h3>¿Se puede ganar dinero en Pump.fun?</h3>
          <p>
            Hay carteras que ganan. En marzo de 2026 lo hizo casi la mitad, aunque la gran mayoría no pasó de 500 dólares.
            Lo que gana una sale de lo que pierden otras, menos lo que se queda la plataforma.
          </p>
          <h3>¿Qué quiere decir que una moneda «se gradúa»?</h3>
          <p>
            Que vendió todos los tokens de la curva y pasó a PumpSwap. Indica que entró dinero suficiente, no que sea buena.
            En septiembre de 2026, según Bitquery, un tercio de las graduadas lo logró con tres operaciones o menos.
          </p>
          <h3>¿Comprar PUMP es lo mismo que comprar una memecoin de Pump.fun?</h3>
          <p>
            No. PUMP es la moneda de la empresa: cotiza en plataformas grandes y su precio depende del negocio y de lo que
            se libera cada mes. También puede caer mucho, y no da derecho a los ingresos.
          </p>
          <h3>¿Tengo que declarar pérdidas pequeñas?</h3>
          <p>
            Sí, y te conviene: las pérdidas compensan ganancias. Apunta cada operación el mismo día; la guía para{" "}
            <Link href="/guias/como-hacer-un-diario-de-trading">hacer un diario de trading</Link> explica cómo llevarlo.
          </p>
        </div>
      </GuiaSeccion>

      <GuiaAnuncio producto="curso-seguridad" estado={d.estado} />

      <section id="quiz" className="gbc-section">
        <div className="gbc-gc">
          <h2 className="sr-only">Comprueba lo que sabes de Pump.fun</h2>
          {d.isRegistered ? <GuidePumpFunQuiz /> : <GuideQuizCuenta slug={SLUG} />}
        </div>
      </section>

      <GuiaFinal slug={SLUG}>
        <GuideInteractions {...d.interacciones} />
      </GuiaFinal>
      <Footer />
    </div>
  );
}
