import Link from "next/link";
import Footer from "@/components/Footer";
import SiteNav from "@/components/SiteNav";
import GuiaIndice from "@/components/GuiaIndice";
import GuiaAnuncio from "@/components/GuiaAnuncio";
import GuideInteractions from "@/components/GuideInteractions";
import { metadatosGuia } from "@/lib/redes";
import GuideBreadcrumbJsonLd from "@/components/GuideBreadcrumbJsonLd";
import GuiaFinal from "@/components/GuiaFinal";
import GuideQuizCuenta from "@/components/GuideQuizCuenta";
import DisclaimerRiesgo from "@/components/DisclaimerRiesgo";
import Termino from "@/components/Termino";
import GuiaSeccion from "@/components/guias/GuiaSeccion";
import GuiaCaptura from "@/components/guias/GuiaCaptura";
import GuiaNota from "@/components/guias/GuiaNota";
import { datosDeGuia } from "@/lib/guiaDatos";
import GuideFiscalFifo from "./GuideFiscalFifo";
import GuideFiscalCalc from "./GuideFiscalCalc";
import GuideFiscalObligado from "./GuideFiscalObligado";
import GuideFiscalQuiz from "./GuideFiscalQuiz";
import "./fiscalidad-cripto-espana.css";

/**
 * Guía «Cómo declarar criptomonedas en España». Rehecha el 28-12-2026 a partir
 * de las búsquedas reales (scripts/busquedas-guias.json). Consulta objetivo:
 * «cómo declarar criptomonedas».
 *
 * De dónde sale cada dato: la hoja de 142 datos con su fuente oficial en
 * informes/revision-curso-fiscalidad-cripto-espana.md, punto 4. Tres niveles
 * que no se mezclan nunca: lo que dice la ley, lo que ha contestado Hacienda
 * (criterio de la DGT) y lo que nadie ha resuelto.
 *
 * LO QUE CADUCA:
 *  · Marzo de 2027: fechas de la Renta 2026 y números de casilla (orden del
 *    Ministerio). Hoy son los de la Renta 2025.
 *  · DAC8: el Estado no la ha incorporado; la ley puede llegar en 2027.
 *  · Interés de demora (4,0625 % en 2026), límites del artículo 96 y mínimos
 *    y rebajas de Patrimonio: cada año.
 *  · Recompra de criptomonedas: sin consulta publicada a 30-11-2026.
 */
export const metadata = metadatosGuia("fiscalidad-cripto-espana", {
  alternates: { canonical: "/guias/fiscalidad-cripto-espana" },
  title: "Cómo declarar criptomonedas en España en 2027",
  description:
    "Cómo declarar criptomonedas en España: si te toca aunque no hayas vendido, desde cuánto, qué casillas usar, cuánto se paga y qué pasa si no lo haces.",
  openGraph: {
    title: "Cómo declarar criptomonedas en España, paso a paso",
    description:
      "Quién tiene que declarar, cómo se calcula la ganancia, en qué casillas va, cuánto se paga y cuándo toca el modelo 721. Con tres calculadoras y un quiz.",
    type: "article",
  },
});

const SLUG = "fiscalidad-cripto-espana";

const SECCIONES = [
  { id: "que-tributa", label: "Qué se declara" },
  { id: "desde-cuanto", label: "Desde cuánto" },
  { id: "fifo", label: "Calcular la ganancia" },
  { id: "como-declarar", label: "Paso a paso" },
  { id: "escala", label: "Cuánto se paga" },
  { id: "rentas", label: "Staking y airdrops" },
  { id: "perdidas", label: "Pérdidas" },
  { id: "modelo-721", label: "Modelo 721" },
  { id: "patrimonio", label: "Patrimonio" },
  { id: "hacienda-lo-sabe", label: "Qué sabe Hacienda" },
  { id: "no-declarar", label: "Si no declaras" },
  { id: "preguntas", label: "Preguntas" },
  { id: "quiz", label: "Quiz" },
];

const OPERACIONES: { que: string; si: boolean; porque: React.ReactNode }[] = [
  { que: "Comprar criptomonedas con euros", si: false, porque: "Todavía no has ganado ni perdido. Guarda el precio: lo necesitarás al vender." },
  { que: "Guardarlas, aunque suban mucho", si: false, porque: "Lo que has ganado «en papel» no se declara en la Renta." },
  { que: "Pasarlas a otro monedero tuyo", si: false, porque: "Siguen siendo tuyas. Apunta el envío, para que no parezca una venta." },
  { que: "Venderlas por euros", si: true, porque: "Aunque el dinero se quede en la plataforma y no llegue a tu banco." },
  { que: "Cambiar una por otra", si: true, porque: <>Es una <Termino slug="permuta">permuta</Termino>: para Hacienda, vendes la primera y compras la segunda.</> },
  { que: "Pasar a USDT o USDC", si: true, porque: <>Una <Termino slug="stablecoin">stablecoin</Termino> es otra criptomoneda, no euros.</> },
  { que: "Pagar una compra con ellas", si: true, porque: "Las entregas a cambio de algo. Cuenta lo que han subido hasta ese día." },
  { que: "Cobrar staking, intereses o un airdrop", si: true, porque: "Es dinero que entra, y va a otro apartado de la Renta." },
];

