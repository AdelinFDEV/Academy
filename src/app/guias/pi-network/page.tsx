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
import GuidePiValor from "./GuidePiValor";
import GuidePiQuiz from "./GuidePiQuiz";
import "./pi-network.css";

/**
 * Guía «Qué es Pi Network» (27-12-2026). Consulta objetivo: «qué es pi network».
 *
 * Para quien tiene la app desde hace años y no sabe si lo que ve vale algo.
 * No sentencia si es una estafa: pone los hechos a favor y en contra, con quién
 * los dice.
 *
 * Lo que tiene y las demás no: el saldo de la app leído en las condiciones de
 * uso (puntos, sin valor), la parte bloqueada que CoinGecko cuenta como en
 * circulación, los siete validadores leídos en el archivo público de la cadena,
 * lo que da el botón en euros, dónde se vende desde España y la consulta de la
 * DGT sobre una app casi igual.
 *
 * LO QUE CADUCA, y de dónde sale cada cifra (todo leído el 27-12-2026; el
 * detalle, en informes/guia-pi-network-hoja-de-datos.md):
 *  · Precio, puesto, máximo y mínimo: CoinGecko.
 *  · Migrados, bloqueados y desbloqueados: explorador oficial de Pi.
 *  · Saldo de las direcciones del proyecto, protocolo y comisión: API de la
 *    cadena (api.mainnet.minepi.com).
 *  · Validadores: archivo histórico de la cadena (history.mainnet.minepi.com).
 *  · Calendario de desbloqueos y cuentas migradas: explorador Peekzero.
 *  · Mercados en euros, mínimos y horquilla: API y ayuda de Kraken y OKX.
 *  · Licencias y documento MiCA: registro de la ESMA.
 *  · Plazos y saldo móvil: condiciones de uso de Pi (socialchain.app/tos).
 * Al revisarla se cambian también los precios de GuidePiValor y el quiz.
 */
export const metadata = metadatosGuia("pi-network", {
  alternates: { canonical: "/guias/pi-network" },
  title: "Qué es Pi Network y cuánto valen tus Pi en euros",
  description:
    "Qué es Pi Network, qué parte de tu saldo se puede vender y cuánto vale en euros, con calculadora. Cómo migrar, dónde venderlo desde España y qué riesgos tiene.",
  openGraph: {
    title: "Qué es Pi Network: qué hace el botón, cuánto valen tus Pi y cómo se venden",
    description:
      "El saldo de la app son puntos; lo migrado puede estar bloqueado. Los pasos para vender, quién controla la red y los hechos a favor y en contra. Con calculadora y quiz.",
    type: "article",
  },
});

const SLUG = "pi-network";

const SECCIONES = [
  { id: "que-es", label: "Qué es" },
  { id: "minar", label: "El botón de minar" },
  { id: "red", label: "La red y su uso" },
  { id: "moneda", label: "La moneda PI" },
  { id: "saldo", label: "Cuánto vale tu saldo" },
  { id: "vender", label: "Migrar y vender" },
  { id: "espana", label: "Desde España" },
  { id: "estafa", label: "¿Es una estafa?" },
  { id: "riesgos", label: "Riesgos" },
  { id: "preguntas", label: "Preguntas" },
  { id: "quiz", label: "Quiz" },
];

/** Peekzero, 27-12-2026. `ancho`: cifra / 197,6 × 100. */
const DESBLOQUEOS = [
  { nombre: "Diciembre de 2026", que: "4,2 millones al día", cifra: "129,3 M PI", ancho: 65 },
  { nombre: "Enero de 2027", que: "5,3 millones al día", cifra: "163,1 M PI", ancho: 83 },
  { nombre: "Febrero de 2027", que: "7,1 millones al día", cifra: "197,6 M PI", ancho: 100 },
];

const SALDOS = [
  {
    nombre: "Sin verificar",
    donde: "En la app de minar",
    vale: "0 € hoy",
    texto: "Son puntos. Incluye lo que depende de que pasen la verificación tú, tu círculo o tus invitados. Puede no llegar nunca.",
  },
  {
    nombre: "Transferible",
    donde: "En la app de minar",
    vale: "0 € hoy",
    texto: "Lo que pasaría a tu cartera en la próxima migración. Está más cerca, pero siguen siendo puntos: no lo puedes enviar.",
  },
  {
    nombre: "Migrado y bloqueado",
    donde: "En tu cartera",
    vale: "Nada hasta que venza",
    texto: "Ya son PI tuyos, con fecha de salida. Si elegiste tres años, son tres años: el bloqueo no se puede deshacer.",
  },
  {
    nombre: "Migrado y libre",
    donde: "En tu cartera",
    vale: "Precio de mercado",
    texto: "Lo único que se puede enviar y vender hoy. Antes hay que reclamarlo en la cartera, cuando pasan 14 días.",
  },
];

