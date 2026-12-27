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
import GuideOndoDilucion from "./GuideOndoDilucion";
import GuideOndoQuiz from "./GuideOndoQuiz";
import "./ondo.css";

/**
 * Guía «Qué es Ondo» (27-12-2026). Consulta objetivo: «qué es ondo»; variante,
 * «ondo finance».
 *
 * Lo que tiene y las demás no: la tabla de qué derechos da cada cosa que se
 * llama Ondo y quién puede comprarla en España, leída en el folleto europeo;
 * los 418 millones que se cuentan dos veces; las diez votaciones de la DAO y el
 * 51,8 % de la fundación, leídos en la cadena; y la liberación de enero de 2027
 * con simulador y con la explicación de por qué circulan dos cifras.
 *
 * LO QUE CADUCA, y de dónde sale cada cifra (todo leído el 27-12-2026; el
 * detalle, en informes/guia-ondo-hoja-de-datos.md):
 *  · 12-01-2027: vence el préstamo del emisor (folleto de Ondo Global Markets).
 *  · 18-01-2027: liberación de 1.710 M de ONDO. Cambian el apartado 7, su
 *    panel, los RECUENTOS de GuideOndoDilucion y el quiz.
 *  · Finales de enero de 2027: juicio por el control de Ondo Finance.
 *  · 01-04-2027: acaba la rebaja de la comisión de OUSG.
 *  · 11-11-2027: caduca el folleto europeo.
 *  · Precio, puesto, máximo y volumen: CoinGecko. Tamaños: ondo.finance y
 *    RWA.xyz. Concentración y votaciones: la red de Ethereum.
 */
export const metadata = metadatosGuia("ondo", {
  alternates: { canonical: "/guias/ondo" },
  title: "Qué es Ondo (ONDO) y qué compras en realidad",
  description:
    "Qué es Ondo Finance y qué te da su token ONDO: ni bonos ni acciones. Qué es cada producto, quién puede comprarlo en España y qué se libera en enero de 2027.",
  openGraph: {
    title: "Qué es Ondo (ONDO): el token, los fondos y las acciones tokenizadas no son lo mismo",
    description:
      "Qué derechos da cada producto de Ondo Finance, quién puede comprarlo desde España, quién controla los votos y cuánto diluye la liberación de enero de 2027. Con simulador y quiz.",
    type: "article",
  },
});

const SLUG = "ondo";

const SECCIONES = [
  { id: "que-es", label: "Qué es" },
  { id: "que-compras", label: "Qué compras" },
  { id: "fondos", label: "USDY y OUSG" },
  { id: "acciones", label: "Acciones tokenizadas" },
  { id: "tamano", label: "Tamaño real" },
  { id: "token", label: "El token ONDO" },
  { id: "liberacion", label: "Enero de 2027" },
  { id: "espana", label: "Desde España" },
  { id: "riesgos", label: "Riesgos" },
  { id: "preguntas", label: "Preguntas" },
  { id: "quiz", label: "Quiz" },
];

const CUATRO = [
  {
    nombre: "ONDO",
    que: <>El token que cotiza en los <Termino slug="exchange">exchanges</Termino></>,
    texto: "Sirve para votar. No paga intereses ni reparte los ingresos de la empresa.",
  },
  {
    nombre: "USDY",
    que: "Una nota respaldada por deuda pública",
    texto: "Vale algo más de un dólar y sube cada día. Es deuda de una sociedad del grupo, no un bono tuyo.",
  },
  {
    nombre: "OUSG",
    que: "Un fondo para grandes patrimonios",
    texto: "Invierte en fondos de deuda pública de gestoras como BlackRock. Lo habitual es que pida más de 5 millones de dólares de patrimonio.",
  },
  {
    nombre: "Ondo Stocks",
    que: "Acciones y fondos cotizados en forma de token",
    texto: "Siguen el precio de Nvidia, Tesla o el S&P 500. No te hacen accionista.",
  },
];

/** Millones de dólares, 27-12-2026. ondo.finance. `ancho`: cifra / 2.370 × 100. */
const TAMANOS = [
  { nombre: "USDY", que: "Deuda pública a corto plazo", cifra: "2.370 M$", ancho: 100 },
  { nombre: "Ondo Stocks", que: "Más de 480 acciones y fondos", cifra: "1.530 M$", ancho: 64.6 },
  { nombre: "OUSG", que: "Fondo para cualificados", cifra: "288 M$", ancho: 12.2 },
];

