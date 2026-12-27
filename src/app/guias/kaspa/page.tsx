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
import GuideKaspaMineros from "./GuideKaspaMineros";
import GuideKaspaQuiz from "./GuideKaspaQuiz";
import "./kaspa.css";

/**
 * Guía «Qué es Kaspa» (27-12-2026).
 * Consulta objetivo: «qué es kaspa».
 *
 * Lo que tiene y las demás no: lo que cobran los mineros al día, en euros, y de
 * dónde sale (casi todo de una emisión que se parte por la mitad cada año), con
 * un simulador; quién mina de verdad, medido en la propia cadena; el fallo de
 * Ledger de diciembre de 2026 y qué hacer; y qué mejoras están activas y cuáles
 * son solo un plan.
 *
 * LO QUE CADUCA, y de dónde sale cada cifra (todo leído el 27-12-2026; el
 * detalle, en informes/guia-kaspa-hoja-de-datos.md):
 *  · Recompensa, emitidos, próxima bajada (4-1-2027), hash rate y operaciones:
 *    api.kaspa.org. La recompensa cambia CADA MES.
 *  · Calendario de emisión: tabla oficial de rusty-kaspa (coinbase.rs).
 *  · Reparto de los grupos de minería y comisiones: muestra propia de 789
 *    bloques, contrastada con miningpoolstats.stream.
 *  · Precio, puesto y máximo: CoinGecko. Dinero en aplicaciones: DefiLlama.
 *  · Estado de PQAI (objetivo, finales de enero de 2027), DAGKnight y vProgs:
 *    kaspa.org/next. ES LO PRIMERO QUE HAY QUE REVISAR.
 *  · Fallo de Ledger: support.ledger.com (23-12-2026). La devolución de los KAS
 *    de Bitpanda seguía pendiente.
 *  · Mercados en euros, retirada y confirmaciones: API de Kraken, Bitvavo y Bit2Me.
 * Al revisarla se cambian también MES_HOY, PROXIMA, PRECIO_HOY y USOS de
 * GuideKaspaMineros, y el quiz.
 */
export const metadata = metadatosGuia("kaspa", {
  alternates: { canonical: "/guias/kaspa" },
  title: "Qué es Kaspa (KAS) y quién paga a sus mineros",
  description:
    "Qué es Kaspa (KAS): cómo saca diez bloques por segundo con minería, cuánto queda por emitir, quién la mina, el fallo de Ledger y cómo comprarla en España.",
  openGraph: {
    title: "Qué es Kaspa (KAS): diez bloques por segundo y una emisión que se acaba",
    description:
      "Cómo ordena bloques simultáneos sin tirar ninguno, qué está activo y qué es solo un plan, y cuánto cobrarán sus mineros cada año. Con simulador y quiz.",
    type: "article",
  },
});

const SLUG = "kaspa";

const SECCIONES = [
  { id: "que-es", label: "Qué es" },
  { id: "como-funciona", label: "Cómo funciona" },
  { id: "usos", label: "Para qué se usa" },
  { id: "emision", label: "La emisión" },
  { id: "mineria", label: "Quién la mina" },
  { id: "seguridad", label: "Quién pagará" },
  { id: "guardar", label: "Guardar KAS" },
  { id: "espana", label: "Desde España" },
  { id: "riesgos", label: "Riesgos" },
  { id: "preguntas", label: "Preguntas" },
  { id: "quiz", label: "Quiz" },
];

/** KAS nuevos al día cada 4 de enero. Tabla oficial de rusty-kaspa. `ancho`: cifra / 1.496.786 × 100. */
const EMISION = [
  { nombre: "Enero de 2027", nota: "97,2 % emitido", cifra: "1.496.786 KAS", ancho: 100 },
  { nombre: "Enero de 2028", nota: "98,6 % emitido", cifra: "748.393 KAS", ancho: 50 },
  { nombre: "Enero de 2029", nota: "99,3 % emitido", cifra: "374.197 KAS", ancho: 25 },
  { nombre: "Enero de 2030", nota: "99,6 % emitido", cifra: "187.098 KAS", ancho: 12.5 },
  { nombre: "Enero de 2031", nota: "99,8 % emitido", cifra: "93.549 KAS", ancho: 6.3 },
];

/** Muestra propia: 789 bloques premiados en 24 horas (26 y 27-12-2026). `ancho`: cifra / 37,6 × 100. */
const POOLS = [
  { nombre: "HumPool", cifra: "37,6 %", ancho: 100 },
  { nombre: "F2Pool", cifra: "21,3 %", ancho: 57 },
  { nombre: "ViaBTC", cifra: "10,3 %", ancho: 27 },
  { nombre: "Todos los demás", cifra: "30,8 %", ancho: 82 },
];

