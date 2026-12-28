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
import GuiaSeccion from "@/components/guias/GuiaSeccion";
import GuiaCaptura from "@/components/guias/GuiaCaptura";
import GuiaNota from "@/components/guias/GuiaNota";
import { datosDeGuia } from "@/lib/guiaDatos";
import GuideOrbScanner from "./GuideOrbScanner";
import GuideWorldTokenomics from "./GuideWorldTokenomics";
import GuideWorldQuiz from "./GuideWorldQuiz";
import "./worldcoin.css";

/**
 * Guía «Qué es Worldcoin». Revisada a fondo el 28-12-2026. Consulta objetivo: «qué es worldcoin».
 *
 * Lo que tiene y las demás no: que el reparto de WLD se cerró a gente nueva el
 * 1-6-2026, qué dice cada decisión sobre España y qué red usar al retirar.
 *
 * LO QUE CADUCA, y de dónde sale cada cifra (todo leído el 28-12-2026; el
 * detalle, en informes/guia-worldcoin-hoja-de-datos.md):
 *  · Personas verificadas: contador de world.org/es-es. Sube cada día.
 *  · Fin del reparto, retiradas, Earn, recuperar y borrar la cuenta: centro de
 *    ayuda de World. Cambian los menús y los nombres de las aplicaciones.
 *  · España: aepd.es y poderjudicial.es; la sentencia del 30-6-2026, por
 *    despachos y prensa jurídica. Mirar si han vuelto o si hay recurso.
 *  · Baviera: resolución publicada por el EDPB. Está recurrida.
 *  · Reparto y calendario de WLD: documento oficial (versión 24-3-2026) y blog
 *    de World del 10-4-2026. El ritmo vuelve a bajar en julio de 2028 y 2029.
 *  · Precio, puesto, máximo y oferta: CoinGecko, en euros.
 *  · Mercados y red de depósito: API de Kraken y Bitvavo.
 * Al revisarla se cambian también el quiz, el dónut y el simulador.
 */
export const metadata = metadatosGuia("worldcoin", {
  alternates: { canonical: "/guias/worldcoin" },
  title: "Qué es Worldcoin (World) y qué pasa en España",
  description:
    "Qué es Worldcoin, hoy World: qué hace con tu iris, si ha vuelto a España, por qué ya no paga a gente nueva y cómo retirar tu dinero o borrar tus datos.",
  openGraph: {
    title: "Qué es Worldcoin (World) y qué pasa en España",
    description:
      "Qué pasa con tu iris, si sigue pagando, cómo sacar los WLD a euros y qué han decidido la AEPD y los tribunales. Con simulador y quiz.",
    type: "article",
  },
});

const SLUG = "worldcoin";

const SECCIONES = [
  { id: "origen", label: "Qué es" },
  { id: "como-funciona", label: "Tu iris" },
  { id: "espana", label: "En España" },
  { id: "estado-actual", label: "Cuánto paga" },
  { id: "retirar", label: "Retirar dinero" },
  { id: "casos-de-uso", label: "Para qué sirve" },
  { id: "tokenomics", label: "Cuántos WLD hay" },
  { id: "precio", label: "Por qué baja" },
  { id: "controversias", label: "¿Es fiable?" },
  { id: "preguntas", label: "Preguntas" },
  { id: "quiz", label: "Quiz" },
];

