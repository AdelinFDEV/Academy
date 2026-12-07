import type { Metadata } from "next";
import { BarChart3, Footprints, Lightbulb } from "lucide-react";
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
import SimboloEstudio, { Llave } from "@/components/cuaderno/SimboloEstudio";
import { datosDeGuia } from "@/lib/guiaDatos";
import GuideChainlinkMediana from "./GuideChainlinkMediana";
import GuideChainlinkQuiz from "./GuideChainlinkQuiz";
import "./chainlink.css";

/**
 * Guía «Qué es Chainlink» (13-11-2026; revisada a fondo el 06-12-2026).
 * Consulta objetivo: «qué es chainlink».
 *
 * Toda la guía sigue un solo ejemplo: un préstamo que necesita saber cuánto
 * vale el ether. Lo que tiene y las demás no: el recorrido de un precio con los
 * datos reales del feed ETH/USD (31 operadores, cuánto se separan sus
 * respuestas), un simulador para intentar engañar a la red, el staking leído
 * en sus propios contratos (cupo lleno, rendimiento neto, hasta cuándo está
 * pagado), las dos cifras de «valor protegido» y por qué no coinciden, el
 * ángulo de Hacienda y un fallo real del oráculo.
 *
 * LO QUE CADUCA, y de dónde sale cada cifra (todo leído el 06-12-2026; el
 * detalle, en informes/guia-chainlink-hoja-de-datos.md):
 *  · Precio, puesto, máximo y LINK en circulación: CoinGecko.
 *  · Staking (cupos, LINK apostados, ritmo de recompensas, fecha de fin,
 *    plazos de retirada): contratos de Ethereum 0xBc10…B5e (público),
 *    0xA1d7…Dc5 (operadores) y 0x9969…d813 (bóveda de recompensas).
 *  · Operadores, respuestas y umbral del ETH/USD: data.chain.link.
 *  · Valor protegido: metrics.chain.link (Chainlink) y defillama.com/oracles.
 *  · Chainlink Reserve: metrics.chain.link/reserve (y su captura).
 * Al revisarla se cambian también HONESTOS en GuideChainlinkMediana y las
 * preguntas 2 y 5 del quiz. Las recompensas del staking están pagadas hasta el
 * 17-03-2027: después de esa fecha, revisar si se renovaron.
 */
export const metadata: Metadata = {
  alternates: { canonical: "/guias/chainlink" },
  title: "Qué es Chainlink (LINK) y para qué sirve",
  description:
    "Qué es Chainlink y para qué sirve LINK: cómo llega un precio a la blockchain con datos reales, un simulador, su staking leído en la red, Hacienda y riesgos.",
  openGraph: {
    title: "Qué es Chainlink (LINK): los oráculos explicados con un ejemplo",
    description:
      "Cómo llega un precio a una blockchain, con los datos reales de la red y un simulador para intentar engañarla. El token LINK, su staking, Hacienda y un fallo real. Con quiz.",
    type: "article",
  },
};

const SLUG = "chainlink";

const SECCIONES = [
  { id: "que-es", label: "Qué es" },
  { id: "problema", label: "El problema" },
  { id: "paso-a-paso", label: "Cómo funciona" },
  { id: "servicios", label: "Para qué sirve" },
  { id: "link", label: "El token LINK" },
  { id: "staking", label: "El staking" },
  { id: "espana", label: "Desde España" },
  { id: "fallo", label: "Cuando falla" },
  { id: "errores", label: "Ideas equivocadas" },
  { id: "riesgos", label: "Riesgos" },
  { id: "preguntas", label: "Preguntas" },
  { id: "quiz", label: "Quiz" },
];

/** El recorrido de un precio. Parámetros del ETH/USD de Ethereum: data.chain.link, 6-12-2026. */
const PASOS = [
  { titulo: "El préstamo pregunta", texto: "El contrato del préstamo necesita el precio del ether para saber si tu garantía sigue cubriendo lo que debes." },
  { titulo: "Cada operador mira por su cuenta", texto: "31 operadores independientes consultan el precio en varias empresas de datos, que a su vez lo recogen de muchos mercados." },
  { titulo: "Se quedan con el valor del medio", texto: "Hacen falta al menos 21 respuestas. Se ordenan de menor a mayor y se toma la del centro: un operador que mienta queda en un extremo." },
  { titulo: "El precio se apunta en la blockchain", texto: "Solo cuando se mueve más de un 0,5 %, o cuando pasa una hora sin cambios. Así no se paga una escritura cada segundo." },
  { titulo: "El préstamo actúa", texto: "Con ese dato, el contrato decide: todo sigue igual, o la garantía se vende para devolver lo prestado." },
];

/** Valor protegido por cada oráculo, en millones de dólares. defillama.com/oracles, 6-12-2026.
 *  `cifra` va escrita: toLocaleString("es-ES") no pone el punto a los números de cuatro cifras. */