export default async function KaspaPage() {
  const d = await datosDeGuia(SLUG);

  return (
    <div className="gbc-wrap">
      <GuideBreadcrumbJsonLd slug={SLUG} />
      <SiteNav {...d.nav} />

      <header className="gbc-hero">
        <h1 className="gbc-hero-title">
          Qué es Kaspa (KAS), la criptomoneda minada{" "}<br />
          <span className="gbc-hero-gold">que saca diez bloques por segundo</span>
        </h1>
        <p className="gbc-respuesta">
          <strong>Kaspa es una red de pagos con mineros, como Bitcoin, pero que acepta muchos bloques a la vez.</strong>{" "}
          Saca diez por segundo, así que un pago se da por bueno en un minuto o menos, cuando con Bitcoin suelen ser
          veinte o más. Su moneda, KAS, salió en 2021 sin venta previa. Su punto débil es otro: ya se ha emitido el 97 %
          de las monedas, y los mineros que protegen la red viven casi por completo de las que quedan.
        </p>
        <p className="gbc-revisado">Revisada el <strong>27 de diciembre de 2026</strong> · Datos leídos ese día en la propia red y en su documentación oficial</p>
      </header>

      <GuiaIndice slug={SLUG} secciones={SECCIONES} />

      {/* ── 1 ── */}
      <GuiaSeccion
        id="que-es"
        n={1}
        color="cielo"
        rotulo="Lo básico"
        titulo="Qué es Kaspa y quién está detrás"
        enUnaLinea="Kaspa es una red de pagos minada, sin empresa dueña ni preventa, aunque la firma de su creador minó hasta un 3 % de las monedas al principio."
      >
        <div className="gbc-body">
          <p>
            Kaspa es una red propia, de <Termino slug="codigo-abierto">código abierto</Termino>, que funciona con{" "}
            <Termino slug="prueba-de-trabajo">prueba de trabajo</Termino>. Unos ordenadores compiten por añadir pagos al
            registro, y cobran por ello en KAS. Son los <Termino slug="minero">mineros</Termino>, como en{" "}
            <Termino slug="bitcoin">Bitcoin</Termino>, <Link href="/guias/litecoin">Litecoin</Link> o{" "}
            <Link href="/guias/monero">Monero</Link>.
          </p>
          <p>
            La idea nació en la universidad. Yonatan Sompolinsky, investigador de la Universidad Hebrea de Jerusalén,
            llevaba años estudiando cómo acelerar Bitcoin sin quitarle seguridad. En 2018 fundó una empresa, DAGLabs, para
            llevarlo a la práctica. La red arrancó el 7 de noviembre de 2021.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Kaspa en cifras</th><th>27 de diciembre de 2026</th></tr></thead>
            <tbody>
              <tr><td><strong>Precio de 1 KAS</strong></td><td>0,0225 euros: con 10 euros compras unos 444 KAS</td></tr>
              <tr><td><strong><Termino slug="market-cap">Capitalización</Termino></strong></td><td>627 millones de euros, puesto 78</td></tr>
              <tr><td><strong><Termino slug="ath">Máximo histórico</Termino></strong></td><td>0,1915 euros, el 31 de julio de 2024: hoy está <strong>un 88 %</strong> por debajo</td></tr>
              <tr><td><strong>KAS emitidos</strong></td><td>27.879 millones de un máximo de 28.704: <strong>el 97,1 %</strong></td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <h3 className="gbc-sub">¿Fue un lanzamiento justo?</h3>
          <p>
            No hubo preventa ni monedas reservadas: el primer KAS salió de un minero. Eso se puede comprobar en la
            propia cadena. Pero «sin reserva» no significa que todos empezaran igual, y hay dos datos que conviene saber.
          </p>
          <p>
            <strong>El primero lo cuenta la propia wiki de Kaspa.</strong> DAGLabs había recibido 8 millones de dólares de
            inversores, sobre todo del fondo Polychain. Tras el arranque minó unos cinco meses con ordenadores
            alquilados, al principio a Amazon. Reunió menos del 3 % de todas las monedas que habrá, y se las repartieron los inversores y la gente
            de la empresa. Después cerró.
          </p>
          <p>
            <strong>El segundo es la prisa.</strong> En los seis primeros meses, cuando casi nadie conocía Kaspa, se emitió
            alrededor del 28 % de todos los KAS. Además, a las dos semanas un fallo partió la red. Hubo que reiniciarla
            conservando los saldos, y una parte del historial de esos días aún falta en los exploradores.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/kaspa/wiki-daglabs.webp">
          La wiki oficial cuenta la historia de DAGLabs: 8 millones de dólares de inversores y una parte minada que no
          pasa del 3 % de la oferta máxima, «probablemente cerca del 2,5 %» (traducción propia).
        </GuiaCaptura>
        <p className="gbc-fuente">
          Precio, puesto y máximo: CoinGecko. Emitidos: la propia red (api.kaspa.org). Historia: wiki oficial de Kaspa y
          la prueba del origen de la cadena que publican sus desarrolladores. El 28 %: cálculo propio con la tabla oficial de emisión.
        </p>
      </GuiaSeccion>

      {/* ── 2 ── */}
      <GuiaSeccion
        id="como-funciona"
        n={2}
        color="lila"
        rotulo="Por dentro"
        titulo="Cómo funciona Kaspa: muchos bloques a la vez, sin tirar ninguno"
        enUnaLinea="Kaspa acepta los bloques que salen a la vez y los ordena después, y por eso puede sacar diez por segundo sin renunciar a la minería."
      >
        <div className="gbc-body">
          <p>
            Imagina una oficina con una sola ventanilla que sella un paquete cada diez minutos. Si dos empleados sellan a
            la vez, uno de los dos paquetes va a la basura. Eso es Bitcoin: va despacio a propósito, para que
            casi nunca coincidan dos.
          </p>
          <p>
            Kaspa abre muchas ventanillas. Cada empleado, al sellar, apunta qué paquetes ha visto ya. Si dos salen a la
            vez, se guardan los dos.{" "}
            <strong>Luego, leyendo esas notas, cualquiera puede ponerlos en el mismo orden.</strong>
          </p>
        </div>
        <PanelDatos color="cielo" rotulo="La diferencia, dibujada" titulo="Una fila frente a una red de bloques">
          <ul className="kas-modelos gbc-pasteles">
            <li>
              <h3>Bitcoin: una fila</h3>
              <svg className="kas-dibujo" viewBox="0 0 320 120" aria-hidden="true">
                <path d="M56 40H96M136 40H176M216 40H256" />
                <path className="es-fuera" d="M136 48L176 84" />
                <rect x="18" y="22" width="36" height="36" rx="8" />
                <rect x="98" y="22" width="36" height="36" rx="8" />
                <rect x="178" y="22" width="36" height="36" rx="8" />
                <rect x="258" y="22" width="36" height="36" rx="8" />
                <rect className="es-fuera" x="178" y="74" width="36" height="36" rx="8" />
              </svg>
              <p>Un bloque cada diez minutos. Si salen dos a la vez, uno se descarta y su minero no cobra.</p>
            </li>
            <li>
              <h3>Kaspa: en paralelo</h3>
              <svg className="kas-dibujo" viewBox="0 0 320 120" aria-hidden="true">
                <path d="M46 60L92 20M46 60L92 60M46 60L92 100M120 20L172 40M120 60L172 40M120 60L172 84M120 100L172 84M120 20L172 84M200 40L252 20M200 40L252 60M200 84L252 60M200 84L252 100M200 40L252 100" />
                <rect x="18" y="46" width="28" height="28" rx="7" />
                <rect x="92" y="6" width="28" height="28" rx="7" />
                <rect x="92" y="46" width="28" height="28" rx="7" />
                <rect x="92" y="86" width="28" height="28" rx="7" />
                <rect x="172" y="26" width="28" height="28" rx="7" />
                <rect x="172" y="70" width="28" height="28" rx="7" />
                <rect x="252" y="6" width="28" height="28" rx="7" />
                <rect x="252" y="46" width="28" height="28" rx="7" />
                <rect x="252" y="86" width="28" height="28" rx="7" />
              </svg>
              <p>Diez bloques por segundo. Cada uno apunta a todos los que su minero ya había visto, y ninguno se tira.</p>
            </li>
          </ul>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Ese dibujo de bloques que apuntan a varios anteriores se llama{" "}
            <Termino slug="grafo-aciclico-dirigido">grafo acíclico dirigido</Termino>, o DAG. La regla que los ordena es{" "}
            <strong>GHOSTDAG</strong>. Da prioridad al grupo de bloques mejor conectados entre sí, que son los de quienes
            publican al momento. Los que llegan tarde o estuvieron escondidos pasan al final de la cola.
          </p>
          <p>
            Ahí está la seguridad. Quien quiera hacer trampa tiene que preparar sus bloques en secreto, y un bloque
            secreto no está conectado con los demás. Mientras los mineros honrados tengan más de la mitad de la potencia,
            el orden bueno gana.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/kaspa/explorador-kaspa.webp">
          Los bloques de Kaspa, dibujados en directo el 27 de diciembre de 2026. Cada cuadrado es un bloque, y los de una
          misma columna salieron casi a la vez.
        </GuiaCaptura>
        <div className="gbc-body">
          <h3 className="gbc-sub">Cuánto tarda de verdad un pago</h3>
          <p>
            Con diez bloques por segundo, tu pago entra en uno casi al momento. Pero entrar no es lo mismo que estar
            seguro: hacen falta más bloques detrás, las <Termino slug="confirmacion">confirmaciones</Termino>. Mira lo que
            pide una misma plataforma, Bitvavo, antes de abonarte un ingreso:
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Ingresas en Bitvavo</th><th>Confirmaciones que pide</th><th>Espera aproximada</th></tr></thead>
            <tbody>
              <tr><td><strong>Kaspa</strong></td><td>600</td><td><strong>1 minuto</strong></td></tr>
              <tr><td><strong>Bitcoin</strong></td><td>2</td><td>20 minutos</td></tr>
              <tr><td><strong>Litecoin</strong></td><td>10</td><td>25 minutos</td></tr>
              <tr><td><strong><Link href="/guias/bitcoin-cash">Bitcoin Cash</Link></strong></td><td>6</td><td>1 hora</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">
          Confirmaciones: API de Bitvavo, 27 de diciembre de 2026; la espera es un cálculo propio con el ritmo medio de
          cada red. Pasadas unas 12 horas, los ordenadores de Kaspa ya no aceptan ningún cambio en el historial, según
          su documentación. GHOSTDAG: artículo científico de 2018 y documentación oficial.
        </p>
      </GuiaSeccion>

      {/* ── 3 ── */}
      <GuiaSeccion
        id="usos"
        n={3}
        color="menta"
        rotulo="Hoy y mañana"
        titulo="Para qué se usa Kaspa hoy, y qué es todavía un plan"
        enUnaLinea="Kaspa se usa para enviar KAS, a razón de una operación por segundo; los programas acaban de llegar y lo más ambicioso no tiene fecha."
      >
        <div className="gbc-body">
          <p>
            <strong>Hoy Kaspa sirve sobre todo para enviar y guardar KAS.</strong> Funciona, es rápida y cuesta céntimos
            de céntimo. Lo que le falta es gente. En diciembre de 2026 la red apuntó unas 86.000 operaciones al día de
            media: una por segundo.
          </p>
          <p>
            Capacidad le sobra. El 5 de octubre de 2025 registró 158 millones de operaciones en un solo día, unas 1.800
            por segundo, y siguió en pie. Pero fue un pico, no el uso normal.
          </p>
          <p>
            Las aplicaciones están empezando. Entre la red principal y las dos que se apoyan en ella, Igra y Kasplex,
            guardaban unos 358.000 dólares. Es menos de una milésima parte de lo que vale Kaspa.
          </p>
          <h3 className="gbc-sub">Qué está activo y qué no</h3>
          <p>
            Muchas páginas mezclan lo que Kaspa hace con lo que promete. Así estaba cada cosa el 27 de diciembre de 2026:
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Mejora</th><th>Estado</th><th>Qué aporta</th></tr></thead>
            <tbody>
              <tr><td><strong>Crescendo</strong></td><td><span className="kas-estado">Activa</span></td><td>Pasó de uno a diez bloques por segundo, el 5 de mayo de 2025</td></tr>
              <tr><td><strong>Toccata</strong></td><td><span className="kas-estado">Activa</span></td><td>Desde el 30 de junio de 2026 se pueden poner condiciones al gasto: por ejemplo, una caja que solo deja sacar una parte al mes</td></tr>
              <tr><td><strong>PQAI</strong></td><td><span className="kas-estado kas-estado--plan">Propuesta</span></td><td>Firmas preparadas para <Termino slug="computacion-cuantica">ordenadores cuánticos</Termino>. Sus autores apuntan a finales de enero de 2027</td></tr>
              <tr><td><strong>DAGKnight</strong></td><td><span className="kas-estado kas-estado--plan">En desarrollo</span></td><td>Confirmar más rápido cuando internet va bien y con más cuidado cuando va mal. Sin fecha</td></tr>
              <tr><td><strong>vProgs</strong></td><td><span className="kas-estado kas-estado--plan">Prototipo</span></td><td>Aplicaciones que trabajan juntas en una sola operación. Sin fecha</td></tr>
              <tr><td><strong>100 bloques por segundo</strong></td><td><span className="kas-estado kas-estado--plan">Investigación</span></td><td>Diez veces más que hoy. En febrero de 2026 se hablaba de 2027</td></tr>
            </tbody>
          </table>
        </div>
        <GuiaCaptura archivo="/capturas/kaspa/hoja-de-ruta-kaspa.webp">
          La página oficial de Kaspa separa lo hecho de lo que viene: PQAI es una propuesta, DAGKnight está en desarrollo
          y vProgs es una línea de trabajo futura.
        </GuiaCaptura>
        <GuiaNota color="amarillo">
          <div className="gbc-nota-titulo">Toccata no convierte a Kaspa en Ethereum</div>
          <div className="gbc-nota-cuerpo">
            <p>
              Sus reglas van pegadas a cada moneda, no a <Termino slug="smart-contract">contratos inteligentes</Termino>{" "}
              con memoria propia como los de <Link href="/guias/ethereum">Ethereum</Link>. Y una parte ya se ha retirado de uso: desde el 11 de diciembre de 2026
              los desarrolladores piden no usar en aplicaciones nuevas sus verificadores de{" "}
              <Termino slug="prueba-de-conocimiento-cero">pruebas de conocimiento cero</Termino>, porque uno puede dar por
              buenas pruebas falsas. Enviar KAS no se ve afectado.
            </p>
          </div>
        </GuiaNota>
        <p className="gbc-fuente">
          Operaciones: la propia red (api.kaspa.org), sin contar los pagos a los mineros. Dinero en aplicaciones: DefiLlama.
          Estado de cada mejora: página oficial «Qué viene para Kaspa» y su repositorio de código, 27 de diciembre de 2026.
        </p>
      </GuiaSeccion>

      {/* ── Anuncio de media guía ── */}
      <GuiaAnuncio producto="portfolio" variante="compacto" estado={d.estado} />

      {/* ── 4 ── */}
      <GuiaSeccion
        id="emision"
        n={4}
        color="amarillo"
        rotulo="La moneda"
        titulo="Cuántos KAS quedan: una emisión que baja como las notas de un piano"
        enUnaLinea="Queda por emitir menos del 3 % de los KAS, y lo que se crea cada día se reduce un poco cada mes y a la mitad cada año."
      >
        <div className="gbc-body">
          <p>
            Bitcoin recorta de golpe lo que cobran sus mineros: a la mitad, cada cuatro años. Es el{" "}
            <Termino slug="halving">halving</Termino>. <strong>Kaspa hace lo mismo cada año, pero en doce escalones
            pequeños.</strong> Cada mes la recompensa baja alrededor de un 5,6 %.
          </p>
          <p>
            La idea sale de la música. En un piano, doce teclas seguidas separan una nota de la misma nota una octava más
            grave, que vibra a la mitad de velocidad. Kaspa empezó esta fase, en mayo de 2022, con 440 KAS por segundo: 440 es la
            frecuencia de la nota «la» con la que se afinan los instrumentos.
          </p>
          <p>
            El 27 de diciembre de 2026 cada bloque pagaba 1,8354 KAS. Con diez bloques por segundo, son unos 1,59 millones
            de KAS nuevos al día. El 4 de enero de 2027 baja a 1,7324.
          </p>
        </div>
        <PanelDatos color="menta" rotulo="KAS nuevos al día" titulo="Cada enero, la mitad que el anterior">
          <ul className="kas-barras gbc-pasteles">
            {EMISION.map((e) => (
              <li key={e.nombre}>
                <span className="kas-barra-nombre">{e.nombre}<small>{e.nota}</small></span>
                <span className="kas-barra" aria-hidden="true"><i style={{ width: `${e.ancho}%` }} /></span>
                <strong>{e.cifra}</strong>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Para quien tiene KAS, esto es buena noticia: la <Termino slug="inflacion">inflación</Termino> casi ha
            terminado. En los próximos doce meses se creará un 1,4 % más de monedas. Quedan unos 825 millones por salir,
            y el 99 % estará emitido a mediados de 2028.
          </p>
          <p>
            No confundas eso con que el precio vaya a subir. En el último año la emisión se redujo a la mitad y KAS
            perdió un 41 % en euros. Y para los mineros es la peor noticia posible, como verás ahora.
          </p>
        </div>
        <p className="gbc-fuente">
          Recompensa, emitidos y próxima bajada: la propia red (api.kaspa.org). Calendario: tabla de emisión del código
          oficial, sumada mes a mes. Los dos caminos dan lo mismo: quedan 824,8 millones de KAS.
        </p>
      </GuiaSeccion>

      {/* ── 5 ── */}
      <GuiaSeccion
        id="mineria"
        n={5}
        color="cielo"
        rotulo="Quién sostiene la red"
        titulo="Quién mina Kaspa, y por qué se están marchando"
        enUnaLinea="La potencia que protege Kaspa ha caído un 83 % desde enero de 2025, y dos grupos firman unos seis de cada diez bloques."
      >
        <div className="gbc-body">
          <p>
            Al principio se minaba con un ordenador normal. En 2023 llegaron los <Termino slug="asic">ASIC</Termino>,
            máquinas que solo saben minar, y expulsaron a los aficionados. La potencia total de la red, su{" "}
            <Termino slug="hash-rate">hash rate</Termino>, tocó techo el 31 de enero de 2025 con 1.590 PH/s: cada PH/s son mil billones de cálculos por segundo.{" "}
            <strong>El 27 de diciembre de 2026 quedaban 274 PH/s, un 83 % menos.</strong>
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/kaspa/hashrate-kaspa.webp">
          En azul, la potencia de los mineros de Kaspa; en gris, el precio. La potencia sube hasta enero de 2025 y, desde
          entonces, la tendencia es a la baja.
        </GuiaCaptura>
        <div className="gbc-body">
          <h3 className="gbc-sub">¿Se puede minar Kaspa en casa?</h3>
          <p>
            Poder, se puede; ganar dinero en España, difícilmente. Un ejemplo con una de las máquinas más eficientes, la
            Antminer KS7 (40 TH/s y 3.080 vatios):
          </p>
          <ul>
            <li><strong>Lo que saca al día:</strong> unos 232 KAS, que son 5,21 euros.</li>
            <li><strong>Lo que gasta de luz al día:</strong> 73,9 kWh. A 0,15 euros el kWh, 11,09 euros.</li>
            <li><strong>Resultado:</strong> pierde 5,88 euros al día, sin contar lo que cuesta la máquina.</li>
          </ul>
          <p>
            Solo empata con la luz a unos 7 céntimos el kWh, y cada mes necesita que sea un poco más barata.
          </p>
          <h3 className="gbc-sub">En cuántas manos está</h3>
          <p>
            Los mineros se juntan en grupos, los <Termino slug="pool-de-mineria">pools</Termino>, para cobrar poco y a menudo. Miramos quién cobraba 789
            bloques repartidos por 24 horas:
          </p>
        </div>
        <PanelDatos color="lila" rotulo="Quién cobra los bloques · muestra propia" titulo="Dos grupos suman el 59 %">
          <ul className="kas-barras gbc-pasteles">
            {POOLS.map((p) => (
              <li key={p.nombre}>
                <span className="kas-barra-nombre">{p.nombre}</span>
                <span className="kas-barra" aria-hidden="true"><i style={{ width: `${p.ancho}%` }} /></span>
                <strong>{p.cifra}</strong>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <p className="gbc-fuente">
          Potencia: la propia red (api.kaspa.org). Reparto: muestra propia del 26 y 27 de diciembre de 2026; ese mismo día
          MiningPoolStats daba un 62 % a los dos primeros. Un grupo no es un solo dueño: sus mineros pueden irse a otro.
          Máquina: datos de WhatToMine. La cuenta no incluye la comisión del grupo. El precio de la luz es un ejemplo.
        </p>
      </GuiaSeccion>

      {/* ── 6 ── */}
      <GuiaSeccion
        id="seguridad"
        n={6}
        color="lila"
        rotulo="Lo que casi nadie cuenta"
        titulo="¿Quién pagará a los mineros de Kaspa cuando se acabe la emisión?"
        enUnaLinea="Los mineros cobran unos 35.700 euros al día, casi todo de monedas nuevas: si nada cambia, serán unos 4.200 en enero de 2030."
      >
        <div className="gbc-body">
          <p>
            Una red minada es tan segura como lo que cuesta atacarla, y eso depende de lo que cobran sus mineros. Si
            cobran poco, se van, y atacar sale barato. A ese dinero se le llama{" "}
            <strong><Termino slug="presupuesto-de-seguridad">presupuesto de seguridad</Termino></strong>. En Kaspa sale de dos sitios:
          </p>
        </div>
        <PanelDatos color="amarillo" rotulo="27 de diciembre de 2026" titulo="De cada 1.000 euros que cobran, uno viene de comisiones">
          <ul className="kas-barras gbc-pasteles">
            <li>
              <span className="kas-barra-nombre">Monedas nuevas<small>1,59 millones de KAS</small></span>
              <span className="kas-barra" aria-hidden="true"><i style={{ width: "100%" }} /></span>
              <strong>35.680 € al día</strong>
            </li>
            <li>
              <span className="kas-barra-nombre">Comisiones<small>Unos 2.100 KAS</small></span>
              <span className="kas-barra" aria-hidden="true"><i style={{ width: "0.13%" }} /></span>
              <strong>47 € al día</strong>
            </li>
          </ul>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            La primera barra se parte por la mitad cada año, y nada garantiza que la segunda la sustituya. Para
            comparar: Bitcoin paga a sus mineros unos 20,7 millones de euros al día, y su recorte llega cada cuatro años,
            no cada doce meses.
          </p>
          <p>Prueba a mover la fecha, el precio y el uso de la red:</p>
        </div>
        <Practica titulo="¿Cuánto cobrarán los mineros de Kaspa?">
          <GuideKaspaMineros />
        </Practica>
        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            Con el precio y el uso de hoy, los mineros cobrarían unos 16.800 euros al día en enero de 2028, 4.200 en enero de 2030 y 2.100
            en enero de 2031. Para que nada cambiara tendría que pasar una de estas cosas:
          </p>
          <ul>
            <li><strong>Que suba el precio.</strong> Tendría que doblarse cada año solo para compensar el recorte.</li>
            <li><strong>Que suban las comisiones.</strong> Con las operaciones de hoy, cada una tendría que pagar unos 53 céntimos. Hoy paga menos de una décima de céntimo.</li>
            <li><strong>Que se use mucho más.</strong> Con la comisión de hoy harían falta unos 51 millones de operaciones al día. El 26 de diciembre hubo 67.000.</li>
          </ul>
        </div>
        <GuiaCaptura archivo="/capturas/kaspa/comisiones-kaspa.webp">
          En azul, las comisiones que paga toda la red cada día, en KAS. Salvo picos sueltos, como los del otoño de 2024 o
          el de este diciembre, la línea va pegada al cero.
        </GuiaCaptura>
        <GuiaNota color="amarillo">
          <div className="gbc-nota-titulo">Se ha apagado casi cinco veces más potencia de la que queda</div>
          <div className="gbc-nota-cuerpo">
            <p>
              Desde el máximo se han desconectado unos 1.316 PH/s, casi cinco veces lo que hoy protege la red. No sabemos
              cuántas de esas máquinas siguen enteras, pero solo sirven para el algoritmo de Kaspa y unas pocas monedas
              pequeñas. Quien juntara algo más de una quinta parte tendría la potencia necesaria para un{" "}
              <Termino slug="ataque-del-51">ataque del 51 %</Termino>. No nos consta que haya ocurrido.
            </p>
          </div>
        </GuiaNota>
        <p className="gbc-fuente">
          Emisión: la propia red. Comisiones: estimación propia con la muestra de 789 bloques; varía mucho de un día a
          otro. Precio constante de 0,0225 euros. Bitcoin: 450 BTC al día a 45.923 euros, sin comisiones (CoinGecko, 27 de
          diciembre de 2026).
        </p>
      </GuiaSeccion>

      {/* ── 7 ── */}
      <GuiaSeccion
        id="guardar"
        n={7}
        color="amarillo"
        rotulo="Urgente si usas Ledger"
        titulo="Cómo guardar KAS, y el fallo de Ledger de diciembre de 2026"
        enUnaLinea="Si enviaste KAS desde un Ledger antes de actualizar su aplicación, no basta con actualizar: hay que mover los fondos a una cuenta nueva."
      >
        <div className="gbc-body">
          <p>
            KAS se guarda en una <Termino slug="wallet">cartera</Termino> compatible con su red. La web oficial lista
            once. Entre ellas están Kaspium para el móvil, Kaspa NG para el ordenador, y Ledger, Tangem, OneKey o SafePal
            si prefieres una <Termino slug="cold-wallet">cartera física</Termino>. Las direcciones empiezan siempre por
            «kaspa:».
          </p>
          <p>
            <strong>El 11 de diciembre de 2026 Ledger publicó un fallo en su aplicación de Kaspa.</strong> Al
            firmar un envío, el aparato usaba un número secreto que no era del todo al azar. Con bastantes envíos hechos desde la
            misma cuenta, un atacante podía calcular su <Termino slug="clave-privada">clave privada</Termino> y vaciarla.
            Esto es lo que pide Ledger:
          </p>
        </div>
        <PanelDatos color="cielo" rotulo="Si tienes KAS en un Ledger" titulo="Tres pasos, en este orden">
          <ol className="kas-pasos gbc-pasteles">
            <li>
              <span className="kas-paso-n" aria-hidden="true">1</span>
              <b>Actualiza el sistema y la aplicación</b>
              <p>Desde la aplicación oficial de Ledger. La de Kaspa tiene que ser la 1.2.2 o posterior; en el Nano S antiguo, la 1.0.4.</p>
            </li>
            <li>
              <span className="kas-paso-n" aria-hidden="true">2</span>
              <b>¿Enviaste KAS antes? Crea otra cuenta</b>
              <p>Vale para cualquier cuenta de Kaspa que haya enviado. Una dirección nueva en la misma cuenta no sirve.</p>
            </li>
            <li>
              <span className="kas-paso-n" aria-hidden="true">3</span>
              <b>Pasa todo a la cuenta nueva</b>
              <p>Comprueba la dirección en la pantalla del aparato y deja de usar la antigua. Tus 24 palabras no cambian.</p>
            </li>
          </ol>
        </PanelDatos>
        <GuiaCaptura archivo="/capturas/kaspa/aviso-ledger-kaspa.webp">
          El aviso oficial de Ledger, actualizado el 23 de diciembre de 2026. La fila de Kaspa dice que hay que mover los
          fondos si enviaste KAS antes de actualizar, y que afecta a todas las cuentas.
        </GuiaCaptura>
        <div className="gbc-body">
          <p>
            No era teoría. Al día siguiente salieron unos 1.590 millones de KAS de la mayor dirección de la red: el 5,7 %
            de todos los que existen, unos 33 millones de euros. Eran de Bitpanda, la plataforma austriaca. Se los llevó
            unlost.money, un servicio que dice haberlos puesto a salvo antes de que lo hiciera un ladrón.
          </p>
          <p>
            Bitpanda asegura que los saldos de sus clientes están intactos y que espera la devolución en unas semanas. El
            27 de diciembre esos KAS seguían en la dirección de unlost.money.{" "}
            <strong>El fallo era de Ledger, no de la red de Kaspa.</strong>
          </p>
        </div>
        <p className="gbc-fuente">
          Pasos y versiones: soporte oficial de Ledger. Lo de Bitpanda, por prensa (Trending Topics, 16 de diciembre de
          2026) y por la propia web de unlost.money; el saldo de la dirección, en la cadena. Cuidado con las estafas:
          Ledger nunca pide tus 24 palabras.
        </p>
      </GuiaSeccion>

      {/* ── 8 ── */}
      <GuiaSeccion
        id="espana"
        n={8}
        color="menta"
        rotulo="Si vives en España"
        titulo="Cómo comprar Kaspa en España y qué pide Hacienda"
        enUnaLinea="KAS se compra con euros en Kraken, Bitvavo y Bit2Me; guardarlo no tributa, y venderlo o cambiarlo por otra criptomoneda, sí."
      >
        <div className="gbc-body">
          <p>
            <strong>Comprar.</strong> El 27 de diciembre de 2026 tenían KAS con euros Kraken, Bitvavo y Bit2Me, las tres
            autorizadas bajo <Termino slug="mica">MiCA</Termino>. Kraken y Bit2Me piden un mínimo de 170 KAS, unos 4
            euros; Bitvavo, 5 euros. Retirarlo de Bitvavo cuesta 14 KAS, unos 32 céntimos.
          </p>
          <p>
            No lo busques en Binance al contado ni en el mercado de Coinbase: ese día no lo tenían. Y usa{" "}
            <Termino slug="orden-limitada">órdenes limitadas</Termino>. En Kraken se movieron 2,1 millones de KAS en
            24 horas, unos 49.000 euros, así que una compra grande a mercado puede salirte cara.
          </p>
          <p>
            <strong>Hacienda.</strong> Tener KAS guardado no tributa. Lo que cuenta es lo que haces con ellos:
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Lo que haces</th><th>Lo que ve Hacienda</th></tr></thead>
            <tbody>
              <tr><td><strong>Pasas KAS a tu cartera o a una cuenta nueva de Ledger</strong></td><td>Nada: siguen siendo tuyos. Guarda el registro</td></tr>
              <tr><td><strong>Cambias KAS por otra criptomoneda</strong></td><td>Una <Termino slug="permuta">permuta</Termino>: tributa como una venta</td></tr>
              <tr><td><strong>Vendes KAS por euros</strong></td><td><Termino slug="ganancia-patrimonial">Ganancia o pérdida</Termino>, con el método <Termino slug="fifo">FIFO</Termino></td></tr>
              <tr><td><strong>Minas KAS</strong></td><td><Termino slug="actividad-economica">Actividad económica</Termino>: pide darse de alta y va a la <Termino slug="base-general">base general</Termino>, con los gastos deducidos</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body" style={{ marginTop: 22 }}>
          <p>
            Un ejemplo. Compraste 10.000 KAS a 0,04 euros, 400 en total, y los vendes a 0,0225, por 225. Has perdido 175
            euros. Esa pérdida se declara y puede restar de otras ganancias del ahorro.
          </p>
        </div>
        <p className="gbc-fuente">
          Mercados, mínimos, retirada y volumen: API de cada plataforma, 27 de diciembre de 2026. La comisión de retirada
          cambia a diario. El método completo, en la guía de{" "}
          <Link href="/guias/fiscalidad-cripto-espana">fiscalidad de las criptomonedas en España</Link>.
        </p>
      </GuiaSeccion>

      {/* ── 9 ── */}
      <GuiaSeccion
        id="riesgos"
        n={9}
        color="coral"
        rotulo="Lo que puede salir mal"
        titulo="Los riesgos de Kaspa"
        enUnaLinea="Kaspa vale un 88 % menos que en 2024, paga cada año la mitad a sus mineros, depende de dos grupos y apenas tiene uso."
      >
        <div className="gbc-body">
          <ul>
            <li><strong>El precio.</strong> Un 88 % por debajo de su máximo de julio de 2024 y un 41 % menos que hace un año, en euros. Es la <Termino slug="volatilidad">volatilidad</Termino> de una <Termino slug="altcoin">altcoin</Termino> mediana.</li>
            <li><strong>El presupuesto de seguridad.</strong> Hoy, unos 35.700 euros al día para proteger una red de 627 millones. Sin más precio ni más comisiones, la mitad cada año.</li>
            <li><strong>Menos mineros, en menos manos.</strong> La potencia cae un 83 % desde el máximo, y dos grupos firman cerca de seis de cada diez bloques.</li>
            <li><strong>Poco uso.</strong> Una operación por segundo en una red preparada para miles, y unos 358.000 dólares en sus aplicaciones.</li>
            <li><strong>Pocos compradores.</strong> En todo el mundo se movieron unos 3,7 millones de euros al contado en 24 horas. Si muchos venden a la vez, el precio se hunde.</li>
            <li><strong>Cambios grandes a la vista.</strong> PQAI sería un <Termino slug="hard-fork">hard fork</Termino>: quien no actualice se queda fuera. Y parte de lo que trajo Toccata se desaconsejó a los seis meses.</li>
          </ul>
        </div>
        <p className="gbc-fuente">Precio y volumen: CoinGecko. Red: api.kaspa.org. Aplicaciones: DefiLlama. Todo, 27 de diciembre de 2026.</p>
        <DisclaimerRiesgo variante="general" />
      </GuiaSeccion>

      {/* ── 10 ── */}
      <GuiaSeccion
        id="preguntas"
        n={10}
        color="cielo"
        rotulo="Dudas sueltas"
        titulo="Preguntas frecuentes sobre Kaspa"
      >
        <div className="gbc-body kas-preguntas">
          <h3>¿Kaspa es mejor que Bitcoin?</h3>
          <p>Es más rápida, no más segura. Bitcoin paga a sus mineros casi 600 veces más al día y tiene muchos más años de historia. Kaspa resuelve la espera, a cambio de ser una red mucho más pequeña.</p>
          <h3>¿Se puede hacer staking con Kaspa?</h3>
          <p>No. Kaspa funciona con mineros, no con <Termino slug="staking">staking</Termino>. Si una web te ofrece intereses por tus KAS, te está pidiendo que se los prestes, y asumes el riesgo de que no te los devuelva.</p>
          <h3>¿Cuántos KAS habrá?</h3>
          <p>Unos 28.704 millones. El 27 de diciembre de 2026 ya se habían emitido 27.879 millones, el 97,1 %.</p>
          <h3>¿Quién controla Kaspa?</h3>
          <p>Ninguna empresa. DAGLabs cerró y el código es abierto. Lo mantiene un grupo de desarrolladores, y los cambios valen solo si los mineros y los <Termino slug="nodo">nodos</Termino> instalan la versión nueva.</p>
          <h3>¿Tiene contratos inteligentes?</h3>
          <p>A su manera. Desde junio de 2026 sus monedas pueden llevar condiciones de gasto. Para programas como los de Ethereum hay redes aparte que se apoyan en ella, como Igra y Kasplex, todavía muy pequeñas.</p>
          <h3>¿Están en peligro mis KAS por el fallo de Ledger?</h3>
          <p>Solo si los enviaste desde un Ledger sin actualizar. Si únicamente has recibido, actualiza antes de enviar. Si los tienes en otra cartera, este fallo no te afecta.</p>
        </div>
      </GuiaSeccion>

      {/* ── Anuncio final ── */}
      <GuiaAnuncio producto="cursos" estado={d.estado} />

      {/* ── QUIZ ── */}
      <section id="quiz" className="gbc-section">
        <div className="gbc-gc">
          <h2 className="sr-only">Comprueba lo que sabes de Kaspa</h2>
          {d.isRegistered ? <GuideKaspaQuiz /> : <GuideQuizCuenta slug={SLUG} />}
        </div>
      </section>

      <GuiaFinal slug={SLUG}>
        <GuideInteractions {...d.interacciones} />
      </GuiaFinal>

      <Footer />
    </div>
  );
}
