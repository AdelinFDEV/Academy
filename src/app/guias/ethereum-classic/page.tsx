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
import GuideEthereumClassicEspera from "./GuideEthereumClassicEspera";
import GuideEthereumClassicQuiz from "./GuideEthereumClassicQuiz";
import "./ethereum-classic.css";

/**
 * Guía «Qué es Ethereum Classic (ETC)» (27-12-2026).
 * Consulta objetivo: «qué es ethereum classic». Quien la busca suele creer que
 * es «el Ethereum barato»: eso se aclara en la primera frase.
 *
 * Lo que tiene y las demás no: quién mina ETC hoy y cuánto se usa, leído en la
 * cadena; por qué un depósito tarda doce horas, con calculadora; el cierre de
 * la entidad que la financiaba y el pleito de Olympia; el dinero de The DAO aún
 * sin reclamar; y qué pasa si mandas ETC a una dirección de Ethereum.
 *
 * LO QUE CADUCA, y de dónde sale (todo leído el 27-12-2026; el detalle, en
 * informes/guia-ethereum-classic-hoja-de-datos.md):
 *  · Precio, puesto y máximo: CoinGecko.
 *  · Potencia, cooperativas, operaciones y bloques: la propia cadena, 20-27 dic.
 *  · Dinero en aplicaciones: DefiLlama. Coste de un ataque: crypto51.app.
 *  · Confirmaciones: Kraken, Bitvavo y Coinbase.
 *  · Olympia, Wasp y Stinger: propuestas (ECIP) sin activar. Volver a mirarlas
 *    en el primer trimestre de 2027.
 *  · Fondo de Grayscale: informe trimestral a 30-9-2026.
 *  · Próxima bajada de la recompensa: bloque 30.000.001, hacia septiembre de 2028.
 * Al revisarla se cambian también las constantes de GuideEthereumClassicEspera
 * y el quiz.
 */
export const metadata = metadatosGuia("ethereum-classic", {
  alternates: { canonical: "/guias/ethereum-classic" },
  title: "Qué es Ethereum Classic (ETC) y sus diferencias",
  description:
    "Qué es Ethereum Classic, por qué se separó de Ethereum en 2016, qué riesgos tiene hoy y qué pasa si mandas ETC a una dirección de ETH. Con calculadora.",
  openGraph: {
    title: "Qué es Ethereum Classic (ETC): la cadena que no quiso deshacer el hackeo de The DAO",
    description:
      "La división de 2016 con sus dos posturas, quién mina ETC hoy, los ataques que sufrió y quién la mantiene ahora. Con calculadora y quiz.",
    type: "article",
  },
});

const SLUG = "ethereum-classic";

const SECCIONES = [
  { id: "que-es", label: "Qué es" },
  { id: "the-dao", label: "The DAO" },
  { id: "diferencias", label: "Frente a Ethereum" },
  { id: "emision", label: "Cuántos ETC habrá" },
  { id: "mineria", label: "Quién la mina" },
  { id: "ataques", label: "Los ataques del 51 %" },
  { id: "futuro", label: "Quién la mantiene" },
  { id: "espana", label: "Desde España" },
  { id: "riesgos", label: "Riesgos" },
  { id: "preguntas", label: "Preguntas" },
  { id: "quiz", label: "Quiz" },
];

const POSTURAS = [
  {
    nombre: "Deshacerlo",
    fueron: "Es la cadena que hoy llamamos Ethereum",
    texto:
      "Un fallo iba a dejar a los inversores sin su dinero y a un desconocido con millones de ETH. La red tenía un año de vida, la comunidad podía evitarlo y nadie perdía nada legítimo.",
  },
  {
    nombre: "No tocar nada",
    fueron: "Es la cadena que hoy llamamos Ethereum Classic",
    texto:
      "El contrato hizo lo que decía su código. Si la historia se cambia una vez porque lo pide una mayoría, se puede cambiar más veces, y entonces la red no es neutral.",
  },
];

/** Regla ECIP-1017. Fechas leídas en los bloques. `ancho`: recompensa / 5 × 100. */
const ETAPAS = [
  { periodo: "Julio de 2015", etc: "5 ETC", ancho: 100 },
  { periodo: "Diciembre de 2017", etc: "4 ETC", ancho: 80 },
  { periodo: "Marzo de 2020", etc: "3,2 ETC", ancho: 64 },
  { periodo: "Abril de 2022", etc: "2,56 ETC", ancho: 51.2 },
  { periodo: "Mayo de 2024", etc: "2,048 ETC", ancho: 40.96 },
  { periodo: "Julio de 2026", nota: "La de ahora", etc: "1,6384 ETC", ancho: 32.77 },
  { periodo: "Hacia septiembre de 2028", nota: "Estimación", etc: "1,3107 ETC", ancho: 26.21 },
];

