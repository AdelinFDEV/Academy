import GuiaIndice from "@/components/GuiaIndice";
import Link from "next/link";
import Footer from "@/components/Footer";
import SiteNav from "@/components/SiteNav";
import GuideInteractions from "@/components/GuideInteractions";
import { metadatosGuia } from "@/lib/redes";
import GuideBreadcrumbJsonLd from "@/components/GuideBreadcrumbJsonLd";
import GuiaFinal from "@/components/GuiaFinal";
import GuideQuizCuenta from "@/components/GuideQuizCuenta";
import GuideVideoEmbed from "@/components/GuideVideoEmbed";
import GuiaAnuncio from "@/components/GuiaAnuncio";
import DisclaimerRiesgo from "@/components/DisclaimerRiesgo";
import Termino from "@/components/Termino";
import PanelDatos from "@/components/guias/PanelDatos";
import GuiaSeccion from "@/components/guias/GuiaSeccion";
import GuiaCaptura from "@/components/guias/GuiaCaptura";
import GuiaNota from "@/components/guias/GuiaNota";
import { datosDeGuia } from "@/lib/guiaDatos";
import GuideRenderNetwork from "./GuideRenderNetwork";
import GuideRenderTokenomics from "./GuideRenderTokenomics";
import GuideRenderQuiz from "./GuideRenderQuiz";
import "./render.css";

/**
 * Guía «Qué es Render». Puesta al día el 28-12-2026. Consulta objetivo: «qué
 * es render crypto».
 *
 * LO QUE CADUCA, y de dónde sale cada cifra (leído el 28-12-2026; el detalle,
 * en informes/guia-render-hoja-de-datos.md):
 *  · Precio, puesto, capitalización, máximo y rivales: CoinGecko, en euros.
 *  · Quema, emisión, pagos a nodos, oferta y mayores carteras: panel oficial,
 *    stats.renderfoundation.com. Diciembre de 2026 está contado hasta el 28.
 *  · Reparto del cuarto año y uso de la red en euros: propuesta RNP-025. La
 *    emisión mensual baja otra vez en diciembre de 2027.
 *  · Lo que paga una RTX 4090 en Dispersed: propuestas RNP-019 y RNP-021.
 *  · Precios para artistas: rendernetwork.com/pricing.
 *  · RNDR sin cambiar: contratos en Ethereum y Solana, y el mismo panel.
 *  · Retirada en Bitvavo: su API.
 * Al revisarla se cambian también las constantes de GuideRenderTokenomics y el
 * quiz.
 */
export const metadata = metadatosGuia("render", {
  alternates: { canonical: "/guias/render" },
  title: "Qué es Render (RENDER) y cuánto paga tu GPU",
  description:
    "Qué es Render en cripto y para qué sirve, cuánto se gana al poner tu GPU, cómo pasar de RNDR a RENDER, cuántos se queman de verdad y qué riesgos tiene.",
  openGraph: {
    title: "Qué es Render (RENDER), la red que alquila tarjetas gráficas",
    description:
      "Cómo funciona, quién la usa, cuánto cobra un nodo, cuántos RENDER se crean y se queman, y cómo cambiar los RNDR antiguos. Con dos simuladores y un quiz.",
    type: "article",
  },
});

const SLUG = "render";

const SECCIONES = [
  { id: "que-es", label: "Qué es" },
  { id: "como-funciona", label: "Cómo funciona" },
  { id: "estado-actual", label: "Quién lo usa" },
  { id: "tu-gpu", label: "Poner tu GPU" },
  { id: "tokenomics", label: "Cuántos hay" },
  { id: "rndr", label: "De RNDR a RENDER" },
  { id: "competencia", label: "Frente a otras" },
  { id: "precio", label: "¿Puede subir?" },
  { id: "espana", label: "Desde España" },
  { id: "riesgos", label: "Riesgos" },
  { id: "preguntas", label: "Preguntas" },
  { id: "quiz", label: "Quiz" },
];