export default async function WorldcoinPage() {
  const d = await datosDeGuia(SLUG);

  return (
    <div className="gbc-wrap">
      <GuideBreadcrumbJsonLd slug={SLUG} />
      <SiteNav {...d.nav} />

      <header className="gbc-hero">
        <h1 className="gbc-hero-title">
          Qué es Worldcoin<br />
          <span className="gbc-hero-gold">y qué pasa con él en España</span>
        </h1>
        <p className="gbc-respuesta">
          <strong>Worldcoin es un proyecto que escanea tu iris para demostrar que eres una persona y no un bot. Desde 2024
          se llama World, y su criptomoneda es WLD.</strong>{" "}
          En España no escanea a nadie desde marzo de 2024. Y desde el 1 de junio de 2026 ya no regala WLD a quien se
          verifica por primera vez, en ningún país.
        </p>
        <p className="gbc-revisado">Revisada el <strong>28 de diciembre de 2026</strong> · Datos leídos en World, la AEPD y las webs oficiales ese día</p>
      </header>

      <GuiaIndice slug={SLUG} secciones={SECCIONES} />

      {/* ── 1 ── */}
      <GuiaSeccion
        id="origen"
        n={1}
        color="cielo"
        rotulo="Lo básico"
        titulo="Qué es Worldcoin, por qué ahora se llama World y de quién es"
        enUnaLinea="World es una red para demostrar que eres humano; la creó una empresa de Sam Altman y Alex Blania, y no pertenece a OpenAI."
      >
        <div className="gbc-body">
          <p>
            La idea nace de un problema: la inteligencia artificial ya escribe, habla y pone cara como una persona. ¿Cómo
            sabes que hay alguien de verdad al otro lado? La respuesta de World es mirarte el ojo una vez y darte un
            carné digital que dice «esta es una persona, y solo tiene un carné».
          </p>
          <p>Son varias piezas, y conviene no mezclarlas:</p>
          <ul>
            <li><strong>World ID</strong> es ese carné. Se guarda en tu móvil.</li>
            <li><strong>El Orb</strong> es la esfera con cámaras que te mira el iris y la cara.</li>
            <li><strong>Worldcoin (WLD)</strong> es la criptomoneda.</li>
            <li><strong>World Money</strong> es la aplicación del dinero. Antes se llamaba World App.</li>
            <li><strong>World Chain</strong> es su red, una <Termino slug="capa-2">capa 2</Termino> de <Link href="/guias/ethereum">Ethereum</Link>.</li>
          </ul>
          <p>
            El 17 de octubre de 2024 el proyecto pasó de llamarse Worldcoin a World. La moneda conservó el nombre.
          </p>
          <h3 className="gbc-sub">¿Worldcoin es de Sam Altman o de OpenAI?</h3>
          <p>
            De Altman, en parte; de OpenAI, no. Detrás está <strong>Tools for Humanity</strong>, una empresa fundada en 2019 por
            Sam Altman, Alex Blania y Max Novendstern. Blania la dirige y Altman preside. OpenAI, la empresa de ChatGPT, es
            otra compañía, que también dirige Altman.
          </p>
          <p>
            El protocolo lo tutela World Foundation, una fundación registrada en las islas Caimán. Encarga el trabajo a
            Tools for Humanity.
          </p>
          <p>
            Al lanzar la moneda, en julio de 2023, los dos fundadores escribieron que el proyecto podría «mostrar con el
            tiempo un posible camino hacia una renta básica financiada por la IA». Lo decían como una posibilidad, no como una promesa.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>World en cifras</th><th>28 de diciembre de 2026</th></tr></thead>
            <tbody>
              <tr><td><strong>Personas verificadas</strong></td><td>18,2 millones, según su web</td></tr>
              <tr><td><strong>Precio de 1 WLD</strong></td><td>0,22 euros</td></tr>
              <tr><td><strong><Termino slug="market-cap">Capitalización</Termino></strong></td><td>868 millones de euros, puesto 66</td></tr>
              <tr><td><strong><Termino slug="ath">Máximo histórico</Termino></strong></td><td>10,73 euros, el 9 de marzo de 2024: hoy está <strong>un 98 %</strong> por debajo</td></tr>
              <tr><td><strong>WLD <Termino slug="oferta-circulante">en circulación</Termino></strong></td><td>3.858 millones, de 10.000 millones</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">Personas verificadas y empresa: world.org. Precio, puesto, máximo y monedas: CoinGecko, en euros. Cita: carta de los fundadores en world.org, traducida por nosotros.</p>
        <GuiaNota color="amarillo">
          <div className="gbc-nota-titulo">Ojo con la cifra de 26 millones</div>
          <div className="gbc-nota-cuerpo">
            <p>
              Verás escrito que «26 millones de personas han pasado por el Orb». Es un error. En mayo de 2025, World hablaba
              de 26 millones de <strong>usuarios de la aplicación</strong> y de 12,5 millones de verificados. Tampoco hay Orbs
              en 160 países: de esos países son sus participantes, y la propia web avisa de que no en todos opera.
            </p>
          </div>
        </GuiaNota>
      </GuiaSeccion>

      {/* ── 2 ── */}
      <GuiaSeccion
        id="como-funciona"
        n={2}
        color="lila"
        rotulo="Por dentro"
        titulo="Qué hace Worldcoin con tu iris"
        enUnaLinea="El Orb hace fotos de tus ojos y tu cara, saca un código, manda las fotos cifradas a tu móvil y las borra; el código sirve para que no te apuntes dos veces."
      >
        <div className="gbc-body">
          <p>Según explica World, el recorrido es este:</p>
          <ol>
            <li><strong>Te colocas delante del Orb.</strong> Fotografía tus ojos y tu cara, también con luz infrarroja.</li>
            <li><strong>Calcula un código.</strong> Es una fila de números que describe el dibujo de tu iris.</li>
            <li><strong>Comprueba que eres nuevo.</strong> Compara ese código con los de los demás. Si ya estabas, no te da otro carné.</li>
            <li><strong>Te devuelve las fotos.</strong> Van cifradas a tu móvil y se borran del Orb.</li>
          </ol>
          <p>
            Desde 2024, el código no se guarda entero. Se parte en trozos que tienen servidores distintos y se compara sin
            juntarlos. Es una <Termino slug="computacion-multiparte">técnica de cálculo repartido</Termino>. Antes no era así: hasta
            mayo de 2024 los códigos se guardaban <strong>sin cifrar en una base de datos</strong>, y la autoridad de Baviera
            se lo reprochó.
          </p>
        </div>

        <GuideOrbScanner />

        <div className="gbc-body" style={{ marginTop: 28 }}>
          <h3 className="gbc-sub">Qué ve una web cuando usas tu World ID</h3>
          <p>
            Solo un «sí, es una persona única». No recibe tu nombre ni tu iris. Lo consigue con una{" "}
            <Termino slug="prueba-de-conocimiento-cero">prueba de conocimiento cero</Termino>: demuestras que tienes el carné sin enseñarlo.
          </p>
          <h3 className="gbc-sub">Entonces, ¿es anónimo?</h3>
          <p>
            Ahí está la pelea. La empresa dice que lo que queda ya no son datos personales. Los reguladores no lo dan por
            bueno. En febrero de 2026, la AEPD respondió que ese código <strong>parece un dato biométrico</strong>, porque sirve para
            distinguirte de todos los demás. Colombia dijo algo parecido en junio: cifrarlo y trocearlo no lo hace anónimo.
          </p>
        </div>
        <p className="gbc-fuente">Proceso: documento técnico y preguntas frecuentes de World. Códigos sin cifrar: resolución de la autoridad de Baviera, publicada por el Comité Europeo de Protección de Datos. Opinión de la AEPD: advertencia AI/00061/2026.</p>
      </GuiaSeccion>

      {/* ── 3 ── */}
      <GuiaSeccion
        id="espana"
        n={3}
        color="amarillo"
        rotulo="Si vives en España"
        titulo="¿Worldcoin ha vuelto a España?"
        enUnaLinea="No: quiso volver en febrero de 2026 con un local en Barcelona, la AEPD le mandó una advertencia y la empresa aplazó el regreso sin dar fecha."
      >
        <div className="gbc-body">
          <p>
            A 28 de diciembre de 2026 no hemos encontrado ningún anuncio de regreso. Si alguien te ofrece escanearte el iris en un
            centro comercial, desconfía. Así se ha llegado hasta aquí:
          </p>
          <ul>
            <li><strong>6 de marzo de 2024.</strong> La AEPD, la agencia que protege nuestros datos, ordena parar el escaneo. Había quejas por falta de información, por menores escaneados y porque no dejaban echarse atrás. La orden valía tres meses.</li>
            <li><strong>4 de junio de 2024.</strong> La empresa se compromete a no volver hasta que decida Baviera, donde tiene su sede europea, o hasta final de año.</li>
            <li><strong>Diciembre de 2024.</strong> Baviera concluye que incumplió la ley europea y le ordena borrar códigos de iris. La empresa recurre.</li>
            <li><strong>16 de febrero de 2026.</strong> La AEPD advierte de que el nuevo plan también puede incumplir la ley. La empresa pospone el regreso.</li>
            <li><strong>30 de junio de 2026.</strong> La Audiencia Nacional da la razón a la AEPD por la orden de 2024. Todavía cabía recurrir al Supremo.</li>
          </ul>
        </div>
        <GuiaCaptura archivo="/capturas/worldcoin/aviso-aepd-world.webp">
          La nota de la AEPD, del 16 de febrero de 2026: la empresa pospone su regreso mientras revisa cómo trata los datos.
        </GuiaCaptura>
        <div className="gbc-body">
          <h3 className="gbc-sub">¿Es legal Worldcoin en España?</h3>
          <p>
            Tener, comprar o vender WLD es legal. Lo que se frenó fue el escaneo. La orden de 2024 caducó a los tres meses, así que
            hoy no hay un veto con fecha. Lo que hay es un aviso serio: si vuelve igual, se expone a otra orden.
          </p>
          <p>
            Un detalle del plan aplazado: en España <strong>no pensaban pagar en criptomonedas</strong>, sino con ventajas en
            servicios y suscripciones.
          </p>
        </div>
        <p className="gbc-fuente">Notas de la AEPD del 4 de junio de 2024 y del 16 de febrero de 2026, y texto de la advertencia. Sentencia de la Audiencia Nacional: análisis del despacho Baylos, 11 de septiembre de 2026, y prensa jurídica.</p>
      </GuiaSeccion>

      <GuiaAnuncio producto="cursos" variante="compacto" estado={d.estado} />

      {/* ── 4 ── */}
      <GuiaSeccion
        id="estado-actual"
        n={4}
        color="menta"
        rotulo="El dinero gratis"
        titulo="¿Cuánto paga Worldcoin por escanear el iris?"
        enUnaLinea="Hoy, nada a quien empieza: el reparto se cerró el 1 de junio de 2026, y solo cobran quienes ya estaban dentro, hasta acabar sus doce meses."
      >
        <div className="gbc-body">
          <p>
            Durante tres años, World regaló WLD a quien se verificaba. Primero una cantidad de golpe y luego un poco
            cada mes. Eso se ha terminado:
          </p>
          <ul>
            <li><strong>Si te verificas ahora,</strong> no recibes WLD.</li>
            <li><strong>Si empezaste antes del 1 de junio de 2026,</strong> sigues cobrando cada mes hasta completar doce. Después no hay otro ciclo.</li>
            <li><strong>Lo que no pidas en su mes se pierde.</strong> No se acumula.</li>
            <li><strong>Lo reservado sin cobrar</strong> caducó el 31 de julio de 2025.</li>
            <li><strong>Invitar a amigos</strong> tampoco paga: ese programa también acabó.</li>
          </ul>
          <h3 className="gbc-sub">Cuánto era en euros</h3>
          <p>
            En agosto de 2025, pasar por el Orb daba <strong>25 WLD de entrada</strong> y unos 3 al mes. Al precio de hoy, esos 25 son
            menos de 6 euros. En marzo de 2024, con WLD en su récord, la misma cantidad habría valido unos 268.
          </p>
          <p>
            Por eso circulan cifras tan distintas: dependen del día en que se escribieron. Si un vídeo te promete 70 u 80
            euros por ir a un Orb, es viejo o es mentira.
          </p>
        </div>
        <p className="gbc-fuente">Fin del reparto: centro de ayuda de World, «Actualizaciones al Programa de Airdrop». Cantidades: documento oficial de World, versión de marzo de 2026. Euros: cálculo propio con precios de CoinGecko.</p>
      </GuiaSeccion>

      {/* ── 5 ── */}
      <GuiaSeccion
        id="retirar"
        n={5}
        color="cielo"
        rotulo="Paso a paso"
        titulo="Cómo retirar el dinero de Worldcoin a tu banco"
        enUnaLinea="Hay dos caminos: vender desde World Money con un proveedor externo, si aparece en tu país, o enviar los WLD a un exchange y venderlos allí."
      >
        <div className="gbc-body">
          <h3 className="gbc-sub">Camino 1: directo desde la aplicación</h3>
          <ol>
            <li>Abre <strong>World Money</strong> y, en Inicio, toca los tres puntos.</li>
            <li>Elige <strong>Retirar</strong>, después WLD y después <strong>Cuenta Fiat</strong>, que es como llama al banco o la tarjeta.</li>
            <li>Pon la cantidad y elige proveedor. Compara lo que recibirás, porque cada uno cobra lo suyo.</li>
            <li>Termina en la web del proveedor. Puede pedirte <Termino slug="kyc">tu documento de identidad</Termino>.</li>
          </ol>
          <p>
            Tarda hasta 3 días hábiles. World dice que depende de dónde estés, y no publica la lista de países. Si no te
            sale esa opción, usa el otro camino.
          </p>
          <h3 className="gbc-sub">Camino 2: a través de un exchange</h3>
          <ol>
            <li>Abre cuenta en un <Termino slug="exchange">exchange</Termino> autorizado que venda WLD por euros. El 28 de diciembre de 2026 lo hacían <strong>Kraken y Bitvavo</strong>.</li>
            <li>Busca allí la opción de depositar WLD y <strong>mira qué red acepta</strong>.</li>
            <li>En World Money, elige <strong>Retirar</strong>, WLD y <strong>Aplicación de cripto</strong>. Escoge esa misma red y pega la dirección.</li>
            <li>Envía primero una cantidad pequeña. Cuando llegue, manda el resto, véndelo por euros y pásalo a tu banco.</li>
          </ol>
        </div>
        <GuiaNota color="coral">
          <div className="gbc-nota-titulo">La red equivocada puede costarte los WLD</div>
          <div className="gbc-nota-cuerpo">
            <p>
              Tus WLD están en World Chain. Bitvavo, por ejemplo, solo los recibe por la red de Ethereum. Si las dos redes no
              coinciden, el dinero puede perderse, y World no lo puede recuperar. Si no encuentras una red común, no envíes:
              pregunta antes al exchange.
            </p>
          </div>
        </GuiaNota>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <h3 className="gbc-sub">Por qué Worldcoin no te deja retirar</h3>
          <ul>
            <li><strong>Los WLD están en Earn o en la antigua bóveda.</strong> Sácalos primero a tu saldo. De Earn pueden tardar.</li>
            <li><strong>Ya los enviaste y no llegan.</strong> Espera 48 horas y escribe al exchange, no a World.</li>
            <li><strong>Tu cuenta está restringida.</strong> Pierdes el soporte, el cobro mensual y la retirada al banco. Pero según World puedes seguir enviando tus monedas: te queda el camino 2.</li>
          </ul>
          <h3 className="gbc-sub">¿Qué paga a Hacienda?</h3>
          <p>
            Hacienda no ha hablado de World en concreto, que sepamos. Lo que sí ha dicho es cómo ve las monedas que te regalan: son{" "}
            <strong>una ganancia el día que las recibes</strong>, por lo que valían entonces, y van a la{" "}
            <Termino slug="base-general">base general</Termino> de la renta. Al venderlas, cuenta la diferencia.
          </p>
          <p>
            Un ejemplo: recibiste 25 WLD a 1 euro. Declaras 25 euros. Si hoy los vendes a 0,22, sacas 5,50 y tienes una pérdida de
            19,50, que <Termino slug="compensacion-de-perdidas">se puede restar</Termino> de lo que ganes vendiendo otras. Más, en la guía de{" "}
            <Link href="/guias/fiscalidad-cripto-espana">fiscalidad de las criptomonedas en España</Link>.
          </p>
        </div>
        <p className="gbc-fuente">Pasos, plazos y restricciones: centro de ayuda de World. Mercados y red: API de Kraken y Bitvavo, 28 de diciembre de 2026. Regalos de criptomonedas: consulta V0648-24 de la Dirección General de Tributos.</p>
      </GuiaSeccion>

      {/* ── 6 ── */}
      <GuiaSeccion
        id="casos-de-uso"
        n={6}
        color="lila"
        rotulo="Uso real"
        titulo="Para qué sirve World ID, ahora que ya no paga"
        enUnaLinea="Sirve para enseñar en una web que eres una persona, y ya se usa en Zoom o Tinder; no demuestra quién eres ni que seas de fiar."
      >
        <div className="gbc-body">
          <p>Hay tres niveles, y solo el más alto exige ir a un Orb:</p>
          <ul>
            <li><strong>Prueba de humanidad.</strong> Con el Orb. Dice que eres una persona única.</li>
            <li><strong>Prueba con documento.</strong> Con el chip del pasaporte. Confirma datos como la edad o el país.</li>
            <li><strong>Prueba de presencia.</strong> Con un selfi. Dice que hay alguien delante del móvil.</li>
          </ul>
          <p>
            World anuncia acuerdos con <strong>Zoom</strong>, para saber si hablas con una persona o con una imitación hecha por
            ordenador, y con <strong>Tinder</strong>, contra los perfiles falsos. También sirve para que nadie vote o cobre dos veces
            con mil cuentas inventadas.
          </p>
          <p>
            Lo que no hace: no confirma tu nombre ni dice si lo que cuentas es verdad. La propia World lo reconoce. Un
            estafador también tiene iris.
          </p>
        </div>
        <p className="gbc-fuente">Preguntas frecuentes y página de World ID en world.org, 28 de diciembre de 2026.</p>
      </GuiaSeccion>

      {/* ── 7 ── */}
      <GuiaSeccion
        id="tokenomics"
        n={7}
        color="amarillo"
        rotulo="La moneda"
        titulo="Cuántos WLD hay y cuántos quedan por salir"
        enUnaLinea="Hay 10.000 millones de WLD creados y circulan 3.858; cada día se desbloquean unos 2,9 millones más, y así seguirá, cada vez más despacio, hasta 2038."
      >
        <div className="gbc-body">
          <p>
            Tres de cada cuatro WLD son para lo que World llama «la comunidad». Los demás son de la empresa que lo creó: de su equipo,
            de quienes pusieron dinero y de una reserva pequeña.
          </p>
        </div>
        <GuideWorldTokenomics />
        <GuiaCaptura archivo="/capturas/worldcoin/reparto-wld.webp">
          El reparto en el documento oficial de World: 75 % comunidad, 11,1 % equipo, 13,6 % inversores y 0,3 % reserva.
        </GuiaCaptura>
        <div className="gbc-body">
          <p>
            «Comunidad» no quiere decir que ya sea de la gente. Esos WLD los administra World Foundation, que decide a quién van y
            cuándo. Su objetivo era dar a los usuarios al menos el 60 % del total. Con el reparto cerrado, no hemos
            encontrado que explique cómo piensa llegar.
          </p>
          <h3 className="gbc-sub">El grifo de WLD</h3>
          <p>
            Las monedas <Termino slug="liberacion-de-tokens">se desbloquean</Termino> un poco cada día. El 24 de julio de 2026
            el ritmo bajó un 43 %: <strong>de 5,1 a 2,9 millones de WLD diarios</strong>. A precio de hoy, son unos 650.000 euros
            cada día que podrían venderse. No todos se venden, pero pueden.
          </p>
          <p>
            Casi todo lo del equipo y los inversores habrá salido a finales de julio de 2028. Lo de la comunidad, en julio de 2038.
            A partir de entonces se podrían crear más, hasta un 1,5 % al año.
          </p>
        </div>
        <p className="gbc-fuente">Reparto y calendario: documento oficial de World, versión del 24 de marzo de 2026. Bajada del ritmo: blog de World, 10 de abril de 2026.</p>
      </GuiaSeccion>

      {/* ── 8 ── */}
      <GuiaSeccion
        id="precio"
        n={8}
        color="menta"
        rotulo="El precio"
        titulo="Por qué baja Worldcoin y si puede volver a subir"
        enUnaLinea="WLD vale un 98 % menos que en su récord; para volver a él, el proyecto entero tendría que valer unas 48 veces lo que vale hoy."
      >
        <div className="gbc-body">
          <p>Nadie puede señalar una sola causa, pero hay cuatro cosas a la vista:</p>
          <ul>
            <li><strong>Salen muchas monedas.</strong> En abril circulaban 3.300 millones y ahora 3.858. Si no entra más dinero, cada una vale menos.</li>
            <li><strong>Se regalaron.</strong> A quien recibe algo gratis le cuesta poco venderlo.</li>
            <li><strong>Los frenos legales.</strong> Cada país que lo para le quita usuarios.</li>
            <li><strong>Todo el mercado ha caído.</strong> En doce meses, Bitcoin ha perdido un 45 % en euros, y WLD alrededor de la mitad.</li>
          </ul>
          <h3 className="gbc-sub">¿Worldcoin puede subir a 1 o a 10 euros?</h3>
          <p>
            No lo sabe nadie. Lo que sí se puede es calcular qué supondría, multiplicando el precio por las monedas que circulan:
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Si 1 WLD valiera…</th><th>Todo WLD valdría</th><th>Frente a hoy</th></tr></thead>
            <tbody>
              <tr><td><strong>1 euro</strong></td><td>3.858 millones de euros</td><td>4,4 veces más</td></tr>
              <tr><td><strong>10 euros</strong></td><td>38.581 millones de euros</td><td>44 veces más</td></tr>
              <tr><td><strong>10,73 euros</strong>, su récord</td><td>41.398 millones de euros</td><td>48 veces más</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">Cálculo propio con datos de CoinGecko del 28 de diciembre de 2026. Monedas en abril: blog de World.</p>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Hay una trampa en el récord. En marzo de 2024 circulaban muchas menos monedas: llegar a 10,73 euros entonces costó mucho
            menos dinero del que costaría hoy. Y si salieran las 10.000 millones, habría 2,6 veces más que ahora.
          </p>
          <h3 className="gbc-sub">Bitcoin vs Worldcoin</h3>
          <p>
            Se parecen en poco. <Link href="/guias/bitcoin">Bitcoin</Link> no tiene dueño, reparte sus monedas a quien protege la red y
            no te pide ningún dato. En World hay una empresa y una fundación que deciden, y para entrar del todo hay que dar el iris.
            En valor, Bitcoin es unas mil veces mayor.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── 9 ── */}
      <GuiaSeccion
        id="controversias"
        n={9}
        color="coral"
        rotulo="Lo que puede salir mal"
        titulo="¿Worldcoin es confiable? Riesgos y países que lo han frenado"
        enUnaLinea="Hay una empresa conocida detrás, pero reguladores de varios continentes han concluido que no pidió bien el permiso, y un iris no se cambia como una contraseña."
      >
        <div className="gbc-body">
          <p>
            No hemos visto pruebas de que sea una estafa: la empresa existe, publica buena parte de su código y WLD se vende en mercados serios.
            El problema es otro. Muchos reguladores creen que <strong>pagar por el iris tuerce la decisión</strong>, sobre todo a quien
            le hace falta el dinero.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>País</th><th>Qué pasó</th><th>Cuándo</th></tr></thead>
            <tbody>
              <tr><td><strong>Portugal</strong></td><td>Suspensión de 90 días. La empresa mantuvo la pausa al acabar</td><td>Marzo de 2024</td></tr>
              <tr><td><strong>Hong Kong</strong></td><td>Orden de dejar de escanear</td><td>Mayo de 2024</td></tr>
              <tr><td><strong>Alemania (Baviera)</strong></td><td>Orden de borrar códigos de iris. Recurrida</td><td>Diciembre de 2024</td></tr>
              <tr><td><strong>Brasil</strong></td><td>Prohibido pagar por el iris</td><td>Enero de 2025</td></tr>
              <tr><td><strong>Kenia</strong></td><td>Un tribunal ordena borrar los datos en siete días</td><td>Mayo de 2025</td></tr>
              <tr><td><strong>Indonesia</strong></td><td>Suspensión temporal</td><td>Mayo de 2025</td></tr>
              <tr><td><strong>Filipinas</strong></td><td>Orden de parar</td><td>Octubre de 2025</td></tr>
              <tr><td><strong>Tailandia</strong></td><td>Orden de parar y de borrar los datos de 1,2 millones de personas</td><td>Noviembre de 2025</td></tr>
              <tr><td><strong>Colombia</strong></td><td>Cierre definitivo, ya sin recurso ante la autoridad</td><td>Junio de 2026</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">Brasil: ANPD. Baviera: Comité Europeo de Protección de Datos. Colombia: Asuntos Legales, 7 de julio de 2026. Los demás, prensa. Alguna medida temporal puede haber cambiado desde entonces.</p>
        <GuiaCaptura archivo="/capturas/worldcoin/iris-pago-brasil.webp">
          La autoridad de datos de Brasil, en enero de 2025: fuera los incentivos económicos por entregar el iris.
        </GuiaCaptura>
        <div className="gbc-body">
          <h3 className="gbc-sub">Los riesgos, uno a uno</h3>
          <ul>
            <li><strong>Tu iris es para siempre.</strong> Una contraseña robada se cambia. Un ojo, no.</li>
            <li><strong>El precio.</strong> Quien puso 100 euros en el récord de marzo de 2024 tiene hoy unos 2.</li>
            <li><strong>Las monedas que faltan.</strong> Más de la mitad de los WLD todavía no circula.</li>
            <li><strong>Deciden otros.</strong> La fundación cortó el reparto de un día para otro. Puede cambiar más cosas.</li>
            <li><strong>Perder la cuenta.</strong> Si no guardaste un método de acceso, nadie puede devolvértela.</li>
            <li><strong>Las imitaciones.</strong> World avisa de aplicaciones falsas y de WLD falsos. Nadie del soporte necesita tu <Termino slug="clave-privada">clave privada</Termino>.</li>
          </ul>
        </div>
        <DisclaimerRiesgo variante="general" />
      </GuiaSeccion>

      {/* ── VÍDEO ── */}
      <section id="video" className="gbc-section">
        <div className="gbc-gc">
          <GuideVideoEmbed youtubeId="SXYGxTEcP_w" title="¿Qué es Worldcoin? Explicado" />
        </div>
      </section>

      {/* ── 10 ── */}
      <GuiaSeccion
        id="preguntas"
        n={10}
        color="cielo"
        rotulo="Dudas sueltas"
        titulo="Preguntas frecuentes sobre Worldcoin"
      >
        <div className="gbc-body wld-preguntas">
          <h3>¿Cómo recupero mi cuenta de Worldcoin?</h3>
          <p>Abre World Money, toca «Iniciar sesión» y usa el método que guardaste: llave de acceso, Apple o Google. No crees una cuenta nueva. Si no guardaste ninguno y ya no tienes el móvil original, no se puede recuperar. World no guarda tu contraseña. Y no borres la aplicación «para probar»: puede empeorarlo.</p>
          <h3>¿Cómo borro mis datos de Worldcoin?</h3>
          <p>En la aplicación, entra en tu perfil, «Privacidad y seguridad», y elige borrar la cuenta. Tarda hasta 30 días y no tiene vuelta atrás. Antes retira tus WLD, porque también se borran las claves de tu dinero. Si no te hacen caso, puedes reclamar ante la AEPD, que lo enviará a Baviera.</p>
          <h3>¿Cuándo vuelve Worldcoin a España?</h3>
          <p>No hay fecha. La empresa aplazó en febrero de 2026 su regreso, previsto para ese mismo mes en Barcelona, y desde entonces no hemos encontrado otro anuncio.</p>
          <h3>¿Worldcoin es una buena inversión?</h3>
          <p>Nadie te lo puede asegurar, y World dice por escrito que WLD no es un producto de inversión. A favor: el problema que ataca es real y tiene 18 millones de verificados. En contra: ha perdido un 98 % desde su récord, salen monedas nuevas cada día y tenerlo no te da parte de la empresa.</p>
          <h3>¿Qué es Earn y qué ha pasado con la bóveda de Worldcoin?</h3>
          <p>Earn sustituye a la bóveda, que ya no admite dinero. Presta tus monedas en Morpho, un servicio de préstamos, a cambio de un interés que cambia. No es una cuenta de ahorro: puede haber pérdidas y el dinero puede tardar en salir. No está en todos los países.</p>
          <h3>¿Por qué no funciona la aplicación de Worldcoin?</h3>
          <p>Lo primero, actualízala: World App se llama ahora World Money, y el carné va en otra, World ID. Ciérrala y ábrela de nuevo. Si te faltan funciones, puede que no estén en tu país o que tu cuenta esté restringida.</p>
          <h3>¿Se puede minar Worldcoin?</h3>
          <p>No. Los 10.000 millones de WLD ya están creados y se van soltando con un calendario. Quien te ofrezca minarlos te está engañando.</p>
          <h3>¿Dónde comprar Worldcoin en España?</h3>
          <p>En un exchange autorizado que lo tenga con euros. El 28 de diciembre de 2026 estaba en Kraken y en Bitvavo. No hace falta escanearse el iris para comprarlo ni para venderlo.</p>
        </div>
      </GuiaSeccion>

      {/* ── Anuncio final ── */}
      <GuiaAnuncio producto="portfolio" estado={d.estado} />

      {/* ── QUIZ ── */}
      <section id="quiz" className="gbc-section">
        <div className="gbc-gc">
          <h2 className="sr-only">Comprueba lo que sabes de Worldcoin</h2>
          {d.isRegistered ? <GuideWorldQuiz /> : <GuideQuizCuenta slug={SLUG} />}
        </div>
      </section>

      <GuiaFinal slug={SLUG}>
        <GuideInteractions {...d.interacciones} />
      </GuiaFinal>

      <Footer />
    </div>
  );
}
