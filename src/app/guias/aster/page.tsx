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
import GuideAsterLiquidacion from "./GuideAsterLiquidacion";
import GuideAsterQuiz from "./GuideAsterQuiz";
import "./aster.css";

/**
 * Guía «Qué es Aster» (27-12-2026).
 * Consulta objetivo: «qué es aster».
 *
 * La consulta es ambigua (también es una flor): el H1 y la respuesta dicen
 * desde la primera línea que se habla de una plataforma de criptomonedas.
 *
 * Lo que tiene y las demás no: cuántas apuestas con cada apalancamiento habrían
 * acabado liquidadas en 30 días reales; el volumen medido mes a mes, no solo el
 * récord; quién puede cambiar el contrato que guarda el dinero, leído en la
 * cadena; las quemas, sumadas una a una; y la norma española sobre estos productos.
 *
 * LO QUE CADUCA, y de dónde sale cada cifra (todo leído el 27-12-2026; el
 * detalle, en informes/guia-aster-hoja-de-datos.md):
 *  · Precio, puesto, máximo y monedas en circulación: CoinGecko.
 *  · Volumen por mes: suma propia de las velas diarias de los 654 pares de la
 *    API de Aster. Los pares ya retirados no cuentan.
 *  · Interés abierto y comisiones: DefiLlama. Volumen de 24 h: API de cada una.
 *  · Liquidación: escala de márgenes de la API de Aster, documentación del modo
 *    1001x y contrato 0x1b6F…FEb0. La simulación usa velas de un minuto.
 *  · Quemas: saldo y transferencias de 0x…dEaD en BNB Chain. Hay una nueva cada
 *    dos semanas: cambian el apartado 6 y la cuenta de los 25 años.
 *  · Puente: contrato 0x1284…7974 en BNB Chain (permisos, límite y espera).
 *  · Reparto, staking y Aster Chain: documentación oficial.
 *  · Incidentes de noviembre de 2026: prensa. Aster prometió un informe; si sale,
 *    cambia el apartado 9.
 *  · Disponibilidad en España: API de cada plataforma. Normas: BOE y ESMA.
 * Al revisarla se cambian también las constantes de GuideAsterLiquidacion.
 */
export const metadata = metadatosGuia("aster", {
  alternates: { canonical: "/guias/aster" },
  title: "Qué es Aster (ASTER): perpetuos, CZ y riesgos",
  description:
    "Qué es Aster, la plataforma de perpetuos que apoya CZ: cómo funciona, por qué se dudó de su volumen, qué da el token y cuánto tarda en liquidarte el 1001x.",
  openGraph: {
    title: "Qué es Aster: la plataforma de perpetuos con órdenes ocultas y 1001x",
    description:
      "Quién está detrás, qué pasó con su volumen, cómo se reparte el token ASTER y cuánto tiene que moverse el precio para que te liquiden. Con calculadora y quiz.",
    type: "article",
  },
});

const SLUG = "aster";

const SECCIONES = [
  { id: "que-es", label: "Qué es" },
  { id: "como-funciona", label: "Cómo funciona" },
  { id: "liquidacion", label: "El 1001x" },
  { id: "volumen", label: "Su volumen" },
  { id: "aster-chain", label: "Aster Chain" },
  { id: "token", label: "El token ASTER" },
  { id: "staking", label: "Staking" },
  { id: "espana", label: "Desde España" },
  { id: "riesgos", label: "Riesgos" },
  { id: "preguntas", label: "Preguntas" },
  { id: "quiz", label: "Quiz" },
];

const FORMAS = [
  {
    nombre: "Perpetuals",
    para: "Hasta 200x",
    texto: "Un libro de órdenes, como el de una plataforma clásica. Al otro lado hay otros usuarios.",
    clave: "Es donde existen las órdenes ocultas",
  },
  {
    nombre: "Shield Mode",
    para: "De 20x a 1001x",
    texto: "Una pantalla más simple, sin libro a la vista. Tu posición no se publica. Salió en diciembre de 2025.",
    clave: "Más fácil de usar, y de perder",
  },
  {
    nombre: "1001x",
    para: "Hasta 1001x",
    texto: "Funciona con contratos en BNB Chain y Arbitrum. Al otro lado hay un fondo común, llamado ALP.",
    clave: "Si tú pierdes, gana el fondo",
  },
];

/** Miles de millones de dólares al día, de media. `ancho`: cifra / 24,71 × 100. */
const VOLUMEN = [
  { mes: "Octubre", ano: "2025, el pico", cifra: "24.700 M$", ancho: 100 },
  { mes: "Diciembre", ano: "2025", cifra: "5.650 M$", ancho: 22.9 },
  { mes: "Marzo", ano: "2026", cifra: "2.520 M$", ancho: 10.2 },
  { mes: "Junio", ano: "2026", cifra: "2.080 M$", ancho: 8.4 },
  { mes: "Septiembre", ano: "2026", cifra: "2.210 M$", ancho: 8.9 },
  { mes: "Diciembre", ano: "2026, 27 días", cifra: "1.770 M$", ancho: 7.2 },
];

