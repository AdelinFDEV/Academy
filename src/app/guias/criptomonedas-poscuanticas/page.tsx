import type { Metadata } from "next";
import { BarChart3, Filter, Layers } from "lucide-react";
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
import GuiaCita from "@/components/guias/GuiaCita";
import Practica from "@/components/guias/Practica";
import Anotacion from "@/components/cuaderno/Anotacion";
import Postit from "@/components/cuaderno/Postit";
import SimboloEstudio, { Llave } from "@/components/cuaderno/SimboloEstudio";
import { datosDeGuia } from "@/lib/guiaDatos";
import GuidePoscuanticasLiquidez from "./GuidePoscuanticasLiquidez";
import GuidePoscuanticasQuiz from "./GuidePoscuanticasQuiz";
import "./criptomonedas-poscuanticas.css";

/**
 * Guía «Criptomonedas poscuánticas» (08-12-2026).
 * Consulta objetivo: «criptomonedas poscuánticas».
 *
 * Nace del guion del vídeo del canal sobre el análisis de 14 proyectos que
 * publicó Checker1crypto el 6-12-2026. Lo que tiene y las demás no: el
 * criterio «poscuántica por defecto» explicado y aplicado a las 14, cada una
 * de las cinco con sus cifras leídas el día de la revisión, la cuenta de
 * cuánto pesa una compra frente a su volumen diario (calculadora), el dato de
 * lo que valen las cinco frente a las nueve, y el ángulo de España: dónde se
 * pueden comprar con MiCA en vigor y qué ve Hacienda.
 *
 * LO QUE CADUCA, y de dónde sale cada cifra (todo leído el 08-12-2026; el
 * detalle, en informes/guia-criptomonedas-poscuanticas-hoja-de-datos.md):
 *  · Precios, capitalizaciones, volúmenes, máximos y mercados: CoinGecko.
 *  · Fechas de arranque, firmas y suministro: webs y documentación oficiales.
 *  · Las 14 y su clasificación: hilo de Checker1crypto del 6-12-2026.
 * Al revisarla se cambian también CINCO y GRUPOS aquí, VOLUMENES y EUR_USD en
 * la llamada a GuidePoscuanticasLiquidez, y las preguntas 3 y 4 del quiz.
 */
export const metadata: Metadata = {
  alternates: { canonical: "/guias/criptomonedas-poscuanticas" },
  title: "Criptomonedas poscuánticas: las 5 de verdad",
  description:
    "Criptomonedas poscuánticas de verdad: de 14 que lo dicen, 5 firman así desde su primer bloque. Quantus, QRL, Abelian, Mochimo y Cellframe, con cifras.",
  openGraph: {
    title: "Criptomonedas poscuánticas: solo 5 de 14 lo son de verdad",
    description:
      "Quantus, QRL, Abelian, Mochimo y Cellframe: qué hace cada una, si alguien las usa y por qué QANX no pasa el corte. Con calculadora de liquidez y quiz.",
    type: "article",
  },
};

const SLUG = "criptomonedas-poscuanticas";

const SECCIONES = [
  { id: "que-es", label: "Qué es" },
  { id: "las-14", label: "Las 14" },
  { id: "de-un-vistazo", label: "Las 5, de un vistazo" },
  { id: "quantus", label: "Quantus" },
  { id: "qrl", label: "QRL" },
  { id: "abelian", label: "Abelian" },
  { id: "mochimo", label: "Mochimo" },
  { id: "cellframe", label: "Cellframe" },
  { id: "cual-se-usa", label: "Cuál se usa" },
  { id: "espana", label: "Desde España" },
  { id: "riesgos", label: "Riesgos" },
  { id: "preguntas", label: "Preguntas" },
  { id: "quiz", label: "Quiz" },
];

/** Las cinco, de un vistazo. CoinGecko y webs oficiales, 8-12-2026. */
const CINCO = [
  { nombre: "Quantus", ticker: "QTC", firma: "ML-DSA, el estándar del NIST", desde: "9 de septiembre de 2026", red: "Minería (prueba de trabajo)", valor: "≈ 13,6 millones $" },
  { nombre: "QRL", ticker: "QRL", firma: "XMSS, basada en hash", desde: "26 de junio de 2018", red: "Minería (prueba de trabajo)", valor: "≈ 122 millones $" },
  { nombre: "Abelian", ticker: "ABEL", firma: "Retículos, esquema propio", desde: "17 de abril de 2022", red: "Minería (prueba de trabajo)", valor: "≈ 17 millones $" },
  { nombre: "Mochimo", ticker: "MCM", firma: "WOTS+, basada en hash", desde: "25 de junio de 2018", red: "Participación, desde el 11-10-2026", valor: "≈ 2,4 millones $" },
  { nombre: "Cellframe", ticker: "CELL", firma: "Dilithium y otras, intercambiables", desde: "12 de julio de 2023", red: "Participación", valor: "≈ 3 millones $" },
];

/** Lo que vale cada grupo, en millones de dólares. CoinGecko, 8-12-2026. */
const GRUPOS = [
  { nombre: "Las 5 poscuánticas de verdad", millones: 158, cifra: "158" },
  { nombre: "6 de las 9 a medias o prometidas", millones: 8_091, cifra: "8.091" },
];
const GRUPOS_MAX = Math.max(...GRUPOS.map((g) => g.millones));

