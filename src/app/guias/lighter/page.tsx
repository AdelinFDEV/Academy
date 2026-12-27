import type { Metadata } from "next";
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
import GuiaNota from "@/components/guias/GuiaNota";
import { datosDeGuia } from "@/lib/guiaDatos";
import GuideLighterCoste from "./GuideLighterCoste";
import GuideLighterQuiz from "./GuideLighterQuiz";
import "./lighter.css";

/**
 * Guía «Qué es Lighter (LIT)» (27-12-2026).
 * Consulta objetivo: «lighter lit».
 *
 * «Lighter» también es «mechero» en inglés, y LIT fue antes el token de Litentry
 * y el de Lit Protocol. La consulta con las dos palabras es la que no se confunde.
 *
 * Lo que tiene y las demás no: lo que cuesta de verdad operar «sin comisión», con
 * la financiación y el libro medidos en su API; qué demuestran las pruebas y qué
 * no; el uso mes a mes, con la caída tras el airdrop; el desbloqueo que empieza
 * ahora, con las fechas que se contradicen; y la trampa del «LIT/EUR» de Kraken.
 *
 * LO QUE CADUCA, y de dónde sale cada cifra (todo leído el 27-12-2026; el
 * detalle, en informes/guia-lighter-hoja-de-datos.md):
 *  · Precio, puesto, máximo y monedas en circulación: CoinGecko.
 *  · Comisiones, esperas y uso de LIT: docs.lighter.xyz.
 *  · Volumen, cuentas activas, financiación, diferencia de precio, LIT bloqueados y
 *    fondo LLP: API pública de Lighter.
 *  · Interés abierto, comisiones e ingresos: DefiLlama.
 *  · Quién cambia el contrato, etapa y salida de emergencia: ETHBEAT.
 *  · Quemas: transferencias a 0x…dEaD en Ethereum. Hay una nueva cada trimestre.
 *  · Desbloqueo: publicación de Lighter del 30-12-2025. La primera entrega se
 *    contradice entre calendarios: revisar en febrero de 2027.
 *  · Disponibilidad en España: API de Kraken y Bitvavo. Normas: BOE y ESMA.
 * Al revisarla se cambian también las constantes de GuideLighterCoste.
 */
