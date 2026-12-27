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
import GuideInjectiveQuema from "./GuideInjectiveQuema";
import GuideInjectiveQuiz from "./GuideInjectiveQuiz";
import "./injective.css";

/**
 * Guía «Qué es Injective (INJ)» (27-12-2026).
 * Consulta objetivo: «qué es injective».
 *
 * Lo que tiene y las demás no: la cuenta de INJ creados frente a quemados, leída
 * en la cadena (el total sube, aunque se venda como moneda que mengua); que el
 * castigo del staking está a cero; que el código del programa principal es
 * privado desde septiembre de 2026; las dos paradas con su hora exacta; y qué
 * parte de lo negociado son acciones y materias primas.
 *
 * LO QUE CADUCA, y de dónde sale cada cifra (todo leído el 27-12-2026; el
 * detalle, en informes/guia-injective-hoja-de-datos.md):
 *  · Precio, puesto y máximo: CoinGecko, en euros.
 *  · INJ existentes, creados, en staking, validadores y castigos: API de la cadena.
 *  · Quemas: subastas en la cadena, explorador y, en 2026, prensa.
 *  · Volumen de perpetuos: indexador de Injective. TVL y comisiones: DefiLlama.
 *  · Fondo de Canary: folleto en la SEC. AINJ: ficha de 21shares.
 *  · Código privado: página de GitHub. Retirada: API de Bitvavo.
 * No caduca: el origen, el reparto inicial, los votos y las fechas de las paradas.
 * Al revisarla se cambian también las constantes de GuideInjectiveQuema y el quiz.
 */
export const metadata = metadatosGuia("injective", {
  alternates: { canonical: "/guias/injective" },
  title: "Qué es Injective (INJ): quema, staking y riesgos",
  description:
    "Qué es Injective y para qué sirve INJ: cuántas monedas se crean y se queman de verdad, qué son sus acciones tokenizadas, qué paga el staking y sus riesgos.",
  openGraph: {
    title: "Qué es Injective (INJ): la quema, con las cuentas hechas",
    description:
      "Se queman INJ cada mes, pero se crean muchos más. La cuenta, las acciones que no son acciones, el staking y dos paradas en un año. Con simulador y quiz.",
    type: "article",
  },
});

const SLUG = "injective";

const SECCIONES = [
  { id: "que-es", label: "Qué es" },
  { id: "como-funciona", label: "Cómo funciona" },
  { id: "uso", label: "Uso real" },
  { id: "acciones", label: "Acciones y oro" },
  { id: "moneda", label: "¿Se acaban los INJ?" },
  { id: "fondos", label: "Fondos y empresas" },
  { id: "staking", label: "Staking" },
  { id: "vender", label: "Comprar y vender" },
  { id: "riesgos", label: "Riesgos" },
  { id: "preguntas", label: "Preguntas" },
  { id: "quiz", label: "Quiz" },
];

type Fila = { nombre: string; nota: string; cifra: string; ancho: number };

/** Volumen de perpetuos en 30 días, millones de dólares. Indexador de Injective, 27-12-2026. `ancho`: cifra / 1.040 × 100. */
const VOLUMEN: Fila[] = [
  { nombre: "Criptomonedas", nota: "Bitcoin, ether e INJ hacen casi la mitad", cifra: "1.040 M$", ancho: 100 },
  { nombre: "Acciones, divisas y materias primas", nota: "Repartido en casi 200 mercados", cifra: "323 M$", ancho: 31 },
];

/** INJ quemados por año. Subastas en la cadena; 2025 y 2026, por diferencia. `ancho`: cifra / 5,55 × 100. */
const QUEMAS: Fila[] = [
  { nombre: "2022", nota: "5 millones, en una sola subasta", cifra: "5,55 M", ancho: 100 },
  { nombre: "2023", nota: "Subastas semanales", cifra: "0,17 M", ancho: 3 },
  { nombre: "2024", nota: "El año del récord de precio", cifra: "0,57 M", ancho: 10.3 },
  { nombre: "2025", nota: "Cambio a recompra mensual", cifra: "0,48 M", ancho: 8.6 },
  { nombre: "2026", nota: "Las recompras de este año", cifra: "0,47 M", ancho: 8.5 },
  { nombre: "Creados en un año", nota: "Al ritmo de hoy", cifra: "4,52 M", ancho: 81.4 },
];

/** Peso en el staking, en la cadena, 27-12-2026. `ancho`: el propio porcentaje × 4. */
const VALIDADORES: Fila[] = [
  { nombre: "Kraken", nota: "Exchange", cifra: "10,7 %", ancho: 42.8 },
  { nombre: "Injective Foundation", nota: "La fundación del proyecto", cifra: "8,4 %", ancho: 33.6 },
  { nombre: "FalconX", nota: "Bróker para instituciones", cifra: "6,5 %", ancho: 26 },
  { nombre: "Everstake", nota: "Empresa de staking", cifra: "6,3 %", ancho: 25.2 },
  { nombre: "Innovating Capital", nota: "Firma de inversión", cifra: "6,0 %", ancho: 24 },
];

