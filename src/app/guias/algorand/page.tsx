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
import GuideAlgorandStaking from "./GuideAlgorandStaking";
import GuideAlgorandQuiz from "./GuideAlgorandQuiz";
import "./algorand.css";

/**
 * Guía «Qué es Algorand (ALGO)» (27-12-2026).
 * Consulta objetivo: «qué es algorand». Quien la busca quiere saber qué es, para
 * qué se usa, por qué ha subido y si compensa el staking.
 *
 * Lo que tiene y las demás no: el pago por bloque leído en la red y de dónde sale
 * el dinero, hasta cuándo está prometido, una calculadora de nodo propio frente a
 * pool, qué parte de la red está protegida de la cuántica y cuál no, y España.
 *
 * LO QUE CADUCA, y de dónde sale (todo leído el 27-12-2026; el detalle, en
 * informes/guia-algorand-hoja-de-datos.md):
 *  · Pago por bloque, ALGO participando, cuentas, segundos por bloque y fondo de
 *    recompensas: la propia red. El bono baja un 1 % cada millón de bloques.
 *  · Precio, puesto y serie diaria: CoinGecko, en euros.
 *  · Dinero en aplicaciones y monedas estables: DefiLlama, en dólares.
 *  · Recompensas hasta enero de 2028, tope y King Safety: nota oficial del 6-11-2026.
 *  · Hoja de ruta poscuántica: boletín oficial de diciembre de 2026. Las fechas
 *    de 2027 son planes: hay que comprobar si se cumplen.
 *  · Reservas y ventas de la fundación: informes de transparencia y Blockworks.
 */
export const metadata = metadatosGuia("algorand", {
  alternates: { canonical: "/guias/algorand" },
  title: "Qué es Algorand (ALGO): staking, red y riesgos",
  description:
    "Qué es Algorand, la red que elige en secreto a quien valida: cuánto paga hoy el staking, con calculadora, por qué ha subido y qué protege de la cuántica.",
  openGraph: {
    title: "Qué es Algorand (ALGO): staking, red y riesgos",
    description:
      "El sorteo secreto de Algorand explicado fácil, lo que paga cada bloque y quién pone ese dinero, nodo propio o pool, uso real, Hacienda y riesgos con cifras. Con quiz y logro.",
    type: "article",
  },
});

const SLUG = "algorand";

const SECCIONES = [
  { id: "que-es", label: "Qué es" },
  { id: "sorteo", label: "Cómo funciona" },
  { id: "uso", label: "Uso real" },
  { id: "cuantica", label: "¿Resiste a la cuántica?" },
  { id: "moneda", label: "La moneda ALGO" },
  { id: "subida", label: "Por qué ha subido" },
  { id: "staking", label: "Staking" },
  { id: "espana", label: "Desde España" },
  { id: "riesgos", label: "Riesgos" },
  { id: "preguntas", label: "Preguntas" },
  { id: "quiz", label: "Quiz" },
];

const PASOS = [
  {
    nombre: "1. Cada uno sortea en casa",
    nota: "En tu propio ordenador",
    texto: "Cada cuenta que participa combina su clave secreta con un número público que cambia en cada ronda. Solo ella ve si le ha tocado.",
  },
  {
    nombre: "2. Los elegidos proponen",
    nota: "Unos 20 por ronda",
    texto: "Quien gana envía su bloque junto con una prueba. Cualquiera puede comprobar que no se lo ha inventado.",
  },
  {
    nombre: "3. Otro grupo vota",
    nota: "Hace falta un 74 % de los votos",
    texto: "Un comité, también sorteado, se queda con un solo bloque. En la ronda siguiente se sortea todo otra vez.",
  },
];

/** DefiLlama, 27-12-2026, millones de dólares. `ancho`: sobre NEAR (106) = 100. */
const DINERO = [
  { nombre: "NEAR", cifra: "106 M$", ancho: 100 },
  { nombre: "Cardano", cifra: "35 M$", ancho: 33 },
  { nombre: "Algorand", cifra: "31 M$", ancho: 29 },
  { nombre: "Hedera", cifra: "18 M$", ancho: 17 },
];

/** CoinGecko, precio diario en euros. `ancho`: sobre 0,1211 = 100. */
const PRECIOS = [
  { nombre: "21 de noviembre", cifra: "0,067 €", ancho: 55 },
  { nombre: "3 de diciembre", cifra: "0,073 €", ancho: 60 },
  { nombre: "6 de diciembre", cifra: "0,121 €", ancho: 100 },
  { nombre: "10 de diciembre", cifra: "0,087 €", ancho: 71 },
  { nombre: "27 de diciembre", cifra: "0,099 €", ancho: 82 },
];