const ORACULOS = [
  { nombre: "Chainlink", millones: 26_739, cifra: "26.739" },
  { nombre: "Chronicle", millones: 3_217, cifra: "3.217" },
  { nombre: "Pyth", millones: 2_517, cifra: "2.517" },
  { nombre: "RedStone", millones: 2_305, cifra: "2.305" },
];
const ORACULOS_MAX = Math.max(...ORACULOS.map((o) => o.millones));

/** Las tres ideas equivocadas: la frase que se oye y lo que pasa de verdad. */
const IDEAS = [
  {
    mal: "«Si Chainlink se usa mucho, LINK tiene que subir»",
    bien: "El uso de la red y el precio del token son cosas distintas. Las aplicaciones pueden pagar en otras monedas, y la Chainlink Reserve convierte en LINK solo una parte de esos ingresos. Que una tecnología triunfe no garantiza nada sobre su moneda.",
  },
  {
    mal: "«Chainlink es descentralizado, así que no depende de nadie»",
    bien: "Los operadores de cada servicio no se apuntan libremente: se seleccionan. Y los cambios en la configuración los aprueba un grupo reducido de firmantes. Es mucho más robusto que un solo servidor, pero no es una red abierta como Bitcoin.",
  },
  {
    mal: "«Con el staking, si el oráculo falla me compensan»",
    bien: "El staking cubre hoy un único precio, el del ether en dólares en Ethereum, y el castigo es de 700 LINK por operador. Si usas una aplicación que depende de cualquier otro dato y ese dato falla, no hay fianza que responda por ti.",
  },
];

