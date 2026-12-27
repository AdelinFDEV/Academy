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
import GuideMantleTesoreria from "./GuideMantleTesoreria";
import GuideMantleQuiz from "./GuideMantleQuiz";
import "./mantle.css";

/**
 * Guía «Qué es Mantle (MNT)» (27-12-2026).
 * Consulta objetivo: «mantle mnt» («qué es mantle network» va en la respuesta y en
 * el primer H2). «Mantle» a secas es ambigua: el manto de la Tierra también sale.
 *
 * Lo que tiene y las demás no: la tesorería con y sin su propia moneda, con
 * calculadora; quién decide de verdad en las votaciones; el nivel «Stage 0» y
 * que no hay plazo de aviso para salir; lo que ingresa la red; y qué se sabe, y
 * qué no, de la caída de diciembre de 2026.
 *
 * LO QUE CADUCA, y de dónde sale cada cifra (todo leído el 27-12-2026; el
 * detalle, en informes/guia-mantle-hoja-de-datos.md):
 *  · Precio, puesto, circulación y series: CoinGecko.
 *  · Tesorería: panel de mantle.xyz y libro de treasurymonitor.mantle.xyz.
 *    DefiLlama da menos porque no ve lo que está en custodia.
 *  · Nivel, pruebas, dinero asegurado y permisos: ETHBEAT (antes L2BEAT).
 *  · Las 12 horas de salida, la cartera de 2.900 millones de MNT y el máximo de
 *    emisión: contratos, leídos en Ethereum.
 *  · Dinero en aplicaciones, ingresos y MNT en carteras de Bybit: DefiLlama.
 *  · Usuarios y trimestres: informe de Blockworks del tercer trimestre de 2026,
 *    pagado por una empresa del entorno de Mantle.
 *  · Votaciones: Snapshot, espacio bitdao.eth.
 *  · Kraken, Bitvavo, Bit2Me y Bybit EU: API pública y ayuda de cada una.
 * Al revisarla se cambian también las cuatro constantes de GuideMantleTesoreria.
 */
export const metadata = metadatosGuia("mantle", {
  alternates: { canonical: "/guias/mantle" },
  title: "Qué es Mantle (MNT): red, tesorería y riesgos",
  description:
    "Qué es Mantle (MNT), la capa 2 de Ethereum ligada a Bybit: cómo funciona, qué hay en su tesorería sin contar su moneda, quién manda y qué riesgos tiene.",
  openGraph: {
    title: "Qué es Mantle (MNT): la red, su tesorería y su relación con Bybit",
    description:
      "Mil millones en la caja, y más de la mitad en su propia moneda. Qué respalda a MNT, quién decide y qué se sabe de su caída. Con calculadora y quiz.",
    type: "article",
  },
});

const SLUG = "mantle";

const SECCIONES = [
  { id: "que-es", label: "Qué es" },
  { id: "como-funciona", label: "Cómo funciona" },
  { id: "bybit", label: "Mantle y Bybit" },
  { id: "uso", label: "Para qué se usa" },
  { id: "tesoreria", label: "La tesorería" },
  { id: "token", label: "El token MNT" },
  { id: "caida", label: "Por qué ha caído" },
  { id: "espana", label: "Desde España" },
  { id: "riesgos", label: "Riesgos" },
  { id: "preguntas", label: "Preguntas" },
  { id: "quiz", label: "Quiz" },
];

/** Millones de dólares en aplicaciones (DefiLlama, 27-12-2026). El ancho es sobre Base. */
const REDES = [
  { nombre: "Base", cifra: "4.197 M$", ancho: 100 },
  { nombre: "Arbitrum", cifra: "1.104 M$", ancho: 26.3 },
  { nombre: "Polygon", cifra: "598 M$", ancho: 14.2 },
  { nombre: "OP Mainnet", cifra: "392 M$", ancho: 9.3 },
  { nombre: "Mantle", cifra: "52 M$", ancho: 1.2 },
  { nombre: "Starknet", cifra: "37 M$", ancho: 0.9 },
];

/** Tesorería en millones de dólares (panel de mantle.xyz, 27-12-2026). El ancho es sobre MNT. */
const TESORERIA = [
  { nombre: "MNT", nota: "Su propia moneda · 56,8\u00a0%", cifra: "587,0 M$", ancho: 100 },
  { nombre: "Ether", nota: "18,1\u00a0%", cifra: "186,9 M$", ancho: 31.8 },
  { nombre: "Bitcoin", nota: "14,1\u00a0%", cifra: "146,1 M$", ancho: 24.9 },
  { nombre: "Dólares digitales", nota: "10,5\u00a0%", cifra: "108,8 M$", ancho: 18.5 },
  { nombre: "Lo demás", nota: "0,4\u00a0%", cifra: "4,1 M$", ancho: 0.7 },
];

