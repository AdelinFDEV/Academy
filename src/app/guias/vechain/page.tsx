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
import GuideVechainStaking from "./GuideVechainStaking";
import GuideVechainQuiz from "./GuideVechainQuiz";
import "./vechain.css";

/**
 * Guía «Qué es VeChain» (27-12-2026). Consulta objetivo: «qué es vechain».
 *
 * Lo que tiene y las demás no: qué queda hoy de cada socio famoso, a qué se
 * dedican de verdad las operaciones de la cadena (recuento propio), la prueba en
 * la propia red de que un VET parado ya no genera VTHO, y el staking en euros
 * con calculadora.
 *
 * LO QUE CADUCA, y de dónde sale cada cifra (todo leído el 27-12-2026; el
 * detalle, en informes/guia-vechain-hoja-de-datos.md):
 *  · La votación sobre VeBetterDAO, del 8 al 15 de enero de 2027: al cerrarse
 *    cambian la sección «vebetter», los riesgos y una pregunta del quiz.
 *  · Operaciones, comisiones y peso de VeBetterDAO: muestra propia de 1.008
 *    bloques de los últimos siete días (nodo público mainnet.vechain.org).
 *  · VET en staking, validadores, emisión y quema de VTHO: contratos de la red.
 *  · Niveles y plazas: contrato StargateNFT; la web oficial da topes antiguos.
 *  · Precios, puesto y máximo: CoinGecko. Dinero en aplicaciones: DefiLlama.
 *  · Retiradas: tabla de Kraken y API de Bitvavo.
 * Al revisarla se cambian también las constantes de GuideVechainStaking.
 */
export const metadata = metadatosGuia("vechain", {
  alternates: { canonical: "/guias/vechain" },
  title: "Qué es VeChain (VET): usos, staking y riesgos",
  description:
    "Qué es VeChain (VET), quién la usa hoy de verdad, qué queda de Walmart, BMW y la UFC, y cuánto VTHO da el staking, en euros y con calculadora.",
  openGraph: {
    title: "Qué es VeChain (VET) y qué queda de sus grandes socios",
    description:
      "Para qué se usa hoy la red, socio por socio, por qué tener VET parado ya no da VTHO y cuánto rinde el staking en euros. Con calculadora y quiz.",
    type: "article",
  },
});

const SLUG = "vechain";

const SECCIONES = [
  { id: "que-es", label: "Qué es" },
  { id: "como-funciona", label: "Cómo funciona" },
  { id: "socios", label: "Los socios" },
  { id: "uso", label: "Uso real" },
  { id: "vebetter", label: "VeBetterDAO" },
  { id: "moneda", label: "VET y VTHO" },
  { id: "staking", label: "Staking" },
  { id: "espana", label: "Desde España" },
  { id: "riesgos", label: "Riesgos" },
  { id: "preguntas", label: "Preguntas" },
  { id: "quiz", label: "Quiz" },
];

const PASOS = [
  { n: "1", titulo: "La etiqueta", texto: "La bandeja de carne lleva un código único, impreso o dentro de un chip." },
  { n: "2", titulo: "Los apuntes", texto: "Granja, matadero y camión anotan su parte: fecha, lote, temperatura." },
  { n: "3", titulo: "La huella", texto: "La cadena guarda la huella del apunte, con su hora. Cambiarlo después se nota." },
  { n: "4", titulo: "Tu móvil", texto: "Escaneas el código en la tienda y lees el recorrido completo." },
];

/** Recuento propio: 2.402 operaciones en 1.008 bloques, del 20 al 27-12-2026. */
const REPARTO = [
  { nombre: "VeBetterDAO", que: "Premios, votos y sus monedas", cifra: "61,7 %", ancho: 61.7 },
  { nombre: "Todo lo demás", que: "Envíos, staking, empresas", cifra: "38,3 %", ancho: 38.3 },
];

/** Contrato de VTHO: emisión por bloque × 8.640 y quema media de 30 días. */
const BALANZA = [
  { nombre: "VTHO creado al día", cifra: "25,2 M", ancho: 100 },
  { nombre: "VTHO quemado al día", cifra: "0,08 M", ancho: 0.32 },
];

