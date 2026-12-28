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
import GuiaNota from "@/components/guias/GuiaNota";
import { datosDeGuia } from "@/lib/guiaDatos";
import GuideXrpConsensus from "./GuideXrpConsensus";
import GuideXrpQuiz from "./GuideXrpQuiz";
import "./xrp.css";

/**
 * Guía «Qué es XRP». Revisada a fondo el 28-12-2026. Consulta objetivo: «qué es xrp».
 *
 * Lo que tiene y las demás no: el calendario del bloqueo de Ripple leído en la
 * propia red, cuántos XRP se quedó en diciembre, cuántos validadores bastan
 * para parar la red y la cuenta de «¿llegará a 10 o a 100 dólares?».
 *
 * LO QUE CADUCA, y de dónde sale cada cifra (todo leído el 28-12-2026; el
 * detalle, en informes/guia-xrp-hoja-de-datos.md):
 *  · Precio, puesto, máximo y oferta en circulación: CoinGecko, en euros. El
 *    dólar, a 0,936 euros (precio de RLUSD ese día).
 *  · Bloqueos de Ripple, XRP destruidos y ritmo de la red: consulta propia a un
 *    nodo del XRP Ledger y XRPSCAN. Cambia el día 1 de cada mes.
 *  · Total de Ripple: ripple.com/xrp, que lo publica cada trimestre.
 *  · Validadores: las dos listas publicadas (vl.ripple.com y unl.xrplf.org).
 *  · Caso SEC: comunicado 26369 de la SEC. Mercancía digital: documento 33-11412.
 *  · Votación de los préstamos: XRPSCAN.
 *  · Fondos cotizados: prensa, mediados de diciembre de 2026.
 *  · Retirada y mercados en euros: API de Kraken y Bitvavo. BBVA: su web.
 * Al revisarla se cambia también el quiz.
 */
export const metadata = metadatosGuia("xrp", {
  alternates: { canonical: "/guias/xrp" },
  title: "Qué es XRP y en qué se diferencia de Ripple",
  description:
    "Qué es XRP, para qué sirve y por qué no es lo mismo que Ripple: cuántos XRP guarda la empresa, por qué baja, cómo acabó el juicio y cómo se compra en España.",
  openGraph: {
    title: "Qué es XRP y en qué se diferencia de Ripple",
    description:
      "Cuántos XRP controla Ripple, leído en la propia red; cómo terminó el caso de la SEC y qué haría falta para llegar a 10 dólares. Con simulador y quiz.",
    type: "article",
  },
});

const SLUG = "xrp";

const SECCIONES = [
  { id: "que-es", label: "XRP y Ripple" },
  { id: "casos-de-uso", label: "Para qué sirve" },
  { id: "como-funciona", label: "Cómo funciona" },
  { id: "tokenomics", label: "Cuántos hay" },
  { id: "precio", label: "Por qué baja" },
  { id: "estado-actual", label: "El juicio" },
  { id: "comparativa", label: "XRP y otras" },
  { id: "espana", label: "Desde España" },
  { id: "riesgos", label: "Riesgos" },
  { id: "preguntas", label: "Preguntas" },
  { id: "quiz", label: "Quiz" },
];

/** Reparto de los XRP que existen. Ripple, a 30-9-2026: 36.809 M, de ellos 31.700 M bloqueados. */
const REPARTO = [
  { nombre: "Bloqueados por Ripple", cifra: "31.700 M", ancho: 31.7 },
  { nombre: "En las carteras de Ripple", cifra: "5.109 M", ancho: 5.1 },
  { nombre: "En manos de los demás", cifra: "63.176 M", ancho: 63.2 },
];

/** Cambio en doce meses, en euros. CoinGecko, 28-12-2026. */
const CAIDAS = [
  { nombre: "XRP", cifra: "−59,1 %", ancho: 59.1 },
  { nombre: "Solana", cifra: "−52,9 %", ancho: 52.9 },
  { nombre: "Stellar", cifra: "−50,4 %", ancho: 50.4 },
  { nombre: "Bitcoin", cifra: "−45,3 %", ancho: 45.3 },
];

function Barras({ filas }: { filas: { nombre: string; cifra: string; ancho: number }[] }) {
  return (
    <ul className="xrp-barras gbc-pasteles">
      {filas.map((f) => (
        <li key={f.nombre}>
          <span className="xrp-barra-nombre">{f.nombre}</span>
          <span className="xrp-barra" aria-hidden="true"><i style={{ width: `${f.ancho}%` }} /></span>
          <strong>{f.cifra}</strong>
        </li>
      ))}
    </ul>
  );
}

