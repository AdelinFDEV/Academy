import type { Metadata } from "next";
import { Boxes } from "lucide-react";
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
import GuiaCaptura from "@/components/guias/GuiaCaptura";
import Practica from "@/components/guias/Practica";
import Anotacion from "@/components/cuaderno/Anotacion";
import Postit from "@/components/cuaderno/Postit";
import SimboloEstudio from "@/components/cuaderno/SimboloEstudio";
import { datosDeGuia } from "@/lib/guiaDatos";
import GuideSuiComisiones from "./GuideSuiComisiones";
import GuideSuiQuiz from "./GuideSuiQuiz";
import "./sui.css";

/**
 * Guía «Qué es Sui» (14-11-2026; revisada a fondo el 20-12-2026). Consulta
 * objetivo: «qué es sui».
 *
 * La consulta es ambigua («sui» es también latín jurídico): el H1 y la
 * respuesta dicen desde la primera línea que se habla de la criptomoneda.
 *
 * Lo que tiene y las demás no: una calculadora de comisiones con la
 * devolución del fondo de almacenamiento, el hackeo de Cetus y la congelación
 * por los validadores contados como prueba de descentralización, el
 * calendario oficial de circulación hasta 2030 y la cuenta de lo que rinde el
 * staking frente a lo que crece la oferta.
 *
 * Datos leídos en la red principal por GraphQL el 20-12-2026 (la JSON-RPC
 * pública ya no responde): versión de protocolo 147, época 1346, precio de
 * referencia del gas 100 MIST, 76 MIST por unidad de almacenamiento,
 * devolución del 99,99 % (9999), 121 validadores, 7.008,5 millones de SUI en
 * staking, 257.327 SUI de recompensas en la época 1345 y un fondo de
 * almacenamiento de 2,70 millones de SUI. Circulación: API oficial
 * sui-circulation.suiexplorer.com/api. Precio: CoinGecko y Kraken, misma
 * fecha. Todo, con sus fuentes, en informes/guia-sui-hoja-de-datos.md.
 */
export const metadata: Metadata = {
  alternates: { canonical: "/guias/sui" },
  title: "Qué es Sui (SUI): cómo funciona y sus riesgos",
  description:
    "Qué es Sui, la criptomoneda SUI: objetos en vez de cuentas, comisiones que te devuelven (con calculadora), zkLogin, el hackeo de Cetus y sus desbloqueos.",
  openGraph: {
    title: "Qué es Sui (SUI): la blockchain de objetos que salió de Meta",
    description:
      "Cómo funciona Sui, cuánto cuesta usarla y cuánto te devuelve, entrar con Google, la congelación de Cetus, el calendario de desbloqueos y Hacienda. Con quiz.",
    type: "article",
  },
};

const SLUG = "sui";

const SECCIONES = [
  { id: "que-es", label: "Qué es" },
  { id: "objetos", label: "Objetos" },
  { id: "velocidad", label: "Por qué es rápida" },
  { id: "comisiones", label: "Comisiones" },
  { id: "zklogin", label: "Entrar con Google" },
  { id: "cetus", label: "El caso Cetus" },
  { id: "token", label: "Desbloqueos y staking" },
  { id: "espana", label: "Desde España" },
  { id: "riesgos", label: "Riesgos" },
  { id: "preguntas", label: "Preguntas" },
  { id: "quiz", label: "Quiz" },
];

const TIPOS_OBJETO = [
  {
    tipo: "Propio",
    ejemplo: "Tus monedas, tu NFT, tu entrada a un concierto",
    texto: "Tiene un único dueño y solo él puede usarlo. Es el caso más común, y el más rápido.",
  },
  {
    tipo: "Compartido",
    ejemplo: "Un fondo para cambiar monedas, una subasta",
    texto: "Cualquiera puede usarlo según las reglas de su contrato. Como varias personas lo tocan a la vez, hay que poner orden.",
  },
  {
    tipo: "Inmutable",
    ejemplo: "El código publicado de un contrato",
    texto: "Nadie puede cambiarlo, ni su creador. Se puede leer y usar sin pedir permiso a nadie.",
  },
];

