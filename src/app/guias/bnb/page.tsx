import type { Metadata } from "next";
import { Footprints, History, Layers, Server } from "lucide-react";
import GuiaIndice from "@/components/GuiaIndice";
import Link from "next/link";
import Footer from "@/components/Footer";
import SiteNav from "@/components/SiteNav";
import GuideInteractions from "@/components/GuideInteractions";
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
import Anotacion from "@/components/cuaderno/Anotacion";
import Postit from "@/components/cuaderno/Postit";
import SimboloEstudio, { Llave } from "@/components/cuaderno/SimboloEstudio";
import { datosDeGuia } from "@/lib/guiaDatos";
import GuideBnbQuema from "./GuideBnbQuema";
import GuideBnbQuiz from "./GuideBnbQuiz";
import "./bnb.css";

/**
 * Guía «Qué es BNB» (13-11-2026; revisada a fondo el 19-12-2026).
 * Consulta objetivo: «qué es bnb».
 *
 * La idea que la ordena: BNB tiene dos vidas, la de moneda de la casa de
 * Binance y la de combustible de una red propia, y en 2026 se han separado
 * para quien vive en España. Lo que tiene y los resultados en español leídos el
 * 19-12-2026 (CriptoNoticias, Finst, CoinEx, Cryptomus) no: la fórmula oficial
 * de la quema con su calculadora, la quema continua medida, de dónde sale el
 * rendimiento del staking, qué cuesta dejar saldo en Binance tras el 29-11,
 * qué hacer antes del 31-12 y Hacienda.
 *
 * LO QUE CADUCA, y de dónde sale cada cifra (todo leído el 19-12-2026; el
 * detalle, en informes/guia-bnb-hoja-de-datos.md):
 *  · Precio, puesto, máximo y BNB que existen: CoinGecko.
 *  · Quemas: avisos de bnbchain.org; quema continua: bnbburn.info.
 *  · Tiempo de bloque, gas y operaciones: la RPC pública de BNB Chain.
 *  · Validadores, BNB en staking y rendimiento: bnbchain.org/en/bnb-staking.
 *  · Stablecoins y valor en aplicaciones: API de DefiLlama.
 *  · Binance en España: CoinDesk, 07-11-2026. Cambia por semanas.
 *  · Mercados en euros y retirada: API de Kraken, Bitvavo, Bitstamp y Bit2Me.
 * Al revisarla se cambian también QUEDAN y PRECIO_HOY de GuideBnbQuema y el
 * quiz. Fechas que obligan a volver: la 38.ª quema (mediados de enero de 2027)
 * y el 31-12-2026, cierre de las cuentas de Binance en España.
 */
export const metadata: Metadata = {
  alternates: { canonical: "/guias/bnb" },
  title: "Qué es BNB y para qué sirve sin Binance",
  description:
    "Qué es BNB, cómo funciona su quema con la fórmula oficial y calculadora, cuánto rinde su staking y qué hacer con tus BNB ahora que Binance cierra en España.",
  openGraph: {
    title: "Qué es BNB: quemas, staking y la salida de Binance de España",
    description:
      "Las dos vidas de BNB, la fórmula de su quema con calculadora, de dónde sale el 1,6 % del staking y lo que cuesta dejar saldo en Binance hasta el 31 de diciembre. Con quiz.",
    type: "article",
  },
};

const SLUG = "bnb";

const SECCIONES = [
  { id: "que-es", label: "Qué es" },
  { id: "dos-vidas", label: "Para qué sirve" },
  { id: "quemas", label: "La quema" },
  { id: "red", label: "BNB Chain" },
  { id: "staking", label: "Staking" },
  { id: "espana", label: "Binance y España" },
  { id: "historial", label: "Historia" },
  { id: "errores", label: "Errores caros" },
  { id: "riesgos", label: "Riesgos" },
  { id: "preguntas", label: "Preguntas" },
  { id: "quiz", label: "Quiz" },
];

/** Avisos oficiales de bnbchain.org, uno por quema. */
const QUEMAS = [
  { n: "34.ª", fecha: "15 de enero", quemado: "1.371.804", quedan: "136.361.374" },
  { n: "35.ª", fecha: "15 de abril", quemado: "1.569.307", quedan: "134.786.917" },
  { n: "36.ª", fecha: "15 de julio", quemado: "1.615.828", quedan: "133.166.128" },
  { n: "37.ª", fecha: "19 de octubre", quemado: "1.646.196", quedan: "131.512.085" },
];

/** Dónde vive el dinero en stablecoins. API de DefiLlama, 19-12-2026. `ancho`: cifra / 129,44 × 100. */
const STABLES = [
  { nombre: "Ethereum", cifra: "129.440 M$", ancho: 100 },
  { nombre: "Tron", cifra: "90.330 M$", ancho: 70 },
  { nombre: "BNB Chain", cifra: "12.980 M$", ancho: 10 },
  { nombre: "Solana", cifra: "12.520 M$", ancho: 10 },
];