export default async function FiscalidadCriptoEspanaPage() {
  const d = await datosDeGuia(SLUG);

  return (
    <div className="gbc-wrap">
      <GuideBreadcrumbJsonLd slug={SLUG} />
      <SiteNav {...d.nav} />

      <header className="gbc-hero">
        <h1 className="gbc-hero-title">
          Cómo declarar criptomonedas en España:<br />
          <span className="gbc-hero-gold">qué, cuándo y en qué casilla</span>
        </h1>
        <p className="gbc-respuesta">
          <strong>Tienes que declarar criptomonedas en la Renta cuando las vendes, las cambias por otras o pagas con ellas.</strong>{" "}
          Si solo has comprado y no has vendido, no hay nada que poner. Cómo declarar criptomonedas se resume así: pones lo que has ganado o perdido, no lo que
          has vendido, en el apartado de monedas virtuales. Pagas entre el 19 % y el 30 % de la ganancia. Y si te
          guardan más de 50.000 euros fuera de España, hay otro papel: el modelo 721.
        </p>
        <p className="gbc-revisado">Revisada el <strong>28 de diciembre de 2026</strong> · Con las casillas de la Renta 2025, la última publicada</p>
      </header>

      <GuiaIndice slug={SLUG} secciones={SECCIONES} />

      {/* ── 1 ── */}
      <GuiaSeccion
        id="que-tributa"
        n={1}
        color="cielo"
        rotulo="Lo primero"
        titulo="¿Tengo que declarar criptomonedas si no he vendido?"
        enUnaLinea="Comprar y guardar no se pone en la Renta; vender, cambiar una criptomoneda por otra o pagar con ella, sí."
      >
        <div className="gbc-body">
          <p>
            No: si solo has comprado y guardado, no pones nada en la Renta por esas criptomonedas. El impuesto
            llega el día en que las entregas a cambio de algo. Ese algo pueden ser euros, otra moneda o un portátil.
          </p>
          <p>
            Hay dos excepciones aunque no vendas. Si has cobrado{" "}
            <Termino slug="staking">staking</Termino> o un <Termino slug="airdrop">airdrop</Termino>, eso se declara. Y si
            tienes mucho dinero guardado fuera de España, puede tocarte <a href="#modelo-721">el modelo 721</a>.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Qué has hecho</th><th>¿Se declara?</th><th>Por qué</th></tr></thead>
            <tbody>
              {OPERACIONES.map((o) => (
                <tr key={o.que}>
                  <td><strong>{o.que}</strong></td>
                  <td><span className={`fisc-table-tag fisc-table-tag--${o.si ? "yes" : "no"}`}>{o.si ? "Sí" : "No"}</span></td>
                  <td>{o.porque}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <GuiaNota color="coral">
          <div className="gbc-nota-titulo">El error más caro: «no he sacado euros»</div>
          <div className="gbc-nota-cuerpo">
            <p>
              Compraste un bitcoin a 20.000 euros. Con el precio en 90.000, lo pasas a USDT para esperar tranquilo. En tu
              cabeza no has vendido, pero acabas de ganar <strong>70.000 euros que hay que declarar</strong>, aunque el
              dinero siga en la plataforma.
            </p>
          </div>
        </GuiaNota>
      </GuiaSeccion>

      {/* ── 2 ── */}
      <GuiaSeccion
        id="desde-cuanto"
        n={2}
        color="lila"
        rotulo="El mínimo"
        titulo="¿A partir de cuánto hay que declarar criptomonedas?"
        enUnaLinea="Si tienes nómina y has vendido o cambiado criptomonedas, cuenta con que te toca declarar aunque hayas ganado 50 euros o hayas perdido."
      >
        <div className="gbc-body">
          <p>
            No hay una cantidad mínima para declarar criptomonedas. <strong>Con una nómina normal, basta con ganar o perder
            cualquier importe al vender para tener que presentar la Renta.</strong>
          </p>
          <p>Mucha gente se queda con los 22.000 euros de la nómina. Ese límite solo te libra si no has tenido nada más. Hay dos formas de no estar obligado, y basta con cumplir una:</p>
          <ul>
            <li><strong>Solo nómina y poco más.</strong> Hasta 22.000 euros de un pagador, o hasta 15.876 si del segundo y los demás has cobrado más de 1.500. No caben las ventas de criptomonedas, porque nadie te descuenta impuestos al venderlas.</li>
            <li><strong>Muy poco de todo.</strong> Nómina, ganancias, intereses y alquileres suman 1.000 euros o menos, y tus pérdidas no llegan a 500.</li>
          </ul>
        </div>
        <GuideFiscalObligado />
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Tu año</th><th>¿Obligado?</th></tr></thead>
            <tbody>
              <tr><td>Nómina de 18.000 €. Compraste bitcoin y no vendiste</td><td>No</td></tr>
              <tr><td>Nómina de 18.000 € y 50 € de ganancia</td><td><strong>Sí</strong></td></tr>
              <tr><td>Nómina de 18.000 € y 300 € de pérdida</td><td><strong>Sí</strong></td></tr>
              <tr><td>Sin trabajo y 700 € de ganancia</td><td>No</td></tr>
              <tr><td>Autónomo, con cualquier importe</td><td><strong>Sí</strong></td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">Artículo 96 de la Ley del IRPF y Manual de Renta 2025. Los límites son los mismos para 2026. Los casos son la aplicación de ese cuadro: el Manual no trae ejemplos con criptomonedas.</p>
        <GuiaCaptura archivo="/capturas/fiscalidad-cripto-espana/quien-no-tiene-que-declarar.webp">
          El cuadro oficial de quién no tiene que declarar. En la tercera fila está la clave: las ganancias solo caben si
          llevan retención, y las de criptomonedas no la llevan.
        </GuiaCaptura>
        <div className="gbc-body">
          <p>Estar obligado no significa pagar. Y no estarlo no te impide presentarla, por ejemplo para que te devuelvan dinero.</p>
        </div>
      </GuiaSeccion>

      {/* ── 3 ── */}
      <GuiaSeccion
        id="fifo"
        n={3}
        color="menta"
        rotulo="La cuenta"
        titulo="Cómo se calcula la ganancia: el método FIFO"
        enUnaLinea="Ganancia es lo que recibes menos lo que pagaste, y Hacienda entiende que vendes primero lo que compraste primero."
      >
        <div className="gbc-body">
          <p>
            La ganancia es lo que recibes al vender menos lo que te costó. Las comisiones de comprar se suman al coste, y
            las de vender se restan de lo cobrado.
          </p>
          <p>
            La duda llega si compraste varias veces a precios distintos. El criterio de Hacienda es el{" "}
            <Termino slug="fifo">FIFO</Termino>: <strong>se vende primero lo que se compró primero</strong>. No vale el precio
            medio ni elegir la compra que más te convenga. La ley no nombra las criptomonedas en esta regla: lo ha dicho la
            Dirección General de Tributos, que es quien fija el criterio de Hacienda.
          </p>
        </div>

        <figure className="fisc-fifo-fig">
                <svg
                  className="fisc-fifo-svg"
                  viewBox="0 0 720 300"
                  role="img"
                  aria-labelledby="fifo-svg-t fifo-svg-d"
                >
                  <title id="fifo-svg-t">Cómo consume el FIFO tus lotes de bitcoin</title>
                  <desc id="fifo-svg-d">
                    Tres compras de 0,5 BTC a 18.000, 32.000 y 55.000 euros. Una venta de 0,7 BTC
                    consume el lote más antiguo entero y 0,2 BTC del segundo, nunca el más caro.
                  </desc>

                  {/* La venta, marcada arriba: entra por la izquierda */}
                  <path d="M60 34 L60 46 L340 46 L340 34" className="fisc-fifo-llave" />
                  <text x="200" y="26" className="fisc-fifo-tx fisc-fifo-tx--venta" textAnchor="middle">
                    Vendes 0,7 BTC a 90.000 €
                  </text>

                  {/* Los tres lotes, en orden de compra */}
                  <rect x="60" y="70" width="200" height="72" rx="8" className="fisc-fifo-lote fisc-fifo-lote--usado" />
                  <rect x="260" y="70" width="80" height="72" rx="8" className="fisc-fifo-lote fisc-fifo-lote--usado" />
                  <rect x="340" y="70" width="120" height="72" rx="8" className="fisc-fifo-lote" />
                  <rect x="460" y="70" width="200" height="72" rx="8" className="fisc-fifo-lote" />

                  {/* Las divisiones reales entre compras */}
                  <line x1="260" y1="70" x2="260" y2="142" className="fisc-fifo-corte" />
                  <line x1="460" y1="70" x2="460" y2="142" className="fisc-fifo-corte" />

                  <text x="160" y="100" className="fisc-fifo-tx fisc-fifo-tx--fuerte" textAnchor="middle">18.000 €</text>
                  <text x="160" y="122" className="fisc-fifo-tx fisc-fifo-tx--min" textAnchor="middle">0,5 BTC · la más antigua</text>

                  <text x="360" y="100" className="fisc-fifo-tx fisc-fifo-tx--fuerte" textAnchor="middle">32.000 €</text>
                  <text x="360" y="122" className="fisc-fifo-tx fisc-fifo-tx--min" textAnchor="middle">0,5 BTC</text>

                  <text x="560" y="100" className="fisc-fifo-tx fisc-fifo-tx--fuerte" textAnchor="middle">55.000 €</text>
                  <text x="560" y="122" className="fisc-fifo-tx fisc-fifo-tx--min" textAnchor="middle">0,5 BTC · intacta</text>

                  <text x="60" y="166" className="fisc-fifo-tx fisc-fifo-tx--min">Primera compra</text>
                  <text x="660" y="166" className="fisc-fifo-tx fisc-fifo-tx--min" textAnchor="end">Última compra</text>

                  {/* La cuenta */}
                  <line x1="60" y1="196" x2="660" y2="196" className="fisc-fifo-corte" />

                  <text x="60" y="228" className="fisc-fifo-tx fisc-fifo-tx--min">Coste que se resta (FIFO)</text>
                  <text x="60" y="254" className="fisc-fifo-tx fisc-fifo-tx--fuerte">15.400 €</text>
                  <text x="60" y="276" className="fisc-fifo-tx fisc-fifo-tx--min">0,5 × 18.000 + 0,2 × 32.000</text>

                  <text x="300" y="228" className="fisc-fifo-tx fisc-fifo-tx--min">Importe de la venta</text>
                  <text x="300" y="254" className="fisc-fifo-tx fisc-fifo-tx--fuerte">63.000 €</text>

                  <text x="660" y="228" className="fisc-fifo-tx fisc-fifo-tx--min" textAnchor="end">Ganancia que declaras</text>
                  <text x="660" y="254" className="fisc-fifo-tx fisc-fifo-tx--ganancia" textAnchor="end">47.600 €</text>
                  <text x="660" y="276" className="fisc-fifo-tx fisc-fifo-tx--min" textAnchor="end">9.100 € más que a precio medio</text>
                </svg>
                <figcaption className="fisc-fifo-cap">
                  La venta gasta siempre primero la compra más antigua. Con el precio medio, la ganancia
                  serían 38.500 €, <strong>9.100 € menos</strong>.
                </figcaption>
              </figure>

        <GuideFiscalFifo />

        <GuiaNota color="amarillo">
          <div className="gbc-nota-titulo">Una sola cuenta por moneda, no por plataforma</div>
          <div className="gbc-nota-cuerpo">
            <p>
              Si tienes bitcoin en dos plataformas y en un monedero, para Hacienda es un solo montón. El orden que cuenta es
              el de todas tus compras juntas. Por eso el informe de una sola plataforma puede estar mal aunque sus números cuadren.
            </p>
          </div>
        </GuiaNota>
        <p className="gbc-fuente">Consultas V1604-18 y V0525-25 de la Dirección General de Tributos. En Gipuzkoa, el FIFO está escrito en su norma desde 2025.</p>
      </GuiaSeccion>

      {/* ── 4 ── */}
      <GuiaSeccion
        id="como-declarar"
        n={4}
        color="amarillo"
        rotulo="En la Renta"
        titulo="Cómo declarar criptomonedas en la Renta, paso a paso"
        enUnaLinea="Las ventas y los cambios van al bloque de monedas virtuales, casillas 1800 a 1814; el staking y los airdrops, a otros dos apartados."
      >
        <div className="gbc-body">
          <p>
            La Renta se presenta en Renta Web, el programa de la Agencia Tributaria. Puede avisarte de que consta que tienes
            monedas virtuales, pero <strong>no trae tu ganancia calculada</strong>: esa cuenta la llevas tú.
          </p>
        </div>
        <ol className="fisc-steps">
          <li className="fisc-step"><span className="fisc-step-n" aria-hidden="true">1</span><div><strong>Descarga el historial de cada plataforma</strong><p>Entero, desde la primera compra. Junta todo en una hoja, ordenado por fecha, y marca los envíos entre tus propios monederos.</p></div></li>
          <li className="fisc-step"><span className="fisc-step-n" aria-hidden="true">2</span><div><strong>Calcula cada venta y cada cambio con FIFO</strong><p>Apunta lo que recibiste, lo que te costó y las comisiones. Siempre en euros, al precio de ese día.</p></div></li>
          <li className="fisc-step"><span className="fisc-step-n" aria-hidden="true">3</span><div><strong>Busca el bloque de monedas virtuales</strong><p>Está dentro de las ganancias y pérdidas por transmisión de elementos patrimoniales. En la Renta 2025 eran las casillas 1800 a 1814.</p></div></li>
          <li className="fisc-step"><span className="fisc-step-n" aria-hidden="true">4</span><div><strong>Rellena una fila por operación</strong><p>Te pide la moneda, qué recibiste a cambio, el importe, los gastos y lo que te costó. Resta las comisiones una sola vez.</p></div></li>
          <li className="fisc-step"><span className="fisc-step-n" aria-hidden="true">5</span><div><strong>Añade lo que no es una venta</strong><p>El staking y los airdrops van a otros apartados, los de la tabla de abajo.</p></div></li>
          <li className="fisc-step"><span className="fisc-step-n" aria-hidden="true">6</span><div><strong>Comprueba y guarda</strong><p>Las sumas del programa tienen que coincidir con las de tu hoja. Guarda el historial: te lo pueden pedir años después.</p></div></li>
        </ol>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Qué es</th><th>Apartado de la Renta 2025</th><th>Dónde se suma</th></tr></thead>
            <tbody>
              <tr><td><strong>Ventas, cambios y pagos</strong></td><td>Monedas virtuales, casillas 1800 a 1814</td><td><Termino slug="base-del-ahorro">Base del ahorro</Termino></td></tr>
              <tr><td><strong>Staking e intereses</strong></td><td>Rendimientos del capital mobiliario del ahorro</td><td>Base del ahorro</td></tr>
              <tr><td><strong>Airdrops</strong></td><td>Otras ganancias que no vienen de una transmisión</td><td><Termino slug="base-general">Base general</Termino>, con la nómina</td></tr>
            </tbody>
          </table>
        </div>
        <GuiaCaptura archivo="/capturas/fiscalidad-cripto-espana/ayuda-renta-monedas-virtuales.webp">
          La ayuda oficial del apartado de monedas virtuales. Dice que cambiar una criptomoneda por otra es una permuta y que
          la ganancia se calcula en cada operación por separado.
        </GuiaCaptura>
        <GuiaNota color="menta">
          <div className="gbc-nota-titulo">Un ejemplo: cómo declarar una venta</div>
          <div className="gbc-nota-cuerpo">
            <p>
              Vendes 0,15 BTC por 12.000 euros, con 24 de comisión. Te costaron 3.609 euros, comisión incluida. Escribes 12.000 en
              el importe, 24 en los gastos y 3.609 en la compra. El programa calcula la ganancia: <strong>8.367 euros</strong>.
            </p>
          </div>
        </GuiaNota>
        <div className="gbc-body">
          <p>
            ¿Prefieres verlo con un año entero resuelto? En{" "}
            <Link href="/cursos/fiscalidad-cripto-espana">el curso de fiscalidad cripto</Link> sigues las cuentas de una inversora
            inventada, de su primera compra a su Renta, y haces las tuyas al lado.
          </p>
          <h3 className="gbc-sub">Fechas: la Renta 2026 se presenta en 2027</h3>
          <p>
            Lo que hiciste en 2026 se declara en 2027. A 28 de diciembre de 2026, las fechas no están publicadas: las fija una
            orden que suele salir en marzo, y lo habitual es de abril a junio. La campaña anterior fue del 8 de abril al 30 de
            junio de 2026. Los números de las casillas también pueden cambiar, así que busca el apartado por su nombre.
          </p>
        </div>
        <p className="gbc-fuente">Modelo de Renta 2025 (BOE del 27 de marzo de 2026) y ayuda de Renta Web de la Agencia Tributaria.</p>
      </GuiaSeccion>

      <GuiaAnuncio
        producto="curso-fiscalidad"
        variante="compacto"
        titulo="Calcula tus ganancias y prepara tu Renta con tus propios números"
        estado={d.estado}
      />

      {/* ── 5 ── */}
      <GuiaSeccion
        id="escala"
        n={5}
        color="cielo"
        rotulo="El impuesto"
        titulo="Cuánto se paga a Hacienda por las criptomonedas"
        enUnaLinea="Se paga del 19 % al 30 % de lo ganado, y cada porcentaje se aplica solo a la parte que cae en su tramo."
      >
        <div className="gbc-body">
          <p>
            Por vender o cambiar criptomonedas pagas entre el 19 % y el 30 % de lo que has ganado. Si no has ganado, no pagas.
            Los tramos son estos, y <strong>pasar al siguiente no encarece lo anterior</strong>:
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Parte de la ganancia</th><th>Se paga</th></tr></thead>
            <tbody>
              <tr><td>Hasta 6.000 €</td><td className="es-num"><strong>19 %</strong></td></tr>
              <tr><td>De 6.000 a 50.000 €</td><td className="es-num"><strong>21 %</strong></td></tr>
              <tr><td>De 50.000 a 200.000 €</td><td className="es-num"><strong>23 %</strong></td></tr>
              <tr><td>De 200.000 a 300.000 €</td><td className="es-num"><strong>27 %</strong></td></tr>
              <tr><td>Más de 300.000 €</td><td className="es-num"><strong>30 %</strong></td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body">
          <p>
            Con 1.000 euros de ganancia pagas 190. Con 10.000 pagas 1.980: el 19 % de los primeros 6.000 y el 21 % de los
            otros 4.000. Prueba con tu cifra:
          </p>
        </div>
        <GuideFiscalCalc />
        <div className="gbc-body">
          <p>
            En ese mismo montón entran los dividendos, los intereses del banco y el staking. Si tienes de todo, se suman
            antes de aplicar los tramos.
          </p>
        </div>
        <p className="gbc-fuente">Artículos 66 y 76 de la Ley del <Termino slug="irpf">IRPF</Termino>, con los tramos en vigor desde el 1 de enero de 2025 (Ley 7/2024). País Vasco y Navarra tienen los suyos.</p>
      </GuiaSeccion>

      {/* ── 6 ── */}
      <GuiaSeccion
        id="rentas"
        n={6}
        color="lila"
        rotulo="Lo que cobras"
        titulo="Cómo se declaran el staking, los airdrops y la minería"
        enUnaLinea="El staking se declara el día que lo cobras aunque no lo vendas; un airdrop se suma a tu nómina y suele pagar más."
      >
        <div className="gbc-body">
          <p>
            Lo que cobras en criptomonedas se declara por lo que vale en euros el día que lo recibes, aunque no lo vendas. Ese
            valor pasa a ser su precio de compra para cuando lo vendas.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Qué cobras</th><th>Cómo va a Hacienda</th><th>Quién lo dice</th></tr></thead>
            <tbody>
              <tr><td><strong>Staking</strong></td><td>Como un interés: del 19 % al 30 %</td><td>Consulta V1766-22</td></tr>
              <tr><td><strong>Prestar criptomonedas (<Termino slug="lending">lending</Termino>)</strong></td><td>Igual que el staking</td><td>Consulta V0648-24</td></tr>
              <tr><td><strong>Airdrop</strong></td><td>Se suma a la nómina: pagas tu porcentaje, que puede pasar del 45 %</td><td>Consulta V0648-24</td></tr>
              <tr><td><strong>«Aprende y gana»</strong></td><td>Como un airdrop</td><td>Consulta V1948-21</td></tr>
              <tr><td><strong>Crear y vender <Termino slug="nft">NFT</Termino></strong></td><td>Es una actividad: base general e IVA del 21 %</td><td>Consulta V0138-25</td></tr>
              <tr><td><strong>Minería</strong></td><td>Nadie lo ha resuelto para la Renta de un particular</td><td>No hay consulta publicada</td></tr>
            </tbody>
          </table>
        </div>
        <GuiaNota color="coral">
          <div className="gbc-nota-titulo">Pagar por algo que luego cae</div>
          <div className="gbc-nota-cuerpo">
            <p>
              Cobras 5.000 euros en staking durante el año y en diciembre esas monedas valen 1.200. Declaras los 5.000. La
              caída solo cuenta cuando las vendas, y entonces como pérdida.
            </p>
          </div>
        </GuiaNota>
        <div className="gbc-body">
          <p>
            Minar por tu cuenta, con equipos y de forma organizada, se suele tratar como una actividad económica. Eso cambia
            muchas cosas, como el alta de autónomo. Si es tu caso, pregunta a un asesor antes de empezar.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── 7 ── */}
      <GuiaSeccion
        id="perdidas"
        n={7}
        color="menta"
        rotulo="Cuando pierdes"
        titulo="¿Tengo que declarar criptomonedas si he perdido dinero?"
        enUnaLinea="Una pérdida al vender se declara, y te sirve para pagar menos: se resta de tus ganancias de ese año y de los cuatro siguientes."
      >
        <div className="gbc-body">
          <p>
            Sí, si has vendido o cambiado perdiendo. Con nómina, estás obligado. Y te conviene: <strong>la pérdida se resta de
            lo que ganes</strong>. Es la <Termino slug="compensacion-de-perdidas">compensación de pérdidas</Termino>, y va en este orden:
          </p>
        </div>
        <ol className="fisc-steps">
          <li className="fisc-step"><span className="fisc-step-n" aria-hidden="true">1</span><div><strong>De tus ganancias del mismo año</strong><p>Ganas 8.000 euros con una moneda y pierdes 3.000 con otra: pagas por 5.000. También se resta de lo que ganes con acciones o fondos.</p></div></li>
          <li className="fisc-step"><span className="fisc-step-n" aria-hidden="true">2</span><div><strong>De intereses, dividendos y staking, con un tope</strong><p>Si aún te queda pérdida, puedes restarla hasta el 25 % de lo que hayas cobrado por ellos.</p></div></li>
          <li className="fisc-step"><span className="fisc-step-n" aria-hidden="true">3</span><div><strong>De los cuatro años siguientes</strong><p>Lo que sobre se guarda, en el mismo orden. Pasados los cuatro años, se pierde.</p></div></li>
        </ol>
        <div className="gbc-body">
          <p>De tu nómina no se resta. Y si la moneda ha caído pero no la has vendido, todavía no hay pérdida que declarar.</p>
          <h3 className="gbc-sub">Vender con pérdida y volver a comprar: ¿dos meses o un año?</h3>
          <p>
            Si vendes perdiendo y recompras pronto, la pérdida puede quedar aplazada hasta que vendas lo nuevo. Es la{" "}
            <Termino slug="regla-de-la-recompra">regla de la recompra</Termino>. La de los dos meses está escrita para acciones que cotizan,
            y Hacienda ha dicho que una criptomoneda no es un valor. <strong>Qué plazo toca con las criptomonedas no lo ha
            aclarado nadie</strong>: a 30 de noviembre de 2026 no había ninguna consulta publicada.
          </p>
          <p>
            Lo prudente es usar el plazo más largo de la ley: no haber comprado esa moneda un año antes ni comprarla un año
            después. En Gipuzkoa sí está escrito, y son dos meses.
          </p>
        </div>
        <p className="gbc-fuente">Artículos 33.5 y 49 de la Ley del IRPF, y consulta V0525-25.</p>
      </GuiaSeccion>

      {/* ── 8 ── */}
      <GuiaSeccion
        id="modelo-721"
        n={8}
        color="amarillo"
        rotulo="De enero a marzo"
        titulo="Modelo 721: cuándo es obligatorio"
        enUnaLinea="Toca si el 31 de diciembre te guardan más de 50.000 euros en criptomonedas fuera de España; no se paga nada, pero no presentarlo tiene multa."
      >
        <div className="gbc-body">
          <p>
            El <Termino slug="modelo-721">modelo 721</Termino> es obligatorio si el 31 de diciembre tenías más de 50.000 euros en
            criptomonedas guardadas por empresas de fuera de España. Solo informas de lo que tienes: con él no se paga nada, y
            toca aunque no hayas vendido.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Duda</th><th>Respuesta</th></tr></thead>
            <tbody>
              <tr><td><strong>¿Cómo se cuentan los 50.000 €?</strong></td><td>Todas las plataformas de fuera juntas, por su valor del 31 de diciembre. Los picos del año no cuentan.</td></tr>
              <tr><td><strong>¿Y mi monedero propio?</strong></td><td>No entra. Si las claves las tienes tú (<Termino slug="autocustodia">autocustodia</Termino>), queda fuera, también una <Termino slug="cold-wallet">cartera fría</Termino>.</td></tr>
              <tr><td><strong>¿Cuándo se presenta?</strong></td><td>Del 1 de enero al 31 de marzo. Lo de 2026, hasta el 31 de marzo de 2027.</td></tr>
              <tr><td><strong>¿Todos los años?</strong></td><td>Solo si el saldo sube más de 20.000 € desde el último que presentaste, o si vendes algo de lo declarado.</td></tr>
              <tr><td><strong>¿Cómo sé si mi plataforma cuenta?</strong></td><td>Mira en el contrato qué empresa guarda tus monedas. Si es de fuera y no informa ya a Hacienda de tus saldos, cuenta.</td></tr>
              <tr><td><strong>¿Qué multa hay?</strong></td><td>Con la regla general, 20 € por dato, con un mínimo de 300 € y un máximo de 20.000 €. La mitad si lo presentas tarde sin que te lo pidan.</td></tr>
            </tbody>
          </table>
        </div>
        <GuiaCaptura archivo="/capturas/fiscalidad-cripto-espana/plazo-modelo-721.webp">
          Las preguntas frecuentes de la Agencia Tributaria sobre el modelo 721, con el plazo y los casos en que se repite.
        </GuiaCaptura>
        <GuiaNota color="amarillo">
          <div className="gbc-nota-titulo">Las multas de 10.000 euros ya no existen</div>
          <div className="gbc-nota-cuerpo">
            <p>
              Venían del modelo 720, el de cuentas e inmuebles en el extranjero. El Tribunal de Justicia de la Unión Europea las
              tumbó en enero de 2022 y España las quitó dos meses después. Quedan las multas generales. Que sean esas las del 721
              es una deducción: su norma no trae multas propias.
            </p>
          </div>
        </GuiaNota>
        <p className="gbc-fuente">Reglamento general de gestión tributaria, artículos 198 y 199 de la Ley General Tributaria y consultas V0941-24, V1030-25 y V5651-26.</p>
      </GuiaSeccion>

      {/* ── 9 ── */}
      <GuiaSeccion
        id="patrimonio"
        n={9}
        color="cielo"
        rotulo="Solo con mucho dinero"
        titulo="Cuándo pagan las criptomonedas el Impuesto sobre el Patrimonio"
        enUnaLinea="Se suman a todo lo demás que tienes el 31 de diciembre, y solo se declara si sale a pagar o si pasas de dos millones."
      >
        <div className="gbc-body">
          <p>
            Tus criptomonedas cuentan en el <Termino slug="impuesto-sobre-el-patrimonio">Impuesto sobre el Patrimonio</Termino> como cualquier
            otro bien, por su valor del 31 de diciembre. Aquí sí entra tu monedero propio. <strong>Se declara en dos casos:</strong>
          </p>
          <ul>
            <li><strong>Si te sale a pagar.</strong> Se restan tus deudas y una parte libre, que en general es de 700.000 euros. La vivienda habitual no cuenta hasta 300.000.</li>
            <li><strong>Si tienes más de 2.000.000 de euros</strong> en bienes, sin restar las deudas, aunque salga cero.</li>
          </ul>
          <p>
            Cada comunidad cambia la parte libre y las rebajas. En 2025, la parte libre era de 3.000.000 de euros en Baleares, de
            1.000.000 en la Comunidad Valenciana y de 500.000 en Cataluña y Extremadura. En Madrid y Andalucía solo se cobraba lo que se
            llevaría el impuesto de grandes fortunas, que mira patrimonios de más de 3.000.000. Compruébalo cada año en la tuya.
          </p>
        </div>
        <p className="gbc-fuente">Artículos 28 y 37 de la Ley del Impuesto sobre el Patrimonio y Manual de Patrimonio 2025 de la Agencia Tributaria.</p>
      </GuiaSeccion>

      {/* ── 10 ── */}
      <GuiaSeccion
        id="hacienda-lo-sabe"
        n={10}
        color="lila"
        rotulo="Los datos"
        titulo="¿Sabe Hacienda que tengo criptomonedas?"
        enUnaLinea="Las plataformas con presencia en España ya envían a Hacienda tus saldos y tus operaciones cada año; lo que no envían es tu ganancia."
      >
        <div className="gbc-body">
          <p>
            Es muy probable que sí. Desde enero de 2024, las plataformas con presencia en España le envían dos listas con tu
            nombre: lo que tenías el 31 de diciembre (modelo 172) y cada compra, venta y cambio (modelo 173). Son cosa de la
            plataforma, no tuya.
          </p>
          <p>
            En la campaña de 2026, Hacienda puso <strong>1.243.000 avisos sobre monedas virtuales</strong> en los datos de la Renta.
            Dos años antes habían sido 948.000. Un aviso no es una multa. Y que no te salga no quiere decir que no tengas que declarar.
          </p>
          <h3 className="gbc-sub">¿Y si mi plataforma es de fuera?</h3>
          <p>
            Para eso está la <Termino slug="dac8">DAC8</Termino>, la norma europea para que los países se pasen estos datos. Se aplica
            desde enero de 2026, y los primeros envíos entre países tienen de plazo hasta el 30 de septiembre de 2027.{" "}
            <strong>En España va con retraso</strong>: a diciembre de 2026 el Estado no la ha pasado a su ley, porque el proyecto
            caducó en octubre al disolverse las Cortes. Navarra, Gipuzkoa y Álava sí la han incorporado, esta última en parte.
          </p>
          <p>Para ti no cambia nada: si vives en España, tienes que declarar igual lo que ganes en una plataforma de cualquier país.</p>
        </div>
        <p className="gbc-fuente">Orden HFP/887/2023, presentación de la campaña de Renta 2025 de la Agencia Tributaria, Directiva (UE) 2023/2226 y Real Decreto 806/2026.</p>
      </GuiaSeccion>

      {/* ── 11 ── */}
      <GuiaSeccion
        id="no-declarar"
        n={11}
        color="coral"
        rotulo="Los riesgos"
        titulo="Qué pasa si no declaras tus criptomonedas"
        enUnaLinea="Si corriges tú antes de que te escriban, pagas un recargo desde el 1 %; si te encuentra Hacienda, una multa que parte del 50 % de lo que debías."
      >
        <div className="gbc-body">
          <p>
            Depende de quién dé el primer paso. <strong>Si lo arreglas tú antes de que Hacienda te escriba, pagas un recargo
            pequeño.</strong> Si te escriben antes, llega la multa. Este es un caso con 1.108,80 euros sin pagar:
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Qué ocurre</th><th>Cuánto cuesta, además de la deuda</th></tr></thead>
            <tbody>
              <tr><td>Lo corriges tú a los cinco meses</td><td className="es-num"><strong>49,90 €</strong></td></tr>
              <tr><td>Lo corriges tú a los once meses</td><td className="es-num"><strong>99,79 €</strong></td></tr>
              <tr><td>Lo encuentra Hacienda, lo aceptas y pagas a tiempo</td><td className="es-num"><strong>232,85 €</strong> e intereses</td></tr>
              <tr><td>Lo encuentra Hacienda, sin ninguna rebaja</td><td className="es-num"><strong>554,40 €</strong> e intereses</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body">
          <ul>
            <li><strong>El recargo.</strong> Es del 1 % más otro 1 % por cada mes completo de retraso. Desde los doce meses, el 15 % e intereses. Baja un 25 % si pagas en plazo.</li>
            <li><strong>La multa.</strong> El 50 % de lo que dejaste de pagar si son 3.000 euros o menos. Por encima, y si ocultaste datos, del 50 % al 100 %. No presentar la Renta puede contar como ocultar.</li>
            <li><strong>Si no salía nada a pagar</strong> pero estabas obligado: 200 euros, o 100 si te adelantas.</li>
            <li><strong>El plazo.</strong> Hacienda tiene cuatro años desde que acaba el plazo de esa Renta, y una carta suya hace que vuelvan a empezar (<Termino slug="prescripcion-tributaria">prescripción</Termino>).</li>
          </ul>
          <h3 className="gbc-sub">Cómo corregir una Renta ya presentada</h3>
          <p>
            Entra en los trámites de la Renta de ese año y elige «Modificar declaración presentada». Añades lo que faltaba y se
            presenta de nuevo entera. Funciona así desde la Renta 2024; para las anteriores se usa la{" "}
            <Termino slug="declaracion-complementaria">declaración complementaria</Termino>. No metas lo olvidado en la Renta de
            este año: cada año se arregla en la suya.
          </p>
          <h3 className="gbc-sub">Me ha llegado una carta de Hacienda por criptomonedas</h3>
          <p>
            Primero, comprueba que es real: entra tú en la sede de la Agencia Tributaria y busca la notificación, sin pulsar
            enlaces de un correo. La propia Agencia ha avisado de correos falsos que hablan de la DAC8 y piden pagar en criptomonedas.
            Si es real, mira el plazo que marca la carta y contesta dentro de él a lo que piden, con tus documentos.
            Si pone «inspección», llama a un asesor. Lo explicamos en la ficha de{" "}
            <Termino slug="requerimiento-de-hacienda">requerimiento de Hacienda</Termino>.
          </p>
        </div>
        <p className="gbc-fuente">Artículos 27, 66, 68, 179, 184, 188, 191 y 198 de la Ley General Tributaria. El interés de demora de 2026 es del 4,0625 % al año.</p>
        <DisclaimerRiesgo variante="fiscal" />
      </GuiaSeccion>

      {/* ── 12 ── */}
      <GuiaSeccion
        id="preguntas"
        n={12}
        color="menta"
        rotulo="Dudas sueltas"
        titulo="Preguntas frecuentes sobre cómo declarar criptomonedas"
      >
        <div className="gbc-body fisc-preguntas">
          <h3>¿Cómo declaro las criptomonedas de Binance, Revolut o Trade Republic?</h3>
          <p>
            Igual que las de cualquier otra: la aplicación que uses no cambia el impuesto. Descarga su historial de operaciones,
            júntalo con el de las demás, calcula la ganancia con FIFO y ponla en el bloque de monedas virtuales. Si la empresa que
            las guarda es de fuera, suma ese saldo para saber si te toca el 721.
          </p>
          <h3>¿Tengo que declarar la compra de criptomonedas?</h3>
          <p>No. Comprar con euros no se pone en la Renta. Guarda el justificante hasta cuatro años después de declarar su venta: es lo que prueba cuánto pagaste.</p>
          <h3>¿Pasar de bitcoin a USDT paga impuestos?</h3>
          <p>Sí, si has ganado. Es un cambio de una criptomoneda por otra y cuenta como una venta, aunque el USDT siga al dólar y no hayas tocado un euro.</p>
          <h3>¿Puedo hacer el FIFO con Excel, o con un programa como CoinTracking?</h3>
          <p>
            Sirven los dos para hacer la cuenta. Con veinte operaciones basta una hoja; con cientos, un programa ahorra horas. Lo que
            importa es que junte todas tus plataformas y que sus saldos coincidan con los reales. Quien responde del resultado
            eres tú. Ninguno necesita tu <Termino slug="seed-phrase">frase de recuperación</Termino>: si te la pide, es una estafa.
          </p>
          <h3>¿Qué hago si la plataforma cerró y no tengo el historial?</h3>
          <p>Tienes que declarar la venta igual, con el coste que puedas probar. Sirven los extractos del banco, los correos de confirmación y los registros de los envíos. El riesgo es que Hacienda no te admita una parte, así que descarga el historial cada enero.</p>
          <h3>¿Cambia algo si vivo en Bizkaia, Gipuzkoa, Álava o Navarra?</h3>
          <p>Sí. Allí la Renta la gestiona la hacienda foral, con su propia norma, sus tramos y su programa. Esta guía cuenta la del resto de España. Lo de Gipuzkoa que citamos sale de su norma; para lo demás, mira la web de tu diputación o del Gobierno de Navarra.</p>
          <h3>¿Hay alguna forma legal de no pagar por mis criptomonedas?</h3>
          <p>Mientras no vendas ni cambies, no pagas en la Renta. Y al vender puedes restar tus pérdidas. Lo que no existe es un tiempo mínimo que te libre: tener un bitcoin cinco años no baja el porcentaje.</p>
          <h3>¿Necesito un asesor para declarar criptomonedas?</h3>
          <p>
            Con unas pocas ventas, puedes hacerlo tú. Merece la pena pagar uno si tienes años sin declarar, una carta de Hacienda,
            minería, DeFi o una plataforma quebrada.
          </p>
        </div>
      </GuiaSeccion>

      <GuiaAnuncio
        producto="curso-fiscalidad"
        titulo="Termina con tu expediente fiscal hecho: cuentas, cálculos y calendario"
        estado={d.estado}
      />

      {/* ── QUIZ ── */}
      <section id="quiz" className="gbc-section">
        <div className="gbc-gc">
          <h2 className="sr-only">Comprueba si sabes declarar tus criptomonedas</h2>
          {d.isRegistered ? <GuideFiscalQuiz /> : <GuideQuizCuenta slug={SLUG} />}
        </div>
      </section>

      <GuiaFinal slug={SLUG}>
        <GuideInteractions {...d.interacciones} />
      </GuiaFinal>

      <Footer />
    </div>
  );
}