export default async function ChainlinkPage() {
  const d = await datosDeGuia(SLUG);

  return (
    <div className="gbc-wrap">
      <GuideBreadcrumbJsonLd slug={SLUG} />
      <SiteNav {...d.nav} />

      <GuiaIndice slug={SLUG} secciones={SECCIONES} />

      <header className="gbc-hero">
        <h1 className="gbc-hero-title">
          Qué es Chainlink (LINK)<br />
          <span className="gbc-hero-gold">explicado con un solo ejemplo</span>
        </h1>
        <p className="gbc-respuesta">
          <SimboloEstudio tipo="estrella" margen className="gbc-respuesta-estrella" retraso={200} />
          <strong><Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>Chainlink es la red que le dice a las blockchains lo que pasa fuera de ellas.</Anotacion></strong> <Anotacion tipo="underline" color="var(--azul)" grosor={2} retraso={1300}>Una
          blockchain no puede consultar el precio de nada ni ningún otro dato del mundo</Anotacion>: alguien tiene que
          traérselo. Chainlink lo hace con decenas de operadores independientes que se vigilan entre sí, y{" "}
          <strong>LINK</strong> es la moneda con la que se les paga y con la que responden si fallan.
        </p>
        <p className="gbc-revisado">Revisada el <strong>6 de diciembre de 2026</strong> · Datos: Chainlink, sus contratos en Ethereum, DefiLlama y CoinGecko</p>
      </header>

      {/* ── 1 ── */}
      <GuiaSeccion
        id="que-es"
        pegatina="/cuaderno/eslabon-mensajero-pegatina.webp"
        n={1}
        color="cielo"
        rotulo="Lo básico"
        titulo="Qué es Chainlink y por qué no es una blockchain"
        enUnaLinea="Chainlink no es una blockchain: es un servicio de datos para ellas, y LINK es la moneda con la que se paga y se responde."
      >
        <div className="gbc-body">
          <p>
            Lo primero que hay que deshacer es un malentendido. <Termino slug="bitcoin">Bitcoin</Termino>, Ethereum o Solana son{" "}
            <Termino slug="blockchain">blockchains</Termino>: redes con su propio registro. <Anotacion tipo="box" color="var(--lila)" grosor={2} relleno={[1, 5]} junta retraso={300}>Chainlink no.</Anotacion> Es un
            servicio que trabaja <strong>para</strong> ellas.
          </p>
          <p>
            <Anotacion tipo="underline" color="var(--azul)" grosor={2} retraso={200}>Su oficio es el de un <Termino slug="oraculo">oráculo</Termino>: llevar datos de fuera a los
            programas que viven en una blockchain</Anotacion>. Lo fundaron Sergey Nazarov y Steve Ellis, que publicaron su
            diseño en 2017 y vendieron parte de las monedas en una <Termino slug="ico">ICO</Termino> ese mismo año.
            Funciona sobre Ethereum desde el 30 de mayo de 2019, y hoy da servicio a decenas de redes.
          </p>
          <p>
            No es un producto que uses tú directamente. Es una pieza que usan las aplicaciones, y por eso casi
            nadie la ve. Pero si has pedido un préstamo en una aplicación de finanzas descentralizadas
            (<Termino slug="defi">DeFi</Termino>), es muy probable que el precio que decidió tu suerte viniera
            de Chainlink.
          </p>
        </div>

        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Chainlink en cifras</th><th>Diciembre de 2026</th></tr></thead>
            <tbody>
              <tr><td><strong>Puesto por <Termino slug="market-cap">capitalización</Termino></strong></td><td>15.º</td></tr>
              <tr><td><strong>Precio de 1 LINK</strong></td><td>7,02 € (7,59 dólares)</td></tr>
              <tr><td><strong>LINK que existen</strong></td><td>1.000 millones, y no se crearán más</td></tr>
              <tr><td><strong>LINK <Termino slug="oferta-circulante">en circulación</Termino></strong></td><td>766,8 millones, el 77 %</td></tr>
              <tr><td><strong>Dinero que depende de sus precios</strong></td><td>46.370 millones de dólares, según Chainlink</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">
          Precio, puesto y monedas: CoinGecko, 6 de diciembre de 2026. Dinero protegido: panel de métricas de
          Chainlink, actualizado en diciembre de 2026.
        </p>
      </GuiaSeccion>

      {/* ── 2 ── */}
      <GuiaSeccion
        id="problema"
        n={2}
        color="lila"
        rotulo="Por qué existe"
        titulo="El problema del oráculo: una blockchain no ve el mundo"
        enUnaLinea="Un contrato solo conoce lo que hay en su cadena, así que quien le trae el precio decide sobre el dinero de todos."
      >
        <div className="gbc-body">
          <p>
            <Anotacion tipo="underline" color="var(--lila)" grosor={2} retraso={200}>Un <Termino slug="smart-contract">contrato inteligente</Termino> solo conoce lo que está escrito en
            su propia blockchain.</Anotacion> No puede abrir una web, ni llamar a un banco, ni mirar a cuánto cotiza nada.
            Está hecho así a propósito: todos los ordenadores de la red tienen que llegar al mismo resultado,
            y eso es imposible si cada uno consulta internet por su cuenta.
          </p>
          <p>
            Sigamos un ejemplo durante toda la guía. El 6 de diciembre de 2026 un ether valía unos 1.450
            dólares. Dejas 1 ether como <Termino slug="colateral">garantía</Termino> y pides prestados 1.000
            dólares. El contrato tiene una regla: si tu ether pasa a valer menos de 1.250, lo vende para
            devolver el préstamo. Eso es una <Termino slug="liquidacion">liquidación</Termino>.
          </p>
          <p>
            La pregunta es evidente: <strong>¿cómo sabe el contrato cuánto vale el ether?</strong> Alguien tiene
            que decírselo. <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>Y quien se lo diga tiene un poder enorme.</Anotacion> Si un único servidor le da un precio falso
            durante un minuto, puede provocar liquidaciones por millones y quedarse con las garantías.
          </p>
          <p>
            Tampoco sirve leer el precio de un solo mercado de la propia blockchain. Con un{" "}
            <Termino slug="prestamo-flash">préstamo flash</Termino>, alguien puede pedir millones sin garantía,
            mover el precio de ese mercado durante una sola operación y devolverlo todo antes de que acabe. Así
            se vaciaron varias aplicaciones entre 2020 y 2022.
          </p>
        </div>
        <Postit color="coral" giro={1.5}>
          <SimboloEstudio tipo="exclamacion" color="coral" className="postit-esquina" retraso={400} />
          <div className="postit-titulo">El punto débil de cualquier aplicación</div>
          <div className="postit-cuerpo">
            <p>De nada sirve que una blockchain sea imposible de manipular si el dato que la alimenta viene de
            un solo sitio. <Anotacion tipo="underline" color="var(--coral)" grosor={2} animar={false}>La aplicación es tan segura como su oráculo.</Anotacion></p>
          </div>
        </Postit>
      </GuiaSeccion>

      {/* ── 3 ── */}
      <GuiaSeccion
        id="paso-a-paso"
        pegatina="/cuaderno/pajaros-cable-pegatina.webp"
        n={3}
        color="menta"
        rotulo="Cómo funciona"
        titulo="Cómo funciona Chainlink, paso a paso"
        enUnaLinea="Decenas de operadores dan el precio por separado y se usa el valor del medio: para falsearlo hay que comprar a más de la mitad."
      >
        <div className="gbc-body">
          <p>
            La respuesta de Chainlink es no fiarse de nadie en concreto. En lugar de un servidor, pregunta a
            muchos y se queda con el valor del centro. Así llega el precio del ether a tu préstamo, con los
            datos reales del precio ETH/USD que Chainlink publica en Ethereum:
          </p>
        </div>

        <PanelDatos
          color="cielo"
          icono={<Footprints size={20} strokeWidth={2.6} />}
          rotulo="El recorrido de un precio"
          titulo="De los mercados a tu préstamo, en cinco pasos"
        >
          <ol className="link-pasos gbc-pasteles">
            {PASOS.map((p, i) => (
              <li key={p.titulo}>
                <span aria-hidden="true">{i + 1}</span>
                <h3>{p.titulo}</h3>
                <p>{p.texto}</p>
              </li>
            ))}
          </ol>
        </PanelDatos>
        <p className="gbc-fuente">
          Operadores, respuestas mínimas y umbral del precio ETH/USD en Ethereum: página del dato en
          data.chain.link, 6 de diciembre de 2026.
        </p>

        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            Lo miramos en directo. El 6 de diciembre de 2026, a las 19:53 (hora universal), respondieron 30 de
            los 31 operadores. <Anotacion tipo="underline" color="var(--menta)" grosor={2} animar={false}>La respuesta más baja fue 1.453,37 dólares y la más alta, 1.453,78: 41 céntimos
            de diferencia, un 0,03 %.</Anotacion> El precio publicado fue 1.453,68. Cuando todos son honestos, todos dicen
            casi lo mismo, y por eso uno que mienta salta a la vista.
          </p>
          <p>
            <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={200}>El paso 3 es el que lo sostiene todo.</Anotacion> Se usa el valor del medio, la <Termino slug="mediana">mediana</Termino>, y no la media, por una
            razón concreta: <Anotacion tipo="underline" color="var(--lila)" grosor={2} retraso={700}>un solo mentiroso puede arrastrar una media, pero no puede mover el valor del
            centro</Anotacion>. Con 31 operadores, para falsear el precio habría que poner de acuerdo a 16 a la vez. Compruébalo
            en pequeño: haz mentir a los <Termino slug="nodo">nodos</Termino>, de uno en uno, y mira cuántos hacen falta:
          </p>
        </div>

        <Practica titulo="Intenta engañar a la red">
          <GuideChainlinkMediana />
        </Practica>

        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            Con siete nodos hacen falta cuatro mentirosos, y con 31, dieciséis. El método no hace imposible el
            engaño: lo encarece. Por eso importa tanto quiénes son los operadores, y por eso Chainlink les pide
            una fianza en LINK, como se explica más abajo.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── Anuncio de media guía ── */}
      <GuiaAnuncio producto="portfolio" variante="compacto" estado={d.estado} />

      {/* ── 4 ── */}
      <GuiaSeccion
        id="servicios"
        n={4}
        color="amarillo"
        rotulo="Lo que hace hoy"
        titulo="Para qué sirve Chainlink, más allá de los precios"
        enUnaLinea="Además de precios, Chainlink comprueba reservas, mueve datos entre redes y sortea al azar; y protege más dinero que cualquier otro oráculo."
      >
        <div className="gbc-body">
          <p>
            Los precios fueron el primer servicio y siguen siendo el más usado. Con los años, la misma idea,
            varios operadores independientes que se comprueban entre sí, se ha aplicado a otros problemas:
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Servicio</th><th>Qué resuelve</th><th>Quién lo usa</th></tr></thead>
            <tbody>
              <tr><td><strong>Precios</strong></td><td>A cuánto cotiza un activo</td><td>Préstamos, <Termino slug="stablecoin">stablecoins</Termino>, derivados</td></tr>
              <tr><td><strong>Mensajes entre redes (CCIP)</strong></td><td>Mover monedas y datos de una blockchain a otra: la <Termino slug="interoperabilidad">interoperabilidad</Termino></td><td>Bancos y emisores de activos; hace de <Termino slug="bridge">puente</Termino> entre redes</td></tr>
              <tr><td><strong>Prueba de reservas</strong></td><td>Comprobar que lo que respalda a una moneda existe de verdad: la <Termino slug="prueba-de-reservas">prueba de reservas</Termino></td><td>Stablecoins y bitcoin o fondos «envueltos»</td></tr>
              <tr><td><strong>Azar verificable</strong></td><td>Un número aleatorio que nadie puede amañar</td><td>Juegos, sorteos y repartos de <Termino slug="nft">NFT</Termino></td></tr>
              <tr><td><strong>Automatización</strong></td><td>Ejecutar un contrato a una hora o cuando pasa algo</td><td>Cualquier aplicación que no quiera depender de una persona</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            El de los mensajes entre redes es el que más ha crecido, porque es el que interesa a la banca para
            la <Termino slug="tokenizacion">tokenización</Termino>. El 9 de julio de 2026, Swift, la red que usan
            los bancos para enviarse pagos, dio por listo su propio registro sobre blockchain, con 17 bancos
            preparados para probar pagos internacionales con <Termino slug="token-de-deposito">depósitos tokenizados</Termino>. Chainlink
            ofrece una de las formas de conectarse a él. <Anotacion tipo="underline" color="var(--coral)" grosor={2} retraso={200}>Que haya pruebas no significa que los bancos lo usen a diario</Anotacion>:
            la liquidación final sigue pasando por los sistemas de siempre, y así hay que leerlo.
          </p>
          <p>
            ¿Cuánto dinero depende de Chainlink? Hay dos respuestas. Chainlink dice que 46.370 millones de
            dólares. DefiLlama, que cuenta solo el dinero depositado en aplicaciones que usan sus precios, da
            26.739 millones. <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} animar={false}>Con la cuenta más estricta, Chainlink protege ocho veces más que el siguiente oráculo:</Anotacion>
          </p>
        </div>

        <PanelDatos
          color="lila"
          icono={<BarChart3 size={20} strokeWidth={2.6} />}
          rotulo="Dinero que depende de cada oráculo"
          titulo="Chainlink, 26.739 millones de dólares en 548 aplicaciones"
        >
          <ul className="link-barras gbc-pasteles">
            {ORACULOS.map((o) => (
              <li key={o.nombre}>
                <span className="link-barra-nombre">{o.nombre}</span>
                <span className="link-barra" aria-hidden="true"><i style={{ width: `${(o.millones / ORACULOS_MAX) * 100}%` }} /></span>
                <strong>{o.cifra} M$</strong>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <p className="gbc-fuente">
          Valor protegido por cada oráculo, en millones de dólares: DefiLlama, 6 de diciembre de 2026. La cifra
          de Chainlink: su panel de métricas, diciembre de 2026.
        </p>
      </GuiaSeccion>

      {/* ── 5 ── */}
      <GuiaSeccion
        id="link"
        n={5}
        color="cielo"
        rotulo="La moneda"
        titulo="Para qué sirve el token LINK y cuántos hay"
        enUnaLinea="LINK sirve para pagar los datos y como fianza de quien los da; hay 1.000 millones y una cuarta parte aún no circula."
      >
        <div className="gbc-body">
          <p>
            LINK tiene dos trabajos. El primero es <strong><Anotacion tipo="circle" junta retraso={200}>pagar</Anotacion></strong>: las aplicaciones que quieren datos
            pagan por ellos, y los operadores cobran en LINK. El segundo es <strong><Anotacion tipo="circle" junta animar={false}>responder</Anotacion></strong>: quien
            participa puede dejar LINK bloqueado como fianza, y perder una parte si el servicio falla. Eso es
            su <Termino slug="staking">staking</Termino>, y tiene su propio apartado.
          </p>
          <p>
            Existen 1.000 millones de LINK como máximo, creados todos en 2017. No se crean más. En diciembre de
            2026 circulaban 766,8 millones; <Anotacion tipo="underline" color="var(--lila)" grosor={2} animar={false}>los otros 233 millones siguen en carteras de la empresa y
            del proyecto</Anotacion>, y salen poco a poco a la circulación para pagar a los operadores, el staking y el
            desarrollo.
          </p>
          <p>
            Desde agosto de 2025 hay además una <strong>Chainlink Reserve</strong>: una cartera que recibe cada
            semana LINK comprados con lo que cobra la red, tanto a empresas como a aplicaciones. Es la respuesta
            del proyecto a la pregunta de siempre, qué gana el token cuando la red gana dinero.
          </p>
        </div>

        <GuiaCaptura archivo="/capturas/chainlink/chainlink-reserve-link-acumulados.webp">
          El panel oficial de la Chainlink Reserve: 7,06 millones de LINK acumulados, comprados a una media de
          11,11 dólares, con una entrada nueva cada semana.
        </GuiaCaptura>

        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            <SimboloEstudio tipo="estrella" color="naranja" margen semilla={12} animar={false} />
            Pongamos la cifra en su sitio. La última entrada, el 3 de diciembre, fue de 134.682 LINK, algo más de
            un millón de dólares. Al ritmo de las últimas semanas, unos 120.000 LINK cada siete días, son
            unos 6 millones al año. <Anotacion tipo="underline" color="var(--lila)" grosor={2} retraso={300}>Es menos del 1 % de lo que circula</Anotacion>. La Reserve demuestra que la red cobra;
            no basta para mover el precio por sí sola.
          </p>
        </div>
        <p className="gbc-fuente">
          Monedas: CoinGecko, 6 de diciembre de 2026. Reserve: panel de la Chainlink Reserve, entradas de
          octubre a diciembre de 2026. La cuenta anual es nuestra.
        </p>
      </GuiaSeccion>

      {/* ── 6 ── */}
      <GuiaSeccion
        id="staking"
        n={6}
        color="lila"
        rotulo="Lo que rinde de verdad"
        titulo="El staking de LINK: cuánto rinde y por qué casi nadie puede entrar"
        enUnaLinea="El staking de LINK paga un 4,32 % neto, pero el cupo público está lleno y solo respalda el precio del ether."
      >
        <div className="gbc-body">
          <p>
            El staking de Chainlink paga <strong><Anotacion tipo="box" color="var(--lila)" grosor={2} relleno={[1, 4]} animar={false}>un 4,32 % al año en LINK</Anotacion></strong> a quien entra
            en el cupo público. Lo hemos leído directamente en sus contratos de Ethereum, no en una web de
            terceros, y la cuenta sale así: la bóveda reparte 1,77 millones de LINK al año entre los 40,875
            millones del cupo público. Es un 4,5 %, del que un 4 % pasa a los operadores. Queda un 4,32 %.
          </p>
          <p>
            El problema está en la palabra «cupo». <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>El 6 de diciembre de 2026 el cupo público tenía 40.874.991
            LINK de 40.875.000: lleno.</Anotacion> Solo se puede entrar cuando alguien sale.
          </p>
        </div>

        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>El staking de LINK</th><th>Cómo está el 6 de diciembre de 2026</th></tr></thead>
            <tbody>
              <tr><td><strong>Cupo público</strong></td><td>40.875.000 LINK, lleno. Cada persona, de 1 a 15.000 LINK</td></tr>
              <tr><td><strong>Cupo de los operadores</strong></td><td>4.125.000 LINK; tienen 1.694.261</td></tr>
              <tr><td><strong>Cuánto paga</strong></td><td>4,32 % al año, neto, en LINK</td></tr>
              <tr><td><strong>Hasta cuándo está pagado</strong></td><td>Hasta el 17 de marzo de 2027, con las recompensas que hay depositadas</td></tr>
              <tr><td><strong>Qué protege</strong></td><td><Anotacion tipo="underline" color="var(--lila)" grosor={2} animar={false}>Solo el precio de ETH en dólares en Ethereum</Anotacion></td></tr>
              <tr><td><strong>Qué arriesga un operador</strong></td><td>700 LINK si ese precio falla. Al público no se le castiga: no hay <Termino slug="slashing">slashing</Termino> para él</td></tr>
              <tr><td><strong>Cuánto tarda la retirada</strong></td><td>28 días de espera y, después, 7 días para retirar</td></tr>
              <tr><td><strong>Rampa</strong></td><td>Las recompensas se ganan enteras a partir de 90 días; si sales antes, pierdes parte</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">
          Cupos, LINK apostados, ritmo de recompensas, fecha de fin y plazos: contratos del staking en Ethereum,
          leídos el 6 de diciembre de 2026. Mínimos, máximos, castigo y rampa: anuncio oficial de la versión 0.2,
          en vigor desde finales de 2023.
        </p>

        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            Con números: 1.000 LINK dentro del cupo cobrarían 43,2 LINK en un año. A 7,02 € son unos 303 €.
            Ahora, la otra mitad de la cuenta. LINK vale hoy un 86 % menos que en su máximo de 2021, y{" "}
            <Anotacion tipo="underline" color="var(--coral)" grosor={2} animar={false}>un 4 % al año no compensa una caída así</Anotacion>. Además, lo que paga el staking no son
            monedas nuevas: lo deposita el proyecto desde sus carteras, las mismas que van alimentando la circulación.
          </p>
        </div>

        <Postit color="amarillo" giro={-1.5}>
          <SimboloEstudio tipo="nb" color="naranja" className="postit-esquina" retraso={400} />
          <div className="postit-titulo">Lo que esto significa si vas a comprar LINK</div>
          <div className="postit-cuerpo">
            <p><Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} animar={false}>Comprar LINK no significa poder ponerlo a rendir.</Anotacion> El staking que existe es una primera
            versión, con un cupo pequeño, una sola garantía y recompensas pagadas por meses. Lo que ofrezca un{" "}
            <Termino slug="exchange">exchange</Termino> con el nombre de «staking de LINK» es un producto suyo, no este.</p>
          </div>
        </Postit>
      </GuiaSeccion>

      {/* ── 7 ── */}
      <GuiaSeccion
        id="espana"
        n={7}
        color="amarillo"
        rotulo="Si declaras en España"
        titulo="Chainlink desde España: cómo se compra y qué paga a Hacienda"
        enUnaLinea="Compra en una plataforma autorizada: vender o cambiar LINK es ganancia o pérdida, y lo cobrado por staking, rendimiento."
      >
        <div className="gbc-body">
          <p>
            Desde España, LINK se compra en una plataforma autorizada y tributa como cualquier otra
            criptomoneda: no hay nada particular por ser Chainlink. Lo que sí conviene saber son tres cosas.
          </p>
          <p>
            <strong>Dónde.</strong> Desde el 1 de julio de 2026, en España solo pueden vender criptomonedas las
            plataformas autorizadas bajo el reglamento europeo <Termino slug="mica">MiCA</Termino>. Antes de
            enviar dinero, comprueba que la tuya figura en el registro de la CNMV.
          </p>
          <p>
            <strong>Los fondos cotizados.</strong> En Estados Unidos cotizan desde diciembre de 2025 fondos de
            LINK, como los de Grayscale y Bitwise, parecidos a los <Termino slug="etf-de-bitcoin">ETF de Bitcoin</Termino>.
            Desde España, un particular normalmente no puede comprarlos: los brókeres europeos no ofrecen
            fondos estadounidenses sin el documento de datos que exige la norma europea.
          </p>
          <p>
            <strong>Los impuestos.</strong> Lo cobrado por staking es, según el criterio general de la Dirección
            General de Tributos (consulta V1766-22), un{" "}
            <Termino slug="rendimiento-del-capital-mobiliario">rendimiento del capital mobiliario</Termino>. No hay
            una consulta sobre el staking de LINK en concreto.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Lo que haces</th><th>Lo que ve Hacienda</th></tr></thead>
            <tbody>
              <tr><td><strong>Vendes LINK o lo cambias por otra criptomoneda</strong></td><td>Una <Termino slug="ganancia-patrimonial">ganancia o pérdida patrimonial</Termino>, calculada con el método <Termino slug="fifo">FIFO</Termino></td></tr>
              <tr><td><strong>Cobras recompensas de staking</strong></td><td>Un rendimiento, por su valor en euros el día en que lo recibes</td></tr>
              <tr><td><strong>Metes LINK en el staking o lo sacas</strong></td><td>Nada: las monedas siguen siendo tuyas</td></tr>
              <tr><td><strong>Guardas LINK en tu propia cartera</strong></td><td>No cuenta para el <Termino slug="modelo-721">modelo 721</Termino>, que solo mira lo que te guarda una plataforma extranjera</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            Con el ejemplo de antes: 43,2 LINK cobrados en un año, a 7,02 €, son 303 € de rendimiento. Al 19 %
            del primer tramo del ahorro, unos 58 € de impuesto. Cómo se apunta cada cobro, y qué pasa al
            vender, está en la guía de <Link href="/guias/fiscalidad-cripto-espana">fiscalidad cripto en España</Link>.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── 8 ── */}
      <GuiaSeccion
        id="fallo"
        n={8}
        color="menta"
        rotulo="Un caso real"
        titulo="Cuando el oráculo falla: lo que pasó en mayo de 2022"
        enUnaLinea="En 2022 el precio de LUNA se quedó clavado en su mínimo, y dos aplicaciones perdieron casi 20 millones por fiarse de él."
      >
        <div className="gbc-body">
          <p>
            En mayo de 2022 se hundió la criptomoneda LUNA: en pocos días pasó de valer decenas de dólares a
            fracciones de céntimo. El precio que Chainlink daba de LUNA tenía un suelo de seguridad, un mínimo
            por debajo del cual dejaba de bajar. Estaba en <Anotacion tipo="circle" junta retraso={200}>0,10 dólares</Anotacion>.
          </p>
          <p>
            Cuando LUNA cayó por debajo, <Anotacion tipo="underline" color="var(--lila)" grosor={2} animar={false}>el oráculo siguió diciendo 0,10 mientras en el mercado valía unas
            diez veces menos</Anotacion>. Hubo quien lo aprovechó: compró LUNA casi regalada, la dejó como garantía en
            aplicaciones de préstamos que la valoraban a 0,10 y se llevó dinero bueno. Venus, en BNB Chain,
            perdió unos 11,2 millones de dólares, y Blizz Finance, en Avalanche, unos 8,3 millones y cerró.
          </p>
          <p>
            <Anotacion tipo="bracket" lados="left" color="var(--menta)" relleno={[2, 6, 2, 6]} iteraciones={1}>
              La lección no es que Chainlink mintiera: el precio lo dieron sus nodos tal como estaba
              configurado. La lección es que un oráculo es una pieza más que puede fallar, y que la
              responsabilidad se reparte entre quien da el dato y la aplicación que decide fiarse de él sin
              comprobar si sigue moviéndose.
            </Anotacion>
          </p>
        </div>
        <p className="gbc-fuente">
          Pérdidas: análisis de Halborn y comunicados de Venus y Blizz Finance, mayo de 2022.
        </p>
      </GuiaSeccion>

      {/* ── 9 ── */}
      <GuiaSeccion
        id="errores"
        n={9}
        color="cielo"
        rotulo="El error típico"
        titulo="Tres ideas equivocadas sobre Chainlink"
        enUnaLinea="Que la red se use no sube el precio, que esté repartida no la hace abierta, y su staking no te cubre a ti."
      >
        <PanelDatos
          color="coral"
          icono={<Lightbulb size={20} strokeWidth={2.6} />}
          rotulo="Lo que se oye, y lo que pasa"
          titulo="Tres frases que conviene desmontar"
        >
          <ul className="link-ideas gbc-pasteles">
            {IDEAS.map((idea, i) => (
              <li key={idea.mal}>
                <p className="link-idea-mal"><Anotacion tipo="underline" error color="var(--coral)" grosor={2.5} iteraciones={1} retraso={i * 250}>{idea.mal}</Anotacion></p>
                <p><SimboloEstudio tipo="check" color="menta" className="link-idea-check" semilla={4 + i} animar={false} />{idea.bien}</p>
              </li>
            ))}
          </ul>
        </PanelDatos>
      </GuiaSeccion>

      {/* ── 10 ── */}
      <GuiaSeccion
        id="riesgos"
        n={10}
        color="coral"
        rotulo="Lo que puede salir mal"
        titulo="Los riesgos de Chainlink y de LINK"
        enUnaLinea="Chainlink es la pieza más usada de su oficio, y por eso su fallo arrastraría a muchos; LINK ha perdido el 86 % desde su máximo."
      >
        <div className="gbc-body">
          <p>
            Los riesgos de Chainlink son de dos tipos: los de la red, que afectan a quien usa aplicaciones, y
            los del token, que afectan a quien compra LINK.
          </p>
          <Llave color="azul" semilla={9}>
          <ul>
            <li><strong>Demasiado depende de él.</strong> Es el oráculo de buena parte de las finanzas descentralizadas. <Anotacion tipo="underline" color="var(--coral)" grosor={2} retraso={200}>Un fallo grave no afectaría a una aplicación, sino a muchas a la vez.</Anotacion></li>
            <li><strong>La competencia.</strong> Pyth, RedStone o Chronicle ofrecen datos más rápidos o más baratos, y algunas aplicaciones ya combinan varios oráculos.</li>
            <li><strong>El control.</strong> Quién opera cada precio y cómo se configura lo decide un grupo pequeño. Es eficaz, y es un punto de confianza.</li>
            <li><strong>Las monedas por salir.</strong> 233 millones de LINK, algo más del 30 % de lo que circula, están aún en carteras del proyecto. Cada vez que salen, pueden acabar vendidas.</li>
            <li><strong>El vínculo entre el token y el negocio.</strong> <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>Lo que LINK captura de los ingresos de la red sigue siendo la gran pregunta abierta para quien lo compra.</Anotacion></li>
            <li><strong>El precio.</strong> LINK marcó su <Termino slug="ath">máximo histórico</Termino>, 52,70 dólares, en mayo de 2021. El 6 de diciembre de 2026 valía 7,59: <Anotacion tipo="circle" junta animar={false}>un 86 % menos</Anotacion>. Su <Termino slug="volatilidad">volatilidad</Termino> es la de cualquier criptomoneda.</li>
          </ul>
          </Llave>
        </div>
        <p className="gbc-fuente">
          Precio y máximo: CoinGecko, 6 de diciembre de 2026. LINK fuera de circulación: 1.000 millones menos
          los 766,8 que da CoinGecko.
        </p>
        <DisclaimerRiesgo variante="general" />
      </GuiaSeccion>

      {/* ── 11 ── */}
      <GuiaSeccion
        id="preguntas"
        pegatina="/cuaderno/buho-pregunta-pegatina.webp"
        n={11}
        color="lila"
        rotulo="Dudas sueltas"
        titulo="Preguntas frecuentes sobre Chainlink y LINK"
      >
        <div className="gbc-body link-preguntas">
          <h3>¿Chainlink tiene su propia blockchain?</h3>
          <p>
            No. Funciona encima de otras, como <Link href="/guias/ethereum">Ethereum</Link> o{" "}
            <Link href="/guias/solana">Solana</Link>, y LINK es un token de Ethereum que también se puede llevar a
            otras redes. Lo que tiene es su propia red de operadores, que no guarda monedas de nadie.
          </p>
          <h3>¿Cuántos LINK hay y cuántos quedan por salir?</h3>
          <p>
            Hay 1.000 millones, todos creados en 2017. En diciembre de 2026 circulaban 766,8 millones; el resto
            está en carteras del proyecto y sale poco a poco a la circulación.
          </p>
          <h3>¿Qué diferencia hay entre Chainlink y Pyth?</h3>
          <p>
            Los dos llevan precios a las blockchains. Pyth recoge los datos directamente de quienes negocian,
            como exchanges y empresas de trading, y los actualiza muy deprisa. Chainlink lleva más años, cubre
            más servicios y protege más dinero: según DefiLlama, unas diez veces más que Pyth.
          </p>
          <h3>¿Se puede perder LINK haciendo staking?</h3>
          <p>
            En el cupo público, por el staking en sí, no: el castigo es solo para los operadores. Sí puedes
            perder valor si el precio cae, parte de las recompensas si sales antes de 90 días, o las monedas si
            falla el contrato o si las dejas en un exchange que quiebra.
          </p>
          <h3>¿Qué tiene que ver Chainlink con Swift?</h3>
          <p>
            Swift prueba con 17 bancos su propio registro sobre blockchain para pagos internacionales, y
            Chainlink ofrece una forma de conectarse a él. Son pruebas: en diciembre de 2026 no había un uso
            diario ni un volumen publicado.
          </p>
          <h3>¿Para qué sirve Chainlink si ya hay blockchains?</h3>
          <p>
            Para lo que ellas no pueden hacer solas: saber qué pasa fuera. Sin un oráculo, una blockchain no
            puede saber el precio de nada, el resultado de un partido ni si una reserva existe. Cómo funciona
            una blockchain por dentro lo explica la guía <Link href="/guias/que-es-la-blockchain">qué es la blockchain</Link>.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── Anuncio final ── */}
      <GuiaAnuncio producto="cursos" estado={d.estado} />

      {/* ── QUIZ ── */}
      <section id="quiz" className="gbc-section">
        <div className="gbc-gc">
          <h2 className="sr-only">Comprueba lo que sabes de Chainlink</h2>
          {d.isRegistered ? <GuideChainlinkQuiz /> : <GuideQuizCuenta slug={SLUG} />}
        </div>
      </section>

      <GuiaFinal slug={SLUG}>
        <GuideInteractions {...d.interacciones} />
      </GuiaFinal>

      <Footer />
    </div>
  );
}