/** RENDER quemados cada mes de 2026. Panel oficial; diciembre, hasta el 28. `ancho`: cifra / 633.614 × 100. */
const QUEMA = [
  { nombre: "Enero", cifra: "60.019", ancho: 9.5 },
  { nombre: "Febrero", cifra: "66.274", ancho: 10.5 },
  { nombre: "Marzo", cifra: "110.743", ancho: 17.5 },
  { nombre: "Abril", cifra: "116.110", ancho: 18.3 },
  { nombre: "Mayo", cifra: "45.150", ancho: 7.1 },
  { nombre: "Junio", cifra: "63.281", ancho: 10 },
  { nombre: "Julio", cifra: "105.025", ancho: 16.6 },
  { nombre: "Agosto", cifra: "83.950", ancho: 13.2 },
  { nombre: "Septiembre", cifra: "140.532", ancho: 22.2 },
  { nombre: "Octubre", cifra: "363.662", ancho: 57.4 },
  { nombre: "Noviembre", cifra: "153.342", ancho: 24.2 },
  { nombre: "Diciembre", cifra: "633.614", ancho: 100 },
];

export default async function RenderPage() {
  const d = await datosDeGuia(SLUG);

  return (
    <div className="gbc-wrap">
      <GuideBreadcrumbJsonLd slug={SLUG} />
      <SiteNav {...d.nav} />

      <header className="gbc-hero">
        <h1 className="gbc-hero-title">
          Qué es Render (RENDER)<br />
          <span className="gbc-hero-gold">y cuánto se gana al alquilar tu GPU</span>
        </h1>
        <p className="gbc-respuesta">
          <strong>Render es una red que alquila tarjetas gráficas.</strong> Un artista paga por usar la potencia de otros
          ordenadores, y quien los presta cobra en su criptomoneda, RENDER. Sirve sobre todo para crear imágenes y vídeos
          en 3D, y desde hace poco también para inteligencia artificial.
        </p>
        <p className="gbc-revisado">Revisada el <strong>28 de diciembre de 2026</strong> · Datos leídos ese día en el panel oficial de la red</p>
      </header>

      <GuiaIndice slug={SLUG} secciones={SECCIONES} />

      {/* ── 1 ── */}
      <GuiaSeccion
        id="que-es"
        n={1}
        color="cielo"
        rotulo="Lo básico"
        titulo="Qué es Render en cripto y para qué sirve"
        enUnaLinea="Render une a quien necesita mucha potencia gráfica con quien tiene una tarjeta parada, y usa el token RENDER para pagar."
      >
        <div className="gbc-body">
          <p>
            Cuando un ordenador convierte una escena 3D en una imagen acabada, con sus luces y sombras, se dice que la{" "}
            <em>renderiza</em>. Una película o un anuncio son miles de esas imágenes. Con un solo ordenador, el trabajo puede
            durar días.
          </p>
          <p>
            Render reparte ese trabajo entre muchas GPU, que es como se llama a las tarjetas gráficas. En noviembre de 2026,
            su fundación contó el caso de unos efectos visuales para una actuación en los Grammy Latinos: de 10 días de
            cálculo en local a menos de 24 horas en la red.
          </p>
          <h3>Quién está detrás de Render</h3>
          <p>
            La creó <strong>OTOY</strong>, la empresa de Jules Urbach, que hace el programa de 3D OctaneRender. El token salió en
            2017 y la red abrió al público en 2020. Desde 2023 la coordina una fundación, la Render Network Foundation, y los
            cambios se votan con el token.
          </p>
          <p>
            A las redes que pagan con un token por aportar máquinas reales se las llama <strong>DePIN</strong>, siglas en inglés
            de «red descentralizada de infraestructura física». Render es una de las más conocidas.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/render/panel-render.webp">
          El panel oficial: 85,7 millones de fotogramas hechos y 5.600 nodos dados de alta desde el principio. Esa cifra es
          acumulada: no dice cuántos trabajan hoy.
        </GuiaCaptura>
      </GuiaSeccion>

      {/* ── 2 ── */}
      <GuiaSeccion
        id="como-funciona"
        n={2}
        color="lila"
        rotulo="Paso a paso"
        titulo="Cómo funciona Render, del encargo al pago"
        enUnaLinea="El artista sube su escena y paga; la red la reparte entre varias GPU; el artista revisa las imágenes y los nodos cobran cada semana."
      >
        <div className="gbc-body">
          <ol>
            <li><strong>El encargo.</strong> El artista prepara la escena en OctaneRender, Redshift o Blender y la sube a la red.</li>
            <li><strong>El pago.</strong> Compra créditos. Con ese dinero se consiguen RENDER, y el 95 % se destruye. El 5 % restante es la comisión de OTOY.</li>
            <li><strong>El reparto.</strong> La red envía cada fotograma, o un trozo, a un ordenador que lo pueda hacer.</li>
            <li><strong>La revisión.</strong> El artista ve las imágenes y las acepta o las rechaza.</li>
            <li><strong>El cobro.</strong> Los dueños de las GPU cobran RENDER recién creados, según el trabajo que hayan hecho.</li>
          </ol>
          <p>Prueba el reparto. Pulsa el botón y mira cómo cuatro tarjetas acaban una imagen a la vez:</p>
        </div>

        <GuideRenderNetwork />
      </GuiaSeccion>

      {/* ── 3 ── */}
      <GuiaSeccion
        id="estado-actual"
        n={3}
        color="amarillo"
        rotulo="El uso real"
        titulo="Quién usa Render y cuánto se gasta en la red"
        enUnaLinea="La usan artistas y estudios de 3D. De enero a octubre de 2026 gastaron 1,78 millones de euros, algo menos que un año antes."
      >
        <PanelDatos color="cielo" rotulo="Render en 2026" titulo="Un negocio real, y todavía pequeño">
          <ul className="render-fichas gbc-pasteles">
            <li>
              <h3>Uso de la red</h3>
              <strong>1,78 M€</strong>
              <p>De enero a octubre de 2026. En los mismos meses de 2025 fueron 1,84 millones: un 3 % más.</p>
            </li>
            <li>
              <h3>Ayudas a artistas</h3>
              <strong>530</strong>
              <p>Becas concedidas en 2026. Parte del uso lo paga la propia fundación, y conviene saberlo al leer las cifras.</p>
            </li>
            <li>
              <h3>Valor del token</h3>
              <strong>510 M€</strong>
              <p>Lo que valen todos los RENDER en circulación. Es el puesto 87 entre las criptomonedas.</p>
            </li>
          </ul>
        </PanelDatos>
        <p className="gbc-fuente">Uso y ayudas: propuesta RNP-025 de la red. Valor: CoinGecko, 28 de diciembre de 2026.</p>
        <div className="gbc-body" style={{ marginTop: 28 }}>
          <p>
            Un ejemplo es Beyond the Frame, una exposición inmersiva en Londres del 16 de noviembre de 2026. Catorce artistas
            presentaron trece obras. Según la fundación, hacerlas en una sola tarjeta de gama alta habría llevado 4,7 años; la
            red tardó unas dos semanas.
          </p>
          <h3>Cuánto cuesta usar Render</h3>
          <p>
            Depende de la prisa. La categoría económica cuesta 0,60 euros por cada 400 OBh, la estándar 1,20 y la rápida 2,40.
            Un OBh mide trabajo de cálculo: 400 equivalen, más o menos, a una hora de una tarjeta RTX 5060.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/render/precios-render.webp">
          Los precios para quien encarga un trabajo están en euros, así que no cambian cuando sube o baja el token.
        </GuiaCaptura>
        <div className="gbc-body" style={{ marginTop: 28 }}>
          <h3>¿Y la inteligencia artificial?</h3>
          <p>
            Existe, y aún pesa poco. Esa parte se llama Dispersed. En 2026 quemó unos 22.000 RENDER, cerca del 1 % del
            total. La red de ordenadores Salad se está integrando, y la fundación espera acabar a principios del segundo
            trimestre de 2027.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── 4 ── */}
      <GuiaSeccion
        id="tu-gpu"
        n={4}
        color="menta"
        rotulo="Ganar RENDER"
        titulo="Cómo poner tu GPU en Render y cuánto se gana"
        enUnaLinea="Pides plaza, esperas a que te admitan y cobras según el trabajo que te llegue. Nadie garantiza que llegue, y la luz la pagas tú."
      >
        <div className="gbc-body">
          <p>
            Mucha gente busca cómo <strong>minar Render</strong>, pero no se mina como Bitcoin. Tu tarjeta hace trabajos para
            otros, y cobras por ellos. Al dueño del ordenador se le llama operador de nodo.
          </p>
          <h3>Qué necesitas</h3>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th></th><th>Imágenes 3D</th><th>IA (Dispersed)</th></tr></thead>
            <tbody>
              <tr><td><strong>Tarjeta</strong></td><td>NVIDIA con 6 GB o más; mejor 8</td><td>Desde el nivel de una RTX 3050</td></tr>
              <tr><td><strong>Memoria RAM</strong></td><td>32 GB</td><td>64 GB</td></tr>
              <tr><td><strong>Disco</strong></td><td>100 GB libres</td><td>SSD de 1 a 2 TB</td></tr>
              <tr><td><strong>Internet</strong></td><td>Conexión estable</td><td>100 Mb de bajada y 75 de subida</td></tr>
              <tr><td><strong>Entrada</strong></td><td colSpan={2}>Formulario en la web de la fundación y lista de espera</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">Requisitos de la documentación oficial, leída el 28 de diciembre de 2026.</p>

        <div className="gbc-body" style={{ marginTop: 28 }}>
          <h3>Cuánto se gana de verdad</h3>
          <p>
            La red reparte una cantidad fija entre todos. En la semana del 16 al 23 de diciembre de 2026 fueron 21.461 RENDER,
            unos 19.700 euros. La fundación habla de hasta 1.500 GPU. Si todas cobraran igual, tocarían a{" "}
            <strong>unos 13 euros por semana</strong>, antes de pagar la luz.
          </p>
          <p>
            No cobran igual: una tarjeta potente y siempre encendida recibe más. Para la parte de IA hay un ejemplo
            oficial con una RTX 4090, una de las mejores. Así queda en euros:
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Una RTX 4090 con 100 horas de trabajo a la semana</th><th>Al mes</th></tr></thead>
            <tbody>
              <tr><td>Cobra 81,67 RENDER, a 0,916 €</td><td className="es-num">75 €</td></tr>
              <tr><td>Luz: 433 horas, si el equipo gasta 500 W y pagas 0,15 € por kWh</td><td className="es-num">−33 €</td></tr>
              <tr><td><strong>Queda, antes de impuestos y desgaste</strong></td><td className="es-num"><strong>42 €</strong></td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">
          Cobro: propuestas RNP-019 y RNP-021, sin contar la subida del 20 % que la RNP-025 aprobó para los nodos. Consumo y precio de la luz: supuestos
          nuestros, pon los tuyos.
        </p>
        <GuiaNota color="coral">
          <div className="gbc-nota-titulo">No compres una tarjeta para esto</div>
          <div className="gbc-nota-cuerpo">
            <p>
              Lo advierte la propia documentación: no compres equipo pensando en Render, porque no se garantiza trabajo. En
              todo 2026, la parte de IA pagó 31.625 RENDER entre todos sus nodos, unos 29.000 euros a precio de hoy.
            </p>
          </div>
        </GuiaNota>
      </GuiaSeccion>

      {/* ── Anuncio de media guía ── */}
      <GuiaAnuncio producto="cursos" variante="compacto" estado={d.estado} />

      {/* ── 5 ── */}
      <GuiaSeccion
        id="tokenomics"
        n={5}
        color="cielo"
        rotulo="Emisión y quema"
        titulo="Cuántos RENDER hay, cuántos se crean y cuántos se queman"
        enUnaLinea="Hay 556 millones en circulación, con un tope de 644. En 2026 se quemó un tercio de lo que se creó: la cantidad sigue subiendo."
      >
        <div className="gbc-body">
          <p>
            Cuando un artista paga, se destruyen RENDER: es la <Termino slug="quema-de-tokens">quema</Termino>. Cada mes, además,
            la red crea una cantidad fija para pagar a los nodos, las ayudas y los gastos. Si se queman más de los que se
            crean, cada vez hay menos.
          </p>
          <p>
            En 2026 se crearon 5,79 millones y se quemaron 1,98: <strong>34 de cada 100</strong>. Diciembre fue el primer mes del
            año en que se quemó más de lo que se creó. Desde ese mes se emiten 380.284 RENDER en vez de 492.132.
          </p>
        </div>
        <PanelDatos color="menta" rotulo="RENDER quemados en 2026, mes a mes" titulo="Casi un tercio del año, en diciembre">
          <ul className="render-barras gbc-pasteles">
            {QUEMA.map((f) => (
              <li key={f.nombre}>
                <span className="render-barra-nombre">{f.nombre}</span>
                <span className="render-barra" aria-hidden="true"><i style={{ width: `${f.ancho}%` }} /></span>
                <strong>{f.cifra}</strong>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <p className="gbc-fuente">Panel oficial de la fundación. Trabajos de imágenes 3D, sin la parte de IA ni Salad. Diciembre, contado hasta el día 28.</p>
        <GuiaNota color="amarillo">
          <div className="gbc-nota-titulo">Un mes no hace tendencia</div>
          <div className="gbc-nota-cuerpo">
            <p>
              El panel suma también las quemas pagadas con ayudas y con fondos que tenía la red. No son todas clientes que
              vienen de fuera. Para hablar de cambio harían falta varios meses seguidos como diciembre.
            </p>
          </div>
        </GuiaNota>
        <div className="gbc-body" style={{ marginTop: 28 }}>
          <p>
            Hay un detalle que sorprende: los trabajos se pagan en euros. Si el token vale más, con el mismo gasto se queman
            menos. Compruébalo:
          </p>
        </div>

        <GuideRenderTokenomics />

        <GuiaCaptura archivo="/capturas/render/emision-y-quema.webp">
          Lo que se crea cada mes está escrito de antemano y va bajando. En gris, lo previsto hasta 2028.
        </GuiaCaptura>
      </GuiaSeccion>

      {/* ── 6 ── */}
      <GuiaSeccion
        id="rndr"
        n={6}
        color="lila"
        rotulo="El cambio de token"
        titulo="RNDR y RENDER: qué diferencia hay y cómo cambiarlos"
        enUnaLinea="RNDR es el token antiguo, en Ethereum; RENDER es el actual, en Solana. Se cambian uno por uno en el portal oficial."
      >
        <div className="gbc-body">
          <p>
            La comunidad votó en 2023 pasar de Ethereum a <Link href="/guias/solana">Solana</Link> porque las operaciones son más
            baratas y rápidas. El token nuevo salió en noviembre de ese año. Todavía quedan <strong>74,8 millones de RNDR sin
            cambiar</strong>, un 14 % de los que hubo en Ethereum.
          </p>
          <p>
            Los RNDR antiguos ya no sirven para pagar en la red ni para votar. No hemos encontrado una fecha límite para
            cambiarlos.
          </p>
          <h3>Cómo pasar de RNDR a RENDER</h3>
          <ol>
            <li><strong>Mira dónde los tienes.</strong> Si están en un <Termino slug="exchange">exchange</Termino>, lo normal es que ya los haya cambiado. Kraken lo hizo en julio de 2024.</li>
            <li><strong>Si están en tu cartera, prepara dos.</strong> La de Ethereum, con algo de ETH para la <Termino slug="gas">comisión</Termino>, y una de Solana.</li>
            <li><strong>Escribe tú la dirección.</strong> El portal es upgrade.rendernetwork.com. No entres desde un anuncio ni desde un mensaje.</li>
            <li><strong>Cambia una cantidad sin decimales.</strong> La guía oficial calcula entre 15 y 20 minutos.</li>
            <li><strong>Comprueba que ha llegado.</strong> El cambio va en un solo sentido: no hay vuelta a RNDR.</li>
          </ol>
        </div>
        <GuiaCaptura archivo="/capturas/render/migrar-rndr.webp">
          El portal oficial empieza pidiendo que compruebes la dirección, porque hay copias falsas que vacían la cartera.
        </GuiaCaptura>
      </GuiaSeccion>

      {/* ── 7 ── */}
      <GuiaSeccion
        id="competencia"
        n={7}
        color="amarillo"
        rotulo="Comparación"
        titulo="Render frente a Akash, io.net, Aethir y Bittensor"
        enUnaLinea="Render destaca en imágenes 3D. Para inteligencia artificial compite con redes que nacieron para eso o para alquilar servidores."
      >
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Red</th><th>A qué se dedica</th><th>Capitalización</th></tr></thead>
            <tbody>
              <tr><td><strong>Render</strong></td><td>Imágenes y vídeo 3D; empieza con la IA</td><td className="es-num">510 M€</td></tr>
              <tr><td><strong><Link href="/guias/bittensor">Bittensor</Link></strong></td><td>Paga a grupos que compiten en tareas de IA. No es un alquiler de tarjetas</td><td className="es-num">1.927 M€</td></tr>
              <tr><td><strong>Akash</strong></td><td>Alquiler de servidores y GPU por subasta: gana quien ofrece el precio más bajo</td><td className="es-num">96 M€</td></tr>
              <tr><td><strong>Aethir</strong></td><td>GPU de gama empresarial para IA y videojuegos en la nube</td><td className="es-num">48 M€</td></tr>
              <tr><td><strong>io.net</strong></td><td>GPU por horas para programas de IA</td><td className="es-num">27 M€</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">Capitalización: CoinGecko, 28 de diciembre de 2026. Actividad: web de cada red.</p>
        <div className="gbc-body" style={{ marginTop: 28 }}>
          <p>
            La ventaja de Render es que su creadora hace el programa con el que trabajan muchos artistas. Es también una
            dependencia: si OctaneRender perdiera usuarios, la red lo notaría. Y fuera del mundo cripto están las granjas de
            render de siempre y las nubes de Amazon o Google.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── 8 ── */}
      <GuiaSeccion
        id="precio"
        n={8}
        color="menta"
        rotulo="El precio"
        titulo="¿Puede subir Render? La cuenta, sin pronóstico"
        enUnaLinea="Puede subir y puede bajar. Para volver a su récord de 12,42 euros tendría que valer 13,6 veces más que hoy."
      >
        <div className="gbc-body">
          <p>
            El 28 de diciembre de 2026, 1 RENDER costaba <strong>0,916 euros</strong>. Es un 92,6 % menos que su máximo, del 17 de
            marzo de 2024. En un año había bajado un 27 %.
          </p>
          <p>
            Para saber si un precio es razonable, multiplícalo por las monedas que hay. El resultado es la{" "}
            <Termino slug="market-cap">capitalización</Termino>:
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Si 1 RENDER valiera…</th><th>Todos valdrían</th><th>Para comparar</th></tr></thead>
            <tbody>
              <tr><td className="es-num"><strong>0,92 €</strong></td><td className="es-num">510 M€</td><td>Hoy</td></tr>
              <tr><td className="es-num"><strong>2,21 €</strong></td><td className="es-num">1.230 M€</td><td>El precio más alto del último año, en enero de 2026</td></tr>
              <tr><td className="es-num"><strong>5 €</strong></td><td className="es-num">2.782 M€</td><td>Más que Bittensor hoy</td></tr>
              <tr><td className="es-num"><strong>12,42 €</strong></td><td className="es-num">6.910 M€</td><td>Su récord, de marzo de 2024</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">CoinGecko, con 556,3 millones de RENDER en circulación. Multiplicaciones nuestras.</p>
        <div className="gbc-body" style={{ marginTop: 28 }}>
          <h3>Qué lo ayudaría y qué lo frena</h3>
          <ul>
            <li><strong>A favor:</strong> más trabajos de pago, varios meses quemando más de lo que se crea y que la parte de IA deje de ser testimonial.</li>
            <li><strong>En contra:</strong> el uso no creció entre enero y octubre de 2026, se siguen creando tokens y hay mucha competencia.</li>
          </ul>
          <p>
            <strong>¿Es buena inversión?</strong> No podemos decírtelo, y desconfía de quien te dé un precio para 2030. Mira dos cifras:
            en diez meses se gastaron 1,78 millones de euros en la red, y todos los RENDER juntos valen 510. Quien compra hoy
            paga por un crecimiento que aún no ha llegado.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── 9 ── */}
      <GuiaSeccion
        id="espana"
        n={9}
        color="cielo"
        rotulo="Si vives en España"
        titulo="Render desde España: comprar, retirar y Hacienda"
        enUnaLinea="RENDER se compra con euros en Kraken, Bitvavo y Bit2Me. Al retirarlo se usa la red Solana, y al venderlo o cambiarlo se declara."
      >
        <div className="gbc-body">
          <p>
            <strong>Comprar.</strong> El 28 de diciembre de 2026 tenían RENDER con euros Kraken, Bitvavo y Bit2Me, tres
            plataformas autorizadas bajo <Termino slug="mica">MiCA</Termino>.
          </p>
          <p>
            <strong>Retirar.</strong> Bitvavo cobra 0,61 RENDER, unos 56 céntimos, y pide sacar al menos 1,1. Elige la red Solana y
            una <Termino slug="wallet">wallet</Termino> que la admita. Si envías a una dirección equivocada, no hay forma de
            deshacerlo.
          </p>
          <p>
            <strong>Vender para sacar el dinero.</strong> Vendes RENDER por euros en la plataforma y los pasas a tu banco. La
            diferencia con lo que pagaste es una <Termino slug="ganancia-patrimonial">ganancia o una pérdida</Termino> y va en la
            Renta. El criterio de Hacienda es que se venden primero los más antiguos, el método <Termino slug="fifo">FIFO</Termino>.
          </p>
          <p>
            <strong>Cambiar RNDR por RENDER.</strong> En una consulta de 2025, la V2513-25, Hacienda trató el paso de un token a otro
            como una <Termino slug="permuta">permuta</Termino>, que tributa como una venta. Guarda la fecha y el valor de ese día.
          </p>
          <p>
            <strong>Cobrar por tu GPU.</strong> No hemos encontrado una respuesta de Hacienda sobre este caso. Apunta cada
            cobro con su valor en euros y consúltalo con un asesor.
          </p>
        </div>
        <p className="gbc-fuente">
          Mercados y retirada: API y web de cada plataforma, 28 de diciembre de 2026. El método completo, en{" "}
          <Link href="/guias/fiscalidad-cripto-espana">la guía de fiscalidad de las criptomonedas</Link>.
        </p>
      </GuiaSeccion>

      {/* ── 10 ── */}
      <GuiaSeccion
        id="riesgos"
        n={10}
        color="coral"
        rotulo="Lo que puede salir mal"
        titulo="Los riesgos de Render"
        enUnaLinea="OTOY guarda casi uno de cada cinco RENDER, se crean más de los que se queman y el uso de la red no creció en 2026."
      >
        <div className="gbc-body">
          <ul>
            <li><strong>El precio.</strong> Quien puso 100 euros en el máximo de 2024 tiene hoy unos 7,40. Esa <Termino slug="volatilidad">volatilidad</Termino> puede repetirse.</li>
            <li><strong>Mucho en pocas manos.</strong> Dos carteras de la tesorería de OTOY suman 105,6 millones de RENDER, cerca del 19 % de los que circulan. Si vendiera, el precio lo notaría.</li>
            <li><strong>Más oferta cada mes.</strong> En 2026 entraron 3,8 millones de RENDER más de los que se quemaron, un 0,7 % del total.</li>
            <li><strong>Uso subvencionado.</strong> Una parte de los trabajos se paga con ayudas de la fundación. Si se acaban, puede bajar la actividad.</li>
            <li><strong>Un token que se puede congelar.</strong> El contrato de Solana permite bloquear los RENDER de una cartera. La fundación dice que lo mantiene como protección.</li>
            <li><strong>Las webs falsas.</strong> El cambio de RNDR atrae a estafadores. No hay ningún <Termino slug="airdrop">airdrop</Termino> por hacerlo, y los administradores no escriben primero por privado.</li>
          </ul>
        </div>
        <p className="gbc-fuente">Panel y preguntas frecuentes de la fundación, y contrato del token en Solana. Leído el 28 de diciembre de 2026.</p>
        <DisclaimerRiesgo variante="general" />
      </GuiaSeccion>

      {/* ── Vídeo ── */}
      <section id="video" className="gbc-section">
        <div className="gbc-gc">
          <GuideVideoEmbed youtubeId="tPUQUnytU_Q" title="¿Qué es Render Network? Explicado" />
        </div>
      </section>

      {/* ── 11 ── */}
      <GuiaSeccion
        id="preguntas"
        n={11}
        color="lila"
        rotulo="Dudas sueltas"
        titulo="Preguntas frecuentes sobre Render"
      >
        <div className="gbc-body render-preguntas">
          <h3>¿Se puede hacer staking de RENDER?</h3>
          <p>No en la red: en su documentación no hemos encontrado ningún programa de <Termino slug="staking">staking</Termino>. Si una plataforma te ofrece intereses por tus RENDER, los paga ella, con su propio riesgo. Lee de dónde sale el dinero.</p>
          <h3>¿Es Render una criptomoneda fiable?</h3>
          <p>Es un proyecto real, con un producto que funciona, clientes y datos públicos. Eso no hace segura la inversión: el token ha perdido un 92,6 % desde su máximo y depende mucho de una sola empresa.</p>
          <h3>¿Puedo ganar dinero con mi GPU en Render?</h3>
          <p>Algo, si ya tienes la tarjeta y la luz te sale barata. La media sale a unos 13 euros por semana antes de electricidad, y puede que no te llegue trabajo. Comprar un equipo solo para esto no lo recomienda ni la propia red.</p>
          <h3>¿Sigo teniendo RNDR si no hago el cambio?</h3>
          <p>Sí, siguen en tu cartera de Ethereum. Pero ya no valen para pagar en la red ni para votar. El cambio es de uno por uno.</p>
          <h3>¿Qué tarjeta gráfica necesito para Render?</h3>
          <p>Una NVIDIA con al menos 6 GB de memoria, y mejor con 8 o más. El ordenador debe tener también 32 GB de RAM. Para las imágenes 3D no sirven las tarjetas de AMD, porque la red usa CUDA, una tecnología propia de NVIDIA.</p>
          <h3>¿Llegará Render a 10 euros?</h3>
          <p>Nadie lo sabe. Con los RENDER que hay hoy, a 10 euros valdrían unos 5.560 millones, casi once veces más que ahora. Ya estuvo por encima: en marzo de 2024 llegó a 12,42.</p>
          <h3>¿Por qué está bajando Render?</h3>
          <p>No hay una causa única que se pueda demostrar. Sí hay dos datos de la propia red: el gasto de enero a octubre de 2026 fue un 3 % menor que el año anterior, y se crearon más tokens de los que se quemaron. El resto del mercado también influye.</p>
        </div>
      </GuiaSeccion>

      {/* ── Anuncio final ── */}
      <GuiaAnuncio producto="portfolio" estado={d.estado} />

      {/* ── QUIZ ── */}
      <section id="quiz" className="gbc-section">
        <div className="gbc-gc">
          <h2 className="sr-only">Comprueba lo que sabes de Render</h2>
          {d.isRegistered ? <GuideRenderQuiz /> : <GuideQuizCuenta slug={SLUG} />}
        </div>
      </section>

      <GuiaFinal slug={SLUG}>
        <GuideInteractions {...d.interacciones} />
      </GuiaFinal>

      <Footer />
    </div>
  );
}
