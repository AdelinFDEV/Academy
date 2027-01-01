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
import GuidePancakeswapLiquidez from "./GuidePancakeswapLiquidez";
import GuidePancakeswapQuiz from "./GuidePancakeswapQuiz";
import "./pancakeswap.css";

/**
 * Guía «Qué es PancakeSwap» (27-12-2026).
 * Consulta objetivo: «qué es pancakeswap».
 *
 * Lo que tiene y las demás no: que desde el 18-11-2026 se llama Pancake y vive
 * en otra web; el resultado real de un año aportando liquidez en dos de sus
 * fondos, leído en los contratos; cuánto CAKE se crea y se quema; la votación
 * que ganó una sola cartera; y qué se puede hacer desde España.
 *
 * LO QUE CADUCA, y de dónde sale cada cifra (todo leído el 27-12-2026; el
 * detalle, en informes/guia-pancakeswap-hoja-de-datos.md):
 *  · Volumen, redes, fondos y comisiones de 30 días: DefiLlama.
 *  · Precio, puesto y monedas en circulación: CoinGecko.
 *  · Creación y quema: informe oficial de octubre y lectura propia del contrato
 *    en BNB Chain, siempre justo después de la quema semanal.
 *  · Reparto de comisiones: documentación y contratos. BNB Chain pasará al 88 %
 *    para quien aporta liquidez: entonces cambian el apartado 2 y su tabla.
 *  · Fondo de staking: web de Pancake y contrato. Acaba el 11-2-2027.
 *  · Lotería: contrato. Predicciones: DefiLlama y documentación.
 *  · CAKE con euros y retirada: API de Kraken, Bitvavo y Bit2Me.
 * Al revisarla se cambian también los casos de GuidePancakeswapLiquidez.
 */
export const metadata = metadatosGuia("pancakeswap", {
  alternates: { canonical: "/guias/pancakeswap" },
  title: "Qué es PancakeSwap (CAKE) y cómo funciona",
  description:
    "Qué es PancakeSwap, hoy llamado Pancake: comisiones de cada cambio, para qué sirve CAKE, quién decide y cuánto dejó un año real aportando liquidez.",
  openGraph: {
    title: "Qué es PancakeSwap (CAKE): comisiones, liquidez y quién manda",
    description:
      "El exchange descentralizado de BNB Chain, con cifras: qué cuesta un cambio, cuánto CAKE se quema y qué pasó de verdad en un fondo durante un año. Con calculadora y quiz.",
    type: "article",
  },
});

const SLUG = "pancakeswap";

const SECCIONES = [
  { id: "que-es", label: "Qué es" },
  { id: "como-funciona", label: "Cómo funciona" },
  { id: "volumen", label: "Redes y volumen" },
  { id: "cake", label: "La moneda CAKE" },
  { id: "votos", label: "Quién decide" },
  { id: "liquidez", label: "Aportar liquidez" },
  { id: "productos", label: "Perpetuos y juegos" },
  { id: "espana", label: "Desde España" },
  { id: "riesgos", label: "Riesgos" },
  { id: "preguntas", label: "Preguntas" },
  { id: "quiz", label: "Quiz" },
];

/** Miles de millones de dólares al mes (DefiLlama, 27-12-2026). El ancho es sobre octubre de 2025. */
const MESES = [
  { nombre: "Abril de 2025", nota: "Antes de la fiebre", cifra: "13,9", ancho: 12.6 },
  { nombre: "Junio de 2025", nota: "Con los puntos de Binance", cifra: "73,7", ancho: 66.9 },
  { nombre: "Octubre de 2025", nota: "El pico de esos dos años", cifra: "110,2", ancho: 100 },
  { nombre: "Junio de 2026", nota: "Un año después", cifra: "23,8", ancho: 21.6 },
  { nombre: "Noviembre de 2026", nota: "El último mes completo", cifra: "23,9", ancho: 21.7 },
];