/** Bloques minados del 20 al 27 de diciembre de 2026: muestra de 6.472. */
const COOPERATIVAS = [
  { nombre: "2Miners", cuota: "42,9 %", ancho: 42.9 },
  { nombre: "F2Pool", cuota: "39,1 %", ancho: 39.1 },
  { nombre: "K1Pool", cuota: "12,7 %", ancho: 12.7 },
  { nombre: "El resto", cuota: "5,3 %", ancho: 5.3 },
];

export default async function EthereumClassicPage() {
  const d = await datosDeGuia(SLUG);

  return (
    <div className="gbc-wrap">
      <GuideBreadcrumbJsonLd slug={SLUG} />
      <SiteNav {...d.nav} />

      <header className="gbc-hero">
        <h1 className="gbc-hero-title">
          Qué es Ethereum Classic (ETC):<br />
          <span className="gbc-hero-gold">la red que no quiso deshacer un hackeo</span>
        </h1>
        <p className="gbc-respuesta">
          <strong>Ethereum Classic es la cadena original de Ethereum, la que siguió igual cuando la mayoría cambió las
          reglas en 2016 para
          devolver el dinero de un hackeo.</strong> No es un Ethereum barato: son dos redes separadas, con
          monedas y precios distintos. ETC todavía se mina, tiene un tope de unos 210,7 millones de monedas y hoy se usa
          muy poco.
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
        titulo="Qué es Ethereum Classic y por qué no es el Ethereum barato"
        enUnaLinea="ETC y ETH comparten el pasado, no el presente: tener uno no te da ningún derecho sobre el otro."
      >
        <div className="gbc-body">
          <p>
            Ethereum Classic es una <Termino slug="blockchain">blockchain</Termino> con{" "}
            <Termino slug="smart-contract">contratos inteligentes</Termino>, los programas que se ejecutan solos cuando se
            cumple una condición. Su moneda es el ETC. Con ella se pagan las comisiones y se premia a quien mina.
          </p>
          <p>
            Hasta julio de 2016 había una sola red. Ese mes se partió en dos. La mayoría se fue a la versión con el cambio y
            se quedó con el nombre, <Link href="/guias/ethereum">Ethereum</Link>, y con la moneda ETH. La versión sin el
            cambio pasó a llamarse Ethereum Classic.
          </p>
          <h3 className="gbc-sub">Barato no es lo mismo que pequeño</h3>
          <p>
            Un ETC cuesta 4,58 euros y un ETH, unos 1.486. Eso no significa que ETC esté rebajado. Hay una cantidad parecida
            de monedas de cada uno, así que la diferencia de precio es <strong>una diferencia de tamaño: Ethereum vale unas
            249 veces más</strong>. ETC no se cambia por ETH ni tiene que «alcanzarlo».
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>ETC en cifras</th><th>27 de diciembre de 2026</th></tr></thead>
            <tbody>
              <tr><td><strong>Precio de 1 ETC</strong></td><td>4,58 euros. Ha bajado un 55,8 % en un año</td></tr>
              <tr><td><strong><Termino slug="market-cap">Capitalización</Termino></strong></td><td>Unos 730 millones de euros, puesto 70</td></tr>
              <tr><td><strong><Termino slug="ath">Máximo histórico</Termino></strong></td><td>138,61 euros, el 6 de mayo de 2021. Está un 96,7 % por debajo</td></tr>
              <tr><td><strong>ETC en circulación</strong></td><td>159,4 millones, de unos 210,7 como máximo</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">Precio, capitalización, máximo y monedas de ETC y de ETH: CoinGecko, 27 de diciembre de 2026.</p>
      </GuiaSeccion>

      {/* ── 2 ── */}
      <GuiaSeccion
        id="the-dao"
        n={2}
        color="lila"
        rotulo="El origen"
        titulo="The DAO: por qué Ethereum se partió en dos en 2016"
        enUnaLinea="Un atacante sacó 3,6 millones de ETH de un fondo; Ethereum cambió las reglas para devolverlos y Ethereum Classic se negó."
      >
        <div className="gbc-body">
          <p>
            The DAO era un fondo de inversión sin jefes, escrito en un contrato de Ethereum. Quien ponía ETH recibía tokens
            para votar en qué se gastaba el dinero. Fue una de las primeras <Termino slug="dao">DAO</Termino> y reunió unos 12
            millones de ETH, que entonces valían unos 150 millones de dólares.
          </p>
          <p>
            Su código tenía un fallo: se podía pedir la retirada varias veces antes de que el contrato restara el saldo. El{" "}
            <strong>17 de junio de 2016</strong>, alguien lo aprovechó y desvió unos 3,6 millones de ETH, la tercera parte.
            La red de Ethereum no falló. Falló un programa que funcionaba encima.
          </p>
          <p>
            El atacante no podía mover esos ETH durante 27 días. Ese plazo abrió el debate: ¿se deshace?
          </p>
        </div>
        <PanelDatos color="lila" rotulo="Junio y julio de 2016" titulo="Las dos posturas, con sus razones">
          <ul className="etc-posturas gbc-pasteles">
            {POSTURAS.map((p) => (
              <li key={p.nombre}>
                <h3>{p.nombre}</h3>
                <p>{p.texto}</p>
                <b>{p.fueron}</b>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <div className="gbc-body">
          <p>
            Hubo una votación. Más del 85 % de los votos apoyó el cambio, según ethereum.org, aunque solo participó alrededor
            del 5,5 % de los ETH. El <strong>20 de julio de 2016</strong>, en el bloque 1.920.000, llegó la{" "}
            <Termino slug="hard-fork">bifurcación</Termino>. Los ETH de The DAO pasaron a un contrato de reembolso, y cerca del
            85 % de la minería siguió esa versión.
          </p>
          <p>
            Una minoría continuó con la cadena sin tocar. Su lema fue «el código es la ley». Ninguna de las dos partes hizo
            trampas: eligieron valores distintos.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/ethereum-classic/ethereum-org-bifurcacion-dao.webp">
          La propia web de Ethereum lo cuenta así: los fondos se movieron a un contrato nuevo, y quienes no aceptaron formaron
          Ethereum Classic.
        </GuiaCaptura>
        <GuiaNota>
          <div className="gbc-nota-titulo">Todavía queda dinero de The DAO sin recoger</div>
          <div className="gbc-nota-cuerpo">
            <p>En Ethereum Classic, un grupo rescató parte de los fondos y abrió un contrato para devolverlos. El 27 de
            diciembre de 2026 guardaba 1.276.777 ETC, unos 5,8 millones de euros. Solo puede pedirlos la dirección que tenía
            los tokens de 2016. Desconfía de quien se ofrezca a reclamarlos por ti.</p>
          </div>
        </GuiaNota>
        <p className="gbc-fuente">
          Cifras de The DAO: informe de la SEC, 25 de julio de 2017. Bifurcación: blog de la Fundación Ethereum, 20 de julio
          de 2016. Participación: «Mastering Ethereum». Contrato de devolución: leído en la cadena de ETC.
        </p>
      </GuiaSeccion>

      {/* ── 3 ── */}
      <GuiaSeccion
        id="diferencias"
        n={3}
        color="menta"
        rotulo="ETC y ETH, hoy"
        titulo="Diferencias entre Ethereum y Ethereum Classic"
        enUnaLinea="ETC se mina y tiene tope; ETH funciona con validadores, no tiene tope y concentra casi toda la actividad."
      >
        <div className="gbc-body">
          <p>
            Por dentro se parecen mucho. Usan el mismo tipo de direcciones, que empiezan por 0x, y casi los mismos programas,
            porque comparten <Termino slug="evm">máquina virtual</Termino>. Lo que ha cambiado es todo lo demás.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Diferencia</th><th>Ethereum Classic (ETC)</th><th>Ethereum (ETH)</th></tr></thead>
            <tbody>
              <tr><td><strong>Quién crea los bloques</strong></td><td>Mineros, con <Termino slug="prueba-de-trabajo">prueba de trabajo</Termino></td><td>Validadores, con <Termino slug="prueba-de-participacion">prueba de participación</Termino>, desde septiembre de 2022</td></tr>
              <tr><td><strong>Tope de monedas</strong></td><td>Unos 210,7 millones</td><td>No tiene</td></tr>
              <tr><td><strong><Termino slug="staking">Staking</Termino></strong></td><td>No existe</td><td>Sí</td></tr>
              <tr><td><strong>Dinero en aplicaciones</strong></td><td>Unos 79.000 dólares</td><td>Unos 33.800 millones de dólares</td></tr>
              <tr><td><strong>Última gran mejora</strong></td><td>Febrero de 2024</td><td>Diciembre de 2025</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body">
          <h3 className="gbc-sub">Cuánto se usa Ethereum Classic de verdad</h3>
          <p>
            Muy poco. Toda la <Termino slug="defi">DeFi</Termino> de ETC guarda unos 79.000 dólares, <strong>menos que muchos
            pisos</strong>. En los últimos 30 días, sus casas de cambio descentralizadas movieron 1.668 dólares.
          </p>
          <p>
            La red procesa unas 7.400 operaciones al día, y sus bloques van llenos al 0,4 %. Es barata y le sobra sitio, pero
            porque casi nadie la usa. 
          </p>
        </div>
        <GuiaNota color="coral">
          <div className="gbc-nota-titulo">«Staking de ETC» no es staking</div>
          <div className="gbc-nota-cuerpo">
            <p>En una red con minería no se cobra por bloquear monedas. Si una plataforma te promete intereses por tus ETC,
            lo que haces es prestárselos, y puedes no recuperarlos.</p>
          </div>
        </GuiaNota>
        <p className="gbc-fuente">
          Dinero en aplicaciones y volumen: DefiLlama. Operaciones y llenado: cadena de ETC, muestra de 6.472 bloques del 20 al
          27 de diciembre de 2026. Mejoras: ethereum.org y propuestas ECIP.
        </p>
      </GuiaSeccion>

      {/* ── Anuncio de media guía ── */}
      <GuiaAnuncio producto="portfolio" variante="compacto" estado={d.estado} />

      {/* ── 4 ── */}
      <GuiaSeccion
        id="emision"
        n={4}
        color="amarillo"
        rotulo="Las monedas nuevas"
        titulo="Cuántos ETC habrá y cuándo baja la recompensa"
        enUnaLinea="La recompensa baja un 20 % cada 5 millones de bloques; hoy es de 1,6384 ETC y la próxima bajada llegaría en septiembre de 2028."
      >
        <div className="gbc-body">
          <p>
            Cada unos 13 segundos nace un bloque, y quien lo mina recibe ETC nuevos. Desde diciembre de 2017 esa recompensa
            baja <strong>un 20 % cada 5 millones de bloques</strong>. Se parece al{" "}
            <Termino slug="halving">halving</Termino> de Bitcoin, que la parte por la mitad, pero con escalones más suaves.
          </p>
        </div>
        <PanelDatos color="amarillo" rotulo="ETC nuevos por bloque" titulo="De 5 a 1,6384 en once años">
          <ul className="etc-barras gbc-pasteles">
            {ETAPAS.map((e) => (
              <li key={e.periodo}>
                <span className="etc-barra-nombre">{e.periodo}{e.nota ? <small>{e.nota}</small> : null}</span>
                <span className="etc-barra" aria-hidden="true"><i style={{ width: `${e.ancho}%` }} /></span>
                <strong>{e.etc}</strong>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <div className="gbc-body">
          <p>
            La última bajada fue el 22 de julio de 2026. La próxima llega en el bloque 30.000.001 y dejará la recompensa en
            1,31072 ETC. Al ritmo actual sería <strong>en septiembre de 2028</strong>. Es una estimación: si los bloques van más
            lentos, se retrasa.
          </p>
          <p>
            Hoy se crean unos 10.500 ETC al día, unos 48.000 euros. Eso supone una{" "}
            <Termino slug="inflacion">inflación</Termino> del 2,4 % al año. El tope ronda los 210,7 millones, y ya existe el 76 %.
            Es aproximado porque la red también premia algunos bloques que llegan tarde, y no se sabe cuántos habrá.
          </p>
          <p>
            Que se creen menos monedas no hace subir el precio. La recompensa bajó en julio, y en los últimos 30 días ETC ha
            perdido un 15,2 %.
          </p>
        </div>
        <p className="gbc-fuente">
          Regla de emisión: propuesta ECIP-1017. Recompensa, fechas y ritmo de los bloques: cadena de ETC, 27 de diciembre de
          2026. La fecha de 2028 y la inflación son cálculos propios.
        </p>
      </GuiaSeccion>

      {/* ── 5 ── */}
      <GuiaSeccion
        id="mineria"
        n={5}
        color="cielo"
        rotulo="La seguridad"
        titulo="Quién mina Ethereum Classic y con qué máquinas"
        enUnaLinea="Dos cooperativas reúnen el 82 % de la minería: ninguna pasa de la mitad por sí sola, pero juntas mandan de sobra."
      >
        <div className="gbc-body">
          <p>
            La potencia que protege la red, su <Termino slug="hash-rate">hash rate</Termino>, ronda los 154 TH/s. Es unas 29
            veces la que tenía cuando la atacaron en 2020. El salto llegó en septiembre de 2022: Ethereum dejó la minería y
            muchas máquinas se mudaron aquí. Aun así, es un 30 % menos que hace un año.
          </p>
          <p>
            Los <Termino slug="minero">mineros</Termino> se juntan en <Termino slug="pool-de-mineria">cooperativas</Termino> para cobrar de forma regular. En la última
            semana, los bloques se repartieron así:
          </p>
        </div>
        <PanelDatos color="cielo" rotulo="Del 20 al 27 de diciembre de 2026" titulo="Quién firmó los bloques de ETC">
          <ul className="etc-barras gbc-pasteles">
            {COOPERATIVAS.map((c) => (
              <li key={c.nombre}>
                <span className="etc-barra-nombre">{c.nombre}</span>
                <span className="etc-barra" aria-hidden="true"><i style={{ width: `${c.ancho}%` }} /></span>
                <strong>{c.cuota}</strong>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <div className="gbc-body">
          <p>
            Una cooperativa no es dueña de las máquinas. Si hiciera algo raro, sus mineros podrían irse a otra. Pero mientras
            tanto decide qué bloques se construyen, y con dos nombres se cubre el 82 %.
          </p>
          <h3 className="gbc-sub">¿Compensa minar ETC en casa?</h3>
          <p>
            Difícilmente. El algoritmo, Etchash, admite tarjetas gráficas, pero compite con ellas un{" "}
            <Termino slug="asic">ASIC</Termino>, una máquina hecha solo para esto. Uno de los más potentes, el Antminer E11,
            ganaba el 27 de diciembre unos 0,90 dólares al día y gastaba 5,62 en luz.{" "}
            <strong>Con esa tarifa pierde dinero cada día</strong>: necesitaría pagar la luz
            a menos de 2 céntimos el kWh.
          </p>
        </div>
        <p className="gbc-fuente">
          Potencia y reparto: cadena de ETC, muestra de 6.472 bloques. Cada dirección se atribuye a su cooperativa por la firma
          que deja en los bloques. Antminer E11: asicminervalue.com, con la luz a 0,10 dólares el kWh.
        </p>
      </GuiaSeccion>

      {/* ── 6 ── */}
      <GuiaSeccion
        id="ataques"
        n={6}
        color="coral"
        rotulo="Lo que ya pasó"
        titulo="Los ataques del 51 % a Ethereum Classic y qué cambió"
        enUnaLinea="ETC sufrió ataques en 2019 y 2020; hoy hay mucha más potencia, y los exchanges esperan medio día antes de abonar un depósito."
      >
        <div className="gbc-body">
          <p>
            En un <Termino slug="ataque-del-51">ataque del 51 %</Termino>, alguien reúne más potencia que el resto y reescribe
            los últimos bloques. Así deposita monedas en un exchange, las vende y luego borra el depósito. Tus monedas no las
            puede robar: engaña a quien dio el pago por bueno
            demasiado pronto.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Cuándo</th><th>Bloques reescritos</th><th>Lo que se gastó dos veces</th></tr></thead>
            <tbody>
              <tr><td><strong>Enero de 2019</strong></td><td>15 reescrituras</td><td>219.500 ETC, 1,1 millones de dólares</td></tr>
              <tr><td><strong>1 de agosto de 2020</strong></td><td>3.693</td><td>807.260 ETC, 5,6 millones de dólares</td></tr>
              <tr><td><strong>6 de agosto de 2020</strong></td><td>4.236</td><td>Unos 238.000 ETC, 1,7 millones de dólares</td></tr>
              <tr><td><strong>29 de agosto de 2020</strong></td><td>Más de 7.000</td><td>Sin cifra confirmada</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body">
          <p>
            El del 1 de agosto se hizo con potencia alquilada por unos 192.000 dólares. Entonces ETC compartía algoritmo con
            Ethereum, mucho mayor, y sobraban máquinas para alquilar.
          </p>
          <h3 className="gbc-sub">Qué se cambió después</h3>
          <ul>
            <li><strong>MESS, en octubre de 2020.</strong> Un freno que hacía desconfiar a los nodos de las reescrituras largas. Se retiró en febrero de 2024, cuando Ethereum ya no se minaba.</li>
            <li><strong>Etchash, en noviembre de 2020.</strong> Un <Termino slug="algoritmo-de-minado">algoritmo</Termino> propio, para no compartirlo tal cual con Ethereum.</li>
            <li><strong>Más confirmaciones.</strong> Los exchanges alargaron la espera, y así siguen.</li>
          </ul>
          <h3 className="gbc-sub">Cuánto costaría un ataque hoy</h3>
          <p>
            La web crypto51 calcula 1.963 dólares por hora. Asusta, pero léelo bien. Es el precio teórico de alquilar toda la
            potencia de la red, y esa potencia no está en alquiler: en NiceHash, el mercado más conocido, había alrededor del
            0,1 %. El atacante tendría que comprar las máquinas o convencer a las grandes cooperativas.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/ethereum-classic/coste-ataque-crypto51.webp">
          La última columna es la clave: la parte de la red que se podría alquilar en NiceHash. Para Ethereum Classic, un 0 %.
        </GuiaCaptura>
        <div className="gbc-body">
          <h3 className="gbc-sub">Por qué tu depósito de ETC tarda tanto</h3>
          <p>
            Kraken y Bitvavo piden 2.880 <Termino slug="confirmacion">confirmaciones</Termino>, y Coinbase, 3.000. Son unas 11
            horas de bloques. Kraken anuncia 12. Para un bitcoin pide 3 confirmaciones, unos 45 minutos. Binance se conforma
            con 70, un cuarto de hora, y asume más riesgo.
          </p>
        </div>
        <Practica titulo="Cuánto protege cada espera">
          <GuideEthereumClassicEspera />
        </Practica>
        <div className="gbc-body">
          <p>
            La cuenta es sencilla: bloques, por recompensa, por precio. Rehacer 2.880 bloques costaría en teoría unos 21.600
            euros, y rehacer 70, unos 525. Un depósito de 1.000 ETC vale 4.580. Sobre el papel, con la
            espera larga no compensa atacarlo y con la corta, sí. <strong>Cuando baje el precio o la recompensa, la misma espera protegerá menos.</strong>
          </p>
        </div>
        <p className="gbc-fuente">
          Ataques: Coinbase, recogido por la prensa (2019); Bitquery (1 y 6 de agosto de 2020) y prensa (29 de agosto). Coste:
          crypto51.app y NiceHash. Confirmaciones: Kraken, Bitvavo, Coinbase y Binance. Todo leído el 27 de diciembre de 2026.
        </p>
      </GuiaSeccion>

      {/* ── 7 ── */}
      <GuiaSeccion
        id="futuro"
        n={7}
        color="lila"
        rotulo="Quién manda"
        titulo="Quién mantiene Ethereum Classic y qué es Olympia"
        enUnaLinea="La entidad que pagaba el desarrollo está cerrando, y la comunidad discute si la red debe tener una tesorería propia."
      >
        <div className="gbc-body">
          <p>
            Ethereum Classic no tiene dueño ni web oficial. Durante años, el trabajo lo pagó sobre todo ETC Cooperative, una
            entidad de Estados Unidos. <strong>El 11 de noviembre de 2026 anunció que cierra</strong>, y espera tenerlo casi
            terminado a final de año.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/ethereum-classic/anuncio-cierre-etc-cooperative.webp">
          El anuncio: ya no concede ayudas, y sus servidores y su explorador seguirán solo durante un periodo de transición.
        </GuiaCaptura>
        <div className="gbc-body">
          <p>
            La red no se apaga por eso: la sostienen los mineros y los nodos. Pero alguien tiene que arreglar los programas.
            Un grupo pequeño, Classix, ha tomado el relevo, y uno de sus miembros se ha comprometido a mantenerlos al menos un
            año. Casi todos los <Termino slug="nodo">nodos</Termino>, un 94 %, usan el mismo programa.
          </p>
          <h3 className="gbc-sub">Olympia: una tesorería que divide</h3>
          <p>
            Olympia es una propuesta de julio de 2025. Quiere separar una parte de cada comisión y enviarla a una{" "}
            <Termino slug="tesoreria">tesorería</Termino> para pagar el desarrollo. No es la quema de
            comisiones que hace Ethereum: <strong>aquí no se destruye nada, se guarda.</strong>
          </p>
          <p>
            Sus defensores dicen que sin dinero propio la red depende de donantes, y que uno acaba de irse. Quienes se oponen
            ven justo lo que ETC rechazó en 2016: un grupo que decide a dónde va el dinero.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/ethereum-classic/peticion-nolympia.webp">
          La petición contra Olympia. La firman 2Miners y F2Pool, las dos mayores cooperativas, que se niegan a minar una versión
          con esa tesorería.
        </GuiaCaptura>
        <div className="gbc-body">
          <p>
            <strong>A 27 de diciembre de 2026, Olympia no está activada ni tiene fecha.</strong> Con las dos mayores
            cooperativas en contra, activarla podría partir la red otra vez. El 19 de diciembre se publicaron los borradores
            alternativos. Uno, Wasp, actualizaría la red sin tesorería, y apunta al primer trimestre de 2027. Otro, Stinger,
            añadiría <Link href="/guias/criptomonedas-poscuanticas">firmas resistentes a ordenadores cuánticos</Link>. Son
            borradores: pueden cambiar o quedarse en nada.
          </p>
          <h3 className="gbc-sub">El fondo de Grayscale</h3>
          <p>
            La gestora Grayscale tiene un fondo de ETC en Estados Unidos, con el código ETCG. El 30 de septiembre de 2026
            guardaba 10,78 millones de ETC, casi el 7 % de los que circulan. Cobra un 2,5 % al año. No es un ETF: no permite
            cambiar las participaciones por ETC, así que su precio puede separarse del de la moneda. No hemos encontrado
            ningún ETF de ETC al contado.
          </p>
        </div>
        <p className="gbc-fuente">
          Cierre: ETC Cooperative, 11 de noviembre de 2026. Olympia, Wasp y Stinger: propuestas ECIP-1111, 1112, 1132 y 1133.
          Relevo y nodos: resúmenes de las reuniones de la comunidad. Fondo: informe trimestral de Grayscale a la SEC.
        </p>
      </GuiaSeccion>

      {/* ── 8 ── */}
      <GuiaSeccion
        id="espana"
        n={8}
        color="menta"
        rotulo="En la práctica"
        titulo="Comprar ETC en España, enviarlo bien y declararlo"
        enUnaLinea="Se compra con euros en exchanges con licencia europea; el error caro es equivocarse de red al enviarlo."
      >
        <div className="gbc-body">
          <p>
            El 27 de diciembre de 2026, Kraken, Bitvavo y Bit2Me ofrecían ETC con euros. Los tres tienen licencia{" "}
            <Termino slug="mica">MiCA</Termino>, la norma europea. En Bitvavo, sacar ETC a tu{" "}
            <Termino slug="wallet">cartera</Termino> costaba 0,07 ETC, unos 32 céntimos.
          </p>
          <h3 className="gbc-sub">He enviado ETC a una dirección de Ethereum: ¿se puede recuperar?</h3>
          <p>
            Las direcciones de las dos redes son iguales, así que ningún aviso te frena. Lo que pasa después depende de quién
            tenga la <Termino slug="clave-privada">clave privada</Termino> del destino:
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Dónde han ido tus ETC</th><th>¿Se recuperan?</th></tr></thead>
            <tbody>
              <tr><td><strong>A tu propia cartera de Ethereum</strong></td><td>Sí. Están en la misma dirección, en la red de ETC. Añade esa red a tu cartera (identificador 61) y los verás</td></tr>
              <tr><td><strong>A la dirección de ETH de un exchange</strong></td><td>Depende del exchange. La clave es suya, y no está obligado a ayudarte. Escríbele con el identificador de la operación</td></tr>
              <tr><td><strong>A un contrato o a una cartera que es un contrato</strong></td><td>Lo normal es que no. En la red de ETC puede no haber nadie que controle esa dirección</td></tr>
              <tr><td><strong>A la dirección de otra persona</strong></td><td>Solo si esa persona te los devuelve</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body">
          <p>
            Hay otra confusión: en la red de <Link href="/guias/bnb">BNB</Link> circula un ETC{" "}
            <Termino slug="token-envuelto">envuelto</Termino>, una copia que no vive en Ethereum Classic. Elige siempre la red
            «Ethereum Classic» en los dos lados y manda primero una cantidad pequeña.
          </p>
          <h3 className="gbc-sub">Si tenías ETH en julio de 2016</h3>
          <p>
            Quien guardaba ETH en su propia cartera en el bloque 1.920.000 recibió los mismos ETC. Siguen en esa dirección si
            nadie los ha movido. Busca tu dirección de entonces en un{" "}
            <Termino slug="explorador-de-bloques">explorador</Termino> de Ethereum Classic: es gratis y no pide claves. Si los
            tenías en un exchange, depende de lo que hiciera esa plataforma. <strong>Nunca escribas tu{" "}
            <Termino slug="seed-phrase">frase semilla</Termino> en una web que prometa «reclamar tus ETC».</strong>
          </p>
          <h3 className="gbc-sub">Qué pasa con Hacienda</h3>
          <p>
            Comprar y guardar ETC no tributa en el IRPF. Venderlo sí, y también cambiarlo por ETH u otra moneda, que es una{" "}
            <Termino slug="permuta">permuta</Termino>. La ganancia va a la base del ahorro, y se venden primero las monedas más
            antiguas, el método <Termino slug="fifo">FIFO</Termino>. Si compras 100 ETC a 4,58 euros y los vendes a 6, ganas 142
            euros y tributas por ellos.
          </p>
          <p>
            Los ETC que te llegaron gratis en 2016 son otro asunto. No hemos encontrado ninguna consulta vinculante de
            Tributos sobre monedas nacidas de una división. Circulan varias lecturas, y la más prudente es contar como
            ganancia todo lo que cobres al vender. Las explicamos en la guía de{" "}
            <Link href="/guias/bitcoin-cash">Bitcoin Cash</Link>, que nació igual. Para el resto, tienes la guía de{" "}
            <Link href="/guias/fiscalidad-cripto-espana">fiscalidad cripto en España</Link>. Si la cantidad es alta, consulta
            con un asesor.
          </p>
        </div>
        <p className="gbc-fuente">
          Disponibilidad, comisión y redes: Kraken, Bitvavo, Bit2Me y Binance, 27 de diciembre de 2026. Licencias: registro de
          ESMA. Envíos a la dirección equivocada: preguntas frecuentes de ethereumclassic.org.
        </p>
      </GuiaSeccion>

      {/* ── 9 ── */}
      <GuiaSeccion
        id="riesgos"
        n={9}
        color="coral"
        rotulo="Lo que puede salir mal"
        titulo="Los riesgos de invertir en Ethereum Classic"
        enUnaLinea="Poco uso, minería concentrada, relevo en marcha y un precio que está un 96,7 % por debajo de su máximo."
      >
        <div className="gbc-body">
          <ul>
            <li><strong>El precio.</strong> Mil euros invertidos en el máximo de mayo de 2021 hoy son 33. Para recuperarlos, ETC tendría que multiplicarse por 30.</li>
            <li><strong>El uso no acompaña.</strong> Con 79.000 dólares en aplicaciones, los 730 millones que vale no se explican por lo que se hace en la red.</li>
            <li><strong>La minería está en pocas manos.</strong> Dos cooperativas firman el 82 % de los bloques.</li>
            <li><strong>La seguridad se paga con ETC nuevos.</strong> Si el precio o la recompensa bajan, minar compensa menos. Es el problema del <Termino slug="presupuesto-de-seguridad">presupuesto de seguridad</Termino>.</li>
            <li><strong>Menos manos.</strong> Cierra quien pagaba el desarrollo, y el relevo es un equipo pequeño.</li>
            <li><strong>Otra división.</strong> Si Olympia se activara sin acuerdo, podría haber dos ETC, con un tiempo de confusión y depósitos parados.</li>
          </ul>
          <p>
            Lo que tiene a favor: once años de vida, una emisión conocida de antemano y una idea clara. Si lo que te interesa es
            una moneda que se mina y tiene tope, compárala con <Link href="/guias/litecoin">Litecoin</Link>, que también es
            veterana. <Link href="/guias/monero">Monero</Link> se mina también, pero apuesta por la privacidad.
          </p>
        </div>
        <p className="gbc-fuente">Precio y máximo: CoinGecko, en euros. Uso: DefiLlama. Minería: cadena de ETC. Todo, 27 de diciembre de 2026.</p>
        <DisclaimerRiesgo variante="general" />
      </GuiaSeccion>

      {/* ── 10 ── */}
      <GuiaSeccion
        id="preguntas"
        n={10}
        color="cielo"
        rotulo="Dudas sueltas"
        titulo="Preguntas frecuentes sobre Ethereum Classic"
      >
        <div className="gbc-body etc-preguntas">
          <h3>¿Ethereum Classic es lo mismo que Ethereum?</h3>
          <p>No. Comparten la historia hasta el 20 de julio de 2016. Desde entonces son dos redes, con dos monedas y dos precios.</p>
          <h3>¿Cuál es el Ethereum original?</h3>
          <p>La cadena que no se modificó es Ethereum Classic. El nombre, la fundación y casi toda la comunidad se quedaron con la otra. Por eso las dos partes tienen argumentos.</p>
          <h3>¿Puede ETC llegar al precio de ETH?</h3>
          <p>Con las monedas que hay, a 1.486 euros ETC valdría unos 237.000 millones. Es más de lo que vale hoy Ethereum entero, con una fracción mínima de su uso.</p>
          <h3>¿Se puede hacer staking con ETC?</h3>
          <p>No. Es una red con minería. Lo que algunas plataformas llaman staking de ETC es un préstamo.</p>
          <h3>¿Es seguro Ethereum Classic?</h3>
          <p>No ha habido otro ataque del 51 % conocido desde agosto de 2020, y hoy tiene unas 29 veces más potencia. Sigue siendo una red pequeña, y por eso los exchanges esperan medio día.</p>
          <h3>¿Ethereum Classic va a desaparecer?</h3>
          <p>No hay nada que lo anuncie. Una red con minería sigue mientras alguien la mine. El riesgo más realista es que pierda mineros, programadores y sitio en los exchanges poco a poco.</p>
        </div>
      </GuiaSeccion>

      {/* ── Anuncio final ── */}
      <GuiaAnuncio producto="cursos" estado={d.estado} />

      {/* ── QUIZ ── */}
      <section id="quiz" className="gbc-section">
        <div className="gbc-gc">
          <h2 className="sr-only">Comprueba lo que sabes de Ethereum Classic</h2>
          {d.isRegistered ? <GuideEthereumClassicQuiz /> : <GuideQuizCuenta slug={SLUG} />}
        </div>
      </section>

      <GuiaFinal slug={SLUG}>
        <GuideInteractions {...d.interacciones} />
      </GuiaFinal>

      <Footer />
    </div>
  );
}