const HISTORIAL = [
  { cuando: "Julio de 2017", titulo: "Nace como vale de descuento", texto: "Binance crea 200 millones de monedas y vende la mitad para financiar el exchange. Su única utilidad: pagar menos comisiones." },
  { cuando: "Abril de 2019", titulo: "Estrena cadena propia", texto: "BNB deja de ser una ficha dentro de Ethereum y pasa a vivir en una red de Binance." },
  { cuando: "Septiembre de 2020", titulo: "Llega la red con contratos", texto: "Arranca Binance Smart Chain, la red actual. La moneda pasa a pagar el gas de miles de aplicaciones." },
  { cuando: "Octubre de 2022", titulo: "Su puente crea 2 millones de la nada", texto: "Un atacante fabrica monedas por unos 570 millones de dólares. Los validadores paran la red durante horas para contenerlo." },
  { cuando: "Noviembre de 2023", titulo: "Binance se declara culpable en EE. UU.", texto: "Paga 4.300 millones de dólares por fallos contra el blanqueo. Su fundador, Changpeng Zhao, dimite y pasa cuatro meses en prisión en 2024." },
  { cuando: "Octubre de 2025", titulo: "Máximo histórico e indulto", texto: "El día 13 la moneda marca su precio más alto, 1.369,99 dólares. El 23, el presidente de EE. UU. indulta a Zhao." },
  { cuando: "Julio de 2026", titulo: "Binance se queda fuera de la UE", texto: "Acaba el plazo de la norma europea MiCA sin licencia para Binance, que deja de dar servicio normal a sus clientes de España." },
  { cuando: "Octubre de 2026", titulo: "El mayor robo de la historia", texto: "El día 29, unos atacantes entran en el sistema que firma las retiradas de Binance y se llevan unos 6.340 millones de dólares. Binance lo cubre con dinero propio." },
];

const PASOS = [
  { titulo: "Descarga tu historial", texto: "Todas tus compras, ventas y cambios, con fecha y precio. Sin él no podrás calcular lo que ganas o pierdes cuando vendas." },
  { titulo: "Elige adónde llevarlos", texto: "Una cartera propia o una plataforma con licencia MiCA. Kraken, Bitvavo, Bitstamp y Bit2Me la venden con euros." },
  { titulo: "Comprueba la red", texto: "Para BNB, la que las plataformas llaman «BSC» o «BEP20». La dirección de destino tiene que admitir esa misma red." },
  { titulo: "Envía primero una cantidad pequeña", texto: "Cuando llegue, manda el resto. Una prueba cuesta céntimos; un error, todo el envío." },
  { titulo: "Guarda los justificantes", texto: "El correo de Binance, el historial y cada retirada. Sacar tus monedas no tributa, pero tendrás que demostrar qué te costaron." },
];