export default async function GuiaPancakeSwap() {
  const d = await datosDeGuia(SLUG);

  return (
    <div className="gbc-wrap">
      <GuideBreadcrumbJsonLd slug={SLUG} />
      <SiteNav {...d.nav} />

      <header className="gbc-hero">
        <h1 className="gbc-hero-title">
          Qué es PancakeSwap:
          <br />
          <span className="gbc-hero-gold">el exchange sin cuenta de BNB Chain</span>
        </h1>
        <p className="gbc-respuesta">
          <strong>PancakeSwap es un exchange descentralizado: cambias una criptomoneda por otra desde tu cartera, sin
          abrir cuenta.</strong>{" "}
          El dinero lo ponen otros usuarios, que cobran una parte de cada comisión. Desde noviembre de 2026 se llama
          Pancake, y su moneda sigue siendo CAKE.
        </p>
        <p className="gbc-revisado">
          Revisada el <strong>27 de diciembre de 2026</strong> · 17.560 millones de dólares cambiados en 30 días · 1,43 €
          por CAKE
        </p>
      </header>

      <GuiaIndice slug={SLUG} secciones={SECCIONES} />

      {/* ── 1 ── */}
      <GuiaSeccion
        id="que-es"
        n={1}
        color="cielo"
        rotulo="Lo básico"
        titulo="Qué es PancakeSwap y quién está detrás"
        enUnaLinea="Un programa para cambiar criptomonedas sin intermediario, con un equipo anónimo y un lazo con Binance que nadie ha explicado del todo."
      >
        <div className="gbc-body">
          <p>
            PancakeSwap es un <Termino slug="dex">exchange descentralizado</Termino>. No guarda tu dinero ni te pide el
            DNI. Conectas tu <Termino slug="wallet">cartera</Termino>, eliges qué das y qué quieres, y un{" "}
            <Termino slug="smart-contract">contrato inteligente</Termino> hace el cambio en el momento.
          </p>
          <p>
            Nació en septiembre de 2020 en la red que hoy se llama <Link href="/guias/bnb">BNB Chain</Link>, donde operar
            cuesta mucho menos que en Ethereum. En los 30 días anteriores al 27 de diciembre de 2026 movió 17.560 millones de
            dólares. Solo dos exchanges descentralizados movieron más, según DefiLlama:{" "}
            <Link href="/guias/uniswap">Uniswap</Link> y Aero.
          </p>
          <h3 className="gbc-sub">PancakeSwap ahora se llama Pancake</h3>
          <p>
            El 18 de noviembre de 2026 el proyecto cambió de nombre y de dirección. La web es <strong>pancake.xyz</strong>;
            la antigua, pancakeswap.finance, te lleva a ella. La moneda no ha cambiado. No hay token nuevo, ni
            nada que migrar o reclamar. Si alguien te pide «pasar tu CAKE a la nueva versión», es una estafa.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/pancakeswap/cambio-de-nombre.webp">
          El anuncio oficial del 18 de noviembre de 2026. El conejo y el token son los mismos; cambian el nombre y la web.
        </GuiaCaptura>
        <div className="gbc-body">
          <h3 className="gbc-sub">Los cocineros anónimos</h3>
          <p>
            Su documentación presenta al equipo como «The Kitchen», la cocina, con una treintena de «Chefs» que firman
            con apodos. Esa página no da nombres ni una empresa responsable. Para ti significa algo muy concreto: si hay un
            problema, no sabes a quién reclamar.
          </p>
          <h3 className="gbc-sub">Qué relación tiene con Binance</h3>
          <p>
            Hay un hecho confirmado. En junio de 2022, Binance Labs, el brazo inversor de Binance, anunció que había
            comprado CAKE. No dijo cuánto. Esa firma se llama hoy YZi Labs.
          </p>
          <p>
            Y hay una acusación sin confirmar. En agosto de 2025, The Wall Street Journal publicó que
            empleados de Binance crearon PancakeSwap en 2020 y que seguía bajo su supervisión. Citaba a antiguos
            trabajadores, sin nombrarlos. Ni Binance ni PancakeSwap respondieron al periódico.
          </p>
        </div>
        <p className="gbc-fuente">
          Volumen: DefiLlama, 27 de diciembre de 2026; la lista deja aparte Kalshi, que es un mercado de predicciones.
          Nombre y equipo: blog y documentación de Pancake. Inversión: blog de Binance, 6 de junio de 2022. El reportaje,
          leído en su edición brasileña, InvestNews.
        </p>
      </GuiaSeccion>

      {/* ── 2 ── */}
      <GuiaSeccion
        id="como-funciona"
        n={2}
        color="lila"
        rotulo="Paso a paso"
        titulo="Cómo funciona PancakeSwap y cuánto cobra por un cambio"
        enUnaLinea="Cambias contra un fondo común de dos monedas; la comisión va del 0,01 al 1 %, y casi siempre la elige el sistema por ti."
      >
        <div className="gbc-body">
          <p>
            En un exchange como Kraken compras a otra persona que vende. Aquí no hay nadie al otro lado. Hay un{" "}
            <Termino slug="liquidity-pool">fondo de liquidez</Termino>: un contrato con dos monedas dentro, por ejemplo CAKE
            y BNB. Metes una, sacas la otra y una fórmula pone el precio. Ese sistema se llama{" "}
            <Termino slug="amm">AMM</Termino>, creador de mercado automático.
          </p>
          <p>
            Imagina una hucha con 100 manzanas y 100 naranjas. Cada vez que alguien se lleva manzanas, quedan menos y la
            siguiente cuesta más naranjas. Cuanto más grande es tu compra frente a la hucha, peor precio sacas. Es el{" "}
            <Termino slug="impacto-en-el-precio">impacto en el precio</Termino>, y la web te lo enseña antes de firmar.
          </p>
          <h3 className="gbc-sub">Las comisiones de cada versión</h3>
          <p>
            Conviven tres versiones. La v2 cobra siempre un 0,25 %. En la v3 cada fondo tiene una tarifa fija entre cuatro.
            En Infinity, la más nueva, la decide quien crea el fondo. La web busca la ruta más barata entre todas,
            así que normalmente no tienes que elegir.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Fondo, en BNB Chain</th><th>Comisión</th><th>Por cambiar 1.000&nbsp;€</th><th>Va a quien pone el dinero</th></tr></thead>
            <tbody>
              <tr><td><strong>v3, parejas muy movidas</strong></td><td>0,01&nbsp;%</td><td>0,10&nbsp;€</td><td>67&nbsp;%</td></tr>
              <tr><td><strong>v3, parejas grandes</strong></td><td>0,05&nbsp;%</td><td>0,50&nbsp;€</td><td>66&nbsp;%</td></tr>
              <tr><td><strong>v3, resto</strong></td><td>0,25&nbsp;%</td><td>2,50&nbsp;€</td><td>68&nbsp;%</td></tr>
              <tr><td><strong>v3, monedas raras</strong></td><td>1&nbsp;%</td><td>10&nbsp;€</td><td>68&nbsp;%</td></tr>
              <tr><td><strong>v2, todos</strong></td><td>0,25&nbsp;%</td><td>2,50&nbsp;€</td><td>68&nbsp;%</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body">
          <p>
            A la comisión se suma el <Termino slug="gas">gas</Termino>, lo que cobra la red, que en BNB Chain se paga en
            BNB. Sin algo de BNB en la cartera no puedes hacer nada.
          </p>
          <h3 className="gbc-sub">«The Flip»: el reparto está cambiando</h3>
          <p>
            Lo que no va a quien aporta el dinero se divide entre quemar CAKE y la tesorería. En octubre de 2026 se votó
            cambiarlo: un 88 % para quien aporta y un 12 % para el proyecto. A finales de año ya se aplicaba en Ethereum,
            Base, Arbitrum y otras seis redes. <strong>En BNB Chain, donde está casi todo, todavía no</strong>:
            será la última.
          </p>
        </div>
        <p className="gbc-fuente">
          Tarifas y reparto: documentación de Pancake y lectura de los contratos de BNB Chain, Base y Ethereum, 27 de
          diciembre de 2026. Los nombres de las filas son orientativos.
        </p>
      </GuiaSeccion>

      {/* ── 3 ── */}
      <GuiaSeccion
        id="volumen"
        n={3}
        color="menta"
        rotulo="El tamaño real"
        titulo="Dónde se usa PancakeSwap y cuánto queda del pico de 2025"
        enUnaLinea="Está en 11 redes, pero el 86 % del volumen pasa por BNB Chain, y hoy mueve una quinta parte que en octubre de 2025."
      >
        <div className="gbc-body">
          <p>
            La web anuncia 11 redes. El reparto es muy desigual. En 30 días, BNB Chain se llevó el 85,8 % del{" "}
            <Termino slug="volumen">volumen</Termino> y Base el 11,1 %. Solana, Arbitrum y Ethereum sumaron un 3 %. Dentro
            de BNB Chain, casi dos de cada tres dólares cambiados pasaron por aquí.
          </p>
          <p>
            En sus fondos había 1.550 millones de dólares, lo que se conoce como <Termino slug="tvl">TVL</Termino>. El máximo
            fue de 7.795 millones, el 3 de mayo de 2021.
          </p>
        </div>
        <PanelDatos color="menta" rotulo="Miles de millones de dólares al mes" titulo="El volumen subió ocho veces y volvió a bajar">
          <ul className="pcs-barras gbc-pasteles">
            {MESES.map((m) => (
              <li key={m.nombre}>
                <span className="pcs-barra-nombre">{m.nombre}<small>{m.nota}</small></span>
                <span className="pcs-barra" aria-hidden="true"><i style={{ width: `${m.ancho}%` }} /></span>
                <strong>{m.cifra}</strong>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <div className="gbc-body">
          <h3 className="gbc-sub">Qué parte vino de los puntos de Binance</h3>
          <p>
            Binance Alpha es un programa que reparte monedas nuevas entre quienes juntan puntos. En la primavera de 2025, una
            forma de juntarlos era comprar mucho en BNB Chain. La firma de análisis Galaxy escribió que el sistema
            parecía haber premiado el <Termino slug="wash-trading">wash trading</Termino>, que es negociar contigo mismo para
            inflar cifras.
          </p>
          <p>
            Binance quitó peso al volumen el 17 de junio y la actividad cayó a menos de la mitad de su pico. Pero PancakeSwap
            siguió alto hasta otoño, así que los puntos no lo explican todo. Nadie ha publicado qué parte era
            artificial.
          </p>
          <p>
            Lo que queda se ve en noviembre de 2026: 23.900 millones, un 78 % menos que en octubre de 2025. Sigue por encima
            de los 13.900 de abril de 2025, antes de la fiebre.
          </p>
        </div>
        <GuiaNota color="amarillo">
          <div className="gbc-nota-titulo">Dos cifras del proyecto que conviene leer con cuidado</div>
          <div className="gbc-nota-cuerpo">
            <p>
              <strong>«208 millones de usuarios».</strong> Lo dice el anuncio del cambio de nombre. Un mes después, su resumen
              anual habla de 101 millones. Una <Termino slug="blockchain">blockchain</Termino> cuenta direcciones, no
              personas, y cada uno puede tener cientos.
            </p>
            <p>
              <strong>«492.000 millones en octubre de 2025».</strong> DefiLlama cuenta 110.200 ese mes. No sabemos qué suma
              cada uno. Aquí usamos siempre la cifra de DefiLlama, que es la más baja.
            </p>
          </div>
        </GuiaNota>
        <p className="gbc-fuente">
          Volumen, redes y fondos: DefiLlama, 27 de diciembre de 2026. Usuarios y cifra de octubre: blog de Pancake. Binance
          Alpha: Galaxy Research, 30 de junio de 2025.
        </p>
      </GuiaSeccion>

      {/* ── 4 ── */}
      <GuiaSeccion
        id="cake"
        n={4}
        color="amarillo"
        rotulo="La moneda"
        titulo="Para qué sirve CAKE, cuánto se crea y cuánto se quema"
        enUnaLinea="CAKE sirve para votar, y cada mes se quema más de lo que se crea; eso no impidió que cayera un 96 % desde su máximo."
      >
        <div className="gbc-body">
          <p>
            CAKE es la moneda del proyecto. No la necesitas para usar PancakeSwap. Valía 1,43 € el 27 de diciembre de 2026,
            en el puesto 91 por <Termino slug="market-cap">capitalización</Termino>, con 496 millones de euros. Su máximo
            fue de 36,36 €, el 30 de abril de 2021.
          </p>
          <h3 className="gbc-sub">Qué puedes hacer con ella</h3>
        </div>
        <PanelDatos color="amarillo" rotulo="Hoy, no en 2021" titulo="Los tres usos que le quedan a CAKE">
          <ul className="pcs-fichas gbc-pasteles">
            <li>
              <span className="pcs-ficha-letra" aria-hidden="true">1</span>
              <h3>Votar</h3>
              <small>Un CAKE, un voto</small>
              <p>Cuenta el CAKE que tienes en la cartera el día de la votación, sin bloquearlo.</p>
            </li>
            <li>
              <span className="pcs-ficha-letra" aria-hidden="true">2</span>
              <h3>Entrar en ventas y juegos</h3>
              <small>CAKE.PAD y lotería</small>
              <p>Ventas de monedas nuevas y boletos. En las ventas, toda la comisión se quema.</p>
            </li>
            <li>
              <span className="pcs-ficha-letra" aria-hidden="true">3</span>
              <h3>Dejarla en staking</h3>
              <small>Con un tope pequeño</small>
              <p>Un fondo temporal que paga con otra moneda. No reparte las comisiones del exchange.</p>
            </li>
          </ul>
        </PanelDatos>
        <div className="gbc-body">
          <h3 className="gbc-sub">Se quema más de lo que se crea</h3>
          <p>
            Una parte de las comisiones se usa para comprar CAKE y destruirlo: es una{" "}
            <Termino slug="quema-de-tokens">quema de tokens</Termino>. A la vez se crea CAKE nuevo para premiar a quien
            aporta liquidez. En octubre de 2026 se crearon 674.316 y se quemaron 1.790.527. El saldo fue de 1,1 millones
            menos, un 0,34 % del total.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/pancakeswap/informe-quema-octubre.webp">
          El informe oficial de octubre de 2026: creados («minted»), quemados («burned») y la diferencia.
        </GuiaCaptura>
        <div className="gbc-body">
          <p>
            Lo comprobamos en el contrato de BNB Chain. En un año, las monedas que existen pasaron de 355,5 a 333,7
            millones: un 6,1 % menos. El máximo que puede existir también bajó. En enero de 2026 se votó dejarlo en 400
            millones, desde 450.
          </p>
          <p>
            Que haya menos monedas no hace subir el precio por sí solo. Un ejemplo: el informe de noviembre dice que quedan
            un 16 % menos que en el pico de oferta. El precio, mientras, sigue un 96 % por debajo de su máximo. Pesa mucho
            más cuánta gente quiere comprarla.
          </p>
          <h3 className="gbc-sub">¿Hay staking de CAKE?</h3>
          <p>
            Sí, pero no el que cuentan las guías antiguas. El <Termino slug="staking">staking</Termino> a plazo que
            repartía comisiones cerró en 2025. Quedan los «Syrup Pools». El 27 de diciembre de 2026 había uno abierto. Pagaba
            un 2,27 % anual en MAG7Xon, un token de <Link href="/guias/ondo">Ondo</Link> ligado a grandes tecnológicas y criptomonedas.
          </p>
          <p>
            Admite un máximo de 500 CAKE por cartera, unos 715 €. A ese ritmo ganarías unos 16 € en un año, y el fondo se
            acaba el 11 de febrero de 2027. El premio sube o baja con su propio precio.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/pancakeswap/fondo-de-staking.webp">
          El único fondo abierto el 27 de diciembre de 2026. La web dice «high APR, low risk»: un 2,27 % no es alto, y el
          riesgo está en el precio de CAKE.
        </GuiaCaptura>
        <p className="gbc-fuente">
          Precio y máximo: CoinGecko, 27 de diciembre de 2026. Quema: informes oficiales de octubre y noviembre. Oferta en BNB
          Chain: lectura propia del contrato tras las quemas del 22-12-2025 y el 21-12-2026. CoinGecko cuenta 348,3 millones
          en circulación, porque usa otro método.
        </p>
      </GuiaSeccion>

      <GuiaAnuncio producto="portfolio" variante="compacto" estado={d.estado} />

      {/* ── 5 ── */}
      <GuiaSeccion
        id="votos"
        n={5}
        color="lila"
        rotulo="El poder"
        titulo="Quién decide en PancakeSwap: la votación que ganó una cartera"
        enUnaLinea="Votan los dueños de CAKE, pero en octubre de 2026 una sola cartera puso el 70 % de los votos y decidió el resultado."
      >
        <div className="gbc-body">
          <p>
            Las decisiones se votan con CAKE. Sobre el papel es una <Termino slug="gobernanza">gobernanza</Termino>{" "}
            abierta. En la práctica hay tres límites: hacen falta 100.000 CAKE para presentar una propuesta, no se exige
            participación mínima y el equipo se reserva un derecho de veto.
          </p>
          <h3 className="gbc-sub">«The Flip», voto a voto</h3>
          <p>
            La votación del 21 al 24 de octubre de 2026 decidía el nuevo reparto de comisiones y un gran recorte del CAKE
            que se crea. Salió adelante con 3,04 millones a favor y 1,25 en contra. Votaron 43 carteras.
          </p>
          <p>
            Una de ellas puso 3,01 millones, el 70 % de todo lo votado. Sin ella, el «sí» habría tenido unos
            27.000 votos frente a 1,25 millones.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/pancakeswap/votacion-the-flip.webp">
          El resultado en Snapshot, la web donde se vota: aprobado con el 70,9 %. La lista de votos permite ver cuánto puso
          cada cartera.
        </GuiaCaptura>
        <div className="gbc-body">
          <p>
            En el foro del proyecto, un usuario acusó al equipo de estar detrás de esa cartera, por el rastro de sus fondos.
            Seguimos parte de ese rastro y los movimientos existen. Que lleven hasta el equipo es algo que
            no se puede demostrar con ellos. En el hilo no vimos respuesta oficial.
          </p>
          <h3 className="gbc-sub">El fin de veCAKE, en abril de 2025</h3>
          <p>
            Hasta entonces podías bloquear CAKE hasta cuatro años. A cambio recibías veCAKE, que daba más voto y una parte de
            las comisiones. Una votación lo eliminó en tres días. Una sola cartera sumó el 60 % de los votos.
          </p>
          <p>
            Todo el CAKE bloqueado quedó libre, uno por uno y sin penalización. Los que protestaron fueron
            proyectos construidos encima, como Cakepie, del grupo Magpie. Había reunido unos 13 millones de CAKE bloqueados y
            su negocio desaparecía. PancakeSwap ofreció hasta 1,5 millones de dólares en CAKE como compensación, y la
            comunidad de Magpie aceptó con el 98 % de los votos.
          </p>
          <p>
            ¿Tenías CAKE bloqueado y no volviste? El contrato antiguo aún guardaba 4,9 millones de CAKE el 27 de
            diciembre de 2026. La documentación explica cómo retirarlo. Entra desde la web oficial, nunca desde un
            mensaje que te ofrezca «rescatarlo».
          </p>
        </div>
        <p className="gbc-fuente">
          Votaciones: Snapshot de PancakeSwap, voto a voto. Reglas: documentación de Pancake. Cakepie y Magpie: prensa y
          la votación MIP 74 en Goverland; no comprobamos cómo terminó el pago.
        </p>
      </GuiaSeccion>

      {/* ── 6 ── */}
      <GuiaSeccion
        id="liquidez"
        n={6}
        color="menta"
        rotulo="Ganar con el fondo"
        titulo="Aportar liquidez en PancakeSwap: qué pasó de verdad en un año"
        enUnaLinea="Quien aporta cobra comisiones, pero sufre cuando los precios se separan: en un año real, un fondo perdió por 3 € y otro ganó por 37."
      >
        <div className="gbc-body">
          <p>
            Puedes ser tú quien ponga el dinero del fondo. Metes dos monedas a partes iguales y cobras una parte de cada
            cambio. El riesgo tiene nombre: <Termino slug="perdida-impermanente">pérdida impermanente</Termino>. Si una sube
            más que la otra, el fondo va vendiendo la que sube, y acabas con menos que si las hubieras guardado.
          </p>
          <h3 className="gbc-sub">Dos fondos reales, 1.000 € en cada uno</h3>
          <p>
            Leímos en los contratos qué pasó entre el 28 de diciembre de 2025 y el 27 de diciembre de 2026 en dos fondos v2.
            En ese año CAKE bajó un 10 % en euros, BNB un 39,5 % y el dólar digital USDT subió un 9,9 %.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Pusiste 1.000&nbsp;€ en</th><th>CAKE y BNB</th><th>CAKE y USDT</th></tr></thead>
            <tbody>
              <tr><td><strong>Si las hubieras guardado</strong></td><td>752,5&nbsp;€</td><td>999,5&nbsp;€</td></tr>
              <tr><td><strong>Pérdida impermanente</strong></td><td>−14,6&nbsp;€</td><td>−5&nbsp;€</td></tr>
              <tr><td><strong>Comisiones cobradas</strong></td><td>+11,6&nbsp;€</td><td>+42&nbsp;€</td></tr>
              <tr><td><strong>Lo que tienes en el fondo</strong></td><td>749,5&nbsp;€</td><td>1.036,5&nbsp;€</td></tr>
              <tr><td><strong>Frente a guardarlas</strong></td><td>3&nbsp;€ peor</td><td>37&nbsp;€ mejor</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body">
          <p>
            Dos lecciones. La primera: en el fondo de CAKE y BNB perdiste 250 €, y casi todo fue porque las monedas
            bajaron. Aportar liquidez no protege de eso. La segunda: las comisiones de un año entero fueron del 1,6 % en uno y
            del 4,2 % en otro. Muy lejos de los porcentajes de dos cifras que se anuncian.
          </p>
        </div>

        <Practica titulo="¿Te habría compensado el fondo?">
          <GuidePancakeswapLiquidez />
        </Practica>

        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            El tercer caso de la calculadora enseña el lado feo de acertar. Si una moneda se multiplica por cuatro y la otra
            no se mueve, guardarlas te deja 2.500 €. En el fondo, sin comisiones, tienes 2.000: un 20 % menos.
          </p>
          <h3 className="gbc-sub">Los fondos v3 y el porcentaje de la web</h3>
          <p>
            En la v3 eliges entre qué precios trabaja tu dinero. Es <Termino slug="liquidez-concentrada">liquidez
            concentrada</Termino>: cobras más mientras el precio está dentro, y nada cuando se sale. La pérdida también llega
            antes. Exige vigilarlo.
          </p>
          <p>
            La web ordena los fondos por su rendimiento. El 27 de diciembre iba del 0,33 % de dos monedas estables al 92 % de
            una casi desconocida. Ese número no descuenta la pérdida impermanente. Tampoco dice qué valdrá la moneda
            cuando salgas. Un 92 % suele avisar de un riesgo, no de una oportunidad.
          </p>
        </div>
        <p className="gbc-fuente">
          Reservas y participaciones: contratos de los fondos v2 en BNB Chain, por lectura propia. CAKE en euros: CoinGecko.
          BNB y USDT, al precio del propio fondo. El de CAKE y USDT es pequeño: unos 700.000 €.
        </p>
      </GuiaSeccion>

      {/* ── 7 ── */}
      <GuiaSeccion
        id="productos"
        n={7}
        color="cielo"
        rotulo="Lo demás del menú"
        titulo="Perpetuos, predicciones y lotería: qué sigue abierto"
        enUnaLinea="Los tres funcionan, pero son apuestas de corto plazo con comisión, y la lotería está casi vacía."
      >
        <div className="gbc-body">
          <h3 className="gbc-sub">Perpetuos con hasta 200 veces tu dinero</h3>
          <p>
            Un <Termino slug="contrato-perpetuo">contrato perpetuo</Termino> es una apuesta sobre el precio sin fecha de
            fin. Se puede hacer con <Termino slug="apalancamiento">apalancamiento</Termino>, es decir, con más dinero del que
            pones. Pancake los relanzó en 2026 usando el sistema de otra plataforma, Aster. Llegan hasta 200× en bitcoin.
          </p>
          <p>
            Las cuentas salen caras. Pones 100 € con 50×: manejas 5.000 €. Aster cobra un 0,04 % y Pancake un 0,03 %, al
            entrar y al salir. Son 7 € en total, el 7 % de lo que pusiste. Y con 200×, un movimiento del 0,5 % en
            contra basta para perderlo todo.
          </p>
          <h3 className="gbc-sub">Predicciones de cinco minutos</h3>
          <p>
            Eliges si BNB, bitcoin o ether estará más alto o más bajo al cabo de cinco minutos. Los que aciertan se reparten el
            bote, menos un 3 %. Si el precio queda igual, se lo queda todo la casa. Con dos bandos iguales, de cada 100 €
            jugados pierdes 3 de media.
          </p>
          <h3 className="gbc-sub">La lotería</h3>
          <p>
            Un boleto cuesta unos 5 dólares en CAKE. La ronda 2.213, la última registrada en el contrato al revisar esta
            guía, vendió 10 boletos. Tenía un bote de unos 157 CAKE, unos 225 €.
          </p>
        </div>
        <PanelDatos color="cielo" rotulo="Para no buscarlo" titulo="Lo que ya no existe o está parado">
          <ul className="pcs-fichas gbc-pasteles">
            <li>
              <h3>Staking a plazo</h3>
              <small>Cerrado en 2025</small>
              <p>Con veCAKE y el reparto de comisiones. Solo queda la retirada.</p>
            </li>
            <li>
              <h3>Mercado de NFT</h3>
              <small>Archivado</small>
              <p>La documentación lo guarda entre los productos antiguos, junto a Pottery y las opciones.</p>
            </li>
            <li>
              <h3>Predicción de CAKE</h3>
              <small>En pausa</small>
              <p>También están parados los mercados de predicción de Arbitrum y zkSync.</p>
            </li>
          </ul>
        </PanelDatos>
        <p className="gbc-fuente">
          Tarifas, reglas y productos archivados: documentación de Pancake. Lotería: contrato en BNB Chain, rondas 2.211 a
          2.213, del 20 al 23 de diciembre de 2026.
        </p>
      </GuiaSeccion>

      {/* ── 8 ── */}
      <GuiaSeccion
        id="espana"
        n={8}
        color="amarillo"
        rotulo="Desde España"
        titulo="Cómo usar PancakeSwap desde España y qué declarar"
        enUnaLinea="CAKE se compra con euros en Kraken y Bitvavo; en PancakeSwap cada cambio entre criptomonedas cuenta para Hacienda."
      >
        <div className="gbc-body">
          <p>
            PancakeSwap cambia unas criptomonedas por otras. Para llegar con euros, lo habitual es comprar antes en
            una plataforma autorizada en Europa. El 27 de diciembre de 2026, CAKE se compraba con euros en Kraken y Bitvavo. En los
            mercados de Bit2Me no aparecía.
          </p>
        </div>
        <PanelDatos color="amarillo" rotulo="En orden" titulo="Cinco pasos para no perder dinero por un despiste">
          <ol className="pcs-pasos gbc-pasteles">
            <li>
              <h3>Compra también un poco de BNB</h3>
              <p>Es lo que paga el gas en BNB Chain. Con CAKE solo, te quedas sin poder moverlo.</p>
            </li>
            <li>
              <h3>Retira por la red correcta</h3>
              <p>Bitvavo saca CAKE solo por BNB Chain y cobra 0,28 CAKE, unos 0,40 €. Tu cartera debe tener esa red.</p>
            </li>
            <li>
              <h3>Escribe la dirección a mano</h3>
              <p>Es pancake.xyz. Guárdala en favoritos y no entres por un anuncio del buscador.</p>
            </li>
            <li>
              <h3>Comprueba la moneda, no el nombre</h3>
              <p>Cualquiera puede crear una moneda llamada CAKE. Lo que no se copia es la dirección de su contrato.</p>
            </li>
            <li>
              <h3>Prueba con poco y limita el permiso</h3>
              <p>Al firmar, autoriza solo la cantidad que vas a cambiar, no una cifra ilimitada.</p>
            </li>
          </ol>
        </PanelDatos>
        <GuiaNota color="menta">
          <div className="gbc-nota-titulo">La dirección de CAKE en BNB Chain</div>
          <div className="gbc-nota-cuerpo">
            <p style={{ overflowWrap: "anywhere" }}>0x0E09FaBB73Bd3Ade0a17ECC321fD13a19e81cE82</p>
            <p>
              En cada red es distinta. El anuncio del cambio de nombre publicó otra, que empieza por 0x1526: es la de Ethereum
              y no existe en BNB Chain. Compárala siempre en un{" "}
              <Termino slug="explorador-de-bloques">explorador de bloques</Termino>.
            </p>
          </div>
        </GuiaNota>
        <div className="gbc-body" style={{ marginTop: 20 }}>
          <h3 className="gbc-sub">Lo que mira Hacienda</h3>
          <p>
            Cambiar una criptomoneda por otra es una <Termino slug="permuta">permuta</Termino>, y tributa aunque no toques un
            euro. Compraste CAKE por 1.000 € y lo cambias por BNB cuando vale 1.300: tienes 300 € de ganancia. Si
            compraste en varias veces, se venden primero las más antiguas, el método <Termino slug="fifo">FIFO</Termino>.
          </p>
          <p>
            El staking tiene otro trato. Según la consulta V1766-22, lo que cobras es{" "}
            <Termino slug="rendimiento-del-capital-mobiliario">rendimiento del capital mobiliario</Termino>, por su valor en
            euros el día que lo recibes. Hacienda aplicó lo mismo a lo que rendía un fondo de liquidez en la V0648-24, pero
            dejó sin resolver si entrar y salir del fondo es una permuta.
          </p>
          <p>
            Los tramos y los modelos están en la guía de{" "}
            <Link href="/guias/fiscalidad-cripto-espana">fiscalidad de las criptomonedas en España</Link>. Guarda el
            identificador de cada operación: PancakeSwap no te manda ningún resumen.
          </p>
          <h3 className="gbc-sub">Lo que está bloqueado aquí</h3>
          <p>
            España figura entre los países vetados para dos familias de <Termino slug="accion-tokenizada">acciones
            tokenizadas</Termino> que se venden en la web, las bStocks y las rStocks. En los perpetuos no aparece en la lista de
            países prohibidos. Eso no quiere decir que un supervisor los haya autorizado.
          </p>
        </div>
        <p className="gbc-fuente">
          Mercados y retirada: API de Kraken, Bitvavo y Bit2Me, 27 de diciembre de 2026. Países: documentación de Pancake.
          Contratos: BNB Chain y CoinGecko.
        </p>
      </GuiaSeccion>

      {/* ── 9 ── */}
      <GuiaSeccion
        id="riesgos"
        n={9}
        color="coral"
        rotulo="Lo que puede salir mal"
        titulo="Los riesgos de PancakeSwap: webs falsas, permisos y monedas trampa"
        enUnaLinea="Lo que más dinero cuesta no es un fallo del programa: son las copias de la web, las firmas a ciegas y las monedas que compras."
      >
        <div className="gbc-body">
          <h3 className="gbc-sub">Webs falsas, y una vez también la verdadera</h3>
          <p>
            El cambio de nombre es un regalo para los estafadores: ahora hay dos direcciones que suenan bien y muchas más que
            lo parecen. Es <Termino slug="phishing">phishing</Termino> de manual.
          </p>
          <p>
            Escribir bien la dirección ayuda, pero no lo cubre todo. El 15 de marzo de 2021 alguien entró en la cuenta de
            GoDaddy donde estaba registrado el dominio. Mientras duró el ataque, la web auténtica llevó a una copia que
            pedía la <Termino slug="seed-phrase">frase semilla</Termino>. No encontramos una cifra oficial de pérdidas.
            Ninguna web necesita esa frase para funcionar. Nunca.
          </p>
          <p>
            En octubre de 2025 le tocó a su cuenta china de X. La robaron y anunciaron una moneda falsa, «Mr. Pancake». Un
            mensaje de la cuenta oficial tampoco es una garantía.
          </p>
          <h3 className="gbc-sub">El permiso que firmas y olvidas</h3>
          <p>
            Antes del primer cambio firmas una <Termino slug="aprobacion-de-token">aprobación de token</Termino>: dejas que un
            contrato mueva esa moneda de tu cartera. En una web falsa, esa firma vacía la cuenta sin pedirte la clave. Revisa
            de vez en cuando qué permisos tienes abiertos y retira los que no uses.
          </p>
          <h3 className="gbc-sub">Monedas trampa</h3>
          <p>
            Cualquiera puede crear una moneda y abrirle un fondo. Nadie la revisa. En junio de 2026 vaciaron el fondo de dos
            monedas poco conocidas, OLPC y LABUBU, por 1,1 millones de dólares, según la firma de seguridad PeckShield.
            PancakeSwap dijo que sus contratos no estaban afectados. A quien tenía dinero en ese fondo le dio igual.
          </p>
          <h3 className="gbc-sub">Quién tiene las llaves</h3>
          <p>
            Los contratos principales dependen de tres carteras <Termino slug="multifirma">multifirma</Termino>. En las tres
            hacen falta tres firmas de siete, y las siete llaves son las mismas. Son direcciones sin nombre.
          </p>
          <p>
            ¿Qué pueden hacer? Subir la parte de la comisión que se queda el proyecto en la v3, con un tope del 40 %. En
            Infinity pueden parar los cambios y los ingresos, pero no la retirada de tu dinero. Con lo que
            leímos no podemos descartar otros poderes en otros contratos.
          </p>
          <h3 className="gbc-sub">El precio de CAKE</h3>
          <p>
            Cayó un 96 % desde 2021. 1.000 € invertidos en el máximo serían hoy unos 39 €. La quema no lo evitó.
          </p>
        </div>
        <DisclaimerRiesgo variante="general" />
        <p className="gbc-fuente">
          2021: The Record. Cuenta de X: Decrypt, 8 de octubre de 2025. OLPC y LABUBU: prensa, con datos de PeckShield. Llaves y
          poderes: contratos en BNB Chain y código publicado por PancakeSwap.
        </p>
      </GuiaSeccion>

      {/* ── 10 ── */}
      <GuiaSeccion
        id="preguntas"
        n={10}
        color="cielo"
        rotulo="Dudas rápidas"
        titulo="Preguntas frecuentes sobre PancakeSwap"
      >
        <div className="gbc-body pcs-preguntas">
          <h3>¿PancakeSwap es de Binance?</h3>
          <p>
            Oficialmente no. Binance Labs compró CAKE en 2022, y eso está confirmado. The Wall Street Journal publicó en 2025
            que empleados de Binance lo crearon, citando a antiguos trabajadores. Ninguna de las dos partes contestó.
          </p>
          <h3>¿Tengo que cambiar mi CAKE por el nombre nuevo?</h3>
          <p>
            No. PancakeSwap pasó a llamarse Pancake, pero la moneda y los contratos son los mismos. No hay migración ni
            reclamación.
          </p>
          <h3>¿Es seguro PancakeSwap?</h3>
          <p>
            Sus contratos llevan funcionando desde 2020, tienen auditorías publicadas y hay hasta un millón de dólares para
            quien avise de un fallo grave. Nada de eso te protege de una web falsa, de una moneda trampa o de
            una firma equivocada.
          </p>
          <h3>¿Qué diferencia hay entre PancakeSwap y Uniswap?</h3>
          <p>
            Hacen lo mismo y con una fórmula parecida. Uniswap mueve más y nació en Ethereum. PancakeSwap vive sobre todo en BNB
            Chain, y añade lotería, predicciones y perpetuos.
          </p>
          <h3>¿Cuánto cuesta usarlo?</h3>
          <p>
            Entre 0,10 y 10 € por cada 1.000 € cambiados en los fondos v2 y v3, más el gas. A eso súmale lo que pierdes por el
            impacto en el precio si el fondo es pequeño.
          </p>
          <h3>¿Puedo recuperar el dinero si me equivoco?</h3>
          <p>
            No. Nadie puede deshacer un cambio ni una transferencia. Por eso el primer movimiento debe ser pequeño.
          </p>
        </div>
      </GuiaSeccion>

      <GuiaAnuncio producto="cursos" estado={d.estado} />

      <section id="quiz" className="gbc-section">
        <div className="gbc-gc">
          <h2 className="sr-only">Comprueba lo que sabes de PancakeSwap</h2>
          {d.isRegistered ? <GuidePancakeswapQuiz /> : <GuideQuizCuenta slug={SLUG} />}
        </div>
      </section>

      <GuiaFinal slug={SLUG}>
        <GuideInteractions {...d.interacciones} />
      </GuiaFinal>
      <Footer />
    </div>
  );
}