export default async function AlgorandPage() {
  const d = await datosDeGuia(SLUG);

  return (
    <div className="gbc-wrap">
      <GuideBreadcrumbJsonLd slug={SLUG} />
      <SiteNav {...d.nav} />

      <header className="gbc-hero">
        <h1 className="gbc-hero-title">
          Qué es Algorand (ALGO):<br />
          <span className="gbc-hero-gold">la red que elige por sorteo secreto</span>
        </h1>
        <p className="gbc-respuesta">
          <strong>Algorand es una red para mover dinero y crear aplicaciones en la que un sorteo secreto decide quién
          escribe cada bloque.</strong> Su moneda es ALGO. Enviar dinero cuesta 0,001 ALGO y es definitivo en unos 3
          segundos. Validar paga hoy cerca de un 4,8 % al año, pero ese dinero lo pone casi todo la fundación, y solo lo
          ha prometido hasta enero de 2028.
        </p>
        <p className="gbc-revisado">Revisada el <strong>27 de diciembre de 2026</strong> · Datos de la red leídos ese día en la propia cadena</p>
      </header>

      <GuiaIndice slug={SLUG} secciones={SECCIONES} />

      {/* ── 1 ── */}
      <GuiaSeccion
        id="que-es"
        n={1}
        color="cielo"
        rotulo="Lo básico"
        titulo="Qué es Algorand y quién está detrás"
        enUnaLinea="Algorand es una red creada en 2017 por el criptógrafo Silvio Micali; hoy la dirige una fundación que en 2026 se ha mudado a Estados Unidos."
      >
        <div className="gbc-body">
          <p>
            Algorand es una <Termino slug="blockchain">blockchain</Termino>: un registro público que comparten muchos
            ordenadores y que nadie controla solo. Sirve para enviar dinero, crear monedas y ejecutar{" "}
            <Termino slug="smart-contract">contratos inteligentes</Termino>, programas que se cumplen solos.
          </p>
          <p>
            La ideó <strong>Silvio Micali</strong>, profesor del MIT. En 2012 ganó, junto con Shafi Goldwasser, el premio
            Turing, el más importante de la informática. Fundó Algorand en 2017 y la red arrancó en junio de 2019. Ese mes
            se vendieron 25 millones de ALGO en una subasta, a 2,40 dólares cada uno.
          </p>
          <h3 className="gbc-sub">Un 2026 de mudanza</h3>
          <p>
            Durante años hubo dos organizaciones: la empresa de Micali, que hacía la tecnología, y la Fundación Algorand,
            que cuidaba del resto. En 2026 cambió casi todo:
          </p>
          <ul>
            <li><strong>Enero.</strong> La fundación anuncia su vuelta a Estados Unidos, con un consejo nuevo.</li>
            <li><strong>Marzo.</strong> Despide a una cuarta parte de la plantilla. Al día siguiente anuncia que se queda con el desarrollo y la propiedad intelectual de la empresa.</li>
            <li><strong>Agosto.</strong> Llega un director nuevo, William Herkelrath, en lugar de Staci Warden.</li>
            <li><strong>Diciembre.</strong> Cambia de plan: quiere vender su seguridad frente a los ordenadores cuánticos a otras redes, no solo atraer gente a la suya.</li>
          </ul>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>ALGO en cifras</th><th>27 de diciembre de 2026</th></tr></thead>
            <tbody>
              <tr><td><strong>Precio de 1 ALGO</strong></td><td>0,099 euros, casi igual que hace un año</td></tr>
              <tr><td><strong><Termino slug="market-cap">Capitalización</Termino></strong></td><td>Unos 898 millones de euros, puesto 66</td></tr>
              <tr><td><strong><Termino slug="ath">Máximo histórico</Termino></strong></td><td>3,15 euros el 20 de junio de 2019. Hoy vale un 97 % menos</td></tr>
              <tr><td><strong>Mínimo histórico</strong></td><td>0,063 euros el 21 de noviembre de 2026</td></tr>
              <tr><td><strong><Termino slug="oferta-circulante">En circulación</Termino></strong></td><td>9.088 millones, de un máximo de 10.000</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">
          Precio, máximo y mínimo: CoinGecko. Premio Turing: MIT. Subasta: CoinDesk, junio de 2019. Cambios de 2026: blog de
          Algorand y The Block.
        </p>
      </GuiaSeccion>

      {/* ── 2 ── */}
      <GuiaSeccion
        id="sorteo"
        n={2}
        color="lila"
        rotulo="Por dentro"
        titulo="Cómo funciona Algorand: el sorteo secreto"
        enUnaLinea="En cada ronda, cada cuenta comprueba en privado si le ha tocado; cuando los demás se enteran de quién ha ganado, el bloque ya está enviado."
      >
        <div className="gbc-body">
          <p>
            En una red con <Termino slug="prueba-de-participacion">prueba de participación</Termino>, quien tiene monedas
            ayuda a decidir qué movimientos son válidos. A quien hace ese trabajo se le llama{" "}
            <Termino slug="validador">validador</Termino>. En muchas redes se sabe de antemano a quién le toca, y eso da
            tiempo a atacarlo o presionarlo.
          </p>
          <p>
            Algorand lo resuelve con un sorteo que cada uno hace en su casa. Imagina una lotería en la que rascas tu boleto
            a solas y solo lo enseñas si tiene premio.
          </p>
        </div>
        <PanelDatos color="lila" rotulo="Lo que pasa en cada ronda" titulo="Tres pasos, menos de tres segundos">
          <ul className="algo-pasos gbc-pasteles">
            {PASOS.map((p) => (
              <li key={p.nombre}>
                <h3>{p.nombre}</h3>
                <small>{p.nota}</small>
                <p>{p.texto}</p>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <div className="gbc-body">
          <p>
            Cuantos más ALGO tienes, más boletos juegas. Con el 1 % de lo que participa, ganas cerca del 1 % de las veces.
            La herramienta que hace posible el sorteo se llama <Termino slug="funcion-aleatoria-verificable">función aleatoria verificable</Termino>, o VRF. Micali es uno de sus
            inventores.
          </p>
          <h3 className="gbc-sub">Rápida, barata y sin marcha atrás</h3>
          <p>
            Medido en 200.000 bloques, sale uno cada <strong>2,82 segundos</strong>. Un pago incluido en un bloque ya no se
            deshace, sin esperar más: eso es la <Termino slug="finalidad">finalidad</Termino>. La comisión mínima es de
            0,001 ALGO, <strong>una centésima de céntimo de euro</strong>.
          </p>
          <p>
            Que sea rápida no significa que vaya llena. En nuestra muestra pasaban por ella unas 10 operaciones por segundo.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/algorand/bloque-recompensa.webp">
          Un bloque del 27 de diciembre, visto en un explorador público: 49 operaciones, la cuenta que ganó el sorteo
          («Proposer») y 0,001 ALGO de comisión en cada línea.
        </GuiaCaptura>
        <p className="gbc-fuente">
          Tiempo por bloque, operaciones y comisión: medición propia en la red, 27 de diciembre de 2026. Tamaño de los comités:
          código público de Algorand.
        </p>
      </GuiaSeccion>

      {/* ── 3 ── */}
      <GuiaSeccion
        id="uso"
        n={3}
        color="amarillo"
        rotulo="Más allá de la teoría"
        titulo="Para qué se usa Algorand hoy"
        enUnaLinea="Se usa en pagos, ayuda humanitaria y viviendas troceadas en participaciones, pero mueve poco dinero y varios socios famosos se han ido."
      >
        <div className="gbc-body">
          <p>
            La tecnología ha convencido más que el uso. Las aplicaciones financieras de la red,{" "}
            <Termino slug="defi">DeFi</Termino>, guardan unos 31 millones de dólares. En febrero de 2024 eran 319. A esa
            medida se la llama <Termino slug="tvl">TVL</Termino>, y sirve para comparar:
          </p>
        </div>
        <PanelDatos color="cielo" rotulo="27 de diciembre de 2026" titulo="Dinero guardado en aplicaciones">
          <ul className="algo-barras gbc-pasteles">
            {DINERO.map((b) => (
              <li key={b.nombre}>
                <span className="algo-barra-nombre">{b.nombre}</span>
                <span className="algo-barra" aria-hidden="true"><i style={{ width: `${b.ancho}%` }} /></span>
                <strong>{b.cifra}</strong>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <div className="gbc-body">
          <p>
            <Link href="/guias/solana">Solana</Link> no cabe en el gráfico: tiene 4.106 millones, unas 134 veces más.
          </p>
          <h3 className="gbc-sub">Lo que sí funciona</h3>
          <ul>
            <li><strong>HesabPay.</strong> Una aplicación de pagos de Afganistán. La agencia de la ONU para los refugiados ha enviado con ella más de 35 millones de dólares a más de 625.000 personas que volvían al país.</li>
            <li><strong>Lofty.</strong> Vende casas de Estados Unidos en trozos pequeños, un caso de <Termino slug="tokenizacion">tokenización</Termino>. DefiLlama le calcula unos 101 millones de dólares, que cuenta aparte.</li>
            <li><strong>Dólares digitales.</strong> Hay unos 73 millones en <Termino slug="stablecoin">stablecoins</Termino>, casi todo USDC. La cifra salta mucho: un mes antes eran 137.</li>
          </ul>
          <h3 className="gbc-sub">Lo que se quedó por el camino</h3>
          <ul>
            <li><strong>La FIFA.</strong> Lanzó en Algorand su colección de <Termino slug="nft">NFT</Termino>. En 2025 se la llevó a una red propia hecha con la tecnología de <Link href="/guias/avalanche">Avalanche</Link>.</li>
            <li><strong>El Salvador.</strong> En 2021, una empresa firmó con el Gobierno para construir sobre Algorand. No hemos encontrado ningún resultado público. La cartera estatal, Chivo, no la usaba.</li>
          </ul>
        </div>
        <p className="gbc-fuente">
          Dinero en aplicaciones y stablecoins: DefiLlama. Afganistán: datos que publica Algorand. FIFA y El Salvador: The
          Block, mayo de 2025 y septiembre de 2021.
        </p>
      </GuiaSeccion>

      {/* ── Anuncio de media guía ── */}
      <GuiaAnuncio producto="portfolio" variante="compacto" estado={d.estado} />

      {/* ── 4 ── */}
      <GuiaSeccion
        id="cuantica"
        n={4}
        color="menta"
        rotulo="Su gran apuesta"
        titulo="¿Algorand resiste a los ordenadores cuánticos?"
        enUnaLinea="Solo en parte: el historial y las cuentas Falcon están protegidos; las cuentas normales, los votos y el sorteo siguen con criptografía clásica."
      >
        <div className="gbc-body">
          <p>
            Un ordenador cuántico lo bastante potente podría falsificar las{" "}
            <Termino slug="firma-digital">firmas</Termino> que usan casi todas las criptomonedas. Hoy no existe. La{" "}
            <Termino slug="criptografia-poscuantica">criptografía poscuántica</Termino> prepara firmas que lo aguanten, y
            Algorand empezó antes que la mayoría. Usa una que se llama Falcon.
          </p>
          <p>
            <strong>Eso no quiere decir que tus ALGO estén ya a salvo.</strong> Depende de la pieza:
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Parte de la red</th><th>¿Protegida?</th><th>Detalle</th></tr></thead>
            <tbody>
              <tr><td><strong>El historial</strong></td><td>Sí, desde 2022</td><td>Cada 256 bloques, la red firma un resumen con Falcon</td></tr>
              <tr><td><strong>Cuentas Falcon</strong></td><td>Sí, desde agosto de 2026</td><td>Hay que elegirlas. Cada envío cuesta 0,003 ALGO, el triple</td></tr>
              <tr><td><strong>Cuentas normales</strong></td><td>No</td><td>Son las de siempre, con firma clásica</td></tr>
              <tr><td><strong>El sorteo y los votos</strong></td><td>No</td><td>Previsto para 2027</td></tr>
            </tbody>
          </table>
        </div>
        <GuiaCaptura archivo="/capturas/algorand/hoja-ruta-poscuantica.webp">
          La hoja de ruta de diciembre. Ahora («Now») solo hay cuentas Falcon. Proteger los votos y el sorteo se deja para
          2027.
        </GuiaCaptura>
        <div className="gbc-body">
          <p>
            Falcon se apoya en un tipo de matemáticas, los{" "}
            <Termino slug="criptografia-de-reticulos">retículos</Termino>, que también está a examen. El 30 de noviembre de
            2026, Anthropic publicó unos trabajos teóricos sobre cómo atacarlos. Un grupo de 21 criptógrafos respondió que
            eso queda lejos de ser práctico. Uno de ellos es Chris Peikert, científico jefe de Algorand, así que no es una
            opinión del todo neutral.
          </p>
          <p>
            Qué redes van más avanzadas lo comparamos en la guía de{" "}
            <Link href="/guias/criptomonedas-poscuanticas">criptomonedas poscuánticas</Link>.
          </p>
        </div>
        <p className="gbc-fuente">
          Cuentas Falcon, coste y planes: blog y boletín de Algorand, agosto a diciembre de 2026, y código público de la red.
        </p>
      </GuiaSeccion>

      {/* ── 5 ── */}
      <GuiaSeccion
        id="moneda"
        n={5}
        color="cielo"
        rotulo="Las cuentas de la moneda"
        titulo="La moneda ALGO: qué pasa al llegar a 10.000 millones"
        enUnaLinea="Los 10.000 millones de ALGO existen desde el primer día; lo que se acaba no es la creación de monedas, sino lo que la fundación tiene para repartir."
      >
        <div className="gbc-body">
          <p>
            ALGO sirve para pagar comisiones, participar en el sorteo y cobrar por ello. A diferencia de Bitcoin, no se
            fabrica poco a poco. <strong>Los 10.000 millones se crearon todos al arrancar la red.</strong> Cuando se dice
            que «se emiten» ALGO, en realidad salen de una cuenta de la fundación.
          </p>
          <p>
            Quedan unos 912 millones fuera de circulación. El día que se repartan todos no se romperá nada: la oferta dejará
            de crecer. El problema es otro. <strong>Sin esas reservas, a los validadores habrá que pagarles con
            comisiones, y hoy no alcanzan.</strong>
          </p>
          <h3 className="gbc-sub">La fundación vende</h3>
          <p>
            La fundación se financia vendiendo ALGO. Tenía 1.134 millones al acabar 2025 y 1.036 a finales de junio de 2026.
            Son 98 millones menos en medio año, entre ventas, recompensas y gastos. A ese ritmo, la reserva duraría unos
            cinco años. Solo de enero a marzo vendió 24 millones.
          </p>
          <p>
            En noviembre descartó, por ahora, subir el tope de 10.000 millones. También descartó encarecer la comisión
            mínima. Eran dos de las ideas para pagar a los validadores a largo plazo, y no hemos encontrado cuál las sustituye.
          </p>
        </div>
        <p className="gbc-fuente">
          Oferta: datos de arranque de la red y CoinGecko. Reservas y ventas: informes de transparencia de la fundación y
          Blockworks. Tope y comisión: nota oficial del 6 de noviembre de 2026.
        </p>
      </GuiaSeccion>

      {/* ── 6 ── */}
      <GuiaSeccion
        id="subida"
        n={6}
        color="lila"
        rotulo="Lo que ha pasado en diciembre"
        titulo="Por qué ha subido Algorand un 33 % en un mes"
        enUnaLinea="Subió de golpe entre el 3 y el 6 de diciembre, en plena ola de noticias sobre cuántica; la causa exacta no la puede demostrar nadie."
      >
        <div className="gbc-body">
          <p>
            El 33 % engaña un poco. ALGO venía de tocar el precio más bajo de su historia el 21 de noviembre. Y casi toda la
            subida se hizo en tres días:
          </p>
        </div>
        <PanelDatos color="lila" rotulo="Precio de 1 ALGO, en euros" titulo="Del suelo al pico, y a medio camino">
          <ul className="algo-barras gbc-pasteles">
            {PRECIOS.map((b) => (
              <li key={b.nombre}>
                <span className="algo-barra-nombre">{b.nombre}</span>
                <span className="algo-barra" aria-hidden="true"><i style={{ width: `${b.ancho}%` }} /></span>
                <strong>{b.cifra}</strong>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <div className="gbc-body">
          <p>
            <strong>Del 3 al 6 subió un 65 %. En los cuatro días siguientes perdió un 29 %.</strong> En esas fechas
            coincidieron tres cosas:
          </p>
          <ul>
            <li><strong>30 de noviembre.</strong> Salen los trabajos de Anthropic sobre retículos, y se vuelve a hablar de seguridad cuántica.</li>
            <li><strong>2 de diciembre.</strong> La NSA, agencia de seguridad de Estados Unidos, pide a los sistemas de seguridad nacional que aceleren el paso a la criptografía poscuántica. Suben varias monedas asociadas al tema.</li>
            <li><strong>1 y 3 de diciembre.</strong> Algorand presenta su cartera para varias redes y su nuevo rumbo.</li>
          </ul>
          <p>
            La prensa lo atribuye a eso, y las fechas encajan. Pero que dos cosas coincidan no prueba que una cause la otra.
            Lo que no ha cambiado es el uso: entre julio y septiembre, las operaciones de la red cayeron un 14 %.
          </p>
        </div>
        <p className="gbc-fuente">
          Precios diarios: CoinGecko, en euros. NSA: The Block, 2 de diciembre de 2026. Operaciones: Blockworks, tercer
          trimestre de 2026.
        </p>
      </GuiaSeccion>

      {/* ── 7 ── */}
      <GuiaSeccion
        id="staking"
        n={7}
        color="menta"
        rotulo="Haz tus cuentas"
        titulo="Staking de Algorand: ¿nodo propio o pool?"
        enUnaLinea="Con 30.000 ALGO puedes cobrar con tu propio nodo; con menos, necesitas un pool. En los dos casos paga la fundación, hasta enero de 2028."
      >
        <div className="gbc-body">
          <p>
            Hacer <Termino slug="staking">staking</Termino> es poner tus monedas a participar en el sorteo. En Algorand se
            cobra desde enero de 2025. Antes existían premios por votar en la{" "}
            <Termino slug="gobernanza">gobernanza</Termino>, que ya se cerraron: si una web te los ofrece, está anticuada.
          </p>
          <h3 className="gbc-sub">Cuánto paga cada bloque</h3>
          <p>
            Quien gana el sorteo cobra una media de <strong>8,03 ALGO por bloque</strong>. De ellos, 8,02 son un bono de la
            fundación. La mitad de las comisiones, la otra parte, son 0,016. El bono empezó en 10 ALGO y baja un 1 % cada
            millón de bloques, unos 33 días.
          </p>
          <p>
            Participan 1.861 millones de ALGO, uno de cada cinco en circulación. Repartido entre ellos, sale{" "}
            <strong>cerca de un 4,8 % al año</strong>. Ese porcentaje mengua con el bono, y también si entra más gente.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/algorand/bono-insostenible.webp">
          Lo dice la propia documentación técnica: el bono es, a propósito, insostenible con las comisiones de la red. Se
          paga mientras la fundación ponga el dinero.
        </GuiaCaptura>
        <div className="gbc-body">
          <p>
            <strong>¿Y si la fundación dejara de pagar?</strong> Con las comisiones de hoy, 30.000 ALGO pasarían de ganar
            unos 1.450 al año a ganar unos 3. La cuenta de la que salen los pagos tenía 16 millones el 27 de diciembre:
            para unos 80 días. Hay que irla rellenando.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/algorand/recompensas-hasta-2028.webp">
          La nota del 6 de noviembre de 2026: las recompensas siguen hasta enero de 2028. En el mismo texto se descartan, por
          ahora, las ideas para financiarlas después.
        </GuiaCaptura>
        <div className="gbc-body">
          <h3 className="gbc-sub">Las tres formas de hacerlo</h3>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Opción</th><th>Mínimo</th><th>Lo que se queda</th><th>Lo que debes saber</th></tr></thead>
            <tbody>
              <tr><td><strong><Termino slug="nodo">Nodo</Termino> propio</strong></td><td>30.000 ALGO, unos 2.960 €</td><td>2 ALGO de alta y tu ordenador</td><td>Encendido siempre: 16 GB de memoria y 100 GB de disco rápido. El máximo es de 70 millones</td></tr>
              <tr><td><strong><Termino slug="pool-de-staking">Pool</Termino> de Reti</strong></td><td>Lo pone cada pool, a veces 1 ALGO</td><td>Lo más habitual, un 5 % de lo que ganas</td><td>Tus ALGO los guarda un contrato</td></tr>
              <tr><td><strong><Termino slug="staking-liquido">Staking líquido</Termino></strong></td><td>Sin mínimo alto</td><td>10 % en Folks (xALGO), 8 % en Tinyman (tALGO)</td><td>Recibes otra moneda, que sube frente a ALGO y puedes vender</td></tr>
            </tbody>
          </table>
        </div>
        <Practica titulo="Nodo propio o pool: qué te queda">
          <GuideAlgorandStaking />
        </Practica>
        <div className="gbc-body">
          <p>
            Con 30.000 ALGO, la red paga unos 1.450 al año, unos 143 euros. <strong>Un pool con un 5 % de comisión se
            quedaría 7 euros.</strong> Un nodo que gaste 60 euros al año sale mucho más caro. Con esos números, montar uno
            solo para ahorrarte la comisión compensa a partir de unos 250.000 ALGO.
          </p>
          <p>
            Hay otros motivos para tenerlo: no entregas tus monedas a ningún contrato y ayudas a repartir la red. Pero{" "}
            <strong>basta una caída del 4,6 % en el precio para borrar un año entero de staking</strong>, sin contar gastos.
          </p>
          <h3 className="gbc-sub">Por qué no te pueden multar</h3>
          <p>
            En Algorand no hay <Termino slug="slashing">slashing</Termino>, la multa que en otras redes te quita monedas. Tus
            ALGO no se bloquean: siguen en tu cuenta y puedes gastarlos mientras participas. Si tu nodo falla, la red lo
            aparta y deja de cobrar. Para volver pagas otra vez los 2 ALGO.{" "}
            <Link href="/guias/cardano">Cardano</Link> tampoco bloquea ni multa.
          </p>
        </div>
        <GuiaNota>
          <div className="gbc-nota-titulo">El despiste de los 0,1 ALGO</div>
          <div className="gbc-nota-cuerpo">
            <p>Cada cuenta debe conservar 0,1 ALGO, y otros 0,1 por cada moneda distinta que guarde. Además, para recibir
            USDC primero tienes que activarlo en tu cartera. Si no lo haces, el envío falla.</p>
          </div>
        </GuiaNota>
        <p className="gbc-fuente">
          Pago por bloque, ALGO participando y comisiones de los pools: lectura propia de la red, 27 de diciembre de 2026.
          Requisitos: documentación de Algorand. El 4,8 % es un cálculo nuestro: 11,2 millones de bloques al año por 8,03 ALGO.
        </p>
      </GuiaSeccion>

      {/* ── 8 ── */}
      <GuiaSeccion
        id="espana"
        n={8}
        color="amarillo"
        rotulo="Si vives en España"
        titulo="Algorand desde España: comprar, guardar y declarar"
        enUnaLinea="ALGO se compra con euros en Kraken, Bitvavo y Bit2Me; el staking tributa cuando lo cobras, y vender o cambiar, por la ganancia."
      >
        <div className="gbc-body">
          <p>
            <strong>Comprar.</strong> El 27 de diciembre de 2026 vendían ALGO con euros tres{" "}
            <Termino slug="exchange">exchanges</Termino>: Kraken, Bitvavo y Bit2Me. Los tres tienen licencia europea{" "}
            <Termino slug="mica">MiCA</Termino>, que vigila a la plataforma y no garantiza la moneda. Sacar ALGO de Bitvavo
            cuesta 3,2 ALGO, unos 32 céntimos.
          </p>
          <p>
            <strong>Guardar.</strong> La <Termino slug="wallet">cartera</Termino> más conocida es Pera, en el móvil o el
            navegador. La clave secreta la guardas tú, y si la pierdes no hay a quién reclamar. Para cantidades grandes, usa
            una <Termino slug="cold-wallet">cartera física</Termino>.
          </p>
          <p>
            <strong>Hacienda.</strong> Tener ALGO guardado no tributa. Esto sí:
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Lo que haces</th><th>Lo que ve Hacienda</th></tr></thead>
            <tbody>
              <tr><td><strong>Cobras el staking</strong></td><td><Termino slug="rendimiento-del-capital-mobiliario">Rendimiento del capital mobiliario</Termino>, por lo que valga ese día (consulta V1766-22)</td></tr>
              <tr><td><strong>Vendes ALGO por euros</strong></td><td><Termino slug="ganancia-patrimonial">Ganancia o pérdida</Termino>, con el método <Termino slug="fifo">FIFO</Termino></td></tr>
              <tr><td><strong>Cambias ALGO por otra moneda</strong></td><td>Una <Termino slug="permuta">permuta</Termino>: tributa como una venta</td></tr>
              <tr><td><strong>Entras en xALGO o tALGO</strong></td><td>Podría verse como una permuta. No hemos encontrado un criterio publicado: pregunta a un asesor</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body">
          <p>
            Con un nodo de 30.000 ALGO cobrarías unas 180 veces al año, y cada cobro lleva su fecha y su precio. Descarga el
            registro cada mes. En enero cuesta mucho más.
          </p>
        </div>
        <p className="gbc-fuente">
          Mercados en euros: API de cada plataforma. Licencias: registro europeo de la ESMA, 27 de diciembre de 2026. El método
          completo, en la guía de <Link href="/guias/fiscalidad-cripto-espana">fiscalidad de las criptomonedas en España</Link>.
        </p>
      </GuiaSeccion>

      {/* ── 9 ── */}
      <GuiaSeccion
        id="riesgos"
        n={9}
        color="coral"
        rotulo="Lo que puede salir mal"
        titulo="Los riesgos de Algorand, con cifras"
        enUnaLinea="ALGO vale un 97 % menos que en 2019, las recompensas dependen de una fundación que vende sus reservas, y el uso no acompaña."
      >
        <div className="gbc-body">
          <ul>
            <li><strong>El precio.</strong> Cien euros comprados en el máximo de 2019 serían hoy unos 3. Y en diciembre perdió un 29 % en cuatro días: su <Termino slug="volatilidad">volatilidad</Termino> es muy alta.</li>
            <li><strong>Un sueldo con fecha de caducidad.</strong> Entre julio y septiembre se pagaron 20 millones de ALGO en recompensas y se cobraron 98.000 en comisiones: <strong>unas 200 veces menos</strong>. El compromiso acaba en enero de 2028.</li>
            <li><strong>La fundación manda y vende.</strong> Decide las recompensas y el rumbo, y vende ALGO para pagar sus gastos. En noviembre cerró los consejos de la comunidad, y en diciembre dejó en pausa su programa de ayudas.</li>
            <li><strong>Concentración.</strong> Las 20 cuentas mayores reúnen el 52 % de lo que participa. Los pools de Reti suman cerca de un tercio, y un fallo en su contrato afectaría a todos a la vez.</li>
            <li><strong>Poco uso.</strong> El dinero en sus aplicaciones ha bajado de 319 a 31 millones de dólares en menos de tres años.</li>
            <li><strong>Las promesas cuánticas.</strong> Lo que falta es para 2027, y los plazos se suelen retrasar. No es una razón para creer que tu cuenta ya está protegida.</li>
          </ul>
          <h3 className="gbc-sub">El robo de MyAlgo en 2023</h3>
          <p>
            MyAlgo era una cartera web muy usada en la red, hecha por otra empresa. En febrero de 2023 vaciaron unas 25
            cuentas y se llevaron alrededor de 9 millones de dólares, según la prensa. Según la investigación preliminar,
            los atacantes colaron código malicioso en la web. <strong>La red no falló: falló la cartera.</strong> Por eso
            importa dónde guardas tu <Termino slug="clave-privada">clave privada</Termino>.
          </p>
          <h3 className="gbc-sub">Qué ha dicho la SEC</h3>
          <p>
            En abril de 2023, el regulador de la bolsa de Estados Unidos citó ALGO como un valor financiero sin registrar en
            su demanda contra el exchange Bittrex. El caso acabó con un acuerdo, sin admitir ni negar los hechos. En marzo
            de 2026 cambió de criterio: en un texto interpretativo, la SEC considera ALGO una materia prima digital, no un
            valor. Es una interpretación, no una ley, y se puede revisar.
          </p>
        </div>
        <p className="gbc-fuente">
          Recompensas y comisiones: Blockworks, tercer trimestre de 2026. Concentración: lectura propia de la red, 27 de
          diciembre. MyAlgo: prensa, febrero y marzo de 2023. SEC: Registro Federal de Estados Unidos, 23 de marzo de 2026.
        </p>
        <DisclaimerRiesgo variante="general" />
      </GuiaSeccion>

      {/* ── 10 ── */}
      <GuiaSeccion
        id="preguntas"
        n={10}
        color="lila"
        rotulo="Dudas sueltas"
        titulo="Preguntas frecuentes sobre Algorand"
      >
        <div className="gbc-body algo-preguntas">
          <h3>¿Algorand tiene futuro?</h3>
          <p>Nadie lo sabe. A favor tiene una red rápida y barata, y ventaja en seguridad cuántica. En contra, poco uso y unas recompensas que dependen de la fundación. Fíjate en dos cosas: si suben las comisiones y qué se decide antes de enero de 2028.</p>
          <h3>¿Puede ALGO volver a su máximo?</h3>
          <p>Tendría que multiplicarse casi por 32. Con las monedas que circulan ahora, valdría unos 28.600 millones de euros en total. No es imposible, pero nada de lo que hemos leído lo anticipa.</p>
          <h3>¿Cuántos ALGO necesito para hacer staking?</h3>
          <p>Para cobrar con un nodo propio, 30.000. En un pool o en staking líquido puedes entrar con mucho menos, y algunos pools aceptan desde 1 ALGO.</p>
          <h3>¿El staking de Algorand bloquea mis monedas?</h3>
          <p>No. Con nodo propio siguen en tu cuenta. En un pool puedes retirarlas, y en staking líquido devuelves la moneda recibida o la vendes. Lo que ofrezca un exchange tendrá sus propias reglas.</p>
          <h3>¿Quién es el dueño de Algorand?</h3>
          <p>La red no tiene dueño, y su código es público. Pero la Fundación Algorand dirige el desarrollo, guarda las reservas y paga casi todas las recompensas. Su peso es enorme.</p>
          <h3>¿En qué se diferencia de Hedera?</h3>
          <p>En <Link href="/guias/hedera">Hedera</Link> los nodos los llevan empresas de un consejo. En Algorand cualquiera puede montar uno y entrar en el sorteo, aunque solo cobre desde 30.000 ALGO.</p>
        </div>
      </GuiaSeccion>

      {/* ── Anuncio final ── */}
      <GuiaAnuncio producto="cursos" estado={d.estado} />

      {/* ── QUIZ ── */}
      <section id="quiz" className="gbc-section">
        <div className="gbc-gc">
          <h2 className="sr-only">Comprueba lo que sabes de Algorand</h2>
          {d.isRegistered ? <GuideAlgorandQuiz /> : <GuideQuizCuenta slug={SLUG} />}
        </div>
      </section>

      <GuiaFinal slug={SLUG}>
        <GuideInteractions {...d.interacciones} />
      </GuiaFinal>

      <Footer />
    </div>
  );
}
