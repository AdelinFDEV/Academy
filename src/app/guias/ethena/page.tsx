import type { Metadata } from "next";
import { Coins } from "lucide-react";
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
import GuideEthenaCobertura from "./GuideEthenaCobertura";
import GuideEthenaQuiz from "./GuideEthenaQuiz";
import "./ethena.css";

/**
 * Guía «Qué es Ethena» (14-11-2026; revisada a fondo el 20-12-2026).
 * Consulta objetivo: «qué es ethena».
 *
 * Lo que tiene y los primeros resultados no: la cobertura explicada con un
 * ejemplo en números y un simulador (precio y funding), la composición real
 * del respaldo a 20-12-2026 (casi el 95 % en efectivo, no en cobertura), los
 * días que aguantaría el fondo de reserva con funding negativo, y el dictamen
 * de ESMA del 8-10-2026 con lo que supone para quien vive en España.
 *
 * Al revisarla: oferta de USDe y composición del respaldo (DefiLlama y panel
 * de transparencia de Ethena), fondo de reserva, rendimiento de sUSDe, precio
 * de ENA, estado del fee switch y el plazo del dictamen de ESMA. Los dos
 * datos del simulador viven en GuideEthenaCobertura.tsx. El respaldo se lee
 * en la API pública del panel (app.ethena.fi/api/positions/current/collateral).
 * Datos y fuentes: informes/guia-ethena-hoja-de-datos.md.
 */
export const metadata: Metadata = {
  alternates: { canonical: "/guias/ethena" },
  title: "Qué es Ethena (ENA) y cómo funciona USDe",
  description:
    "Qué es Ethena y cómo sostiene USDe su dólar: la cobertura con números, de dónde sale el rendimiento, qué pasó en 2025 y si puedes usarlo desde España.",
  openGraph: {
    title: "Qué es Ethena (ENA): USDe, sUSDe y su cobertura, explicados con números",
    description:
      "Un simulador de la cobertura, el respaldo real de USDe a diciembre de 2026, el fondo de reserva, el episodio de Binance y lo que dicen BaFin y ESMA. Con quiz.",
    type: "article",
  },
};

const SLUG = "ethena";

const SECCIONES = [
  { id: "que-es", label: "Qué es" },
  { id: "cobertura", label: "La cobertura" },
  { id: "rendimiento", label: "El rendimiento" },
  { id: "respaldo", label: "El respaldo hoy" },
  { id: "binance", label: "Octubre de 2025" },
  { id: "ena", label: "El token ENA" },
  { id: "espana", label: "Desde España" },
  { id: "riesgos", label: "Riesgos" },
  { id: "preguntas", label: "Preguntas" },
  { id: "quiz", label: "Quiz" },
];

const TOKENS = [
  { tipo: "El dólar", nombre: "USDe", texto: "La moneda estable de Ethena. Aspira a valer 1 dólar. Tenerla no paga nada: es la base de todo lo demás." },
  { tipo: "El dólar que rinde", nombre: "sUSDe", texto: "USDe depositado en el contrato de Ethena. Su valor en USDe sube a medida que entra el rendimiento del protocolo." },
  { tipo: "El token del proyecto", nombre: "ENA", texto: "Sirve para votar las decisiones del protocolo. Su precio sube y baja como el de cualquier criptomoneda." },
];

