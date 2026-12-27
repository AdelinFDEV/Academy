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
import GuideVeniceCalculadora from "./GuideVeniceCalculadora";
import GuideVeniceQuiz from "./GuideVeniceQuiz";
import "./venice.css";

/**
 * Guía «Qué es Venice (VVV)» (27-12-2026).
 * Consulta objetivo: «qué es venice ai». Quien la busca quiere saber si el chat
 * es gratis, si es seguro y si es privado de verdad; el token va después.
 *
 * Lo que tiene y las demás no: cuánto VVV se crea y cuánto se quema, leído en
 * la cadena; lo que promete cada modo de privacidad separado de lo que se puede
 * comprobar, con la prueba de noviembre de 2026; y una calculadora que compara
 * bloquear VVV con pagar la suscripción.
 *
 * LO QUE CADUCA, y de dónde sale (todo leído el 27-12-2026; el detalle, en
 * informes/guia-venice-hoja-de-datos.md):
 *  · Emisión, quema, staking, DIEM y permisos: contratos en Base.
 *  · Precio, puesto y máximo: CoinGecko. Caídas en dólares: Coinbase.
 *  · Planes: venice.ai/pricing. Modos y proveedores: venice.ai/privacy y
 *    venice.ai/subprocessors.
 *  · Recortes anunciados para el 5 de enero, 5 de febrero y 5 de marzo de 2027:
 *    hay que comprobar en la cadena si se han aplicado.
 * Al revisarla se cambian también las constantes de GuideVeniceCalculadora y el
 * quiz.
 */
export const metadata = metadatosGuia("venice", {
  alternates: { canonical: "/guias/venice" },
  title: "Qué es Venice AI (VVV): privacidad y precios",
  description:
    "Qué es Venice AI, el chat que promete no guardar tus conversaciones: qué se puede comprobar, cuánto cuesta y qué te da bloquear su token VVV, con calculadora.",
  openGraph: {
    title: "Qué es Venice AI (VVV): qué promete, qué se puede comprobar y qué da su token",
    description:
      "Los cuatro modos de privacidad, la prueba de noviembre de 2026, los precios y las cuentas del token VVV leídas en la cadena. Con calculadora y quiz.",
    type: "article",
  },
});

const SLUG = "venice";

const SECCIONES = [
  { id: "que-es", label: "Qué es" },
  { id: "privacidad", label: "¿Es privado?" },
  { id: "prueba", label: "La prueba de noviembre" },
  { id: "precios", label: "Precios" },
  { id: "token", label: "VVV y DIEM" },
  { id: "emision", label: "Emisión y quema" },
  { id: "staking", label: "¿Compensa el staking?" },
  { id: "espana", label: "Desde España" },
  { id: "riesgos", label: "Riesgos" },
  { id: "preguntas", label: "Preguntas" },
  { id: "quiz", label: "Quiz" },
];

const MODOS = [
  {
    nombre: "Anónimo",
    para: "GPT, Claude o Gemini",
    texto: "Venice oculta quién eres, pero el proveedor lee tu mensaje y puede guardarlo según sus propias normas.",
    fias: "Te fías de Venice y del proveedor",
  },
  {
    nombre: "Privado",
    para: "Modelos abiertos. Es el de serie",
    texto: "El mensaje llega a máquinas de Venice o de socios que se comprometen por contrato a no guardarlo.",
    fias: "Te fías de un contrato",
  },
  {
    nombre: "TEE",
    para: "Con cuenta de pago",
    texto: "El modelo corre en una zona aislada del chip, que emite una prueba comprobable. El mensaje pasa antes por Venice.",
    fias: "Compruebas el chip, no el camino",
  },
  {
    nombre: "E2EE",
    para: "Con cuenta de pago",
    texto: "El mensaje sale cifrado de tu dispositivo y solo se abre dentro del chip aislado. Sin búsqueda web ni memoria.",
    fias: "Es el que menos confianza pide",
  },
];