/** Las tres preguntas que separan una poscuántica de verdad de una que lo anuncia. */
const FILTRO = [
  { titulo: "¿Firma así desde el primer bloque?", texto: "No vale que la protección sea opcional, esté en una red de pruebas o vaya a llegar con la próxima versión. Tiene que ser la forma normal de firmar de la red, para todos." },
  { titulo: "¿Compras la moneda en su propia red?", texto: "Muchas cotizan como copia en Ethereum, BNB Chain o Solana. Esa copia firma con la curva elíptica de la red donde vive, y no tiene la protección." },
  { titulo: "¿Cuánto dinero mueve de verdad?", texto: "El volumen diario dice si puedes entrar y salir sin mover el precio, y si alguien, además de quien especula, la usa." },
];

export default async function CriptomonedasPoscuanticasPage() {
  const d = await datosDeGuia(SLUG);

  return (
    <div className="gbc-wrap">
      <GuideBreadcrumbJsonLd slug={SLUG} />
      <SiteNav {...d.nav} />

      <GuiaIndice slug={SLUG} secciones={SECCIONES} />

      <header className="gbc-hero">
        <h1 className="gbc-hero-title">
          Criptomonedas poscuánticas:<br />
          <span className="gbc-hero-gold">las 5 que lo son de verdad</span>
        </h1>
        <p className="gbc-respuesta">
          <SimboloEstudio tipo="estrella" margen className="gbc-respuesta-estrella" retraso={200} />
          <strong><Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>Las criptomonedas poscuánticas de verdad firman cada operación, desde su primer bloque, con un sistema que un ordenador cuántico no sabe romper.</Anotacion></strong>{" "}
          De 14 que lo dicen, <Anotacion tipo="underline" color="var(--azul)" grosor={2} retraso={1300}>solo 5 cumplen: Quantus, QRL, Abelian, Mochimo y Cellframe</Anotacion>.
          Funcionan, pero son pequeñas: juntas valen unos 158 millones de dólares, se negocian poco y casi nadie las
          usa todavía para pagar.
        </p>
        <p className="gbc-revisado">Revisada el <strong>8 de diciembre de 2026</strong> · Datos: CoinGecko, las webs oficiales de cada proyecto y el análisis de Checker1crypto</p>
      </header>

      {/* ── 1 ── */}
      <GuiaSeccion
        id="que-es"
        n={1}
        color="cielo"
        rotulo="Lo básico"
        titulo="Qué es una criptomoneda poscuántica de verdad"
        enUnaLinea="Es poscuántica de verdad la red que firma todo, desde el primer bloque y sin activar nada, con un sistema resistente a un ordenador cuántico."
        pegatina="/cuaderno/pasaporte-sello-pegatina.webp"
      >
        <div className="gbc-body">
          <p>
            Cada vez que mueves una criptomoneda, tu <Termino slug="wallet">cartera</Termino> lo autoriza con una{" "}
            <Termino slug="firma-digital">firma digital</Termino>. En Bitcoin o Ethereum esa firma se apoya en la{" "}
            <Termino slug="curva-eliptica">curva elíptica</Termino>, y{" "}
            <Anotacion tipo="underline" color="var(--azul)" grosor={2} retraso={200}>un ordenador cuántico lo bastante grande podría romperla</Anotacion>.
            Por qué, y cuándo podría pasar, lo explica la guía de{" "}
            <Link href="/guias/computacion-cuantica-bitcoin">computación cuántica y Bitcoin</Link>.
          </p>
          <p>
            Las criptomonedas poscuánticas firman con otra cosa: con la{" "}
            <Termino slug="criptografia-poscuantica">criptografía poscuántica</Termino>, algoritmos que funcionan en un
            ordenador normal y que no se sabe romper con uno cuántico. Los más usados son de dos familias: la{" "}
            <Termino slug="criptografia-de-reticulos">criptografía de retículos</Termino> y la{" "}
            <Termino slug="firma-basada-en-hash">firma basada en hash</Termino>.
          </p>
          <p>
            Pero decir «resistente a la cuántica» es fácil. Lo que cuenta es{" "}
            <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>«poscuántica por defecto»</Anotacion>:
            que desde el primer bloque <strong>todas</strong> las firmas de la red, las que autorizan que muevas tus
            monedas, usen ese sistema. Sin que tengas que activar nada. Hay cuatro niveles, y solo el primero cuenta:
          </p>
        </div>

        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Nivel</th><th>Qué significa</th><th>¿Te protege hoy?</th></tr></thead>
            <tbody>
              <tr><td><strong>Por defecto</strong></td><td>Toda la red firma así desde el primer bloque</td><td>Sí, siempre que tengas la moneda en su propia red</td></tr>
              <tr><td><strong>Opcional</strong></td><td>Cada usuario tiene que activarlo en su cuenta</td><td>Solo si lo activas tú, y casi nadie lo hace</td></tr>
              <tr><td><strong>En pruebas</strong></td><td>Funciona en una red de ensayo, no en la de verdad</td><td>No</td></tr>
              <tr><td><strong>Prometido</strong></td><td>Está en la hoja de ruta, con o sin fecha</td><td>No</td></tr>
            </tbody>
          </table>
        </div>
      </GuiaSeccion>

      {/* ── 2 ── */}
      <GuiaSeccion
        id="las-14"
        n={2}
        color="lila"
        rotulo="El análisis"
        titulo="Por qué solo 5 de 14 criptomonedas poscuánticas pasan el corte"
        enUnaLinea="De 14 proyectos que se anuncian como poscuánticos, 9 lo son a medias, en pruebas o solo en promesa; QANX, entre ellos."
      >
        <div className="gbc-body">
          <p>
            El sábado 6 de diciembre de 2026, la cuenta de X Checker1crypto publicó 14 fichas, una por proyecto, a las
            que llamó «pasaportes poscuánticos». Cada una dice qué firma usa, cuánto vale, dónde se negocia y cuál es su
            pega. Y las separa en dos grupos: <strong>las 5 que son poscuánticas por defecto y las 9 que no</strong>.
            Nosotros no damos su lista por buena: hemos comprobado cada una de las cinco en su web, su código y su
            explorador, y lo que no cuadra está dicho en su apartado.
          </p>
          <p>
            Las nueve se quedan a medias por razones distintas. En Algorand, NEAR o Starknet la protección es opcional:
            cada usuario tiene que activarla en su cuenta. En Algorand, por ejemplo,{" "}
            <Anotacion tipo="underline" color="var(--lila)" grosor={2} animar={false}>solo unas 2.000 cuentas lo habían hecho en octubre</Anotacion>,
            según la prensa especializada. En Sui, Tezos y QANplatform solo funciona en una red de pruebas.
          </p>
          <p>
            No es el único recuento. El de la auditora CertiK, que sigue 53 redes y se publicó el 7 de diciembre, es
            aún más estricto: solo da como poscuánticas por defecto a QRL, Abelian y Tidecoin, una moneda todavía más
            pequeña. Quantus y Mochimo no entraban en él, y a Cellframe le contaba una sola transacción como prueba.
            La conclusión de los dos es la misma: son muy pocas.
          </p>
        </div>

        <Postit color="coral" giro={1.5}>
          <SimboloEstudio tipo="exclamacion" color="coral" className="postit-esquina" retraso={400} />
          <div className="postit-titulo">Por qué QANX no pasa el corte</div>
          <div className="postit-cuerpo">
            <p>
              QANX, la moneda de QANplatform, se disparó con el susto de la cuántica junto a QRL y Quantus. Pero hoy
              vive en Ethereum y en BNB Chain como un token normal,{" "}
              <Anotacion tipo="underline" color="var(--coral)" grosor={2} animar={false}>con la misma firma que un ordenador cuántico podría romper</Anotacion>.
              Su red propia, la poscuántica, no ha salido y no tiene fecha.
            </p>
          </div>
        </Postit>

        <div className="gbc-body">
          <p>
            Es una distinción que importa porque el mercado no la hace. Una moneda que lleva «quantum» en el nombre o
            en la web sube igual con el miedo, la proteja o no. Las cinco criptomonedas poscuánticas que sí pasan el corte son{" "}
            <strong>Quantus, QRL, Abelian, Mochimo y Cellframe</strong>, y son tan distintas entre sí que cada una
            tiene su apartado.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── 3 ── */}
      <GuiaSeccion
        id="de-un-vistazo"
        n={3}
        color="menta"
        rotulo="La comparación"
        titulo="Las cinco criptomonedas poscuánticas, de un vistazo"
        enUnaLinea="Dos firman con hash, una con retículos, una con el estándar del NIST y otra con varias; la mayor vale unos 122 millones."
      >
        <div className="gbc-body">
          <p>
            Antes de ver estas criptomonedas poscuánticas una a una, esto es lo que las separa. La ficha de cada una dice con qué
            firma, desde cuándo, cómo se sostiene la red y su <Termino slug="market-cap">capitalización</Termino>, lo
            que valen todas sus monedas juntas.
          </p>
        </div>

        <PanelDatos
          color="lila"
          icono={<Layers size={20} strokeWidth={2.6} />}
          rotulo="Las cinco, ficha a ficha"
          titulo="Juntas, unos 158 millones de dólares"
        >
          <ul className="pq-fichas gbc-pasteles">
            {CINCO.map((c) => (
              <li key={c.nombre}>
                <h3>{c.nombre}<small>{c.ticker}</small></h3>
                <dl>
                  <dt>Firma</dt><dd>{c.firma}</dd>
                  <dt>Desde</dt><dd>{c.desde}</dd>
                  <dt>Red</dt><dd>{c.red}</dd>
                  <dt>Vale</dt><dd>{c.valor}</dd>
                </dl>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <p className="gbc-fuente">
          Capitalización: CoinGecko, 8 de diciembre de 2026. Firmas y fechas: webs y documentación oficiales de cada
          proyecto.
        </p>

        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            Dos se sostienen con <Termino slug="prueba-de-trabajo">prueba de trabajo</Termino>, como Bitcoin, y las
            otras con <Termino slug="prueba-de-participacion">prueba de participación</Termino>. Y{" "}
            <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} animar={false}>ninguna se usa todavía en serio para pagar</Anotacion>:
            lo que mueven hoy es poco, y casi todo es especulación.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── Anuncio de media guía ── */}
      <GuiaAnuncio producto="portfolio" variante="compacto" estado={d.estado} />

      {/* ── 4 ── */}
      <GuiaSeccion
        id="quantus"
        n={4}
        color="amarillo"
        rotulo="La recién llegada"
        titulo="Quantus (QTC): la más nueva, con la firma del NIST"
        enUnaLinea="Quantus arrancó en septiembre de 2026 con ML-DSA, envíos que se pueden deshacer y direcciones privadas; circula menos del 2 % de sus monedas."
      >
        <div className="gbc-body">
          <p>
            Quantus es una red propia, minada como Bitcoin y pensada para guardar valor a salvo de la cuántica. Arrancó
            el <strong>9 de septiembre de 2026</strong>, y firma con ML-DSA, el sistema que aprobó en agosto de 2024 el
            NIST, el organismo de estándares de Estados Unidos. Se mina con un cálculo propio, distinto del de Bitcoin.
          </p>
          <p>Tiene dos cosas que casi ninguna otra red tiene:</p>
          <ul>
            <li><strong>Envíos que se pueden deshacer.</strong> Con sus transferencias reversibles puedes ponerle un plazo a un envío y cancelarlo dentro de él si te equivocas de dirección o te roban la clave.</li>
            <li><strong>Direcciones privadas</strong>, que rompen el rastro entre quien envía y quien recibe con una <Termino slug="prueba-de-conocimiento-cero">prueba de conocimiento cero</Termino>.</li>
          </ul>
          <p>
            Su moneda, QTC, copia el límite de Bitcoin: nunca habrá más de 21 millones. Pero no tiene{" "}
            <Termino slug="halving">halving</Termino>: la recompensa baja un poco en cada bloque. El 27 % se creó el
            primer día: un 23 % es de fundadores, equipo e inversores, y un 4 %, de la empresa. Lo de los primeros está{" "}
            <Anotacion tipo="underline" color="var(--lila)" grosor={2} animar={false}>bloqueado hasta septiembre de 2027</Anotacion>, y
            desde entonces se libera poco a poco durante tres años, un <Termino slug="vesting">vesting</Termino> que acaba hacia 2030.
          </p>
          <p>
            Aquí está la pega. Hoy circula menos del 2 % de sus monedas, así que su precio se mueve muchísimo: subió un
            142 % entre el 1 y el 6 de diciembre, y solo el día 6 cayó un 34 %. Y casi nadie compra QTC en su propia
            red. Casi todo lo que se negocia es una copia, un <Termino slug="token-envuelto">token envuelto</Termino>{" "}
            que vive en Solana o en NEAR; el resto, en tres exchanges pequeños.{" "}
            <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} animar={false}>Esas redes no son poscuánticas, así que esa copia no tiene la protección.</Anotacion>
          </p>
          <p>
            ¿Se usa? La red es real: su web muestra unos 250 equipos conectados. Pero hoy se mina y se especula, no se
            paga con ella. Toda Quantus vale unos 13,6 millones de dólares, un 81 % menos que en su máximo del 8 de
            octubre.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── 5 ── */}
      <GuiaSeccion
        id="qrl"
        n={5}
        color="cielo"
        rotulo="La veterana"
        titulo="QRL: ocho años firmando con hash"
        enUnaLinea="QRL funciona desde 2018 con firmas XMSS de un solo uso por llave; es la mayor de las cinco, pero mueve el 0,13 % de su valor al día y su 2.0 no tiene fecha."
        pegatina="/cuaderno/llave-lista-pegatina.webp"
      >
        <div className="gbc-body">
          <p>
            QRL son las siglas en inglés de «libro de cuentas resistente a la cuántica». Funciona desde el{" "}
            <strong>26 de junio de 2018</strong>, y desde el primer bloque todas sus firmas usan XMSS, un sistema basado en la{" "}
            <Termino slug="funcion-hash">función hash</Termino>, el mismo tipo de cálculo con el que mina Bitcoin.
          </p>
          <p>
            Lo que la hace única es que lleva ocho años funcionando sin parar. Pero su firma tiene una regla rara.{" "}
            <Anotacion tipo="underline" color="var(--azul)" grosor={2} retraso={200}>Cada dirección trae una lista de llaves, y cada llave sirve para firmar una sola vez.</Anotacion>{" "}
            Por defecto son 1.024, y tu cartera va tachando las que ya usó. Si por error firmas dos veces con la misma, esa dirección deja de ser
            segura.
          </p>
          <p>
            Su moneda también se llama QRL. Nunca habrá más de 105 millones: 65 millones se crearon al principio y los
            otros 40 se minan poco a poco durante unos 200 años. Hoy vale unos 1,55 dólares,{" "}
            <Anotacion tipo="circle" junta animar={false}>un 59 % menos</Anotacion> que en su{" "}
            <Termino slug="ath">máximo histórico</Termino>, de enero de 2018.
          </p>
          <p>
            Es la más grande de las cinco: todas sus monedas juntas valen unos 122 millones de dólares. Pero se compra y
            se vende muy poco. En un día normal se mueven unos 155.000 dólares, y solo en tres{" "}
            <Termino slug="exchange">exchanges</Termino> pequeños; uno de ellos, MEXC, concentra tres cuartas partes. Es poco más de una moneda de cada mil, y con tan poco{" "}
            <Termino slug="volumen">volumen</Termino>, una compra o una venta grande mueve mucho el precio.
          </p>
        </div>

        <Postit color="amarillo" giro={-1.5}>
          <SimboloEstudio tipo="nb" color="naranja" className="postit-esquina" retraso={400} />
          <div className="postit-titulo">QRL 2.0: lo que promete, y lo que falta</div>
          <div className="postit-cuerpo">
            <p>
              Su gran apuesta es una red nueva. Permitirá crear aplicaciones encima, como en
              Ethereum, se sostendrá con prueba de participación y firmará con ML-DSA, la firma del NIST que usa
              Quantus. A mediados de noviembre, la revisión de seguridad del código iba por el 70 %, y el 4 de diciembre
              anunció una versión candidata para probar.{" "}
              <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} animar={false}>Su web lo dice claro: todavía no tiene fecha.</Anotacion>
            </p>
          </div>
        </Postit>
      </GuiaSeccion>

      {/* ── 6 ── */}
      <GuiaSeccion
        id="abelian"
        n={6}
        color="lila"
        rotulo="La privada"
        titulo="Abelian (ABEL): poscuántica y privada a la vez"
        enUnaLinea="Abelian firma con retículos desde 2022 y ofrece tres niveles de privacidad, pero solo cotiza en un exchange y mueve unos 28.000 dólares al día."
        pegatina="/cuaderno/camaleon-antifaz-pegatina.webp"
      >
        <div className="gbc-body">
          <p>
            Abelian es una red que se mina desde el <strong>17 de abril de 2022</strong>, como Bitcoin, y quiere dos
            cosas a la vez: estar a salvo de la cuántica y ser privada. Para firmar usa retículos, el mismo tipo de
            matemáticas que la firma del NIST, aunque con un esquema propio, y los lleva desde su primer bloque.
          </p>
          <p>Su rasgo único son tres niveles de privacidad, que llegaron con una actualización en el bloque 300.000:</p>
          <ul>
            <li><strong>Transparente</strong>, como Bitcoin: todo el mundo ve quién envía, quién recibe y cuánto.</li>
            <li><strong>Oculto</strong>, que esconde las tres cosas, como hace una <Termino slug="moneda-de-privacidad">moneda de privacidad</Termino>.</li>
            <li><strong>Auditable</strong>: privado para todo el mundo menos para quien tú elijas, con una <Termino slug="clave-de-visualizacion">clave de visualización</Termino>. Así puedes enseñarle tus movimientos a quien te los pida sin que los vea nadie más. En diciembre de 2026, las carteras oficiales todavía no lo permitían.</li>
          </ul>
          <p>
            Su moneda, ABEL, tendrá unos 225 millones como máximo, y se crea minando. La recompensa va por etapas: la
            primera duró algo más de tres años y las siguientes duran unos seis y medio. Hoy paga 64 ABEL por bloque, y
            la moneda vale unos 11 céntimos de dólar,{" "}
            <Anotacion tipo="circle" junta animar={false}>un 92 % menos</Anotacion> que en su máximo de enero de 2024.
          </p>
        </div>

        <div className="gbc-body">
          <p>
            La pega tiene nombre propio. El 7 de octubre de 2026, Vitalik Buterin, cofundador de Ethereum, lanzó un
            aviso en X que no hablaba de los ordenadores cuánticos, sino de la inteligencia artificial:
          </p>
        </div>

        <GuiaCita persona="vitalik-buterin" fuente="en X, el 7 de octubre de 2026" parafrasis>
          La inteligencia artificial podría encontrar en unos dos años atajos matemáticos que debiliten la
          criptografía de retículos. Para el cifrado propone llaves unas diez veces más grandes, y para las firmas,
          apostar por las basadas en hash.
        </GuiaCita>

        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            Los retículos son justo la base de las firmas de Abelian, y también de la firma del NIST que usa Quantus.
            Buterin no dijo que estén rotos hoy. Dos días después, Charles Hoskinson, el fundador de Cardano, le contestó que los retículos
            llevan décadas estudiándose a fondo. Y las firmas basadas en hash que propone son las de QRL y Mochimo.
          </p>
          <p>
            ¿Se usa? La red funciona y se mina con fuerza, con tarjetas gráficas y con máquinas hechas solo para ella,
            los <Termino slug="asic">ASIC</Termino>. Pero{" "}
            <Anotacion tipo="underline" color="var(--lila)" grosor={2} animar={false}>se negocian unos 28.000 dólares al día, y en un solo exchange, MEXC</Anotacion>.
            Tecnología real, con muy poca demanda.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── 7 ── */}
      <GuiaSeccion
        id="mochimo"
        n={7}
        color="menta"
        rotulo="La escondida"
        titulo="Mochimo (MCM): la más pequeña, y ya sin minería"
        enUnaLinea="Mochimo firma con WOTS+ desde 2018, cambia de llave sola en cada envío y dejó de minarse en octubre; toda la red vale menos de 2,5 millones."
      >
        <div className="gbc-body">
          <p>
            Mochimo funciona desde el <strong>25 de junio de 2018</strong>, el mismo mes que QRL, y cada transacción
            desde su primer bloque se ha firmado con WOTS+. Es una firma basada en hash, y forma parte del estándar
            que aprobó el NIST en 2024.
          </p>
          <p>
            Como en QRL, cada llave firma una sola vez, pero Mochimo lo resuelve por ti:{" "}
            <Anotacion tipo="underline" color="var(--menta)" grosor={2} retraso={200}>tu cartera cambia de llave sola en cada envío</Anotacion>.
            Y una etiqueta de 20 bytes sustituye a esa llave, que con su firma ocupa 2.208, para que no tengas que manejarla.
          </p>
          <p>
            Y aquí el análisis de las 14 se equivoca. Dice que Mochimo quiere pasar a prueba de participación, sin
            fecha.{" "}
            <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} animar={false}>Ya lo hizo: el 11 de octubre de 2026 dejó de minarse.</Anotacion>{" "}
            Ahora la sostienen quienes bloquean sus monedas, que desde el 1 de noviembre se llevan la mitad de cada
            recompensa. Un detalle que importa: según su explorador, el programa nuevo de los nodos es de código cerrado.
          </p>
          <p>
            Su moneda, MCM, tenía un tope de unos 76 millones mientras se minaba, y tras el cambio no hay uno oficial
            publicado. Circulan unos 28 millones según CoinGecko, y vale unos 8 céntimos de dólar: toda la red vale
            menos de 2,5 millones de dólares. Se negocia en un solo exchange, y en un día normal cambian de manos unos
            5.000 dólares. Es de las más antiguas de las cinco, y casi nadie la mira.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── 8 ── */}
      <GuiaSeccion
        id="cellframe"
        n={8}
        color="amarillo"
        rotulo="La ambiciosa"
        titulo="Cellframe (CELL): la que más hace, y la que más ha fallado"
        enUnaLinea="Cellframe tiene una VPN y un exchange propios y admite varias firmas, pero en 2026 sufrió un ataque, un casi parón y semanas sin nodos de acceso."
      >
        <div className="gbc-body">
          <p>
            Cellframe es una red pensada para montar servicios encima, no solo para enviar monedas. Ya tiene dos
            funcionando: KelVPN, una VPN que oculta tu conexión a internet, y su propio exchange para cambiar unas
            monedas por otras. Toda la red está diseñada desde el principio con firmas poscuánticas, y su red principal
            funciona desde el <strong>12 de julio de 2023</strong>.
          </p>
          <p>
            Su rasgo único es que no se casa con una sola firma. Admite varias familias poscuánticas, como Dilithium,
            Falcon o SPHINCS+, y según el proyecto{" "}
            <Anotacion tipo="underline" color="var(--azul)" grosor={2} retraso={200}>puede cambiar de una a otra sin parar la red</Anotacion>.
            Si un día una se rompe, pasa a la siguiente: justo la defensa que pide el debate sobre los retículos. Con un
            matiz: su firma por defecto es una versión de Dilithium anterior al estándar ML-DSA, y las versiones ya
            estandarizadas llegarán con la 5.9, que aún no ha salido.
          </p>
          <p>
            Su moneda, CELL, casi no tiene monedas por emitir: hay unos 37,7 millones y circulan 37,2. Vale unos 8
            céntimos de dólar,{" "}
            <Anotacion tipo="circle" junta animar={false}>un 99 % menos</Anotacion> que en su máximo de marzo de 2021, y
            toda la red vale unos 3 millones. Y ojo: también hay
            copias de CELL en Ethereum y en BNB Chain, y esas no son poscuánticas.
          </p>
          <p>Pero su historial de 2026 pesa:</p>
          <ul>
            <li><strong>Abril:</strong> un ataque a la empresa que la desarrolla, con engaños a su personal, afectó a las monedas de su <Termino slug="bridge">puente</Termino> con otras redes. Según el equipo, el daño fue de unos 20.000 dólares.</li>
            <li><strong>Septiembre:</strong> el día 21, la red casi dejó de crear bloques.</li>
            <li><strong>Octubre y noviembre:</strong> ataques que la saturaban de peticiones tumbaron sus <Termino slug="nodo">nodos</Termino> de acceso, que no volvieron hasta el 18 de noviembre.</li>
          </ul>
          <p>
            ¿Se usa? Tiene productos de verdad y un explorador propio, pero no publica cifras de uso, y su gran versión,
            la 6.0, sigue sin fecha. Ser poscuántica no arregla los problemas de siempre.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── 9 ── */}
      <GuiaSeccion
        id="cual-se-usa"
        n={9}
        color="cielo"
        rotulo="La pregunta de verdad"
        titulo="Cuál de las criptomonedas poscuánticas se usa de verdad"
        enUnaLinea="Ninguna se usa en serio para pagar, y el mercado paga más de 50 veces más por las que solo prometen protegerse que por las que ya lo están."
      >
        <div className="gbc-body">
          <p>
            Puestas una al lado de la otra, <strong>ninguna se usa todavía en serio para pagar</strong>. Las cinco
            tienen su red funcionando, que ya es más de lo que tienen las otras nueve. Por lo que tienen detrás: QRL y
            Mochimo son las que más años llevan; Abelian, la más completa, por su privacidad; Quantus, la más moderna;
            y Cellframe, la que más productos tiene, y más fallos.
          </p>
          <p>
            Y ahora, el dato que casi nadie ha calculado. Las cinco criptomonedas poscuánticas de verdad valen hoy, todas
            juntas, unos 158 millones de dólares. Solo seis de las nueve que lo son a medias, o que solo lo prometen,
            suman unos 8.091 millones:{" "}
            <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>más de 50 veces más</Anotacion>.
          </p>
        </div>

        <PanelDatos
          color="menta"
          icono={<BarChart3 size={20} strokeWidth={2.6} />}
          rotulo="Lo que vale cada grupo"
          titulo="Se paga más la promesa que la protección"
        >
          <ul className="pq-barras gbc-pasteles">
            {GRUPOS.map((g) => (
              <li key={g.nombre}>
                <span className="pq-barra-nombre">{g.nombre}</span>
                <span className="pq-barra" aria-hidden="true"><i style={{ width: `${(g.millones / GRUPOS_MAX) * 100}%` }} /></span>
                <strong>{g.cifra} M$</strong>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <p className="gbc-fuente">
          Capitalización de cada proyecto: CoinGecko, 8 de diciembre de 2026. La suma por grupos es nuestra.
        </p>

        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            Solo NEAR, que tiene la protección como opción, vale casi 25 veces lo que valen las cinco juntas. Es decir,{" "}
            <Anotacion tipo="underline" color="var(--azul)" grosor={2} animar={false}>el mercado paga más por la promesa de estar protegido que por estarlo ya</Anotacion>.
            Y la otra cara: valen tan poco que con muy poco dinero se mueven mucho. Con el susto de la cuántica, Cellframe
            y Mochimo llegaron a más que doblar su precio en una semana, y las dos devolvieron después buena parte.
          </p>
          <p>
            Esa poca profundidad se puede medir con tu propia compra. Elige una de las cinco y mira qué parte sería de
            todo lo que se negocia en un día, lo que en la jerga se llama <Termino slug="liquidez">liquidez</Termino>:
          </p>
        </div>

        <Practica titulo="¿Cuánto pesa tu compra?">
          <GuidePoscuanticasLiquidez
            eurUsd={1.0857}
            bitcoin={{ id: "btc", nombre: "Bitcoin", volumen: 38_817_713_079 }}
            monedas={[
              { id: "qrl", nombre: "QRL", volumen: 155_126 },
              { id: "qtc", nombre: "Quantus", volumen: 916_380 },
              { id: "abel", nombre: "Abelian", volumen: 28_111 },
              { id: "mcm", nombre: "Mochimo", volumen: 4_514 },
              { id: "cell", nombre: "Cellframe", volumen: 208_000 },
            ]}
          />
        </Practica>

        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            Con 5.000 euros, en Mochimo serías tú solo más de un día entero de mercado; en Bitcoin, una fracción
            invisible. Cuando el volumen es tan bajo, el precio que ves en pantalla no es el que pagas: el{" "}
            <Termino slug="impacto-en-el-precio">impacto en el precio</Termino> de tu propia orden lo empeora, y
            al vender pasa lo mismo al revés.
          </p>
          <p>Así que, ante cualquier lista de criptomonedas poscuánticas, hazte estas tres preguntas con cada nombre:</p>
        </div>

        <PanelDatos
          color="amarillo"
          icono={<Filter size={20} strokeWidth={2.6} />}
          rotulo="El filtro"
          titulo="Tres preguntas antes de creerte el «poscuántico»"
        >
          <ol className="pq-filtro gbc-pasteles">
            {FILTRO.map((f, i) => (
              <li key={f.titulo}>
                <span aria-hidden="true">{i + 1}</span>
                <h3>{f.titulo}</h3>
                <p>{f.texto}</p>
              </li>
            ))}
          </ol>
        </PanelDatos>
      </GuiaSeccion>

      {/* ── 10 ── */}
      <GuiaSeccion
        id="espana"
        n={10}
        color="lila"
        rotulo="Si declaras en España"
        titulo="Criptomonedas poscuánticas desde España: dónde y qué paga a Hacienda"
        enUnaLinea="Casi ninguna se vende en plataformas autorizadas en España; y venderlas, cambiarlas o minarlas tiene su sitio en la declaración."
      >
        <div className="gbc-body">
          <p>
            <strong>Dónde.</strong> Desde el 1 de julio de 2026, en España solo pueden ofrecer criptomonedas las
            plataformas autorizadas bajo el reglamento europeo <Termino slug="mica">MiCA</Termino>. Las cinco
            criptomonedas poscuánticas se negocian casi solo en exchanges pequeños de fuera de la Unión Europea. Antes de enviar
            dinero a uno, comprueba si figura en el registro de la CNMV: si no está, no tiene autorización para
            ofrecerte sus servicios en España.
          </p>
          <p>
            <strong>Los impuestos.</strong> Las criptomonedas poscuánticas no tienen nada particular: Hacienda las
            trata como cualquier otra.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Lo que haces</th><th>Lo que ve Hacienda</th></tr></thead>
            <tbody>
              <tr><td><strong>Vendes o cambias por otra criptomoneda</strong></td><td>Una <Termino slug="ganancia-patrimonial">ganancia o pérdida patrimonial</Termino>, calculada con el método <Termino slug="fifo">FIFO</Termino>. Cambiar una por otra es una <Termino slug="permuta">permuta</Termino> y también cuenta</td></tr>
              <tr><td><strong>Pasas de la copia envuelta a la moneda nativa</strong></td><td>No hay un criterio publicado para estas monedas. Guarda el rastro de cada paso por si tienes que justificarlo</td></tr>
              <tr><td><strong>Minas QRL, Quantus o Abelian</strong></td><td>Lo que obtienes se valora en euros el día en que lo recibes. Si lo haces de forma organizada, puede ser una <Termino slug="actividad-economica">actividad económica</Termino></td></tr>
              <tr><td><strong>Dejas tus monedas en un exchange extranjero</strong></td><td>Puede obligarte al <Termino slug="modelo-721">modelo 721</Termino> si a 31 de diciembre superas los 50.000 euros en total</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            Cómo se calcula cada caso, con ejemplos, está en la guía de{" "}
            <Link href="/guias/fiscalidad-cripto-espana">fiscalidad cripto en España</Link>.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── 11 ── */}
      <GuiaSeccion
        id="riesgos"
        n={11}
        color="coral"
        rotulo="Lo que puede salir mal"
        titulo="Los riesgos de las criptomonedas poscuánticas"
        enUnaLinea="Son monedas diminutas, que se mueven con muy poco dinero, se compran en copias sin protección y cuya ventaja puede desaparecer."
      >
        <div className="gbc-body">
          <p>
            Que sean criptomonedas poscuánticas no hace segura la inversión en ellas. Estos son los riesgos, de más a menos
            evidente:
          </p>
          <Llave color="azul" semilla={9}>
          <ul>
            <li><strong>Muy poco volumen.</strong> <Anotacion tipo="underline" color="var(--coral)" grosor={2} retraso={200}>Entre unos 5.000 y 900.000 dólares al día en las cinco.</Anotacion> Comprar es fácil; vender una cantidad grande sin hundir el precio, no.</li>
            <li><strong>Subidas que se deshacen.</strong> Con el susto de la cuántica algunas más que doblaron su precio en días, y Quantus cayó después un 34 % en un solo día. Es el patrón del <Termino slug="fomo">FOMO</Termino>.</li>
            <li><strong>La copia no es la moneda.</strong> QTC y CELL se negocian sobre todo como tokens en otras redes, que firman con curva elíptica.</li>
            <li><strong>Monedas por salir.</strong> En Quantus circula menos del 2 % del máximo. Solo lo de fundadores, equipo e inversores, un 23 %, es unas 14 veces lo que circula hoy, y empieza a liberarse en septiembre de 2027.</li>
            <li><strong>Las matemáticas también se discuten.</strong> La criptografía de retículos tiene menos años de examen que la de Bitcoin, y en 2026 ya se ha dudado de ella en público.</li>
            <li><strong>La ventaja puede desaparecer.</strong> <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>Si Bitcoin, Ethereum o Solana adoptan firmas poscuánticas, ser poscuántica deja de ser algo raro.</Anotacion></li>
            <li><strong>Fallos de los de siempre.</strong> El hackeo del puente de Cellframe o sus parones no tienen nada que ver con la cuántica.</li>
            <li><strong>Exchanges sin autorización en España.</strong> Si la plataforma quiebra o te bloquea la cuenta, no tienes a quién reclamar aquí.</li>
          </ul>
          </Llave>
        </div>
        <DisclaimerRiesgo variante="general" />
      </GuiaSeccion>

      {/* ── 12 ── */}
      <GuiaSeccion
        id="preguntas"
        n={12}
        color="menta"
        rotulo="Dudas sueltas"
        titulo="Preguntas frecuentes sobre las criptomonedas poscuánticas"
      >
        <div className="gbc-body pq-preguntas">
          <h3>¿Qué criptomonedas son resistentes a la computación cuántica?</h3>
          <p>
            A diciembre de 2026, solo cinco criptomonedas poscuánticas firman así por defecto desde su primer bloque: Quantus, QRL, Abelian,
            Mochimo y Cellframe. Otras, como Algorand, NEAR o Starknet, lo ofrecen como opción, y otras lo tienen en
            pruebas o prometido.
          </p>
          <h3>¿QANX es poscuántica?</h3>
          <p>
            Todavía no. La moneda de QANplatform vive en Ethereum y en BNB Chain y firma con la curva elíptica de esas
            redes. Su red poscuántica propia no ha salido ni tiene fecha.
          </p>
          <h3>¿Bitcoin es poscuántico?</h3>
          <p>
            No. Firma con curva elíptica, y sus desarrolladores se han comprometido a presentar borradores de firmas
            poscuánticas antes de que acabe enero de 2027. Es un plazo para proponer, no para activar.
          </p>
          <h3>¿Cuál es la mayor de las criptomonedas poscuánticas?</h3>
          <p>
            QRL, con unos 122 millones de dólares de capitalización en diciembre de 2026. Es también la que más años
            lleva funcionando, junto con Mochimo.
          </p>
          <h3>¿Qué diferencia hay entre una firma de retículos y una basada en hash?</h3>
          <p>
            Las de retículos, como la de Quantus o Abelian, se apoyan en un problema matemático nuevo y ocupan menos.
            Las basadas en hash, como las de QRL y Mochimo, solo dependen de que la función hash aguante, pero son más
            grandes o solo valen una vez por llave.
          </p>
          <h3>¿Si compro QTC en Solana estoy protegido?</h3>
          <p>
            No. Esa copia vive en Solana y firma con la clave de Solana. La protección solo la tienes con la moneda en
            la red de Quantus.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── Anuncio final ── */}
      <GuiaAnuncio producto="cursos" estado={d.estado} />

      {/* ── QUIZ ── */}
      <section id="quiz" className="gbc-section">
        <div className="gbc-gc">
          <h2 className="sr-only">Comprueba lo que sabes de las criptomonedas poscuánticas</h2>
          {d.isRegistered ? <GuidePoscuanticasQuiz /> : <GuideQuizCuenta slug={SLUG} />}
        </div>
      </section>

      <GuiaFinal slug={SLUG}>
        <GuideInteractions {...d.interacciones} />
      </GuiaFinal>

      <Footer />
    </div>
  );
}
