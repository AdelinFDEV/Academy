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
import GuideLayerzeroDesbloqueos from "./GuideLayerzeroDesbloqueos";
import GuideLayerzeroQuiz from "./GuideLayerzeroQuiz";
import "./layerzero.css";

/**
 * Guía «Qué es LayerZero (ZRO)» (27-12-2026). Consulta objetivo: «qué es layerzero».
 *
 * Lo que tiene y las demás no: una muestra propia de mensajes reales (cuántos
 * al día y cuántos verificadores exigen), el robo de KelpDAO contado con las
 * dos versiones, el staking que hoy se apunta en una base de datos, el peso de
 * los desbloqueos que quedan (con calculadora) y qué se sabe de la caída de
 * diciembre.
 *
 * LO QUE CADUCA, y de dónde sale cada cifra (todo leído el 27-12-2026; el
 * detalle, en informes/guia-layerzero-hoja-de-datos.md):
 *  · Precio, puesto, circulante y variaciones: CoinGecko. También están en
 *    GuideLayerzeroDesbloqueos.tsx (PRECIO, CIRCULANTE).
 *  · Mensajes al día y verificadores: API pública de LayerZero Scan, 28
 *    ventanas de cinco minutos del 20 al 27-12-2026.
 *  · Dinero custodiado y comisiones: DefiLlama.
 *  · Recompras y votaciones: layerzero.foundation. Al publicar, mirar si ya hay
 *    fecha para la quinta votación.
 *  · Zero, staking y desbloqueos: blog y documentación oficiales. EL 31-03-2027
 *    cambia medio apartado 7 (salida del staking y zona de votaciones) y el
 *    20-06-2027 terminan los desbloqueos.
 *  · Demanda de Kelp: The Block, 25-09-2026. Sin sentencia.
 */
export const metadata = metadatosGuia("layerzero", {
  alternates: { canonical: "/guias/layerzero" },
  title: "Qué es LayerZero (ZRO): mensajes entre redes",
  description:
    "Qué es LayerZero (ZRO), el sistema que lleva mensajes entre blockchains: quién los verifica, qué falló en el robo de KelpDAO y qué desbloqueos quedan.",
  openGraph: {
    title: "Qué es LayerZero (ZRO): quién verifica los mensajes y qué hace la moneda",
    description:
      "Cómo viaja un mensaje entre dos redes, qué falló en el robo de 292 millones a KelpDAO, para qué sirve ZRO y cuánto pesan los desbloqueos que quedan. Con quiz.",
    type: "article",
  },
});

const SLUG = "layerzero";

const SECCIONES = [
  { id: "que-es", label: "Qué es" },
  { id: "como-funciona", label: "Cómo funciona" },
  { id: "kelpdao", label: "El robo de KelpDAO" },
  { id: "uso", label: "Uso real" },
  { id: "moneda", label: "La moneda ZRO" },
  { id: "desbloqueos", label: "Desbloqueos y precio" },
  { id: "zero", label: "Zero y staking" },
  { id: "espana", label: "Desde España" },
  { id: "riesgos", label: "Riesgos" },
  { id: "preguntas", label: "Preguntas" },
  { id: "quiz", label: "Quiz" },
];

/** Muestra propia: 1.073 mensajes, del 20 al 27-12-2026. `ancho`: % de la muestra. */
const VERIFICADORES = [
  { nombre: "Tres", cifra: "50 %", ancho: 50.4 },
  { nombre: "Dos", cifra: "40 %", ancho: 39.9 },
  { nombre: "Cuatro o cinco", cifra: "10 %", ancho: 9.7 },
  { nombre: "Uno solo", cifra: "0 %", ancho: 0 },
];

/** Reparto actual de los 1.000 M iniciales, según LayerZero. */
const REPARTO = [
  { nombre: "Comunidad y Fundación", cifra: "433 M", ancho: 43.3 },
  { nombre: "Inversores", cifra: "312 M", ancho: 31.2 },
  { nombre: "Equipo", cifra: "255 M", ancho: 25.5 },
];