const PASOS = [
  {
    titulo: "Mira qué tienes",
    texto: "Abre la app de minar, entra en «Mainnet» y luego en «Mainnet Checklist», la lista de comprobación. Ahí ves lo transferible y lo que te falta.",
  },
  {
    titulo: "Crea la cartera",
    texto: "Se hace en Pi Browser, la segunda app oficial. Te da 24 palabras: escríbelas en papel. Si las pierdes, nadie puede recuperar tus PI.",
  },
  {
    titulo: "Confírmala en la lista",
    texto: "Es el paso 3. Pide activar la verificación en dos pasos, para lo que necesitas un correo de confianza.",
  },
  {
    titulo: "Decide el bloqueo",
    texto: "Es voluntario: dos semanas, seis meses, uno o tres años, a cambio de minar más. Si quieres vender, déjalo a cero.",
  },
  {
    titulo: "Pasa la verificación",
    texto: "En la app KYC, dentro de Pi Browser: documento de identidad y vídeo de tu cara. Hay que tener 18 años y 30 sesiones de minado.",
  },
  {
    titulo: "Firma y espera",
    texto: "Acepta el documento de recepción de tokens. La migración va por tandas: según Pi, de unos días a varios meses.",
  },
  {
    titulo: "Espera 14 días y reclama",
    texto: "Lo migrado queda pendiente dos semanas, por si hay que anularlo. Después lo reclamas en la cartera.",
  },
  {
    titulo: "Envía una prueba y vende",
    texto: "Manda primero una cantidad pequeña al exchange. Cuando llegue, envía el resto y véndelo por euros.",
  },
];

const A_FAVOR = [
  <><strong>La red existe y se puede consultar.</strong> Cierra un bloque cada cinco segundos y mueve unas 100.000 operaciones al día.</>,
  <><strong>Se vende por euros</strong> en dos plataformas con licencia europea, Kraken y OKX.</>,
  <><strong>Sus fundadores dan la cara</strong> y hay empresas identificadas en Delaware, las Islas Caimán y las Islas Vírgenes Británicas.</>,
  <><strong>No te pide dinero para entrar.</strong> Un juez de California rechazó en enero de 2026 la acusación de vender valores sin registrar justo por eso: el demandante no había invertido dinero.</>,
];

const EN_CONTRA = [
  <><strong>Tardó casi seis años</strong> en permitir sacar las monedas, de marzo de 2019 a febrero de 2025.</>,
  <><strong>El consejero delegado de Bybit, Ben Zhou, lo llamó estafa</strong> en febrero de 2025. Citó un aviso de la policía china de 2023. Pi respondió que ese aviso hablaba de suplantadores.</>,
  <><strong>La policía de Hanói avisó en 2025</strong> de los riesgos de comprar y vender PI, de su falta de usos reales y de las apps falsas que lo imitan.</>,
  <><strong>Su documento europeo declara que no hay auditoría</strong> de la tecnología, y que tener PI no da ningún derecho frente a nadie.</>,
];