export default async function VechainPage() {
  const d = await datosDeGuia(SLUG);

  return (
    <div className="gbc-wrap">
      <GuideBreadcrumbJsonLd slug={SLUG} />
      <SiteNav {...d.nav} />

      <header className="gbc-hero">
        <h1 className="gbc-hero-title">
          Qué es VeChain (VET)<br />
          <span className="gbc-hero-gold">y qué queda de sus grandes socios</span>
        </h1>
        <p className="gbc-respuesta">
          <strong>VeChain es una blockchain pensada para que las empresas apunten el recorrido de sus productos, y VET
          es su criptomoneda.</strong> Se hizo famosa por nombres como Walmart China o BMW. Hoy, en cambio, seis de cada
          diez operaciones de la red son de VeBetterDAO, un sistema que premia hábitos sostenibles. Bloqueando VET cobras
          otra moneda, VTHO; con el VET parado, ya no.
        </p>
        <p className="gbc-revisado">Revisada el <strong>27 de diciembre de 2026</strong> · Datos leídos ese día en la propia red</p>
      </header>

      <GuiaIndice slug={SLUG} secciones={SECCIONES} />

      {/* ── 1 ── */}
      <GuiaSeccion
        id="que-es"
        n={1}
        color="cielo"
        rotulo="Lo básico"
        titulo="Qué es VeChain y quién está detrás"
        enUnaLinea="VeChain es una red propia nacida para empresas, con una fundación en San Marino y una moneda que vale un 98,3 % menos que en 2021."
      >
        <div className="gbc-body">
          <p>
            VeChain es una <Termino slug="blockchain">blockchain</Termino> de{" "}
            <Termino slug="capa-1">primera capa</Termino>: tiene red, <Termino slug="validador">validadores</Termino> y
            moneda propios. Ejecuta <Termino slug="smart-contract">contratos inteligentes</Termino>, como Ethereum. Su
            idea de partida era concreta: que una empresa pueda anotar de dónde viene un producto y que nadie cambie esa
            anotación a escondidas. Si el concepto te suena nuevo, empieza por{" "}
            <Link href="/guias/que-es-la-blockchain">qué es la blockchain</Link>.
          </p>
          <p>
            La fundó en 2015 Sunny Lu, que antes dirigía la informática de Louis Vuitton en China. En 2017 vendió su
            primera moneda, VEN, que vivía en Ethereum. La red propia creó su primer bloque el 30 de junio de 2018, y
            cada VEN se cambió por 100 VET. Por eso hay tantas monedas y cada una vale milésimas de euro.
          </p>
          <p>
            Hoy responde por ella VeChain Foundation San Marino, una sociedad constituida en 2021 con sede en Domagnano.
            Lu es su consejero delegado. En su documento oficial para la Unión Europea declara un equipo de 60 personas.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>VeChain en cifras</th><th>27 de diciembre de 2026</th></tr></thead>
            <tbody>
              <tr><td><strong>Precio de 1 VET</strong></td><td>0,003994 euros: con 40 euros compras unos 10.000</td></tr>
              <tr><td><strong><Termino slug="market-cap">Capitalización</Termino></strong></td><td>Unos 343 millones de euros, puesto 107</td></tr>
              <tr><td><strong><Termino slug="ath">Máximo histórico</Termino></strong></td><td>0,234964 euros, el 18 de abril de 2021: hoy está <strong>un 98,3 %</strong> por debajo</td></tr>
              <tr><td><strong>En el último año</strong></td><td>Un 58,8 % menos, en euros</td></tr>
              <tr><td><strong>VET en circulación</strong></td><td>85.985 millones de un máximo de 86.713</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">
          Precio y oferta: CoinGecko. Sociedad, equipo y venta de 2017: documento MiCA de VET, noviembre de 2025. Primer
          bloque: la propia red. Pasado de Lu y canje de VEN: prensa del sector.
        </p>
      </GuiaSeccion>

      {/* ── 2 ── */}
      <GuiaSeccion
        id="como-funciona"
        n={2}
        color="lila"
        rotulo="Con un ejemplo"
        titulo="Cómo funciona VeChain: una bandeja de carne, paso a paso"
        enUnaLinea="Cada empresa anota su parte del recorrido y la red impide cambiarla después, pero no comprueba si era verdad."
      >
        <div className="gbc-body">
          <p>
            Imagina que compras una bandeja de ternera. La etiqueta dice que viene de una granja concreta, pero solo
            tienes la palabra del supermercado. Con un sistema como el de VeChain, el recorrido quedaría así:
          </p>
        </div>
        <PanelDatos color="cielo" rotulo="Del campo a tu móvil" titulo="Cuatro pasos para seguir un producto">
          <ol className="vet-pasos gbc-pasteles">
            {PASOS.map((p) => (
              <li key={p.n}>
                <span className="vet-paso-n" aria-hidden="true">{p.n}</span>
                <h3>{p.titulo}</h3>
                <p>{p.texto}</p>
              </li>
            ))}
          </ol>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            La huella es un <Termino slug="funcion-hash">hash</Termino>: un código que cambia entero si tocas una sola
            letra del original. Los datos completos suelen quedarse en los ordenadores de la empresa. La cadena solo
            demuestra que nadie los ha retocado.
          </p>
        </div>
        <GuiaNota color="coral">
          <div className="gbc-nota-titulo">El límite que conviene tener claro</div>
          <div className="gbc-nota-cuerpo">
            <p>La blockchain guarda lo que alguien escribe; no mira dentro de la bandeja. Si la granja anota un lote
            falso, la mentira queda grabada para siempre, con fecha y hora. Tampoco sabe si alguien despegó la etiqueta
            buena y la puso en otro producto. Lo que da confianza es quién firma el dato y quién lo inspecciona.</p>
          </div>
        </GuiaNota>
        <div className="gbc-body" style={{ marginTop: 26 }}>
          <h3 className="gbc-sub">Quién mantiene la red: 99 validadores</h3>
          <p>
            Hasta 2025, VeChain usaba la prueba de autoridad: los bloques los creaban empresas y personas identificadas
            y aprobadas por la fundación. El 2 de diciembre de 2025, la actualización Hayabusa la cambió por una{" "}
            <Termino slug="prueba-de-participacion">prueba de participación</Termino> delegada. Ahora crea bloques quien
            bloquea al menos 25 millones de VET, unos 99.850 euros, sin pedir permiso.
          </p>
          <p>
            Hay sitio para 101 validadores y el 27 de diciembre había 99. El peso está repartido a medias: los diez
            mayores suman el 36,7 %. Una sola cartera respalda a cinco de ellos y reúne el 15,9 %.
          </p>
        </div>
        <p className="gbc-fuente">Hayabusa y requisitos: documentación de VeChain y StarGate. Validadores y peso: lectura propia del contrato de staking de la red.</p>
      </GuiaSeccion>

      {/* ── 3 ── */}
      <GuiaSeccion
        id="socios"
        n={3}
        color="menta"
        rotulo="Uno por uno"
        titulo="Walmart, BMW, LVMH, DNV, UFC y BCG: qué queda de cada socio"
        enUnaLinea="De los seis nombres más repetidos, ninguno se puede confirmar hoy como uso activo mirando la cadena."
      >
        <div className="gbc-body">
          <p>
            La fama de VeChain se construyó con nombres de empresas. Muchos eran reales, pero «socio» puede significar
            un cliente, una prueba, un patrocinio o un informe a cuatro manos. Hemos buscado qué se anunció, cuándo, y
            qué se puede comprobar hoy.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Empresa</th><th>Qué se anunció</th><th>Qué se ve hoy</th></tr></thead>
            <tbody>
              <tr><td><strong>Walmart China</strong></td><td>Junio de 2019: plataforma para seguir alimentos, con PwC. Arrancó con 23 líneas de productos y preveía 100 más</td><td>VeChain la citaba en presente en febrero de 2026. No hemos encontrado confirmación reciente de Walmart</td></tr>
              <tr><td><strong>BMW</strong></td><td>Abril de 2019: VerifyCar, una app contra el kilometraje trucado</td><td>Fue una prueba. La propia VeChain escribe que BMW la «probó»</td></tr>
              <tr><td><strong>LVMH</strong></td><td>Salía en la lista de socios del comunicado de la UFC, en 2022</td><td>No hemos encontrado un anuncio de LVMH. El grupo tiene su propio sistema, Aura</td></tr>
              <tr><td><strong>DNV</strong></td><td>Certificadora noruega. En 2021 montaron juntas el certificado covid digital de San Marino</td><td>VeChain habla de ella en pasado</td></tr>
              <tr><td><strong>UFC</strong></td><td>Junio de 2022: patrocinio de varios años. La clasificación de luchadores llevaba su nombre</td><td>La clasificación lleva ahora el nombre de Meta</td></tr>
              <tr><td><strong>BCG</strong></td><td>Marzo de 2023: informe conjunto sobre sostenibilidad</td><td>Es un documento, no un cliente</td></tr>
            </tbody>
          </table>
        </div>
        <GuiaCaptura archivo="/capturas/vechain/ranking-ufc.webp">
          La clasificación oficial de la UFC. En 2022 se llamaba «UFC Rankings Powered by VeChain»; hoy el título lleva
          el nombre de Meta.
        </GuiaCaptura>
        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            Que no aparezcan no demuestra que se hayan ido. Una empresa puede usar la cadena a través de un proveedor,
            sin identificarse. Pero entre los contratos más usados de esta semana{" "}
            <strong>no hemos podido atribuir ninguno a estas seis marcas</strong>.
          </p>
          <p>
            La apuesta actual es otra: el pasaporte digital de producto, la ficha que la Unión Europea irá exigiendo a
            ropa, baterías y otros artículos. VeChain dice que Rekord, su socio en esto, ha registrado más de 300.000
            apuntes. Es un dato de la empresa, sin comprobar. En este terreno compite con otras redes para empresas,
            como <Link href="/guias/hedera">Hedera</Link>, y con quien conecta sistemas privados, como{" "}
            <Link href="/guias/quant">Quant</Link>.
          </p>
        </div>
        <p className="gbc-fuente">
          Walmart China: The Block, 25 de junio de 2019. Situación de BMW y DNV y pasaporte digital: blog de VeChain, 12 de febrero de
          2026. UFC y lista de socios: ufc.com. BMW en 2019: prensa. Certificado de San Marino e informe de BCG: notas de prensa.
        </p>
      </GuiaSeccion>

      {/* ── 4 ── */}
      <GuiaSeccion
        id="uso"
        n={4}
        color="amarillo"
        rotulo="Lo que hay de verdad"
        titulo="Para qué se usa VeChain hoy, mirando su propia cadena"
        enUnaLinea="La red hace unas 22.000 operaciones al día, recauda unos 22 euros en comisiones y vive sobre todo de VeBetterDAO."
      >
        <div className="gbc-body">
          <p>
            Todo lo que pasa en una blockchain pública se puede contar. Leímos una muestra de bloques, repartida entre el 20 y el 27
            de diciembre de 2026 y proyectamos el resultado al día completo:
          </p>
        </div>
        <PanelDatos color="lila" rotulo="Un día cualquiera en VeChain" titulo="Mucho apunte y muy poco dinero">
          <ul className="vet-cifras gbc-pasteles">
            <li><strong>22.000</strong><span>operaciones al día. Hace dos años eran unas 68.000</span></li>
            <li><strong>22 €</strong><span>en comisiones al día, sumando a todos los usuarios</span></li>
            <li><strong>134.642 $</strong><span>depositados en sus aplicaciones financieras</span></li>
          </ul>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            Las comisiones son bajas a propósito: enviar VET cuesta una centésima de céntimo. Eso es bueno para una
            empresa que apunta miles de lotes. Pero también significa que la red casi no ingresa.
          </p>
          <p>
            El dinero en sus aplicaciones de <Termino slug="defi">finanzas descentralizadas</Termino>, el{" "}
            <Termino slug="tvl">TVL</Termino>, llegó a 34,7 millones de dólares en diciembre de 2021. Desde entonces ha
            caído un 99,6 %. ¿Y quién hace entonces las operaciones?
          </p>
        </div>
        <PanelDatos color="cielo" rotulo="Operaciones del 20 al 27 de diciembre de 2026" titulo="Seis de cada diez son de VeBetterDAO">
          <ul className="vet-barras gbc-pasteles">
            {REPARTO.map((r) => (
              <li key={r.nombre}>
                <span className="vet-barra-nombre">{r.nombre}<small>{r.que}</small></span>
                <span className="vet-barra" aria-hidden="true"><i style={{ width: `${r.ancho}%` }} /></span>
                <strong>{r.cifra}</strong>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            Un usuario del foro oficial contó todos los bloques del 10 al 16 de diciembre y le salió algo muy parecido:
            un 63,5 %. Hace un año la red movía seis veces más operaciones, aunque una parte eran ráfagas de robots.
          </p>
        </div>
        <p className="gbc-fuente">
          Operaciones al día: muestra propia de 2.448 bloques leídos en un nodo público. Comisiones y reparto: 1.008 de esos bloques; hace dos años,
          muestra de 300. Son estimaciones. Dinero en aplicaciones: API de DefiLlama, 27 de diciembre de 2026.
        </p>
      </GuiaSeccion>

      {/* ── Anuncio de media guía ── */}
      <GuiaAnuncio producto="portfolio" variante="compacto" estado={d.estado} />

      {/* ── 5 ── */}
      <GuiaSeccion
        id="vebetter"
        n={5}
        color="cielo"
        rotulo="Su mayor uso, en el aire"
        titulo="VeBetterDAO: te pagan por reciclar, pero ¿quién pone el dinero?"
        enUnaLinea="VeBetterDAO paga con una moneda que él mismo crea, y en enero de 2027 se vota si la fundación deja de sostenerlo."
      >
        <div className="gbc-body">
          <p>
            VeBetterDAO es una <Termino slug="dao">DAO</Termino>, una organización que decide por votación. Reúne 38
            aplicaciones que premian gestos cotidianos. Haces una foto de tu taza reutilizable, subes el tique de una
            compra o recoges basura, y recibes B3TR, su moneda.
          </p>
          <p>
            Ese dinero no lo ponen las marcas.{" "}
            <strong>Son monedas nuevas: unos 2,66 millones de B3TR cada semana</strong>, que al precio de hoy valen unos
            5.550 euros para todos los participantes. Cuantas más se crean y se venden, menos vale cada una: B3TR ha
            perdido un 87,8 % en un año.
          </p>
          <h3 className="gbc-sub">Cuánta gente hay detrás</h3>
          <p>
            La empresa habla de más de cinco millones de usuarios. En la votación semanal más reciente participaron 5.566
            carteras; treinta semanas antes eran unas 15.500. Y una cartera no es una persona. El fundador de una de las
            aplicaciones contó que su sistema antifraude había visto unos 700.000 visitantes repartidos en más de dos
            millones de carteras.
          </p>
          <p>
            El foro oficial está lleno de denuncias por granjas de cuentas falsas. Una, de febrero de 2026, siguió 1.611
            carteras ya avisadas: 1.361 seguían cobrando. Son análisis de usuarios, y la aplicación señalada
            respondió que había procesado y bloqueado todas las listas que recibió.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/vechain/votacion-vebetter.webp">
          La fundación pregunta si debe dejar de sostener VeBetterDAO y entregar el código, los permisos y lo demás que
          tiene en sus manos.
        </GuiaCaptura>
        <div className="gbc-body" style={{ marginTop: 26 }}>
          <h3 className="gbc-sub">La votación del 8 al 15 de enero de 2027</h3>
          <p>
            El 17 de diciembre de 2026, la fundación abrió el debate para retirarse. Hoy paga los servidores, el soporte
            y las comisiones de muchos usuarios, y guarda las llaves de los contratos. La propuesta no detalla
            cómo se haría el traspaso si gana el «sí». B3TR cayó un 62 % entre el 10 y el 12 de diciembre; en el foro lo
            achacan al anuncio previo en X.
          </p>
          <p>
            Importa aunque no uses VeBetterDAO: si se apaga, se va con él la mayor parte de la actividad de VeChain.
          </p>
        </div>
        <p className="gbc-fuente">
          Emisión, votantes y aplicaciones: contratos de VeBetterDAO, 27 de diciembre de 2026. Votación y denuncias: foro
          oficial de VeChain. Precio de B3TR: CoinGecko.
        </p>
      </GuiaSeccion>

      {/* ── 6 ── */}
      <GuiaSeccion
        id="moneda"
        n={6}
        color="lila"
        rotulo="Dos monedas"
        titulo="VET y VTHO: por qué tener VET parado ya no da nada"
        enUnaLinea="VET es la moneda que se compra y se bloquea; VTHO paga las comisiones y, desde diciembre de 2025, solo lo cobra quien hace staking."
      >
        <div className="gbc-body">
          <p>
            VeChain separa dos trabajos. <strong>VET</strong> guarda el valor y se bloquea para proteger la red. Su
            máximo es fijo. <strong>VTHO</strong> paga las comisiones, el <Termino slug="gas">gas</Termino>. Así, una
            empresa no ve encarecerse sus apuntes solo porque suba VET.
          </p>
          <p>
            Durante siete años, cualquier VET generaba VTHO, también en una cartera olvidada. Esa regla ya no
            existe. Hayabusa la cambió el 2 de diciembre de 2025: solo genera VTHO el VET que
            está en <Termino slug="staking">staking</Termino>.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/vechain/documentacion-vtho.webp">
          La documentación oficial: antes de Hayabusa, todo el que tenía VET generaba VTHO. Ahora hay que delegar o ser
          validador.
        </GuiaCaptura>
        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            Lo hemos comprobado en la red. Hay una cuenta con 330 millones de VET que nadie puede mover: está bloqueada
            desde un robo de 2019. Hasta la actualización sumaba VTHO en cada bloque. Un año después tiene exactamente
            el mismo saldo.
          </p>
          <p>
            <strong>¿Y en un exchange?</strong> Lo mismo: un VET quieto en un <Termino slug="exchange">exchange</Termino>{" "}
            no genera nada. Solo cobrarías si la plataforma hiciera staking por ti y te pasara una parte. Pregunta
            cuánto se queda antes de aceptar.
          </p>
        </div>
        <PanelDatos color="menta" rotulo="Media diaria" titulo="Se crea 310 veces más VTHO del que se destruye">
          <ul className="vet-barras gbc-pasteles">
            {BALANZA.map((b) => (
              <li key={b.nombre}>
                <span className="vet-barra-nombre">{b.nombre}</span>
                <span className="vet-barra" aria-hidden="true"><i style={{ width: `${b.ancho}%` }} /></span>
                <strong>{b.cifra}</strong>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            Casi toda comisión se destruye: es la <Termino slug="quema-de-tokens">quema</Termino>. El problema es que hay
            pocas. En un año, la cantidad de VTHO ha crecido alrededor de un 8,6 % y su precio en euros ha caído un
            46,5 %. Quien cobra staking cobra en esa moneda.
          </p>
        </div>
        <p className="gbc-fuente">
          Emisión, quema (media de 30 días) y saldo de la cuenta bloqueada: lectura propia de la red. Reglas: documentación
          oficial. Precio de VTHO: CoinGecko.
        </p>
      </GuiaSeccion>

      {/* ── 7 ── */}
      <GuiaSeccion
        id="staking"
        n={7}
        color="menta"
        rotulo="Las cuentas"
        titulo="Staking de VET: cuánto da en euros y qué te lo recorta"
        enUnaLinea="Desde 10.000 VET, unos 40 euros, el staking da en torno a un 2,3 % al año: 91 céntimos."
      >
        <div className="gbc-body">
          <p>
            Se hace en StarGate, la plataforma oficial. Bloqueas una cantidad exacta de VET y recibes un{" "}
            <Termino slug="nft">NFT</Termino>, que es tu resguardo. Después eliges validador: es la{" "}
            <Termino slug="delegacion">delegación</Termino>. El validador se queda el 30 % del VTHO y el 70 % va a quien
            delega. Cuanto más bloqueas, mayor es tu multiplicador:
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Nivel</th><th>VET que pide</th><th>En euros</th><th>Espera sin cobrar</th><th>VTHO al año</th><th>En euros al año</th></tr></thead>
            <tbody>
              <tr><td><strong>Dawn</strong> (×1)</td><td>10.000</td><td>40 €</td><td>2 días</td><td>2.574</td><td>0,91 € (2,3 %)</td></tr>
              <tr><td><strong>Lightning</strong> (×1,15)</td><td>50.000</td><td>200 €</td><td>5 días</td><td>14.801</td><td>5,25 € (2,6 %)</td></tr>
              <tr><td><strong>Flash</strong> (×1,3)</td><td>200.000</td><td>799 €</td><td>15 días</td><td>66.924</td><td>23,73 € (3,0 %)</td></tr>
              <tr><td><strong>Strength</strong> (×1,5)</td><td>1.000.000</td><td>3.994 €</td><td>30 días</td><td>386.100</td><td>136,91 € (3,4 %)</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body" style={{ marginTop: 20 }}>
          <p>
            Es la media de la red, no una promesa: con el validador menos rentable, el primer nivel da un 1,4 %, y con el
            más rentable, un 3,3 %. Los dos niveles siguientes, Thunder y Mjolnir, tienen todas las plazas ocupadas. Los
            que llevan una X solo se compran a otro usuario.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/vechain/niveles-stargate.webp">
          La tabla oficial de niveles. Las plazas que muestra son las del diseño original; el contrato marca hoy menos en
          algunas: en Strength, 1.785 y no 2.500.
        </GuiaCaptura>
        <Practica titulo="¿Cuánto te daría tu VET, y qué pasa si el precio cae?">
          <GuideVechainStaking />
        </Practica>
        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            Con los valores de partida: tienes 75.000 VET, unos 300 euros. Caben un Lightning y dos Dawn, y 5.000 VET se
            quedan fuera sin rendir. Cobras unos 19.950 VTHO, 7,08 euros. Si VET repite la caída del último año, tus 300
            euros pierden 177. <strong>Con el primer nivel basta una bajada del 2,2 % para borrar un año entero de
            staking.</strong>
          </p>
          <h3 className="gbc-sub">Cómo se sale</h3>
          <p>
            Pides salir y esperas a que termine el turno del validador. En 94 de los 99 son siete días. La documentación
            no contempla <Termino slug="slashing">slashing</Termino>: si tu validador falla, dejas de cobrar, pero
            recuperas tus VET.
          </p>
        </div>
        <GuiaNota color="coral">
          <div className="gbc-nota-titulo">Ese NFT vale todo lo que has bloqueado</div>
          <div className="gbc-nota-cuerpo">
            <p>Quien tiene el NFT tiene los VET que hay dentro. Si lo vendes, lo envías o firmas un permiso en una web
            falsa de <Termino slug="phishing">phishing</Termino>, se van con él. Entra en StarGate escribiendo tú la
            dirección, y guarda la <Termino slug="seed-phrase">frase semilla</Termino> de tu cartera en papel.</p>
          </div>
        </GuiaNota>
        <p className="gbc-fuente">
          Niveles, esperas y reparto: documentación y contratos de StarGate. Rendimiento: cálculo propio con la emisión y
          los precios del 27 de diciembre de 2026, contrastado con lo acumulado por 98 NFT reales. Hay 14.343 millones de
          VET en staking, el 16,7 % de los que circulan.
        </p>
      </GuiaSeccion>

      {/* ── 8 ── */}
      <GuiaSeccion
        id="espana"
        n={8}
        color="amarillo"
        rotulo="Si vives en España"
        titulo="VeChain desde España: dónde comprar VET y qué pide Hacienda"
        enUnaLinea="VET se compra con euros en Kraken, Bitvavo y Bit2Me, y el VTHO del staking tributa por lo que vale el día que lo cobras."
      >
        <div className="gbc-body">
          <p>
            <strong>Comprar.</strong> El 27 de diciembre de 2026 vendían VET Kraken, Bitvavo y Bit2Me, las tres
            autorizadas bajo <Termino slug="mica">MiCA</Termino>. Kraken y Bitvavo lo cruzan directamente con euros.
          </p>
          <p>
            <strong>Sacarlo a tu cartera.</strong> Bitvavo cobra 0,015 VET, prácticamente nada. Kraken cobra 100 VET, unos
            40 céntimos: casi la mitad de lo que da un Dawn en su primer año. Calcula que lleguen 10.000 enteros después
            de la comisión, porque con 9.900 no puedes entrar. Y ten algo de VTHO para pagar las operaciones.
          </p>
          <p><strong>Hacienda.</strong> Tener VET guardado no tributa. Lo demás, sí:</p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Lo que haces</th><th>Lo que ve Hacienda</th></tr></thead>
            <tbody>
              <tr><td><strong>Cobras VTHO del staking</strong></td><td><Termino slug="rendimiento-del-capital-mobiliario">Rendimiento del capital mobiliario</Termino>, por su valor en euros ese día (consulta V1766-22)</td></tr>
              <tr><td><strong>Cambias VTHO por VET</strong></td><td>Una <Termino slug="permuta">permuta</Termino>: tributa como una venta</td></tr>
              <tr><td><strong>Vendes VET por euros</strong></td><td><Termino slug="ganancia-patrimonial">Ganancia o pérdida</Termino>, con el método <Termino slug="fifo">FIFO</Termino></td></tr>
              <tr><td><strong>Bloqueas VET y recibes el NFT</strong></td><td>No hemos encontrado una consulta sobre este caso. Guarda el registro</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">
          Mercados y retiradas: API de Kraken y Bitvavo, tabla de Kraken y web de Bit2Me. Autorizaciones: registro de la
          ESMA. El método completo, en la guía de{" "}
          <Link href="/guias/fiscalidad-cripto-espana">fiscalidad de las criptomonedas en España</Link>.
        </p>
      </GuiaSeccion>

      {/* ── 9 ── */}
      <GuiaSeccion
        id="riesgos"
        n={9}
        color="coral"
        rotulo="Lo que puede salir mal"
        titulo="Los riesgos de VeChain, con cifras"
        enUnaLinea="Poco uso, dependencia de un solo sistema, premios en una moneda que se diluye y una red que ya ha congelado cuentas."
      >
        <div className="gbc-body">
          <ul>
            <li><strong>El precio.</strong> VET está un 98,3 % por debajo de su máximo. Para volver a él tendría que multiplicarse por 59.</li>
            <li><strong>Depende de VeBetterDAO.</strong> Genera el 61,7 % de las operaciones, y la votación de enero puede dejarlo sin quien lo mantiene.</li>
            <li><strong>Casi no ingresa.</strong> Unos 22 euros al día en comisiones, para un proyecto que vale 343 millones.</li>
            <li><strong>El VTHO se diluye.</strong> Se crean 25,2 millones al día y se queman unos 81.000. Eso empuja a la baja lo que cobras: es <Termino slug="dilucion">dilución</Termino>.</li>
            <li><strong>Peso concentrado.</strong> Dos carteras respaldan a ocho validadores y suman el 26,3 % del peso.</li>
          </ul>
          <h3 className="gbc-sub">El robo de 2019 y las 469 cuentas congeladas</h3>
          <p>
            El 13 de diciembre de 2019 robaron a la fundación unos 1.100 millones de VET de la cartera con la que
            recompraba monedas. La clave se había creado sin el cuidado debido, según reconoció. La red no falló, pero la
            respuesta enseñó algo: se añadió al programa una lista de direcciones a las que ningún validador deja operar.
          </p>
          <p>
            Esa lista sigue en el código, con 469 direcciones. Suman 727,6 millones de VET que nadie ha podido mover ni se
            han destruido. Frenó al ladrón, y a la vez demuestra que <strong>en VeChain una cuenta se puede
            congelar</strong> si los validadores lo aceptan. No hemos encontrado otro robo a la fundación ni un fallo de
            la red desde entonces. Sí le secuestraron la cuenta de X, en enero de 2024, para anunciar un sorteo falso.
          </p>
        </div>
        <p className="gbc-fuente">
          Direcciones bloqueadas: código de VeChain en GitHub; sus saldos, leídos en la red. Relato del robo y de la cuenta
          de X: prensa. Lo demás, en las secciones anteriores.
        </p>
        <DisclaimerRiesgo variante="general" />
      </GuiaSeccion>

      {/* ── 10 ── */}
      <GuiaSeccion id="preguntas" n={10} color="cielo" rotulo="Dudas sueltas" titulo="Preguntas frecuentes sobre VeChain">
        <div className="gbc-body vet-preguntas">
          <h3>¿VeChain y VET son lo mismo?</h3>
          <p>VeChain es el proyecto y VeChainThor, el nombre técnico de su red. VET es la moneda que compras. VTHO, la que paga las comisiones.</p>
          <h3>¿Tener VET en Kraken o en mi cartera genera VTHO?</h3>
          <p>No, desde el 2 de diciembre de 2025. Solo lo genera el VET bloqueado en staking. El VTHO que ya hubieras acumulado antes sigue siendo tuyo.</p>
          <h3>¿Cuánto VET necesito para hacer staking?</h3>
          <p>10.000 VET como mínimo, unos 40 euros. Para ser validador, 25 millones, además de mantener un ordenador encendido.</p>
          <h3>¿VeChain garantiza que un producto es auténtico?</h3>
          <p>No. Garantiza que lo anotado no se ha cambiado después. Que la anotación fuera cierta depende de quien la escribió.</p>
          <h3>¿Walmart sigue usando VeChain?</h3>
          <p>VeChain lo afirmaba en febrero de 2026. No hemos encontrado una confirmación reciente de Walmart ni un contrato en la cadena que se le pueda atribuir.</p>
          <h3>¿Puede VET volver a 0,23 euros?</h3>
          <p>Nadie lo sabe. A ese precio valdría unos 20.200 millones de euros, 59 veces más que hoy, con un uso que ahora va a menos.</p>
        </div>
      </GuiaSeccion>

      {/* ── Anuncio final ── */}
      <GuiaAnuncio producto="cursos" estado={d.estado} />

      {/* ── QUIZ ── */}
      <section id="quiz" className="gbc-section">
        <div className="gbc-gc">
          <h2 className="sr-only">Comprueba lo que sabes de VeChain</h2>
          {d.isRegistered ? <GuideVechainQuiz /> : <GuideQuizCuenta slug={SLUG} />}
        </div>
      </section>

      <GuiaFinal slug={SLUG}>
        <GuideInteractions {...d.interacciones} />
      </GuiaFinal>

      <Footer />
    </div>
  );
}