export const metadata: Metadata = {
  alternates: { canonical: "/guias/lighter" },
  title: "Qué es Lighter (LIT): perpetuos sin comisión",
  description:
    "Qué es Lighter y para qué sirve LIT, su token: cómo funciona, lo que cuesta de verdad operar sin comisión, quién controla el contrato y el gran desbloqueo.",
  openGraph: {
    title: "Qué es Lighter (LIT): la plataforma de perpetuos sin comisión",
    description:
      "Cuánto pagas aunque la comisión sea cero, qué demuestran sus pruebas, quién puede cambiar el contrato y cuántos LIT van a salir. Con calculadora y quiz.",
    type: "article",
    images: [{ url: "/guias/lighter-cuaderno.webp", width: 1600, height: 845, alt: "Portada de la guía: ¿Qué es Lighter?" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Qué es Lighter (LIT): la plataforma de perpetuos sin comisión",
    description:
      "Cuánto pagas aunque la comisión sea cero, qué demuestran sus pruebas, quién puede cambiar el contrato y cuántos LIT van a salir. Con calculadora y quiz.",
    images: ["/guias/lighter-cuaderno.webp"],
  },
};

const SLUG = "lighter";

const SECCIONES = [
  { id: "que-es", label: "Qué es" },
  { id: "como-funciona", label: "Cómo funciona" },
  { id: "coste", label: "Lo que cuesta" },
  { id: "uso", label: "Cuánto se usa" },
  { id: "control", label: "Quién manda" },
  { id: "token", label: "El token LIT" },
  { id: "llp", label: "Staking y LLP" },
  { id: "espana", label: "Desde España" },
  { id: "riesgos", label: "Riesgos" },
  { id: "preguntas", label: "Preguntas" },
  { id: "quiz", label: "Quiz" },
];

const PRUEBAS = [
  { marca: "Sí", titulo: "El orden de las órdenes", texto: "Se casan por precio y, a igual precio, por orden de llegada. La prueba demuestra que se cumplió." },
  { marca: "Sí", titulo: "Las liquidaciones", texto: "Solo se puede cerrar a la fuerza una posición que incumple las reglas. También queda demostrado." },
  { marca: "No", titulo: "El precio de referencia", texto: <><Termino slug="oraculo">Llega de fuera</Termino> y el contrato no comprueba sus firmas. Hay que fiarse de quien lo introduce.</> },
  { marca: "No", titulo: "El turno de llegada", texto: <><Termino slug="secuenciador">Un único operador</Termino> recibe las órdenes. Según ETHBEAT, podría adelantarse a las tuyas.</> },
];

/** Millones de dólares al día, de media. `ancho`: cifra / 9.763 × 100. */
const VOLUMEN = [
  { mes: "Junio", ano: "2025, en pruebas", cifra: "2.030 M$", ancho: 20.8 },
  { mes: "Noviembre", ano: "2025, el pico", cifra: "9.763 M$", ancho: 100 },
  { mes: "Enero", ano: "2026, tras el airdrop", cifra: "3.883 M$", ancho: 39.8 },
  { mes: "Julio", ano: "2026, el más bajo del año", cifra: "1.194 M$", ancho: 12.2 },
  { mes: "Diciembre", ano: "2026, 26 días", cifra: "2.125 M$", ancho: 21.8 },
];

export default async function LighterPage() {
  const d = await datosDeGuia(SLUG);

  return (
    <div className="gbc-wrap">
      <GuideBreadcrumbJsonLd slug={SLUG} />
      <SiteNav {...d.nav} />

      <header className="gbc-hero">
        <h1 className="gbc-hero-title">
          Qué es Lighter (LIT):<br />
          <span className="gbc-hero-gold">perpetuos sin comisión y lo que pagas de verdad</span>
        </h1>
        <p className="gbc-respuesta">
          <strong>Lighter es una plataforma para apostar a que una criptomoneda sube o baja con dinero prestado, sin pagar
          comisión por operar.</strong> LIT es su token. Funciona sobre Ethereum y demuestra con matemáticas que
          respeta sus reglas. Pero gratis no es: mantener abierta un mes una apuesta de 10.000 dólares a que Bitcoin subía
          costaba unos 63 dólares en diciembre de 2026.
        </p>
        <p className="gbc-revisado">Revisada el <strong>27 de diciembre de 2026</strong> · Costes, uso y permisos leídos ese día en su origen</p>
      </header>

      <GuiaIndice slug={SLUG} secciones={SECCIONES} />

      {/* ── 1 ── */}
      <GuiaSeccion
        id="que-es"
        n={1}
        color="cielo"
        rotulo="Lo básico"
        titulo="Qué es Lighter y quién está detrás"
        enUnaLinea="Una plataforma de perpetuos que abrió al público en octubre de 2025, con una empresa de Estados Unidos y grandes fondos detrás."
      >
        <div className="gbc-body">
          <p>
            Lighter es un <Termino slug="dex">DEX</Termino>: operas conectando tu <Termino slug="wallet">cartera</Termino>, sin dejar tu dinero en la cuenta
            de una empresa. Su producto principal son los <Termino slug="contrato-perpetuo">contratos perpetuos</Termino>. Con
            ellos no compras <Link href="/guias/bitcoin">Bitcoin</Link>: apuestas a que su precio subirá o bajará, sin fecha de fin. También hay perpetuos sobre
            acciones, divisas y materias primas.
          </p>
          <p>
            Empezó en pruebas cerradas en enero de 2025 y abrió para todos el 1 de octubre. El token LIT llegó el 30 de
            diciembre de ese año.
          </p>
          <h3 className="gbc-sub">Quién lo ha creado</h3>
          <p>
            Lo dirige Vladimir Novakovski, que antes cofundó la red social Lunchclub. La empresa se llama Elliot Technologies
            y sus términos se rigen por la ley de Florida. En noviembre de 2025 reunió <strong>68 millones de dólares</strong>,
            con una valoración de 1.500 millones. Pusieron dinero Founders Fund, Ribbit, Haun Ventures y Robinhood.
          </p>
          <p>
            Eso explica una diferencia con otros proyectos: aquí se sabe quién responde. También recuerda que los inversores
            entraron para ganar dinero, y tienen casi una cuarta parte de los LIT.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>El token LIT en cifras</th><th>27 de diciembre de 2026</th></tr></thead>
            <tbody>
              <tr><td><strong>Precio de 1 LIT</strong></td><td>2,46 euros</td></tr>
              <tr><td><strong><Termino slug="market-cap">Capitalización</Termino></strong></td><td>Unos 616 millones de euros, puesto 80</td></tr>
              <tr><td><strong><Termino slug="ath">Máximo histórico</Termino></strong></td><td>6,68 euros, el 30 de diciembre de 2025, el día que salió. Desde entonces, un 63 % menos</td></tr>
              <tr><td><strong><Termino slug="oferta-circulante">En circulación</Termino></strong></td><td>250 millones, de los 982 que existen</td></tr>
            </tbody>
          </table>
        </div>
        <GuiaNota color="amarillo">
          <div className="gbc-nota-titulo">Ojo: hay otros tokens llamados LIT</div>
          <div className="gbc-nota-cuerpo">
            <p>Litentry usa las mismas letras. En Kraken, el par «LIT/EUR» es Litentry y vale unos 3 céntimos. Lighter
            aparece allí como «LIGHTER».</p>
          </div>
        </GuiaNota>
        <p className="gbc-fuente">
          Precio: CoinGecko. Fechas: publicaciones de Lighter en X. Ronda: Fortune, 11 de noviembre de 2025. Empresa y ley:
          términos de uso, versión del 21 de diciembre de 2026.
        </p>
      </GuiaSeccion>

      {/* ── 2 ── */}
      <GuiaSeccion
        id="como-funciona"
        n={2}
        color="lila"
        rotulo="Por dentro"
        titulo="Cómo funciona Lighter y qué demuestran sus pruebas"
        enUnaLinea="Las órdenes se casan fuera de Ethereum, a toda velocidad, y después se manda a Ethereum una prueba de que todo se hizo bien."
      >
        <div className="gbc-body">
          <p>
            Depositas <Termino slug="stablecoin">dólares digitales</Termino>, normalmente USDC, en un <Termino slug="smart-contract">contrato</Termino> de <Link href="/guias/ethereum">Ethereum</Link>. Esa
            es tu <Termino slug="colateral">garantía</Termino>. Luego pones órdenes en un{" "}
            <Termino slug="libro-de-ordenes">libro de órdenes</Termino>, la lista de quién quiere comprar o vender y a qué
            precio. Al otro lado hay otros usuarios.
          </p>
          <p>
            Lighter es una <Termino slug="capa-2">capa 2</Termino>: trabaja aparte para ir deprisa y guarda el resultado en
            Ethereum. Con cada paquete de operaciones envía una{" "}
            <Termino slug="prueba-de-conocimiento-cero">prueba criptográfica</Termino>. Si la prueba no cuadra, el contrato no
            acepta el paquete.
          </p>
          <p>
            En una plataforma corriente te crees que tu orden se trató bien. Aquí una parte se demuestra. Conviene saber cuál:
          </p>
        </div>
        <PanelDatos color="lila" rotulo="La letra pequeña de la prueba" titulo="Qué se demuestra y qué hay que creerse">
          <ul className="lig-tarjetas gbc-pasteles">
            {PRUEBAS.map((p) => (
              <li key={p.titulo}>
                <span className="lig-tarjeta-marca">{p.marca}</span>
                <h3>{p.titulo}</h3>
                <p>{p.texto}</p>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <div className="gbc-body">
          <p>
            Lighter se presenta como la primera plataforma con un cruce de órdenes verificable. Es su afirmación, y no hemos
            encontrado quien la confirme de forma independiente.
          </p>
        </div>
        <p className="gbc-fuente">
          Documentación de Lighter y ficha de Lighter en ETHBEAT, la web que analiza las capas 2 de Ethereum. Leídas el 27 de
          diciembre de 2026.
        </p>
      </GuiaSeccion>

      {/* ── 3 ── */}
      <GuiaSeccion
        id="coste"
        n={3}
        color="amarillo"
        rotulo="La cuenta que importa"
        titulo="Cuánto cuesta operar en Lighter si la comisión es cero"
        enUnaLinea="No pagas por abrir ni por cerrar, pero sí la financiación de cada hora, la diferencia de precio y una espera en cada orden."
      >
        <div className="gbc-body">
          <p>
            Con la cuenta gratuita, la normal, la comisión es cero de verdad: lo dice su documentación y lo confirma su API en
            todos los mercados de perpetuos. Lo que sigue costando es esto:
          </p>
          <ul>
            <li><strong>La financiación.</strong> El <Termino slug="funding-rate">funding</Termino> es un pago cada hora entre quienes apuestan a que sube y a que baja. Lighter no se queda nada, pero sale de tu bolsillo o entra en él.</li>
            <li><strong>La diferencia de precio.</strong> Compras un poco más caro de lo que vendes. Es el <Termino slug="spread">spread</Termino>: mínimo en Bitcoin, notable en monedas pequeñas.</li>
            <li><strong>La espera.</strong> Tu orden de compra inmediata tarda 300 milésimas a propósito. La cuenta Advanced, de pago, espera 140. Si el precio se mueve, llegas después.</li>
          </ul>
        </div>
        <GuiaCaptura archivo="/capturas/lighter/documentacion-comisiones.webp">
          La página de comisiones de Lighter. «0 maker / 0 taker» es la comisión cero; «Taker latency: 300ms», la espera. Las
          órdenes que se reparten en el tiempo sí pagan un 0,01 %.
        </GuiaCaptura>
        <Practica titulo="¿Cuánto te cuesta una operación «sin comisión»?">
          <GuideLighterCoste />
        </Practica>
        <div className="gbc-body">
          <p>
            Un ejemplo. Pones 1.000 dólares y multiplicas por diez: es el{" "}
            <Termino slug="apalancamiento">apalancamiento</Termino>. Mueves 10.000 en Bitcoin, al alza. Abrir y cerrar te
            cuesta 74 céntimos. La financiación media de los últimos 30 días era del 0,021 % diario:{" "}
            <strong>2,11 dólares al día, unos 63 al mes</strong>. Es un 6,3 % de tu dinero sin que el precio se haya movido.
            Quien apostó a la baja cobró ese dinero.
          </p>
          <p>
            Y queda lo que más cuesta. Esta tabla dice cuánto tiene que caer Bitcoin para llegar a la{" "}
            <Termino slug="liquidacion">liquidación</Termino>, el cierre forzoso:
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Multiplicas 1.000 $ por</th><th>Caída que te liquida</th><th>Financiación de un mes</th></tr></thead>
            <tbody>
              <tr><td><strong>2x</strong></td><td>49,4 %</td><td>12,66 $</td></tr>
              <tr><td><strong>5x</strong></td><td>19,0 %</td><td>31,65 $</td></tr>
              <tr><td><strong>10x</strong></td><td>8,9 %</td><td>63,30 $</td></tr>
              <tr><td><strong>20x</strong></td><td>3,8 %</td><td>126,60 $</td></tr>
              <tr><td><strong>50x</strong>, el máximo</td><td>0,8 %</td><td>316,50 $</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body">
          <p>
            El 10 de diciembre de 2026, Bitcoin llegó a caer un 7,4 % en el día. Quien hubiera abierto a primera hora con 20x
            lo habría perdido casi todo. Al liquidarte se cobra además hasta un 1 % de la posición.
          </p>
          <h3 className="gbc-sub">Entonces, ¿de qué vive Lighter?</h3>
          <p>
            De los profesionales. Quien quiere menos espera paga una cuenta Advanced: 0,028 % por ejecutar al momento y
            0,004 % por <Termino slug="orden-limitada">dejar la orden puesta</Termino>. En 30 días, Lighter ingresó por comisiones 3,66 millones de dólares sobre 62.000
            millones movidos. Son <strong>unos 59 céntimos por cada 10.000 dólares</strong>.
          </p>
          <p>
            La consecuencia es incómoda: el profesional que paga es más rápido que tú. La comisión cero atrae a particulares,
            y a los rápidos les interesa operar contra ellos.
          </p>
        </div>
        <p className="gbc-fuente">
          Comisiones y márgenes: documentación y API de Lighter. Costes: cálculo propio con 720 horas de financiación y el libro
          de órdenes del 27 de diciembre de 2026. Caída del día 10: velas de Lighter, de la apertura al mínimo, en hora UTC.
        </p>
      </GuiaSeccion>

      {/* ── Anuncio de media guía ── */}
      <GuiaAnuncio producto="portfolio" variante="compacto" estado={d.estado} />

      {/* ── 4 ── */}
      <GuiaSeccion
        id="uso"
        n={4}
        color="menta"
        rotulo="Lo que se usa hoy"
        titulo="Cuánto se usa Lighter después del airdrop"
        enUnaLinea="Mueve unos 2.100 millones de dólares al día, un 78 % menos que en su mejor mes, cuando repartía puntos a quien más operaba."
      >
        <div className="gbc-body">
          <p>
            Durante 2025, Lighter daba puntos por operar. En diciembre los cambió por tokens en un{" "}
            <Termino slug="airdrop">airdrop</Termino>. Mucha gente operaba para cobrar, y se nota en el{" "}
            <Termino slug="volumen">volumen</Termino>:
          </p>
        </div>
        <PanelDatos color="menta" rotulo="Volumen medio al día" titulo="El antes y el después de los puntos">
          <ul className="lig-barras gbc-pasteles">
            {VOLUMEN.map((v) => (
              <li key={v.mes + v.ano}>
                <span className="lig-barra-nombre">{v.mes}<small>{v.ano}</small></span>
                <span className="lig-barra" aria-hidden="true"><i style={{ width: `${v.ancho}%` }} /></span>
                <strong>{v.cifra}</strong>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <div className="gbc-body">
          <p>
            Con las personas pasa igual. En diciembre de 2025 operaban de media 152.000 cuentas al día. En enero eran 33.000.
            Ahora son unas <strong>25.000</strong>, más del doble que en agosto. Algo se ha recuperado, pero lejos del pico.
          </p>
          <h3 className="gbc-sub">Lighter, Hyperliquid y Aster, frente a frente</h3>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>27 de diciembre de 2026</th><th>Lighter</th><th>Hyperliquid</th><th>Aster</th></tr></thead>
            <tbody>
              <tr><td><strong>Comisión al operar al momento</strong></td><td>0 %</td><td>0,045 %</td><td>0,04 %</td></tr>
              <tr><td><strong>Volumen en 24 horas</strong></td><td>1.708 M$</td><td>2.358 M$</td><td>747 M$</td></tr>
              <tr><td><strong><Termino slug="interes-abierto">Interés abierto</Termino></strong></td><td>379 M$</td><td>5.603 M$</td><td>829 M$</td></tr>
              <tr><td><strong>Comisiones en 30 días</strong></td><td>8,4 M$</td><td>108,4 M$</td><td>5,4 M$</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body">
          <p>
            En volumen, Lighter se acerca a <Link href="/guias/hyperliquid">Hyperliquid</Link>. En interés abierto, el dinero
            en apuestas sin cerrar, es quince veces menor. En Lighter el dinero da muchas más vueltas: el volumen de un día
            equivale a 4,5 veces lo que hay abierto; en Hyperliquid, a menos de la mitad.
          </p>
          <p>
            Que operar sea gratis explica parte: entrar y salir muchas veces no cuesta comisión. No prueba que el volumen sea
            falso. Sí aconseja mirar más el interés abierto y las comisiones, que alguien paga.
          </p>
        </div>
        <p className="gbc-fuente">
          Volumen y cuentas por día: API de Lighter, 709 días sumados. Volumen de 24 horas: API de cada plataforma, un domingo.
          Interés abierto y comisiones: DefiLlama; las de Lighter incluyen lo que cobra su fondo LLP.
        </p>
      </GuiaSeccion>

      {/* ── 5 ── */}
      <GuiaSeccion
        id="control"
        n={5}
        color="cielo"
        rotulo="Quién manda"
        titulo="Quién puede cambiar Lighter y cómo se sale si se cae"
        enUnaLinea="Hay una salida de emergencia de verdad, pero cuatro firmas pueden cambiar el contrato en el momento."
      >
        <div className="gbc-body">
          <p>
            La buena noticia: tu dinero no depende solo de que Lighter te deje sacarlo. Puedes pedir la retirada directamente en
            Ethereum. Si la ignoran 14 días, el sistema se puede congelar. Entonces cada uno saca lo suyo
            demostrando su saldo. Lo llaman «modo desierto».
          </p>
          <p>
            La mala: el contrato que guarda todo es un{" "}
            <Termino slug="contrato-actualizable">contrato actualizable</Termino>. En teoría, cada cambio espera 21 días. En la
            práctica, una <Termino slug="multifirma">multifirma</Termino> de siete llaves puede anular esa espera con cuatro. ETHBEAT
            señala que <strong>hasta ahora se ha hecho en todos los cambios</strong>.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/lighter/ethbeat-lighter.webp">
          ETHBEAT deja a Lighter en la etapa 0, la primera de tres. El trozo rojo es la falta de tiempo para irse antes de un
          cambio. La web avisa de que parte de la ficha puede estar anticuada.
        </GuiaCaptura>
        <div className="gbc-body">
          <p>
            El contrato guardaba 890 millones de dólares. Si esas cuatro firmas aprobaran un cambio malicioso, no
            tendrías tiempo de salir. No hay indicio de que vaya a pasar, pero es confianza, no matemáticas.
          </p>
          <h3 className="gbc-sub">El día en que se usó ese poder</h3>
          <p>
            El 16 de noviembre de 2026, un atacante sacó dinero de la cuenta de un operador con una clave filtrada. Lighter
            paró las retiradas de todos durante unas horas y cambió el contrato al momento. Así devolvió a la víctima
            unos 5 millones de dólares que el ladrón ya tenía en cola.
          </p>
          <p>
            Salió bien. También enseñó las dos caras: <strong>quien puede quitarle una retirada a un ladrón puede quitársela a
            cualquiera</strong>.
          </p>
        </div>
        <p className="gbc-fuente">
          Permisos, etapa, plazos y valor guardado: ETHBEAT, 27 de diciembre de 2026. Incidente: publicaciones de Lighter en X del
          16 de noviembre de 2026.
        </p>
      </GuiaSeccion>

      {/* ── 6 ── */}
      <GuiaSeccion
        id="token"
        n={6}
        color="lila"
        rotulo="La moneda"
        titulo="El token LIT: para qué sirve y cuántos van a salir"
        enUnaLinea="Da descuentos y acceso a un fondo; la mitad es del equipo y los inversores, y su año de bloqueo termina ahora."
      >
        <div className="gbc-body">
          <p>
            LIT sirve para bajar la comisión de las cuentas de pago, hasta un 30 %, y para entrar en el fondo LLP, que vemos en
            el apartado siguiente. Varias guías dicen que da voto en el proyecto. En la documentación oficial no lo hemos
            encontrado. No es una acción: no te hace dueño de la empresa.
          </p>
          <p>Se crearon 1.000 millones. El reparto fue este:</p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Para quién</th><th>Parte</th><th>Cómo sale</th></tr></thead>
            <tbody>
              <tr><td><strong>Usuarios con puntos</strong></td><td>25 %</td><td>De golpe, en el airdrop de diciembre de 2025</td></tr>
              <tr><td><strong>Reserva</strong></td><td>25 %</td><td>Sin calendario: premios de staking, nuevos puntos y acuerdos</td></tr>
              <tr><td><strong>Equipo</strong></td><td>26 %</td><td>Un año bloqueado y tres de <Termino slug="vesting">entrega gradual</Termino></td></tr>
              <tr><td><strong>Inversores</strong></td><td>24 %</td><td>Igual que el equipo</td></tr>
            </tbody>
          </table>
        </div>
        <GuiaCaptura archivo="/capturas/lighter/tuit-reparto-lit.webp" estrecha>
          El anuncio del reparto. «1-year unlock and 3-year linear vesting after»: un año cerrado y tres de entrega a partes
          iguales.
        </GuiaCaptura>
        <div className="gbc-body">
          <h3 className="gbc-sub">El desbloqueo que empieza ahora</h3>
          <p>
            El token salió el 30 de diciembre de 2025, así que el año se cumple estos días. Son{" "}
            <Termino slug="liberacion-de-tokens">500 millones de LIT en 36 meses</Termino>: <strong>unos 13,9 millones al mes, un 5,6 % de lo que circula hoy</strong>. A 2,46 euros, 34 millones de
            euros mensuales.
          </p>
          <p>
            No está claro cuándo llega la primera entrega. Tokenomist la situaba el 27 de diciembre de 2026 y DefiLlama, el 28
            de enero de 2027. No hemos encontrado una fecha exacta de Lighter. Que salgan no significa que se vendan
            todos, pero podrán venderse.
          </p>
          <h3 className="gbc-sub">Las recompras y las quemas</h3>
          <p>
            Lighter usa sus comisiones para <Termino slug="recompra-de-tokens">recomprar LIT</Termino> cada día. Desde julio de
            2026, además, los <Termino slug="quema-de-tokens">quema</Termino>. Lo hemos visto en Ethereum: 15,6 millones el
            10 de julio y 2,5 millones el 9 de octubre. En total, <strong>18,1 millones, el 1,8 %</strong>.
          </p>
          <p>
            Compara los ritmos. En el tercer trimestre se quemaron 2,5 millones. Con el desbloqueo saldrán unos
            41,7 cada trimestre: diecisiete veces más.
          </p>
        </div>
        <p className="gbc-fuente">
          Reparto: publicación de Lighter del 30 de diciembre de 2025. Recompras: su comunicado del 30 de junio de 2026. Quemas:
          transferencias a la dirección 0x…dEaD en Ethereum. Ritmos: cálculo propio.
        </p>
      </GuiaSeccion>

      {/* ── 7 ── */}
      <GuiaSeccion
        id="llp"
        n={7}
        color="amarillo"
        rotulo="Si te ofrecen rendimiento"
        titulo="Staking de LIT y el fondo LLP: quién paga lo que cobras"
        enUnaLinea="El staking se paga con tokens de la reserva; el fondo LLP gana cuando otros pierden, y a veces pierde él."
      >
        <div className="gbc-body">
          <p>
            Hacer <Termino slug="staking">staking</Termino> es dejar tus LIT bloqueados. Lighter apunta a un 6 % anual, que
            puede cambiar cuando quiera. Para salir hay que esperar tres días. Había 102 millones de LIT así, cuatro de cada
            diez de los que circulan.
          </p>
          <p>
            Ese 6 % ya no sale del negocio: desde el 30 de junio de 2026 se paga con LIT de la reserva. Son tokens nuevos en el
            mercado. Y se cobra en LIT, que entre el 24 de septiembre y el 27 de diciembre bajó un 47 %. Con esa caída, ni un
            año entero de premio compensa: 100 euros se quedarían en unos 56.
          </p>
          <h3 className="gbc-sub">Qué es el LLP</h3>
          <p>
            El LLP es un fondo común con 116 millones de dólares. Hace dos trabajos: pone órdenes de compra y venta, y se queda
            con las posiciones de quienes son liquidados. <strong>Cuando los demás pierden, suele ganar; cuando el mercado se
            rompe, puede pagar él.</strong> Solo entra quien tiene LIT en staking: por cada uno, hasta 10 dólares.
          </p>
          <p>
            Dos caras, con sus datos. Desde el 30 de diciembre de 2025, cada participación vale un 13 % más. Pero el 11 de
            octubre de 2025 perdió un <strong>5,3 % en un solo día</strong>, y tardó casi cuatro meses en recuperarlo. En sus
            primeros meses de pruebas hubo días peores, de más del 6 %.
          </p>
        </div>
        <GuiaNota color="coral">
          <div className="gbc-nota-titulo">Para entrar en el LLP asumes dos riesgos</div>
          <div className="gbc-nota-cuerpo">
            <p>El del fondo, que puede perder, y el de LIT, que tienes que comprar y bloquear. El segundo puede costarte más que
            todo lo que rinda el primero.</p>
          </div>
        </GuiaNota>
        <p className="gbc-fuente">
          Staking y acceso: documentación de Lighter. Tamaño, LIT bloqueados y valor diario de la participación: API de Lighter,
          27 de diciembre de 2026. Lo ya rendido no dice lo que rendirá.
        </p>
      </GuiaSeccion>

      {/* ── 8 ── */}
      <GuiaSeccion
        id="espana"
        n={8}
        color="menta"
        rotulo="Si vives en España"
        titulo="Lighter desde España: comprar LIT, la norma y Hacienda"
        enUnaLinea="El token se puede comprar con euros en Bitvavo; operar en Lighter es otra cosa, sin las protecciones que la norma exige a los CFD."
      >
        <div className="gbc-body">
          <h3 className="gbc-sub">Comprar LIT con euros</h3>
          <p>
            El 27 de diciembre de 2026, Bitvavo lo vendía con euros con el nombre LIGHTER. Kraken solo lo tenía contra dólares,
            también como LIGHTER. Las dos son <Termino slug="exchange">exchanges</Termino> autorizados bajo{" "}
            <Termino slug="mica">MiCA</Termino>. Esa licencia vigila a la plataforma, no garantiza el token. Bitvavo cobraba 0,39
            LIT por retirarlo, casi un euro, por la red Ethereum.
          </p>
          <h3 className="gbc-sub">Operar en Lighter con apalancamiento</h3>
          <p>
            España no aparece entre los países vetados de sus términos, donde sí están Estados Unidos, Reino Unido y Canadá. Que
            no te bloqueen no significa que esté autorizada: no hemos encontrado ninguna licencia europea.
          </p>
          <p>
            La ESMA, el supervisor europeo de los mercados, avisó el 24 de febrero de 2026: los perpetuos con apalancamiento
            probablemente entran en las normas de los <Termino slug="cfd">CFD</Termino>. En España, un particular que apuesta sobre
            criptomonedas con un CFD debe poner al menos la mitad: <strong>2x como máximo. Lighter ofrece 50x.</strong>
          </p>
          <p>
            Tampoco tendrías a quién reclamar aquí. Sus términos mandan los conflictos a un arbitraje en Miami y te hacen
            renunciar a las demandas colectivas.
          </p>
          <h3 className="gbc-sub">Lo que ve Hacienda</h3>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Lo que haces</th><th>Cómo tributa</th></tr></thead>
            <tbody>
              <tr><td><strong>Vendes LIT por euros</strong></td><td><Termino slug="ganancia-patrimonial">Ganancia o pérdida</Termino>, con el método <Termino slug="fifo">FIFO</Termino></td></tr>
              <tr><td><strong>Cambias LIT por otra cripto</strong></td><td>Es una <Termino slug="permuta">permuta</Termino>: tributa como una venta</td></tr>
              <tr><td><strong>Cobras el staking</strong></td><td><Termino slug="rendimiento-del-capital-mobiliario">Rendimiento del capital mobiliario</Termino>, por lo que valga ese día (consulta V1766-22)</td></tr>
              <tr><td><strong>Ganas o pierdes con perpetuos en un DEX</strong></td><td>No hemos encontrado un criterio publicado para este caso. Guarda cada operación y pregunta a un asesor</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">
          Disponibilidad: API de Kraken y Bitvavo. Límite de apalancamiento: resolución de la CNMV de 27 de junio de 2019. El
          método completo, en la guía de <Link href="/guias/fiscalidad-cripto-espana">fiscalidad de las criptomonedas en
          España</Link>.
        </p>
      </GuiaSeccion>

      {/* ── 9 ── */}
      <GuiaSeccion
        id="riesgos"
        n={9}
        color="coral"
        rotulo="Lo que puede salir mal"
        titulo="Los riesgos de Lighter, con cifras"
        enUnaLinea="Ya se ha parado en el peor momento, ha congelado retiradas y tiene la mitad de su token a punto de empezar a salir."
      >
        <div className="gbc-body">
          <h3 className="gbc-sub">Lo que ya ha pasado</h3>
          <ul>
            <li><strong>10 y 11 de octubre de 2025: cuatro horas y media parado.</strong> Fue durante un desplome del mercado, así que hubo quien no pudo cerrar sus apuestas. La prensa cifró las pérdidas entre 25 y 50 millones de dólares, según el medio. Lighter compensó con 250.000 puntos, según esas informaciones.</li>
            <li><strong>16 de noviembre de 2026: una clave filtrada.</strong> Salieron unos 10,4 millones de dólares, según los analistas de la cadena; Lighter no dio el total. Un programa ajeno firmaba mal y dejaba la clave a la vista. Se recuperaron unos 5 millones.</li>
          </ul>
        </div>
        <GuiaCaptura archivo="/capturas/lighter/tuit-parada-octubre.webp" estrecha>
          Lighter reconoce su «primera parada grave», diez días después de abrir al público. La hora es de la costa este de
          Estados Unidos.
        </GuiaCaptura>
        <GuiaCaptura archivo="/capturas/lighter/tuit-incidente-noviembre.webp" estrecha>
          El aviso del 16 de noviembre de 2026: la causa fue la clave de un operador y no el protocolo, según Lighter. Las
          retiradas de todos quedaron en pausa.
        </GuiaCaptura>
        <div className="gbc-body">
          <h3 className="gbc-sub">Lo que se le ha acusado</h3>
          <p>
            A principios de enero de 2026, un analista señaló que cinco carteras relacionadas habían recibido unos 10 millones
            de LIT del airdrop, y parte se vendió. Novakovski respondió que eran de un proveedor de <Termino slug="liquidez">liquidez</Termino> externo, con un
            acuerdo de 2024 y sin relación con el equipo. <strong>No hemos encontrado una comprobación independiente</strong>,
            ni a favor ni en contra.
          </p>
          <h3 className="gbc-sub">Los riesgos que siguen ahí</h3>
          <ul>
            <li><strong>Perder todo con el apalancamiento.</strong> Con 10x basta una caída del 8,9 %. Con <Termino slug="margen-cruzado">margen cruzado</Termino>, responde todo tu saldo.</li>
            <li><strong>Ganar y que te cierren.</strong> Si el LLP no puede cubrir las pérdidas de otros, el sistema cierra a la fuerza posiciones ganadoras.</li>
            <li><strong>Tokens por llegar.</strong> Existen 732 millones de LIT que no circulan: casi el triple de los que sí.</li>
            <li><strong>Menos negocio.</strong> Según DefiLlama, ingresó 14 millones de dólares en noviembre de 2025 y 4,7 un año después. De ahí salen las recompras.</li>
          </ul>
        </div>
        <GuiaNota color="coral">
          <div className="gbc-nota-titulo">Si aun así vas a probar</div>
          <div className="gbc-nota-cuerpo">
            <p>Usa una cartera aparte, con dinero que puedas perder entero. Entra escribiendo la dirección, no desde un anuncio.
            Y si operas con un programa, que sea el oficial: por uno ajeno se filtró la clave de noviembre.</p>
          </div>
        </GuiaNota>
        <p className="gbc-fuente">
          Paradas: publicaciones de Lighter. Pérdidas de octubre: TechFlow y The Defiant. Robo de noviembre: Bitquery y Unchained.
          Acusación y respuesta: BeInCrypto, enero de 2026.
        </p>
        <DisclaimerRiesgo variante="general" />
      </GuiaSeccion>

      {/* ── 10 ── */}
      <GuiaSeccion
        id="preguntas"
        n={10}
        color="cielo"
        rotulo="Dudas sueltas"
        titulo="Preguntas frecuentes sobre Lighter"
      >
        <div className="gbc-body lig-preguntas">
          <h3>¿Lighter es fiable?</h3>
          <p>Tiene una empresa conocida detrás, pruebas en Ethereum y una salida de emergencia. En contra: cuatro firmas pueden cambiar el contrato al momento, y ya ha tenido una parada grave.</p>
          <h3>¿Es verdad que Lighter no cobra comisión?</h3>
          <p>Sí, con la cuenta gratuita y las órdenes normales. Pagas o cobras la financiación cada hora, y tus órdenes inmediatas esperan 300 milésimas.</p>
          <h3>¿Qué diferencia hay entre Lighter y Hyperliquid?</h3>
          <p>Lighter no cobra al particular y manda pruebas a Ethereum. Hyperliquid tiene su propia cadena, cobra desde un 0,045 % y guarda quince veces más dinero en apuestas abiertas.</p>
          <h3>¿Lighter es de Robinhood?</h3>
          <p>No. Robinhood invirtió en ella y ofrece sus perpetuos dentro de su cartera cripto, con otra tarifa: un 0,05 % por operación.</p>
          <h3>¿Habrá otro airdrop de LIT?</h3>
          <p>Queda una reserva que puede usarse para nuevas temporadas de puntos. No hemos encontrado una fecha. Desconfía de cualquier web que te pida conectar la cartera para cobrarlo.</p>
        </div>
      </GuiaSeccion>

      {/* ── Anuncio final ── */}
      <GuiaAnuncio producto="cursos" estado={d.estado} />

      {/* ── QUIZ ── */}
      <section id="quiz" className="gbc-section">
        <div className="gbc-gc">
          <h2 className="sr-only">Comprueba lo que sabes de Lighter</h2>
          {d.isRegistered ? <GuideLighterQuiz /> : <GuideQuizCuenta slug={SLUG} />}
        </div>
      </section>

      <GuiaFinal slug={SLUG}>
        <GuideInteractions {...d.interacciones} />
      </GuiaFinal>

      <Footer />
    </div>
  );
}