function Barras({ filas }: { filas: Fila[] }) {
  return (
    <ul className="inj-barras gbc-pasteles">
      {filas.map((f) => (
        <li key={f.nombre}>
          <span className="inj-barra-nombre">{f.nombre}<small>{f.nota}</small></span>
          <span className="inj-barra" aria-hidden="true"><i style={{ width: `${f.ancho}%` }} /></span>
          <strong>{f.cifra}</strong>
        </li>
      ))}
    </ul>
  );
}

export default async function InjectivePage() {
  const d = await datosDeGuia(SLUG);

  return (
    <div className="gbc-wrap">
      <GuideBreadcrumbJsonLd slug={SLUG} />
      <SiteNav {...d.nav} />

      <header className="gbc-hero">
        <h1 className="gbc-hero-title">
          ¿Qué es Injective (INJ)?<br />
          <span className="gbc-hero-gold">La red hecha para operar, con las cuentas claras</span>
        </h1>
        <p className="gbc-respuesta">
          <strong>Injective es una red de bloques pensada para mercados: compraventa de criptomonedas y contratos sobre
          acciones, oro o divisas.</strong> INJ es su moneda: paga las comisiones, protege la red y sirve para votar. Se vende
          como una moneda cada vez más escasa, pero hoy se crean unas 39 veces más INJ de los que se queman.
        </p>
        <p className="gbc-revisado">Revisada el <strong>27 de diciembre de 2026</strong> · Datos leídos ese día en la red de Injective, DefiLlama y CoinGecko</p>
      </header>

      <GuiaIndice slug={SLUG} secciones={SECCIONES} />

      {/* ── 1 ── */}
      <GuiaSeccion
        id="que-es"
        n={1}
        color="cielo"
        rotulo="Lo básico"
        titulo="Qué es Injective y quién está detrás"
        enUnaLinea="Una red propia, no un exchange: otros montan encima sus plataformas de trading y ella pone el motor."
      >
        <div className="gbc-body">
          <p>
            Injective es una <Termino slug="blockchain">blockchain</Termino> independiente, de las llamadas de{" "}
            <Termino slug="capa-1">capa 1</Termino>. La mayoría de redes sirven para todo. Esta se diseñó para una cosa: operar.
            Trae de fábrica las piezas de un mercado, y cualquiera puede construir su plataforma con ellas.
          </p>
          <p>
            La aplicación más conocida es Helix, un <Termino slug="dex">exchange descentralizado</Termino>. Tú entras en Helix,
            pero quien casa las órdenes y guarda el resultado es Injective.
          </p>
          <h3 className="gbc-sub">De dónde sale</h3>
          <p>
            La crearon Eric Chen y Albert Chon con su empresa, Injective Labs. Pasó por la incubadora de Binance en 2018 y la red
            principal arrancó en noviembre de 2021. Entre quienes pusieron dinero están Pantera, el empresario Mark Cuban y Jump
            Crypto, que participó en una ronda de 40 millones de dólares en agosto de 2022.
          </p>
          <p>
            La moneda es anterior a la red. INJ se vendió en 2020, cuando aún vivía en Ethereum, y por eso
            existen dos versiones. Lo verás en el apartado 8, porque confundirlas puede costarte el dinero.
          </p>
        </div>
        <PanelDatos color="cielo" rotulo="Hoy" titulo="INJ en tres datos">
          <ul className="inj-fichas gbc-pasteles">
            <li><small>Precio</small><h3>4,79 €</h3><p>Puesto 96 por <Termino slug="market-cap">capitalización</Termino>. En doce meses ha subido un 16,2 %; en el último, ha bajado un 17,1 %. Los porcentajes, en euros.</p></li>
            <li><small>Récord</small><h3>48,29 €</h3><p>El 14 de marzo de 2024. Desde entonces ha perdido un 90,1 %: de cada 100 € quedan menos de 10.</p></li>
            <li><small>Monedas</small><h3>124,2 millones</h3><p>Las que hay en la red. Muchas webs ponen 100 millones: es la cifra inicial, y el apartado 5 explica por qué no cuadra.</p></li>
          </ul>
        </PanelDatos>
        <p className="gbc-fuente">
          Precio y récord: CoinGecko, 27 de diciembre de 2026. Monedas: leídas en la cadena. Inversores: The Block y Blockworks.
        </p>
      </GuiaSeccion>

      {/* ── 2 ── */}
      <GuiaSeccion
        id="como-funciona"
        n={2}
        color="lila"
        rotulo="Por dentro"
        titulo="Cómo funciona: un libro de órdenes dentro de la red"
        enUnaLinea="Las órdenes de todos van a la misma lista y se casan juntas al final de cada bloque, cada seis décimas de segundo."
      >
        <div className="gbc-body">
          <p>
            Un <Termino slug="libro-de-ordenes">libro de órdenes</Termino> es la lista de quién compra, quién vende y a qué precio.
            Es como funciona la bolsa. En casi todas las redes esa lista vive fuera, en el servidor de una empresa. En Injective
            está dentro, y todas las aplicaciones comparten la misma.
          </p>
          <p>
            Cada bloque hace una pequeña subasta: junta las órdenes que han llegado y las casa al mismo precio. Así llegar una milésima antes
            sirve de poco. Es una defensa contra los programas que se cuelan delante de ti, el llamado{" "}
            <Termino slug="mev">MEV</Termino>.
          </p>
          <h3 className="gbc-sub">Quién la mantiene</h3>
          <p>
            La red usa <Termino slug="prueba-de-participacion">prueba de participación</Termino>. La sostienen 43{" "}
            <Termino slug="validador">validadores</Termino>, ordenadores que comprueban las operaciones y dejan INJ como fianza.
            En mayo de 2025 se votó tener 50; en 2026, dos votaciones más lo bajaron a 45 y a 43.
          </p>
          <h3 className="gbc-sub">Qué cambió en noviembre de 2025</h3>
          <p>
            El día 11 activó la <Termino slug="evm">EVM</Termino>, el motor de programas de{" "}
            <Link href="/guias/ethereum">Ethereum</Link>. Desde entonces se pueden llevar allí aplicaciones de Ethereum sin
            rehacerlas, y usar <Termino slug="wallet">carteras</Termino> como MetaMask. Antes había que programar con otras herramientas.
          </p>
        </div>
        <GuiaNota color="coral">
          <div className="gbc-nota-titulo">El código ya no se puede leer</div>
          <div className="gbc-nota-cuerpo">
            <p>
              Lo normal en una red pública es que el programa sea de <Termino slug="codigo-abierto">código abierto</Termino>, para
              que cualquiera busque fallos. El de Injective es <strong>privado desde el 9 de septiembre de 2026</strong>, nueve
              días después de un robo que contamos en el apartado 9. Sin él, tienes que fiarte de lo que diga el equipo.
            </p>
          </div>
        </GuiaNota>
        <GuiaCaptura archivo="/capturas/injective/codigo-privado.webp">
          La página del programa principal en GitHub. Donde estaba el código queda un archivo, con un nombre que lo dice todo.
        </GuiaCaptura>
        <p className="gbc-fuente">
          Subastas por bloque: documentación de Injective. Validadores y tiempo de bloque: leídos en la cadena. EVM: The Block, 11 de
          noviembre de 2025.
        </p>
      </GuiaSeccion>

      {/* ── 3 ── */}
      <GuiaSeccion
        id="uso"
        n={3}
        color="menta"
        rotulo="Lo que se usa de verdad"
        titulo="Cuánto se usa Injective hoy"
        enUnaLinea="Hay negocio en los contratos perpetuos, pero queda poco dinero depositado y está muy lejos del líder."
      >
        <div className="gbc-body">
          <p>
            Lo que más se mueve son los <Termino slug="contrato-perpetuo">contratos perpetuos</Termino>: apuestas sobre un precio,
            sin fecha de fin y con dinero prestado. En los últimos 30 días se negociaron unos <strong>1.393 millones de
            dólares</strong>. La cifra viene del registro de la propia Injective.
          </p>
          <p>
            Para tener una referencia: en un día, Injective movió 39 millones de dólares en perpetuos.{" "}
            <Link href="/guias/hyperliquid">Hyperliquid</Link>, el rival directo, movió 2.367. Unas 60 veces más.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Qué se mide</th><th>Hoy</th><th>Para comparar</th></tr></thead>
            <tbody>
              <tr><td><strong>Dinero depositado</strong> (<Termino slug="tvl">TVL</Termino>)</td><td>9 millones de dólares</td><td>19 hace un año y 71 en junio de 2024, su máximo</td></tr>
              <tr><td><strong>Compraventa directa</strong>, 30 días</td><td>21 millones de dólares</td><td>La mitad que los 30 días anteriores</td></tr>
              <tr><td><strong>Comisiones de la red</strong>, 30 días</td><td>187.000 dólares</td><td>3,3 millones en todo el año</td></tr>
              <tr><td><strong>Operaciones por segundo</strong></td><td>22 de media</td><td>Anuncia capacidad para 25.000</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body">
          <p>
            Lee con cuidado dos cifras que verás en anuncios. Una es el número de operaciones: 1,9 millones al día suena enorme,
            pero enviar una cuesta una fracción de céntimo, así que un programa puede lanzar miles. La otra es el volumen
            acumulado, que solo puede subir.
          </p>
          <p>
            También hay que saber quién hace parte del volumen. La red paga a empresas para que pongan órdenes y haya con quién
            operar. En 2026 les dio unos <strong>353.000 INJ</strong> de su bote común, tres cuartas partes de lo que quemó en el
            mismo año.
          </p>
        </div>
        <p className="gbc-fuente">
          Perpetuos: registro de Injective. Depósitos, compraventa y comisiones: DefiLlama. Operaciones: explorador de Injective.
          Pagos: votaciones de la red. Todo, del 27 de diciembre de 2026.
        </p>
      </GuiaSeccion>

      {/* ── 4 ── */}
      <GuiaSeccion
        id="acciones"
        n={4}
        color="amarillo"
        rotulo="Lo que más se anuncia"
        titulo="Acciones, oro y divisas en Injective: qué compras de verdad"
        enUnaLinea="Compras un contrato que sigue el precio de Apple o del oro, no la acción ni el metal."
      >
        <div className="gbc-body">
          <p>
            Injective las llama <strong>iAssets</strong>. El nombre hace pensar en una{" "}
            <Termino slug="accion-tokenizada">acción tokenizada</Termino>, con una acción guardada en algún sitio. Aquí no hay
            nada guardado. Es un contrato perpetuo como los de bitcoin, solo que sigue el precio de una empresa, de una divisa o
            del oro.
          </p>
        </div>
        <PanelDatos color="amarillo" rotulo="Lo que es y lo que no" titulo="Un iAsset sobre Apple, por dentro">
          <ul className="inj-fichas es-pares gbc-pasteles">
            <li><small>Lo que pones</small><h3>Dólares digitales</h3><p>Una <Termino slug="stablecoin">stablecoin</Termino>, USDT o USDC, como garantía. También cobras o pagas en ella.</p></li>
            <li><small>Lo que no tienes</small><h3>La acción</h3><p>Ni voto, ni dividendo, ni derecho a reclamar nada a Apple. Si cierra la plataforma, no eres accionista de nadie.</p></li>
            <li><small>Lo que puedes perder</small><h3>Toda la garantía</h3><p>Permite hasta 25 veces de <Termino slug="apalancamiento">apalancamiento</Termino> en acciones. A 25×, un 4 % en contra se la come.</p></li>
            <li><small>Lo que despista</small><h3>El fin de semana</h3><p>Se opera siempre, pero la bolsa cierra. El precio de referencia se queda quieto y puede saltar cuando vuelve a abrir.</p></li>
          </ul>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Para que te hagas una idea: un bróker regulado en la Unión Europea no puede ofrecer a un particular más de 5 veces en
            acciones. Aquí son 25 en acciones, 50 en materias primas y hasta 100 en divisas.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/injective/iassets.webp">
          La documentación oficial lo dice sin rodeos: los iAssets existen «purely as synthetic derivatives», solo como derivados.
        </GuiaCaptura>
        <PanelDatos color="amarillo" rotulo="Perpetuos, últimos 30 días" titulo="Casi una cuarta parte ya no es cripto">
          <Barras filas={VOLUMEN} />
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            No es poco, pero está muy repartido. La acción más negociada del mes fue Micron, con unos 7 millones de dólares.
            Apple movió 5 y Tesla, 4. En la bolsa de verdad, Apple mueve miles de millones cada día.
          </p>
          <p>
            Y hay algo que llama la atención. Quitando los tres primeros, decenas de mercados mueven casi lo mismo, entre 5 y 9
            millones. El dólar frente a la corona noruega negoció más que Solana. No sabemos por qué, pero no es lo que se ve en
            un mercado movido por particulares.
          </p>
          <h3 className="gbc-sub">Los 1.000 millones en hipotecas</h3>
          <p>
            Otro titular habitual: hay más de 1.000 millones de dólares en hipotecas dentro de Injective. Las pone Pineapple
            Financial, una empresa canadiense. Lo que sube a la red son los <strong>expedientes</strong> de esos préstamos. No es
            dinero depositado ni algo que puedas comprar.
          </p>
        </div>
        <p className="gbc-fuente">
          Condiciones: documentación de Injective. Volumen: registro de Injective, 27 de diciembre de 2026; el reparto por tipo es
          nuestro, mercado a mercado, y deja 31 millones de dólares sin clasificar. Hipotecas: Injective y Cointelegraph.
        </p>
      </GuiaSeccion>

      <GuiaAnuncio producto="portfolio" variante="compacto" estado={d.estado} />

      {/* ── 5 ── */}
      <GuiaSeccion
        id="moneda"
        n={5}
        color="cielo"
        rotulo="La cuenta que nadie enseña"
        titulo="¿Se acaban los INJ? Lo que se crea y lo que se quema"
        enUnaLinea="No: cada cuatro semanas nacen unos 347.000 INJ y en la última recompra se quemaron 8.850."
      >
        <div className="gbc-body">
          <p>
            Injective presume de <Termino slug="quema-de-tokens">quemar</Termino> INJ, es decir, de destruirlos para siempre. Es
            verdad: lleva 7,3 millones. Lo que casi nunca se cuenta al lado es que la red también <strong>crea</strong> INJ sin
            parar, para pagar a quien hace{" "}
            <Termino slug="staking">staking</Termino>, es decir, a quien deja sus monedas protegiendo la red.
          </p>
          <p>
            Hemos leído las dos cosas en la cadena. La <Termino slug="inflacion">inflación</Termino> está fijada en un 4,4 %, el
            máximo permitido. Como los bloques van más lentos de lo que supone la fórmula, en la práctica es un 3,6 %:{" "}
            <strong>4,52 millones de INJ nuevos al año</strong>.
          </p>
        </div>
        <PanelDatos color="cielo" rotulo="Millones de INJ" titulo="Lo quemado cada año, junto a lo que se crea">
          <Barras filas={QUEMAS} />
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Fíjate en 2022. Dos de cada tres INJ quemados en toda la historia salieron de <strong>una sola subasta</strong>, la del
            30 de noviembre de aquel año. Se ofrecieron 5 millones de INJ por un lote de 7.516 dólares. Injective lo anunció como
            celebración de su aniversario: eran monedas del reparto inicial, no fruto del negocio.
          </p>
          <h3 className="gbc-sub">Cómo se quema: la recompra mensual</h3>
          <p>
            Las aplicaciones se quedan un 40 % de las comisiones de trading. El 60 % restante va a un bote. Cada 28 días, quien
            quiere entrega INJ y recibe su parte de ese bote. Los INJ entregados se destruyen. Hasta 2025 era una subasta
            y se lo llevaba todo el que más ofrecía.
          </p>
          <p>
            Ahí está el límite. La gente entrega INJ por un valor parecido al del bote, y el de diciembre rondaba los 49.000
            dólares. Para compensar lo que se crea haría falta un bote unas 39 veces mayor, o un precio mucho más bajo.
          </p>
          <h3 className="gbc-sub">Por qué ves «100 millones» en todas partes</h3>
          <p>
            INJ nació con 100 millones de monedas, y desde enero de 2024 están todas repartidas: no queda ninguna bloqueada. Muchas
            webs siguen poniendo esa cifra. Pero no hay un tope. El folleto del fondo que cotiza en Estados Unidos avisa de que el
            total «no es fijo», y en la red ya hay <strong>124,2 millones</strong>.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/injective/explorador.webp">
          El explorador oficial se contradice solo. Dice que circulan unos 100 millones, pero divide su capitalización, 640,5
          millones de dólares, entre el precio, 5,15: salen 124.
        </GuiaCaptura>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            La diferencia importa. Con todas las monedas, Injective vale unos 595 millones de euros y no los 479 que da
            CoinGecko. Es casi una cuarta parte más de lo que parece al compararla con otras.
          </p>
          <h3 className="gbc-sub">El voto de enero de 2026</h3>
          <p>
            El 19 de enero se aprobó la propuesta 617, con el nombre de «The INJ Supply Squeeze», algo así como «el apretón». Bajó
            el máximo de inflación del 8,9 % al 4,4 %. Fue un recorte real, de la mitad. Pero su texto coloca a INJ entre los
            activos más deflacionarios, y desde entonces el total no ha dejado de subir: solo del 15 de septiembre a hoy, 1,28
            millones más.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/injective/propuesta-617.webp">
          El resultado de la propuesta 617. Casi nadie votó en contra, pero un 45,6 % del voto fue abstención.
        </GuiaCaptura>

        <Practica titulo="¿Cuánto habría que quemar para que haya menos INJ?">
          <GuideInjectiveQuema />
        </Practica>

        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            <strong>Lo que enseña el simulador.</strong> Con la quema de diciembre, en un año habría 128,6 millones de INJ, un 3,5 %
            más. Si no haces staking, tu parte de la red baja un 3,4 %. Si lo haces, sube un 3,7 %. El empate llega al
            quemar unos 347.000 en cada recompra. La media de 2026 fue de unos 36.500.
          </p>
          <p>
            Hay otro bote a tener en cuenta. La red guarda <strong>27 millones de INJ</strong> en un fondo común, más de una quinta parte
            del total. Se gastan por votación, y cada pago pone monedas en circulación.
          </p>
        </div>
        <p className="gbc-fuente">
          Total, inflación, fondo común y última recompra: leídos en la cadena, 27 de diciembre de 2026. Ritmo de creación:
          cálculo propio, comprobado con el total de dos días distintos. Quemas de 2025 y 2026: por diferencia entre totales
          publicados. Folleto: Canary, SEC, 4 de noviembre de 2026.
        </p>
      </GuiaSeccion>

      {/* ── 6 ── */}
      <GuiaSeccion
        id="fondos"
        n={6}
        color="menta"
        rotulo="Quién compra a lo grande"
        titulo="Fondos y empresas con INJ: qué hay y qué no"
        enUnaLinea="Ya hay un fondo en Estados Unidos, uno pequeño en Europa y una empresa que compró caro."
      >
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Producto</th><th>Estado</th><th>Lo que debes saber</th></tr></thead>
            <tbody>
              <tr><td><strong>INJC</strong>, de Canary</td><td>Cotiza en el Nasdaq desde el 5 de noviembre de 2026</td><td>Hace staking y cobra un 1,10 % al año. Solo el 70 % de las recompensas se queda en el fondo</td></tr>
              <tr><td><strong>AINJ</strong>, de 21shares</td><td>Cotiza en Suiza desde julio de 2024</td><td>Es un <Termino slug="etp">ETP</Termino> europeo. Cobra un 2,5 % al año y solo tiene 1,8 millones de dólares</td></tr>
              <tr><td>Los de <strong>21Shares y REX-Osprey</strong> en Estados Unidos</td><td>Solicitados. No han salido</td><td>Una solicitud no es una aprobación</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body">
          <p>
            Desde España, un particular no suele poder comprar INJC: los fondos de Estados Unidos no publican el{" "}
            <Termino slug="kid">documento de datos fundamentales</Termino> que exige la norma europea.
          </p>
          <h3 className="gbc-sub">Pineapple Financial, la empresa que guarda INJ</h3>
          <p>
            Es la misma de las hipotecas, y cotiza en Nueva York. En septiembre de 2025 reunió 100 millones de dólares para comprar
            INJ. En su último recuento, de abril de 2026, tenía unos 7,2 millones de monedas, a un precio medio de 6,30 dólares.
          </p>
          <p>
            Hoy INJ está a 5,13. Lo que costó unos 45 millones de dólares vale unos 37. Que una empresa compre no pone suelo al
            precio, y si un día necesita dinero, ese paquete puede salir al mercado.
          </p>
        </div>
        <p className="gbc-fuente">
          INJC: folleto en la SEC y The Block. AINJ: ficha de 21shares, 27 de diciembre de 2026. Pineapple: DefiLlama, con sus
          comunicados.
        </p>
      </GuiaSeccion>

      {/* ── 7 ── */}
      <GuiaSeccion
        id="staking"
        n={7}
        color="lila"
        rotulo="Haz tus cuentas"
        titulo="Staking de INJ: qué paga y qué lo recorta"
        enUnaLinea="Un 7,3 % anual en INJ con un validador barato, pero la mitad solo compensa las monedas nuevas."
      >
        <div className="gbc-body">
          <p>
            Hacer staking es dejar tus INJ apoyando a un validador y cobrar una parte de lo que
            gana. Siguen siendo tuyos y él no puede gastarlos. Hoy están así 55,7 millones, el 44,8 % del total.
          </p>
          <p>
            La cuenta: a los INJ nuevos se les quita un 5 % para el fondo común y el resto se reparte entre los que hacen staking.
            Sale un <strong>7,7 % anual</strong>. Luego cobra el validador, que tiene un mínimo del 5 %. Te queda un{" "}
            <strong>7,3 %</strong>, o un 6,9 % si cobra el 10 %.
          </p>
          <p>
            <strong>Un ejemplo.</strong> Pones 100 INJ, unos 479 €. En un año tienes 107,3. Al precio de hoy son 35 € más. Pero si
            INJ baja más de un 6,8 %, acabas con menos euros que al empezar. Y en el último mes ha caído más del doble.
          </p>
        </div>
        <PanelDatos color="lila" rotulo="Antes de empezar" titulo="Lo que hay que saber del staking de INJ">
          <ul className="inj-fichas es-pares gbc-pasteles">
            <li><small>Salir</small><h3>21 días</h3><p>Desde que pides la salida no cobras ni puedes vender. Es el plazo que fija la red.</p></li>
            <li><small>Comisión</small><h3>Del 5 % para arriba</h3><p>El validador se la queda de tus recompensas, no de tus INJ. Lo habitual ronda el 7 %.</p></li>
            <li><small>Castigo</small><h3>Hoy, 0 %</h3><p>Si tu validador hace trampas, no pierdes monedas: el <Termino slug="slashing">slashing</Termino> está a cero. Una votación puede volver a ponerlo.</p></li>
            <li><small>Fallo del validador</small><h3>Dejas de cobrar</h3><p>Si se apaga demasiado tiempo, la red lo aparta. Tus INJ siguen ahí, pero paran las recompensas hasta que vuelva.</p></li>
          </ul>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Un castigo a cero es cómodo para ti y peor para la red. La fianza está para que hacer trampas salga caro, y ahora mismo
            no cuesta nada. La documentación oficial sigue diciendo que tus INJ pueden recibir castigo; los ajustes de la
            cadena dicen que no.
          </p>
          <h3 className="gbc-sub">Cómo elegir validador</h3>
          <ul>
            <li><strong>Mira la comisión y si puede subir.</strong> El explorador enseña la actual y el tope.</li>
            <li><strong>Evita los cinco primeros.</strong> Ya juntan más de un tercio del peso, y en el apartado 9 verás por qué importa.</li>
            <li><strong>Que esté siempre encendido.</strong> En el parche de agosto, varios no llegaron a tiempo y quedaron fuera un rato.</li>
          </ul>
        </div>
        <p className="gbc-fuente">
          Emisión, reparto, comisiones, plazo y castigos: leídos en la cadena, 27 de diciembre de 2026. Cambia cada día: si más
          gente hace staking, toca a menos.
        </p>
      </GuiaSeccion>

      {/* ── 8 ── */}
      <GuiaSeccion
        id="vender"
        n={8}
        color="amarillo"
        rotulo="Desde España"
        titulo="Comprar, mover y vender INJ desde España"
        enUnaLinea="Se compra con euros en plataformas con licencia; el cuidado está en la red que eliges al moverlo."
      >
        <div className="gbc-body">
          <p>
            Kraken y Bitvavo tienen mercado directo de INJ con euros, y Bit2Me también lo vende. Las tres operan con la licencia
            europea <Termino slug="mica">MiCA</Termino>. No necesitas usar Injective para tener INJ: eso solo hace falta para hacer
            staking por tu cuenta u operar en sus aplicaciones.
          </p>
          <h3 className="gbc-sub">Los dos INJ</h3>
          <p>
            Hay INJ en la red de Injective y hay INJ en Ethereum, que es el formato original. Valen lo mismo y un{" "}
            <Termino slug="bridge">puente</Termino> oficial cambia uno por otro. Pero si envías uno a un sitio que espera el otro,
            puede perderse.
          </p>
        </div>
        <PanelDatos color="amarillo" rotulo="Paso a paso" titulo="Mover INJ y venderlo sin perderlo">
          <ol className="inj-pasos gbc-pasteles">
            <li><h3>Elige la misma red en los dos lados</h3><p>En la retirada y en el ingreso tiene que poner lo mismo. Bitvavo, por ejemplo, llama a la suya «INJEVM».</p></li>
            <li><h3>Mira la forma de la dirección</h3><p>En Injective una misma cuenta se escribe de dos maneras: «inj1…» y «0x…». Que empiece por 0x no quiere decir que sea Ethereum.</p></li>
            <li><h3>Copia el memo si te lo dan</h3><p>Algunos exchanges usan una dirección para todos y te distinguen por un <Termino slug="memo">memo</Termino>. Sin él, tu ingreso puede quedarse en el aire.</p></li>
            <li><h3>Haz una prueba pequeña</h3><p>Retirar de Bitvavo cuesta 0,065 INJ, unos 0,31 €. Es un seguro barato antes de mover el resto.</p></li>
            <li><h3>Vende por euros y guarda el justificante</h3><p>Si tenías los INJ en staking, pide la salida 21 días antes. Apunta fecha, cantidad y precio.</p></li>
          </ol>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <h3 className="gbc-sub">Qué dices a Hacienda</h3>
          <ul>
            <li><strong>Las recompensas del staking</strong> son <Termino slug="rendimiento-del-capital-mobiliario">rendimiento del capital mobiliario</Termino>, por lo que valían en euros el día que las recibiste. Es el criterio de la consulta V1766-22.</li>
            <li><strong>Vender INJ por euros</strong> da una ganancia o una pérdida. Se descuentan primero los que compraste antes, el método <Termino slug="fifo">FIFO</Termino>.</li>
            <li><strong>Cambiar INJ por otra cripto</strong> también cuenta, aunque no veas un euro. Es una <Termino slug="permuta">permuta</Termino>.</li>
          </ul>
          <p>
            Entregar INJ en la recompra mensual y recibir otras monedas encaja en esa misma idea de permuta. No hemos encontrado
            una consulta de Hacienda que hable de ello.
          </p>
        </div>
        <p className="gbc-fuente">
          Mercados y retirada: datos públicos de cada plataforma, 27 de diciembre de 2026. Lo que tributa cada caso, con ejemplos,
          está en la guía de{" "}
          <Link href="/guias/fiscalidad-cripto-espana">fiscalidad de las criptomonedas en España</Link>.
        </p>
      </GuiaSeccion>

      {/* ── 9 ── */}
      <GuiaSeccion
        id="riesgos"
        n={9}
        color="coral"
        rotulo="Lo que puede salir mal"
        titulo="Los riesgos de Injective, con lo que ya ha pasado"
        enUnaLinea="Un robo de unos 4,9 millones de dólares, dos paradas de casi cuatro horas o más y un precio un 90 % por debajo de su récord."
      >
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Cuándo</th><th>Qué pasó</th><th>Qué enseña</th></tr></thead>
            <tbody>
              <tr><td><strong>Marzo de 2026</strong></td><td>Un investigador contó que en noviembre había avisado de un fallo que permitía vaciar cuentas ajenas. Se arregló, y no consta que nadie lo usara. Dice que le ofrecieron 50.000 dólares y no los cobró</td><td>Es su versión: el medio que lo publicó pidió respuesta a Injective y no la obtuvo</td></tr>
              <tr><td><strong>Julio de 2026</strong></td><td>Alguien coló <Termino slug="malware">código malicioso</Termino> en una herramienta oficial para programadores. Robaba claves de carteras</td><td>Injective dijo que no hubo afectados. El peligro estaba en las aplicaciones, no en la red</td></tr>
              <tr><td><strong>31 de agosto de 2026</strong></td><td>Un atacante sacó unos 4,9 millones de dólares de los mercados de opciones binarias. La red estuvo parada 3 horas y 42 minutos</td><td>Durante la parada nadie podía mover INJ ni cerrar posiciones</td></tr>
              <tr><td><strong>9 de noviembre de 2026</strong></td><td>Otra parada, de 4 horas y 24 minutos. No hemos encontrado una explicación oficial de la causa</td><td>Dos exchanges coreanos, Upbit y Bithumb, cortaron ingresos y retiradas</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body">
          <h3 className="gbc-sub">El robo de agosto, y cómo se contó</h3>
          <p>
            Injective lo presentó como una «actualización acelerada» y dijo que solo afectó a unas pocas aplicaciones, sin tocar la
            red ni los INJ en staking. Varios investigadores lo discuten: la pieza que falló, dicen, viene de fábrica con la red.
          </p>
          <p>
            Los 4,9 millones son su cálculo, no una cifra oficial; otro medio dio 2,8. No hemos encontrado un informe técnico completo ni un
            plan para devolver el dinero. Nueve días después, el código pasó a ser privado.
          </p>
          <h3 className="gbc-sub">Pocas manos</h3>
          <p>
            Con más de un tercio del peso se puede frenar la red. En Injective bastan <strong>cinco validadores</strong>, que suman
            un 37,9 %. Ocho pasan de la mitad. Y uno de los cinco es la propia fundación.
          </p>
        </div>
        <PanelDatos color="coral" rotulo="El reparto del staking" titulo="Cinco validadores pueden parar la red">
          <Barras filas={VALIDADORES} />
        </PanelDatos>
        <GuiaNota color="coral">
          <div className="gbc-nota-titulo">El riesgo que más cuesta: operar con dinero prestado</div>
          <div className="gbc-nota-cuerpo">
            <p>
              Injective está hecha para operar con apalancamiento, y ahí se pierde rápido. Con 10×, un movimiento del 10 % en contra
              borra tu garantía, y antes llega la <Termino slug="liquidacion">liquidación</Termino>. No es un exchange con
              licencia europea: no hay atención al cliente ni a quién reclamar.
            </p>
          </div>
        </GuiaNota>
        <p className="gbc-fuente">
          Paradas: hora de los bloques 181.027.006 y 191.016.663. Robo: CryptoSlate y otra prensa, septiembre de 2026.
          Investigador: Protos, 16 de marzo de 2026. Herramienta: Socket y Cointelegraph, julio de 2026. Validadores: leídos en la
          cadena, 27 de diciembre de 2026.
        </p>
        <DisclaimerRiesgo variante="general" />
      </GuiaSeccion>

      {/* ── 10 ── */}
      <GuiaSeccion
        id="preguntas"
        n={10}
        color="cielo"
        rotulo="Dudas sueltas"
        titulo="Preguntas frecuentes sobre Injective"
      >
        <div className="gbc-body inj-preguntas">
          <h3>¿Para qué sirve INJ?</h3>
          <p>Para pagar las comisiones de la red, hacer staking, votar los cambios y participar en la recompra mensual.</p>
          <h3>¿INJ es deflacionario?</h3>
          <p>Hoy no. En la última recompra se quemaron 8.850 INJ y en esos 28 días se crearon unos 347.000. El total sube.</p>
          <h3>¿Cuántos INJ habrá como máximo?</h3>
          <p>No hay máximo. El 27 de diciembre de 2026 había 124,2 millones en la red, y se creaban unos 4,5 millones más al año.</p>
          <h3>¿Tener INJ te da acciones de Injective Labs?</h3>
          <p>No. Tampoco cobras una parte de las comisiones por tenerlo. Solo las recibe quien entrega sus INJ en la recompra, y esos INJ se destruyen.</p>
          <h3>¿Puede volver a 48 €?</h3>
          <p>Nadie lo sabe. Con los INJ que hay hoy, ese precio supondría valer unos 6.000 millones de euros, diez veces más que ahora.</p>
          <h3>¿Injective e Injective Protocol son lo mismo?</h3>
          <p>Sí. «Injective Protocol» era el nombre de los primeros años, y algunas webs lo siguen usando.</p>
        </div>
      </GuiaSeccion>

      <GuiaAnuncio producto="cursos" estado={d.estado} />

      <section id="quiz" className="gbc-section">
        <div className="gbc-gc">
          <h2 className="sr-only">Quiz: comprueba lo que has aprendido sobre Injective</h2>
          {d.isRegistered ? <GuideInjectiveQuiz /> : <GuideQuizCuenta slug={SLUG} />}
        </div>
      </section>

      <GuiaFinal slug={SLUG}>
        <GuideInteractions {...d.interacciones} />
      </GuiaFinal>

      <Footer />
    </div>
  );
}