export default async function LayerzeroPage() {
  const d = await datosDeGuia(SLUG);

  return (
    <div className="gbc-wrap">
      <GuideBreadcrumbJsonLd slug={SLUG} />
      <SiteNav {...d.nav} />

      <header className="gbc-hero">
        <h1 className="gbc-hero-title">
          Qué es LayerZero (ZRO),{" "}<br />
          <span className="gbc-hero-gold">el mensajero entre blockchains</span>
        </h1>
        <p className="gbc-respuesta">
          <strong>LayerZero es un sistema que lleva mensajes de una blockchain a otra, y ZRO es su criptomoneda.</strong>{" "}
          Lo usan aplicaciones y monedas digitales para funcionar en muchas redes a la vez. Cada aplicación elige quién
          comprueba sus mensajes, y de esa elección depende su seguridad. Hoy ZRO no cobra nada por esos mensajes.
        </p>
        <p className="gbc-revisado">Revisada el <strong>27 de diciembre de 2026</strong> · Mensajes contados por nosotros en su explorador público</p>
      </header>

      <GuiaIndice slug={SLUG} secciones={SECCIONES} />

      {/* ── 1 ── */}
      <GuiaSeccion
        id="que-es"
        n={1}
        color="cielo"
        rotulo="Lo básico"
        titulo="Qué es LayerZero y quién está detrás"
        enUnaLinea="LayerZero conecta blockchains que no se hablan entre sí; lo hace una empresa canadiense con inversores como Citadel Securities o Tether, y su moneda está un 91,9 % por debajo de su máximo."
      >
        <div className="gbc-body">
          <p>
            Una <Termino slug="blockchain">blockchain</Termino> no sabe lo que pasa en otra. Ethereum no puede mirar si
            has pagado en Solana. LayerZero resuelve eso: recoge un mensaje en una red, hace que alguien lo compruebe y
            lo entrega en la otra. A esa capacidad de entenderse se la llama{" "}
            <Termino slug="interoperabilidad">interoperabilidad</Termino>.
          </p>
          <p>
            <strong>No es lo mismo que un puente.</strong> LayerZero es el servicio de mensajería. Un{" "}
            <Termino slug="bridge">puente</Termino> es una aplicación que mueve dinero y que puede usar esa mensajería.
            El mensaje dice «bloquea 100 aquí y entrega 100 allí»; el puente es quien guarda los 100.
          </p>
          <p>
            Lo desarrolla LayerZero Labs, con sede en Vancouver. La dirige Bryan Pellegrino, cofundador junto a Ryan
            Zarick. En abril de 2023 reunió 120 millones de dólares y la empresa se valoró en 3.000 millones. En 2026
            también compraron ZRO, acciones o ambas cosas Citadel Securities, ARK Invest y Tether. Una fundación aparte
            organiza las votaciones y las compras de ZRO.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>ZRO en cifras</th><th>27 de diciembre de 2026</th></tr></thead>
            <tbody>
              <tr><td><strong>Precio de 1 ZRO</strong></td><td>0,5735 euros</td></tr>
              <tr><td><strong><Termino slug="market-cap">Capitalización</Termino></strong></td><td>Unos 376 millones de euros, puesto 101</td></tr>
              <tr><td><strong><Termino slug="ath">Máximo histórico</Termino></strong></td><td>7,06 euros, el 6 de diciembre de 2024: hoy está <strong>un 91,9 %</strong> por debajo</td></tr>
              <tr><td><strong><Termino slug="oferta-circulante">En circulación</Termino></strong></td><td>655,4 millones de 1.000 millones</td></tr>
              <tr><td><strong>Último mes y último año</strong></td><td>−42 % y −46 %, en euros</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">Precio y circulante: CoinGecko. Empresa e inversores: blog de LayerZero (3 de junio de 2026) y prensa de abril de 2023.</p>
      </GuiaSeccion>

      {/* ── 2 ── */}
      <GuiaSeccion
        id="como-funciona"
        n={2}
        color="lila"
        rotulo="Por dentro"
        titulo="Cómo funciona LayerZero: quién verifica y quién entrega"
        enUnaLinea="Unos comprueban el mensaje y otro lo entrega. La aplicación decide cuántos tienen que dar el visto bueno."
      >
        <div className="gbc-body">
          <p>
            Piensa en una carta certificada. Alguien la recoge en la oficina de salida, uno o varios notarios confirman
            que es auténtica y un cartero la lleva a su destino. En LayerZero cada papel lo hace una pieza distinta.
          </p>
        </div>
        <PanelDatos color="cielo" rotulo="Un envío, paso a paso" titulo="Cuatro piezas para un mensaje">
          <ul className="lz-piezas gbc-pasteles">
            <li><small>La oficina</small><h3>El contrato de entrada</h3><p>Un <Termino slug="smart-contract">contrato inteligente</Termino> en cada red. Recibe el mensaje y no admite cambios.</p></li>
            <li><small>Los notarios</small><h3>Los verificadores (DVN)</h3><p>Empresas o redes independientes. Miran la red de origen y firman que el mensaje existe.</p></li>
            <li><small>El cartero</small><h3>El ejecutor</h3><p>Entrega el mensaje cuando están las firmas y paga el <Termino slug="gas">gas</Termino> en la red de destino.</p></li>
            <li><small>Quien pone las reglas</small><h3>La aplicación</h3><p>Elige qué verificadores acepta y cuántos tienen que coincidir.</p></li>
          </ul>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 26 }}>
          <h3 className="gbc-sub">El número que decide la seguridad</h3>
          <p>
            Si una aplicación exige <strong>un solo verificador</strong>, basta con engañar a ese para colar un mensaje
            falso. Si exige tres, hay que engañar a los tres a la vez. Por eso dos aplicaciones que usan LayerZero pueden
            tener una seguridad muy distinta.
          </p>
          <p>
            La aplicación que no toca nada se queda con los ajustes por defecto, que controla LayerZero Labs. Desde julio
            de 2026, esos ajustes piden como mínimo tres verificadores de tres en casi todas las rutas.
          </p>
          <h3 className="gbc-sub">Cuántos verificadores se exigen de verdad</h3>
          <p>
            Lo hemos medido. Leímos 1.073 mensajes con sus ajustes en el explorador público, repartidos en 28 momentos
            entre el 20 y el 27 de diciembre de 2026. Ninguno se conformaba con un verificador.
          </p>
        </div>
        <PanelDatos color="amarillo" rotulo="Verificadores exigidos por mensaje" titulo="La mitad pide tres; ninguno, uno solo">
          <ul className="lz-barras gbc-pasteles">
            {VERIFICADORES.map((v) => (
              <li key={v.nombre}>
                <span className="lz-barra-nombre">{v.nombre}</span>
                <span className="lz-barra" aria-hidden="true">{v.ancho > 0 && <i style={{ width: `${v.ancho}%` }} />}</span>
                <strong>{v.cifra}</strong>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            El matiz: <strong>LayerZero Labs era uno de los verificadores en 1.020 de esos 1.073 mensajes, el 95 %.</strong>{" "}
            No decide sola, porque siempre hacía falta otra firma. Pero es la firma que más se repite.
          </p>
        </div>
        <p className="gbc-fuente">
          Piezas y ajustes: documentación y blog de LayerZero. Verificadores: muestra propia con la API pública de
          LayerZero Scan. Es una semana de Navidad y una muestra, no el total.
        </p>
      </GuiaSeccion>

      {/* ── 3 ── */}
      <GuiaSeccion
        id="kelpdao"
        n={3}
        color="coral"
        rotulo="Cuando sale mal"
        titulo="El robo de KelpDAO: qué falló y qué no"
        enUnaLinea="En abril de 2026 se robaron unos 292 millones de dólares a una aplicación que dependía de un solo verificador: el de LayerZero Labs."
      >
        <div className="gbc-body">
          <p>
            KelpDAO emite rsETH, una moneda respaldada por ETH, y la movía entre redes con LayerZero. Exigía un único
            verificador. El 18 de abril de 2026 alguien logró que ese verificador firmara un mensaje falso.{" "}
            <strong>Salieron 116.500 rsETH, unos 292 millones de dólares.</strong>
          </p>
          <p>
            El ataque había empezado el 6 de marzo, cuando engañaron a un desarrollador de LayerZero Labs para robarle
            sus claves de sesión. Con ellas manipularon los <Termino slug="nodo">nodos</Termino> que el verificador
            consultaba. El verificador preguntó, recibió una respuesta falsa y firmó. Las empresas de seguridad Mandiant
            y CrowdStrike lo atribuyen a un grupo norcoreano.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/layerzero/informe-ataque-kelpdao.webp">El informe de LayerZero Labs: la cantidad robada, la fecha en que empezó todo y el papel de su propio verificador</GuiaCaptura>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Qué falló</th><th>Quién lo gestionaba</th></tr></thead>
            <tbody>
              <tr><td><strong>El verificador firmó algo falso</strong></td><td>LayerZero Labs</td></tr>
              <tr><td><strong>No hacía falta una segunda firma</strong></td><td>KelpDAO, con unos ajustes que LayerZero permitía</td></tr>
              <tr><td><strong>Los contratos de LayerZero</strong></td><td>Funcionaron como estaban escritos, según LayerZero</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body" style={{ marginTop: 26 }}>
          <h3 className="gbc-sub">De quién fue la culpa: dos versiones</h3>
          <p>
            Al día siguiente, LayerZero señaló los ajustes de Kelp. Kelp respondió que eran los que venían por defecto en
            la documentación. El 8 de mayo, LayerZero pidió disculpas y admitió su parte: «cometimos un error» al dejar
            que su verificador actuara solo en operaciones de mucho valor.
          </p>
          <p>
            <strong>El caso está en los tribunales, sin sentencia.</strong> En septiembre de 2026, la empresa de Kelp
            demandó en Canadá a LayerZero Labs y a su director por negligencia y difamación, entre otras cosas. Pellegrino
            dice que la demanda no tiene fundamento.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/layerzero/disculpa-layerzero.webp">La disculpa del 8 de mayo de 2026. El error que admite está en el segundo párrafo</GuiaCaptura>
        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            Desde entonces, el verificador de LayerZero Labs no firma para quien solo lo usa a él. Y los cambios en los
            ajustes por defecto necesitan 7 firmas de 10, en una <Termino slug="multifirma">multifirma</Termino>, cuando
            antes bastaban 3 de 5.
          </p>
        </div>
        <p className="gbc-fuente">Informe de LayerZero Labs (20 de mayo de 2026) y comunicados del 8 de mayo y del 10 de julio. Demanda: The Block, 25 de septiembre de 2026.</p>
      </GuiaSeccion>

      {/* ── 4 ── */}
      <GuiaSeccion
        id="uso"
        n={4}
        color="menta"
        rotulo="Uso real"
        titulo="Para qué se usa LayerZero hoy"
        enUnaLinea="Sobre todo para que una misma stablecoin exista en muchas redes. Unos 11.000 mensajes al día en la semana de Navidad."
      >
        <div className="gbc-body">
          <p>
            Su uso principal son las monedas que viven en varias redes. LayerZero tiene un formato para ello, el OFT:
            la moneda se bloquea o se destruye en una red y aparece en la otra, sin crear copias de más. Así funcionan
            PYUSD, la <Termino slug="stablecoin">stablecoin</Termino> de PayPal; USDT0, una versión de USDT que ahora se
            llama TENET; o WBTC, el bitcoin <Termino slug="token-envuelto">envuelto</Termino> de BitGo.
          </p>
        </div>
        <PanelDatos color="lila" rotulo="LayerZero en diciembre de 2026" titulo="Mucho dinero apoyado, pocos mensajes">
          <ul className="lz-cifras gbc-pasteles">
            <li><strong>7.059 M$</strong><span>guardados en los contratos de monedas que usan LayerZero. El 77 % son USDT y USDe</span></li>
            <li><strong>≈ 11.000</strong><span>mensajes al día, según nuestra muestra de una semana de Navidad</span></li>
            <li><strong>402.282 $</strong><span>pagados en comisiones en 30 días. Todo va a verificadores y ejecutores</span></li>
          </ul>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            LayerZero dice haber movido 128.000 millones de dólares entre enero y octubre de 2026, y tener el 87 % de su
            mercado. Es su propio recuento. En nuestra muestra, tres aplicaciones reunían el 56 % de los mensajes: TENET,
            Stargate y o1.exchange.
          </p>
          <h3 className="gbc-sub">Stargate, el puente de la casa</h3>
          <p>
            Stargate mueve dinero entre redes usando LayerZero. La Fundación LayerZero lo compró en agosto de 2025, en
            una operación de unos 120 millones de dólares pagada en ZRO, tras competir con Wormhole. Guarda 72,6 millones
            de dólares. Su moneda, STG, se podía cambiar por ZRO hasta el 15 de diciembre de 2026.
          </p>
          <h3 className="gbc-sub">LayerZero y sus rivales: quién comprueba</h3>
          <p>La diferencia de fondo entre estos sistemas es quién da el visto bueno.</p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Sistema</th><th>Quién comprueba los mensajes</th></tr></thead>
            <tbody>
              <tr><td><strong>LayerZero</strong></td><td>Los verificadores que elija cada aplicación</td></tr>
              <tr><td><strong>CCIP, de <Link href="/guias/chainlink">Chainlink</Link></strong></td><td>Un comité de 16 operadores, más los que añada la aplicación</td></tr>
              <tr><td><strong>Axelar</strong></td><td>Los <Termino slug="validador">validadores</Termino> de su propia blockchain</td></tr>
              <tr><td><strong>Wormhole</strong></td><td>Un grupo fijo de 19 guardianes; firman 13</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            Elegir da libertad y también permite elegir mal. Un comité fijo evita ese error, pero obliga a todos a confiar
            en el mismo grupo.
          </p>
        </div>
        <GuiaNota color="coral">
          <div className="gbc-nota-titulo">Si tienes fondos en una red pequeña, míralo ya</div>
          <div className="gbc-nota-cuerpo">
            <p>LayerZero está retirando su servicio de decenas de redes con poca actividad, como Moonbeam o Moonriver. En
            algunas avisó de que había que sacar los fondos antes de la fecha límite para no perderlos. La lista, con
            fechas, está en su blog: «Support Update».</p>
          </div>
        </GuiaNota>
        <p className="gbc-fuente">
          Dinero y comisiones: DefiLlama, 27 de diciembre de 2026. Mensajes: muestra propia. Volumen y cuota: LayerZero.
          Rivales: documentación de cada uno.
        </p>
      </GuiaSeccion>

      {/* ── Anuncio de media guía ── */}
      <GuiaAnuncio producto="portfolio" variante="compacto" estado={d.estado} />

      {/* ── 5 ── */}
      <GuiaSeccion
        id="moneda"
        n={5}
        color="amarillo"
        rotulo="La moneda"
        titulo="Para qué sirve ZRO, la criptomoneda de LayerZero"
        enUnaLinea="Enviar mensajes no exige ZRO ni le deja ingresos. Lo que hoy compra ZRO son las comisiones de Stargate, y es poco."
      >
        <div className="gbc-body">
          <p>
            Que LayerZero se use mucho no significa que ZRO gane con ello. Quien envía un mensaje paga a verificadores y
            ejecutores, en la moneda de cada red. ZRO se queda fuera. Hoy sirve para cuatro cosas:
          </p>
          <ul>
            <li><strong>Votar</strong> si LayerZero empieza a cobrar una comisión propia.</li>
            <li><strong>Pagar el gas</strong> en Zero, la red nueva de LayerZero.</li>
            <li><strong>Hacer <Termino slug="staking">staking</Termino></strong> en esa red.</li>
            <li><strong>Servir de garantía</strong> y dar descuentos en ATLAS, su plataforma de intercambio.</li>
          </ul>
          <h3 className="gbc-sub">Cuatro votaciones, cuatro veces «no»</h3>
          <p>
            Cada seis meses se pregunta si activar una comisión por mensaje. Lo recaudado compraría ZRO para{" "}
            <Termino slug="quema-de-tokens">destruirlo</Termino>. En las cuatro votaciones ganó el sí con más del 96 %. Y
            las cuatro se perdieron, porque no votó bastante gente. En la última, de junio de 2026, se llegó a menos del
            3 % de la participación necesaria.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/layerzero/votaciones-comision-zro.webp">Las cuatro votaciones en la web de la Fundación LayerZero. «Off» quiere decir que la comisión sigue apagada</GuiaCaptura>
        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            Se había anunciado una quinta para diciembre de 2026. El 27 de diciembre, la web oficial no mostraba ni fecha
            ni resultado. Según la prensa, la próxima será después del 31 de marzo de 2027 y ya no exigirá una
            participación mínima. Si es así, unos pocos votos podrían decidirla.
          </p>
          <h3 className="gbc-sub">Las recompras: reales, pero pequeñas</h3>
          <p>
            La Fundación usa lo que ingresa Stargate para <Termino slug="recompra-de-tokens">recomprar ZRO</Termino> cada
            mes. Lleva 2.875.563 ZRO, el 0,29 % del total. En diciembre compró 153.785.{" "}
            <strong>Ese mismo mes se desbloquearon unos 23,6 millones para inversores y equipo: 154 veces más.</strong>{" "}
            Aparte, en septiembre de 2025 compró 50 millones de ZRO a sus primeros inversores, en una operación única.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/layerzero/recompras-zro.webp">El contador oficial de recompras. Arriba a la derecha, la comisión del protocolo aparece como inactiva</GuiaCaptura>
        <p className="gbc-fuente">Votaciones y recompras: Fundación LayerZero, 27 de diciembre de 2026. Participación: blog de LayerZero, 4 de diciembre de 2026. Próxima votación: Crypto Briefing y PANews, 18 y 19 de diciembre.</p>
      </GuiaSeccion>

      {/* ── 6 ── */}
      <GuiaSeccion
        id="desbloqueos"
        n={6}
        color="cielo"
        rotulo="Quién tiene ZRO"
        titulo="Los desbloqueos de ZRO y la caída de diciembre"
        enUnaLinea="Hasta junio de 2027 quedan por salir 141,75 millones de ZRO de inversores y equipo, un 21,6 % de lo que circula."
      >
        <div className="gbc-body">
          <p>
            En 2024 se crearon 1.000 millones de ZRO. Más de la mitad fue para inversores y equipo, que los reciben poco a
            poco. Ese reparto por plazos se llama <Termino slug="vesting">vesting</Termino>.
          </p>
        </div>
        <PanelDatos color="menta" rotulo="A quién le tocaron los 1.000 millones" titulo="El 57 % es de inversores y equipo">
          <ul className="lz-barras gbc-pasteles">
            {REPARTO.map((r) => (
              <li key={r.nombre}>
                <span className="lz-barra-nombre">{r.nombre}</span>
                <span className="lz-barra" aria-hidden="true"><i style={{ width: `${r.ancho}%` }} /></span>
                <strong>{r.cifra}</strong>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            <strong>Quedan seis pagos, el día 20 de cada mes, de enero a junio de 2027.</strong> Son unos 23,6 millones de
            ZRO al mes: 13 para inversores y 10,6 para el equipo. Al precio de hoy, 13,5 millones de euros mensuales.
          </p>
          <p>
            Desbloquear no es vender. LayerZero dice que, a 31 de mayo de 2026, los inversores conservaban el 63,8 % de lo
            recibido. También dice que parte del equipo cobra más despacio de lo que marca el calendario general.
          </p>
        </div>
        <Practica titulo="Cuánto pesan los ZRO que quedan por salir">
          <GuideLayerzeroDesbloqueos />
        </Practica>
        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            Un ejemplo. Si de aquí a junio se vende el 36 % de lo desbloqueado, saldrían 51 millones de ZRO. Harían falta
            29,3 millones de euros nuevos para absorberlos al precio de hoy. Sin ese dinero, el mismo valor repartido entre
            más monedas dejaría 500 euros en unos 464. Eso es la <Termino slug="dilucion">dilución</Termino>.
          </p>
          <h3 className="gbc-sub">Por qué ha caído ZRO en diciembre de 2026</h3>
          <p>
            Entre el 2 y el 6 de diciembre, ZRO pasó de 1,02 a 0,63 euros: un 38 % menos. En esos mismos días Bitcoin cayó
            un 28 %. <strong>La mayor parte del golpe coincidió con un desplome de todo el mercado.</strong> Después,
            Bitcoin recuperó parte y ZRO no.
          </p>
          <p>
            Lo que cayó de más no tiene una causa demostrada. En las mismas fechas arrancó Zero, quedaron libres 183
            millones de ZRO de la Fundación y siguieron los desbloqueos. Son coincidencias: no hemos encontrado un
            comunicado ni un dato que pruebe cuál pesó.
          </p>
        </div>
        <GuiaNota>
          <div className="gbc-nota-titulo">La capitalización también engaña</div>
          <div className="gbc-nota-cuerpo">
            <p>El 7 de diciembre, CoinGecko pasó a contar 655,4 millones de ZRO en circulación, cuando antes contaba 400.
            La capitalización subió de golpe sin que nadie comprara nada. Por eso, para comparar con el pasado, mira el
            precio.</p>
          </div>
        </GuiaNota>
        <p className="gbc-fuente">
          Reparto: Fundación LayerZero. Pagos: cálculo propio con ese calendario, contrastado con DefiLlama. Precios en
          euros a las 00:00 UTC: CoinGecko.
        </p>
      </GuiaSeccion>

      {/* ── 7 ── */}
      <GuiaSeccion
        id="zero"
        n={7}
        color="lila"
        rotulo="Lo nuevo"
        titulo="Zero, la blockchain de LayerZero, y el staking de ZRO"
        enUnaLinea="Zero funciona desde diciembre de 2026, pero a medias: el staking se bloquea hasta el 31 de marzo de 2027 y se apunta en una base de datos."
      >
        <div className="gbc-body">
          <p>
            Hasta ahora LayerZero solo llevaba mensajes. En diciembre de 2026 abrió Zero, su propia{" "}
            <Termino slug="capa-1">red de primera capa</Termino>. Se presentó con nombres como Citadel Securities, DTCC o
            Google Cloud, y con el objetivo de 2 millones de operaciones por segundo. Conviene separar lo que ya funciona
            de lo anunciado.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Ya funciona</th><th>Todavía es un anuncio</th></tr></thead>
            <tbody>
              <tr><td>La red, con más de 40 validadores</td><td>Los 2 millones de operaciones por segundo: es un objetivo, no una medida</td></tr>
              <tr><td>Usar los contratos que ya hay</td><td>Que cualquiera publique los suyos: hoy hace falta permiso</td></tr>
              <tr><td>Bloquear ZRO en staking</td><td>La zona de staking y votaciones, prevista para el 31 de marzo de 2027</td></tr>
              <tr><td>ATLAS, para intercambiar</td><td>El uso real por parte de los grandes bancos y bolsas</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body" style={{ marginTop: 26 }}>
          <h3 className="gbc-sub">Qué te espera si haces staking de ZRO</h3>
          <p>
            Bloqueas tus ZRO para respaldar a los validadores y cobras ZRO nuevos. La red crea un 1 % más al año y lo
            reparte. El simulador oficial da un <strong>3,03 % anual</strong> si participa el 30 % de las monedas, ya
            descontada la comisión del 10 %. Si participa más gente, toca a menos.
          </p>
          <p>
            La recompensa es pequeña al lado del precio: ZRO ha bajado un 42 % en un mes. Y <strong>no puedes salir antes
            del 31 de marzo de 2027</strong>, más hasta siete días de espera. Tampoco hay{" "}
            <Termino slug="slashing">penalizaciones</Termino> si el validador falla: solo dejas de cobrar.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/layerzero/staking-base-de-datos.webp">La documentación oficial: la zona de staking aún no funciona y, hasta entonces, una base de datos fuera de la cadena apunta cada depósito</GuiaCaptura>
        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            Ese detalle importa. Tus ZRO están en la cadena, pero la cuenta de quién tiene qué la lleva, de momento, una
            base de datos. Durante estos meses confías en quien la gestiona.
          </p>
        </div>
        <p className="gbc-fuente">Zero, permisos y staking: documentación y blog de LayerZero, 27 de diciembre de 2026.</p>
      </GuiaSeccion>

      {/* ── 8 ── */}
      <GuiaSeccion
        id="espana"
        n={8}
        color="menta"
        rotulo="Si vives en España"
        titulo="LayerZero desde España: comprar ZRO y qué pide Hacienda"
        enUnaLinea="ZRO se compra con euros en Kraken, Bitvavo y Bit2Me, y cambiarlo por otra cripto ya tributa."
      >
        <div className="gbc-body">
          <p>
            <strong>Comprar.</strong> El 27 de diciembre de 2026 tenían ZRO con euros Kraken, Bitvavo y Bit2Me, tres{" "}
            <Termino slug="exchange">exchanges</Termino> autorizados bajo <Termino slug="mica">MiCA</Termino>. La diferencia
            entre el precio de compra y el de venta, el <Termino slug="spread">spread</Termino>, era del 0,16 % en Bitvavo
            y del 0,35 % en Kraken.
          </p>
          <p>
            <strong>Sacarlo a tu <Termino slug="wallet">cartera</Termino>.</strong> ZRO existe en varias redes. Bitvavo
            solo lo envía por <Link href="/guias/ethereum">Ethereum</Link> y cobra 1,7 ZRO, unos 97 céntimos. Antes de
            enviar, comprueba que el destino acepta ZRO en esa misma red. Haz primero una prueba pequeña.
          </p>
          <p>
            <strong>Hacienda.</strong> Tener ZRO guardado no tributa como ganancia. Cuenta lo que haces con él:
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Lo que haces</th><th>Lo que ve Hacienda</th></tr></thead>
            <tbody>
              <tr><td><strong>Vendes ZRO por euros</strong></td><td><Termino slug="ganancia-patrimonial">Ganancia o pérdida</Termino>, con el método <Termino slug="fifo">FIFO</Termino></td></tr>
              <tr><td><strong>Cambias ZRO por otra cripto</strong></td><td>Una <Termino slug="permuta">permuta</Termino>: tributa como una venta</td></tr>
              <tr><td><strong>Cobras el staking</strong></td><td><Termino slug="rendimiento-del-capital-mobiliario">Rendimiento del capital mobiliario</Termino>, por su valor el día que lo recibes (consulta V1766-22)</td></tr>
              <tr><td><strong>Pasas ZRO de una red a otra</strong></td><td>Nada, si sigue siendo tuyo y es el mismo ZRO. Guarda el registro</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">
          Mercados y retirada: API de cada plataforma, 27 de diciembre de 2026. Autorizaciones: registro de ESMA. El
          método completo, en la guía de{" "}
          <Link href="/guias/fiscalidad-cripto-espana">fiscalidad de las criptomonedas en España</Link>.
        </p>
      </GuiaSeccion>

      {/* ── 9 ── */}
      <GuiaSeccion
        id="riesgos"
        n={9}
        color="coral"
        rotulo="Lo que puede salir mal"
        titulo="Riesgos de LayerZero y de comprar ZRO, con cifras"
        enUnaLinea="El protocolo puede ir bien y la moneda mal: son dos riesgos distintos."
      >
        <div className="gbc-body">
          <ul>
            <li><strong>Más monedas en camino.</strong> 141,75 millones de ZRO hasta junio de 2027, el 21,6 % de lo que circula. Las recompras de diciembre fueron de 0,15 millones.</li>
            <li><strong>Uso sin ingresos.</strong> La comisión por mensaje sigue en cero tras cuatro votaciones. Nadie garantiza que la próxima salga adelante.</li>
            <li><strong>Mucho peso de una empresa.</strong> LayerZero Labs verificaba en el 95 % de los mensajes de nuestra muestra y controla los ajustes por defecto.</li>
            <li><strong>La aplicación que uses.</strong> Tu dinero está tan seguro como la configuración que haya elegido ella. KelpDAO perdió 292 millones de dólares con una firma.</li>
            <li><strong>Un juicio abierto.</strong> La demanda de Kelp sigue sin sentencia.</li>
            <li><strong>Una red recién nacida.</strong> En Zero, el staking no permite salir hasta el 31 de marzo de 2027.</li>
            <li><strong>El precio.</strong> Quien compró en el máximo de 2024 conserva unos 8 euros de cada 100.</li>
          </ul>
        </div>
        <DisclaimerRiesgo variante="general" />
      </GuiaSeccion>

      {/* ── 10 ── */}
      <GuiaSeccion
        id="preguntas"
        n={10}
        color="amarillo"
        rotulo="Dudas"
        titulo="Preguntas frecuentes sobre LayerZero"
        enUnaLinea="Lo que más se confunde: LayerZero no es un puente, ZRO no es necesario para usarlo y el reparto gratuito ya pasó."
      >
        <div className="gbc-body lz-preguntas">
          <h3>¿LayerZero es una blockchain?</h3>
          <p>
            El sistema de mensajes, no: son contratos repartidos por más de cien redes y operadores que comprueban. Lo que
            sí es una blockchain es Zero, la red que la misma empresa abrió en diciembre de 2026.
          </p>
          <h3>¿Han hackeado LayerZero?</h3>
          <p>
            Entraron en los sistemas de LayerZero Labs y engañaron a su verificador; así se produjo el robo de KelpDAO.
            Según la empresa, los contratos del protocolo no fallaron. Afectó a una sola aplicación.
          </p>
          <h3>¿Necesito ZRO para usar aplicaciones con LayerZero?</h3>
          <p>
            No. Pagas en la moneda de la red desde la que envías, por ejemplo ETH. Muchas veces ni sabrás que LayerZero
            está detrás. La excepción es la red Zero, donde el gas se paga en ZRO.
          </p>
          <h3>¿Habrá otro reparto gratuito de ZRO?</h3>
          <p>
            La Fundación dice que no hay planes. El <Termino slug="airdrop">airdrop</Termino> fue en junio de 2024: 85
            millones de ZRO para 1,28 millones de carteras. Para reclamarlos había que donar 10 centavos de dólar por
            moneda, algo que se criticó mucho. Si una web te ofrece hoy reclamar ZRO, desconfía.
          </p>
          <h3>¿Qué diferencia hay entre LayerZero y Chainlink?</h3>
          <p>
            Chainlink nació para llevar datos del mundo real, como precios, a las blockchains: es un{" "}
            <Termino slug="oraculo">oráculo</Termino>. Con CCIP también envía mensajes entre redes, y ahí compite con
            LayerZero. KelpDAO anunció que se cambiaba a CCIP tras el robo.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── Anuncio final ── */}
      <GuiaAnuncio producto="cursos" estado={d.estado} />

      <section id="quiz" className="gbc-section">
        <div className="gbc-gc">
          <h2 className="sr-only">Comprueba lo que sabes de LayerZero</h2>
          {d.isRegistered ? <GuideLayerzeroQuiz /> : <GuideQuizCuenta slug={SLUG} />}
        </div>
      </section>

      <GuiaFinal slug={SLUG}>
        <GuideInteractions {...d.interacciones} />
      </GuiaFinal>
      <Footer />
    </div>
  );
}