export default async function AsterPage() {
  const d = await datosDeGuia(SLUG);

  return (
    <div className="gbc-wrap">
      <GuideBreadcrumbJsonLd slug={SLUG} />
      <SiteNav {...d.nav} />

      <header className="gbc-hero">
        <h1 className="gbc-hero-title">
          Qué es Aster (ASTER):<br />
          <span className="gbc-hero-gold">perpetuos con órdenes ocultas y hasta 1001x</span>
        </h1>
        <p className="gbc-respuesta">
          <strong>Aster es una plataforma para apostar a que una criptomoneda sube o baja con dinero prestado, sin
          registrarte y desde tu propia cartera.</strong> ASTER es su token. La apoya el fondo de CZ, el fundador de Binance,
          y permite multiplicar la apuesta hasta por 1001. A ese nivel, basta un movimiento del 0,06 % en contra
          para que te cierren la apuesta con casi todo perdido.
        </p>
        <p className="gbc-revisado">Revisada el <strong>27 de diciembre de 2026</strong> · Volumen, quemas y permisos leídos ese día en su origen</p>
      </header>

      <GuiaIndice slug={SLUG} secciones={SECCIONES} />

      {/* ── 1 ── */}
      <GuiaSeccion
        id="que-es"
        n={1}
        color="cielo"
        rotulo="Lo básico"
        titulo="Qué es Aster y quién está detrás"
        enUnaLinea="Aster nació de unir dos proyectos, Astherus y APX Finance; no es de Binance, pero el fondo de su fundador invirtió en él."
      >
        <div className="gbc-body">
          <p>
            Aster es un <Termino slug="dex">DEX</Termino>: una plataforma de intercambio que se usa conectando la cartera,
            sin abrir una cuenta con tus datos. Su producto principal son los{" "}
            <Termino slug="contrato-perpetuo">contratos perpetuos</Termino>. Con ellos no compras Bitcoin: apuestas a que
            su precio subirá o bajará, sin fecha de fin. También ofrece perpetuos sobre acciones y materias primas.
          </p>
          <p>
            Sale de la fusión de Astherus, que daba rendimiento por depositar criptomonedas, y APX Finance, que ya ofrecía
            perpetuos. El nombre Aster se anunció el 31 de marzo de 2025. El token salió el 17 de septiembre.
          </p>
          <h3 className="gbc-sub">Qué tiene que ver CZ con Aster</h3>
          <p>
            CZ es Changpeng Zhao, el fundador de Binance. Esto es lo que consta:
          </p>
          <ul>
            <li><strong>Su fondo invirtió.</strong> YZi Labs, antes llamado Binance Labs, puso dinero en Astherus y tiene una participación minoritaria.</li>
            <li><strong>Él se define como asesor.</strong> En septiembre de 2025 aclaró: «Not on the team, just an advisor»: no está en el equipo. También confirmó que en Aster trabajan antiguos empleados de Binance.</li>
            <li><strong>Compró el token.</strong> El 2 de noviembre de 2025 publicó que había comprado ASTER con su dinero. Su captura enseñaba 2,09 millones, a unos 0,91 dólares cada uno.</li>
          </ul>
        </div>
        <GuiaCaptura archivo="/capturas/aster/tuit-cz-compra-aster.webp" estrecha>
          «No soy trader. Compro y guardo», dice (traducción propia). El 27 de diciembre de 2026, ASTER valía 0,40 dólares: un
          57 % menos que ese día.
        </GuiaCaptura>
        <div className="gbc-body">
          <p>
            El director de Aster firma como Leonard, y la prensa lo identifica como Leonard Leung. Poco más se sabe del
            equipo. <strong>Los términos de uso no nombran a ninguna empresa responsable</strong>: solo dicen «Aster».
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>El token ASTER en cifras</th><th>27 de diciembre de 2026</th></tr></thead>
            <tbody>
              <tr><td><strong>Precio de 1 ASTER</strong></td><td>0,37 euros</td></tr>
              <tr><td><strong><Termino slug="market-cap">Capitalización</Termino></strong></td><td>Unos 934 millones de euros, puesto 64</td></tr>
              <tr><td><strong><Termino slug="ath">Máximo histórico</Termino></strong></td><td>2,05 euros, el 24 de septiembre de 2025. Desde entonces, un 82 % menos</td></tr>
              <tr><td><strong><Termino slug="oferta-circulante">En circulación</Termino></strong></td><td>2.530 millones, de un máximo de 8.000</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">
          Precio: CoinGecko. Fusión: nota de prensa de Aster, 31 de marzo de 2025. Relación con CZ: su cuenta de X y Crypto.news,
          28 de septiembre de 2025.
        </p>
      </GuiaSeccion>

      {/* ── 2 ── */}
      <GuiaSeccion
        id="como-funciona"
        n={2}
        color="lila"
        rotulo="Por dentro"
        titulo="Cómo funciona Aster: tres formas de operar"
        enUnaLinea="Depositas, eliges cuánto multiplicar la apuesta y operas contra otros usuarios o contra un fondo común."
      >
        <div className="gbc-body">
          <p>
            Primero depositas, normalmente dólares digitales como USDT. Ese dinero es tu garantía. El{" "}
            <Termino slug="apalancamiento">apalancamiento</Termino> multiplica la apuesta: con 100 dólares y 10x, mueves
            1.000. Si aciertas, ganas sobre 1.000. Si fallas, también pierdes sobre 1.000, y tus 100 se acaban diez veces
            antes.
          </p>
        </div>
        <PanelDatos color="lila" rotulo="Dónde se opera" titulo="Las tres pantallas de Aster">
          <ul className="ast-modos gbc-pasteles">
            {FORMAS.map((f) => (
              <li key={f.nombre}>
                <h3>{f.nombre}</h3>
                <small>{f.para}</small>
                <p>{f.texto}</p>
                <b>{f.clave}</b>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <div className="gbc-body">
          <h3 className="gbc-sub">Qué son las órdenes ocultas</h3>
          <p>
            En un <Termino slug="libro-de-ordenes">libro de órdenes</Termino> normal, todos ven que alguien quiere comprar
            y a qué precio. Una orden oculta de Aster no aparece ahí: ni el precio, ni la cantidad, ni la posición que abre.
          </p>
          <p>
            Sirve para que otros no se te adelanten ni empujen el precio hasta tu límite. Tiene otra cara:{" "}
            <strong>lo que tú escondes de los demás, los demás lo esconden de ti</strong>. El libro que ves no está completo.
          </p>
          <h3 className="gbc-sub">Garantías que dan rendimiento: asBNB y USDF</h3>
          <p>
            Aster también acepta como <Termino slug="colateral">garantía</Termino> tokens que rinden algo mientras los usas.
            asBNB representa <Link href="/guias/bnb">BNB</Link> depositado que recibe premios de los lanzamientos de Binance.
            USDF es un dólar digital de la casa. Los USDT que lo respaldan se guardan en Ceffu y trabajan en Binance, con
            posiciones que se compensan entre sí.
          </p>
          <p>
            Suena a ganar dos veces, y también es arriesgar dos veces. Si pierdes la apuesta, se quedan tu garantía. Y si
            Binance o Ceffu fallan, falla lo que la respalda. No es teoría: en octubre de 2026 robaron a
            Binance unos 6.340 millones de dólares, que cubrió con dinero propio.
          </p>
        </div>
        <p className="gbc-fuente">
          Documentación oficial de Aster, leída el 27 de diciembre de 2026. El tope de 200x solo vale para posiciones de
          Bitcoin de hasta 400 dólares, según su API pública.
        </p>
      </GuiaSeccion>

      {/* ── 3 ── */}
      <GuiaSeccion
        id="liquidacion"
        n={3}
        color="amarillo"
        rotulo="La cuenta que importa"
        titulo="Cuánto tiene que moverse el precio para que te liquiden"
        enUnaLinea="Con 10x hace falta casi un 10 % en contra; con 100x, un 0,67 %; con 1001x, un 0,06 %, algo que Bitcoin hace en minutos."
      >
        <div className="gbc-body">
          <p>
            La <Termino slug="liquidacion">liquidación</Termino> es el cierre forzoso de tu apuesta cuando la garantía ya casi
            no cubre las pérdidas. No te avisan ni esperan a que el precio vuelva. A esa garantía se la llama{" "}
            <Termino slug="margen">margen</Termino>.
          </p>
        </div>
        <Practica titulo="¿Cuánto aguantaría tu apuesta en Aster?">
          <GuideAsterLiquidacion />
        </Practica>
        <div className="gbc-body">
          <p>
            Un ejemplo con 100 dólares y Bitcoin a 49.800. Hemos simulado abrir una apuesta al alza cada media hora durante
            treinta días, del 27 de noviembre al 26 de diciembre de 2026. La tercera columna dice cuántas habrían tocado su
            límite en 24 horas.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Multiplicas</th><th>Bajada límite</th><th>Caen en 24 h</th><th>Comisiones</th></tr></thead>
            <tbody>
              <tr><td><strong>5x</strong></td><td>19,7 %</td><td>1,4 %</td><td>0,40 $</td></tr>
              <tr><td><strong>10x</strong></td><td>9,7 %</td><td>7,3 %</td><td>0,80 $</td></tr>
              <tr><td><strong>20x</strong></td><td>4,7 %</td><td>20,5 %</td><td>1,60 $</td></tr>
              <tr><td><strong>100x</strong></td><td>0,67 %</td><td>84,5 %</td><td>8 $</td></tr>
              <tr><td><strong>1001x</strong></td><td>0,06 %</td><td>98 %</td><td>30 $</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body">
          <p>
            Con 1001x, el 89 % habría caído <strong>en la primera hora</strong>. No hace falta equivocarse de dirección:
            basta el temblor normal del precio. En más de la mitad de los minutos de ese mes, Bitcoin se movió al menos un
            0,06 %.
          </p>
          <p>
            Fíjate también en las comisiones. Aster anuncia que abrir con 1001x es gratis, y lo es. Cerrar cuesta como mínimo
            un 0,03 % de la apuesta entera. Sobre 100.100 dólares son 30: casi un tercio de tu dinero. La liquidación llega al
            perder el 60 % de lo que pusiste, según su documentación.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/aster/documentacion-modo-1001x.webp">
          Aster llama a este nivel «Degen Mode». Más abajo, la misma página avisa de que no puedes añadir garantía para
          salvar la posición y de que la ganancia tiene tope: alrededor del 300 % con 1001x.
        </GuiaCaptura>
        <GuiaNota color="coral">
          <div className="gbc-nota-titulo">La pérdida puede ir más allá de esa apuesta</div>
          <div className="gbc-nota-cuerpo">
            <p>Con <Termino slug="margen-cruzado">margen cruzado</Termino>, todo tu saldo responde de todas tus posiciones.
            Una sola mala puede vaciar la cuenta. Además, cada pocas horas se paga o se cobra el{" "}
            <Termino slug="funding-rate">funding</Termino>, que acerca o aleja tu límite sin que el precio se mueva.</p>
          </div>
        </GuiaNota>
        <p className="gbc-fuente">
          Cálculo propio con la escala de márgenes y las velas de un minuto de la API de Aster: 1.392 entradas. El modo 1001x
          usa su propio precio, que puede variar un poco. Ese mes fue muy
          movido: Bitcoin estuvo entre 40.807 y 62.194 dólares. Otro mes dará otras cifras.
        </p>
      </GuiaSeccion>

      {/* ── Anuncio de media guía ── */}
      <GuiaAnuncio producto="portfolio" variante="compacto" estado={d.estado} />

      {/* ── 4 ── */}
      <GuiaSeccion
        id="volumen"
        n={4}
        color="menta"
        rotulo="Cuánto se usa de verdad"
        titulo="La polémica del volumen de Aster"
        enUnaLinea="En octubre de 2025 movía 24.700 millones de dólares al día y DefiLlama retiró sus datos por no poder comprobarlos; hoy mueve un 93 % menos."
      >
        <div className="gbc-body">
          <p>
            En septiembre de 2025, a los pocos días de salir el token, Aster superó a{" "}
            <Link href="/guias/hyperliquid">Hyperliquid</Link> en <Termino slug="volumen">volumen</Termino> diario. El 5 de
            octubre, DefiLlama, la web de referencia para estos datos, anunció que retiraba los de Aster.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/aster/tuit-defillama-retira-aster.webp" estrecha>
          0xngmi, fundador de DefiLlama, dice que el volumen de Aster empezó a copiar «casi exactamente» el de Binance. En su
          ejemplo, el par de XRP, la proporción rondaba el uno a uno.
        </GuiaCaptura>
        <div className="gbc-body">
          <p>
            La sospecha era el <Termino slug="wash-trading">wash trading</Termino>: operar contra uno mismo para aparentar
            actividad. Había un motivo para hacerlo, porque Aster repartía tokens a quien más operaba.{" "}
            <strong>Pero no se demostró.</strong> El problema era que Aster no enseñaba quién ponía y quién ejecutaba cada
            orden, y sin eso no se puede confirmar ni descartar.
          </p>
          <p>
            Unas dos semanas después, DefiLlama repuso los datos a petición de Aster, con huecos en el histórico. Su fundador
            siguió llamándola «una caja negra» cuyas cifras no podían verificar. Hoy vuelve a publicar sus comisiones y sus
            posiciones abiertas.
          </p>
          <h3 className="gbc-sub">Qué volumen tiene Aster hoy</h3>
          <p>
            Hemos sumado, par por par, lo que publica la propia Aster. Son sus datos: valen para ver la tendencia, no para
            zanjar la polémica.
          </p>
        </div>
        <PanelDatos color="menta" rotulo="Volumen medio al día" titulo="De 24.700 a 1.770 millones de dólares">
          <ul className="ast-barras gbc-pasteles">
            {VOLUMEN.map((v) => (
              <li key={v.mes + v.ano}>
                <span className="ast-barra-nombre">{v.mes}<small>{v.ano}</small></span>
                <span className="ast-barra" aria-hidden="true"><i style={{ width: `${v.ancho}%` }} /></span>
                <strong>{v.cifra}</strong>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <div className="gbc-body">
          <h3 className="gbc-sub">Aster frente a Hyperliquid</h3>
          <p>
            El volumen se puede inflar. Cuesta más inflar las comisiones, que alguien paga, y el{" "}
            <Termino slug="interes-abierto">interés abierto</Termino>, que es el dinero en apuestas sin cerrar.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>27 de diciembre de 2026</th><th>Aster</th><th>Hyperliquid</th><th>Diferencia</th></tr></thead>
            <tbody>
              <tr><td><strong>Volumen en 24 horas</strong></td><td>713 M$</td><td>2.545 M$</td><td>3,6 veces</td></tr>
              <tr><td><strong>Interés abierto</strong></td><td>829 M$</td><td>5.603 M$</td><td>6,8 veces</td></tr>
              <tr><td><strong>Comisiones en 30 días</strong></td><td>5,35 M$</td><td>108,4 M$</td><td>20 veces</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">
          Volumen: API de cada plataforma, un domingo. El histórico de Aster suma los 654 pares que hoy siguen abiertos. Interés
          abierto y comisiones: DefiLlama. Polémica: The Block, DL News y Unchained, octubre de 2025.
        </p>
      </GuiaSeccion>

      {/* ── 5 ── */}
      <GuiaSeccion
        id="aster-chain"
        n={5}
        color="cielo"
        rotulo="Su propia red"
        titulo="Qué es Aster Chain y cuánto se puede comprobar"
        enUnaLinea="Es la cadena propia de Aster, en marcha desde marzo de 2026: rápida y con privacidad, pero con el código central cerrado."
      >
        <div className="gbc-body">
          <p>
            Aster Chain es una <Termino slug="capa-1">capa 1</Termino>, una blockchain propia, hecha para operar con
            perpetuos. Aster dice que cierra un bloque cada 50 milésimas, que admite 100.000 operaciones por segundo y que no
            cobra gas. No hemos encontrado una medición independiente de esas cifras.
          </p>
          <p>
            Su idea es la privacidad. Si activas la opción, tu saldo y tus posiciones dejan de verse. Usa{" "}
            <Termino slug="prueba-de-conocimiento-cero">pruebas de conocimiento cero</Termino>: demuestran que una operación es
            válida sin enseñarla. Tú decides a quién das un pase para verla.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/aster/documentacion-aster-chain.webp">
          Lo dice su documentación: el código central de la cadena no se publica «por el momento», y en la fase 1 no se
          admiten validadores de fuera.
        </GuiaCaptura>
        <div className="gbc-body">
          <p>
            Los <Termino slug="validador">validadores</Termino> son quienes confirman las operaciones. En las retiradas basta
            con que firmen dos de tres. Es un grupo muy pequeño, y otra página de Aster pide 20 millones de ASTER para entrar
            en él: unos 7,4 millones de euros.
          </p>
          <h3 className="gbc-sub">Quién puede tocar el dinero depositado</h3>
          <p>
            Tus fondos se quedan en un <Termino slug="bridge">puente</Termino>: contratos en BNB Chain, Ethereum, Arbitrum y
            Solana. DefiLlama contaba ahí 452 millones de dólares. Hemos leído el de BNB Chain:
          </p>
          <ul>
            <li><strong>Se puede cambiar.</strong> Es un <Termino slug="contrato-actualizable">contrato actualizable</Termino>, pero cualquier cambio espera 24 horas.</li>
            <li><strong>Lo administran 4 firmas de 7.</strong> Esa <Termino slug="multifirma">cartera compartida</Termino> fija los límites y nombra a quien opera. No sabemos de quién son las firmas.</li>
            <li><strong>Hay un freno.</strong> No pueden salir más de 12 millones de dólares por hora.</li>
            <li><strong>Se puede parar.</strong> Varias carteras tienen permiso para pausar las retiradas.</li>
          </ul>
        </div>
        <p className="gbc-fuente">
          Documentación de Aster Chain y contrato 0x1284…7974 en BNB Chain, leídos el 27 de diciembre de 2026. Lanzamiento: 16 de
          marzo de 2026.
        </p>
      </GuiaSeccion>

      {/* ── 6 ── */}
      <GuiaSeccion
        id="token"
        n={6}
        color="lila"
        rotulo="La moneda"
        titulo="El token ASTER: reparto, recompras y quemas"
        enUnaLinea="Casi todas las comisiones recompran ASTER, pero dos de cada tres tokens aún no circulan."
      >
        <div className="gbc-body">
          <p>
            ASTER sirve para pagar menos comisión y, si lo bloqueas, cobrar parte de lo que ingresa la plataforma. Los
            validadores lo usan para votar qué pares se añaden. No es una acción: no te hace dueño de nada. El máximo son 8.000 millones, repartidos así:
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Para quién</th><th>Parte</th><th>Cómo sale</th></tr></thead>
            <tbody>
              <tr><td><strong><Termino slug="airdrop">Airdrops</Termino></strong></td><td>53,5 %</td><td>Por fases, a quien usa la plataforma. La primera, 704 millones de golpe</td></tr>
              <tr><td><strong>Ecosistema</strong></td><td>30 %</td><td>Desde 2026, solo como premio de staking</td></tr>
              <tr><td><strong>Tesorería</strong></td><td>7 %</td><td>Bloqueada hasta que lo apruebe una votación</td></tr>
              <tr><td><strong>Equipo</strong></td><td>5 %</td><td>Bloqueada hasta septiembre de 2027, y luego 40 meses de <Termino slug="vesting">liberación</Termino></td></tr>
              <tr><td><strong>Liquidez</strong></td><td>4,5 %</td><td>Libre desde el primer día</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body">
          <p>
            <strong>El calendario ha cambiado dos veces en 2026.</strong> El plan era liberar 78,4 millones al mes para el
            ecosistema. Ahora salen 450.000 a la semana. Al equipo le tocaba empezar a cobrar en septiembre de 2026 y se retrasó
            un año. Los dos cambios favorecen a quien tiene ASTER, y recuerdan que las reglas se pueden mover.
          </p>
          <h3 className="gbc-sub">Recompras y quemas: con qué dinero</h3>
          <p>
            Desde el 17 de junio de 2026, Aster dedica el 99 % de sus comisiones a{" "}
            <Termino slug="recompra-de-tokens">recomprar ASTER</Termino>. Lo que compra no desaparece: se reparte entre quienes lo
            tienen bloqueado. A cambio, <Termino slug="quema-de-tokens">quema</Termino> la misma cantidad de su reserva, empezando
            por la del equipo.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/aster/documentacion-tokenomics.webp">
          Las normas del token, en su documentación: el 99 % de las comisiones para recomprar y quemas cada dos semanas hasta
          dejar 3.000 millones.
        </GuiaCaptura>
        <div className="gbc-body">
          <p>
            Lo hemos comprobado en la cadena. Se han quemado <strong>272,2 millones de ASTER, el 3,4 % del máximo</strong>. La
            última quema quincenal, del 14 de diciembre, fue de 7,2 millones. Otros 43,9 millones se quemaron el 8 de diciembre,
            días después de cerrarse la sexta fase del airdrop.
          </p>
          <p>
            Dos matices. El primero: se queman tokens que no estaban a la venta, así que eso no quita ninguno del mercado. El
            segundo: al ritmo de esa última quincena, llegar a 3.000 millones llevaría unos 25 años.
          </p>
        </div>
        <p className="gbc-fuente">
          Reparto y normas: documentación de Aster. Calendario anterior: The Block, 30 de marzo de 2026. Quemas: dirección
          0x…dEaD en BNB Chain, 27 de diciembre de 2026.
        </p>
      </GuiaSeccion>

      {/* ── 7 ── */}
      <GuiaSeccion
        id="staking"
        n={7}
        color="amarillo"
        rotulo="Bloquear ASTER"
        titulo="El staking de ASTER: qué se cobra y qué cuesta salir"
        enUnaLinea="Cobras ASTER cada semana por bloquear los tuyos hasta cuatro años; salir antes puede costar más de la mitad."
      >
        <div className="gbc-body">
          <p>
            El <Termino slug="staking">staking</Termino> de ASTER consiste en dejar tus tokens bloqueados con un validador y
            cobrar por ello. Existe desde marzo de 2026. Tú eliges el validador y el plazo, de hasta 208 semanas: cuatro años.
            Los premios de cada semana salen de tres sitios:
          </p>
          <ul>
            <li><strong>150.000 ASTER fijos</strong>, que se reparten según las operaciones que procesa cada validador.</li>
            <li><strong>300.000 ASTER por fidelidad.</strong> Cobra más quien bloquea más tiempo y quien más opera.</li>
            <li><strong>Lo recomprado con las comisiones</strong>, que cambia con la actividad.</li>
          </ul>
          <p>
            Ojo con lo de «quien más opera». Es un incentivo a apostar más para cobrar más, y las pérdidas de esas apuestas
            pueden superar de largo al premio.
          </p>
          <h3 className="gbc-sub">Lo que cuesta arrepentirse</h3>
          <p>
            Puedes salir antes de tiempo, con una penalización según lo que te falte. Este es el ejemplo de su documentación,
            con 10.000 ASTER bloqueados a cuatro años:
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Sales cuando te quedan</th><th>Pierdes</th><th>Recuperas</th></tr></thead>
            <tbody>
              <tr><td><strong>3 o 4 años</strong></td><td>6.000 ASTER (60 %)</td><td>4.000</td></tr>
              <tr><td><strong>2 años</strong></td><td>5.000 ASTER (50 %)</td><td>5.000</td></tr>
              <tr><td><strong>1 año</strong></td><td>2.500 ASTER (25 %)</td><td>7.500</td></tr>
              <tr><td><strong>Nada: se acabó el plazo</strong></td><td>0</td><td>10.000</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body">
          <p>
            El premio se paga en ASTER, así que manda su precio. Quien cobrara un 10 % en un año en el que el token cae un 40 %
            acabaría con un 34 % menos. Y si está bloqueado, no puede vender mientras cae.
          </p>
        </div>
        <p className="gbc-fuente">
          Documentación de staking de Aster, 27 de diciembre de 2026. Los porcentajes de penalización figuran allí como ejemplo:
          confirma los tuyos antes de bloquear.
        </p>
      </GuiaSeccion>

      {/* ── 8 ── */}
      <GuiaSeccion
        id="espana"
        n={8}
        color="menta"
        rotulo="Si vives en España"
        titulo="Aster desde España: qué dice la norma y qué ve Hacienda"
        enUnaLinea="El token se compra con euros en plataformas autorizadas; operar en Aster es otra cosa, sin las protecciones que la norma exige a los CFD."
      >
        <div className="gbc-body">
          <h3 className="gbc-sub">Comprar el token ASTER</h3>
          <p>
            El 27 de diciembre de 2026 lo ofrecían Kraken, Bitvavo y Bit2Me, tres{" "}
            <Termino slug="exchange">exchanges</Termino> autorizados bajo <Termino slug="mica">MiCA</Termino>. Esa licencia
            vigila a la plataforma, no garantiza el token. Bitvavo cobra 1,1 ASTER por retirarlo, unos 41 céntimos, y solo lo
            envía por BNB Chain.
          </p>
          <h3 className="gbc-sub">Operar en Aster con apalancamiento</h3>
          <p>
            España no está en la lista de países prohibidos de sus términos, donde sí aparecen Estados Unidos y Reino Unido.
            Que no te bloqueen no significa que esté autorizada. No hemos encontrado ninguna licencia europea, y Aster no dice
            tenerla en lo que hemos leído.
          </p>
          <p>
            La ESMA, el supervisor europeo de los mercados, avisó el 24 de febrero de 2026: los perpetuos con apalancamiento
            probablemente entran en las normas de los <Termino slug="cfd">CFD</Termino>, se llamen como se llamen.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/aster/esma-perpetuos-cfd.webp">
          El aviso de la ESMA. Recuerda que esas normas obligan a limitar el apalancamiento, avisar del riesgo y proteger al
          cliente del saldo negativo.
        </GuiaCaptura>
        <div className="gbc-body">
          <p>
            En España esas normas son de la CNMV. Si el CFD es sobre criptomonedas, el cliente particular debe poner al menos
            el 50 % de la apuesta: <strong>2x como máximo. Aster ofrece 1001x.</strong> Tampoco tendrás a quién reclamar aquí:
            sus términos se rigen por la ley de Hong Kong y mandan los conflictos a un arbitraje allí.
          </p>
          <h3 className="gbc-sub">Lo que ve Hacienda</h3>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Lo que haces</th><th>Cómo tributa</th></tr></thead>
            <tbody>
              <tr><td><strong>Vendes ASTER por euros</strong></td><td><Termino slug="ganancia-patrimonial">Ganancia o pérdida</Termino>, con el método <Termino slug="fifo">FIFO</Termino></td></tr>
              <tr><td><strong>Cambias ASTER por otra cripto</strong></td><td>Es una <Termino slug="permuta">permuta</Termino>: tributa como una venta</td></tr>
              <tr><td><strong>Cobras el staking</strong></td><td><Termino slug="rendimiento-del-capital-mobiliario">Rendimiento del capital mobiliario</Termino>, por lo que valga ese día (consulta V1766-22)</td></tr>
              <tr><td><strong>Ganas o pierdes con perpetuos en un DEX</strong></td><td>No hemos encontrado un criterio publicado para este caso. Guarda cada operación y pregunta a un asesor</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">
          Límite de apalancamiento: resolución de la CNMV de 27 de junio de 2019. Disponibilidad: API de cada plataforma. El método
          completo, en la guía de <Link href="/guias/fiscalidad-cripto-espana">fiscalidad de las criptomonedas en España</Link>.
        </p>
      </GuiaSeccion>

      {/* ── 9 ── */}
      <GuiaSeccion
        id="riesgos"
        n={9}
        color="coral"
        rotulo="Lo que puede salir mal"
        titulo="Los riesgos de Aster, con cifras"
        enUnaLinea="El primero es el apalancamiento; después vienen los fallos de precio, las claves robadas y un token que vale un 82 % menos que en su máximo."
      >
        <div className="gbc-body">
          <h3 className="gbc-sub">Tres incidentes en catorce meses</h3>
          <ul>
            <li><strong>25 de septiembre de 2025: un precio falso.</strong> El perpetuo de XPL saltó a unos 4 dólares cuando fuera valía 1,30. Hubo liquidaciones que no tocaban. Aster las devolvió en unas tres horas, sin decir cuánto sumaban.</li>
            <li><strong>13 de noviembre de 2026: una clave robada.</strong> Un usuario denunció la salida de 4,56 millones de dólares en 44 minutos. Aster confirmó que se había filtrado una clave secundaria, de las que firman órdenes. En lo leído, no consta que haya devuelto el dinero.</li>
            <li><strong>16 de noviembre de 2026: el propio ASTER.</strong> Cayó un 32 % en minutos, de 0,71 a 0,48 dólares. Su director habló de liquidaciones «probablemente maliciosas» y prometió un informe. No lo hemos encontrado.</li>
          </ul>
          <h3 className="gbc-sub">Los riesgos de siempre</h3>
          <ul>
            <li><strong>Ganar y que te cierren.</strong> Si otros pierden más de lo que cubre el fondo de seguro, Aster puede cerrar a la fuerza posiciones ganadoras.</li>
            <li><strong>Mucho en pocas manos.</strong> Kraken avisó en octubre de 2025 de que seis carteras tenían cerca del 92 % de los tokens. Parte puede ser de la plataforma o del propio proyecto. No sabemos de quién es cada una.</li>
            <li><strong>Tokens por llegar.</strong> Unos 5.200 millones existen y no circulan: el doble de los que circulan.</li>
            <li><strong>Menos negocio.</strong> Las recompras dependen de las comisiones, y el volumen ha caído un 93 % desde el pico.</li>
            <li><strong>Una parte a ciegas.</strong> El motor que casa las órdenes no es público. Las <Termino slug="auditoria-de-seguridad">auditorías</Termino> que enlaza Aster son de los depósitos y los tokens. En esa lista no hay ninguna de Aster Chain.</li>
          </ul>
        </div>
        <GuiaNota color="coral">
          <div className="gbc-nota-titulo">Si aun así vas a probar</div>
          <div className="gbc-nota-cuerpo">
            <p>Usa una cartera aparte, con dinero que puedas perder entero. Entra escribiendo la dirección, no desde un anuncio.
            Y borra las claves secundarias que ya no uses: quien consiga una puede operar en tu nombre.</p>
          </div>
        </GuiaNota>
        <p className="gbc-fuente">
          XPL: The Block, 26 de septiembre de 2025. Noviembre de 2026: Crypto.news, días 16 y 17. Concentración: ficha de riesgos de
          Kraken, 3 de octubre de 2025. Auditorías: documentación de Aster.
        </p>
        <DisclaimerRiesgo variante="general" />
      </GuiaSeccion>

      {/* ── 10 ── */}
      <GuiaSeccion
        id="preguntas"
        n={10}
        color="cielo"
        rotulo="Dudas sueltas"
        titulo="Preguntas frecuentes sobre Aster"
      >
        <div className="gbc-body ast-preguntas">
          <h3>¿Aster es de Binance?</h3>
          <p>No. YZi Labs, el fondo de CZ que antes se llamaba Binance Labs, tiene una parte minoritaria. En el equipo hay antiguos empleados de Binance.</p>
          <h3>¿Aster es fiable?</h3>
          <p>Lleva funcionando desde 2025 y devolvió el dinero en el fallo de XPL. En contra: código central cerrado, muy pocos validadores y ninguna empresa con nombre en sus términos.</p>
          <h3>¿Qué diferencia hay entre Aster y Hyperliquid?</h3>
          <p>Las dos tienen cadena propia y perpetuos. Aster permite esconder órdenes y llega a 1001x. Hyperliquid enseña todo el libro y es bastante mayor: ingresa unas 20 veces más en comisiones.</p>
          <h3>¿Aster pide identificarse?</h3>
          <p>Para operar basta con conectar una cartera. Aun así, sus términos vetan varios países y le permiten cortar el acceso.</p>
          <h3>¿Aster tiene que ver con la flor?</h3>
          <p>Solo en el nombre: áster también es una planta de la familia de las margaritas. En criptomonedas, ASTER es este token.</p>
        </div>
      </GuiaSeccion>

      {/* ── Anuncio final ── */}
      <GuiaAnuncio producto="cursos" estado={d.estado} />

      {/* ── QUIZ ── */}
      <section id="quiz" className="gbc-section">
        <div className="gbc-gc">
          <h2 className="sr-only">Comprueba lo que sabes de Aster</h2>
          {d.isRegistered ? <GuideAsterQuiz /> : <GuideQuizCuenta slug={SLUG} />}
        </div>
      </section>

      <GuiaFinal slug={SLUG}>
        <GuideInteractions {...d.interacciones} />
      </GuiaFinal>

      <Footer />
    </div>
  );
}