export default async function EthenaPage() {
  const d = await datosDeGuia(SLUG);

  return (
    <div className="gbc-wrap">
      <GuideBreadcrumbJsonLd slug={SLUG} />
      <SiteNav {...d.nav} />

      <GuiaIndice slug={SLUG} secciones={SECCIONES} />

      <header className="gbc-hero">
        <h1 className="gbc-hero-title">
          Qué es Ethena (ENA)<br />
          <span className="gbc-hero-gold">y cómo sostiene USDe su dólar sin tener dólares</span>
        </h1>
        <p className="gbc-respuesta">
          <SimboloEstudio tipo="estrella" margen className="gbc-respuesta-estrella" retraso={200} />
          <strong><Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>Ethena es un protocolo que emite USDe, un dólar sintético que no se respalda con dólares en un
          banco.</Anotacion></strong> Se respalda con criptomonedas compradas al contado y <Anotacion tipo="underline" color="var(--azul)" grosor={2} retraso={1300}>una apuesta a la baja del mismo
          tamaño</Anotacion>, de modo que si el precio sube o baja, una cosa compensa a la otra. Y, cada vez más, con otras
          stablecoins: en diciembre de 2026 son casi el 95 % del respaldo. Lo que cobra esa apuesta, y lo que rinde el efectivo
          que guarda, es el rendimiento que reparte. Si vives en la Unión Europea, USDe no
          tiene un emisor autorizado y Ethena no te ofrece el depósito que cobra ese rendimiento.
        </p>
        <p className="gbc-revisado">Revisada el <strong>20 de diciembre de 2026</strong> · Datos del panel de transparencia de Ethena y de DefiLlama</p>
      </header>

      {/* ── 1 ── */}
      <GuiaSeccion
        id="que-es"
        n={1}
        color="cielo"
        rotulo="Lo básico"
        titulo="Qué es Ethena, en una frase y en tres tokens"
        enUnaLinea="Ethena emite USDe, un dólar sintético; quien lo deposita recibe sUSDe, que rinde, y ENA sirve para votar."
      >
          <div className="gbc-body">
            <p>
              Ethena es un proyecto de <Termino slug="defi">finanzas descentralizadas</Termino> que fabrica
              dólares digitales. Su producto se llama USDe. Como cualquier{" "}
              <Termino slug="stablecoin">stablecoin</Termino>, aspira a valer siempre 1 dólar. La diferencia está
              en qué hay detrás.
            </p>
            <p>
              USDT o USDC guardan dólares, o deuda pública, en cuentas de bancos y gestoras. Ethena no. Guarda
              criptomonedas y las protege de su propia caída con una posición en{" "}
              <Termino slug="futuros">futuros</Termino>. Por eso Ethena prefiere llamarlo <Anotacion tipo="underline" color="var(--azul)" grosor={2} retraso={300}>«dólar sintético»</Anotacion>: su
              valor no sale de un depósito, sale de una operación financiera.
            </p>
            <p>
              El proyecto lo fundó Guy Young en 2023 y USDe empezó a circular a principios de 2024. A 20 de
              diciembre de 2026 había unos 4.830 millones de USDe en circulación, según el panel de Ethena. Llegó a haber
              14.800 millones el 4 de octubre de 2025. Alrededor de USDe hay tres tokens, y conviene no
              confundirlos:
            </p>
          </div>
          <PanelDatos
            color="cielo"
            icono={<Coins size={20} strokeWidth={2.6} />}
            rotulo="Alrededor de USDe"
            titulo="Los tres tokens de Ethena"
          >
            <ul className="ena-tokens gbc-pasteles">
              {TOKENS.map((t) => (
                <li key={t.nombre}>
                  {t.nombre === "sUSDe" && <SimboloEstudio tipo="estrella" className="ena-token-estrella" semilla={8} retraso={300} />}
                  <span className="ena-token-tipo">{t.tipo}</span>
                  <strong>{t.nombre}</strong>
                  <p>{t.texto}</p>
                </li>
              ))}
            </ul>
          </PanelDatos>
      </GuiaSeccion>

      {/* ── 2 ── */}
      <GuiaSeccion
        id="cobertura"
        n={2}
        color="lila"
        rotulo="Cómo funciona"
        titulo="Cómo funciona USDe: la cobertura delta neutral, con números"
        enUnaLinea="Ethena compra criptomonedas y abre una apuesta a la baja del mismo tamaño: si el precio se mueve, una pata compensa a la otra."
      >
          <div className="gbc-body">
            <p>
              <Anotacion tipo="bracket" lados="left" color="var(--azul)" relleno={[2, 6, 2, 6]} iteraciones={1}>
                La idea se llama <Termino slug="delta-neutral">delta neutral</Termino>: tener un activo y, a la vez,
                una apuesta contraria del mismo tamaño. Lo que gana una parte lo pierde la otra, y el conjunto deja de
                moverse con el precio: es una <Termino slug="cobertura">cobertura</Termino> completa.
              </Anotacion>
            </p>
            <p>
              Ethena compra ETH o BTC al <Termino slug="spot">contado</Termino> y abre una{" "}
              <Termino slug="long-short">posición corta</Termino> del mismo tamaño en un{" "}
              <Termino slug="contrato-perpetuo">contrato perpetuo</Termino>, un futuro sin fecha de vencimiento.
              Míralo con números. Alguien entrega 3.000 dólares en otra stablecoin para acuñar USDe (crear monedas
              nuevas a cambio de ese depósito), y ETH vale 3.000 dólares:
            </p>
          </div>

          <div className="ena-ejemplo">
            <div>
              <p className="ena-ejemplo-cab">Día 1 · ETH a 3.000 $</p>
              <dl>
                <dt>1 ETH al contado</dt><dd>3.000 $</dd>
                <dt>Corto de 1 ETH</dt><dd>0 $</dd>
                <dt>Respaldo</dt><dd className="es-total">3.000 $</dd>
              </dl>
            </div>
            <div>
              <p className="ena-ejemplo-cab">ETH cae un 20 %</p>
              <dl>
                <dt>1 ETH al contado</dt><dd>2.400 $</dd>
                <dt>Corto de 1 ETH</dt><dd>+600 $</dd>
                <dt>Respaldo</dt><dd className="es-total">3.000 $</dd>
              </dl>
            </div>
            <div>
              <p className="ena-ejemplo-cab">ETH sube un 50 %</p>
              <dl>
                <dt>1 ETH al contado</dt><dd>4.500 $</dd>
                <dt>Corto de 1 ETH</dt><dd>−1.500 $</dd>
                <dt>Respaldo</dt><dd className="es-total">3.000 $</dd>
              </dl>
            </div>
          </div>

          <div className="gbc-body" style={{ marginTop: 24 }}>
            <p>
              Con esos 3.000 dólares de respaldo, Ethena emite 3.000 USDe. <Anotacion tipo="underline" color="var(--lila)" grosor={2} retraso={300}>Pase lo que pase con ETH, el respaldo
              sigue valiendo lo mismo.</Anotacion> Prueba tú con cualquier movimiento:<SimboloEstudio tipo="flecha" color="cielo" giro={20} className="ena-flecha-simulador" retraso={900} />
            </p>
          </div>

          <Practica titulo="¿Qué le pasa al respaldo si el precio o el funding cambian?">
            <GuideEthenaCobertura />
          </Practica>

          <div className="gbc-body" style={{ marginTop: 26 }}>
            <p>
              El ETH no se queda en el <Termino slug="exchange">exchange</Termino>. Ethena lo deja en manos de
              custodios externos, empresas que guardan criptomonedas por cuenta de otros. Ellos lo hacen constar
              como <Termino slug="colateral">colateral</Termino> en Binance, OKX o Bybit sin transferírselo. Así,{" "}
              <Anotacion tipo="underline" color="var(--menta)" animar={false}>si un exchange quiebra, el ETH no está dentro</Anotacion>. <Anotacion tipo="underline" color="var(--coral)" retraso={300}>La posición corta, en cambio, sí vive en ese exchange.</Anotacion>
            </p>
            <p>
              <SimboloEstudio tipo="exclamacion" color="naranja" margen semilla={9} />
              Una precisión que importa: <Anotacion tipo="circle" junta retraso={300}>tú no puedes acuñar USDe</Anotacion>. Solo pueden hacerlo usuarios aprobados, que
              pasan la verificación de identidad (<Termino slug="kyc">KYC</Termino>) de Ethena. Los demás compran
              y venden USDe en el mercado. Son esos usuarios aprobados quienes, al canjear 1 USDe por 1 dólar en
              otras stablecoins, devuelven el precio a su sitio cuando se desvía: compran barato en el mercado y
              canjean a 1 dólar. Es un <Termino slug="arbitraje">arbitraje</Termino>, y solo funciona si ellos
              están activos.
            </p>
          </div>
      </GuiaSeccion>

      {/* ── 3 ── */}
      <GuiaSeccion
        id="rendimiento"
        n={3}
        color="amarillo"
        rotulo="De dónde sale el dinero"
        titulo="De dónde sale el rendimiento de Ethena, y qué pasa si el funding es negativo"
        enUnaLinea="El rendimiento sale del funding, del staking y del efectivo; en diciembre de 2026, sUSDe rinde en torno al 4,7 % anual, sin garantía."
      >
          <div className="gbc-body">
            <p>
              El rendimiento de Ethena tiene tres fuentes. La principal es el{" "}
              <Termino slug="funding-rate">funding rate</Termino>: <Anotacion tipo="underline" color="var(--azul)" grosor={2} retraso={200}>el pago periódico entre quienes apuestan al alza
              y quienes apuestan a la baja en los perpetuos</Anotacion>. Cuando el mercado es optimista, los largos pagan a los
              cortos. Y Ethena está en el lado corto.
            </p>
            <p>
              La segunda es el <Termino slug="staking">staking</Termino>. Cuando el respaldo lleva ETH, Ethena
              puede guardarlo como stETH, una versión de <Termino slug="staking-liquido">staking líquido</Termino>{" "}
              que rinde en torno a un 3-4 % anual, según su documentación. El 20 de diciembre de 2026 esa parte era
              prácticamente nula. La tercera es el efectivo: la parte del respaldo en stablecoins y deuda a corto
              plazo, que rinde aproximadamente lo que paga el Tesoro de Estados Unidos.
            </p>
            <p>
              <Anotacion tipo="underline" color="var(--lila)" grosor={2} animar={false}>Ese rendimiento no llega a quien tiene USDe a secas. Llega a quien lo deposita y recibe sUSDe.</Anotacion> El
              contrato no te ingresa monedas: hace que cada sUSDe valga más USDe con el tiempo. A 16 de diciembre
              de 2026, el rendimiento medio de sUSDe en 30 días era del 4,7 % anual, y en 90 días, del 4,9 %. Desde
              su lanzamiento, la media es del 10,0 %, según Ethena. <Anotacion tipo="underline" color="var(--coral)" retraso={300}>Ninguna de las dos cifras está garantizada</Anotacion>: el rendimiento depende del
              momento del mercado y puede quedarse en cero.
            </p>
          </div>

          <Postit color="amarillo" giro={-2}>
            <SimboloEstudio tipo="exclamacion" color="coral" className="postit-esquina" retraso={400} />
            <div className="postit-titulo">Cuando el funding se vuelve negativo</div>
            <div className="postit-cuerpo">
              <p>
                Si el mercado se pone pesimista, los cortos pagan a los largos. Ethena deja de cobrar y empieza a
                pagar. <Anotacion tipo="underline" color="var(--lila)" grosor={2} animar={false}>Primero lo absorben los otros ingresos. Si no bastan, entra el fondo de reserva</Anotacion>, que existe
                para que esa pérdida no llegue a quien tiene sUSDe: según la documentación, sUSDe solo acumula
                rendimiento positivo o nulo.
              </p>
              <p>
                El fondo de reserva tenía unos 62 millones de dólares el 20 de diciembre de 2026, según el panel
                de transparencia de Ethena. Es un 1,3 % de los USDe en circulación. Y ya no crece: la parte de los
                ingresos que se le destina la fija la gobernanza, y <Anotacion tipo="circle" junta animar={false}>hoy es del 0 %</Anotacion>.
              </p>
            </div>
          </Postit>

          <div className="gbc-body" style={{ marginTop: 24 }}>
            <p>
              ¿Cuánto aguantaría? Usa la pestaña «Si cambia el funding» del simulador. Con la cobertura actual,
              cerca del 5 % del respaldo, y un funding de −10 % anual sostenido, <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>el fondo cubriría unos 940 días
              solo de funding</Anotacion>. En noviembre, con un 20 % cubierto, eran unos 230. Es un cálculo orientativo y conservador: no cuenta lo que rinde el efectivo, que
              compensa parte de la pérdida. Con datos de unos tres años, hasta finales de 2024, Ethena calcula que
              la racha más larga de funding negativo duró 13 días. Que no haya pasado no significa que no pueda
              pasar.
            </p>
          </div>
      </GuiaSeccion>

      {/* ── Anuncio de media guía ── */}
      <GuiaAnuncio producto="portfolio" variante="compacto" estado={d.estado} />

      {/* ── 4 ── */}
      <GuiaSeccion
        id="respaldo"
        n={4}
        color="menta"
        rotulo="Lo que casi nadie cuenta"
        titulo="Qué respalda hoy a USDe: menos cobertura y más efectivo"
        enUnaLinea="Hoy casi el 95 % del respaldo de USDe son otras stablecoins y apenas un 5 % lleva cobertura: se parece más a un dólar de dólares."
      >
          <div className="gbc-body">
            <p>
              La explicación de la cobertura es correcta, pero hoy describe solo una parte de USDe. <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>Cuando el
              funding baja, Ethena traslada respaldo a stablecoins y deuda a corto plazo</Anotacion>, que no necesitan
              cobertura. Así se expone menos a pagar funding. El 20 de diciembre de 2026, el panel de
              transparencia de Ethena mostraba esto:
            </p>
          </div>

          <div className="ena-barra" role="img" aria-label="Respaldo de USDe: 94,9 % efectivo, 1,7 % bitcoin, 3,4 % resto">
            <span className="ena-barra-efectivo" style={{ width: "94.9%" }} />
            <span className="ena-barra-btc" style={{ width: "1.7%" }} />
            <span className="ena-barra-resto" style={{ width: "3.4%" }} />
          </div>
          <ul className="ena-barra-leyenda">
            <li><i className="ena-barra-efectivo" /><Anotacion tipo="circle" junta relleno={[4, 10]} retraso={600}>Efectivo líquido, 94,9 %</Anotacion></li>
            <li><i className="ena-barra-btc" />BTC con cobertura, 1,7 %</li>
            <li><i className="ena-barra-resto" />Acciones <Termino slug="tokenizacion">tokenizadas</Termino>, ETH, BNB, SOL y oro, 3,4 %</li>
          </ul>

          <div className="gbc-tabla-caja">
            <table className="gbc-tabla">
              <thead><tr><th>Dónde está la cobertura</th><th>Parte del respaldo</th></tr></thead>
              <tbody>
                <tr><td><strong>Binance</strong></td><td>5,1 %</td></tr>
                <tr><td><strong>Bybit</strong></td><td>0,9 %</td></tr>
                <tr><td><strong>OKX</strong></td><td>0,9 %</td></tr>
                <tr><td><strong>Deribit y otros</strong></td><td>0,2 %</td></tr>
                <tr><td><strong>Sin asignar a ningún exchange</strong> (sobre todo el efectivo)</td><td>92,9 %</td></tr>
              </tbody>
            </table>
          </div>
          <p className="gbc-fuente">
            <SimboloEstudio tipo="asterisco" color="cielo" className="ena-fuente-asterisco" />
            Fuente: panel de transparencia de Ethena y su API pública, 20 de diciembre de 2026. Respaldo total: 4.837
            millones de dólares; con el fondo de reserva, 4.890. «Efectivo líquido» es la etiqueta de Ethena para
            stablecoins y activos equivalentes.
          </p>
          <GuiaCaptura archivo="/capturas/ethena/panel-transparencia-ethena.webp">
            El panel de transparencia de Ethena el 20 de diciembre de 2026: 4.830 millones de USDe en circulación,
            4.890 millones de respaldo contando el fondo de reserva, un 101,17 % de lo emitido, y USDe a 0,9998
            dólares. La gráfica enseña el pico de 2025 y la caída posterior.
          </GuiaCaptura>

          <div className="gbc-body" style={{ marginTop: 24 }}>
            <p>
              Ese efectivo son stablecoins como USDC, USDT o USDtb. USDtb es otra moneda estable de la propia
              Ethena, respaldada sobre todo por un fondo de deuda del Tesoro estadounidense gestionado por
              BlackRock. El resto incluye pequeñas posiciones en acciones y oro tokenizados. Lectura práctica: a diciembre de 2026, <Anotacion tipo="underline" color="var(--menta)" grosor={2} animar={false}>USDe se
              parece más a una stablecoin respaldada por otras stablecoins que a la máquina de funding de 2024</Anotacion>.
            </p>
            <p>
              En un mes, la parte con cobertura ha bajado de cerca del 20 % a cerca del 5 %. Eso reduce el riesgo de funding negativo y de los
              exchanges. A cambio, el rendimiento se acerca al de un depósito en dólares, y <Anotacion tipo="underline" color="var(--coral)" animar={false}>aparece otro riesgo: el
              de las stablecoins que guarda</Anotacion>.
            </p>
            <p>
              Los números cambian de un mes a otro. Si el funding vuelve a subir, lo previsible es que la cobertura
              vuelva a crecer. Por eso estas cifras llevan fecha: el panel de transparencia de Ethena las publica a
              diario.
            </p>
          </div>
      </GuiaSeccion>

      {/* ── 5 ── */}
      <GuiaSeccion
        id="binance"
        n={5}
        color="cielo"
        rotulo="El día que se torció"
        titulo="Qué pasó con USDe en Binance el 10 de octubre de 2025"
        enUnaLinea="El 10 de octubre de 2025 USDe cayó a 0,65 dólares en Binance durante 40 minutos, aunque el respaldo estaba intacto."
      >
          <div className="gbc-body">
            <p>
              Ese viernes el mercado sufrió la mayor ola de <Termino slug="liquidacion">liquidaciones</Termino> de su
              historia: más de 19.000 millones de dólares, según CoinGlass. Bitcoin y{" "}
              <Link href="/guias/ethereum">Ethereum</Link> cayeron más de un 10 % en cuestión de horas. En el
              mercado al contado de Binance, USDe llegó a cotizar a <Anotacion tipo="box" color="var(--lila)" grosor={2} relleno={[1, 4]} junta retraso={300}>0,65 dólares</Anotacion> entre las 21:36 y las 22:16, hora
              UTC: unos 40 minutos.
            </p>
            <p>
              En otros mercados, como Curve, apenas se apartó del dólar. <Anotacion tipo="underline" color="var(--lila)" grosor={2} animar={false}>El respaldo siguió por encima de lo
              emitido y los canjes funcionaron</Anotacion>, según Ethena y el análisis de 21Shares. <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>El fallo estaba en
              Binance</Anotacion>: valoraba USDe con su propio{" "}
              <Termino slug="libro-de-ordenes">libro de órdenes</Termino>, y no con un precio de referencia externo
              (un <Termino slug="oraculo">oráculo</Termino>). Y ese libro se quedó sin compradores.
            </p>
            <p>
              Ahí está la lección. Mucha gente tenía USDe como garantía para operar con{" "}
              <Termino slug="apalancamiento">apalancamiento</Termino> en Binance. Al hundirse el precio en pantalla,{" "}
              <Anotacion tipo="underline" color="var(--coral)" animar={false}>su garantía «valía» un 35 % menos y sus posiciones se liquidaron</Anotacion>. Binance compensó después a los
              afectados, pero el daño ya estaba hecho.
            </p>
          </div>
          <Postit color="coral" giro={1.5}>
            <SimboloEstudio tipo="exclamacion" color="coral" className="postit-esquina" semilla={4} retraso={400} />
            <div className="postit-titulo">El error típico</div>
            <div className="postit-cuerpo">
              <p>
                <Anotacion tipo="underline" error color="var(--coral)" grosor={2.5} iteraciones={1} retraso={600}>Pensar que «está respaldado» significa «no puede caer».</Anotacion> Un <Termino slug="depeg">depeg</Termino>
                {" "}puede ocurrir en un mercado concreto aunque el respaldo esté intacto, y dura lo justo para
                liquidarte. Si usas una stablecoin como garantía de una operación apalancada, el riesgo no es la
                moneda: es cómo la valora tu exchange en el peor minuto.
              </p>
            </div>
          </Postit>
          <div className="gbc-body" style={{ marginTop: 24 }}>
            <p>
              La confianza tardó más en volver que el precio. La oferta de USDe pasó de 14.700 millones el 1 de
              octubre de 2025 a 9.600 millones a final de mes, y a unos 4.800 millones en diciembre de 2026, según
              DefiLlama.
            </p>
          </div>
      </GuiaSeccion>

      {/* ── 6 ── */}
      <GuiaSeccion
        id="ena"
        n={6}
        color="lila"
        rotulo="El token"
        titulo="Para qué sirve el token ENA de Ethena: votos y un fee switch dormido"
        enUnaLinea="ENA es un token de gobernanza; su recompra con comisiones está aprobada pero dormida hasta que USDe llegue a 7.500 millones."
      >
          <div className="gbc-body">
            <p>
              ENA es el <Anotacion tipo="underline" color="var(--azul)" grosor={2} retraso={200}><Termino slug="token-de-gobernanza">token de gobernanza</Termino></Anotacion> de Ethena: quien lo tiene
              vota las propuestas del protocolo. No es una stablecoin ni da derecho a parte del respaldo de USDe.
              Su precio se mueve libremente.
            </p>
          </div>
          <div className="gbc-tabla-caja">
            <table className="gbc-tabla">
              <thead><tr><th>Dato</th><th>Valor</th></tr></thead>
              <tbody>
                <tr><td><strong>Oferta máxima</strong></td><td>15.000 millones de ENA</td></tr>
                <tr><td><strong><Termino slug="oferta-circulante">En circulación</Termino></strong></td><td>13.594 millones (91 %)</td></tr>
                <tr><td><strong>Precio</strong></td><td>0,126 dólares (unos 0,118 euros)</td></tr>
                <tr><td><strong>Máximo histórico</strong></td><td>1,52 dólares, el 11 de abril de 2024: hoy está un 92 % por debajo</td></tr>
                <tr><td><strong><Termino slug="market-cap">Capitalización</Termino></strong></td><td>Unos 1.700 millones de dólares, puesto 45</td></tr>
              </tbody>
            </table>
          </div>
          <p className="gbc-fuente">Fuente: CoinGecko, 20 de diciembre de 2026.</p>
          <div className="gbc-body" style={{ marginTop: 24 }}>
            <p>
              Durante años, ENA no recibía nada de los ingresos del protocolo. Eso cambia, en teoría, con el
              llamado «fee switch»: un interruptor que desvía comisiones hacia el token. La Fundación Ethena lo
              propuso el 27 de agosto de 2026 y la <Termino slug="gobernanza">gobernanza</Termino> lo aprobó.{" "}
              <Anotacion tipo="underline" color="var(--lila)" grosor={2} animar={false}>Dedica hasta el 95 % de los ingresos netos que recibe la fundación a la{" "}
              <Termino slug="recompra-de-tokens">recompra de ENA</Termino> en el mercado.</Anotacion>
            </p>
            <p>
              <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>Pero está dormido.</Anotacion> Solo se activa cuando la oferta de USDe alcance el primer umbral, fijado
              inicialmente en <Anotacion tipo="box" color="var(--lila)" grosor={2} relleno={[1, 4]} junta animar={false}>7.500 millones de dólares</Anotacion>, según Crypto Briefing a 29 de octubre de 2026. Con unos 4.830
              millones en circulación, faltan más de 2.600. Hasta entonces, no hay recompras.
            </p>
            <p>
              La misma propuesta cambió el calendario de <Termino slug="vesting">vesting</Termino>. Los inversores
              iniciales recibieron de golpe, desde el 5 de octubre de 2026, todos los tokens que aún tenían
              bloqueados, en vez de mes a mes. Tras esa <Termino slug="liberacion-de-tokens">liberación</Termino>,
              solo queda bloqueado en torno al 12 % de la oferta, del equipo, el ecosistema y la fundación, según
              The Block. Aparte está StablecoinX, una empresa que acumula ENA y tiene cerca del 20 % de la oferta
              sujeto a su propio bloqueo pactado.
            </p>
            <p>
              Una novedad de diciembre: el 8 de diciembre de 2026 se anunció que Tether, el emisor de USDT, hará una
              inversión estratégica en Ethena Labs, con opción a comprar hasta el 3 % de los ENA en un año. Su oro
              tokenizado, XAUt, será además la garantía de las operaciones de USDe con oro. No se ha hecho pública la
              cantidad.
            </p>
          </div>
          <GuiaCaptura archivo="/capturas/ethena/tether-inversion-ethena.webp">
            El titular del 8 de diciembre de 2026: ENA sube un 7 % al conocerse el plan de inversión de Tether en
            Ethena. Quien más stablecoins emite en el mundo entra en el proyecto que fabrica dólares sintéticos.
          </GuiaCaptura>
          <div className="gbc-body">
          </div>
      </GuiaSeccion>

      {/* ── 7 ── */}
      <GuiaSeccion
        id="espana"
        n={7}
        color="amarillo"
        rotulo="Desde España"
        titulo="¿Se puede usar Ethena en España? BaFin, MiCA y Hacienda"
        enUnaLinea="Ningún emisor autorizado en la UE respalda USDe, y desde el 8 de enero de 2027 los exchanges con MiCA no deberían ofrecerlo."
      >
          <div className="gbc-body">
            <p>
              <SimboloEstudio tipo="exclamacion" color="naranja" margen semilla={14} />
              Respuesta corta: <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>ningún emisor autorizado en la Unión Europea respalda USDe</Anotacion>, y Ethena no te ofrece
              sUSDe si vives aquí, según su propia documentación. <Anotacion tipo="underline" color="var(--menta)" animar={false}>Tener USDe no es ilegal.</Anotacion> Lo que se está cerrando son las vías reguladas para comprarlo. Así se
              ha llegado hasta aquí:
            </p>
          </div>
          <div className="gbc-tabla-caja">
            <table className="gbc-tabla">
              <thead><tr><th>Cuándo</th><th>Qué pasó</th><th>Qué supone para ti</th></tr></thead>
              <tbody>
                <tr><td><strong>21 de marzo de 2025</strong></td><td>El supervisor alemán, BaFin, prohíbe a Ethena GmbH ofrecer USDe y le ordena congelar sus reservas, por deficiencias graves frente a <Termino slug="mica">MiCA</Termino></td><td>La filial europea que buscaba la licencia queda paralizada</td></tr>
                <tr><td><strong>Abril de 2025</strong></td><td>Ethena GmbH retira su solicitud de autorización el día 3 y BaFin le ordena liquidar su emisión de USDe</td><td>No habrá un USDe autorizado en la UE por esa vía</td></tr>
                <tr><td><strong>Junio de 2025</strong></td><td>Plan de canje de 42 días, hasta el 6 de agosto; los usuarios alemanes ya habían pasado a Ethena BVI, en las Islas Vírgenes Británicas</td><td>El emisor de USDe queda fuera de la UE</td></tr>
                <tr><td><strong>8 de octubre de 2026</strong></td><td>ESMA, el supervisor europeo de mercados, pide que los proveedores autorizados con MiCA dejen de dar servicios con stablecoins que no cumplen MiCA a clientes de la UE</td><td>Tres meses como máximo para resolver lo que ya tengan sus clientes: <Anotacion tipo="circle" junta relleno={[4, 8]} animar={false}>hasta el 8 de enero de 2027</Anotacion></td></tr>
              </tbody>
            </table>
          </div>
          <p className="gbc-fuente">
            Fuentes: comunicados de BaFin de 2025, recogidos por The Block y Ledger Insights. Dictamen de ESMA del
            8 de octubre de 2026. Términos de USDe y documentación de staking de Ethena, consultados el 20 de
            diciembre de 2026.
          </p>
          <GuiaCaptura archivo="/capturas/ethena/esma-stablecoins-no-autorizadas.webp">
            El comunicado de ESMA del 8 de octubre de 2026: los proveedores autorizados con MiCA deben dejar de dar
            servicios con stablecoins que no cumplen MiCA a clientes de la UE, con todas las operaciones resueltas
            antes del 8 de enero de 2027.
          </GuiaCaptura>
          <div className="gbc-body" style={{ marginTop: 24 }}>
            <p>
              Qué significa en la práctica, si vives en España. ESMA no nombra ninguna moneda: cada supervisor y
              cada plataforma deciden cuáles entran en ese grupo. Todo apunta a que USDe está dentro, porque BaFin
              lo trató como una stablecoin sujeta a MiCA y ya no hay emisor autorizado en la UE que lo respalde. Si
              es así, un exchange autorizado con MiCA no debería dejarte comprar USDe ni aumentar lo que tienes.
              Durante el periodo de salida, solo puede ayudarte a venderlo, convertirlo, retirarlo o seguir
              guardándolo. Fuera de esos exchanges, en una{" "}
              <Termino slug="wallet">cartera</Termino> propia, puedes seguir teniéndolo. Lo haces <Anotacion tipo="underline" color="var(--coral)" retraso={300}>sin las
              protecciones de MiCA y sin un emisor al que reclamar en Europa</Anotacion>.
            </p>
            <p>
              El token ENA es otra cosa. No es una stablecoin, así que el dictamen de ESMA no le afecta: que
              puedas comprarlo depende de cada plataforma. Para saber si una plataforma está autorizada en España,
              consulta los registros de la CNMV, el supervisor español.
            </p>
            <p>
              Con Hacienda no hay atajo. <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} animar={false}>Cambiar USDe por otra criptomoneda, o por euros, es una operación que se
              declara</Anotacion>, con su ganancia o su pérdida en euros. Además, aunque valga 1 dólar, el euro también se
              mueve: puedes ganar o perder solo por el tipo de cambio. Hacienda no se ha pronunciado en concreto
              sobre sUSDe, así que guarda cada depósito y cada retirada con su fecha y su valor en euros. El
              método está en la guía de{" "}
              <Link href="/guias/fiscalidad-cripto-espana"> fiscalidad de las criptomonedas en España</Link>.
            </p>
          </div>
      </GuiaSeccion>

      {/* ── 8 ── */}
      <GuiaSeccion
        id="riesgos"
        n={8}
        color="coral"
        rotulo="Lo que puede salir mal"
        titulo="¿Es seguro USDe? Los riesgos de Ethena, sin maquillaje"
        enUnaLinea="Funding negativo, exchanges, custodios y las stablecoins que guarda: el respaldo reparte los riesgos, no los elimina."
      >
          <div className="gbc-body">
            <Llave color="coral">
            <ul>
              <li><strong>Funding negativo prolongado.</strong> Si dura meses, el fondo de reserva, de unos 62 millones, se agota. Después, la pérdida la soporta el respaldo.</li>
              <li><strong>Riesgo de contraparte.</strong> La cobertura vive en exchanges como Binance, OKX o Bybit. Si uno quiebra o congela cuentas, la posición corta puede perderse, aunque el ETH esté con un custodio. Es el <Termino slug="riesgo-de-contraparte">riesgo de contraparte</Termino>, y Ethena lo reparte, no lo elimina.</li>
              <li><strong>Custodia.</strong> El colateral está con custodios externos. Ethena confía en ellos, y tú confías en Ethena.</li>
              <li><strong>Las stablecoins que guarda.</strong> Con casi el 95 % del respaldo en efectivo líquido, <Anotacion tipo="underline" color="var(--coral)" retraso={300}>un problema en esas stablecoins es ya un problema de USDe</Anotacion>.</li>
              <li><strong>Depeg en un mercado concreto.</strong> Octubre de 2025 lo demostró: el precio puede hundirse en un exchange durante minutos, y como garantía de una operación apalancada eso basta para perderlo todo.</li>
              <li><strong>Canje solo para unos pocos.</strong> Tú no puedes canjear USDe directamente: dependes de que otros lo compren a 1 dólar.</li>
              <li><strong>Regulación.</strong> Sin un emisor autorizado en la UE, lo previsible es que las vías reguladas para comprarlo aquí sigan cerrándose.</li>
              <li><strong>El token ENA.</strong> Ha perdido un 92 % desde su máximo, y el fee switch puede no activarse nunca si USDe no vuelve a crecer.</li>
              <li><strong><Termino slug="smart-contract">Contratos inteligentes</Termino>.</strong> Un fallo en el código de USDe o sUSDe afectaría a todo lo depositado.</li>
            </ul>
            </Llave>
          </div>
          <DisclaimerRiesgo variante="general" />
      </GuiaSeccion>

      {/* ── 9 ── */}
      <GuiaSeccion
        id="preguntas"
        n={9}
        color="menta"
        rotulo="Dudas sueltas"
        titulo="Preguntas frecuentes sobre Ethena"
      >
        <div className="gbc-body ena-preguntas">
          <h3>¿Qué diferencia hay entre Ethena, USDe y ENA?</h3>
          <p>Ethena es el protocolo; USDe, su dólar sintético; sUSDe, el USDe depositado que rinde; y ENA, el token con el que se vota.</p>
          <h3>¿USDe es una stablecoin como USDT?</h3>
          <p>No del todo. USDT guarda dólares y deuda pública; USDe nació respaldado por criptomonedas con cobertura. Hoy, casi el 95 % de su respaldo son otras stablecoins.</p>
          <h3>¿Cuánto rinde sUSDe?</h3>
          <p>En torno a un 4,7 % anual de media en los 30 días previos al 16 de diciembre de 2026. Cambia con el mercado y no está garantizado.</p>
          <h3>¿Puedo comprar USDe en España?</h3>
          <p>No hay emisor autorizado en la UE, y desde el 8 de enero de 2027 los exchanges con MiCA no deberían dejarte comprarlo. Tenerlo en tu cartera no es ilegal.</p>
          <h3>¿USDe puede perder el dólar?</h3>
          <p>Ya pasó en un mercado: el 10 de octubre de 2025 cotizó a 0,65 dólares en Binance durante unos 40 minutos, aunque el respaldo estaba intacto.</p>
          <h3>¿Qué es el fee switch de ENA?</h3>
          <p>Un mecanismo aprobado en 2026 para recomprar ENA con hasta el 95 % de los ingresos de la fundación. Solo se activa cuando USDe supere 7.500 millones.</p>
        </div>
      </GuiaSeccion>

      {/* ── Anuncio final ── */}
      <GuiaAnuncio producto="cursos" estado={d.estado} />

      {/* ── QUIZ ── */}
      <section id="quiz" className="gbc-section">
        <div className="gbc-gc">
          <h2 className="sr-only">Comprueba lo que sabes de Ethena</h2>
          {d.isRegistered ? <GuideEthenaQuiz /> : <GuideQuizCuenta slug={SLUG} />}
        </div>
      </section>

      <GuiaFinal slug={SLUG}>
        <GuideInteractions {...d.interacciones} />
      </GuiaFinal>

      <Footer />
    </div>
  );
}