export default async function SuiPage() {
  const d = await datosDeGuia(SLUG);

  return (
    <div className="gbc-wrap">
      <GuideBreadcrumbJsonLd slug={SLUG} />
      <SiteNav {...d.nav} />

      <GuiaIndice slug={SLUG} secciones={SECCIONES} />

      <header className="gbc-hero">
        <h1 className="gbc-hero-title">
          Qué es Sui (SUI)<br />
          <span className="gbc-hero-gold">la criptomoneda que salió del proyecto de Meta</span>
        </h1>
        <p className="gbc-respuesta">
          <SimboloEstudio tipo="estrella" margen className="gbc-respuesta-estrella" retraso={200} />
          <strong><Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>Sui es una blockchain para ejecutar aplicaciones, y SUI es su criptomoneda</Anotacion></strong>: con ella se
          pagan las comisiones, se hace staking y se vota. La crearon antiguos ingenieros de Meta que trabajaban en
          Diem. Su idea central es guardarlo todo como <Anotacion tipo="underline" color="var(--azul)" grosor={2} retraso={1300}>objetos con dueño</Anotacion>, de modo que lo que solo es tuyo se mueve
          sin esperar turno, en menos de un segundo.
        </p>
        <p className="gbc-revisado">Revisada el <strong>20 de diciembre de 2026</strong> · Datos leídos en la propia red ese día</p>
      </header>

      {/* ── 1 ── */}
      <GuiaSeccion
        id="que-es"
        n={1}
        color="cielo"
        rotulo="Lo básico"
        titulo="Qué es Sui y quién está detrás"
        enUnaLinea="Sui es una red propia para aplicaciones, creada por exingenieros de Meta, cuya moneda SUI vale hoy un 89 % menos que en su máximo."
      >
          <div className="gbc-body">
            <p>
              Sui es una <Termino slug="blockchain">blockchain</Termino> de{" "}
              <Termino slug="capa-1">capa 1</Termino>: una red propia, con sus propios{" "}
              <Termino slug="validador">validadores</Termino>, sobre la que se ejecutan{" "}
              <Termino slug="smart-contract">contratos inteligentes</Termino>. Esos validadores se eligen por{" "}
              <Termino slug="prueba-de-participacion">prueba de participación</Termino>: pesan más cuantos más SUI
              les confían los usuarios. Compite con Ethereum, Solana o Avalanche por alojar aplicaciones de
              finanzas, juegos y pagos.
            </p>
            <p>
              Su origen explica casi todo lo demás. En 2019 Facebook, hoy Meta, anunció Libra, una moneda digital
              para sus miles de millones de usuarios. Se rebautizó Diem y nunca llegó a lanzarse: la presión de los
              reguladores la tumbó, y Meta vendió lo que quedaba a principios de 2022.
            </p>
            <p>
              Varios ingenieros de aquel equipo se fueron en 2021 y fundaron Mysten Labs. Al frente estaban Evan
              Cheng, como consejero delegado, y Sam Blackshear, que había creado en Meta el lenguaje de
              programación de Diem. <Anotacion tipo="underline" color="var(--azul)" grosor={2} retraso={200}>Se llevaron esa idea y construyeron Sui encima.</Anotacion> La red principal arrancó el 3
              de mayo de 2023, y la impulsa la Sui Foundation.
            </p>
          </div>
          <div className="gbc-tabla-caja">
            <table className="gbc-tabla">
              <thead><tr><th>Sui en cifras</th><th>20 de diciembre de 2026</th></tr></thead>
              <tbody>
                <tr><td><strong>Precio de 1 SUI</strong></td><td>0,57 euros (0,61 dólares)</td></tr>
                <tr><td><strong><Termino slug="market-cap">Capitalización</Termino></strong></td><td>Unos 2.380 millones de euros, puesto 31</td></tr>
                <tr><td><strong><Termino slug="ath">Máximo histórico</Termino></strong></td><td>5,35 dólares, el 4 de enero de 2025: hoy está <Anotacion tipo="circle" relleno={[4, 8]} junta retraso={300}>un 89 %</Anotacion> por debajo</td></tr>
                <tr><td><strong>SUI en circulación</strong></td><td>4.160 millones de un máximo de 10.000</td></tr>
              </tbody>
            </table>
          </div>
          <p className="gbc-fuente">Precio, capitalización, puesto y máximo: CoinGecko. Circulación: API oficial de circulación de Sui. Los dos, el 20 de diciembre de 2026.</p>
      </GuiaSeccion>

      {/* ── 2 ── */}
      <GuiaSeccion
        id="objetos"
        n={2}
        color="lila"
        rotulo="La idea que la distingue"
        titulo="Cómo funciona Sui: objetos en vez de cuentas"
        enUnaLinea="Sui no guarda saldos en cuentas, sino objetos con dueño, y sus contratos se escriben en Move, que trata cada activo como una cosa física."
      >
          <div className="gbc-body">
            <p>
              En casi todas las redes, lo que tienes es un número dentro de un registro. Ethereum guarda una lista
              de cuentas con su saldo, y un contrato de un token guarda otra lista: «esta dirección tiene 50». Tu
              dinero es una línea en la hoja de cálculo de otro.
            </p>
            <p>
              Sui guarda <strong><Anotacion tipo="circle" junta>objetos</Anotacion></strong>. Cada moneda, cada <Termino slug="nft">NFT</Termino>, cada entrada a un concierto es una pieza
              con su propio identificador, su dueño y su versión. Si tienes 50 SUI, tienes uno o varios objetos
              moneda que suman 50, y son tuyos en el sentido más literal: la red sabe que te pertenecen sin
              consultar ninguna lista ajena. Es lo que se conoce como{" "}
              <Termino slug="modelo-de-objetos">modelo de objetos</Termino>.
            </p>
            <p>Hay tres clases principales de objetos, y la diferencia importa porque decide cómo de rápido va cada operación:</p>
          </div>

          <PanelDatos
            color="lila"
            icono={<Boxes size={20} strokeWidth={2.6} />}
            rotulo="El modelo de objetos"
            titulo="Las tres clases de objetos de Sui"
          >
            <ul className="sui-objetos gbc-pasteles">
              {TIPOS_OBJETO.map((o) => (
                <li key={o.tipo} className="sui-objeto">
                  {o.tipo === "Propio" && <SimboloEstudio tipo="estrella" className="sui-objeto-estrella" semilla={8} retraso={400} />}
                  <span className="sui-objeto-tipo">Objeto {o.tipo.toLowerCase()}</span>
                  <strong>{o.ejemplo}</strong>
                  <p>{o.texto}</p>
                </li>
              ))}
            </ul>
          </PanelDatos>
          <p className="gbc-fuente">Clasificación de la documentación oficial del proyecto, apartado de objetos, consultada el 20 de diciembre de 2026.</p>

          <div className="gbc-body" style={{ marginTop: 24 }}>
            <h3 className="gbc-sub">Move, el lenguaje que heredó de Diem</h3>
            <p>
              Sus contratos se escriben en <Termino slug="lenguaje-move">Move</Termino>, el lenguaje que
              Blackshear diseñó para Diem. Su rasgo central es que <Anotacion tipo="underline" color="var(--azul)" grosor={2}>trata los activos como cosas físicas</Anotacion>: una moneda
              no se puede copiar ni hacer desaparecer por descuido. Solo se puede mover de un dueño a otro.
            </p>
            <p>
              Parece un detalle de programadores, pero ataca un tipo de error que ha costado mucho dinero en otras
              redes: el contrato que, por un fallo de cuentas, crea saldo de la nada o lo pierde. <Anotacion tipo="underline" color="var(--menta)" animar={false}>En Move, el
              compilador rechaza ese código antes de publicarlo.</Anotacion> Aptos, otra red fundada por exempleados de Meta,
              usa una variante del mismo lenguaje.
            </p>
          </div>

          <div className="gbc-tabla-caja">
            <table className="gbc-tabla">
              <thead><tr><th></th><th>Modelo de cuentas (Ethereum)</th><th>Modelo de objetos (Sui)</th></tr></thead>
              <tbody>
                <tr><td><strong>Qué tienes</strong></td><td>Un saldo apuntado en tu cuenta o en el contrato del token</td><td>Objetos con tu nombre como dueño</td></tr>
                <tr><td><strong>Quién decide si es tuyo</strong></td><td>El contrato que lleva la lista</td><td>La propia red, por el campo «dueño» del objeto</td></tr>
                <tr><td><strong>Operaciones a la vez</strong></td><td>En fila, porque todas tocan el mismo estado</td><td>En paralelo, si no tocan los mismos objetos</td></tr>
                <tr><td><strong>Lenguaje</strong></td><td>Solidity</td><td>Move</td></tr>
              </tbody>
            </table>
          </div>
          <p className="gbc-fuente">
            Simplificación propia. Ethereum puede funcionar en paralelo en algunos casos, y la comparación detallada
            de su modelo está en la guía de <Link href="/guias/ethereum">Ethereum</Link>.
          </p>
      </GuiaSeccion>

      {/* ── 3 ── */}
      <GuiaSeccion
        id="velocidad"
        n={3}
        color="amarillo"
        rotulo="La consecuencia"
        titulo="Por qué Sui es tan rápida: lo tuyo no espera turno"
        enUnaLinea="Lo que solo es tuyo no compite con nadie por el turno, y por eso una operación es definitiva en menos de un segundo."
      >
          <div className="gbc-body">
            <p>
              Una blockchain necesita <Termino slug="mecanismo-de-consenso">consenso</Termino>: que todos los validadores se
              pongan de acuerdo en el orden de las operaciones. Hace falta cuando dos personas quieren lo mismo a
              la vez, como el último NFT de una colección. Pero si Ana le paga a Luis con sus propias monedas, no
              hay nada que disputar: solo Ana puede gastarlas.
            </p>
            <p>
              Esta red aprovecha esa diferencia. <Anotacion tipo="underline" color="var(--lila)" grosor={2} retraso={200}>Las operaciones que solo tocan objetos propios o inmutables van por una
              vía rápida</Anotacion>: no necesitan que el consenso les asigne turno ni compiten con nadie. Las que tocan un
              objeto compartido, como el fondo de un <Termino slug="dex">DEX</Termino>, sí pasan por la cola y se
              ordenan con Mysticeti, su sistema de consenso.
            </p>
          </div>

          <div className="sui-vias">
            <div className="sui-via es-rapida">
              <SimboloEstudio tipo="check" color="menta" className="sui-via-check" semilla={4} animar={false} />
              <span className="sui-via-nombre">Vía rápida</span>
              <strong>Ana le envía 20 SUI a Luis</strong>
              <p>Solo toca la moneda de Ana. Nadie más puede gastarla, así que no hay orden que discutir.</p>
            </div>
            <div className="sui-via">
              <span className="sui-via-nombre">Pasa por el consenso</span>
              <strong>Ana cambia SUI por <Termino slug="stablecoin">USDC</Termino> en un DEX</strong>
              <p>Toca el <Termino slug="liquidity-pool">fondo de liquidez</Termino>, que usan miles de personas. Hay que decidir quién llegó antes.</p>
            </div>
          </div>

          <div className="gbc-body" style={{ marginTop: 24 }}>
            <p>
              Un matiz que muchas guías no recogen. En el diseño original, la vía rápida se saltaba el consenso por
              completo. Con Mysticeti v2, presentada en noviembre de 2025, esa validación previa se integró dentro
              del consenso para ahorrar trabajo a los validadores. <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} animar={false}>Las operaciones con objetos propios siguen sin
              esperar turno</Anotacion>, pero ya no son un circuito aparte.
            </p>
            <p>
              El resultado, según la documentación oficial, es una{" "}
              <Termino slug="finalidad">finalidad</Termino> de entre <Anotacion tipo="circle" junta retraso={200}>400 y 700 milisegundos</Anotacion>: lo que tarda una
              operación en ser definitiva. <Link href="/guias/solana">Solana</Link> persigue la misma velocidad por
              otro camino, con una sola fila muy rápida y máquinas muy potentes. Aquí se consigue sacando de la fila
              todo lo que no necesita estar en ella.
            </p>
          </div>
          <p className="gbc-fuente">
            Vía rápida y objetos: documentación oficial sobre versiones de objetos. Mysticeti v2: blog oficial, 6 de
            noviembre de 2025. Finalidad: documentación oficial, ciclo de vida de una transacción, consultada el 20
            de diciembre de 2026.
          </p>
      </GuiaSeccion>

      {/* ── Anuncio de media guía ── */}
      <GuiaAnuncio producto="portfolio" variante="compacto" estado={d.estado} />

      {/* ── 4 ── */}
      <GuiaSeccion
        id="comisiones"
        n={4}
        color="menta"
        rotulo="Lo que casi nadie explica"
        titulo="Cuánto cuesta usar Sui, y por qué te devuelven casi todo el almacenamiento"
        enUnaLinea="Pagas cálculo y almacenamiento, y te devuelven el 99,99 % de lo almacenado cuando borras: enviar SUI cuesta menos de una décima de céntimo."
      >
          <div className="gbc-body">
            <p>
              Cada operación paga dos cosas distintas en <Termino slug="gas">gas</Termino>. La primera es
              el <strong><Anotacion tipo="underline" color="var(--azul)" grosor={2} junta>cálculo</Anotacion></strong>: el trabajo de ejecutarla. La segunda es el <strong><Anotacion tipo="underline" color="var(--azul)" grosor={2} junta retraso={400}>almacenamiento</Anotacion></strong>:
              lo que ocupan los objetos que creas o modificas, que los validadores tendrán que guardar mientras
              existan.
            </p>
            <p>
              <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>Lo pagado por almacenamiento no se gasta.</Anotacion> Va a una hucha común, el
               fondo de almacenamiento, y te lo devuelven si
              borras el objeto. A 20 de diciembre de 2026 la devolución era <Anotacion tipo="box" color="var(--lila)" grosor={2} relleno={[1, 4]} junta animar={false}>del 99,99 %</Anotacion>; <Anotacion tipo="underline" color="var(--coral)" animar={false}>si lees un 99 % en
              otra web, es un dato antiguo</Anotacion>, de los primeros artículos del propio proyecto. Por eso una operación
              puede salirte gratis, o incluso darte dinero: si liberas más de lo que ocupas, la devolución supera lo
              que pagas.
            </p>
            <p>
              Los precios se miden en MIST, la unidad mínima: mil millones de MIST son 1 SUI. Ese día, cada unidad
              de cálculo costaba 100 MIST y cada byte guardado, 7.600 MIST. El cálculo se cobra por tramos, y
              una operación sencilla cae en el mínimo: 1.000 unidades, 100.000 MIST. Enviar SUI a otra persona sale por unos
              0,0011 SUI, menos de una décima de céntimo. Pon tus números:
            </p>
          </div>

          <GuiaCaptura archivo="/capturas/sui/documentacion-gas-sui.webp">
            La documentación oficial de Sui sobre las comisiones: cada operación paga el trabajo de ejecutarla y el
            coste de guardar a largo plazo lo que crea o modifica. Esa segunda parte es la que te devuelven al borrar.
          </GuiaCaptura>

          <Practica titulo="¿Cuánto cuesta una operación en Sui?">
            <GuideSuiComisiones />
          </Practica>

          <div className="gbc-body" style={{ marginTop: 26 }}>
            <p>
              Fíjate en un detalle: modificar un objeto cuenta como guardarlo de nuevo. Al enviar monedas, tu moneda de
              gas se reescribe, así que pagas su nuevo almacenamiento y te devuelven el de la versión anterior. Por
              eso el ejemplo crea 260 bytes y libera 130.
            </p>
            <p>
              El sistema tiene una lógica económica clara. Guardar datos para siempre cuesta a los validadores
              disco y trabajo durante años, no solo el día en que se guardan. El fondo no reparte su saldo: solo
              lo que rinde, y la mayor parte va a los validadores para pagarles ese coste mientras dure.
              Y la devolución anima a borrar lo que ya no se usa.
            </p>
          </div>

          <div className="gbc-tabla-caja">
            <table className="gbc-tabla">
              <thead><tr><th>Dato de la red</th><th>Valor, 20 de diciembre de 2026</th></tr></thead>
              <tbody>
                <tr><td><strong>Fondo de almacenamiento</strong></td><td>2,70 millones de SUI, unos 1,5 millones de euros</td></tr>
                <tr><td><strong>Operaciones en un día</strong></td><td>13,7 millones (época 1345, del 18 al 19 de diciembre)</td></tr>
                <tr><td><strong>Comisiones de ese día</strong></td><td>3.141 SUI en total, unos 1.800 euros</td></tr>
                <tr><td><strong>Precio de referencia del gas</strong></td><td>100 MIST por unidad de cálculo</td></tr>
              </tbody>
            </table>
          </div>
          <p className="gbc-fuente">
            Parámetros del protocolo (versión 147) y resumen de la época 1345 leídos en la red principal por
            GraphQL el 20 de diciembre de 2026. Fórmula de comisiones y 100 unidades por byte: documentación oficial
            sobre el gas. Euros al precio de CoinGecko de ese día.
          </p>

          <Postit color="amarillo" giro={-1.5}>
            <SimboloEstudio tipo="nb" color="naranja" className="postit-esquina" retraso={300} />
            <div className="postit-titulo">No es lo mismo que en NEAR</div>
            <div className="postit-cuerpo">
              <p>En <Link href="/guias/near">NEAR</Link> guardar datos bloquea parte de tu saldo, que sigue siendo
              tuyo. En Sui lo pagas de verdad: sale de tu <Termino slug="wallet">cartera</Termino> y entra en el fondo. Lo que recibes al borrar es
              una devolución, no un desbloqueo. Si nunca borras nada, ese dinero ya no vuelve.</p>
            </div>
          </Postit>
      </GuiaSeccion>

      {/* ── 5 ── */}
      <GuiaSeccion
        id="zklogin"
        n={5}
        color="cielo"
        rotulo="Sin frase semilla"
        titulo="¿Se puede entrar en Sui con una cuenta de Google? Así funciona zkLogin"
        enUnaLinea="Puedes tener una cartera de Sui con tu cuenta de Google, siempre que sepas quién guarda la sal; y desde diciembre de 2026 puedes firmar con claves poscuánticas."
      >
          <div className="gbc-body">
            <p>
              Sí. La función se llama zkLogin y permite tener una dirección de Sui
              con tu cuenta de Google, Apple, Facebook o Twitch, sin apuntar una{" "}
              <Termino slug="seed-phrase">frase semilla</Termino>. Entras en una aplicación como entrarías en
              cualquier web, y detrás hay una cartera de verdad.
            </p>
            <p>
              Funciona en tres piezas. Google firma un justificante de que eres tú. Una{" "}
              <Termino slug="prueba-de-conocimiento-cero">prueba de conocimiento cero</Termino> demuestra a la red
              que ese justificante es válido sin enseñarle tu correo. Y un número secreto, la «sal», separa tu cuenta
              de Google de tu dirección, para que nadie pueda unir una con otra.
            </p>
            <p>
              <SimboloEstudio tipo="estrella" margen semilla={6} retraso={200} />
              Lo más importante para tu seguridad: <Anotacion tipo="box" color="var(--lila)" grosor={2} relleno={[1, 5]} retraso={300}>Google no tiene tus fondos.</Anotacion> No puede mover nada por su cuenta,
              porque <Anotacion tipo="underline" color="var(--lila)" grosor={2} animar={false}>la firma necesita también la sal</Anotacion>. La documentación lo describe como un sistema de dos
              factores. Pero el segundo factor solo protege si la sal está fuera del alcance de tu cuenta de
              Google. <Anotacion tipo="underline" color="var(--coral)" animar={false}>Si la aplicación te la entrega al iniciar sesión con Google, quien entre en tu Google
              puede pedirla igual que tú.</Anotacion>
            </p>
          </div>

          <Postit color="coral" giro={1.5}>
            <SimboloEstudio tipo="exclamacion" color="coral" className="postit-esquina" retraso={400} />
            <div className="postit-titulo">El error típico: no saber dónde está la sal</div>
            <div className="postit-cuerpo">
              <p><Anotacion tipo="underline" color="var(--coral)" grosor={2} animar={false}>Si pierdes la sal, pierdes el acceso a esa dirección para siempre</Anotacion>; lo dice así la documentación
              oficial. Muchas aplicaciones la guardan por ti, y entonces dependes de que esa empresa siga existiendo.
              Lo mismo si Google te cierra la cuenta. Antes de guardar una cantidad seria con zkLogin, pregunta quién
              guarda tu sal y añade una vía de recuperación. La documentación propone una cartera <Termino slug="multifirma">multifirma</Termino> de
              «1 de 2» con dos proveedores: si pierdes uno, entras con el otro.</p>
            </div>
          </Postit>
          <p className="gbc-fuente">Proveedores, sal y recuperación: documentación oficial de zkLogin, consultada el 20 de diciembre de 2026.</p>

          <div className="gbc-body" style={{ marginTop: 24 }}>
            <h3 className="gbc-sub">Firmas preparadas para los ordenadores cuánticos</h3>
            <p>
              El 9 de diciembre de 2026 la Sui Foundation anunció que su red principal ya acepta firmas ML-DSA-65,
              un estándar del NIST de <Termino slug="criptografia-poscuantica">criptografía poscuántica</Termino>.
              Llegaron después de pasar por la red de pruebas en octubre y noviembre.
            </p>
            <p>
              Lo útil para ti está en un detalle del diseño. <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={200}>Una cuenta puede cambiar su clave de firma sin cambiar de
              dirección ni mover sus monedas.</Anotacion> En otras redes, protegerse obligará a enviar los fondos a una
              dirección nueva. La propia fundación recuerda que la amenaza cuántica sigue siendo teórica: no tienes
              que hacer nada hoy.
            </p>
          </div>
          <GuiaCaptura archivo="/capturas/sui/firmas-poscuanticas-sui.webp">
            El aviso de la Sui Foundation del 9 de diciembre de 2026: firmas poscuánticas activas en la red principal
            y una hoja de ruta para el resto del protocolo.
          </GuiaCaptura>
      </GuiaSeccion>

      {/* ── 6 ── */}
      <GuiaSeccion
        id="cetus"
        n={6}
        color="lila"
        rotulo="La otra cara"
        titulo="El hackeo de Cetus: ¿es Sui descentralizada si sus validadores pueden congelar fondos?"
        enUnaLinea="En 2025 los validadores congelaron 162 millones robados a Cetus y luego los movieron sin la firma del ladrón: ayudó a las víctimas y demostró un poder."
      >
          <div className="gbc-body">
            <p>
              Cetus era el mayor DEX de la red. El 22 de mayo de 2025, un atacante aprovechó un fallo en una biblioteca
              de código abierto que usaban sus contratos y vació sus fondos de liquidez. Se llevó <Anotacion tipo="circle" junta retraso={200}>unos 223 millones</Anotacion> de
              dólares. Fue un <Termino slug="exploit">exploit</Termino> de una aplicación, no de la red, que siguió
              funcionando.
            </p>
            <p>
              Lo que vino después es lo que hace famoso el caso. <Anotacion tipo="underline" color="var(--lila)" grosor={2} retraso={500}>En pocas horas, los validadores se pusieron de
              acuerdo para ignorar las operaciones de las dos direcciones del atacante.</Anotacion> Unos 162 millones quedaron
              congelados dentro de la red. Otros 56 millones ya habían salido hacia Ethereum por un{" "}
              <Termino slug="bridge">puente</Termino>.
            </p>
          </div>

          <div className="gbc-tabla-caja">
            <table className="gbc-tabla">
              <thead><tr><th>Cuándo</th><th>Qué pasó</th></tr></thead>
              <tbody>
                <tr><td><strong>22 de mayo de 2025</strong></td><td>El ataque a Cetus. Los validadores bloquean las direcciones del atacante</td></tr>
                <tr><td><strong>27 de mayo</strong></td><td>Se abre una votación entre validadores para recuperar lo congelado. El voto de la Sui Foundation no cuenta</td></tr>
                <tr><td><strong>29 de mayo</strong></td><td>Se aprueba con el 90,9 % de los votos, que pesan según las monedas que respalda cada validador</td></tr>
                <tr><td><strong>Después</strong></td><td>Una actualización de la red mueve los fondos, sin la firma del atacante, a una cartera multifirma de Cetus, la Sui Foundation y la empresa de seguridad OtterSec, para devolverlos a los afectados</td></tr>
              </tbody>
            </table>
          </div>
          <p className="gbc-fuente">
            Votación, umbral y cartera de destino: blog oficial, 27 de mayo de 2025. Cifras congeladas y enviadas a
            Ethereum: The Block, 30 de mayo de 2025.
          </p>
          <GuiaCaptura archivo="/capturas/sui/votacion-cetus-sui.webp">
            El aviso oficial de la votación, publicado el 27 de mayo de 2025: Cetus pidió a la comunidad recuperar los
            fondos congelados tras el hackeo. Votaron los validadores, con el peso de las monedas que respaldan.
          </GuiaCaptura>

          <div className="gbc-body" style={{ marginTop: 24 }}>
            <p>Hay dos formas de leerlo, y las dos son ciertas.</p>
            <ul>
              <li><strong>La buena noticia.</strong> <Anotacion tipo="underline" color="var(--menta)" animar={false}>Los usuarios recuperaron la mayor parte de lo robado.</Anotacion> En la mayoría de los hackeos de <Termino slug="defi">DeFi</Termino>, el dinero no vuelve nunca.</li>
              <li><strong>La incómoda.</strong> Se demostró que un grupo de validadores puede, en horas, bloquear una dirección y mover sus fondos sin su firma. Esta vez fue contra un ladrón. <Anotacion tipo="underline" color="var(--coral)" retraso={300}>La herramienta no distingue.</Anotacion></li>
            </ul>
            <p>
              La pregunta que deja es la que se hace a cualquier red: ¿quién puede cambiar las reglas, y cuánto le
              cuesta ponerse de acuerdo? En Sui, a 20 de diciembre de 2026, la respuesta son 121 validadores. Para
              comparar: en Bitcoin, algo así exigiría poner de acuerdo a miles de <Termino slug="nodo">nodos</Termino> y <Termino slug="minero">mineros</Termino> repartidos por el
              mundo, y su <Termino slug="gobernanza">gobernanza</Termino> es lenta precisamente por eso.
            </p>
          </div>
      </GuiaSeccion>

      {/* ── 7 ── */}
      <GuiaSeccion
        id="token"
        n={7}
        color="amarillo"
        rotulo="La moneda"
        titulo="Para qué sirve el token SUI: desbloqueos, reparto y staking"
        enUnaLinea="Circula el 41,6 % de los SUI, cada mes se liberan unos 20 millones más y el staking rinde en torno al 1,3 % al año."
      >
          <div className="gbc-body">
            <p>
              SUI tiene tres usos: pagar las comisiones, hacer <Termino slug="staking">staking</Termino> para
              asegurar la red y votar en las decisiones del protocolo. Su oferta tiene tope: nunca habrá más de 10.000
              millones. Pero en diciembre de 2026 la <Termino slug="oferta-circulante">oferta circulante</Termino> era solo
              {" "}<Anotacion tipo="circle" junta retraso={200}>el 41,6 %</Anotacion>, y el resto se va soltando en <Termino slug="liberacion-de-tokens">desbloqueos</Termino> mensuales.
            </p>
            <h3 className="gbc-sub">Cómo se repartió</h3>
            <p>
              El reparto publicado antes del lanzamiento reservaba un 50 % para la comunidad, en manos de la Sui
              Foundation. Del resto, un 20 % iba a los primeros colaboradores y un 14 % a los inversores. Quedaban
              un 10 % para la tesorería de Mysten Labs y un 6 % para un programa de acceso comunitario. En el lanzamiento circulaba en torno al 5 %.
            </p>
          </div>

          <div className="gbc-tabla-caja">
            <table className="gbc-tabla">
              <thead><tr><th>Fecha</th><th>SUI en circulación</th><th>Del total</th></tr></thead>
              <tbody>
                <tr><td><strong>Mayo de 2023</strong> (lanzamiento)</td><td>515 millones</td><td>5,1 %</td></tr>
                <tr><td><strong>Mayo de 2024</strong></td><td>2.339 millones</td><td>23,4 %</td></tr>
                <tr className="sui-fila-hoy"><td><strong>Diciembre de 2026</strong> (hoy)</td><td>4.160 millones</td><td>41,6 %</td></tr>
                <tr><td><strong>Diciembre de 2027</strong></td><td>4.372 millones</td><td>43,7 %</td></tr>
                <tr><td><strong>Diciembre de 2028</strong></td><td>4.553 millones</td><td>45,5 %</td></tr>
                <tr><td><strong>Mayo de 2030</strong> (último dato)</td><td>4.783 millones</td><td>47,8 %</td></tr>
              </tbody>
            </table>
          </div>
          <p className="gbc-fuente">
            Reparto: plan oficial de diciembre de 2022, recogido por CoinGecko. Circulación mes a mes: API oficial
            de circulación enlazada desde la web oficial, consultada el 20 de diciembre de 2026; de 2027 en adelante
            es su previsión.
          </p>

          <div className="gbc-body" style={{ marginTop: 24 }}>
            <p>
              Tres cosas se leen en esa tabla. En mayo de 2024 la circulación casi se duplicó en un solo mes: se
              acabó el primer año de bloqueo de varios grupos. Desde junio de 2026 el ritmo bajó a la mitad, de unos
              52 millones al mes a unos 23. Y en 2030 seguirá sin circular más de la mitad de los SUI: el{" "}
              <Termino slug="vesting">vesting</Termino> de la reserva va mucho más allá.
            </p>
            <p>
              <Anotacion tipo="bracket" lados="left" color="var(--azul)" relleno={[2, 6, 2, 6]} iteraciones={1}>Por eso importa distinguir la capitalización del <Termino slug="fdv">FDV</Termino>, el valor si todos
              los SUI circularan ya.</Anotacion> Con el precio del 20 de diciembre de 2026, la primera eran unos 2.380 millones
              de euros y el segundo, unos 5.720 millones.
            </p>
          </div>

          <div className="gbc-body" style={{ marginTop: 8 }}>
            <h3 className="gbc-sub">Lo que rinde el staking, frente a lo que crece la oferta</h3>
            <p>
              Aquí no hace falta montar nada para hacer staking: haces una{" "}
              <Termino slug="delegacion">delegación</Termino> a un validador desde tu cartera. Empiezas a cobrar en
              la siguiente <Termino slug="epoca">época</Termino>, que dura 24 horas, y puedes retirarte cuando
              quieras. <Anotacion tipo="underline" color="var(--menta)" animar={false}>Sui no recorta el capital de quien delega si el validador falla</Anotacion>: como mucho, pierdes las
              recompensas de esa época.
            </p>
            <p>
              Ahora la cuenta que casi nadie hace. En la época del 18 de diciembre de 2026 se repartieron 257.327 SUI
              entre 7.009 millones en staking. <Anotacion tipo="box" color="var(--lila)" grosor={2} relleno={[1, 5]} retraso={300}>Al año, eso da un 1,34 % bruto.</Anotacion> Con un validador que cobre un 10 %, te
              queda en torno al 1,2 %. Casi todo sale de una subvención que baja un 10 % cada 90 épocas; el próximo
              recorte toca hacia mediados de enero de 2027.
            </p>
          </div>

          <div className="sui-cuenta">
            <div>
              <span>Lo que rinde el staking</span>
              <strong>≈ 1,34 %</strong>
              <small>Bruto anual, antes de la comisión del validador</small>
            </div>
            <div className="es-contra">
              <span>Lo que crece la oferta circulante</span>
              <strong>≈ 5,1 %</strong>
              <small>De diciembre de 2026 a diciembre de 2027, según la previsión oficial</small>
            </div>
          </div>
          <p className="gbc-fuente">
            Cálculo propio con las recompensas de la época 1345, el stake total y la tasa de recorte de la
            subvención leídos en la red el 20 de diciembre de 2026. Es una aproximación: baja con cada recorte de la
            subvención y cambia con el stake total.
          </p>

          <div className="gbc-body" style={{ marginTop: 24 }}>
            <p>
              Fíjate en otro dato raro: hay más SUI en staking (7.009 millones) que en circulación (4.160). Es
              posible porque buena parte de lo que aún no circula también está en staking. La reserva de la
              Sui Foundation, por ejemplo, cobra recompensas, según el blog oficial. Ese peso concentrado es
              el mismo que decide las votaciones, aunque en la de Cetus el de la Fundación quedó fuera.
            </p>
          </div>


          <Postit color="coral" giro={-1.5}>
            <SimboloEstudio tipo="exclamacion" color="coral" className="postit-esquina" semilla={9} retraso={300} />
            <div className="postit-titulo">El staking no compensa los desbloqueos</div>
            <div className="postit-cuerpo">
              <p>Un 1,34 % al año protege tu peso frente a la subvención, <Anotacion tipo="underline" color="var(--coral)" grosor={2} animar={false}>pero no frente a los cerca de 20 millones de
              SUI que se liberan cada mes</Anotacion>. Y nada de eso decide el precio: en diciembre de 2026 la moneda seguía un 89 % por
              debajo de su máximo de enero de 2025.</p>
            </div>
          </Postit>
      </GuiaSeccion>

      {/* ── 8 ── */}
      <GuiaSeccion
        id="espana"
        n={8}
        color="menta"
        rotulo="Desde España"
        titulo="Comprar SUI desde España y qué declarar a Hacienda"
        enUnaLinea="Tener SUI no tributa; cobrar el staking y cambiarlo por otra moneda, sí. Se compra en euros en exchanges autorizados bajo MiCA."
      >
          <div className="gbc-body">
            <p><SimboloEstudio tipo="exclamacion" color="naranja" margen semilla={9} /><Anotacion tipo="underline" color="var(--menta)" retraso={200}>Tener SUI guardado no tributa.</Anotacion> Lo que cuenta es lo que haces con él:</p>
            <ul>
              <li><strong>Lo que cobras por el staking</strong> <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} animar={false}>se declara al recibirlo, valorado en euros ese día.</Anotacion> La Dirección General de Tributos lo trata como rendimiento del capital mobiliario (consulta V1766-22). Llega cada época, una vez al día: guarda el historial de tu cartera.</li>
              <li><strong><Anotacion tipo="underline" color="var(--coral)" retraso={500}>Cambiar SUI por otra moneda es una venta</Anotacion></strong>, aunque no pases por euros. Hacienda lo trata como una permuta, también dentro de un DEX de la propia red.</li>
              <li><strong>Entrar con zkLogin no cambia nada.</strong> La dirección sigue siendo tuya, y lo que hagas con ella se declara igual.</li>
            </ul>
            <p>
              Para comprar, usa un <Termino slug="exchange">exchange</Termino> autorizado en la Unión Europea bajo{" "}
              <Termino slug="mica">MiCA</Termino>; la CNMV publica los que pueden operar en España. Kraken, por
              ejemplo, tiene par directo SUI/EUR: el 20 de diciembre de 2026 cotizaba a 0,57 euros. Si vas a hacer
              staking, retira las monedas a una cartera de la red, como Slush, y delega desde ahí. El método de
              cálculo, los tramos y la forma de presentarlo están en la guía de{" "}
              <Link href="/guias/fiscalidad-cripto-espana"> fiscalidad de las criptomonedas en España</Link>.
            </p>
          </div>
      </GuiaSeccion>

      {/* ── 9 ── */}
      <GuiaSeccion
        id="riesgos"
        n={9}
        color="coral"
        rotulo="Lo que puede salir mal"
        titulo="Los riesgos de Sui"
        enUnaLinea="Los riesgos principales son los desbloqueos, el poder concentrado en pocos validadores y los fallos de las aplicaciones."
      >
          <div className="gbc-body">
            <ul>
              <li><strong>Los desbloqueos.</strong> <Anotacion tipo="underline" color="var(--coral)" retraso={200}>Cada mes entran unos 20 millones de SUI más en circulación</Anotacion>, y más de la mitad del total seguirá bloqueada en 2030. Son monedas nuevas que alguien puede vender.</li>
              <li><strong>Poder concentrado.</strong> La Sui Foundation y Mysten Labs controlan una parte grande de los SUI, y <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={500}>el caso Cetus demostró que los validadores pueden congelar fondos si se coordinan</Anotacion>.</li>
              <li><strong>Las aplicaciones fallan.</strong> Que Move evite ciertos errores no evita todos: Cetus perdió 223 millones por un fallo en su código.</li>
              <li><strong>zkLogin te ata a terceros.</strong> Si pierdes la sal o la cuenta del proveedor sin una vía de respaldo, pierdes la dirección.</li>
              <li><strong>La competencia.</strong> Solana, Ethereum, Aptos y otras redes buscan a los mismos usuarios y desarrolladores, y varias prometen lo mismo: rápida y barata.</li>
              <li><strong>El precio.</strong> Su <Termino slug="volatilidad">volatilidad</Termino> es la de cualquier <Termino slug="altcoin">altcoin</Termino>: en diciembre de 2026 estaba un 89 % por debajo de su máximo de enero de 2025, y un 59 % por debajo de hace un año.</li>
            </ul>
          </div>
          <DisclaimerRiesgo variante="general" />
      </GuiaSeccion>

      {/* ── 10 ── */}
      <GuiaSeccion
        id="preguntas"
        n={10}
        color="cielo"
        rotulo="Dudas sueltas"
        titulo="Preguntas frecuentes sobre Sui"
      >
        <div className="gbc-body sui-preguntas">
          <h3>¿Sui y SUI son lo mismo?</h3>
          <p>Sui es la red; SUI, su moneda. Con ella se pagan las comisiones, se hace staking y se vota.</p>
          <h3>¿Cuántos SUI habrá?</h3>
          <p>Como máximo 10.000 millones. El 20 de diciembre de 2026 circulaban 4.160 millones, el 41,6 %, y cada mes se liberan unos 20 millones más.</p>
          <h3>¿Cuánto cuesta enviar SUI?</h3>
          <p>Unos 0,0011 SUI, menos de una décima de céntimo. Si borras objetos que ya no usas, te devuelven el 99,99 % de lo que pagaste por guardarlos.</p>
          <h3>¿Puedo perder mis SUI haciendo staking?</h3>
          <p>No por la red: si el validador falla, como mucho pierdes las recompensas de esa época. Sí puedes perder por lo que haga el precio.</p>
          <h3>¿Es seguro entrar con Google?</h3>
          <p>Google no puede mover tus fondos, pero si pierdes la sal o la cuenta sin una vía de respaldo, pierdes la dirección. Pregunta quién guarda tu sal.</p>
          <h3>¿Sui es descentralizada?</h3>
          <p>Menos que Bitcoin o Ethereum. Tiene 121 validadores, y el caso Cetus demostró que, si se coordinan, pueden congelar y mover fondos.</p>
        </div>
      </GuiaSeccion>

      {/* ── Anuncio final ── */}
      <GuiaAnuncio producto="cursos" estado={d.estado} />

      {/* ── QUIZ ── */}
      <section id="quiz" className="gbc-section">
        <div className="gbc-gc">
          <h2 className="sr-only">Comprueba lo que sabes de Sui</h2>
          {d.isRegistered ? <GuideSuiQuiz /> : <GuideQuizCuenta slug={SLUG} />}
        </div>
      </section>

      <GuiaFinal slug={SLUG}>
        <GuideInteractions {...d.interacciones} />
      </GuiaFinal>

      <Footer />
    </div>
  );
}