export default async function XrpPage() {
  const d = await datosDeGuia(SLUG);

  return (
    <div className="gbc-wrap">
      <GuideBreadcrumbJsonLd slug={SLUG} />
      <SiteNav {...d.nav} />

      <header className="gbc-hero">
        <h1 className="gbc-hero-title">
          Qué es XRP<br />
          <span className="gbc-hero-gold">y en qué se diferencia de Ripple</span>
        </h1>
        <p className="gbc-respuesta">
          <strong>XRP es una criptomoneda pensada para enviar dinero en segundos y por menos de un céntimo. Ripple es una
          empresa.</strong>{" "}
          No son lo mismo: XRP funciona en una red pública, el XRP Ledger, y Ripple es la compañía que más la usa y la
          promueve. Eso sí, guarda algo más de un tercio de todos los XRP que existen.
        </p>
        <p className="gbc-revisado">Revisada el <strong>28 de diciembre de 2026</strong> · Datos leídos en la propia red y en las webs oficiales ese día</p>
      </header>

      <GuiaIndice slug={SLUG} secciones={SECCIONES} />

      {/* ── 1 ── */}
      <GuiaSeccion
        id="que-es"
        n={1}
        color="cielo"
        rotulo="Lo básico"
        titulo="¿Ripple y XRP son lo mismo?"
        enUnaLinea="Ripple es la empresa, XRP es la moneda y el XRP Ledger es la red donde se mueve; si compras XRP no compras una parte de Ripple."
      >
        <div className="gbc-body">
          <p>
            No, aunque mucha gente dice «comprar Ripple» cuando quiere decir comprar XRP. Son tres cosas distintas:
          </p>
          <ul>
            <li><strong>XRP</strong> es la moneda. Se compra, se vende y se envía, como bitcoin.</li>
            <li><strong>El XRP Ledger</strong> es la red, una <Termino slug="blockchain">blockchain</Termino> pública en marcha desde 2012. Su <Termino slug="codigo-abierto">código es abierto</Termino> y cualquiera puede usarla.</li>
            <li><strong>Ripple</strong> es una empresa privada de Estados Unidos. Vende a bancos y empresas servicios de pago y de custodia.</li>
          </ul>
        </div>
        <GuiaCaptura archivo="/capturas/xrp/ripple-xrp-diferencias.webp">
          La propia Ripple lo separa en su web: XRP es la moneda de la red, y Ripple, una empresa que la usa y que tiene XRP.
        </GuiaCaptura>
        <div className="gbc-body">
          <p>
            La red la crearon David Schwartz, Jed McCaleb y Arthur Britto. La empresa llegó después, ese mismo 2012, y
            recibió de regalo 80.000 de los 100.000 millones de XRP. De ahí viene la confusión, y también la mayor crítica
            que recibe.
          </p>
          <p>
            <strong>Tener XRP no te hace accionista.</strong> No cobras beneficios de Ripple ni votas en ella. Y si Ripple
            cerrara, la red podría seguir, porque la mantienen otros muchos.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>XRP en cifras</th><th>28 de diciembre de 2026</th></tr></thead>
            <tbody>
              <tr><td><strong>Precio de 1 XRP</strong></td><td>0,72 euros</td></tr>
              <tr><td><strong><Termino slug="market-cap">Capitalización</Termino></strong></td><td>45.730 millones de euros, puesto 6</td></tr>
              <tr><td><strong><Termino slug="ath">Máximo histórico</Termino></strong></td><td>3,28 euros, el 16 de enero de 2025: hoy está <strong>un 78 %</strong> por debajo</td></tr>
              <tr><td><strong>En el último año</strong></td><td>Ha perdido un 59 %</td></tr>
              <tr><td><strong>XRP <Termino slug="oferta-circulante">en circulación</Termino></strong></td><td>63.747 millones, de casi 100.000 creados</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">Precio, puesto, máximo y monedas: CoinGecko, en euros. Origen de la red y de la empresa: ripple.com.</p>
      </GuiaSeccion>

      {/* ── 2 ── */}
      <GuiaSeccion
        id="casos-de-uso"
        n={2}
        color="menta"
        rotulo="Uso real"
        titulo="Para qué sirve XRP y quién lo usa de verdad"
        enUnaLinea="XRP sirve para enviar dinero y como paso intermedio entre dos monedas, pero un banco puede trabajar con Ripple sin tocar un solo XRP."
      >
        <div className="gbc-body">
          <p>
            Su idea de partida es ser una <strong>moneda puente</strong>. Imagina una empresa que cobra en dólares y tiene que
            pagar en pesos. Lo normal es tener dinero parado en una cuenta de cada país. Con XRP, los dólares se cambian a
            XRP, viajan en segundos y se cambian a pesos al llegar.
          </p>
          <p>
            En esta red se hacen hoy estas cosas:
          </p>
          <ul>
            <li><strong>Enviar dinero.</strong> Un envío cuesta de media unos 0,0004 XRP, mucho menos de un céntimo, y queda cerrado en unos 4 segundos.</li>
            <li><strong>Cambiar monedas.</strong> La red lleva dentro un <Termino slug="dex">mercado de intercambio</Termino>, sin una empresa en medio.</li>
            <li><strong>Mover <Termino slug="stablecoin">stablecoins</Termino> y activos.</strong> Ahí circula una parte de RLUSD, el dólar digital de Ripple, y <Termino slug="tokenizacion">versiones digitales</Termino> de bonos y fondos.</li>
          </ul>
          <h3 className="gbc-sub">¿Los bancos usan XRP?</h3>
          <p>
            Menos de lo que se cuenta. Trabajar con Ripple no es usar XRP. El ejemplo lo tenemos en casa: BBVA contrató en
            septiembre de 2025 la tecnología de custodia de Ripple para España, y con ella guarda{" "}
            <strong>bitcoin y ether</strong>, las dos únicas criptomonedas que vende aquí a particulares.
          </p>
          <p>
            Además, Ripple tiene ahora su propia stablecoin, que puede hacer el mismo papel de puente sin cambiar de precio
            por el camino. El 28 de diciembre de 2026 había unos 3.170 millones de RLUSD. Y{" "}
            <strong>tres de cada cuatro no están en la red de XRP, sino en Ethereum</strong>.
          </p>
        </div>
        <p className="gbc-fuente">Coste y tiempo: media de los últimos 30 días, XRPSCAN. RLUSD por redes: DefiLlama, 28 de diciembre de 2026. BBVA: comunicado de Ripple del 9 de septiembre de 2025 y web de BBVA.</p>
      </GuiaSeccion>

      {/* ── 3 ── */}
      <GuiaSeccion
        id="como-funciona"
        n={3}
        color="lila"
        rotulo="Por dentro"
        titulo="Cómo funciona el XRP Ledger sin mineros"
        enUnaLinea="Un grupo de 35 validadores conocidos se pone de acuerdo cada 4 segundos; Ripple lleva uno, y ninguno cobra por hacerlo."
      >
        <div className="gbc-body">
          <p>
            En Bitcoin, miles de máquinas compiten por escribir cada bloque. Aquí no hay carrera. Unos servidores llamados{" "}
            <Termino slug="validador">validadores</Termino> comparan qué operaciones han recibido y ajustan sus versiones
            hasta que coinciden. Cuando está de acuerdo más o menos el 80 %, el bloque se cierra y no se puede deshacer.
          </p>
          <p>
            Es otra forma de <Termino slug="mecanismo-de-consenso">ponerse de acuerdo</Termino>, distinta de la{" "}
            <Termino slug="prueba-de-trabajo">prueba de trabajo</Termino> de Bitcoin. Pruébalo:
          </p>
        </div>

        <GuideXrpConsensus />

        <div className="gbc-body" style={{ marginTop: 28 }}>
          <h3 className="gbc-sub">Quién elige a los validadores</h3>
          <p>
            Cada servidor tiene una lista de validadores de los que se fía. Se llama UNL, por sus siglas en inglés, y casi
            todos usan la que viene recomendada. La publican Ripple y la fundación del XRP Ledger.
          </p>
          <p>
            Hemos leído las dos listas: el 28 de diciembre de 2026 <strong>eran idénticas, con 35 validadores</strong>.
            Uno es de Ripple. Entre los demás hay universidades, como las de Kansas y Nicosia, y empresas del sector. Fuera de
            la lista hay más de cien, pero no cuentan para quien usa la recomendada.
          </p>
          <p>
            Ese número tiene una consecuencia. <strong>Si fallan 8 de los 35, la red se para</strong>, porque ya no se llega
            al acuerdo. No se pierde dinero, pero no se mueve. Para colar una operación falsa tendrían que ponerse de acuerdo
            más de 28.
          </p>
          <p>
            Los cambios de las reglas también se votan. Necesitan más del 80 % de los apoyos durante dos semanas seguidas.
            Ahora mismo hay uno parado: los préstamos dentro de la red. En noviembre tenía los votos, y el 1 de diciembre se
            los retiraron al encontrar fallos en el código.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/xrp/enmiendas-red-xrp.webp">
          La votación de los préstamos el 28 de diciembre: 10 apoyos de 35, y hacen falta 29.
        </GuiaCaptura>
        <p className="gbc-fuente">Funcionamiento: documentación de xrpl.org. Validadores: listas publicadas en vl.ripple.com y unl.xrplf.org. Votación: XRPSCAN; retirada de los votos, prensa especializada.</p>
      </GuiaSeccion>

      {/* ── 4 ── */}
      <GuiaSeccion
        id="tokenomics"
        n={4}
        color="cielo"
        rotulo="La moneda"
        titulo="Cuántos XRP hay y cuántos controla Ripple"
        enUnaLinea="Se crearon 100.000 millones de XRP en 2012 y no habrá más; Ripple conserva unos 36.800 millones, casi todos bloqueados por fechas."
      >
        <div className="gbc-body">
          <p>
            Todas las monedas se crearon de golpe, así que <strong>es una moneda limitada</strong>. Quien decide cuántos llegan al
            mercado es, sobre todo, Ripple:
          </p>
        </div>
        <PanelDatos color="cielo" rotulo="Reparto de los XRP que existen" titulo="Ripple tiene 37 de cada 100">
          <Barras filas={REPARTO} />
        </PanelDatos>
        <p className="gbc-fuente">M: millones de XRP. Datos publicados por Ripple en su web, a 30 de septiembre de 2026.</p>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <h3 className="gbc-sub">El bloqueo, mes a mes</h3>
          <p>
            Desde 2017, Ripple guarda la mayor parte en un <em>escrow</em>: un candado con fecha que nadie puede abrir antes,
            tampoco ella. El día 1 de cada mes se sueltan 1.000 millones. Ripple aparta una parte y vuelve a bloquear el
            resto al final de la cola.
          </p>
          <p>
            Lo hemos leído en la propia red. El 1 de diciembre de 2026 se soltaron 1.000 millones:{" "}
            <strong>700 volvieron al candado y 300 pasaron a otra cartera de Ripple</strong>. En noviembre pasó lo mismo.
            Quedan 30.800 millones bloqueados, repartidos en tramos hasta julio de 2029.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/xrp/escrow-ripple.webp">
          Los candados de una de las cuentas de Ripple. El último es de diciembre: 300 millones que no se podrán tocar hasta el 1 de julio de 2029.
        </GuiaCaptura>
        <div className="gbc-body">
          <p>
            Que Ripple aparte 300 millones no quiere decir que los venda todos ese mes. Es lo que puede usar. A precio de hoy
            son unos 215 millones de euros.
          </p>
          <h3 className="gbc-sub">¿XRP es deflacionario?</h3>
          <p>
            Sobre el papel, sí. En la práctica, casi nada. Cada envío <Termino slug="quema-de-tokens">destruye</Termino> una
            pizca de XRP, que no cobra nadie. En catorce años han desaparecido 14,5 millones, <strong>un 0,014 % del
            total</strong>. En el último año fueron unas 215.000 monedas. Comparado con los 300 millones que Ripple aparta en un
            solo mes, no se nota.
          </p>
        </div>
        <p className="gbc-fuente">Bloqueos y XRP destruidos: consulta propia a un nodo del XRP Ledger, 28 de diciembre de 2026. Comisiones del último año: XRPSCAN.</p>
      </GuiaSeccion>

      <GuiaAnuncio producto="portfolio" variante="compacto" estado={d.estado} />

      {/* ── 5 ── */}
      <GuiaSeccion
        id="precio"
        n={5}
        color="amarillo"
        rotulo="El precio"
        titulo="Por qué baja XRP y si puede llegar a 10 o a 100 dólares"
        enUnaLinea="XRP cae con todo el mercado, aunque este año más que Bitcoin; para valer 10 dólares, toda la red tendría que valer 13 veces lo de hoy."
      >
        <div className="gbc-body">
          <p>
            Nadie puede señalar una sola causa. Lo primero es mirar alrededor: en el último año ha caído casi todo, y esta moneda algo más.
          </p>
        </div>
        <PanelDatos color="amarillo" rotulo="Cambio de precio en doce meses, en euros" titulo="XRP ha caído más que Bitcoin">
          <Barras filas={CAIDAS} />
        </PanelDatos>
        <p className="gbc-fuente">CoinGecko, 28 de diciembre de 2026.</p>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>Además, hay tres cosas propias que pueden pesar:</p>
          <ul>
            <li><strong>Sale dinero de sus fondos.</strong> Los <Termino slug="etp">fondos cotizados</Termino> de XRP de Estados Unidos, que empezaron en noviembre de 2025, perdieron en diciembre más de 36 millones de dólares. Es su peor mes, según la prensa.</li>
            <li><strong>La oferta de Ripple.</strong> Cada mes aparta millones de monedas que puede vender.</li>
            <li><strong>Las novedades que no llegan.</strong> Los préstamos dentro de la red se esperaban para diciembre y siguen sin fecha.</li>
          </ul>
          <p>
            Cuando sube, suele ser al revés: tira el mercado entero o llega una buena noticia. Cuando se cerró su
            juicio, en agosto de 2025, subió alrededor de un 11 %, según la prensa.
          </p>
          <h3 className="gbc-sub">¿Puede llegar XRP a 10, 100 o 1.000 dólares?</h3>
          <p>
            No lo sabe nadie. Pero sí se puede calcular <strong>qué tendría que pasar</strong>: se multiplica el precio por
            los 63.747 millones de XRP en circulación y se compara con lo que vale Bitcoin.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Si 1 XRP valiera…</th><th>Todo XRP valdría</th><th>Frente a hoy</th><th>Frente a Bitcoin</th></tr></thead>
            <tbody>
              <tr><td><strong>3,28 euros</strong>, su récord</td><td>209.000 millones de euros</td><td>4,6 veces más</td><td>El 23 %</td></tr>
              <tr><td><strong>10 dólares</strong></td><td>597.000 millones de euros</td><td>13 veces más</td><td>El 66 %</td></tr>
              <tr><td><strong>100 dólares</strong></td><td>6 billones de euros</td><td>130 veces más</td><td>6,6 veces Bitcoin</td></tr>
              <tr><td><strong>1.000 dólares</strong></td><td>60 billones de euros</td><td>1.300 veces más</td><td>66 veces Bitcoin</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">Cálculo propio con precios de CoinGecko del 28 de diciembre de 2026 y el dólar a 0,936 euros. Un billón es un millón de millones.</p>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Hay un freno más. Si algún día circularan también los de Ripple, habría un 57 % más de monedas. Haría falta
            un 57 % más de dinero solo para que el precio se quedara igual.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── 6 ── */}
      <GuiaSeccion
        id="estado-actual"
        n={6}
        color="lila"
        rotulo="Los tribunales"
        titulo="Cómo terminó el juicio de la SEC contra Ripple"
        enUnaLinea="El caso se cerró el 7 de agosto de 2025: Ripple paga 125 millones de dólares, y vender XRP en un exchange no se considera vender acciones."
      >
        <div className="gbc-body">
          <p>
            La SEC, el supervisor de la bolsa de Estados Unidos, demandó a Ripple en diciembre de 2020. Decía que había vendido
            XRP como si fueran acciones, sin registrarlas. Duró casi cinco años:
          </p>
          <ul>
            <li><strong>Julio de 2023.</strong> La jueza Analisa Torres da la razón a cada parte en algo. Las ventas de Ripple en los exchanges, a compradores que no sabían a quién compraban, no eran venta de valores. Las que hizo directamente a grandes inversores, sí.</li>
            <li><strong>2024.</strong> La condena: una multa de 125.035.150 dólares y la prohibición de repetir ese tipo de ventas.</li>
            <li><strong>2025.</strong> Ripple y la SEC piden juntas bajar la multa a 50 millones. La jueza se niega.</li>
            <li><strong>7 de agosto de 2025.</strong> Los dos retiran sus recursos. El caso se cierra y la condena sigue en pie.</li>
          </ul>
          <p>
            <strong>¿Ganó Ripple?</strong> A medias. Salvó las ventas en los exchanges, que es lo que importa a quien compra
            XRP, pero pagó por las otras.
          </p>
          <h3 className="gbc-sub">Qué es XRP hoy para la ley de Estados Unidos</h3>
          <p>
            El 17 de marzo de 2026, la SEC publicó un documento que pone a XRP como ejemplo de{" "}
            <strong>mercancía digital</strong>, junto a Bitcoin, Ether y otras trece monedas. Eso la aleja de las acciones.
          </p>
          <p>
            No es una ley, y otro equipo podría cambiarlo. La que iba a dejarlo fijado, llamada Clarity, no superó una votación
            clave en el Senado el 15 de septiembre de 2026.
          </p>
        </div>
        <p className="gbc-fuente">Comunicado de la SEC número 26369, del 7 de agosto de 2025, y documento 33-11412, de marzo de 2026. Petición de rebaja: prensa. Ley Clarity: Ripple, 15 de septiembre de 2026.</p>
        <GuiaNota color="menta">
          <div className="gbc-nota-titulo">Y en Europa</div>
          <div className="gbc-nota-cuerpo">
            <p>
              Aquí manda <Termino slug="mica">MiCA</Termino>. Ripple anunció el 6 de julio de 2026 que tenía el permiso de
              Luxemburgo para dar servicio a empresas en toda la zona. Es un permiso para Ripple, no un sello de calidad para XRP.
            </p>
          </div>
        </GuiaNota>
      </GuiaSeccion>

      {/* ── 7 ── */}
      <GuiaSeccion
        id="comparativa"
        n={7}
        color="menta"
        rotulo="Cara a cara"
        titulo="XRP vs Bitcoin, Solana y Stellar: en qué se diferencian"
        enUnaLinea="Bitcoin busca ser escaso, Solana mover aplicaciones y Stellar hace casi lo mismo que XRP, pero con una fundación detrás en vez de una empresa."
      >
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th></th><th>XRP</th><th>Bitcoin</th><th>Solana</th><th>Stellar (XLM)</th></tr></thead>
            <tbody>
              <tr><td><strong>Para qué nació</strong></td><td>Pagos entre monedas</td><td>Dinero sin bancos</td><td>Aplicaciones rápidas</td><td>Pagos y remesas</td></tr>
              <tr><td><strong>Quién la protege</strong></td><td>35 validadores de confianza</td><td><Termino slug="minero">Mineros</Termino></td><td>Validadores con dinero en juego</td><td>Validadores de confianza</td></tr>
              <tr><td><strong>Monedas nuevas</strong></td><td>No</td><td>Sí, hasta 21 millones</td><td>Sí, cada año</td><td>No</td></tr>
              <tr><td><strong>Quién pesa más</strong></td><td>Ripple, una empresa</td><td>Nadie en concreto</td><td>Su fundación y empresas afines</td><td>Una fundación</td></tr>
              <tr><td><strong><Termino slug="tvl">Dinero en sus aplicaciones</Termino></strong></td><td>24 M€</td><td>—</td><td>3.796 M€</td><td>165 M€</td></tr>
              <tr><td><strong>Vale en total</strong></td><td>45.730 M€</td><td>903.801 M€</td><td>32.660 M€</td><td>3.704 M€</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">M€: millones de euros. Valor total: CoinGecko. Dinero en aplicaciones: DefiLlama, con el dólar a 0,936 euros. Todo, del 28 de diciembre de 2026.</p>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            <strong>Con <Link href="/guias/bitcoin">Bitcoin</Link></strong> la diferencia es el reparto. Bitcoin no tuvo una
            empresa que se quedara con un tercio. A cambio, XRP tarda 4 segundos donde Bitcoin tarda unos 10 minutos.
          </p>
          <p>
            <strong>Con <Link href="/guias/solana">Solana</Link></strong> cambia el uso. XRP vale más en total, pero en las
            aplicaciones de Solana hay unas 160 veces más dinero.
          </p>
          <p>
            <strong>Con <Link href="/guias/stellar">Stellar</Link></strong> hay parentesco: Jed McCaleb ayudó a crear las dos.
            XLM es su moneda, y en su guía las comparamos punto por punto.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── 8 ── */}
      <GuiaSeccion
        id="espana"
        n={8}
        color="cielo"
        rotulo="Si vives en España"
        titulo="Cómo comprar XRP en España, guardarlo y declararlo"
        enUnaLinea="XRP se compra con euros en exchanges autorizados como Kraken o Bitvavo; al enviarlo, comprueba siempre la etiqueta de destino."
      >
        <div className="gbc-body">
          <ol>
            <li><strong>Elige un <Termino slug="exchange">exchange</Termino> autorizado.</strong> El 28 de diciembre de 2026, Kraken y Bitvavo tenían XRP con euros. Los dos operan con permiso europeo. BBVA no lo vende.</li>
            <li><strong>Verifica tu identidad</strong> y envía euros por transferencia.</li>
            <li><strong>Compra XRP.</strong> No hace falta comprar uno entero: en Bitvavo el mínimo son 5 euros.</li>
            <li><strong>Decide dónde lo guardas.</strong> En el exchange es cómodo, pero dependes de él. En <Termino slug="wallet">tu cartera</Termino> mandas tú, y la <Termino slug="seed-phrase">frase de recuperación</Termino> es cosa tuya.</li>
          </ol>
          <h3 className="gbc-sub">Dos sorpresas al mover XRP</h3>
          <ul>
            <li><strong>La reserva.</strong> Una cartera nueva necesita 1 XRP para existir, unos 72 céntimos. Se queda apartado mientras la cartera exista: no lo puedes gastar.</li>
            <li><strong>La etiqueta de destino.</strong> Al enviar a un exchange hay que poner un número, el <Termino slug="memo">memo</Termino>, además de la dirección. Si lo olvidas, el dinero llega, pero no aparece en tu cuenta.</li>
          </ul>
          <p>
            Sacar XRP de Bitvavo cuesta 0,56 XRP, unos 40 céntimos, y hay que retirar al menos 10.
          </p>
          <h3 className="gbc-sub">Qué paga XRP a Hacienda</h3>
          <p>
            Comprar y guardar no paga. Venderlo por euros o cambiarlo por otra moneda, sí, si{" "}
            <Termino slug="ganancia-patrimonial">has ganado</Termino>. El cambio es una <Termino slug="permuta">permuta</Termino>,
            aunque no pases por euros. Pasarlo a tu propia cartera no cuenta.
          </p>
          <p>
            Un ejemplo: compraste 1.000 XRP a 0,50 euros y los vendes a 0,72. Ganas 220 euros y, si no tienes más ganancias,
            pagas el 19 %: 41,80 euros. Si has comprado varias veces, el criterio de Hacienda es que{" "}
            <Termino slug="fifo">se venden primero los más antiguos</Termino>. Si pierdes,{" "}
            <Termino slug="compensacion-de-perdidas">la pérdida se resta</Termino> de otras ganancias.
          </p>
        </div>
        <p className="gbc-fuente">
          Mercados, mínimo y retirada: API de Kraken y Bitvavo. Reserva: nodo del XRP Ledger. Todo, del 28 de diciembre de
          2026. Los impuestos, con detalle, en la guía de{" "}
          <Link href="/guias/fiscalidad-cripto-espana">fiscalidad de las criptomonedas en España</Link>.
        </p>
      </GuiaSeccion>

      {/* ── 9 ── */}
      <GuiaSeccion
        id="riesgos"
        n={9}
        color="coral"
        rotulo="Lo que puede salir mal"
        titulo="Los riesgos de XRP"
        enUnaLinea="XRP vale un 78 % menos que en su récord, una sola empresa tiene más de un tercio y sus propios clientes pueden usar Ripple sin comprarlo."
      >
        <div className="gbc-body">
          <ul>
            <li><strong>El precio.</strong> Quien puso 100 euros en el máximo de enero de 2025 tiene hoy unos 22. Esa <Termino slug="volatilidad">volatilidad</Termino> puede repetirse.</li>
            <li><strong>Una empresa con mucho poder.</strong> Ripple guarda unos 36.800 millones. Si vende deprisa, el precio lo nota.</li>
            <li><strong>Que Ripple crezca y XRP no.</strong> Los clientes pueden usar su custodia o su stablecoin sin comprar la moneda. El éxito de la empresa no se reparte entre quienes tienen la moneda.</li>
            <li><strong>Que la red se pare.</strong> Ya pasó: el 4 de febrero de 2025 estuvo alrededor de una hora sin cerrar bloques. No se perdieron fondos, pero durante ese rato no se podía enviar nada.</li>
            <li><strong>La competencia.</strong> Las stablecoins hacen pagos internacionales sin que el valor cambie por el camino.</li>
            <li><strong>Las reglas.</strong> Lo que hoy la protege en Estados Unidos es una sentencia y un documento de la SEC, no una ley.</li>
          </ul>
        </div>
        <GuiaNota color="coral">
          <div className="gbc-nota-titulo">Nadie regala XRP</div>
          <div className="gbc-nota-cuerpo">
            <p>
              Si un vídeo con la cara de un directivo de Ripple promete devolverte el doble de lo que envíes, es una
              estafa. Un envío de XRP no se puede deshacer.
            </p>
          </div>
        </GuiaNota>
        <p className="gbc-fuente">Precio: CoinGecko, 28 de diciembre de 2026. Posesiones de Ripple: ripple.com, 30 de septiembre de 2026. Parada de la red: prensa especializada, febrero de 2025.</p>
        <DisclaimerRiesgo variante="general" />
      </GuiaSeccion>

      {/* ── 10 ── */}
      <GuiaSeccion
        id="preguntas"
        n={10}
        color="amarillo"
        rotulo="Dudas sueltas"
        titulo="Preguntas frecuentes sobre XRP"
      >
        <div className="gbc-body xrp-preguntas">
          <h3>¿XRP es una buena inversión?</h3>
          <p>Depende de ti, y nadie te lo puede asegurar. A favor: es rápida, barata, muy conocida y ya no tiene el juicio encima. En contra: ha caído un 59 % en un año, una empresa controla más de un tercio y no paga nada por tenerla. Si no soportas verla caer a la mitad, no es para ti.</p>
          <h3>¿XRP es confiable?</h3>
          <p>La red lo es bastante: funciona desde 2012 y sus paradas han sido cortas. El precio, no: hoy vale casi cuatro quintas partes menos que en su récord. Y hay que fiarse de Ripple y de una lista de 35 validadores más de lo que exige Bitcoin.</p>
          <h3>¿Se puede minar XRP?</h3>
          <p>No. Todas las monedas se crearon en 2012. Si una aplicación te ofrece minarlas, no está minando: o es publicidad, o es un engaño.</p>
          <h3>¿XRP tiene staking?</h3>
          <p>No. Los validadores no cobran, así que la red no reparte recompensas. Si una plataforma te ofrece un interés por tus XRP, los está prestando o usando, y puedes perderlos si quiebra. No es el <Termino slug="staking">staking</Termino> de Ethereum o Solana.</p>
          <h3>¿Cuánto valdrá XRP en 2030?</h3>
          <p>Nadie lo sabe, y quien da una cifra se la inventa. Lo que sí tiene fecha es la oferta: el último candado de Ripple que hay hoy se abre en julio de 2029. Que salgan al mercado o se vuelvan a bloquear depende de la empresa.</p>
          <h3>¿Puede XRP superar a Bitcoin?</h3>
          <p>Para valer en total lo mismo que Bitcoin hoy, XRP tendría que multiplicarse por casi 20 y costar unos 14 euros. No es imposible sobre el papel, pero nunca ha estado cerca: en su récord valía 3,28 euros.</p>
          <h3>¿XRP es una stablecoin?</h3>
          <p>No. Su precio sube y baja cada día. La stablecoin de Ripple es RLUSD, que intenta valer siempre un dólar.</p>
          <h3>¿BBVA vende XRP en España?</h3>
          <p>No. A 28 de diciembre de 2026, su aplicación ofrece solo bitcoin y ether a particulares. La confusión viene de que usa la tecnología de custodia de Ripple.</p>
        </div>
      </GuiaSeccion>

      {/* ── Anuncio final ── */}
      <GuiaAnuncio producto="cursos" estado={d.estado} />

      {/* ── QUIZ ── */}
      <section id="quiz" className="gbc-section">
        <div className="gbc-gc">
          <h2 className="sr-only">Comprueba lo que sabes de XRP</h2>
          {d.isRegistered ? <GuideXrpQuiz /> : <GuideQuizCuenta slug={SLUG} />}
        </div>
      </section>

      <GuiaFinal slug={SLUG}>
        <GuideInteractions {...d.interacciones} />
      </GuiaFinal>

      <Footer />
    </div>
  );
}