/** ONDO en circulación tras cada 18 de enero, según el recuento de CoinGecko. `ancho`: % de 10.000 M. */
const ESCALONES = [
  { nombre: "Hoy", que: "Desde enero de 2026", cifra: "4.869 M", ancho: 48.7 },
  { nombre: "Enero de 2027", que: "+1.710 millones", cifra: "6.580 M", ancho: 65.8 },
  { nombre: "Enero de 2028", que: "+1.710 millones", cifra: "8.290 M", ancho: 82.9 },
  { nombre: "Enero de 2029", que: "+1.710 millones", cifra: "10.000 M", ancho: 100 },
];

export default async function OndoPage() {
  const d = await datosDeGuia(SLUG);

  return (
    <div className="gbc-wrap">
      <GuideBreadcrumbJsonLd slug={SLUG} />
      <SiteNav {...d.nav} />

      <header className="gbc-hero">
        <h1 className="gbc-hero-title">
          Qué es Ondo (ONDO), el token de Ondo Finance{" "}<br />
          <span className="gbc-hero-gold">que no te da ni sus bonos ni sus acciones</span>
        </h1>
        <p className="gbc-respuesta">
          <strong>Ondo Finance es una empresa que convierte bonos del Tesoro y acciones de Estados Unidos en tokens, y
          ONDO es el token para votar en su comunidad.</strong> Son cosas distintas. Quien lo compra no tiene bonos
          ni acciones, no cobra intereses y no participa en los ingresos de la empresa. Para eso están sus otros
          productos, y no todos se pueden comprar desde España.
        </p>
        <p className="gbc-revisado">Revisada el <strong>27 de diciembre de 2026</strong> · Datos leídos ese día en la red de Ethereum, en la web de Ondo y en su folleto europeo</p>
      </header>

      <GuiaIndice slug={SLUG} secciones={SECCIONES} />

      {/* ── 1 ── */}
      <GuiaSeccion
        id="que-es"
        n={1}
        color="cielo"
        rotulo="Lo básico"
        titulo="Qué es Ondo Finance y quién está detrás"
        enUnaLinea="Ondo Finance lleva deuda pública y acciones de Estados Unidos a la blockchain; su token vale hoy un 93 % menos que en su máximo."
      >
        <div className="gbc-body">
          <p>
            Ondo Finance es una empresa estadounidense dedicada a la <Termino slug="tokenizacion">tokenización</Termino>:
            guarda un activo tradicional y emite en una <Termino slug="blockchain">blockchain</Termino> un token que
            sigue su valor. Hoy ofrece deuda pública de Estados Unidos, acciones y fondos cotizados.
          </p>
          <p>
            La fundó en 2021 Nathan Allman, que venía de Goldman Sachs. Murió en mayo de 2026, con 32 años, y desde
            entonces hay un pleito por el control de la compañía. Te lo contamos en los riesgos, porque coincide con buena
            parte de la última caída.
          </p>
          <p>
            Hay dos entidades que conviene separar. <strong>Ondo Finance es la empresa</strong>, con sus dueños y sus
            ingresos. <strong>La Ondo Foundation es una fundación de las Islas Caimán</strong> que emite el token y guarda
            más de la mitad de las unidades. El token no es una acción de la empresa.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>ONDO en cifras</th><th>27 de diciembre de 2026</th></tr></thead>
            <tbody>
              <tr><td><strong>Precio</strong></td><td>0,142 euros (0,152 dólares)</td></tr>
              <tr><td><strong><Termino slug="market-cap">Capitalización</Termino></strong></td><td>Unos 690 millones de euros, puesto 74</td></tr>
              <tr><td><strong><Termino slug="ath">Máximo histórico</Termino></strong></td><td>2,04 euros, el 15 de diciembre de 2024: hoy está <strong>un 93 %</strong> por debajo</td></tr>
              <tr><td><strong>Últimos 30 días</strong></td><td>−46 % en euros</td></tr>
              <tr><td><strong><Termino slug="oferta-circulante">En circulación</Termino></strong></td><td>4.869 millones de un total de 10.000</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">Precio, capitalización, máximo y circulación: CoinGecko. Fundador: The Block. Fundación: su documentación.</p>
      </GuiaSeccion>

      {/* ── 2 ── */}
      <GuiaSeccion
        id="que-compras"
        n={2}
        color="lila"
        rotulo="La confusión de siempre"
        titulo="Qué compras con Ondo: el token no son los bonos"
        enUnaLinea="Bajo el nombre de Ondo hay un token para votar, una nota de deuda, un fondo para grandes patrimonios y acciones tokenizadas: cada uno da derechos distintos."
      >
        <div className="gbc-body">
          <p>
            Comprar ONDO para «invertir en bonos del Tesoro» es como sacarse el carné de socio de un club para cobrar el alquiler
            del local. El negocio puede ir bien y el carné, valer menos. Estas son las cuatro cosas que se mezclan:
          </p>
        </div>
        <PanelDatos color="cielo" rotulo="Se llaman parecido" titulo="Cuatro productos, cuatro cosas distintas">
          <ul className="ondo-tres gbc-pasteles">
            {CUATRO.map((c) => (
              <li key={c.nombre}>
                <h3>{c.nombre}</h3>
                <small>{c.que}</small>
                <p>{c.texto}</p>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th></th><th>ONDO</th><th>USDY</th><th>OUSG</th><th>Ondo Stocks</th></tr></thead>
            <tbody>
              <tr><td><strong>De qué depende su precio</strong></td><td>De la oferta y la demanda</td><td>Del interés de la deuda pública</td><td>Del interés de la deuda pública</td><td>De la acción o el fondo que sigue</td></tr>
              <tr><td><strong>Paga algo</strong></td><td>No</td><td>3,85 % anual, en dólares</td><td>3,83 % anual, en dólares</td><td>Reinvierte el dividendo, tras la retención</td></tr>
              <tr><td><strong>Lo puedes canjear</strong></td><td>No: solo venderlo</td><td>Sí, con identificación</td><td>Sí, con identificación</td><td>Sí, con identificación</td></tr>
              <tr><td><strong>Da voto</strong></td><td>En su comunidad</td><td>No</td><td>No</td><td>No eres accionista</td></tr>
              <tr><td><strong>Quién puede comprarlo en España</strong></td><td>Cualquiera, en un exchange</td><td>Al emisor, solo profesionales</td><td>Grandes patrimonios</td><td>Muchas, también minoristas, según el folleto</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">
          Derechos y requisitos: documentación de la empresa y de la fundación, y folleto europeo del 11 de noviembre de 2026.
          Rendimientos: su web, 27 de diciembre de 2026. Cambian con los tipos de interés.
        </p>
      </GuiaSeccion>

      {/* ── 3 ── */}
      <GuiaSeccion
        id="fondos"
        n={3}
        color="menta"
        rotulo="La deuda pública"
        titulo="USDY y OUSG: los bonos del Tesoro de Ondo Finance"
        enUnaLinea="USDY paga un 3,85 % en dólares y OUSG, un 3,83 %; el primero es deuda de una sociedad del grupo y el segundo, un fondo que exige un gran patrimonio."
      >
        <div className="gbc-body">
          <h3 className="gbc-sub">USDY: un dólar que sube cada día</h3>
          <p>
            USDY es una nota: le prestas dinero a una sociedad del grupo y ella lo respalda con deuda pública de Estados
            Unidos a corto plazo. Su precio crece de forma continua. El 27 de diciembre de 2026 valía 1,1582 dólares.
          </p>
          <p>
            No es una <Termino slug="stablecoin">stablecoin</Termino>, aunque se use parecido: una stablecoin se queda en
            un dólar y USDY acumula interés. <strong>Ese interés lo fija la empresa.</strong> La cartera que lo respalda rinde un
            4,28 % a vencimiento y al titular le llega un 3,85 %. No hay comisión escrita, pero la diferencia existe.
          </p>
          <p>
            Con 1.000 dólares, un 3,85 % son 38,50 al año. Si en ese año el dólar baja un 4 % frente al euro, quien piensa
            en euros termina con algo menos de lo que puso.
          </p>
          <h3 className="gbc-sub">OUSG: el fondo para grandes patrimonios</h3>
          <p>
            OUSG es una participación en un fondo que invierte en otros fondos. El 24 de diciembre tenía un 53 % en el de
            State Street y Galaxy, y un 35 % en BUIDL, el de BlackRock. Pide un mínimo de 5.000 dólares, pero la barrera
            real es otra: lo habitual es acreditar <strong>más de 5 millones de dólares de patrimonio</strong>. La comisión de gestión,
            del 0,15 %, está perdonada hasta el 1 de abril de 2027.
          </p>
        </div>
        <GuiaNota color="amarillo">
          <div className="gbc-nota-titulo">Una deuda pública segura no hace seguro el token</div>
          <div className="gbc-nota-cuerpo">
            <p>El Tesoro de Estados Unidos responde ante quien guarda sus bonos. Ante ti responde el emisor del token.
            Ese es el <Termino slug="riesgo-de-contraparte">riesgo de contraparte</Termino>. En USDY lo reduce una garantía sobre
            los activos que vigila un tercero, Ankura Trust, pero no lo elimina.</p>
          </div>
        </GuiaNota>
        <p className="gbc-fuente">
          Precio, rendimiento y cartera de USDY (23 de diciembre) y de OUSG (24 de diciembre): web oficial. Condiciones: su
          documentación. El ejemplo del dólar es un cálculo propio.
        </p>
      </GuiaSeccion>

      {/* ── Anuncio de media guía ── */}
      <GuiaAnuncio producto="portfolio" variante="compacto" estado={d.estado} />

      {/* ── 4 ── */}
      <GuiaSeccion
        id="acciones"
        n={4}
        color="amarillo"
        rotulo="La bolsa en un token"
        titulo="Acciones tokenizadas de Ondo: qué derechos te dan y cuáles no"
        enUnaLinea="Una acción tokenizada sigue el precio de la real, pero es deuda de una sociedad de las Islas Vírgenes Británicas y no te hace accionista."
      >
        <div className="gbc-body">
          <p>
            Ondo Stocks, que antes se llamaba Ondo Global Markets, ofrece más de 480 acciones y fondos cotizados. El token de
            Nvidia se llama NVDAon; el de Tesla, TSLAon. El emisor compra la acción real, la deja en un intermediario
            estadounidense y crea el token.
          </p>
          <p>
            <strong>Lo que tienes tú es una nota estructurada, no la acción.</strong> La emite Ondo Global Markets (BVI)
            Limited, y sus documentos lo dicen sin rodeos:
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/ondo/derechos-acciones-tokenizadas.webp">
          La documentación oficial las define como un instrumento de deuda y aclara que el titular no tiene voto ni
          los demás derechos de un accionista.
        </GuiaCaptura>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th></th><th>Acción en un bróker</th><th><Termino slug="accion-tokenizada">Acción tokenizada</Termino></th></tr></thead>
            <tbody>
              <tr><td><strong>Qué eres</strong></td><td>Accionista</td><td>Acreedor del emisor, con garantía</td></tr>
              <tr><td><strong>Voto en la junta</strong></td><td>Sí</td><td>No. En abril de 2026 se anunció que podrás dar tu preferencia, pero vota el emisor</td></tr>
              <tr><td><strong>Dividendo</strong></td><td>Lo cobras. Estados Unidos retiene hasta el 15 % a un residente en España, por convenio</td><td>Se reinvierte solo, tras una retención del 30 %</td></tr>
              <tr><td><strong>Horario</strong></td><td>El de la bolsa</td><td>Casi continuo, con pausas en dividendos y cierres</td></tr>
              <tr><td><strong>Comisión</strong></td><td>La de tu bróker</td><td>0 % al emitir y 0,05 % al canjear, más el margen del precio y la red</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            La retención se nota. Por un dividendo de 100 dólares, el token reinvierte 70. Con un bróker que aplique el
            convenio te llegarían 85, antes de pasar por Hacienda.
          </p>
          <p>
            En Estados Unidos, la empresa estrenó en 2026 otro modelo, con un fondo del S&amp;P 500 y acciones de Micron. Ahí el
            titular sí conserva los derechos de accionista, pero esos tokens se quedan entre intermediarios regulados del país. Lo que
            se vende en Europa es la nota.
          </p>
        </div>
        <GuiaNota color="coral">
          <div className="gbc-nota-titulo">El error típico: comprarla en un mercado abierto y no poder canjearla</div>
          <div className="gbc-nota-cuerpo">
            <p>Estos tokens circulan por exchanges descentralizados, donde nadie pregunta quién eres. Pero para canjearlos
            por su valor hay que pasar el <Termino slug="kyc">control de identidad</Termino> del emisor y cumplir sus requisitos. Si no
            los cumples, solo te queda encontrar a otro comprador.</p>
          </div>
        </GuiaNota>
        <p className="gbc-fuente">
          Estructura, comisiones y retención: documentación de Ondo Stocks. Voto: Ondo y Broadridge, 28 de abril de 2026.
          Límite del 15 %: Agencia Tributaria, convenio con Estados Unidos.
        </p>
      </GuiaSeccion>

      {/* ── 5 ── */}
      <GuiaSeccion
        id="tamano"
        n={5}
        color="cielo"
        rotulo="Lo que hay de verdad"
        titulo="Cuánto dinero mueve Ondo Finance de verdad"
        enUnaLinea="Ondo tiene 4.190 millones de dólares en activos tokenizados, pero 418 se cuentan dos veces: sin repetirlos, quedan unos 3.770."
      >
        <div className="gbc-body">
          <p>
            Es una de las mayores plataformas de activos tokenizados. El 27 de diciembre de 2026, RWA.xyz le
            atribuía <strong>4.190 millones de dólares</strong>, un 2 % más que un mes antes. En esos mismos 30 días, el token
            perdió casi la mitad de su valor.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/ondo/productos-ondo-rwa-xyz.webp">
          Ondo en RWA.xyz el 27 de diciembre de 2026: 4.190 millones de dólares, 492 productos y 634.025 tenedores.
        </GuiaCaptura>
        <PanelDatos color="lila" rotulo="Activos por producto" titulo="Más de la mitad es USDY">
          <ul className="ondo-barras gbc-pasteles">
            {TAMANOS.map((t) => (
              <li key={t.nombre}>
                <span className="ondo-barra-nombre">{t.nombre}<small>{t.que}</small></span>
                <span className="ondo-barra" aria-hidden="true"><i style={{ width: `${t.ancho}%` }} /></span>
                <strong>{t.cifra}</strong>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <h3 className="gbc-sub">Los 418 millones que aparecen dos veces</h3>
          <p>
            Al mirar qué respalda a USDY aparece un detalle que pasa desapercibido. Un 17 % no es deuda pública comprada
            directamente, sino SHVon: un fondo de bonos de iShares <strong>tokenizado por la propia empresa</strong>. Son 418
            millones de dólares y tiene un solo tenedor.
          </p>
          <p>
            Ese dinero suma una vez como producto propio y otra como USDY. No es un engaño: los activos y su
            composición están publicados. Pero el tamaño sin repetir baja a unos <strong>3.770 millones</strong>.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/ondo/respaldo-usdy-shvon.webp">
          La ficha de SHVon: 418,40 millones de dólares y un único tenedor. La misma cantidad figura en la cartera que
          respalda a USDY.
        </GuiaCaptura>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <h3 className="gbc-sub">¿Y Ondo Chain?</h3>
          <p>
            Ondo anunció en febrero de 2025 una <Termino slug="capa-1">red propia</Termino>, Ondo Chain. Llegó a pruebas, pero no a la
            red definitiva. En julio de 2026 la sustituyó por Ondo Network, que ejecuta operaciones fuera de la cadena,
            en ordenadores protegidos, y las liquida en <Link href="/guias/ethereum">Ethereum</Link>. La propia empresa
            reconoce que hoy no es una blockchain. Si lees que el token es la moneda de una red propia, esa información está anticuada.
          </p>
          <p>
            Sobre ese sistema funciona Ondo Perps, un mercado de <Termino slug="contrato-perpetuo">contratos perpetuos</Termino> con{" "}
            <Termino slug="apalancamiento">apalancamiento</Termino> de hasta 20 veces. Es el producto más arriesgado de la casa: con 20x,
            un movimiento del 5 % en contra basta para perder toda la garantía.
          </p>
        </div>
        <p className="gbc-fuente">
          Tamaños: web oficial y RWA.xyz, 27 de diciembre de 2026. Resta de SHVon: cálculo propio. Ondo Network: The Block y
          Cointelegraph, julio de 2026.
        </p>
      </GuiaSeccion>

      {/* ── 6 ── */}
      <GuiaSeccion
        id="token"
        n={6}
        color="lila"
        rotulo="La moneda"
        titulo="Para qué sirve el token ONDO y quién decide de verdad"
        enUnaLinea="ONDO solo sirve para votar, la última votación fue en enero de 2024 y una sola dirección de la fundación guarda el 51,8 % de los tokens."
      >
        <div className="gbc-body">
          <p>
            ONDO es un <Termino slug="token-de-gobernanza">token de gobernanza</Termino>: da voto en la Ondo{" "}
            <Termino slug="dao">DAO</Termino>, la comunidad que decide sobre el protocolo de préstamos Flux Finance. Es un
            token <Termino slug="erc-20">ERC-20</Termino> de Ethereum, con 10.000 millones de unidades y sin inflación prevista.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/ondo/documentacion-token-ondo.webp">
          La documentación de la fundación resume el token en una línea: es el token de gobernanza de la Ondo DAO y de Flux
          Finance. En ese resumen no hay intereses, dividendos ni ingresos.
        </GuiaCaptura>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Hemos leído el contrato de votación en la red para ver cuánto se usa ese derecho. El resultado es este:
          </p>
        </div>
        <PanelDatos color="menta" rotulo="La gobernanza, leída en Ethereum" titulo="Casi tres años sin una votación">
          <ul className="ondo-votos gbc-pasteles">
            <li><strong>10</strong><span>votaciones en toda la historia de la DAO; la última terminó el 15 de enero de 2024</span></li>
            <li><strong>51,8 %</strong><span>de todos los tokens, en una sola dirección de la fundación</span></li>
            <li><strong>100 M</strong><span>de tokens hacen falta para proponer algo: unos 14 millones de euros</span></li>
          </ul>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Los tokens bloqueados también votan, según la documentación. Así que <strong>en esa dirección hay votos
            suficientes para decidirlo todo</strong>. Las 100 direcciones más grandes reúnen casi el 90 %, contando las de los exchanges.
          </p>
          <p>
            Hay titulares que piden otra cosa. Desde junio de 2026 se debate en el foro dedicar entre un 20 % y un 40 % de
            los ingresos a <Termino slug="recompra-de-tokens">recomprar ONDO</Termino> y destruirlo. A 27 de diciembre es solo una
            conversación: no ha llegado a votación.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/ondo/monedero-fundacion.webp">
          La fundación publica la dirección donde guarda los tokens bloqueados: declara 4.422,5 millones. El 27 de diciembre de
          2026 esa dirección tenía 5.179,2 millones en total.
        </GuiaCaptura>
        <p className="gbc-fuente">
          Uso y reglas: documentación de la fundación. Votaciones y saldo de la fundación: lectura propia de Ethereum, 27 de
          diciembre de 2026. Reparto: Ethplorer. Debate: foro de Flux Finance.
        </p>
      </GuiaSeccion>

      {/* ── 7 ── */}
      <GuiaSeccion
        id="liberacion"
        n={7}
        color="amarillo"
        rotulo="La fecha que hay que apuntar"
        titulo="El 18 de enero de 2027 se liberan 1.710 millones de ONDO"
        enUnaLinea="El 18 de enero de 2027 la oferta de ONDO crece un 35 % de golpe: si la capitalización no cambia, cada token pierde un 26 %."
      >
        <div className="gbc-body">
          <p>
            Cada 18 de enero vence una <Termino slug="liberacion-de-tokens">liberación de tokens</Termino>: los que estaban
            bloqueados pasan a poder venderse. La de 2027 suma <strong>1.710 millones de ONDO</strong>, unos 243 millones de
            euros al precio de hoy. Equivale a tres días de todo lo que se negocia.
          </p>
        </div>
        <PanelDatos color="cielo" rotulo="ONDO en circulación" titulo="Quedan tres escalones hasta los 10.000 millones">
          <ul className="ondo-barras gbc-pasteles">
            {ESCALONES.map((e) => (
              <li key={e.nombre}>
                <span className="ondo-barra-nombre">{e.nombre}<small>{e.que}</small></span>
                <span className="ondo-barra" aria-hidden="true"><i style={{ width: `${e.ancho}%` }} /></span>
                <strong>{e.cifra}</strong>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <h3 className="gbc-sub">A quién le tocan</h3>
          <p>
            A tres grupos: los fondos para hacer crecer el ecosistema, con casi la mitad; el desarrollo del protocolo, donde
            entra Ondo Finance; y los inversores privados de las primeras rondas. Quien compra en un exchange no recibe
            nada.
          </p>
          <h3 className="gbc-sub">Por qué unos dicen 1.710 y otros 1.940</h3>
          <p>
            Verás las dos cifras. El plan de 2024 dibuja escalones de 1.940 millones, porque reparte en cuatro
            partes lo del desarrollo y lo de los inversores. CoinGecko y otros cuentan 1.710, lo que sale de repartirlo en cinco. En enero de 2026,
            su contador subió justo eso. <strong>Para ti cambia poco</strong>: con una cuenta cada ONDO pierde un 26 % y con la otra,
            un 26,7 %.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/ondo/calendario-liberacion-ondo.webp">
          El calendario de la propuesta de 2024: un escalón cada doce meses desde el lanzamiento, en enero de 2024. El
          de enero de 2027 es M36.
        </GuiaCaptura>
        <Practica titulo="¿Cuánto te diluye la liberación de ONDO?">
          <GuideOndoDilucion />
        </Practica>
        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            Con los valores de partida: tienes 1.000 tokens, que hoy valen 142 euros. Pasan a circular 6.580 millones en vez de
            4.869. Si el valor total no cambia, los tuyos quedarían en 105 euros. Eso es la{" "}
            <Termino slug="dilucion">dilución</Termino>. Para no perder, la capitalización tendría que crecer un 35 %.
          </p>
          <p>
            Tampoco es automático. Liberar no es vender, y la fecha se conoce desde hace casi tres años. Sirve un
            antecedente: en la de enero de 2026, el precio pasó de 0,33 a 0,24 euros en dos semanas, un 27 % menos. Coincidió con la
            liberación; que fuera la causa no se puede demostrar.
          </p>
        </div>
        <p className="gbc-fuente">
          Calendario: propuesta FIP-08 de la fundación, enero de 2024. Circulación, precio y volumen medio de 30 días:
          CoinGecko. Dilución: cálculo propio.
        </p>
      </GuiaSeccion>

      {/* ── 8 ── */}
      <GuiaSeccion
        id="espana"
        n={8}
        color="menta"
        rotulo="Si vives en España"
        titulo="Ondo desde España: qué puedes comprar y qué ve Hacienda"
        enUnaLinea="El token se compra con euros en Kraken, Bitvavo y Bit2Me; para las acciones tokenizadas hay folleto europeo, pero no consta que Hacienda haya dicho cómo tributan."
      >
        <div className="gbc-body">
          <h3 className="gbc-sub">El token ONDO</h3>
          <p>
            El 27 de diciembre de 2026 lo tenían con euros Kraken, Bitvavo y Bit2Me, las tres autorizadas bajo{" "}
            <Termino slug="mica">MiCA</Termino>. Bitvavo cobra 6,7 ONDO por retirarlo, cerca de un euro, y solo lo envía por
            Ethereum. Allí necesitarás algo de ETH en tu <Termino slug="wallet">cartera</Termino> para moverlo después.
          </p>
          <h3 className="gbc-sub">Las acciones tokenizadas</h3>
          <p>
            Ondo Global Markets tiene un folleto aprobado por el supervisor de Liechtenstein el 11 de noviembre de 2026, con
            España entre los países donde pidió usarlo. Permite ofrecer muchos de sus tokens a minoristas; otros, solo a
            profesionales. Cada uno lleva su <Termino slug="kid">documento de datos fundamentales</Termino>.{" "}
            <strong>Aprobar un folleto no es avalar el producto</strong>: el supervisor comprueba que esté completo y sea
            comprensible.
          </p>
          <p>
            Hay una contradicción que conviene conocer. Para comprar directamente al emisor, su documentación exige en todo el
            Espacio Económico Europeo ser <strong>cliente profesional</strong>, y lo mismo pide para USDY. Es decir, cumplir dos de
            tres: 500.000 euros en cartera, diez operaciones de peso por trimestre o un año de trabajo en el sector. Al minorista le
            quedan los distribuidores, como la cartera de Blockchain.com. Antes de pagar, comprueba en la ficha de ese token
            que se ofrece a minoristas.
          </p>
          <h3 className="gbc-sub">Hacienda</h3>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Lo que haces</th><th>Lo que ve Hacienda</th></tr></thead>
            <tbody>
              <tr><td><strong>Guardas ONDO</strong></td><td>Nada en el IRPF. Si tus criptomonedas en plataformas extranjeras superan 50.000 euros a 31 de diciembre, el <Termino slug="modelo-721">modelo 721</Termino></td></tr>
              <tr><td><strong>Lo vendes por euros</strong></td><td><Termino slug="ganancia-patrimonial">Ganancia o pérdida</Termino>, con el método <Termino slug="fifo">FIFO</Termino></td></tr>
              <tr><td><strong>Lo cambias por otra criptomoneda</strong></td><td>Una <Termino slug="permuta">permuta</Termino>: tributa como una venta</td></tr>
              <tr><td><strong>Ganas con USDY o con una acción tokenizada</strong></td><td><strong>Sin resolver.</strong> No hemos encontrado ninguna <Termino slug="consulta-vinculante">consulta de la Dirección General de Tributos</Termino> sobre estos productos</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            La duda no es menor. Son títulos de deuda, y lo que rinde una deuda suele ser{" "}
            <Termino slug="rendimiento-del-capital-mobiliario">rendimiento del capital mobiliario</Termino>, no una ganancia patrimonial.
            Las dos van a la base del ahorro, pero sus pérdidas no se compensan igual. Guarda el folleto, las fechas y los importes, y
            consulta a un asesor antes de declararlo.
          </p>
        </div>
        <p className="gbc-fuente">
          Mercados en euros: API de cada plataforma y registro europeo de ESMA, 27 de diciembre de 2026. Acceso: folleto europeo y documentación del emisor. El método completo, en la guía de{" "}
          <Link href="/guias/fiscalidad-cripto-espana">fiscalidad de las criptomonedas en España</Link>.
        </p>
      </GuiaSeccion>

      {/* ── 9 ── */}
      <GuiaSeccion
        id="riesgos"
        n={9}
        color="coral"
        rotulo="Lo que puede salir mal"
        titulo="Los riesgos de Ondo y por qué ha caído un 46 % en un mes"
        enUnaLinea="A la dilución de enero se suman un pleito por el control de la empresa, un token sin derecho a ingresos y un emisor con patrimonio negativo."
      >
        <div className="gbc-body">
          <h3 className="gbc-sub">El pleito por el control de Ondo Finance</h3>
          <p>
            Nathan Allman era el accionista de control y el único consejero. Al morir, su presidente, Ian De Bode, pasó a dirigir
            la empresa. La madre del fundador, Kathleen Allman, que administra la herencia, lo llevó a los tribunales en julio.
          </p>
          <p>
            El 18 de diciembre de 2026 un tribunal de Delaware dio la razón a la madre, según The Wall Street Journal. De Bode
            sigue como consejero delegado en funciones por una orden anterior, y las decisiones grandes necesitan un
            consejo provisional de tres personas. <strong>Queda otro juicio a finales de enero de 2027.</strong>
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/ondo/sentencia-delaware-ondo.webp">
          La sentencia, contada el 21 de diciembre de 2026: el tribunal da la razón a la familia del fundador en la lucha por el
          control de la empresa.
        </GuiaCaptura>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <h3 className="gbc-sub">Los dos golpes de diciembre</h3>
          <p>
            La mayor parte de la caída vino en dos tandas. Del 20 al 22, tras conocerse la sentencia, perdió un 34 %. Del 4 al 5 ya
            había perdido un 15 %, y de esa no hemos encontrado una causa confirmada. También pesa el temor a que la herencia, cargada
            de estos tokens, tenga que vender para pagar impuestos en febrero. No hay prueba de que haya ocurrido.
          </p>
          <h3 className="gbc-sub">El resto de riesgos, con cifras</h3>
          <ul>
            <li><strong>La dilución.</strong> Quedan 5.130 millones de tokens por liberar, más de los que circulan hoy.</li>
            <li><strong>El token no captura el negocio.</strong> La empresa puede duplicar sus activos sin que al token le llegue un euro. En el último mes, los activos crecieron un 2 % y el token cayó un 46 %.</li>
            <li><strong>El poder está concentrado.</strong> Una dirección de la fundación tiene el 51,8 % del total.</li>
            <li><strong>Las cuentas del emisor.</strong> La sociedad que emite USDY y las acciones debía 3,1 millones de dólares más de lo que tenía a 30 de junio de 2026. Depende de un préstamo del grupo que vence el 12 de enero de 2027. Su folleto afirma que eso no toca la garantía de los tokens.</li>
            <li><strong>El precio.</strong> Vale un 93 % menos que en 2024. Es la <Termino slug="volatilidad">volatilidad</Termino> de una <Termino slug="altcoin">altcoin</Termino>, no la de un bono.</li>
            <li><strong>La regulación.</strong> En diciembre de 2025 la empresa anunció que la SEC, el supervisor estadounidense, cerraba su investigación sin cargos. Lo dice ella; la SEC no lo comenta.</li>
          </ul>
        </div>
        <p className="gbc-fuente">
          Sentencia: The Wall Street Journal, a través de The Block y Blockhead. Consejo provisional, juicio y cuentas del emisor: folleto
          del 11 de noviembre de 2026. Precios: CoinGecko.
        </p>
        <DisclaimerRiesgo variante="general" />
      </GuiaSeccion>

      {/* ── 10 ── */}
      <GuiaSeccion
        id="preguntas"
        n={10}
        color="cielo"
        rotulo="Dudas sueltas"
        titulo="Preguntas frecuentes sobre Ondo"
      >
        <div className="gbc-body ondo-preguntas">
          <h3>¿Comprar ONDO es invertir en bonos del Tesoro?</h3>
          <p>No. Es un token para votar. Los productos ligados a la deuda pública son USDY y OUSG, y los dos ponen requisitos para comprarlos.</p>
          <h3>¿ONDO paga dividendos o intereses?</h3>
          <p>No. Si una plataforma te ofrece un rendimiento por guardarlo, lo paga ella y con su propio riesgo.</p>
          <h3>¿Cuándo es la próxima liberación de ONDO?</h3>
          <p>El 18 de enero de 2027, de unos 1.710 millones. Después quedan la de enero de 2028 y la de enero de 2029.</p>
          <h3>¿Quién dirige Ondo Finance hoy?</h3>
          <p>Ian De Bode, como consejero delegado en funciones, con un consejo provisional que preside Kathleen Allman. Puede cambiar tras el juicio de finales de enero de 2027.</p>
          <h3>¿Ondo tiene relación con la familia Trump?</h3>
          <p>World Liberty Financial, la empresa cripto vinculada a la familia Trump, compró ONDO por unos 470.000 dólares en febrero de 2025, según CoinDesk. Tener el token no es tener una parte de la empresa.</p>
          <h3>¿En qué se diferencia de Chainlink o de Canton?</h3>
          <p>Ondo emite los productos. <Link href="/guias/chainlink">Chainlink</Link> lleva datos a las blockchains y <Link href="/guias/canton">Canton</Link> es una red para que operen los bancos. En los tres casos, el token no es el activo tokenizado.</p>
        </div>
      </GuiaSeccion>

      {/* ── Anuncio final ── */}
      <GuiaAnuncio producto="curso-defi" estado={d.estado} />

      {/* ── QUIZ ── */}
      <section id="quiz" className="gbc-section">
        <div className="gbc-gc">
          <h2 className="sr-only">Comprueba lo que sabes de Ondo</h2>
          {d.isRegistered ? <GuideOndoQuiz /> : <GuideQuizCuenta slug={SLUG} />}
        </div>
      </section>

      <GuiaFinal slug={SLUG}>
        <GuideInteractions {...d.interacciones} />
      </GuiaFinal>

      <Footer />
    </div>
  );
}