export default async function GuiaMantle() {
  const d = await datosDeGuia(SLUG);

  return (
    <div className="gbc-wrap">
      <GuideBreadcrumbJsonLd slug={SLUG} />
      <SiteNav {...d.nav} />

      <header className="gbc-hero">
        <h1 className="gbc-hero-title">
          Qué es Mantle (MNT):
          <br />
          <span className="gbc-hero-gold">una red pequeña con una caja enorme</span>
        </h1>
        <p className="gbc-respuesta">
          <strong>Mantle Network es una red que funciona encima de Ethereum para operar más barato, y MNT es su
          moneda.</strong>{" "}
          Nació ligada al exchange Bybit. Su tesorería dice tener 1.033 millones de dólares, pero más de la mitad son sus
          propios tokens, y tener MNT no te da derecho a una parte.
        </p>
        <p className="gbc-revisado">
          Revisada el <strong>27 de diciembre de 2026</strong> · 0,179 € por MNT · puesto 84 · un 46,9&nbsp;% menos que hace 30 días
        </p>
      </header>

      <GuiaIndice slug={SLUG} secciones={SECCIONES} />

      {/* ── 1 ── */}
      <GuiaSeccion
        id="que-es"
        n={1}
        color="cielo"
        rotulo="Lo básico"
        titulo="Qué es Mantle Network y quién está detrás"
        enUnaLinea="Una red barata sobre Ethereum y un fondo común muy grande, los dos bajo la misma moneda y herederos de un proyecto de Bybit."
      >
        <div className="gbc-body">
          <p>
            Mantle es una <Termino slug="capa-2">capa 2</Termino>: una red que hace las operaciones por su cuenta y deja el
            registro en <Link href="/guias/ethereum">Ethereum</Link>. Así cada movimiento cuesta menos de un céntimo. En el
            tercer trimestre de 2026, la comisión habitual era de 0,0027 dólares.
          </p>
          <p>
            Bajo el nombre de Mantle hay en realidad dos cosas. Una es la red. La otra es una{" "}
            <Termino slug="tesoreria">tesorería</Termino>, un fondo común que se decide votando con MNT. La segunda es mucho
            más grande que la primera, y es lo que hace distinto a este proyecto.
          </p>
          <h3 className="gbc-sub">De BitDAO a Mantle</h3>
          <p>
            Todo empezó en 2021 con BitDAO, una <Termino slug="dao">DAO</Termino> apoyada por Bybit. Una DAO es una
            organización que toma sus decisiones con votos de quienes tienen su token. El suyo se llamaba BIT, y Bybit se
            comprometió a aportar fondos durante años.
          </p>
          <p>
            En mayo de 2023 sus miembros votaron juntarlo todo en una sola marca y un solo token. BIT se cambió por MNT, uno
            por uno. En junio votaron además no convertir 3.000 millones de BIT de la tesorería. El total bajó así de 9.219 a
            6.219 millones de tokens, y ahí sigue.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/mantle/foro-mip23.webp">
          La propuesta MIP-23, aprobada en junio de 2023: 3.000 millones de BIT («3bln») se quedaron sin convertir.
        </GuiaCaptura>
        <p className="gbc-fuente">
          Historia: propuestas BIP-20, BIP-21, MIP-22 y MIP-23, en el foro de Mantle. Comisión: informe de Blockworks del tercer
          trimestre de 2026, pagado por una empresa del entorno de Mantle. Precio y puesto: CoinGecko, 27 de diciembre de 2026.
        </p>
      </GuiaSeccion>

      {/* ── 2 ── */}
      <GuiaSeccion
        id="como-funciona"
        n={2}
        color="lila"
        rotulo="Por dentro"
        titulo="Cómo funciona Mantle, y quién puede cambiarla"
        enUnaLinea="Las cuentas se comprueban en Ethereum con pruebas matemáticas, pero seis firmas pueden cambiar las reglas sin avisar."
      >
        <div className="gbc-body">
          <p>
            Mantle es un <Termino slug="rollup">rollup</Termino>: agrupa muchas operaciones y las manda juntas a Ethereum. El
            recorrido tiene tres pasos.
          </p>
        </div>
        <PanelDatos color="lila" rotulo="De tu clic a Ethereum" titulo="Tres pasos, y cada uno con su plazo">
          <ul className="mnt-fichas gbc-pasteles">
            <li>
              <span className="mnt-ficha-letra" aria-hidden="true">1</span>
              <h3>Se ordena</h3>
              <small>Unos segundos</small>
              <p>Una sola máquina, el <Termino slug="secuenciador">secuenciador</Termino>, pone tu operación en la fila. Tú ya la ves hecha.</p>
            </li>
            <li>
              <span className="mnt-ficha-letra" aria-hidden="true">2</span>
              <h3>Se demuestra</h3>
              <small>Más o menos cada hora</small>
              <p>Una <Termino slug="prueba-de-conocimiento-cero">prueba de conocimiento cero</Termino> le demuestra a Ethereum que las cuentas están bien hechas.</p>
            </li>
            <li>
              <span className="mnt-ficha-letra" aria-hidden="true">3</span>
              <h3>Se cierra</h3>
              <small>12 horas después</small>
              <p>Pasado ese plazo, quien quería sacar su dinero a Ethereum ya puede recogerlo.</p>
            </li>
          </ul>
        </PanelDatos>
        <div className="gbc-body">
          <p>
            Muchas páginas en español todavía cuentan otra red. Hasta septiembre de 2025 las cuentas se daban por buenas salvo
            que alguien las discutiera, y los datos se guardaban en un servicio aparte. Desde abril de 2026 esos datos van
            enteros a Ethereum. Las dos cosas son mejoras de verdad.
          </p>
          <h3 className="gbc-sub">El punto débil: quién tiene las llaves</h3>
          <p>
            ETHBEAT, que hasta hace poco se llamaba L2BEAT, vigila las redes de este tipo. A Mantle le da el nivel más bajo,
            «Stage 0». Ese nivel mide cuánto depende la red de su equipo, no si es segura. Dos de sus cinco riesgos están en
            rojo:
          </p>
          <ul>
            <li><strong>No hay plazo para salir.</strong> El contrato es <Termino slug="contrato-actualizable">actualizable</Termino> al momento. Lo cambia una <Termino slug="multifirma">multifirma</Termino> con seis firmas de catorce, sin espera.</li>
            <li><strong>Si falla quien publica, no se retira.</strong> Solo una dirección autorizada puede publicar el estado de la red en Ethereum. Si se para, las retiradas esperan.</li>
          </ul>
          <p>
            Otro grupo, con tres firmas de siete, puede pausar las retiradas. En su contra: cualquier fallo o engaño en esas
            llaves afecta a todos. A su favor: permite reaccionar rápido ante un robo.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/mantle/l2beat-riesgos.webp">
          La ficha de Mantle en ETHBEAT: «Stage 0», y en rojo el plazo de salida («Exit window») y el fallo de quien publica
          («Proposer failure»).
        </GuiaCaptura>
        <p className="gbc-fuente">
          Nivel, pruebas, datos y permisos: ETHBEAT, 27 de diciembre de 2026. Las 12 horas y la frecuencia de publicación:
          contrato de Mantle en Ethereum, leído ese día.
        </p>
      </GuiaSeccion>

      {/* ── 3 ── */}
      <GuiaSeccion
        id="bybit"
        n={3}
        color="amarillo"
        rotulo="La relación que lo explica todo"
        titulo="Mantle y Bybit: cuánto se necesitan"
        enUnaLinea="Mantle no es Bybit, pero buena parte de la utilidad de MNT, y cerca de un tercio de lo que circula, está en ese exchange."
      >
        <div className="gbc-body">
          <p>
            Bybit es un <Termino slug="exchange">exchange</Termino> grande: DefiLlama ve en sus carteras unos 12.700 millones de
            dólares. Sobre el papel, Mantle va por libre y se gobierna con votos. En la práctica, los lazos son estos:
          </p>
          <ul>
            <li><strong>El dinero de origen.</strong> En 2023 se acordó que Bybit aportaría 2.700 millones de BIT en 48 meses. Un mes después se votó adelantar todo lo pendiente.</li>
            <li><strong>Las personas.</strong> En agosto de 2025 Mantle nombró asesoras a dos directivas de Bybit: Helen Liu y Emily Bao.</li>
            <li><strong>El descuento.</strong> Pagar con MNT rebaja un 25&nbsp;% la comisión al contado y un 10&nbsp;% la de futuros en Bybit.</li>
            <li><strong>Los tokens.</strong> En las carteras que DefiLlama atribuye a Bybit había 1.085 millones de MNT el 27 de diciembre de 2026. Es el 33&nbsp;% de lo que circula, sumando clientes y empresa.</li>
          </ul>
          <p>
            Ese día Bybit movió cerca del 23&nbsp;% del <Termino slug="volumen">volumen</Termino> de MNT que recoge CoinGecko. Era el
            primero de la lista. ¿Y si se rompiera el vínculo? Nadie lo ha explicado. En agosto de 2026 un
            miembro lo preguntó en el foro de Mantle, y no hemos visto respuesta del equipo. MNT perdería su uso más claro
            fuera de la red.
          </p>
          <h3 className="gbc-sub">El robo de febrero de 2025</h3>
          <p>
            El 21 de febrero de 2025 robaron a Bybit unos 1.460 millones de dólares de una{" "}
            <Termino slug="cold-wallet">cartera fría</Termino>. El FBI señaló a Corea del Norte. No fue un fallo de la red
            Mantle, pero entre lo robado había dos tokens de su familia:
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Lo que se llevaron</th><th>Valor ese día</th><th>Qué pasó después</th></tr></thead>
            <tbody>
              <tr><td><strong>15.000 cmETH</strong></td><td>44 millones de dólares</td><td>Recuperados. Retirarlos exigía esperar 8 horas, y el equipo pausó el contrato a tiempo</td></tr>
              <tr><td><strong>8.000 mETH</strong></td><td>23 millones de dólares</td><td>No se recuperaron: el ladrón los cambió por ether</td></tr>
              <tr><td><strong>El resto, ether y stETH</strong></td><td>Unos 1.390 millones de dólares</td><td>Bybit repuso el dinero de sus clientes en tres días. En agosto de 2026 decía haber recuperado 48 millones y tener otros 30 congelados</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">
          Aportaciones: propuestas BIP-20 y BIP-21. Descuentos: ayuda de Bybit. Carteras: DefiLlama. Robo: cronología de Bybit y
          aviso del FBI del 26 de febrero de 2025; los cmETH, The Block; lo recuperado en 2026, FinanceFeeds citando a Bybit.
        </p>
      </GuiaSeccion>

      {/* ── 4 ── */}
      <GuiaSeccion
        id="uso"
        n={4}
        color="menta"
        rotulo="El uso real"
        titulo="Para qué se usa Mantle hoy, con cifras"
        enUnaLinea="Hay dinero aparcado, pero poca actividad: 52 millones de dólares en aplicaciones y unos 400 dólares de ingresos al día."
      >
        <div className="gbc-body">
          <p>
            Mantle se presenta como la red para llevar activos financieros a internet: acciones, fondos y dólares digitales. Hay
            que distinguir lo que está guardado en ella de lo que se usa.
          </p>
        </div>
        <PanelDatos color="menta" rotulo="Dinero en aplicaciones, por red" titulo="Base tiene unas 80 veces más que Mantle">
          <ul className="mnt-barras gbc-pasteles">
            {REDES.map((r) => (
              <li key={r.nombre}>
                <span className="mnt-barra-nombre">{r.nombre}</span>
                <span className="mnt-barra" aria-hidden="true"><i style={{ width: `${r.ancho}%` }} /></span>
                <strong>{r.cifra}</strong>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <div className="gbc-body">
          <p>
            Esa medida se llama <Termino slug="tvl">TVL</Termino>. En Mantle llegó a 700 millones de dólares el 16 de abril de
            2026, y desde entonces ha caído un 93&nbsp;%. ETHBEAT da una cifra mucho mayor, 879 millones, porque cuenta todo lo que
            hay en la red, se use o no.
          </p>
          <p>
            La mayor parte son <Termino slug="stablecoin">stablecoins</Termino>: unos 494 millones de dólares. En septiembre, el
            81&nbsp;% de las que había estaba en carteras de exchanges. Es dinero que pasa por Mantle, no gente usando sus
            aplicaciones.
          </p>
          <ul>
            <li><strong>Usuarios.</strong> Una media de 1.681 direcciones activas al día en el tercer trimestre. La web de Mantle habla de más de un millón de usuarios activos, sin decir en qué plazo.</li>
            <li><strong>Ingresos.</strong> La red ingresó 12.181 dólares en 30 días. Las comisiones son tan bajas que casi no dejan nada.</li>
            <li><strong>Acciones.</strong> A 30 de septiembre alojaba 1.473 activos convertidos en token, pero las <Termino slug="accion-tokenizada">acciones tokenizadas</Termino> sumaban solo 4,5 millones de dólares.</li>
          </ul>
          <h3 className="gbc-sub">Sus productos, uno a uno</h3>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Producto</th><th>Qué es</th><th>Cómo está a finales de 2026</th></tr></thead>
            <tbody>
              <tr><td><strong>mETH</strong></td><td><Termino slug="staking-liquido">Staking líquido</Termino>: dejas ether y recibes un token que va sumando la recompensa</td><td>El que más dinero mueve: unos 358 millones de dólares, al 2,38&nbsp;% anual. Salir tarda alrededor de un día</td></tr>
              <tr><td><strong>cmETH</strong></td><td>Una versión de mETH que buscaba un rendimiento extra</td><td>En cierre: no se crean nuevos desde el 7 de mayo de 2026. Se puede cambiar por mETH</td></tr>
              <tr><td><strong>MI4</strong></td><td>Un fondo con varias criptomonedas, convertido en token</td><td>La tesorería, su gran inversor, anotó la salida de todas sus participaciones el 4 de octubre de 2026</td></tr>
              <tr><td><strong>FBTC</strong></td><td>Un token que representa bitcoin en otras redes</td><td>Muy poco usado aquí: 158 bitcoins a 30 de septiembre</td></tr>
              <tr><td><strong>UR</strong></td><td>Cuentas con IBAN suizo y tarjeta</td><td>Se anunció en 2025 como banco digital. Su web se dirige ahora a empresas que quieran integrarlo</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">
          Dinero en aplicaciones, stablecoins e ingresos: DefiLlama, 27 de diciembre de 2026. Usuarios, activos tokenizados, FBTC y
          stablecoins en exchanges: Blockworks, tercer trimestre de 2026. MI4: Treasury Monitor. cmETH: comunicado del
          proyecto, recogido por KuCoin.
        </p>
      </GuiaSeccion>

      {/* ── Primer anuncio ── */}
      <GuiaAnuncio producto="portfolio" variante="compacto" estado={d.estado} />

      {/* ── 5 ── */}
      <GuiaSeccion
        id="tesoreria"
        n={5}
        color="cielo"
        rotulo="Lo que la hace famosa"
        titulo="La tesorería de Mantle, con y sin su propia moneda"
        enUnaLinea="De 1.033 millones de dólares, 446 no dependen de MNT; y ninguno se reparte."
      >
        <div className="gbc-body">
          <p>
            El argumento más repetido a favor de MNT es el tamaño de su caja. El 27 de diciembre de 2026 sumaba 1.033 millones
            de dólares, más que los 634 millones que valían todos los MNT en circulación. Parece una ganga, hasta que se abre la
            caja:
          </p>
        </div>
        <PanelDatos color="cielo" rotulo="Tesorería, en millones de dólares" titulo="Más de la mitad es MNT">
          <ul className="mnt-barras gbc-pasteles">
            {TESORERIA.map((t) => (
              <li key={t.nombre}>
                <span className="mnt-barra-nombre">{t.nombre} <small>{t.nota}</small></span>
                <span className="mnt-barra" aria-hidden="true"><i style={{ width: `${t.ancho}%` }} /></span>
                <strong>{t.cifra}</strong>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <div className="gbc-body">
          <p>
            Contar tus propios tokens como riqueza es hacer trampas al solitario. Si MNT baja a la mitad, esa parte
            también. Y si la tesorería intentara vender 3.057 millones de tokens, casi tantos como circulan, hundiría el
            precio.
          </p>
        </div>
        <Practica titulo="¿Qué respalda a cada MNT?">
          <GuideMantleTesoreria />
        </Practica>
        <div className="gbc-body">
          <p>
            Con los datos de salida, 1.000 MNT valen 192 dólares. Contándolo todo, les tocarían 312 dólares de tesorería. Sin su
            propia moneda son 135, el 70&nbsp;% del precio. Pon ahora el precio en 0,096: la primera casilla cae a 223 y la
            segunda ni se mueve.
          </p>
          <p>
            <strong>Pero ese dinero no es tuyo.</strong> No puedes cambiar tus MNT por ether de la caja. La tesorería se gasta en
            lo que se vote, y su valor solo te llega si se usa bien. Por eso un token puede valer menos que «su parte» durante
            años.
          </p>
          <h3 className="gbc-sub">Cómo ha encogido</h3>
          <p>
            A finales de septiembre de 2025 la tesorería rondaba los 6.040 millones de dólares. Un año después eran 2.420, y hoy
            1.033. El motivo principal es el precio de MNT. En septiembre de 2026, lo que no era MNT sumaba 387 millones, según
            Blockworks. Hoy el panel da 446, aunque cada uno cuenta a su manera.
          </p>
          <h3 className="gbc-sub">Lo que se puede comprobar y lo que no</h3>
          <p>
            Los MNT se ven en la <Termino slug="blockchain">blockchain</Termino>. Una sola cartera guarda 2.900 millones, el 46,6&nbsp;%
            de todos los que existen, y la mueven tres firmas de siete. Con lo demás es más difícil. En las carteras públicas
            de la tesorería vimos unos 94 millones de dólares en otras monedas. El resto figura en cuentas de custodia y de
            exchanges, y hay que fiarse del registro de Mantle.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/mantle/tesoreria-panel.webp">
          El panel de la web de Mantle: el total en grande y, debajo, el reparto que importa.
        </GuiaCaptura>
        <p className="gbc-fuente">
          Reparto: panel de mantle.xyz, 27 de diciembre de 2026, 14:52 UTC. Cantidades: Treasury Monitor, el registro de la propia
          tesorería. Cartera principal y firmas: contratos en Ethereum. Trimestres: Blockworks. Lo que toca a cada MNT es cálculo
          propio.
        </p>
      </GuiaSeccion>

      {/* ── 6 ── */}
      <GuiaSeccion
        id="token"
        n={6}
        color="lila"
        rotulo="La moneda"
        titulo="El token MNT: qué te da y quién vota"
        enUnaLinea="Sirve para pagar comisiones, votar y ahorrar en Bybit; no reparte nada, y siete carteras deciden una votación."
      >
        <div className="gbc-body">
          <p>
            MNT paga el <Termino slug="gas">gas</Termino> de la red, el coste de cada operación. Es también un{" "}
            <Termino slug="token-de-gobernanza">token de gobernanza</Termino>: un MNT, un voto. No reparte ingresos ni tiene
            un premio propio por guardarlo. Los rendimientos que veas anunciados los paga un exchange o una aplicación, con
            su propio riesgo.
          </p>
        </div>
        <PanelDatos color="lila" rotulo="Cuántos hay" titulo="Casi la mitad está sin circular">
          <ul className="mnt-cifras gbc-pasteles">
            <li><strong>6.219 M</strong><span>MNT existen, que es también el máximo que da CoinGecko</span></li>
            <li><strong>3.312 M</strong><span>circulan: el 53,3&nbsp;% del total</span></li>
            <li><strong>2.900 M</strong><span>están en la cartera principal de la tesorería: el 46,6&nbsp;%</span></li>
          </ul>
        </PanelDatos>
        <div className="gbc-body">
          <p>
            Esa mitad parada no tiene un calendario fijo de <Termino slug="liberacion-de-tokens">liberación</Termino>: sale cuando
            se vota un gasto. El presupuesto de julio de 2026 a junio de 2027 permite usar hasta 150 millones de MNT y 40 millones
            de dólares. Ese máximo de tokens equivale al 4,5&nbsp;% de lo que circula.
          </p>
          <p>
            El contrato permite además crear hasta un 2&nbsp;% de tokens nuevos al año. Hoy ese ajuste está a cero. En 2026 se ha
            debatido en el foro lo contrario, comprar o <Termino slug="quema-de-tokens">quemar</Termino> MNT. A 27 de diciembre no
            se había aprobado nada.
          </p>
          <h3 className="gbc-sub">Quién decide de verdad</h3>
          <p>
            Para que una votación valga hacen falta 100 millones de MNT. La última, la MIP-36, reconocía como socio estratégico a
            Halo Prime. Es la empresa que emitirá las acciones tokenizadas de Bybit. El primer intento, en noviembre de 2026, se
            quedó en 95 millones y no salió.
          </p>
          <p>
            A los tres días se repitió y sumó 110. Votaron 78 carteras, pero <strong>siete pusieron más del 99,9&nbsp;% de los
            votos</strong>. En noviembre de 2023 una votación reunió a más de 12.000 participantes.
          </p>
          <p>
            El texto decía que reconocer a ese socio no comprometía dinero, y que cualquier financiación se documentaría
            aparte. El 3 de diciembre, la tesorería anotó un préstamo de 3 millones de dólares a Halo Prime, con la etiqueta
            «MIP-36». Hemos comprobado el pago en Ethereum. No hemos encontrado publicadas sus condiciones.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/mantle/votacion-mip36.webp">
          Las tres últimas votaciones: el mismo asunto falla con el 95&nbsp;% de los votos necesarios y sale después con el 110&nbsp;%.
        </GuiaCaptura>
        <p className="gbc-fuente">
          Oferta: CoinGecko y contrato de MNT, 27 de diciembre de 2026. Presupuesto: propuesta MIP-35. Votos: Snapshot, espacio
          bitdao.eth. Préstamo: Treasury Monitor y la operación en Ethereum.
        </p>
      </GuiaSeccion>

      {/* ── 7 ── */}
      <GuiaSeccion
        id="caida"
        n={7}
        color="amarillo"
        rotulo="La pregunta de siempre"
        titulo="Por qué ha caído MNT, y lo que no se sabe"
        enUnaLinea="Cayó mucho más que el mercado, con un golpe del 23&nbsp;% en una hora, y nadie ha confirmado el motivo."
      >
        <div className="gbc-body">
          <p>
            MNT tocó su máximo, 2,45 €, el 8 de octubre de 2025. Hoy vale un 92,7&nbsp;% menos. Bitcoin y ether también han bajado,
            así que lo útil es comparar:
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Cambio en euros</th><th>En 30 días</th><th>En un año</th></tr></thead>
            <tbody>
              <tr><td><strong>MNT</strong></td><td>−46,9&nbsp;%</td><td>−80,2&nbsp;%</td></tr>
              <tr><td><strong>Bitcoin</strong></td><td>−15,5&nbsp;%</td><td>−37,5&nbsp;%</td></tr>
              <tr><td><strong>Ether</strong></td><td>−3,1&nbsp;%</td><td>−40,5&nbsp;%</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body">
          <h3 className="gbc-sub">Una hora de diciembre</h3>
          <p>
            La noche del 4 de diciembre de 2026 todo el mercado se desplomó, con miles de millones de dólares en{" "}
            <Termino slug="liquidacion">liquidaciones</Termino>. Entre las once y las doce, hora de España, Bitcoin perdió un
            4&nbsp;%. MNT perdió un 23&nbsp;%, de 0,333 a 0,256 dólares. Al día siguiente se negociaron más de 800 millones de dólares, cuando
            lo normal eran unos 20 o 30.
          </p>
          <p>
            No se recuperó. El 18 de diciembre marcó el precio más bajo de su historia, 0,156 €. No hemos encontrado ningún
            comunicado de Mantle ni de Bybit que lo explique. La prensa que lo siguió tampoco halló una causa propia
            confirmada.
          </p>
          <h3 className="gbc-sub">Lo que sí se puede decir del año</h3>
          <ul>
            <li><strong>El máximo llegó tras los anuncios de Bybit.</strong> En septiembre de 2025 el exchange presentó descuentos y nuevos usos para MNT. El récord fue al mes siguiente.</li>
            <li><strong>El uso no acompañó.</strong> El dinero en aplicaciones cayó un 93&nbsp;% desde abril, y según Blockworks los depósitos en préstamos bajaron en verano, al acabar los premios.</li>
            <li><strong>Hubo un rebote que se perdió.</strong> A finales de septiembre de 2026 valía 0,61 €, más del triple que hoy.</li>
          </ul>
          <p>
            Son hechos que coinciden en el tiempo, no una explicación probada. Si alguien te da un motivo único, pregúntale de
            dónde lo saca.
          </p>
        </div>
        <p className="gbc-fuente">
          Precios y volumen: CoinGecko, 27 de diciembre de 2026; las variaciones de bitcoin y ether son cálculo propio con sus series en
          euros. Liquidaciones: prensa. Ausencia de una causa confirmada: crypto-news-flash, diciembre de 2026.
        </p>
      </GuiaSeccion>

      {/* ── 8 ── */}
      <GuiaSeccion
        id="espana"
        n={8}
        color="menta"
        rotulo="Lo que harás tú"
        titulo="Comprar, mover y declarar MNT desde España"
        enUnaLinea="Con euros está en Kraken, con muy poco movimiento; mira el precio final antes de aceptar y la red antes de enviar."
      >
        <div className="gbc-body">
          <p>
            El 27 de diciembre de 2026 encontramos dos sitios autorizados bajo <Termino slug="mica">MiCA</Termino>, la norma
            europea:
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Plataforma</th><th>Cómo se compra MNT</th><th>Movimiento en 24 horas y otros datos</th></tr></thead>
            <tbody>
              <tr><td><strong>Kraken</strong></td><td>Con euros</td><td>Unos 1.150 € en ese par. Retirar cuesta 2,11 MNT, unos 38 céntimos, y solo por Ethereum</td></tr>
              <tr><td><strong>Bybit EU</strong></td><td>Con USDC, un dólar digital</td><td>Unos 12.900 dólares. Es la filial europea, con licencia de Austria</td></tr>
              <tr><td><strong>Bitvavo y Bit2Me</strong></td><td>No aparece en sus mercados</td><td>—</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body">
          <p>
            Fíjate en esos 1.150 €. Con tan poca <Termino slug="liquidez">liquidez</Termino>, una compra mediana mueve el precio.
            Hicimos la prueba con las órdenes que había: comprar 1.000 € de golpe salía a 0,1855 € por MNT, un 3,6&nbsp;% por encima
            del precio medio. Una orden limitada, en la que fijas el máximo que pagas, evita esa sorpresa.
          </p>
        </div>
        <PanelDatos color="menta" rotulo="Seis pasos" titulo="De comprar a poder salir">
          <ol className="mnt-pasos gbc-pasteles">
            <li><h3>Decide por qué lo compras</h3><p>Si es por la tesorería, vuelve a la calculadora. Si es por el descuento de Bybit, calcula cuánto ahorras de verdad con lo que operas.</p></li>
            <li><h3>Pon un precio máximo</h3><p>Usa una orden limitada y repártela si hace falta. La diferencia entre comprar y vender era de un 1&nbsp;%.</p></li>
            <li><h3>Mira en qué red está</h3><p>MNT existe en Ethereum y en la red Mantle. Kraken solo lo recibe por Ethereum: si lo mandas por la otra, puedes perderlo.</p></li>
            <li><h3>Prueba con poco</h3><p>Envía primero una cantidad pequeña a tu <Termino slug="wallet">wallet</Termino> y espera a verla llegar.</p></li>
            <li><h3>Calcula la salida</h3><p>El <Termino slug="bridge">puente</Termino> oficial de Mantle a Ethereum tarda algo más de 12 horas. Son varias operaciones, y las de Ethereum se pagan en ether.</p></li>
            <li><h3>Apunta cada movimiento</h3><p>Fecha, cantidad, precio en euros y comisión. Lo necesitarás para la declaración.</p></li>
          </ol>
        </PanelDatos>
        <div className="gbc-body">
          <h3 className="gbc-sub">Lo que ve Hacienda</h3>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Lo que haces</th><th>Cómo tributa</th></tr></thead>
            <tbody>
              <tr><td><strong>Vendes MNT por euros</strong></td><td><Termino slug="ganancia-patrimonial">Ganancia o pérdida</Termino>, contando primero lo que compraste antes (<Termino slug="fifo">FIFO</Termino>)</td></tr>
              <tr><td><strong>Cambias MNT por otra criptomoneda</strong></td><td>Una <Termino slug="permuta">permuta</Termino>: tributa como una venta, aunque no veas euros</td></tr>
              <tr><td><strong>Pagas comisiones con MNT</strong></td><td>Entregas una criptomoneda: apúntalo como una salida, con su valor en euros</td></tr>
              <tr><td><strong>Cobras recompensas de staking</strong></td><td><Termino slug="rendimiento-del-capital-mobiliario">Rendimiento del capital mobiliario</Termino> (consulta V1766-22)</td></tr>
              <tr><td><strong>Prestas y cobras intereses</strong></td><td>También rendimiento del capital mobiliario (consulta V0648-24)</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">
          Mercados, órdenes y comisión de retirada: API y ayuda de cada plataforma, 27 de diciembre de 2026. El método para
          declarar, en la guía de <Link href="/guias/fiscalidad-cripto-espana">fiscalidad de las criptomonedas en España</Link>.
        </p>
      </GuiaSeccion>

      {/* ── 9 ── */}
      <GuiaSeccion
        id="riesgos"
        n={9}
        color="coral"
        rotulo="Lo que puede salir mal"
        titulo="Los riesgos de Mantle, con cifras"
        enUnaLinea="Mucho poder en pocas manos, poco uso y una moneda que depende de un solo exchange."
      >
        <div className="gbc-body">
          <p>
            No hemos encontrado ningún robo a los contratos de la red Mantle ni a su puente oficial. Los riesgos van por otro
            lado:
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Riesgo</th><th>La cifra</th><th>Qué significa para ti</th></tr></thead>
            <tbody>
              <tr><td><strong>Pocas llaves</strong></td><td>6 firmas de 14, sin espera</td><td>Las reglas pueden cambiar antes de que te enteres</td></tr>
              <tr><td><strong>Pocos votantes</strong></td><td>7 carteras, más del 99,9&nbsp;% de la última votación</td><td>Tu voto, hoy, no cambia nada</td></tr>
              <tr><td><strong>Pocos dueños</strong></td><td>46,6&nbsp;% de los tokens en una cartera; otro 17&nbsp;% en Bybit</td><td>Lo que hagan unos pocos mueve el precio</td></tr>
              <tr><td><strong>Un solo socio</strong></td><td>El 23&nbsp;% del volumen, en Bybit</td><td>Un problema allí se nota aquí. En el robo de 2025, MNT cayó más del 10&nbsp;%</td></tr>
              <tr><td><strong>Poco uso</strong></td><td>12.181 dólares de ingresos en 30 días</td><td>La red no se paga sola: vive de la tesorería</td></tr>
              <tr><td><strong>Una sola máquina</strong></td><td>27 minutos sin actividad el 4 de diciembre de 2026</td><td>Si el secuenciador se para, hay una vía de emergencia por Ethereum, con hasta 12 horas de espera</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body">
          <p>
            De esa parada no se sabe si tuvo que ver con la caída del precio de ese día. Tampoco era la primera del
            trimestre: el 15 de octubre hubo otra, de alrededor de una hora.
          </p>
          <p>
            Hay un riesgo más callado, el de la propia tesorería. En mayo se votó poder prestar hasta 30.000 ether a Aave, para
            cubrir el agujero que dejó allí un robo ajeno. No vimos anotado que se hayan entregado. Son decisiones
            legítimas, pero cada una cambia lo que hay en la caja que justifica el precio.
          </p>
        </div>
        <GuiaNota color="amarillo">
          <div className="gbc-nota-titulo">Lo que cambiaría esta guía</div>
          <div className="gbc-nota-cuerpo">
            <p>Tres cosas: que la red gane un plazo de aviso antes de cada cambio, que se apruebe usar los ingresos para
            comprar MNT, o que Bybit modifique sus descuentos. Son las que conviene vigilar.</p>
          </div>
        </GuiaNota>
        <p className="gbc-fuente">
          Permisos y paradas: ETHBEAT. Votos: Snapshot. Carteras: Ethereum y DefiLlama. Aave: propuesta MIP-34 y Treasury Monitor. Todo
          leído el 27 de diciembre de 2026.
        </p>
        <DisclaimerRiesgo variante="general" />
      </GuiaSeccion>

      {/* ── 10 ── */}
      <GuiaSeccion
        id="preguntas"
        n={10}
        color="cielo"
        rotulo="Dudas sueltas"
        titulo="Preguntas frecuentes sobre Mantle"
      >
        <div className="gbc-body mnt-preguntas">
          <h3>¿Mantle es de Bybit?</h3>
          <p>No figura como suya: la gobiernan los votos de quienes tienen MNT. Pero Bybit apoyó su origen, dos de sus directivas fueron nombradas asesoras y en sus carteras hay cerca de un tercio de los tokens que circulan.</p>
          <h3>¿Qué pasó con el token BIT?</h3>
          <p>Se convirtió en MNT, uno por uno, desde 2023. Si lees una guía que habla de BitDAO, cuenta la historia anterior del mismo proyecto.</p>
          <h3>¿Puedo hacer staking con MNT?</h3>
          <p>La red no paga por ello. Lo que ofrecen los exchanges es un préstamo o una promoción, y dependes de que esa empresa cumpla. El <Termino slug="staking">staking</Termino> de Mantle es el de ether, con mETH.</p>
          <h3>¿MNT y mETH son lo mismo?</h3>
          <p>No. MNT es la moneda del proyecto. mETH representa ether que está ganando una recompensa, y su precio sigue al del ether.</p>
          <h3>¿Volverá a su máximo?</h3>
          <p>Nadie lo sabe. Para volver a 2,45 € tendría que multiplicarse casi por 14 desde el precio de hoy.</p>
          <h3>¿Mantle es una buena inversión?</h3>
          <p>No podemos decírtelo. Sí qué mirar: cuánto de la tesorería no es MNT, si crece el uso de la red y si hay más gente votando.</p>
        </div>
      </GuiaSeccion>

      {/* ── Anuncio final ── */}
      <GuiaAnuncio producto="cursos" estado={d.estado} />

      {/* ── QUIZ ── */}
      <section id="quiz" className="gbc-section">
        <div className="gbc-gc">
          <h2 className="sr-only">Comprueba lo que sabes de Mantle</h2>
          {d.isRegistered ? <GuideMantleQuiz /> : <GuideQuizCuenta slug={SLUG} />}
        </div>
      </section>

      <GuiaFinal slug={SLUG}>
        <GuideInteractions {...d.interacciones} />
      </GuiaFinal>
      <Footer />
    </div>
  );
}