export default async function PiNetworkPage() {
  const d = await datosDeGuia(SLUG);

  return (
    <div className="gbc-wrap">
      <GuideBreadcrumbJsonLd slug={SLUG} />
      <SiteNav {...d.nav} />

      <header className="gbc-hero">
        <h1 className="gbc-hero-title">
          Qué es Pi Network<br />
          <span className="gbc-hero-gold">y cuánto valen de verdad tus Pi</span>
        </h1>
        <p className="gbc-respuesta">
          <strong>Pi Network es una criptomoneda que se reparte desde una app de móvil, pulsando un botón una vez al
          día.</strong> El saldo que ves en la app son puntos y no se puede vender. Solo vale dinero lo que ya ha
          pasado a tu cartera, tras verificar tu identidad, y no está bloqueado. Ese PI se cambia por euros en Kraken y
          en OKX: el 27 de diciembre de 2026, mil PI eran unos 53 euros.
        </p>
        <p className="gbc-revisado">Revisada el <strong>27 de diciembre de 2026</strong> · Datos leídos ese día en la propia red, en su explorador oficial y en las condiciones de uso de Pi</p>
      </header>

      <GuiaIndice slug={SLUG} secciones={SECCIONES} />

      {/* ── 1 ── */}
      <GuiaSeccion
        id="que-es"
        n={1}
        color="cielo"
        rotulo="Lo básico"
        titulo="Qué es Pi Network y quién está detrás"
        enUnaLinea="Pi Network es una red propia, abierta al exterior desde febrero de 2025, cuya moneda vale hoy un 98,1 % menos que en su máximo."
      >
        <div className="gbc-body">
          <p>
            Pi Network son dos cosas a la vez. Una app con la que millones de personas acumulan saldo gratis desde 2019.
            Y una <Termino slug="blockchain">blockchain</Termino> propia, de <Termino slug="capa-1">primera capa</Termino>,
            por la que se mueve su moneda, PI. Lo que hay en la app y lo que hay en la blockchain no es lo mismo, y casi
            todas las confusiones vienen de ahí.
          </p>
          <p>
            La crearon Nicolas Kokkalis y Chengdiao Fan, doctores por Stanford. La app la lleva SocialChain, una empresa
            de Estados Unidos. Desde finales de 2024 existe además la Fundación Pi, en las Islas Caimán, que guarda parte
            de las monedas.
          </p>
          <p>
            Durante años la red estuvo cerrada: había monedas, pero no se podían sacar. <strong>Se abrió el 20 de febrero
            de 2025.</strong> Ese día empezó a cotizar, y seis días después marcó su máximo. Pi dice tener más de 60
            millones de usuarios activos; es una cifra suya, que nadie de fuera ha comprobado.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Pi Network en cifras</th><th>27 de diciembre de 2026</th></tr></thead>
            <tbody>
              <tr><td><strong>Precio de 1 PI</strong></td><td>0,0528 euros, unos cinco céntimos</td></tr>
              <tr><td><strong><Termino slug="market-cap">Capitalización</Termino></strong></td><td>Unos 610 millones de euros, puesto 81</td></tr>
              <tr><td><strong><Termino slug="ath">Máximo histórico</Termino></strong></td><td>2,84 euros, el 26 de febrero de 2025: hoy está <strong>un 98,1 %</strong> por debajo</td></tr>
              <tr><td><strong>Mínimo histórico</strong></td><td>0,040 euros, el 4 de diciembre de 2026</td></tr>
              <tr><td><strong>En un año</strong></td><td>Ha perdido un 69,6 %</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">Precio, capitalización, máximo y mínimo: CoinGecko. Historia y empresas: web oficial de Pi y su documento para la Unión Europea.</p>
      </GuiaSeccion>

      {/* ── 2 ── */}
      <GuiaSeccion
        id="minar"
        n={2}
        color="lila"
        rotulo="El botón del rayo"
        titulo="Por qué minar Pi Network en el móvil no es minar"
        enUnaLinea="Tu móvil no mina nada: el botón registra que sigues ahí, y a cambio la app te apunta puntos, unos 21 PI al año con la tarifa básica."
      >
        <div className="gbc-body">
          <p>
            Minar <Termino slug="bitcoin">bitcoin</Termino> es gastar electricidad en un cálculo que protege la red: la{" "}
            <Termino slug="prueba-de-trabajo">prueba de trabajo</Termino>. Tu móvil no hace nada de eso con Pi Network. La propia
            web oficial lo dice: la app no usa los recursos del teléfono.{" "}
            <strong>Pulsar el rayo abre una sesión de 24 horas</strong> y demuestra que sigues activo. Puedes cerrar la
            app y seguir sumando.
          </p>
          <p>
            Es, por tanto, un reparto de monedas con asistencia diaria. Lo que Pi Network recibe a cambio es tu
            constancia, tus contactos y, al verificarte, tu identidad.
          </p>
          <h3 className="gbc-sub">Qué es el círculo de seguridad de Pi Network</h3>
          <p>
            Son las personas de confianza que añades en la app. Las cinco primeras suben tu ritmo un 20 % cada una, hasta
            doblarlo. Cada invitado que mina a la vez que tú suma otro 25 %. Pi explica que con esas listas se construye
            un mapa de quién se fía de quién, útil para detectar cuentas falsas.
          </p>
          <h3 className="gbc-sub">Cuánto da el botón, en euros</h3>
          <p>
            En abril de 2026 la tarifa básica era de unos 0,0024 PI por hora. Se deduce de una cuenta publicada por el
            equipo, y cambia cada mes.
          </p>
        </div>
        <PanelDatos
          color="amarillo"
          rotulo="Pulsando el botón todos los días, al precio de hoy"
          titulo="Un año entero de minado: entre uno y dos euros"
        >
          <ol className="pi-cifras gbc-pasteles">
            <li><strong>0,058 PI</strong><span>al día con la tarifa básica: tres décimas de céntimo de euro</span></li>
            <li><strong>21 PI</strong><span>al año sin círculo ni invitados: 1,11 euros</span></li>
            <li><strong>42 PI</strong><span>al año con el círculo de seguridad completo: 2,22 euros</span></li>
          </ol>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Quien empezó en 2019 acumuló mucho más, porque entonces se repartían 3,14 PI por hora.
          </p>
        </div>
        <p className="gbc-fuente">
          Funcionamiento y porcentajes: preguntas frecuentes de Pi. Tarifa: cálculo propio con el aviso oficial del 3 de
          abril de 2026, que paga 0,0504 PI por validación y dice que es 21 veces la tarifa básica.
        </p>
      </GuiaSeccion>

      {/* ── 3 ── */}
      <GuiaSeccion
        id="red"
        n={3}
        color="menta"
        rotulo="Por dentro"
        titulo="Cómo funciona Pi Network por dentro y para qué se usa hoy"
        enUnaLinea="La red funciona y está al día, pero cada bloque lo firman siete validadores fijos, y sus usos reales siguen siendo pequeños."
      >
        <div className="gbc-body">
          <p>
            Pi Network usa una adaptación del sistema de <Link href="/guias/stellar">Stellar</Link>. Es un{" "}
            <Termino slug="mecanismo-de-consenso">mecanismo de consenso</Termino> sin minería ni monedas en garantía. Unos
            ordenadores, los <Termino slug="validador">validadores</Termino>, declaran de quién se fían, y un bloque vale
            cuando se ponen de acuerdo los suficientes.
          </p>
          <p>
            Es rápido y barato: un bloque cada cinco segundos y una comisión de 0,01 PI por operación. El 27 de diciembre
            de 2026 la red iba por la versión 28 de su protocolo, la misma numeración que lleva el programa de Stellar.
          </p>
        </div>
        <PanelDatos
          color="cielo"
          rotulo="Leído en el archivo público de la cadena"
          titulo="Quién firma los bloques de Pi"
        >
          <ol className="pi-cifras gbc-pasteles">
            <li><strong>7</strong><span>validadores firman cada bloque, siempre los mismos en todas las muestras desde octubre de 2025</span></li>
            <li><strong>4</strong><span>de esos siete bastan para dar un bloque por bueno</span></li>
            <li><strong>420.000</strong><span>ordenadores de usuarios tienen el programa de nodo, según Pi. No firman bloques</span></li>
          </ol>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Pi Network habla de una red de millones de personas, pero lo que decide es una lista corta y fija. No hemos encontrado que el equipo publique quién maneja esos siete ordenadores. Y la página de su{" "}
            <Termino slug="nodo">nodo</Termino> sigue diciendo que el código «se abrirá», en futuro.
          </p>
          <h3 className="gbc-sub">Para qué sirve PI hoy</h3>
          <ul>
            <li><strong>Pagar entre personas y en apps de Pi.</strong> El equipo cuenta más de 300 en la <Termino slug="mainnet">red principal</Termino>, todas dentro de su navegador.</li>
            <li><strong>Apoyar apps.</strong> Se bloquean PI para que una app suba puestos en el directorio. No da rendimiento.</li>
            <li><strong>Cobrar tareas pequeñas</strong>, como revisar verificaciones de otros usuarios.</li>
            <li><strong>Venderlo.</strong> Para la mayoría, es el uso que importa.</li>
          </ul>
          <p>
            Lo demás está en camino. El intercambio de tokens dentro de la red y las salidas de tokens nuevos se
            anunciaron para el primer trimestre de 2027. Los pagos periódicos con{" "}
            <Termino slug="smart-contract">contratos inteligentes</Termino> seguían en pruebas en noviembre.
          </p>
        </div>
        <p className="gbc-fuente">
          Validadores: lectura propia de 14 muestras del archivo histórico de la red, de octubre de 2025 a diciembre de
          2026. Protocolo y comisión: API de la cadena. Apps, nodos y fechas: blog oficial, octubre y noviembre de 2026.
        </p>
      </GuiaSeccion>

      {/* ── 4 ── */}
      <GuiaSeccion
        id="moneda"
        n={4}
        color="amarillo"
        rotulo="La moneda"
        titulo="La moneda PI: cuántas hay, cuántas vienen y quién las tiene"
        enUnaLinea="De los PI que figuran en circulación, el 51,8 % está bloqueado; en doce meses se liberan 2.386 millones, un 43 % más de lo que hoy está libre."
      >
        <div className="gbc-body">
          <p>
            Nunca habrá más de 100.000 millones de PI, y todos existen desde el primer día. El 65 % es para quien mina, el
            20 % para el equipo, el 10 % para la fundación y el 5 % para dar <Termino slug="liquidez">liquidez</Termino>.
            Se van soltando a medida que los usuarios migran.
          </p>
          <p>
            La <Termino slug="oferta-circulante">oferta circulante</Termino> que ves en
            CoinGecko, 11.543 millones, incluye los PI bloqueados. El explorador oficial los separa:{" "}
            <strong>5.983 millones están bloqueados y solo 5.560 millones están libres.</strong> Al precio de hoy, lo
            libre vale unos 294 millones de euros, menos de la mitad de lo que dice la capitalización.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/pi-network/explorador-bloqueados.webp">
          El explorador oficial de Pi Network. «Locked» es lo bloqueado y «Unlocked», lo libre. Las dos cifras juntas son la
          «Circulating Supply» que copian las webs de precios.
        </GuiaCaptura>
        <PanelDatos
          color="cielo"
          rotulo="PI que dejan de estar bloqueados"
          titulo="La salida se acelera a principios de 2027"
        >
          <ul className="pi-barras gbc-pasteles">
            {DESBLOQUEOS.map((x) => (
              <li key={x.nombre}>
                <span className="pi-barra-nombre">{x.nombre}<small>{x.que}</small></span>
                <span className="pi-barra" aria-hidden="true"><i style={{ width: `${x.ancho}%` }} /></span>
                <strong>{x.cifra}</strong>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Un <Termino slug="liberacion-de-tokens">desbloqueo</Termino> no obliga a nadie a vender, pero permite hacerlo.
            En los próximos doce meses se liberan 2.386 millones de PI, unos 126 millones de euros al precio de hoy. Si
            los compradores no crecen al mismo ritmo, el precio lo nota.
          </p>
          <h3 className="gbc-sub">Quién tiene los PI</h3>
          <p>
            Las tres direcciones que el proyecto identifica en su documento técnico guardan 62.149 millones: el 62 % de
            todos los que existirán. Son lo pendiente de repartir por minado, la fundación y la liquidez. Lo que le toca
            al equipo crece con cada migración, y hoy serían como máximo 3.552 millones.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/pi-network/calendario-desbloqueos.webp">
          El calendario de desbloqueos de Peekzero, un explorador independiente. También enseña que el 38,2 % de lo ya
          desbloqueado sigue sin reclamar: 2.243 millones de PI.
        </GuiaCaptura>
        <p className="gbc-fuente">
          Bloqueados y libres: explorador oficial. Calendario: Peekzero, que no depende de Pi. Direcciones: documento
          técnico de 2021, con el saldo leído en la cadena. Porcentajes y euros: cálculo propio.
        </p>
      </GuiaSeccion>

      {/* ── Anuncio de media guía ── */}
      <GuiaAnuncio producto="portfolio" variante="compacto" estado={d.estado} />

      {/* ── 5 ── */}
      <GuiaSeccion
        id="saldo"
        n={5}
        color="cielo"
        rotulo="Lo que ves en la pantalla"
        titulo="Cuánto valen tus Pi: cuatro saldos que no son iguales"
        enUnaLinea="Solo vale dinero lo migrado y libre; lo que sale en la app son puntos que las condiciones de Pi declaran sin valor y ajenos a ti."
      >
        <div className="gbc-body">
          <p>
            Depende de en qué cajón estén. Hay cuatro, y solo uno se puede vender:
          </p>
        </div>
        <PanelDatos color="lila" rotulo="De menos a más cerca del dinero" titulo="Los cuatro cajones de tu saldo">
          <ul className="pi-saldos gbc-pasteles">
            {SALDOS.map((s) => (
              <li key={s.nombre}>
                <h3>{s.nombre}</h3>
                <small>{s.donde}</small>
                <p>{s.texto}</p>
                <b>{s.vale}</b>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Que el saldo de la app no vale nada lo escribe la propia empresa en sus condiciones de uso: es un «indicador
            de puntos», no tiene valor en dinero y no es propiedad del usuario.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/pi-network/condiciones-saldo-movil.webp">
          El apartado 18 de las condiciones de Pi. En la tercera y la cuarta línea: «has no cash value» (no tiene valor en dinero) y
          «is not your property» (no es de tu propiedad).
        </GuiaCaptura>
        <Practica titulo="¿Cuánto valen de verdad mis Pi?">
          <GuidePiValor />
        </Practica>
        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            Con las cifras de ejemplo: tienes 1.970 PI entre la app y la cartera, y al multiplicar por el precio salen 104
            euros. Pero solo 300 están libres. Vendidos con un 1 % de comisión, son <strong>15,68 euros</strong>. Los 350
            bloqueados serían otros 18,48 si el precio no cambia, y los 1.320 de la app, hoy, cero.
          </p>
          <p>
            ¿Y lo normal? Las 17,07 millones de cuentas que habían migrado recibieron 676 PI de media, unos 36 euros. Más
            de la mitad, de media, sigue bloqueada.
          </p>
        </div>
        <GuiaNota color="coral">
          <div className="gbc-nota-titulo">El «precio de consenso» de 314.159 dólares no existe</div>
          <div className="gbc-nota-cuerpo">
            <p>En redes circula que cada PI vale 314.159 dólares, por el número pi. Lo llaman GCV. Ningún mercado lo paga,
            y el equipo negó haberlo confirmado en su cuenta de X, según recogió el medio alemán BTC-Echo. Quien te
            venda algo con ese precio te está engañando.</p>
          </div>
        </GuiaNota>
        <p className="gbc-fuente">
          Saldo de la app: condiciones de uso de Pi, apartado 18, leídas el 27 de diciembre de 2026; traducción propia.
          Cuentas migradas: Peekzero. Media: cálculo propio con el total migrado del explorador oficial.
        </p>
      </GuiaSeccion>

      {/* ── 6 ── */}
      <GuiaSeccion
        id="vender"
        n={6}
        color="lila"
        rotulo="Lo que vas a hacer"
        titulo="Cómo migrar y vender tus Pi, en ocho pasos"
        enUnaLinea="Para vender hacen falta verificación, migración, 14 días de espera y un exchange de la lista oficial; el bloqueo es voluntario y no tiene marcha atrás."
      >
        <div className="gbc-body">
          <p>
            Pasar los puntos de la app a tu <Termino slug="wallet">cartera</Termino> se llama migrar. Sin migrar no hay
            nada que vender. Este es el recorrido entero:
          </p>
        </div>
        <PanelDatos color="menta" rotulo="De la app al banco" titulo="Los pasos, en su orden">
          <ol className="pi-pasos gbc-pasteles">
            {PASOS.map((p, i) => (
              <li key={p.titulo}>
                <span className="pi-paso-n" aria-hidden="true">{i + 1}</span>
                <h3>{p.titulo}</h3>
                <p>{p.texto}</p>
              </li>
            ))}
          </ol>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <h3 className="gbc-sub">Los plazos, y el saldo que ya se ha perdido</h3>
          <p>
            Pi Network puso un plazo para verificarse y migrar. Lo alargó varias veces y lo cerró el{" "}
            <strong>14 de marzo de 2025</strong>. A quien no cumplió se le aplica una ventana de seis meses: conserva lo
            minado en el último medio año antes de migrar y pierde lo anterior.
          </p>
          <p>
            Hay dos matices. El reloj se paraba si el bloqueo era culpa del sistema, no tuya. Y quien se apunta hoy tiene
            su propio plazo: tres meses para pedir la verificación y seis para migrar, desde que puede solicitarla. Lo que
            manda es el contador de tu lista de comprobación.
          </p>
          <p>
            Si llevas meses atascado, vuelve a abrir la app KYC. En septiembre de 2026 Pi desbloqueó a 417.000 personas
            marcadas por error como cuentas duplicadas. También anunció un arreglo para otras 497.000 que no podían reclamar por
            falta de saldo para la comisión.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/pi-network/empresas-verificadas-kyb.webp">
          La lista oficial de empresas que pueden tener cartera de Pi. Si quien te ofrece comprar tus PI no está aquí,
          Pi recomienda no tratar con él.
        </GuiaCaptura>
        <GuiaNota color="coral">
          <div className="gbc-nota-titulo">Las 24 palabras solo se escriben en un sitio</div>
          <div className="gbc-nota-cuerpo">
            <p>Tu <Termino slug="seed-phrase">frase de recuperación</Termino> solo se introduce en wallet.pinet.com,
            dentro de Pi Browser. Es lo que dice el centro de seguridad de Pi. Cualquier otra web, formulario o
            «soporte» que la pida es <Termino slug="phishing">phishing</Termino>, y una operación firmada no se puede
            deshacer. Y nadie de Pi te va a pedir dinero: participar es gratis, según repite su propia web.</p>
          </div>
        </GuiaNota>
        <div className="gbc-body">
          <h3 className="gbc-sub">Lo que entregas al verificarte</h3>
          <p>
            La verificación, o <Termino slug="kyc">KYC</Termino>, no es un trámite menor. La política de privacidad de Pi Network
            enumera documento de identidad, vídeo de la cara y huellas de la palma de la mano. Dice que usa ChatGPT en el
            proceso y que los datos se guardan en Estados Unidos. Además, otros usuarios ya verificados revisan partes
            de cada solicitud, con los datos troceados.
          </p>
          <p>
            Como residente en la Unión Europea puedes pedir que los borren. <strong>Haz la cuenta antes de entregar
            nada:</strong> si tu saldo transferible son 40 PI, estás cambiando tu pasaporte y tu cara por dos euros.
          </p>
        </div>
        <p className="gbc-fuente">
          Pasos y espera: documentación para desarrolladores, condiciones de uso y blog de Pi. Plazos: avisos oficiales
          del 11 de julio de 2024 y del 28 de febrero de 2025. Desbloqueos: aviso del 17 de septiembre de 2026. Datos
          personales: política de privacidad, versión del 28 de junio de 2026.
        </p>
      </GuiaSeccion>

      {/* ── 7 ── */}
      <GuiaSeccion
        id="espana"
        n={7}
        color="menta"
        rotulo="Si vives en España"
        titulo="Vender Pi desde España: dónde se puede y qué pide Hacienda"
        enUnaLinea="PI se vende por euros en Kraken y OKX, no en Binance ni Bitvavo; recibirlo ya puede tributar, y venderlo tributa por la diferencia."
      >
        <div className="gbc-body">
          <p>
            Dos plataformas con licencia europea <Termino slug="mica">MiCA</Termino> válida en España tienen mercado de PI
            contra euros y están en la lista oficial de Pi: Kraken y OKX. Los dos mercados son pequeños.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>27 de diciembre de 2026</th><th>Kraken</th><th>OKX</th></tr></thead>
            <tbody>
              <tr><td><strong>Licencia</strong></td><td>Irlanda, vale en España</td><td>Malta, vale en España</td></tr>
              <tr><td><strong>Venta mínima</strong></td><td>100 PI (depósito mínimo, 20)</td><td>10 PI</td></tr>
              <tr><td><strong>Movido en un día, contra euros</strong></td><td>4.465 PI, unos 235 euros</td><td>132.563 PI, unos 7.015 euros</td></tr>
              <tr><td><strong><Termino slug="spread">Diferencia</Termino> entre comprar y vender</strong></td><td>2,8 %</td><td>0,5 %</td></tr>
              <tr><td><strong>Por vender 1.000 PI, sin comisión</strong></td><td>52,11 euros</td><td>52,94 euros</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Fíjate en la dirección que te da el <Termino slug="exchange">exchange</Termino>. Si empieza por M, no hace falta nada más. Si empieza por G, tienes que añadir el{" "}
            <Termino slug="memo">memo</Termino>, un número que identifica tu cuenta. Sin él, el ingreso puede perderse.
          </p>
          <p>
            <strong>Dónde no está.</strong> Ni Binance, ni Coinbase, ni Bybit, ni Bitvavo tenían PI al contado ese día. Binance hizo
            una votación en febrero de 2025, con un 86 % a favor, y no lo listó. Bit2Me enseña una página para comprarlo,
            pero no figura en la lista oficial de Pi: pregunta antes de enviarle nada.
          </p>
          <h3 className="gbc-sub">Qué ve Hacienda</h3>
          <p>
            Hay una respuesta oficial sobre un caso muy parecido. La consulta V5017-26, de junio de 2026, trata de una app
            de móvil que daba criptomonedas por entrar cada día y ver un anuncio. No nombra a Pi, y aquella moneda aún no
            cotizaba. Su criterio es este:
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Lo que haces</th><th>Lo que ve Hacienda</th></tr></thead>
            <tbody>
              <tr><td><strong>Recibes PI sin pagar nada</strong></td><td>No es un negocio. Es una <Termino slug="ganancia-patrimonial">ganancia patrimonial</Termino> por su valor en euros ese día, si se puede determinar, y va a la <Termino slug="base-general">base general</Termino></td></tr>
              <tr><td><strong>Vendes PI por euros</strong></td><td>Ganancia o pérdida: el precio de venta menos el valor que declaraste al recibirlo. Va a la <Termino slug="base-del-ahorro">base del ahorro</Termino>, con el método <Termino slug="fifo">FIFO</Termino></td></tr>
              <tr><td><strong>Cambias PI por otra moneda</strong></td><td>Una <Termino slug="permuta">permuta</Termino>: tributa como una venta</td></tr>
            </tbody>
          </table>
        </div>
        <GuiaNota>
          <div className="gbc-nota-titulo">La duda abierta: qué día se «recibe» un PI</div>
          <div className="gbc-nota-cuerpo">
            <p>Puede ser cuando migra, cuando pasan los 14 días o cuando vence el bloqueo. Tributos no lo ha resuelto para
            Pi. Y no es un detalle: 500 PI recibidos el día del máximo valían 1.420 euros, y hoy valen 26. Si migraste
            en 2025 con el precio alto, consúltalo con un asesor y guarda las fechas.</p>
          </div>
        </GuiaNota>
        <p className="gbc-fuente">
          Mercados y mínimos: API y páginas de ayuda de cada plataforma. Licencias: registro de la ESMA. Fiscalidad:
          consulta vinculante V5017-26, de 5 de junio de 2026. El método completo, en la guía de{" "}
          <Link href="/guias/fiscalidad-cripto-espana">fiscalidad de las criptomonedas en España</Link>.
        </p>
      </GuiaSeccion>

      {/* ── 8 ── */}
      <GuiaSeccion
        id="estafa"
        n={8}
        color="amarillo"
        rotulo="La pregunta de siempre"
        titulo="¿Es Pi Network una estafa? Los hechos a favor y en contra"
        enUnaLinea="Pi Network es una red real con una moneda que se vende, pero con el control en pocas manos y un precio que ha caído un 98 %."
      >
        <div className="gbc-body">
          <p>
            No vamos a poner una etiqueta. Ponemos lo que se puede comprobar, con quién lo dice, para que decidas tú.
          </p>
        </div>
        <div className="pi-balanza">
          <PanelDatos color="menta" rotulo="A favor" titulo="Lo que se puede comprobar">
            <ul className="pi-hechos">{A_FAVOR.map((x, i) => <li key={i}>{x}</li>)}</ul>
          </PanelDatos>
          <PanelDatos color="coral" rotulo="En contra" titulo="Lo que hace dudar">
            <ul className="pi-hechos">{EN_CONTRA.map((x, i) => <li key={i}>{x}</li>)}</ul>
          </PanelDatos>
        </div>
        <div className="gbc-body">
          <h3 className="gbc-sub">Lo que no significa el documento MiCA</h3>
          <p>
            Pi Network presentó en Malta el documento informativo que pide la norma europea, y figura en el registro de la ESMA,
            el supervisor europeo. En redes se cuenta como si Europa lo hubiera aprobado. No es así. El propio documento
            empieza diciendo que ninguna autoridad de la Unión lo ha aprobado.
          </p>
          <h3 className="gbc-sub">¿Es una pirámide?</h3>
          <p>
            En un <Termino slug="esquema-ponzi">esquema Ponzi</Termino>, el dinero de los nuevos paga a los antiguos. En
            Pi Network nadie pone dinero para minar, y la recompensa por invitar llega solo a un nivel. Pero sí hay un incentivo
            constante a traer gente, y la policía de Vietnam dijo en 2023 que investigaba actividades en torno a Pi que se
            parecían a la venta multinivel.
          </p>
        </div>
        <p className="gbc-fuente">
          Operaciones: muestra propia de la cadena. Pleito: Moen contra SocialChain, tribunal del norte de California,
          15 de enero de 2026; el caso se cerró en mayo y el demandante ha recurrido. Bybit y la respuesta de Pi:
          Cointelegraph, febrero de 2025. Vietnam: VietNamNet y VnExpress. Documento europeo: PiBit, octubre de 2025.
        </p>
      </GuiaSeccion>

      {/* ── 9 ── */}
      <GuiaSeccion
        id="riesgos"
        n={9}
        color="coral"
        rotulo="Lo que puede salir mal"
        titulo="Los riesgos de Pi Network"
        enUnaLinea="El precio ha caído un 98,1 %, vienen miles de millones de PI por liberar, manda un grupo pequeño y tus puntos pueden no llegar nunca."
      >
        <div className="gbc-body">
          <ul>
            <li><strong>El precio.</strong> Quien compró en el máximo tiene hoy menos de 2 euros de cada 100. Marcó su mínimo hace tres semanas.</li>
            <li><strong>La oferta que viene.</strong> 2.386 millones de PI se liberan en un año, y quedan 48.649 millones por repartir a quien mina.</li>
            <li><strong>El control.</strong> Siete validadores, 62 de cada 100 monedas en direcciones del proyecto y unas condiciones que el equipo puede cambiar.</li>
            <li><strong>Que tus puntos se queden en puntos.</strong> Pi puede anular el saldo de la app si no pasas la verificación o si cree que has incumplido sus normas.</li>
            <li><strong>Vender con prisa en un mercado pequeño.</strong> Contra euros se mueven unos miles al día. Una venta grande baja el precio; una <Termino slug="orden-limitada">orden limitada</Termino> evita el susto.</li>
            <li><strong>Tus datos.</strong> Una cara o una palma filtradas no se pueden cambiar como una contraseña.</li>
            <li><strong>Los que se aprovechan.</strong> Apps falsas, compradores de cuentas y grupos que prometen precios imposibles. Vender tu cuenta es entregar tu identidad verificada.</li>
          </ul>
        </div>
        <p className="gbc-fuente">Precio: CoinGecko. Oferta y direcciones: explorador oficial, API de la cadena y Peekzero. Anulación del saldo: condiciones de uso de Pi. Todo, del 27 de diciembre de 2026.</p>
        <DisclaimerRiesgo variante="general" />
      </GuiaSeccion>

      {/* ── 10 ── */}
      <GuiaSeccion
        id="preguntas"
        n={10}
        color="cielo"
        rotulo="Dudas sueltas"
        titulo="Preguntas frecuentes sobre Pi Network"
      >
        <div className="gbc-body pi-preguntas">
          <h3>¿Cuánto valen 1.000 Pi?</h3>
          <p>Si están migrados y libres, unos 53 euros el 27 de diciembre de 2026, menos la comisión. Si siguen en la app, hoy no se pueden vender.</p>
          <h3>¿Se puede vender Pi en España?</h3>
          <p>Sí. Kraken y OKX lo cambian por euros y tienen licencia europea. Antes hay que verificarse, migrar y esperar 14 días.</p>
          <h3>¿Por qué no me deja vender mis Pi?</h3>
          <p>Casi siempre es una de tres: siguen en la app sin migrar, están bloqueados por el plazo que elegiste, o faltan por reclamar en la cartera.</p>
          <h3>¿Puedo quitar el bloqueo antes de tiempo?</h3>
          <p>No. Una vez confirmado es irreversible, según la documentación de Pi. Quien se ofrezca a desbloquearlos por dinero te quiere engañar.</p>
          <h3>¿He perdido lo que miné hace años?</h3>
          <p>Si no migraste antes del 14 de marzo de 2025 por algo que dependía de ti, lo más probable es que sí, salvo los últimos seis meses. Míralo en tu lista de comprobación.</p>
          <h3>¿Está Pi Network en Binance?</h3>
          <p>No. El 27 de diciembre de 2026 no tenía ningún mercado de PI al contado. En 2025 preguntó a sus usuarios si lo querían, y no lo listó.</p>
          <h3>¿Merece la pena seguir minando en Pi Network?</h3>
          <p>Con la tarifa de abril de 2026 y el precio de hoy, un año entero da entre uno y dos euros. El coste real son tus datos, si llegas a verificarte.</p>
        </div>
      </GuiaSeccion>

      {/* ── Anuncio final ── */}
      <GuiaAnuncio producto="curso-seguridad" estado={d.estado} />

      {/* ── QUIZ ── */}
      <section id="quiz" className="gbc-section">
        <div className="gbc-gc">
          <h2 className="sr-only">Comprueba lo que sabes de Pi Network</h2>
          {d.isRegistered ? <GuidePiQuiz /> : <GuideQuizCuenta slug={SLUG} />}
        </div>
      </section>

      <GuiaFinal slug={SLUG}>
        <GuideInteractions {...d.interacciones} />
      </GuiaFinal>

      <Footer />
    </div>
  );
}