export default async function BnbPage() {
  const d = await datosDeGuia(SLUG);

  return (
    <div className="gbc-wrap">
      <GuideBreadcrumbJsonLd slug={SLUG} />
      <SiteNav {...d.nav} />

      <GuiaIndice slug={SLUG} secciones={SECCIONES} />

      <header className="gbc-hero">
        <h1 className="gbc-hero-title">
          Qué es BNB<br />
          <span className="gbc-hero-gold">y para qué sirve sin Binance</span>
        </h1>
        <p className="gbc-respuesta">
          <SimboloEstudio tipo="estrella" margen className="gbc-respuesta-estrella" retraso={200} />
          <strong><Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>BNB es la criptomoneda que creó Binance, el mayor exchange del mundo, y el combustible de su
          propia red, BNB Chain.</Anotacion></strong> Paga las comisiones de esa red, se deja en staking y daba
          ventajas dentro del exchange. Cada trimestre se destruye una parte, hasta dejar 100 millones.{" "}
          <Anotacion tipo="underline" color="var(--lila)" grosor={2} retraso={1300}>Binance cierra las cuentas de sus clientes en España el 31 de diciembre de 2026</Anotacion>: aquí
          está qué queda de BNB sin él.
        </p>
        <p className="gbc-revisado">Revisada el <strong>19 de diciembre de 2026</strong> · Datos: la propia red, sus avisos oficiales, CoinGecko y DefiLlama</p>
      </header>

      {/* ── 1 ── */}
      <GuiaSeccion
        id="que-es"
        n={1}
        color="cielo"
        rotulo="Lo básico"
        titulo="Qué es BNB, en pocas palabras"
        enUnaLinea="BNB nació en 2017 como vale de descuento de Binance y hoy es la moneda de una red propia y la quinta criptomoneda por valor."
      >
        <div className="gbc-body">
          <p>
            BNB es la moneda de BNB Chain, una <Termino slug="blockchain">blockchain</Termino> creada por Binance. Antes
            se llamaba Binance Coin. Hoy sus siglas se leen como «Build and Build», y el cambio de nombre no es
            casual: <Anotacion tipo="underline" color="var(--azul)" grosor={2} retraso={200}>la empresa lleva años intentando que la moneda no dependa de ella.</Anotacion>
          </p>
          <p>
            Nació en julio de 2017 como un vale de descuento. Quien pagaba las comisiones del{" "}
            <Termino slug="exchange">exchange</Termino> con BNB pagaba menos. Para financiarse, Binance creó 200
            millones de monedas y vendió la mitad al público. No había red propia ni aplicaciones.
          </p>
          <p>
            BNB no se mina ni se emite: todas existen desde el principio, y desde entonces{" "}
            <Anotacion tipo="circle" junta retraso={200}>solo pueden bajar</Anotacion>. Pero sigue cargando con su origen:{" "}
            <Anotacion tipo="underline" color="var(--coral)" grosor={2} retraso={300}>buena parte de su valor depende de cómo le vaya a una sola empresa</Anotacion>.
          </p>
        </div>

        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>BNB en cifras</th><th>19 de diciembre de 2026</th></tr></thead>
            <tbody>
              <tr><td><strong>Puesto por <Termino slug="market-cap">capitalización</Termino></strong></td><td>5.º</td></tr>
              <tr><td><strong>Precio de una moneda</strong></td><td>426 € (454,55 dólares)</td></tr>
              <tr><td><strong><Termino slug="oferta-circulante">BNB que existen</Termino></strong></td><td>131,5 millones de los 200 iniciales</td></tr>
              <tr><td><strong>BNB nuevos al día</strong></td><td>Ninguno: solo se destruyen</td></tr>
              <tr><td><strong>Operaciones en su red al día</strong></td><td>Unos 15 millones</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">
          Precio, puesto y monedas: CoinGecko. Operaciones: estimación nuestra con una muestra de 400 bloques del
          último día, leídos en la propia red (77 por bloque, un bloque cada 0,45 segundos).
        </p>
      </GuiaSeccion>

      {/* ── 2 ── */}
      <GuiaSeccion
        id="dos-vidas"
        n={2}
        color="lila"
        rotulo="Para qué sirve"
        titulo="Para qué sirve BNB: dentro y fuera de Binance"
        enUnaLinea="Dentro de Binance, BNB daba descuentos y repartos; fuera, paga el gas de BNB Chain, se deja en staking y vota, sin cuenta en ningún sitio."
      >
        <div className="gbc-body">
          <p>
            Para entenderla hay que separar dos cosas que casi siempre se cuentan mezcladas. Una depende de
            Binance. La otra, no.
          </p>
        </div>
        <PanelDatos
          color="cielo"
          icono={<Layers size={20} strokeWidth={2.6} />}
          rotulo="Sus dos vidas"
          titulo="Una depende del exchange; la otra, no"
        >
          <ul className="bnb-vidas gbc-pasteles">
            <li>
              <small>Dentro de Binance</small>
              <h3>La moneda de la casa</h3>
              <ul>
                <li>Descuento en las comisiones de compraventa</li>
                <li>Acceso a los repartos de monedas nuevas del exchange</li>
                <li>Garantía para operar con <Termino slug="futuros">futuros</Termino> dentro de la plataforma</li>
              </ul>
              <p><Anotacion tipo="underline" color="var(--coral)" grosor={2} animar={false}>Todo esto exige tener cuenta en Binance.</Anotacion></p>
            </li>
            <li>
              <small>Fuera de Binance</small>
              <h3>El combustible de BNB Chain</h3>
              <ul>
                <li>Paga el <Termino slug="gas">gas</Termino> de cada operación en la red</li>
                <li>Se deja como fianza para validar: es su <Termino slug="staking">staking</Termino></li>
                <li>Da voto en las decisiones técnicas de la red</li>
              </ul>
              <p><Anotacion tipo="underline" color="var(--lila)" grosor={2} retraso={300}>Todo esto se hace desde tu propia cartera, sin cuenta en ningún sitio.</Anotacion></p>
            </li>
          </ul>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            Durante años, la primera columna fue la razón por la que la gente compraba BNB.{" "}
            <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>Para quien vive en España, esa columna se acaba el 31 de diciembre de 2026</Anotacion>, como
            verás más abajo. Lo que queda es la segunda.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── 3 ── */}
      <GuiaSeccion
        id="quemas"
        n={3}
        color="amarillo"
        rotulo="Lo que la hace distinta"
        titulo="Cómo funciona la quema de BNB, con su fórmula"
        enUnaLinea="Cada trimestre se destruyen entre 1,4 y 1,7 millones según una fórmula pública: cuanto más barato está, más monedas se queman."
      >
        <div className="gbc-body">
          <p>
            No se mina: <Anotacion tipo="circle" junta retraso={200}>se destruye</Anotacion>. Cada tres meses, una
            cantidad de monedas se envía a una dirección de la que nadie puede sacarlas. A eso se le llama{" "}
            <Termino slug="quema-de-tokens">quema</Termino>, y el objetivo declarado es bajar de los 200 millones
            iniciales a 100 millones.
          </p>
          <p>
            Cuánto se quema no lo decide nadie a mano. Lo calcula una fórmula publicada: el número de bloques del
            trimestre, multiplicado por mil y dividido entre el precio mediano más mil.{" "}
            <Anotacion tipo="underline" color="var(--azul)" grosor={2} animar={false}>Por eso, cuando el precio baja, se queman más monedas</Anotacion>, aunque valgan menos
            dólares. Estas son las quemas de 2026:
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Quema</th><th>Fecha (2026)</th><th>BNB destruidos</th><th>Quedan después</th></tr></thead>
            <tbody>
              {QUEMAS.map((q) => (
                <tr key={q.n}><td><strong>{q.n}</strong></td><td>{q.fecha}</td><td>{q.quemado}</td><td>{q.quedan}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">
          Avisos oficiales de la red, uno por quema, redondeados a la unidad.
        </p>

        <GuiaCaptura archivo="/capturas/bnb/aviso-37-quema-bnb.webp">
          El aviso oficial de la última quema, la 37.ª: 1.646.196,44 BNB destruidos, unos 1.197 millones de dólares, y
          131.512.085 en total después.
        </GuiaCaptura>

        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Suman 6,2 millones en un año: <Anotacion tipo="circle" junta retraso={200}>el 4,5 %</Anotacion> de los que había en enero. ¿Cuánto falta
            para los 100 millones? Depende del precio de cada trimestre. Muévelo tú:
          </p>
        </div>

        <Practica titulo="¿Cuánto se quema a cada precio?">
          <GuideBnbQuema />
        </Practica>

        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            Al precio de hoy, unos 455 dólares, se quemarían 1,8 millones por trimestre y el objetivo llegaría en
            algo más de cuatro años. Si el precio volviera a los 1.000 dólares, la quema bajaría a 1,3 millones y harían
            falta seis.
          </p>
          <p>
            <strong>Hay una segunda quema, mucho más pequeña.</strong> Desde 2021, una parte de las comisiones que
            se pagan en cada bloque se destruye al momento. En cinco años ha quemado unos 302.600 BNB. La última
            semana, 444: <Anotacion tipo="underline" color="var(--lila)" grosor={2} retraso={300}>a ese ritmo, un año entero no llega al 2 % de una sola quema trimestral</Anotacion>.
          </p>
        </div>

        <GuiaCaptura archivo="/capturas/bnb/bnbburn-contador-quemas.webp">
          El contador de quemas: arriba, la quema continua de las comisiones, 302.611 en total; abajo, la
          fórmula de la quema trimestral, con el precio en el denominador.
        </GuiaCaptura>

        <p className="gbc-fuente">
          Fórmula: B = N × 1000 / (P + K), con N los bloques del trimestre convertidos a la base antigua de 3
          segundos, P el precio mediano y K = 1000. Las cuentas son nuestras, para un trimestre de 91,25 días.
        </p>

        <Postit color="amarillo" giro={-1.5}>
          <SimboloEstudio tipo="nb" color="naranja" className="postit-esquina" retraso={300} />
          <div className="postit-titulo">Quemar no es regalar dinero</div>
          <div className="postit-cuerpo">
            <p>Que haya menos monedas solo sube el precio si la demanda se mantiene. <Anotacion tipo="underline" color="var(--lila)" grosor={2} animar={false}>Una quema reduce
            la oferta; no crea compradores.</Anotacion> Y cuando se llegue a 100 millones, las quemas trimestrales se
            acaban.</p>
          </div>
        </Postit>
      </GuiaSeccion>

      {/* ── Anuncio de media guía ── */}
      <GuiaAnuncio producto="portfolio" variante="compacto" estado={d.estado} />

      {/* ── 4 ── */}
      <GuiaSeccion
        id="red"
        n={4}
        color="menta"
        rotulo="La red"
        titulo="Qué es BNB Chain y por qué es tan barata"
        enUnaLinea="BNB Chain cobra menos de una décima de céntimo por operación porque la mantienen solo 45 validadores: barata, rápida y concentrada."
      >
        <div className="gbc-body">
          <p>
            BNB Chain es una copia adaptada de <Link href="/guias/ethereum">Ethereum</Link>. Es compatible con su{" "}
            <Termino slug="evm">máquina virtual</Termino>: usa las mismas direcciones, las mismas carteras y el mismo
            tipo de <Termino slug="smart-contract">contratos inteligentes</Termino>.{" "}
            <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={200}>La diferencia está en quién la mantiene.</Anotacion>
          </p>
          <p>
            Medimos la red el 19 de diciembre de 2026, en sus propios bloques. Saca un bloque cada 0,45 segundos. Un envío
            de BNB gasta 21.000 unidades de gas, y cada una costaba 0,00000000005 BNB: en total, 0,00000105 BNB,{" "}
            <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} animar={false}>unas cinco centésimas de céntimo</Anotacion>.
          </p>
          <p>
            ¿Por qué tan poco? Porque la validan pocos. En Ethereum lo hacen cientos de miles de participantes. En
            BNB Chain, <Anotacion tipo="circle" junta animar={false}>45 <Termino slug="validador">validadores</Termino></Anotacion> que se turnan para producir bloques, elegidos por
            los BNB que los respaldan. Es una <Termino slug="prueba-de-participacion">prueba de participación</Termino>{" "}
            con muy pocas manos.
          </p>
        </div>

        <GuiaCaptura archivo="/capturas/bnb/bnb-staking-validadores.webp">
          La página oficial de staking: 45 validadores activos de 56 dados de alta y casi 24 millones de BNB
          respaldándolos, el 18 % de los que existen.
        </GuiaCaptura>

        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Ese precio bajo ha hecho de BNB Chain una de las redes donde más dinero en{" "}
            <Termino slug="stablecoin">stablecoins</Termino> se mueve. Es la tercera del mundo:
          </p>
        </div>
        <PanelDatos
          color="cielo"
          icono={<Server size={20} strokeWidth={2.6} />}
          rotulo="Dólares digitales en cada red"
          titulo="BNB Chain, tercera en stablecoins"
        >
          <ul className="bnb-barras gbc-pasteles">
            {STABLES.map((s) => (
              <li key={s.nombre}>
                <span className="bnb-barra-nombre">{s.nombre}</span>
                <span className="bnb-barra" aria-hidden="true"><i style={{ width: `${s.ancho}%` }} /></span>
                <strong>{s.cifra}</strong>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <p className="gbc-fuente">
          Stablecoins en circulación por red: API de DefiLlama, 19 de diciembre de 2026. En dinero depositado en
          aplicaciones de <Termino slug="defi">finanzas descentralizadas</Termino> es la quinta, con 3.580 millones
          de dólares. La web de DefiLlama no deja capturarla con un navegador automático.
        </p>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Ese es el trato, y conviene decirlo claro. <Anotacion tipo="underline" color="var(--lila)" grosor={2} retraso={300}>BNB Chain ofrece comisiones casi nulas a cambio de
            concentrar el control.</Anotacion> En octubre de 2022 se vio la cara útil: los validadores pararon la red en
            horas para frenar un robo. Y se vio la otra: una red que unos pocos pueden parar no es una red que nadie
            pueda parar.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── 5 ── */}
      <GuiaSeccion
        id="staking"
        n={5}
        color="cielo"
        rotulo="Lo que rinde"
        titulo="Cuánto rinde el staking de BNB, y de dónde sale"
        enUnaLinea="El staking de BNB paga hasta un 1,63 % al año con las comisiones de la red, no con monedas nuevas: no te diluye, pero el precio manda."
      >
        <div className="gbc-body">
          <p>
            <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>Hasta un 1,63 % al año</Anotacion>, según la página oficial el 19 de diciembre de 2026. Se
            hace por <Termino slug="delegacion">delegación</Termino>: eliges un validador, le prestas el peso de tus BNB desde tu cartera y cobras
            una parte de lo que gana, menos su comisión.
          </p>
          <p>
            Lo que casi nadie explica es de dónde sale ese dinero.{" "}
            <Anotacion tipo="underline" color="var(--menta)" grosor={2} animar={false}>No sale de crear BNB nuevos, porque no se crean: sale de las comisiones que pagan los usuarios de la red.</Anotacion>{" "}
            En otras redes, buena parte del rendimiento es emisión, y quien no participa ve cómo su parte se
            diluye. Aquí no pasa.
          </p>
          <p>
            <SimboloEstudio tipo="flecha" color="azul" margen giro={40} semilla={5} animar={false} />
            Con números: 10 BNB al 1,63 % son 0,163 BNB en un año, unos 69 € al precio de hoy. Pero si el precio cae un 20 %,
            como en el último mes, pierdes en el precio más de lo que cobras en diez años. Para retirarlo hay una
            espera de 7 días. Si cambias de validador, la espera no se aplica y la comisión es del 0,002 %.
          </p>
        </div>
        <Postit color="coral" giro={1.5}>
          <SimboloEstudio tipo="exclamacion" color="coral" className="postit-esquina" retraso={400} />
          <div className="postit-titulo">«Hasta» es la palabra importante</div>
          <div className="postit-cuerpo">
            <p>El 1,63 % es lo que paga el validador más generoso ese día. Cada uno cobra su comisión y su rendimiento
            cambia con la actividad de la red: si se usa menos, se paga menos.</p>
          </div>
        </Postit>
        <p className="gbc-fuente">
          Rendimiento, validadores y BNB en staking: bnbchain.org, página de staking, 19 de diciembre de 2026.
          Espera y comisión por cambiar de validador: documentación oficial de la red. El ejemplo es nuestro.
        </p>
      </GuiaSeccion>

      {/* ── 6 ── */}
      <GuiaSeccion
        id="espana"
        n={6}
        color="amarillo"
        rotulo="Desde España"
        titulo="Qué pasa con tus BNB ahora que Binance cierra en España"
        enUnaLinea="Binance cierra las cuentas españolas el 31 de diciembre de 2026 y ya cobra al menos 10 USDC al mes; BNB sigue viva en su red y en otras plataformas."
      >
        <div className="gbc-body">
          <p>
            Desde el 1 de julio de 2026, ninguna empresa puede ofrecer servicios de criptomonedas en la Unión
            Europea sin la licencia que exige la norma <Termino slug="mica">MiCA</Termino>. Binance la pidió en Grecia
            y retiró la solicitud el 24 de junio. Dijo que la buscaría en otro país, y a diciembre no lo ha
            concretado.
          </p>
          <p>
            Para sus clientes de España ha llegado por fases. Primero, nada de ingresar ni comprar: solo vender y
            retirar. El 7 de noviembre, un portavoz confirmó a CoinDesk que las cuentas afectadas{" "}
            <Anotacion tipo="circle" junta retraso={200}>se cierran el 31 de diciembre de 2026</Anotacion>.
          </p>
        </div>

        <GuiaCaptura archivo="/capturas/bnb/coindesk-binance-cierra-cuentas-espana.webp">
          La noticia de CoinDesk del 7 de noviembre: Binance pide a sus clientes de España, Francia y Polonia que
          saquen sus criptomonedas antes de que empiece a cobrar y de cerrar las cuentas a fin de año.
        </GuiaCaptura>

        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            <strong>Y desde el 29 de noviembre cobra por quedarse.</strong> El 0,025 % del saldo cada mes, con un
            mínimo de 10 USDC, según los correos que publicó la prensa.{" "}
            <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>En un saldo pequeño, el mínimo se lo come todo.</Anotacion> Con 300 € dentro, el 0,025 %
            serían 8 céntimos, pero pagas 10 USDC, unos 9,40 €: un 3 % al mes. Quien tenga menos que la comisión, lo
            pierde entero.
          </p>
          <p>¿Qué significa esto para la moneda? Tres cosas.</p>
          <ul>
            <li><strong>BNB no desaparece.</strong> <Anotacion tipo="underline" color="var(--lila)" grosor={2} retraso={200}>La moneda vive en BNB Chain, que no es una empresa ni necesita licencia.</Anotacion> Puedes tenerla en tu propia <Termino slug="wallet">cartera</Termino> y usarla como siempre.</li>
            <li><strong>Pierde su primera vida.</strong> Sin cuenta en Binance no hay descuentos ni repartos. <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} animar={false}>Para un residente en España, BNB es solo el gas de una red.</Anotacion></li>
            <li><strong>Se sigue comprando con euros.</strong> El 19 de diciembre la tenían Kraken, Bitvavo, Bitstamp y Bit2Me, todas con licencia. O se cambia por otra moneda en un <Termino slug="dex">exchange descentralizado</Termino>.</li>
          </ul>
        </div>

        <PanelDatos
          color="lila"
          icono={<Footprints size={20} strokeWidth={2.6} />}
          rotulo="Si aún tienes saldo en Binance"
          titulo="Antes del 31 de diciembre, en cinco pasos"
        >
          <ol className="bnb-fichas gbc-pasteles">
            {PASOS.map((p, i) => (
              <li key={p.titulo}>
                <span aria-hidden="true">{i + 1}</span>
                <h3>{p.titulo}</h3>
                <p>{p.texto}</p>
              </li>
            ))}
          </ol>
        </PanelDatos>

        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            Es un buen ejemplo de por qué la <Termino slug="autocustodia">autocustodia</Termino> no es una manía de
            puristas. <Anotacion tipo="underline" color="var(--menta)" grosor={2} retraso={300}>Quien tenía sus BNB en una cartera propia no ha tenido que hacer nada.</Anotacion> Quien
            los tenía en el exchange ha recibido un plazo y una factura.
          </p>
          <p>
            <strong>Y Hacienda.</strong> Tributa como cualquier otra criptomoneda. Lo que cambia en 2026 es qué
            operaciones vas a hacer este mes:
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Lo que haces</th><th>Lo que ve Hacienda</th></tr></thead>
            <tbody>
              <tr><td><strong>Sacas tus BNB de Binance a tu cartera</strong></td><td>Nada: siguen siendo tuyos. Guarda lo que te costaron</td></tr>
              <tr><td><strong>Los vendes por euros antes de irte</strong></td><td><Termino slug="ganancia-patrimonial">Ganancia o pérdida</Termino>, calculada con el método <Termino slug="fifo">FIFO</Termino></td></tr>
              <tr><td><strong>Los cambias por otra moneda</strong></td><td>Una <Termino slug="permuta">permuta</Termino>: también es una venta</td></tr>
              <tr><td><strong>Binance convierte el saldo que dejaste</strong></td><td>Lo mismo: una venta o una permuta, aunque no la decidieras tú</td></tr>
              <tr><td><strong>Cobras el staking</strong></td><td><Termino slug="rendimiento-del-capital-mobiliario">Rendimiento del capital mobiliario</Termino>, a su valor en euros del día</td></tr>
              <tr><td><strong>Hay una quema</strong></td><td>Nada: no recibes ni pierdes nada</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">
          Binance: CoinDesk, 7 de noviembre de 2026, con declaraciones de un portavoz y los correos que publicaron
          clientes; no hay comunicado público para España. Mercados en euros: API de cada plataforma, 19 de
          diciembre de 2026. Fiscalidad: el cálculo completo, en la guía de{" "}
          <Link href="/guias/fiscalidad-cripto-espana">fiscalidad de las criptomonedas en España</Link>.
        </p>
        <Postit color="coral" giro={-1.5}>
          <SimboloEstudio tipo="exclamacion" color="coral" className="postit-esquina" retraso={400} />
          <div className="postit-titulo">Haz caso a tu cuenta, no a las redes</div>
          <div className="postit-cuerpo">
            <p>La situación ha cambiado varias veces en pocos meses. Lee el correo que te haya enviado Binance y
            actúa según lo que diga tu cuenta. Lo escrito aquí refleja lo publicado hasta el 19 de diciembre de
            2026.</p>
          </div>
        </Postit>
      </GuiaSeccion>

      {/* ── 7 ── */}
      <GuiaSeccion
        id="historial"
        n={7}
        color="lila"
        rotulo="De dónde viene"
        titulo="La historia de BNB en ocho fechas"
        enUnaLinea="Ninguna otra moneda grande tiene una historia tan pegada a la de una empresa: sus subidas y sus sustos llevan el nombre de Binance."
      >
        <div className="gbc-body">
          <p>
            <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>Ninguna otra moneda grande tiene una historia tan pegada a la de una empresa.</Anotacion> Estas
            son las fechas que explican su precio y sus riesgos.
          </p>
        </div>
        <PanelDatos
          color="amarillo"
          icono={<History size={20} strokeWidth={2.6} />}
          rotulo="De 2017 a 2026"
          titulo="Ocho fechas que mueven BNB"
        >
          <ol className="bnb-fichas gbc-pasteles">
            {HISTORIAL.map((h, i) => (
              <li key={h.cuando}>
                <span aria-hidden="true">{i + 1}</span>
                <small>{h.cuando}</small>
                <h3>{h.titulo}</h3>
                <p>{h.texto}</p>
              </li>
            ))}
          </ol>
        </PanelDatos>
        <GuiaCaptura archivo="/capturas/bnb/coindesk-robo-binance-6340-millones.webp">
          CoinDesk, 30 de octubre de 2026: Binance reserva 6.340 millones de dólares propios para cubrir el robo, y
          congela unos 3.000 millones de lo robado.
        </GuiaCaptura>
        <p className="gbc-fuente">
          Máximo: CoinGecko. Indulto: AP, 23 de octubre de 2025. Robo: CoinDesk; el 12 de noviembre Binance dijo
          haber repuesto todo lo robado. La autoría sigue sin confirmar oficialmente. El resto, de los avisos oficiales y de
          la prensa de cada fecha.
        </p>
      </GuiaSeccion>

      {/* ── 8 ── */}
      <GuiaSeccion
        id="errores"
        n={8}
        color="menta"
        rotulo="El error típico"
        titulo="Los tres errores que más dinero cuestan con BNB"
        enUnaLinea="Enviar por la red equivocada, quedarte sin BNB para el gas y fiarte de una moneda porque vive en BNB Chain: los tres se evitan antes de pulsar."
      >
        <div className="gbc-body">
          <p>
            <strong><Anotacion tipo="underline" error color="var(--coral)" grosor={2.5} iteraciones={1}>Enviarla por la red equivocada.</Anotacion></strong> Como esta red usa las mismas
            direcciones que Ethereum, un envío a la red que no es llega a una dirección que parece la tuya. Las
            plataformas la llaman «BSC» o «BEP20», por su tipo de token, primo del{" "}
            <Termino slug="erc-20">ERC-20</Termino> de Ethereum. Si el destino es un exchange que no admite esa red,
            pueden perderse. <SimboloEstudio tipo="check" color="menta" className="bnb-check" animar={false} />Comprueba la red en los dos extremos.
          </p>
          <p>
            <strong><Anotacion tipo="underline" error color="var(--coral)" grosor={2.5} iteraciones={1} retraso={250}>Quedarte sin BNB para el gas.</Anotacion></strong> <Anotacion tipo="underline" color="var(--lila)" grosor={2} animar={false}>En BNB Chain, toda operación se paga en BNB.</Anotacion> Puedes
            tener mil dólares en USDT y no poder moverlos por no tener unas centésimas de céntimo en BNB.{" "}
            <SimboloEstudio tipo="check" color="menta" className="bnb-check" semilla={4} animar={false} />Deja siempre un poco.
          </p>
          <p>
            <strong><Anotacion tipo="underline" error color="var(--coral)" grosor={2.5} iteraciones={1} retraso={500}>Fiarte de una moneda porque «está en BNB Chain».</Anotacion></strong> Crear una moneda en esta
            red cuesta céntimos. Por eso es terreno favorito de los proyectos que nacen para vaciar el bolsillo de
            quien entra: los <Termino slug="pump-and-dump">inflados y abandonados</Termino>. Que algo funcione sobre BNB
            Chain no dice nada de quién lo ha creado.
          </p>
        </div>
        <Postit color="amarillo" giro={-2}>
          <SimboloEstudio tipo="asterisco" color="cielo" className="postit-esquina" retraso={400} />
          <div className="postit-titulo">Lo que pagas de verdad no es la red</div>
          <div className="postit-cuerpo">
            <p>Es la tarifa fija de la plataforma por retirar. Bitvavo cobra 0,00094 BNB, unos 40 céntimos:{" "}
            <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} animar={false}>casi mil veces lo que cuesta el envío en la red</Anotacion>. Mira esa cifra antes de elegir
            dónde comprar.</p>
          </div>
        </Postit>
      </GuiaSeccion>

      {/* ── 9 ── */}
      <GuiaSeccion
        id="riesgos"
        n={9}
        color="coral"
        rotulo="Lo que puede salir mal"
        titulo="Los riesgos de invertir en BNB"
        enUnaLinea="BNB vale un 67 % menos que en octubre de 2025 y depende de una empresa que ha salido de la UE y sufrió en 2026 el mayor robo de la historia."
      >
        <div className="gbc-body">
          <Llave color="azul" semilla={9}>
          <ul>
            <li><strong>El precio.</strong> BNB marcó su <Termino slug="ath">máximo histórico</Termino>, 1.369,99 dólares, el 13 de octubre de 2025. El 19 de diciembre de 2026 valía 454,55: <Anotacion tipo="circle" junta animar={false}>un 67 % menos</Anotacion>. En el último año ha perdido un 47 %, y su <Termino slug="volatilidad">volatilidad</Termino> sigue siendo alta.</li>
            <li><strong>Depende de una empresa.</strong> Ninguna otra moneda de este tamaño está tan ligada a una compañía. <Anotacion tipo="underline" color="var(--coral)" grosor={2} retraso={200}>Lo que le pase a Binance con un regulador se nota en el precio de BNB.</Anotacion></li>
            <li><strong>El exchange puede caer.</strong> El 29 de octubre de 2026 robaron a Binance unos 6.340 millones de dólares, <Anotacion tipo="underline" color="var(--coral)" grosor={2} animar={false}>el mayor robo de criptomonedas de la historia</Anotacion>. Lo cubrió con su dinero; el siguiente golpe quizá no se pueda cubrir.</li>
            <li><strong>La regulación ya ha golpeado.</strong> <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={400}>La salida de la Unión Europea no es una hipótesis: ha ocurrido.</Anotacion> Nada impide que se repita en otros mercados.</li>
            <li><strong>La red está concentrada.</strong> 45 validadores activos. Eficaz, y un punto de presión: pueden parar la red, como en 2022.</li>
            <li><strong>Su <Termino slug="bridge">puente</Termino> ya falló.</strong> El robo de 2022 creó 2 millones de monedas de la nada. Se contuvo, pero demostró que podía pasar.</li>
            <li><strong>La quema no sostiene el precio.</strong> En 2026 se destruyó el 4,5 % de las monedas y el precio cayó a menos de la mitad.</li>
          </ul>
          </Llave>
        </div>
        <p className="gbc-fuente">Precio y máximo: CoinGecko, 19 de diciembre de 2026.</p>
        <DisclaimerRiesgo variante="general" />
      </GuiaSeccion>

      {/* ── 10 ── */}
      <GuiaSeccion
        id="preguntas"
        n={10}
        color="cielo"
        rotulo="Dudas sueltas"
        titulo="Preguntas frecuentes sobre BNB"
      >
        <div className="gbc-body bnb-preguntas">
          <h3>¿BNB es lo mismo que Binance?</h3>
          <p>
            No. Binance es la empresa y el exchange. BNB es una moneda que vive en su propia red, BNB Chain. Binance
            la creó y la sigue impulsando, pero la red funciona aunque no tengas cuenta en el exchange.
          </p>
          <h3>¿Qué pasa con mis BNB si Binance cierra mi cuenta?</h3>
          <p>
            Si los sacas antes a tu cartera o a otra plataforma, nada: siguen siendo tuyos. Si los dejas dentro,
            Binance cobra una comisión mensual desde el 29 de noviembre y, tras el cierre, trata el saldo como
            inactivo y puede convertirlo o traspasarlo.
          </p>
          <h3>¿Dónde comprar BNB en España sin Binance?</h3>
          <p>
            El 19 de diciembre de 2026 tenían BNB con euros Kraken, Bitvavo, Bitstamp y Bit2Me, todas con licencia
            MiCA. Antes de elegir, compara la comisión de compra y la de retirada.
          </p>
          <h3>¿Cuántos BNB hay y cuántos quedarán?</h3>
          <p>
            Unos 131,5 millones. Las quemas trimestrales siguen hasta dejar 100 millones. Al precio de hoy, eso
            llegaría en algo más de cuatro años.
          </p>
          <h3>¿Se puede minar BNB?</h3>
          <p>
            No. Todas las monedas existen desde 2017. La red la mantienen validadores que ponen las suyas como fianza, y cobran
            con las comisiones de los usuarios.
          </p>
          <h3>¿BNB Chain y BSC son lo mismo?</h3>
          <p>
            Sí, en la práctica. BSC, o BNB Smart Chain, es la red principal de BNB Chain, la de los contratos
            inteligentes. Cuando una plataforma te pide elegir red para enviar BNB, «BSC» y «BEP20» se refieren a ella.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── Anuncio final ── */}
      <GuiaAnuncio producto="cursos" estado={d.estado} />

      {/* ── QUIZ ── */}
      <section id="quiz" className="gbc-section">
        <div className="gbc-gc">
          <h2 className="sr-only">Comprueba lo que sabes de BNB</h2>
          {d.isRegistered ? <GuideBnbQuiz /> : <GuideQuizCuenta slug={SLUG} />}
        </div>
      </section>

      <GuiaFinal slug={SLUG}>
        <GuideInteractions {...d.interacciones} />
      </GuiaFinal>

      <Footer />
    </div>
  );
}