/** Leído en el contrato de VVV en Base. `ancho`: cifra / creados × 100. */
const BALANZA = [
  { nombre: "Creados", periodo: "En un año", cifra: "4.262.436", ancho: 100 },
  { nombre: "Quemados", periodo: "En un año", cifra: "442.792", ancho: 10.4 },
  { nombre: "Creados", periodo: "En 30 días", cifra: "164.382", ancho: 100 },
  { nombre: "Quemados", periodo: "En 30 días", cifra: "63.544", ancho: 38.7 },
];

export default async function VenicePage() {
  const d = await datosDeGuia(SLUG);

  return (
    <div className="gbc-wrap">
      <GuideBreadcrumbJsonLd slug={SLUG} />
      <SiteNav {...d.nav} />

      <header className="gbc-hero">
        <h1 className="gbc-hero-title">
          Qué es Venice AI y su token VVV:<br />
          <span className="gbc-hero-gold">la IA que promete no guardar tus chats</span>
        </h1>
        <p className="gbc-respuesta">
          <strong>Venice AI es un chat de inteligencia artificial, parecido a ChatGPT, que promete no guardar tus
          conversaciones.</strong> Tiene una versión gratuita y planes desde 18 dólares al mes. VVV es su criptomoneda:
          bloquear 100 VVV, unos 3.000 euros, incluye el plan Pro. Su privacidad depende del modo que elijas, y una
          parte no se puede comprobar desde fuera.
        </p>
        <p className="gbc-revisado">Revisada el <strong>27 de diciembre de 2026</strong> · Datos del token leídos ese día en la propia cadena</p>
      </header>

      <GuiaIndice slug={SLUG} secciones={SECCIONES} />

      {/* ── 1 ── */}
      <GuiaSeccion
        id="que-es"
        n={1}
        color="cielo"
        rotulo="Lo básico"
        titulo="Qué es Venice AI y quién está detrás"
        enUnaLinea="Venice es una empresa que revende y aloja modelos de IA con la privacidad como reclamo; VVV es su token, no una acción de la empresa."
      >
        <div className="gbc-body">
          <p>
            Si te preguntas qué es Venice AI, piensa en una sola web con más de 200 modelos de inteligencia artificial.
            Escribe textos, crea imágenes, vídeo y música, y tiene una conexión para programadores, la API. Unos modelos
            son abiertos y otros son de OpenAI, Anthropic o Google. Puedes probarlo sin registrarte.
          </p>
          <p>
            Lo que vende es la forma de tratarte. Dice que tu historial se queda en tu dispositivo y que no guarda lo que
            escribes. También ofrece modelos «sin censura», que rechazan menos peticiones que los habituales.
          </p>
          <h3 className="gbc-sub">Quién es Erik Voorhees</h3>
          <p>
            Venice salió en mayo de 2024. Su fundador y director es Erik Voorhees, conocido por crear ShapeShift, una web
            para cambiar criptomonedas sin registro. Ha chocado dos veces con el regulador de la bolsa de Estados Unidos,
            la SEC. En 2014 pagó más de 50.000 dólares por vender participaciones de dos proyectos sin registrarlas. En
            2024, ShapeShift pagó 275.000 por operar como intermediario sin registrarse. En los dos casos cerraron el asunto sin admitir ni
            negar los hechos.
          </p>
          <p>
            En julio de 2026, Venice recibió 65 millones de dólares de inversores, con Dragonfly a la cabeza, y se valoró
            en 1.000 millones. Dijo tener 3,5 millones de usuarios registrados. En agosto, Voorhees habló de ingresos de
            más de 100 millones al año, calculados a partir del ritmo de ese momento.{" "}
            <strong>No hemos encontrado cuentas auditadas que lo confirmen.</strong>
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>El token VVV en cifras</th><th>27 de diciembre de 2026</th></tr></thead>
            <tbody>
              <tr><td><strong>Precio de 1 VVV</strong></td><td>30,04 euros (32,21 dólares)</td></tr>
              <tr><td><strong><Termino slug="market-cap">Capitalización</Termino></strong></td><td>Unos 1.497 millones de euros, puesto 48</td></tr>
              <tr><td><strong><Termino slug="ath">Máximo histórico</Termino></strong></td><td>En euros, 32,25 el 24 de diciembre de 2026. En dólares, 34,53 el 21 de septiembre</td></tr>
              <tr><td><strong>VVV en circulación</strong></td><td>49,8 millones, de 81,4 que existen. No hay tope</td></tr>
            </tbody>
          </table>
        </div>
        <GuiaNota>
          <div className="gbc-nota-titulo">El récord de Nochebuena solo existe en euros</div>
          <div className="gbc-nota-cuerpo">
            <p>En dólares, VVV no ha superado su precio de septiembre. La diferencia está en el cambio entre las dos
            monedas, no en el token.</p>
          </div>
        </GuiaNota>
        <p className="gbc-fuente">
          Precio y máximos: CoinGecko. Ronda y usuarios: blog de Venice, 1 de julio de 2026. Sanciones: SEC, junio de 2014
          y marzo de 2024.
        </p>
      </GuiaSeccion>

      {/* ── 2 ── */}
      <GuiaSeccion
        id="privacidad"
        n={2}
        color="lila"
        rotulo="La gran promesa"
        titulo="¿Es seguro Venice AI? Sus cuatro modos de privacidad"
        enUnaLinea="Venice tiene cuatro modos: en dos te fías de su palabra o de un contrato, y en los dos de pago hay una prueba técnica que se puede comprobar."
      >
        <div className="gbc-body">
          <p>
            Depende del modo. Venice no tiene una privacidad, sino cuatro, y cada modelo indica cuál usa.{" "}
            <strong>La misma pregunta puede quedar cifrada o acabar leída por Google</strong>, según el modelo que elijas.
          </p>
        </div>
        <PanelDatos color="lila" rotulo="Los cuatro modos" titulo="De quién te fías en cada uno">
          <ul className="vvv-modos gbc-pasteles">
            {MODOS.map((m) => (
              <li key={m.nombre}>
                <h3>{m.nombre}</h3>
                <small>{m.para}</small>
                <p>{m.texto}</p>
                <b>{m.fias}</b>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <GuiaCaptura archivo="/capturas/venice/privacidad-cuatro-modos.webp">
          El propio Venice lo reconoce en el modo Anónimo: puede ver tu mensaje mientras pasa por sus servidores, y después
          mandan las normas del proveedor.
        </GuiaCaptura>
        <div className="gbc-body">
          <h3 className="gbc-sub">Lo que Venice sí recoge</h3>
          <p>
            No guardar tus mensajes no es no saber nada de ti. Su política de privacidad incluye la dirección IP, el
            dispositivo, la actividad en la web, el correo y, si la conectas, tu <Termino slug="wallet">cartera</Termino>.
            Usa herramientas de medición de terceros y puede entregar datos si un juez lo ordena. Los vídeos y audios que
            generas se guardan un tiempo, hasta que los descargas.
          </p>
          <h3 className="gbc-sub">Lo que no se puede comprobar desde fuera</h3>
          <ul>
            <li><strong>Que no se guarda nada.</strong> En los modos Anónimo y Privado es una promesa. Nadie de fuera ve los servidores.</li>
            <li><strong>Que los socios cumplen.</strong> El compromiso de no guardar está en contratos que no son públicos.</li>
            <li><strong>Que lo haya revisado un tercero.</strong> No hemos encontrado una auditoría independiente de toda su privacidad.</li>
          </ul>
          <p>
            En los modos <Termino slug="entorno-de-ejecucion-de-confianza">TEE</Termino> y E2EE sí hay algo que mirar: el chip firma una prueba de qué programa está ejecutando. No
            es una garantía total: en 2025 unos investigadores lograron falsificarla, con acceso físico a la máquina. Los
            ponen dos socios, Phala y la rama de IA de <Link href="/guias/near">NEAR</Link>. Si vas a contar algo delicado,
            usa E2EE. Y si no hace falta que salga tu nombre, no lo escribas.
          </p>
        </div>
        <p className="gbc-fuente">
          Modos: venice.ai/privacy y documentación de la API. Datos que recoge: política de privacidad de Venice. Todo leído
          el 27 de diciembre de 2026.
        </p>
      </GuiaSeccion>

      {/* ── 3 ── */}
      <GuiaSeccion
        id="prueba"
        n={3}
        color="amarillo"
        rotulo="Lo que pasó en 2026"
        titulo="¿Es Venice AI realmente privado? La prueba de noviembre"
        enUnaLinea="Una prueba pública apuntó a que muchos modelos «privados» se ejecutaban en otras empresas; Venice cambió el texto y dice que ninguna guarda nada."
      >
        <div className="gbc-body">
          <p>
            La documentación de Venice describía sus modelos privados como modelos abiertos «alojados por nosotros». El 21
            de noviembre de 2026, un programador publicó una prueba sencilla. Envió imágenes distintas a cada modelo y
            apuntó qué empresa las descargaba.
          </p>
          <p>
            <strong>De los 18 modelos probados, 14 se ejecutaban en otras empresas</strong>: Baseten, DeepInfra, Fireworks o
            Parasail. El código y los resultados son públicos, así que cualquiera puede repetirla. Hay que decir también que
            su autor reconoció que apostaba por la caída de VVV: ganaba dinero si bajaba.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/venice/sonda-ktibow.webp">
          El resultado, modelo por modelo. La columna central dice qué empresa ejecutó la petición enviada a Venice.
        </GuiaCaptura>
        <div className="gbc-body">
          <p>
            Voorhees respondió que «privado» siempre ha significado no guardar nada, tanto en sus máquinas como en las de
            sus socios, y admitió que el texto debía actualizarse. Ahora habla de «retención cero, garantizada por
            contrato». La prueba enseña <strong>dónde</strong> se procesa el mensaje. No demuestra que alguien lo guardara.
          </p>
          <p>
            Hubo más acusaciones, sobre cifrado y sobre modelos cambiados por otros. No las ha confirmado ningún auditor ni
            regulador que hayamos encontrado. El 26 de noviembre, VVV pasó de 30,65 a 25,76 dólares en menos de tres horas.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/venice/proveedores-venice.webp">
          Venice publica hoy la lista: 26 empresas que ejecutan sus modelos. Trece se comprometen a no guardar datos (ZDR) y
          otras trece solo reciben el mensaje sin tu identidad.
        </GuiaCaptura>
        <p className="gbc-fuente">
          Prueba: repositorio público «venetian-recursion» en GitHub, 21 de noviembre de 2026. Respuesta de Voorhees: X, 26 de
          noviembre, recogida por la prensa. Precio: Coinbase.
        </p>
      </GuiaSeccion>

      {/* ── Anuncio de media guía ── */}
      <GuiaAnuncio producto="portfolio" variante="compacto" estado={d.estado} />

      {/* ── 4 ── */}
      <GuiaSeccion
        id="precios"
        n={4}
        color="menta"
        rotulo="Cuánto cuesta"
        titulo="¿Venice AI es gratis? Planes y precios"
        enUnaLinea="Hay un plan gratuito con 10 mensajes al día; el Pro cuesta 18 dólares al mes o 180 al año, y no hace falta tener VVV para usarlo."
      >
        <div className="gbc-body">
          <p>
            Sí, con límites. El plan gratuito da 10 mensajes de texto y 15 imágenes al día. Los de pago añaden créditos para
            vídeo, música y los modelos más caros: 100 créditos equivalen a un dólar.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Plan</th><th>Precio al mes</th><th>Qué incluye</th></tr></thead>
            <tbody>
              <tr><td><strong>Gratis</strong></td><td>0 $</td><td>10 textos y 15 imágenes al día, con modelos básicos</td></tr>
              <tr><td><strong>Pro</strong></td><td>18 $ (180 $ al año)</td><td>Texto sin límite, 1.000 imágenes al día, modos TEE y E2EE, y 100 créditos al mes</td></tr>
              <tr><td><strong>Pro Plus</strong></td><td>68 $</td><td>Lo del Pro y 7.500 créditos, 75 $ de uso</td></tr>
              <tr><td><strong>Max</strong></td><td>200 $</td><td>Lo del Pro Plus y 22.500 créditos, 225 $ de uso</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body">
          <p>
            <strong>Para usar Venice no necesitas criptomonedas.</strong> Se paga como cualquier otra suscripción. El token
            es otra forma de pagar, y las cuentas están más abajo.
          </p>
          <h3 className="gbc-sub">Con quién compite</h3>
          <p>
            Por un lado, con ChatGPT, Claude y Gemini, que además son proveedores suyos. Por otro, con chats que también
            presumen de privacidad, como Lumo. Lo hace Proton, tiene versión gratuita y su código es público. Para
            programadores, la alternativa son servicios como OpenRouter, que también reparten peticiones entre empresas.
          </p>
        </div>
        <p className="gbc-fuente">Precios: venice.ai/pricing, 27 de diciembre de 2026. La página no aclara si llevan IVA. Lumo: web de Proton, mismo día.</p>
      </GuiaSeccion>

      {/* ── 5 ── */}
      <GuiaSeccion
        id="token"
        n={5}
        color="lila"
        rotulo="Las dos monedas"
        titulo="Qué es el token VVV y para qué sirve DIEM"
        enUnaLinea="VVV se bloquea para tener el plan Pro y cobrar VVV nuevos; DIEM se crea bloqueando VVV y da un dólar de uso al día."
      >
        <div className="gbc-body">
          <p>
            VVV es un token de <Termino slug="erc-20">tipo ERC-20</Termino> que vive en Base, la{" "}
            <Termino slug="capa-2">capa 2</Termino> de Coinbase. No es una parte de Venice: no da derecho a beneficios ni a
            votar. Sirve para tres cosas:
          </p>
          <ul>
            <li><strong>Tener el plan Pro.</strong> Con 100 VVV en <Termino slug="staking">staking</Termino> no pagas la cuota. Venice se reserva retirar esta ventaja.</li>
            <li><strong>Cobrar VVV nuevos.</strong> Quien lo bloquea se reparte los tokens que se crean cada día.</li>
            <li><strong>Crear DIEM.</strong> Es la segunda moneda de Venice, y lleva activa desde agosto de 2025.</li>
          </ul>
          <h3 className="gbc-sub">DIEM: un dólar de IA al día</h3>
          <p>
            Cada DIEM en staking da un dólar diario para usar la <Termino slug="inferencia">inferencia</Termino> de Venice por
            su API. Se renueva cada día y lo que no gastas se pierde. Hoy hacen falta 500 VVV bloqueados para crear uno:{" "}
            <strong>unos 15.000 euros por un dólar al día.</strong>
          </p>
          <p>
            También se puede comprar hecho. El 27 de diciembre costaba unos 2.343 dólares. Gastando su dólar todos los días,
            sin fallar uno, tardarías <strong>más de seis años</strong> en recuperar lo pagado. Hay 37.563 DIEM.
          </p>
        </div>
        <GuiaNota color="coral">
          <div className="gbc-nota-titulo">La trampa de vender el DIEM que has creado</div>
          <div className="gbc-nota-cuerpo">
            <p>Para liberar tus VVV tienes que devolver los mismos DIEM que creaste. Si los vendiste, tendrás que
            recomprarlos al precio de ese día. DIEM ha cotizado entre 81 y 2.566 dólares.</p>
          </div>
        </GuiaNota>
        <div className="gbc-body">
          <h3 className="gbc-sub">En qué se diferencia de otras criptomonedas de IA</h3>
          <p>
            <Link href="/guias/bittensor">Bittensor</Link> paga a miles de participantes por aportar inteligencia
            artificial, y <Link href="/guias/render">Render</Link>, por prestar tarjetas gráficas. Venice no reparte el
            trabajo: es una empresa con un token. Si la empresa cierra, no queda una red que siga funcionando sola.
          </p>
        </div>
        <p className="gbc-fuente">
          Usos del token: venice.ai y su documentación. VVV por DIEM y DIEM emitidos: contratos en Base. Precio de DIEM:
          CoinGecko. Todo, 27 de diciembre de 2026.
        </p>
      </GuiaSeccion>

      {/* ── 6 ── */}
      <GuiaSeccion
        id="emision"
        n={6}
        color="amarillo"
        rotulo="Las cuentas del token"
        titulo="Cuántos VVV se crean y cuántos se queman"
        enUnaLinea="En el último año se crearon 9,6 veces más VVV de los que se quemaron; la distancia se acorta, pero la oferta sigue creciendo."
      >
        <div className="gbc-body">
          <p>
            Venice nació con 100 millones de VVV en enero de 2025. La mitad se destinó a un{" "}
            <Termino slug="airdrop">airdrop</Termino>, un 35 % a la empresa y su equipo, un 10 % a incentivos y un 5 % a dar
            liquidez. Desde entonces, el contrato crea tokens nuevos sin parar para pagar el staking.
          </p>
          <p>
            El ritmo ha bajado mucho: de 14 millones al año en el lanzamiento a <strong>2 millones desde octubre de
            2026</strong>. Según la prensa, Venice ha anunciado tres recortes más, hasta 1 millón en marzo de 2027. A 27 de
            diciembre, el contrato seguía en 2 millones.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/venice/recorte-emision-oficial.webp">
          El aviso del 5 de agosto de 2026: la emisión baja de 3 a 2 millones al año, y 5 de cada 100 dólares en créditos se
          usan para comprar y quemar VVV.
        </GuiaCaptura>
        <div className="gbc-body">
          <p>
            Al otro lado está la <Termino slug="quema-de-tokens">quema</Termino>. Venice destruye VVV por cada suscripción
            nueva y por cada compra de créditos. Su idea es que algún día se queme más de lo que se crea.{" "}
            <strong>Ese día no ha llegado:</strong>
          </p>
        </div>
        <PanelDatos color="cielo" rotulo="Leído en la cadena el 27 de diciembre de 2026" titulo="Se crea más de lo que se quema">
          <ul className="vvv-barras gbc-pasteles">
            {BALANZA.map((b) => (
              <li key={`${b.nombre}-${b.periodo}`}>
                <span className="vvv-barra-nombre">{b.nombre}<small>{b.periodo}</small></span>
                <span className="vvv-barra" aria-hidden="true"><i style={{ width: `${b.ancho}%` }} /></span>
                <strong>{b.cifra}</strong>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <div className="gbc-body">
          <p>
            En un año se crearon 9,6 veces más tokens de los que se destruyeron. En los últimos 30 días, 2,6 veces más. Si la
            quema siguiera como este mes, serían unos 773.000 al año. No bastaría ni con la emisión recortada a 1 millón.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/venice/quemas-venice.webp">
          El contador de Venice presume de 34 millones de VVV quemados. De ellos, 33,5 se destruyeron de una vez en marzo de
          2025, y casi todos eran del airdrop que nadie reclamó.
        </GuiaCaptura>
        <p className="gbc-fuente">
          Creados y quemados: contrato de VVV en Base, del 27 de diciembre de 2025 al 27 de diciembre de 2026. Reparto inicial:
          blog de Venice. Recortes de 2027: prensa, diciembre de 2026.
        </p>
      </GuiaSeccion>

      {/* ── 7 ── */}
      <GuiaSeccion
        id="staking"
        n={7}
        color="cielo"
        rotulo="Haz tus cuentas"
        titulo="¿Compensa hacer staking de VVV en vez de pagar?"
        enUnaLinea="Bloquear 100 VVV ahorra unos 168 euros al año de cuota, pero una caída del 11 % en el precio se lleva todo lo ganado en doce meses."
      >
        <div className="gbc-body">
          <p>
            Bloquear 100 VVV cuesta unos 3.004 euros y te ahorra una cuota de 180 dólares al año, unos 168 euros.{" "}
            <strong>Con ese dinero pagarías casi 18 años de plan Pro.</strong> A cambio, los VVV siguen siendo tuyos, y
            cobras alguno más.
          </p>
          <p>
            El reparto actual equivale a un 6,2 % al año, en VVV. Baja con cada recorte y con cada persona que se suma. Si
            bloqueas para crear DIEM, te quedas con el 80 % de eso. Y sale solo de tokens nuevos, no de lo que gana la
            empresa: a quien no hace staking, esa <Termino slug="dilucion">dilución</Termino> le resta.
          </p>
        </div>
        <Practica titulo="Bloquear VVV o pagar la suscripción">
          <GuideVeniceCalculadora />
        </Practica>
        <div className="gbc-body">
          <p>
            Con los datos de partida, 100 VVV dan en un año el plan Pro y unos 6 VVV. Suman cerca de 354 euros.{" "}
            <strong>Si VVV baja un 11 %, has perdido más de lo que has ganado.</strong> En 2026 ha caído más de un 50 % tres
            veces. Quien solo quiere usar la IA corre menos riesgo pagando la cuota.
          </p>
          <p>
            Para salir hay que esperar siete días. Durante ese tiempo no cobras ni puedes vender.
          </p>
        </div>
        <p className="gbc-fuente">
          Cálculo propio: 2 millones de VVV al año entre 32,32 millones en staking. Contrato de staking en Base, 27 de
          diciembre de 2026. Cambio usado: 1,072 dólares por euro.
        </p>
      </GuiaSeccion>

      {/* ── 8 ── */}
      <GuiaSeccion
        id="espana"
        n={8}
        color="menta"
        rotulo="Si vives en España"
        titulo="Venice y VVV desde España: comprar y declarar"
        enUnaLinea="VVV se compra con euros en Kraken, Bitvavo y Bit2Me; el staking tributa al cobrarlo y vender o cambiar, por la ganancia."
      >
        <div className="gbc-body">
          <p>
            <strong>Comprar.</strong> El 27 de diciembre de 2026 tenían VVV con euros tres{" "}
            <Termino slug="exchange">exchanges</Termino>: Kraken, Bitvavo y Bit2Me. Los tres están autorizados en Europa bajo{" "}
            <Termino slug="mica">MiCA</Termino>. Esa licencia vigila a la plataforma, no garantiza el token. Bitvavo cobra
            0,009 VVV por retirarlo, unos 27 céntimos, y solo lo envía por Base.
          </p>
          <p>
            <strong>Hacienda.</strong> Tener VVV guardado no tributa. Lo que cuenta es lo que haces con él:
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Lo que haces</th><th>Lo que ve Hacienda</th></tr></thead>
            <tbody>
              <tr><td><strong>Cobras el staking</strong></td><td><Termino slug="rendimiento-del-capital-mobiliario">Rendimiento del capital mobiliario</Termino>, por lo que valga ese día (consulta V1766-22)</td></tr>
              <tr><td><strong>Cambias VVV por DIEM en el mercado</strong></td><td>Una <Termino slug="permuta">permuta</Termino>: tributa como una venta</td></tr>
              <tr><td><strong>Vendes VVV por euros</strong></td><td><Termino slug="ganancia-patrimonial">Ganancia o pérdida</Termino>, con el método <Termino slug="fifo">FIFO</Termino></td></tr>
              <tr><td><strong>Creas DIEM bloqueando VVV</strong></td><td>No hemos encontrado un criterio publicado. Guarda fecha y valor, y pregunta a un asesor</td></tr>
            </tbody>
          </table>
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
        titulo="Los riesgos de Venice y del token VVV"
        enUnaLinea="VVV está cerca de su máximo, ya cayó un 96 % tras salir, y una sola empresa controla las reglas, la emisión y buena parte de los tokens."
      >
        <div className="gbc-body">
          <ul>
            <li><strong>El precio, cerca de su máximo.</strong> Ya pasó una vez: el 28 de enero de 2025, el día que salió, llegó a 23,51 dólares. Diez meses después valía 0,92, <strong>un 96 % menos</strong>.</li>
            <li><strong>Las caídas de 2026.</strong> Perdió un 58 % entre enero y febrero, un 54 % entre junio y julio, y un 52 % entre septiembre y noviembre. Su <Termino slug="volatilidad">volatilidad</Termino> es enorme.</li>
            <li><strong>Las reglas las pone la empresa.</strong> El contrato de staking <Termino slug="contrato-actualizable">se puede cambiar</Termino> con 4 firmas de 6. Con ellas también se sube la emisión, sin tope ni espera previa.</li>
            <li><strong>Mucho en pocas manos.</strong> La <Termino slug="multifirma">cartera de la empresa</Termino> tiene 21,8 millones de VVV, el 27 % de los que existen. Voorhees habla de más de 30 millones en total.</li>
            <li><strong>Los inversores aún no pueden vender.</strong> Recibieron 1,5 millones de VVV y el derecho a comprar otros 5 millones a un precio fijado. Están bloqueados un año y se liberan en los tres siguientes.</li>
            <li><strong>La ventaja se puede acabar.</strong> Venice decide cuántos VVV pide por el plan Pro, y puede dejar de ofrecerlo.</li>
            <li><strong>La privacidad es su producto.</strong> Un fallo grave dañaría a la vez a tus datos, a la empresa y al token.</li>
          </ul>
          <p>
            Venice dice que la firma Trust Security hizo una{" "}
            <Termino slug="auditoria-de-seguridad">auditoría</Termino> de su token. No hemos podido abrir el informe, así que no
            sabemos qué revisó ni si incluye DIEM, que llegó siete meses después.
          </p>
        </div>
        <p className="gbc-fuente">
          Precios: Coinbase, en dólares. Permisos y saldos: contratos en Base, 27 de diciembre de 2026. Inversores: Erik
          Voorhees, recogido por The Block en julio de 2026. Auditoría: ficha del token publicada por Venice.
        </p>
        <DisclaimerRiesgo variante="general" />
      </GuiaSeccion>

      {/* ── 10 ── */}
      <GuiaSeccion
        id="preguntas"
        n={10}
        color="lila"
        rotulo="Dudas sueltas"
        titulo="Preguntas frecuentes sobre Venice AI"
      >
        <div className="gbc-body vvv-preguntas">
          <h3>¿Venice AI es gratis?</h3>
          <p>Tiene un plan gratuito con 10 mensajes y 15 imágenes al día. El Pro cuesta 18 dólares al mes.</p>
          <h3>¿Es seguro usar Venice AI?</h3>
          <p>Para preguntas corrientes, expone menos que un chat que guarda tu historial en sus servidores. Para algo delicado, usa el modo E2EE: en el resto dependes de su palabra o de un contrato.</p>
          <h3>¿Venice AI no tiene censura?</h3>
          <p>Ofrece modelos que rechazan menos peticiones. Eso no cambia la ley: lo que es ilegal hacer con una respuesta sigue siéndolo. Y un modelo que no se niega también se equivoca.</p>
          <h3>¿Necesito VVV para usar Venice?</h3>
          <p>No. Puedes usarlo gratis o pagar una suscripción normal. VVV es otra vía, con el riesgo de su precio.</p>
          <h3>¿Qué diferencia hay entre VVV y DIEM?</h3>
          <p>VVV se bloquea para tener el plan Pro y cobrar VVV nuevos. DIEM se crea a partir de VVV, y cada uno da un dólar al día para usar la API.</p>
          <h3>¿Cuántos VVV habrá?</h3>
          <p>No hay un máximo. El 27 de diciembre de 2026 existían 81,4 millones, y se creaban 2 millones al año.</p>
        </div>
      </GuiaSeccion>

      {/* ── Anuncio final ── */}
      <GuiaAnuncio producto="cursos" estado={d.estado} />

      {/* ── QUIZ ── */}
      <section id="quiz" className="gbc-section">
        <div className="gbc-gc">
          <h2 className="sr-only">Comprueba lo que sabes de Venice</h2>
          {d.isRegistered ? <GuideVeniceQuiz /> : <GuideQuizCuenta slug={SLUG} />}
        </div>
      </section>

      <GuiaFinal slug={SLUG}>
        <GuideInteractions {...d.interacciones} />
      </GuiaFinal>

      <Footer />
    </div>
  );
}
