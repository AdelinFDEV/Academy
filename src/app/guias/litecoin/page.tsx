import type { Metadata } from "next";
import { Coins, Footprints, FlaskConical, Pickaxe, ShieldAlert } from "lucide-react";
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
import Practica from "@/components/guias/Practica";
import Anotacion from "@/components/cuaderno/Anotacion";
import Postit from "@/components/cuaderno/Postit";
import SimboloEstudio, { Llave } from "@/components/cuaderno/SimboloEstudio";
import { datosDeGuia } from "@/lib/guiaDatos";
import GuideLitecoinPago from "./GuideLitecoinPago";
import GuideLitecoinQuiz from "./GuideLitecoinQuiz";
import "./litecoin.css";

/**
 * Guía «Qué es Litecoin» (14-11-2026; revisada a fondo el 16-12-2026).
 * Consulta objetivo: «qué es litecoin».
 *
 * La idea que la ordena: Litecoin como red de pagos, medida. Lo que tiene y
 * los resultados en español leídos el 16-12-2026 (Openbank y XTB) no: cuánto
 * se espera de verdad en Coinbase, Bitvavo y Kraken (casi lo mismo que con
 * bitcoin), que cuatro de cada cinco euros del premio de un minero llegan de
 * Dogecoin, el precio un año después de cada halving, el fallo de MWEB de
 * marzo y abril de 2026 comprobado en la propia cadena, y Hacienda.
 *
 * No enlaza a la guía de Bitcoin Cash, que sigue en borrador: así se puede
 * publicar sola. Cuando aquella se publique, el sitio del enlace es la frase
 * de la sección «laboratorio» sobre la partición de 2017.
 *
 * LO QUE CADUCA, y de dónde sale cada cifra (todo leído el 16-12-2026; el
 * detalle, en informes/guia-litecoin-hoja-de-datos.md):
 *  · Precio, puesto, máximo y LTC emitidos: CoinGecko.
 *  · Operaciones, comisión mediana y potencia: Blockchair.
 *  · Altura, ritmo de bloques, saldo de MWEB y reparto entre pools: los
 *    bloques de la red, en litecoinspace.org.
 *  · Confirmaciones y comisión de retirada: las API de Coinbase y Bitvavo y la
 *    página de ayuda de Kraken.
 *  · ETF: informe trimestral a la SEC, a 30-09-2026.
 * Al revisarla se cambian también las constantes de GuideLitecoinPago y el
 * quiz. Fechas que obligan a volver: el 10-07-2027 (norma europea) y el
 * halving (finales de julio o primeros de agosto de 2027).
 */
export const metadata: Metadata = {
  alternates: { canonical: "/guias/litecoin" },
  title: "Qué es Litecoin (LTC) y cuánto tarda un pago",
  description:
    "Qué es Litecoin, en qué se diferencia de Bitcoin y cuánto tarda de verdad un pago, con calculadora. El próximo halving, el fallo de 2026 y qué pide Hacienda.",
  openGraph: {
    title: "Qué es Litecoin (LTC): pagos, halvings y el fallo de 2026",
    description:
      "La plata de Bitcoin, medida: cuánto se espera en Coinbase, Bitvavo y Kraken, quién paga a sus mineros, cuándo es el próximo halving y qué pasó con MWEB. Con quiz.",
    type: "article",
  },
};

const SLUG = "litecoin";

const SECCIONES = [
  { id: "que-es", label: "Qué es" },
  { id: "frente-a-bitcoin", label: "Frente a Bitcoin" },
  { id: "pago", label: "Un pago, medido" },
  { id: "mineria", label: "Minería" },
  { id: "halving", label: "Halvings" },
  { id: "laboratorio", label: "SegWit y MWEB" },
  { id: "seguridad", label: "El fallo de 2026" },
  { id: "comprar", label: "Comprar y guardar" },
  { id: "espana", label: "Desde España" },
  { id: "riesgos", label: "Riesgos" },
  { id: "preguntas", label: "Preguntas" },
  { id: "quiz", label: "Quiz" },
];

/** Reparto de los bloques del último mes entre pools. litecoinspace.org, 16-12-2026. `ancho`: cuota / 33,2 × 100. */
const POOLS = [
  { nombre: "F2Pool", cifra: "33,2 %", ancho: 100 },
  { nombre: "ViaBTC", cifra: "22,2 %", ancho: 67 },
  { nombre: "AntPool", cifra: "17,0 %", ancho: 51 },
  { nombre: "Kupool", cifra: "7,8 %", ancho: 23 },
  { nombre: "Hash700", cifra: "4,4 %", ancho: 13 },
  { nombre: "Litecoinpool", cifra: "4,3 %", ancho: 13 },
];

/** Lo que cobra un minero en lo que tarda un bloque de Litecoin: 6,25 LTC (240 €) y 2,5 bloques de Dogecoin (25.000 DOGE, 1.022 €). */
const INGRESOS = [
  { nombre: "Dogecoin", nota: "25.000 DOGE", cifra: "1.022 €", ancho: 100 },
  { nombre: "Litecoin", nota: "6,25 LTC", cifra: "240 €", ancho: 23 },
];

/** Fechas: los bloques de la red. Precios: cierre del día en Bitfinex, en dólares. */
const HALVINGS = [
  { fecha: "25 de agosto de 2015", premio: "De 50 a 25 LTC", dia: "2,96 $", despues: "3,82 $", cambio: "+29 %", sube: true },
  { fecha: "5 de agosto de 2019", premio: "De 25 a 12,5 LTC", dia: "96,59 $", despues: "58,89 $", cambio: "−39 %", sube: false },
  { fecha: "2 de agosto de 2023", premio: "De 12,5 a 6,25 LTC", dia: "87,63 $", despues: "65,10 $", cambio: "−26 %", sube: false },
];

/** Lo que pasó con MWEB en 2026. Bloques y cantidades, comprobados en la cadena. */
const INCIDENTE = [
  { cuando: "17 de marzo", titulo: "Salen 85.034 LTC que no existían", texto: "Alguien aprovecha un fallo de validación y, con algo más de 1 LTC, saca 85.034 de la zona privada. Se ve en el bloque 3.073.882." },
  { cuando: "25 de marzo", titulo: "La cantidad vuelve a su sitio", texto: "Los desarrolladores pactan con el autor, que se queda 850 LTC de recompensa. Los 85.034 vuelven a entrar en el bloque 3.078.098 y quedan congelados." },
  { cuando: "25 de abril", titulo: "Segundo intento, y la red se parte", texto: "Los mineros sin actualizar siguen una cadena inválida durante unas tres horas. Al imponerse la buena, 13 bloques desaparecen del historial." },
  { cuando: "De abril a septiembre", titulo: "Cuatro versiones de arreglo", texto: "El programa oficial publica cuatro actualizaciones seguidas que refuerzan MWEB. La cuarta, la 0.21.5.8, es del 12 de septiembre." },
];

const PASOS = [
  { titulo: "Elige una plataforma autorizada", texto: "Que figure en el registro de la CNMV o en el de la ESMA. Coinbase, Kraken, Bitvavo y Bitstamp tienen LTC con euros." },
  { titulo: "Mira dos comisiones antes de comprar", texto: "La de la compra y la fija por retirar. Esta última es la que de verdad pagas al mover LTC." },
  { titulo: "Prepara tu cartera", texto: "Los dispositivos de Ledger y Trezor admiten Litecoin. Apunta las palabras de recuperación en papel, nunca en una foto." },
  { titulo: "Haz un envío pequeño de prueba", texto: "Tu dirección empieza por «ltc1», «L» o «M». Comprueba que llega antes de mandar el resto." },
  { titulo: "Guarda el justificante", texto: "Fecha, cantidad, precio en euros y comisión. Lo necesitarás el día que vendas o pagues algo." },
];

export default async function LitecoinPage() {
  const d = await datosDeGuia(SLUG);

  return (
    <div className="gbc-wrap">
      <GuideBreadcrumbJsonLd slug={SLUG} />
      <SiteNav {...d.nav} />

      <GuiaIndice slug={SLUG} secciones={SECCIONES} />

      <header className="gbc-hero">
        <h1 className="gbc-hero-title">
          Qué es Litecoin (LTC)<br />
          <span className="gbc-hero-gold">y cuánto tarda y cuesta un pago de verdad</span>
        </h1>
        <p className="gbc-respuesta">
          <SimboloEstudio tipo="estrella" margen className="gbc-respuesta-estrella" retraso={200} />
          <strong><Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>Litecoin es una criptomoneda creada en 2011 a partir del código de Bitcoin, pensada para
          pagos más rápidos y baratos.</Anotacion></strong> Añade un bloque cada 2,5 minutos en vez de cada 10 y tendrá como
          máximo 84 millones de monedas, llamadas LTC. Enviarlo cuesta menos de un céntimo. <Anotacion tipo="underline" color="var(--lila)" grosor={2} retraso={1300}>Pero si lo ingresas en un
          exchange, esperas casi lo mismo que con bitcoin</Anotacion>: aquí está medido.
        </p>
        <p className="gbc-revisado">Revisada el <strong>16 de diciembre de 2026</strong> · Datos: la red de Litecoin, Blockchair, CoinGecko y las propias plataformas</p>
      </header>

      {/* ── 1 ── */}
      <GuiaSeccion
        id="que-es"
        pegatina="/cuaderno/hermanas-moneda-pegatina.webp"
        n={1}
        color="cielo"
        rotulo="Lo básico"
        titulo="Qué es Litecoin y para qué sirve"
        enUnaLinea="Litecoin es el código de Bitcoin con los bloques cuatro veces más seguidos: una red aparte, sin empresa, hecha para pagar."
      >
        <div className="gbc-body">
          <p>
            Litecoin es <Termino slug="bitcoin">Bitcoin</Termino> con unas pocas piezas cambiadas para que pagar sea
            más ágil. Es una red independiente, con su propia <Termino slug="blockchain">blockchain</Termino>, sus
            propios <Termino slug="minero">mineros</Termino> y su propia moneda, el LTC. Sirve para lo mismo:
            enviar dinero a cualquiera sin pasar por un banco.
          </p>
          <p>
            La creó Charlie Lee, entonces ingeniero de Google, en octubre de 2011. Tomó el programa de Bitcoin,
            que es de <Termino slug="codigo-abierto">código abierto</Termino>, y lo modificó. Lo resumió con una
            imagen que aún se repite: <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>si Bitcoin es el oro digital, Litecoin quiere ser la plata.</Anotacion> Más
            abundante, más rápida de mover y pensada para el gasto diario.
          </p>
          <p>
            Fue una de las primeras <Termino slug="altcoin">altcoins</Termino>. <Anotacion tipo="circle" junta animar={false}>No tiene empresa detrás.</Anotacion> La
            impulsa una fundación sin ánimo de lucro, la Litecoin Foundation, que paga parte del desarrollo con
            donaciones.
          </p>
          <p>
            Un detalle que suele sorprender: su creador apenas tiene LTC. En diciembre de 2017, con el precio
            cerca de máximos, Lee anunció que había vendido o donado casi todos. Dijo que opinar sobre una moneda
            que poseía era un conflicto de interés.
          </p>
        </div>

        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Litecoin en cifras</th><th>16 de diciembre de 2026</th></tr></thead>
            <tbody>
              <tr><td><strong>Puesto por <Termino slug="market-cap">capitalización</Termino></strong></td><td>23.º</td></tr>
              <tr><td><strong>Precio de 1 LTC</strong></td><td>38,35 € (40,90 dólares)</td></tr>
              <tr><td><strong><Termino slug="oferta-circulante">LTC que existen</Termino></strong></td><td>77,9 millones de 84</td></tr>
              <tr><td><strong>LTC nuevos al día</strong></td><td>Unos 3.600, un 1,7 % al año</td></tr>
              <tr><td><strong>Operaciones al día</strong></td><td>154.671</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">
          Precio, puesto y monedas: CoinGecko. Operaciones: Blockchair, últimas 24 horas. Los LTC nuevos son la
          cuenta teórica: 576 bloques al día a 6,25 LTC.
        </p>
      </GuiaSeccion>

      {/* ── 2 ── */}
      <GuiaSeccion
        id="frente-a-bitcoin"
        n={2}
        color="lila"
        rotulo="La comparación obligada"
        titulo="¿Cuál es la diferencia entre Litecoin y Bitcoin?"
        enUnaLinea="Por dentro son casi iguales: Litecoin tiene bloques cuatro veces más seguidos, cuatro veces más monedas y una red mucho más pequeña."
      >
        <div className="gbc-body">
          <p>
            Los dos usan <Termino slug="prueba-de-trabajo">prueba de trabajo</Termino>, el mismo tipo de
            direcciones y la misma forma de firmar. Lo que cambia son unos pocos números, y de ellos sale todo lo
            demás.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th></th><th>Bitcoin</th><th>Litecoin</th></tr></thead>
            <tbody>
              <tr><td><strong>Un bloque cada…</strong></td><td>10 minutos</td><td><Anotacion tipo="circle" relleno={[4, 8]} junta animar={false}>2,5 minutos</Anotacion></td></tr>
              <tr><td><strong>Monedas como máximo</strong></td><td>21 millones</td><td><Anotacion tipo="circle" relleno={[4, 8]} junta animar={false}>84 millones</Anotacion></td></tr>
              <tr><td><strong>Monedas ya emitidas</strong></td><td>20,1 millones (95,8 %)</td><td>77,9 millones (92,8 %)</td></tr>
              <tr><td><strong><Termino slug="algoritmo-de-minado">Algoritmo de minado</Termino></strong></td><td>SHA-256</td><td>Scrypt</td></tr>
              <tr><td><strong>Premio por bloque hoy</strong></td><td>3,125 BTC</td><td>6,25 LTC</td></tr>
              <tr><td><strong>Operaciones en 24 h</strong></td><td>566.503</td><td>154.671</td></tr>
              <tr><td><strong>Valor de todas sus monedas</strong></td><td>825.000 millones de euros</td><td>3.000 millones de euros</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">
          Emisión y operaciones: Blockchair, 16 de diciembre de 2026. Valor de mercado: CoinGecko, el mismo día,
          redondeado.
        </p>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            <SimboloEstudio tipo="estrella" margen semilla={7} animar={false} />
            <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>Todo encaja con un cuatro.</Anotacion> Bloques cuatro veces más seguidos y cuatro veces más monedas.{" "}
            <Anotacion tipo="underline" color="var(--lila)" grosor={2} retraso={700}>Así el calendario de emisión es el mismo que el de Bitcoin</Anotacion>, solo que repartido en
            unidades más pequeñas. Por eso un LTC barato no es una ganga: hay cuatro veces más.
          </p>
          <p>
            Y hay una diferencia de tamaño que pesa más que las otras. <Anotacion tipo="underline" color="var(--menta)" grosor={2} animar={false}>Litecoin vale unas 275 veces menos que
            Bitcoin.</Anotacion> Eso se nota en su seguridad y en lo fácil que es mover su precio.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── 3 ── */}
      <GuiaSeccion
        id="pago"
        pegatina="/cuaderno/liebre-tortuga-pegatina.webp"
        n={3}
        color="amarillo"
        rotulo="Lo que nadie mide"
        titulo="Cuánto tarda una transacción de Litecoin, y cuánto cuesta"
        enUnaLinea="La red de Litecoin es cuatro veces más rápida, pero los exchanges le piden más bloques: la espera media es de 15 a 30 minutos, como en Bitcoin."
      >
        <div className="gbc-body">
          <p>
            Casi todas las explicaciones se quedan en «2,5 minutos por bloque». <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>Eso no es lo que tarda un
            pago.</Anotacion> Un pago se da por bueno cuando lleva varias{" "}
            <Termino slug="confirmacion">confirmaciones</Termino>, es decir, varios bloques desde que entró en la
            cadena. Cuántas, lo decide quien cobra: un <Termino slug="exchange">exchange</Termino>, una tienda o tú.
          </p>
          <p>
            Y aquí viene la sorpresa. Miramos cuántas pide cada plataforma el 16 de diciembre de 2026, y todas
            exigen bastantes más a Litecoin que a Bitcoin:
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Al ingresar en…</th><th>Litecoin</th><th>Bitcoin</th></tr></thead>
            <tbody>
              <tr><td><strong>Coinbase</strong></td><td>6 bloques · <strong>15 min</strong> de media</td><td>2 bloques · <strong>20 min</strong> de media</td></tr>
              <tr><td><strong>Bitvavo</strong></td><td>10 bloques · <strong>25 min</strong></td><td>2 bloques · <strong>20 min</strong></td></tr>
              <tr><td><strong>Kraken</strong></td><td>12 bloques · <strong>30 min</strong></td><td>3 bloques · <strong>30 min</strong></td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">
          Confirmaciones: API públicas de Coinbase y Bitvavo y página de ayuda de Kraken, 16 de diciembre de
          2026. Los minutos son nuestros: bloques por el intervalo medio de cada red. Kraken, por prudencia, calcula 45 para bitcoin.
        </p>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            <Anotacion tipo="underline" color="var(--lila)" retraso={300}>La ventaja de los 2,5 minutos casi desaparece.</Anotacion> Una confirmación de Litecoin protege menos que una de
            Bitcoin, porque detrás hay mucha menos potencia de cálculo. Las plataformas lo compensan pidiendo más.
          </p>
          <p>
            Lo que Litecoin sí gana es previsión. Los bloques no llegan como un reloj, sino al azar: a veces salen
            dos en un minuto y a veces pasan diez sin ninguno. Cuantos más bloques pequeños cuentas, más se
            compensan esos vaivenes. Pruébalo:
          </p>
        </div>

        <Practica titulo="¿Cuánto vas a esperar?">
          <GuideLitecoinPago />
        </Practica>

        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            En Coinbase, por ejemplo, 9 de cada 10 ingresos de LTC llegan antes de 23 minutos. Con bitcoin, ese
            margen sube a 39. La media se parece; el mal día, no.
          </p>
          <p>
            <strong>Y lo que cuesta.</strong> El 16 de diciembre, un envío normal que quisiera entrar en el
            siguiente bloque pagaba unos 35 céntimos en Bitcoin. En Litecoin, menos de una centésima de céntimo.
            Su cola de espera, la <Termino slug="mempool">mempool</Termino>, se vacía casi en cada bloque, así que
            no hay que pujar.
          </p>
          <p>
            Con la <strong>comisión mediana</strong>, la del pago que queda justo en medio, la distancia se achica:
            un céntimo en Bitcoin y tres centésimas de céntimo en Litecoin. Un mes antes, la de Bitcoin era de 13
            céntimos. Esa es la diferencia de fondo: <Anotacion tipo="underline" color="var(--menta)" grosor={2} animar={false}>en Litecoin el coste apenas se mueve.</Anotacion>
          </p>
        </div>
        <p className="gbc-fuente">
          Comisión para entrar pronto: 6 <Termino slug="satoshi">satoshis</Termino> por byte en mempool.space y 1 litoshi en litecoinspace.org, para
          un envío de 141 bytes virtuales. Medianas de 24 horas: Blockchair, 16 de diciembre y 14 de noviembre de
          2026.
        </p>
        <Postit color="amarillo" giro={-2}>
          <SimboloEstudio tipo="asterisco" color="cielo" className="postit-esquina" retraso={400} />
          <div className="postit-titulo">Lo que pagas de verdad no es la red</div>
          <div className="postit-cuerpo">
            <p>Es la tarifa fija de la plataforma por retirar. Bitvavo cobra 0,011 LTC, unos 42 céntimos:{" "}
            <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} animar={false}>más de mil veces lo que cuesta el envío en la red</Anotacion>. Aun así sale a cuenta frente a
            bitcoin, por el que pide 0,000031 BTC, unos 1,27 €.</p>
          </div>
        </Postit>
      </GuiaSeccion>

      {/* ── 4 ── */}
      <GuiaSeccion
        id="mineria"
        n={4}
        color="menta"
        rotulo="Quién la sostiene"
        titulo="Cómo se mina Litecoin, y por qué vive de Dogecoin"
        enUnaLinea="Los mineros de Litecoin cobran también en Dogecoin, y de ahí les llega el 81 % del premio: su seguridad depende de otra moneda."
      >
        <div className="gbc-body">
          <p>
            Litecoin la mantienen mineros, como Bitcoin, pero con otro algoritmo. Charlie Lee eligió Scrypt, que
            exige mucha memoria, para que se pudiera minar con un ordenador corriente.
          </p>
          <p>
            <Anotacion tipo="circle" junta animar={false}>Esa idea no duró.</Anotacion> Hacia 2014 llegaron las máquinas <Termino slug="asic">ASIC</Termino> para Scrypt, y{" "}
            <Anotacion tipo="underline" color="var(--coral)" grosor={2} retraso={300}>hoy minar Litecoin en casa no sale a cuenta</Anotacion>. La potencia de la red, su{" "}
            <Termino slug="hash-rate">hash rate</Termino>, ronda los 2,1 PH/s: unos dos mil billones de cálculos
            por segundo. Casi todo sale de granjas profesionales.
          </p>
          <p>
            Desde septiembre de 2014, Dogecoin admite la <Termino slug="mineria-fusionada">minería
            fusionada</Termino> con Litecoin. Las dos usan Scrypt, así que{" "}
            <Anotacion tipo="underline" color="var(--azul)" retraso={300}>un minero protege ambas redes con el mismo trabajo y cobra los dos premios</Anotacion>. Lo
            que casi nadie cuenta es cómo se reparten:
          </p>
        </div>

        <PanelDatos
          color="amarillo"
          icono={<Coins size={20} strokeWidth={2.6} />}
          rotulo="El premio de un minero cada 2,5 minutos"
          titulo="De cada 100 euros, 81 llegan de Dogecoin"
        >
          <ul className="ltc-barras gbc-pasteles">
            {INGRESOS.map((p) => (
              <li key={p.nombre}>
                <span className="ltc-barra-nombre">{p.nombre}<small>{p.nota}</small></span>
                <span className="ltc-barra" aria-hidden="true"><i style={{ width: `${p.ancho}%` }} /></span>
                <strong>{p.cifra}</strong>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <p className="gbc-fuente">
          Cálculo propio, sin comisiones: 6,25 LTC por bloque de Litecoin y 2,5 bloques de Dogecoin de 10.000 DOGE
          en el mismo tiempo. Precios de CoinGecko, 16 de diciembre de 2026. Ese día la potencia de Dogecoin era
          el 93 % de la de Litecoin, según Blockchair: casi todos minan las dos.
        </p>

        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            Tiene su lado bueno. Ese segundo sueldo sostiene la red aunque el premio en LTC se parta por la mitad
            cada cuatro años. <Anotacion tipo="underline" color="var(--coral)" grosor={2} animar={false}>El lado malo es la dependencia.</Anotacion> Si Dogecoin se hundiera, a muchos mineros
            dejarían de salirles las cuentas, y con ellos se iría la protección de Litecoin.
          </p>
          <p>
            La minería está, además, en pocas manos. Los mineros se juntan en grupos, los pools, y tres de ellos
            pusieron más de siete de cada diez bloques del último mes:
          </p>
        </div>

        <PanelDatos
          color="cielo"
          icono={<Pickaxe size={20} strokeWidth={2.6} />}
          rotulo="Quién pone los bloques"
          titulo="Tres grupos suman el 72 %"
        >
          <ul className="ltc-barras gbc-pasteles">
            {POOLS.map((p) => (
              <li key={p.nombre}>
                <span className="ltc-barra-nombre">{p.nombre}</span>
                <span className="ltc-barra" aria-hidden="true"><i style={{ width: `${p.ancho}%` }} /></span>
                <strong>{p.cifra}</strong>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <p className="gbc-fuente">
          Bloques del último mes por grupo: litecoinspace.org, 16 de diciembre de 2026. En Bitcoin los tres
          primeros suman el 62 %, según mempool.space. Un grupo no es un solo dueño: sus mineros pueden irse a
          otro.
        </p>
      </GuiaSeccion>

      {/* ── Anuncio de media guía ── */}
      <GuiaAnuncio producto="portfolio" variante="compacto" estado={d.estado} />

      {/* ── 5 ── */}
      <GuiaSeccion
        id="halving"
        n={5}
        color="cielo"
        rotulo="El calendario"
        titulo="¿Cuándo es el próximo halving de Litecoin?"
        enUnaLinea="El próximo halving de Litecoin llega entre finales de julio y primeros de agosto de 2027, y los anteriores no garantizaron ninguna subida."
      >
        <div className="gbc-body">
          <p>
            <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>Entre finales de julio y primeros de agosto de 2027, en el bloque 3.360.000.</Anotacion> Cada 840.000 bloques,
            unos cuatro años, <Anotacion tipo="underline" color="var(--azul)" grosor={2} animar={false}>el premio por bloque se reduce a la mitad</Anotacion>. Es
            el <Termino slug="halving">halving</Termino>, el mismo mecanismo de Bitcoin. Esta vez bajará de 6,25 a
            3,125 LTC.
          </p>
          <p>
            ¿Y el precio? Se repite que un halving lo hace subir. Comparamos lo que valía LTC el día de cada uno y
            un año después:
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Halving</th><th>Premio</th><th>Precio ese día</th><th>Un año después</th></tr></thead>
            <tbody>
              {HALVINGS.map((h) => (
                <tr key={h.fecha}>
                  <td><strong>{h.fecha}</strong></td>
                  <td>{h.premio}</td>
                  <td>{h.dia}</td>
                  <td>{h.despues} <strong className={h.sube ? "ltc-sube" : "ltc-baja"}>{h.cambio}</strong></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">
          Fechas: los propios bloques de la red, hora universal. Precios: cierre del día en Bitfinex. La
          estimación de 2027: el 16 de diciembre de 2026 faltaban 128.901 bloques; a 2,5 minutos exactos sería el
          28 de julio, y al ritmo del último mes, el 4 de agosto.
        </p>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            <Anotacion tipo="underline" color="var(--coral)" grosor={2} retraso={300}>En dos de los tres, un año después LTC valía menos.</Anotacion> Un halving reduce las monedas nuevas, pero su
            fecha se conoce desde 2011 y no trae compradores. Tres casos tampoco dan para una regla, ni en un
            sentido ni en el otro.
          </p>
          <p>
            Lo que sí cambia es la <Termino slug="inflacion">inflación</Termino>. Hoy es del{" "}
            <Anotacion tipo="circle" junta animar={false}>1,7 %</Anotacion> al año, el doble que la de Bitcoin. Tras el halving bajará a algo más del 0,8 %. Y los
            mineros dependerán aún más de Dogecoin: a precios de hoy, el LTC sería solo uno de cada diez euros de su
            premio.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── 6 ── */}
      <GuiaSeccion
        id="laboratorio"
        pegatina="/cuaderno/moneda-laboratorio-pegatina.webp"
        n={6}
        color="lila"
        rotulo="El banco de pruebas"
        titulo="SegWit, Lightning y MWEB: lo que Litecoin probó antes que Bitcoin"
        enUnaLinea="Litecoin estrenó mejoras antes que Bitcoin y desde 2022 permite ocultar cantidades, aunque ahí solo está el 0,6 % de sus monedas."
      >
        <div className="gbc-body">
          <p>
            <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>El papel más útil de Litecoin ha sido el de laboratorio.</Anotacion> Como su código es casi el de Bitcoin, sirve
            para probar mejoras con dinero real antes de llevarlas a la red grande.
          </p>
        </div>

        <PanelDatos
          color="menta"
          icono={<FlaskConical size={20} strokeWidth={2.6} />}
          rotulo="Lo que estrenó"
          titulo="Tres pruebas con dinero de verdad"
        >
          <ol className="ltc-fichas ltc-fichas--tres gbc-pasteles">
            <li>
              <span aria-hidden="true">1</span>
              <small>10 de mayo de 2017</small>
              <h3>SegWit</h3>
              <p><Termino slug="segwit">SegWit</Termino> separa las firmas del resto de la operación y deja más sitio en cada bloque. Bitcoin lo activó tres meses después.</p>
            </li>
            <li>
              <span aria-hidden="true">2</span>
              <small>Mayo de 2017</small>
              <h3>Lightning</h3>
              <p>Uno de los primeros pagos reales por <Termino slug="lightning-network">Lightning</Termino>, la <Termino slug="capa-2">capa 2</Termino> de pagos rápidos, se hizo sobre Litecoin.</p>
            </li>
            <li>
              <span aria-hidden="true">3</span>
              <small>Mayo de 2022</small>
              <h3>MWEB</h3>
              <p>Una zona paralela en cada bloque donde cantidades y direcciones van ocultas. Es voluntaria: solo la usa quien quiere.</p>
            </li>
          </ol>
        </PanelDatos>

        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            Aquella pelea por el tamaño de los bloques acabó partiendo Bitcoin en dos en agosto de 2017, con un{" "}
            <Termino slug="hard-fork">hard fork</Termino> del que nació Bitcoin Cash. Litecoin pasó por el mismo
            cambio sin romperse.
          </p>
          <p>
            MWEB son las siglas de MimbleWimble Extension Blocks. Sus direcciones empiezan por «ltcmweb1». El 16 de
            diciembre de 2026 guardaba 483.135 LTC, <Anotacion tipo="underline" color="var(--lila)" grosor={2} retraso={300}>un 0,6 % de los que existen</Anotacion>. El resto de Litecoin es
            tan visible en un <Termino slug="explorador-de-bloques">explorador de bloques</Termino> como Bitcoin.
          </p>
          <p>
            Por eso no es una <Termino slug="moneda-de-privacidad">moneda de privacidad</Termino> como{" "}
            <Link href="/guias/monero">Monero</Link>, donde todo va oculto siempre. Se parece más a{" "}
            <Link href="/guias/zcash">Zcash</Link>: <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} animar={false}>una moneda pública con una puerta a la privacidad.</Anotacion>
          </p>
          <p>
            Esa puerta tuvo un precio. En junio de 2022, los cinco grandes exchanges de Corea del Sur anunciaron
            que retiraban Litecoin. Su ley prohíbe las operaciones anónimas, y no podían garantizar que sus
            clientes no las usaran.
          </p>
        </div>
        <p className="gbc-fuente">
          Saldo de MWEB: leído en el bloque 3.231.000 de la red, 16 de diciembre de 2026. Incluye los 85.034 LTC
          congelados que explica el apartado siguiente.
        </p>
        <Postit color="coral" giro={1.5}>
          <SimboloEstudio tipo="exclamacion" color="coral" className="postit-esquina" retraso={400} />
          <div className="postit-titulo">No envíes LTC desde MWEB a un exchange</div>
          <div className="postit-cuerpo">
            <p>Kraken avisa de que los ingresos hechos con MWEB no se abonan y pueden perderse, también si acaban
            de salir de esa zona. Antes de ingresar, pásalos primero a una dirección normal tuya y envíalos desde
            ahí.</p>
          </div>
        </Postit>
      </GuiaSeccion>

      {/* ── 7 ── */}
      <GuiaSeccion
        id="seguridad"
        n={7}
        color="amarillo"
        rotulo="Lo que pasó en 2026"
        titulo="¿Es seguro Litecoin? El fallo que creó 85.034 LTC"
        enUnaLinea="En 2026 un fallo de MWEB permitió sacar 85.034 LTC de la nada; se repuso la cantidad, pero la red tuvo que reescribir 13 bloques."
      >
        <div className="gbc-body">
          <p>
            Litecoin lleva funcionando desde 2011, y no consta que nadie haya roto su parte de siempre, la heredada de Bitcoin. MWEB es otra historia. <Anotacion tipo="underline" color="var(--coral)" grosor={2} retraso={300}>En 2026 la atacaron dos veces por el mismo sitio</Anotacion>, y las guías en español que leímos al preparar esta no lo cuentan.
          </p>
        </div>

        <PanelDatos
          color="coral"
          icono={<ShieldAlert size={20} strokeWidth={2.6} />}
          rotulo="Marzo a septiembre de 2026"
          titulo="Dos ataques al mismo punto, y cuatro arreglos"
        >
          <ol className="ltc-fichas gbc-pasteles">
            {INCIDENTE.map((c, i) => (
              <li key={c.titulo}>
                <span aria-hidden="true">{i + 1}</span>
                <small>{c.cuando}</small>
                <h3>{c.titulo}</h3>
                <p>{c.texto}</p>
              </li>
            ))}
          </ol>
        </PanelDatos>
        <p className="gbc-fuente">
          La salida y la vuelta de los 85.034,47 LTC las comprobamos en los bloques 3.073.882 y 3.078.098. El
          acuerdo y la recompensa: informe de la Litecoin Foundation, citado por la prensa. La reorganización,
          bloques 3.095.930 a 3.095.943: The Block, abril de 2026. Versiones: repositorio oficial.
        </p>

        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            <strong>¿Quién perdió dinero?</strong> Quien tenía LTC guardado, no: las operaciones válidas siguieron
            en pie. El golpe se lo llevaron los servicios que cambian monedas entre redes. Dieron por buenos unos
            LTC que luego dejaron de existir. Uno de ellos calculó su exposición en unos 600.000 dólares.
          </p>
          <p>
            <strong>Qué se aprende.</strong> Reescribir bloques es lo que temes cuando cobras: el pago que habías
            visto desaparece. <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>Aquel día desaparecieron 13 bloques, uno más de los 12 que pide Kraken.</Anotacion> Las
            confirmaciones reducen el riesgo, no lo eliminan.
          </p>
          <p>
            También deja dos lecturas opuestas. La red reaccionó en horas y el dinero se repuso. Pero el fallo de
            marzo no se hizo público hasta después del segundo ataque, y el arreglo dependió de que unos pocos
            grupos de minería se coordinaran.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── 8 ── */}
      <GuiaSeccion
        id="comprar"
        n={8}
        color="menta"
        rotulo="Cómo hacerlo bien"
        titulo="Cómo comprar Litecoin y guardarlo, paso a paso"
        enUnaLinea="Litecoin se compra con euros en una plataforma autorizada; para guardarlo, cartera propia, prueba pequeña y el justificante a salvo."
      >
        <div className="gbc-body">
          <p>
            Comprar LTC es sencillo: está en las grandes plataformas que operan en España. Lo que conviene
            cuidar es lo que viene después, sacarlo y guardarlo.
          </p>
        </div>

        <PanelDatos
          color="lila"
          icono={<Footprints size={20} strokeWidth={2.6} />}
          rotulo="Paso a paso"
          titulo="De tus euros a tu cartera, en cinco pasos"
        >
          <ol className="ltc-fichas gbc-pasteles">
            {PASOS.map((p, i) => (
              <li key={p.titulo}>
                <span aria-hidden="true">{i + 1}</span>
                <h3>{p.titulo}</h3>
                <p>{p.texto}</p>
              </li>
            ))}
          </ol>
        </PanelDatos>

        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            Tenerlo en tu <Termino slug="wallet">cartera</Termino> es{" "}
            <Termino slug="autocustodia">autocustodia</Termino>: <Anotacion tipo="underline" color="var(--menta)" grosor={2} animar={false}>te protege de que el exchange quiebre o deje de
            ofrecerlo</Anotacion>, como pasó en Corea. A cambio, si pierdes tu{" "}
            <Termino slug="seed-phrase">frase semilla</Termino>, nadie puede devolverte las monedas. Para cantidades
            que no vayas a mover, lo más seguro es una <Termino slug="cold-wallet">cartera fría</Termino>.
          </p>
        </div>
        <Postit color="coral" giro={-1.5}>
          <SimboloEstudio tipo="exclamacion" color="coral" className="postit-esquina" retraso={400} />
          <div className="postit-titulo">Si usas Electrum-LTC, léelo</div>
          <div className="postit-cuerpo">
            <p>A principios de diciembre de 2026 la Litecoin Foundation avisó de que se está robando con un fallo de
            sus versiones antiguas. El truco: tu pago parece atascado, subes la comisión y, sin verlo, firmas un
            envío al ladrón. No subas la comisión de un pago atascado sin revisar entera la dirección de
            destino.</p>
          </div>
        </Postit>
        <p className="gbc-fuente">
          Plataformas con mercado en euros: sus API públicas, 16 de diciembre de 2026. Fallo de Electrum: aviso
          CVE-2026-117601 de la base de datos de GitHub; el aviso de la fundación, por la prensa.
        </p>
      </GuiaSeccion>

      {/* ── 9 ── */}
      <GuiaSeccion
        id="espana"
        n={9}
        color="cielo"
        rotulo="Si vives en España"
        titulo="Litecoin desde España: Hacienda, el ETF y la norma de 2027"
        enUnaLinea="Pagar con Litecoin es vender para Hacienda, el ETF de EE. UU. no está a tu alcance y la norma de 2027 deja a LTC en zona gris."
      >
        <div className="gbc-body">
          <p>
            <strong>Hacienda.</strong> Litecoin tributa como cualquier otra criptomoneda. Lo que choca con su idea
            de dinero para el día a día es esto: <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>cada pago con LTC es una venta</Anotacion>, aunque sea un café.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Lo que haces</th><th>Lo que ve Hacienda</th></tr></thead>
            <tbody>
              <tr><td><strong>Compras LTC con euros</strong></td><td>Nada que declarar todavía; apunta lo que te costó</td></tr>
              <tr><td><strong>Lo vendes por euros</strong></td><td><Termino slug="ganancia-patrimonial">Ganancia o pérdida</Termino>, calculada con el método <Termino slug="fifo">FIFO</Termino></td></tr>
              <tr><td><strong>Lo cambias por otra criptomoneda</strong></td><td>Una <Termino slug="permuta">permuta</Termino>: también es una venta</td></tr>
              <tr><td><strong>Pagas algo con LTC</strong></td><td>Lo mismo: entregas la moneda a su valor de ese día</td></tr>
              <tr><td><strong>Lo guardas en una plataforma extranjera</strong></td><td>Puede tocarte el <Termino slug="modelo-721">modelo 721</Termino> si pasas de 50.000 € en total</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            <SimboloEstudio tipo="flecha" color="azul" margen giro={40} semilla={5} animar={false} />
            Con números: compraste 2 LTC a 25 € cada uno y pagas con ellos una cena cuando valen 38,35 €. Entregas
            76,70 € que te costaron 50 €. Has ganado 26,70 €, y al 19 % del primer tramo de la <Termino slug="base-del-ahorro">base del ahorro</Termino> son unos 5 €. El
            cálculo completo está en la guía de{" "}
            <Link href="/guias/fiscalidad-cripto-espana">fiscalidad de las criptomonedas en España</Link>.
          </p>
          <p>
            <strong>El ETF.</strong> En Estados Unidos hay un <Termino slug="etf-de-bitcoin">ETF al contado</Termino> desde octubre de 2025, el Canary Litecoin
            ETF (LTCC). Es pequeño: a 30 de septiembre de 2026 guardaba 214.247 LTC, unos 14 millones de dólares.{" "}
            <Anotacion tipo="underline" color="var(--coral)" grosor={2} animar={false}>Un particular español no puede comprarlo</Anotacion>, porque no publica el{" "}
            <Termino slug="kid">documento de datos fundamentales</Termino> que exige la UE. Lo que sí cotiza en
            Europa son <Termino slug="etp">ETP</Termino> respaldados por LTC, como el de CoinShares, con un coste
            del 1,5 % al año.
          </p>
          <p>
            <strong>La norma de julio de 2027.</strong> El reglamento europeo contra el blanqueo prohíbe a las
            plataformas operar con monedas que refuercen el anonimato desde el{" "}
            <Anotacion tipo="box" color="var(--lila)" grosor={2} relleno={[1, 4]} animar={false}>10 de julio de 2027</Anotacion>. En su definición entran también las que ocultan los datos solo si el usuario lo elige, y MWEB es justo eso.
          </p>
          <p>
            ¿Retirarán Litecoin? <Anotacion tipo="underline" color="var(--lila)" grosor={2} retraso={300}>A diciembre de 2026 no hemos encontrado ninguna lista ni aclaración
            oficial.</Anotacion> Puede que baste con rechazar los envíos de MWEB, como ya hace Kraken, o puede que alguna
            plataforma prefiera no arriesgarse. La norma obliga a las empresas: no te prohíbe a ti tener LTC.
          </p>
        </div>
        <p className="gbc-fuente">
          Permuta: consulta V0999-18 de la Dirección General de Tributos. ETF: informe trimestral de Canary a la
          SEC, a 30 de septiembre de 2026. Norma: artículos 2 y 79 del Reglamento (UE) 2024/1624. El ejemplo es
          nuestro.
        </p>
      </GuiaSeccion>

      {/* ── 10 ── */}
      <GuiaSeccion
        id="riesgos"
        n={10}
        color="coral"
        rotulo="Lo que puede salir mal"
        titulo="Los riesgos de invertir en Litecoin"
        enUnaLinea="Litecoin vale un 90 % menos que en su máximo de 2021, depende de Dogecoin y compite con formas de pagar que no existían en 2011."
      >
        <div className="gbc-body">
          <Llave color="azul" semilla={9}>
          <ul>
            <li><strong>El precio.</strong> LTC marcó su <Termino slug="ath">máximo histórico</Termino>, 410 dólares, en mayo de 2021. El 16 de diciembre de 2026 valía 40,90: <Anotacion tipo="circle" junta animar={false}>un 90 % menos</Anotacion>. Solo en el último año ha perdido un 49 %, y su <Termino slug="volatilidad">volatilidad</Termino> sigue siendo alta.</li>
            <li><strong>Su razón de ser se ha estrechado.</strong> Pagar barato y rápido ya lo hacen las <Termino slug="stablecoin">stablecoins</Termino> en redes baratas, sin el vaivén del precio. <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} animar={false}>Litecoin compite con eso, no solo con Bitcoin.</Anotacion></li>
            <li><strong>Depende de Dogecoin.</strong> De ahí llegan cuatro de cada cinco euros del premio de sus mineros. Si ese ingreso cae, cae la potencia que protege la red.</li>
            <li><strong>Minería concentrada.</strong> Dos grupos juntaron el 55 % de los bloques del último mes. De ponerse de acuerdo, podrían intentar un <Termino slug="ataque-del-51">ataque del 51 %</Termino>.</li>
            <li><strong>MWEB puede volver a fallar.</strong> Es código complejo y más reciente que el resto, y en 2026 lo atacaron dos veces.</li>
            <li><strong>La regulación europea.</strong> Si las plataformas leen la norma de 2027 en su sentido más amplio, <Anotacion tipo="underline" color="var(--coral)" grosor={2} animar={false}>podrían dejar de ofrecerlo</Anotacion>.</li>
            <li><strong>Un mercado menor.</strong> Se negocian unos 300 millones de euros al día. Con menos <Termino slug="liquidez">liquidez</Termino>, una venta grande mueve más el precio.</li>
          </ul>
          </Llave>
          <p>
            Hay un dato que retrata el momento. La empresa cotizada que más apostó por él, Lite Strategy, compró
            929.548 LTC en 2025. A 30 de septiembre de 2026 le quedaban 751.798.
          </p>
        </div>
        <p className="gbc-fuente">
          Precio, máximo y volumen: CoinGecko, 16 de diciembre de 2026. Lite Strategy: sus informes a la SEC; la
          cifra de septiembre incluye los LTC prestados como garantía.
        </p>
        <DisclaimerRiesgo variante="general" />
      </GuiaSeccion>

      {/* ── 11 ── */}
      <GuiaSeccion
        id="preguntas"
        n={11}
        color="lila"
        rotulo="Dudas sueltas"
        titulo="Preguntas frecuentes sobre Litecoin"
      >
        <div className="gbc-body ltc-preguntas">
          <h3>¿Litecoin tiene futuro?</h3>
          <p>
            Nadie lo sabe. A favor: quince años en marcha, comisiones mínimas y presencia en las grandes plataformas. En contra: las stablecoins hacen hoy el mismo trabajo sin que cambie su valor, y una moneda que fue de las primeras por valor hoy es la número 23.
          </p>
          <h3>¿Es mejor Litecoin o Bitcoin?</h3>
          <p>
            Depende de para qué. Para enviar una cantidad pequeña, Litecoin es más barato y su coste apenas cambia.
            Como <Termino slug="reserva-de-valor">reserva de valor</Termino>, Bitcoin tiene una red mucho más grande, más protegida y más fácil de
            vender.
          </p>
          <h3>¿Cuántos Litecoin hay y cuántos habrá?</h3>
          <p>
            En diciembre de 2026 hay 77,9 millones, el 92,8 % del total. Nunca habrá más de 84 millones, y el último se creará ya entrado el siglo XXII, como en Bitcoin.
          </p>
          <h3>¿Se puede minar Litecoin en casa?</h3>
          <p>
            Poder, sí. Compensar, casi nunca. Hace falta una máquina ASIC para Scrypt, que consume mucha luz y hace
            ruido. Con un ordenador normal no se gana nada.
          </p>
          <h3>¿Litecoin es anónimo?</h3>
          <p>
            No. Sus operaciones son públicas, igual que las de Bitcoin. Solo las que pasan por MWEB ocultan la
            cantidad y las direcciones, y la entrada y la salida de esa zona siguen a la vista.
          </p>
          <h3>¿Tiene contratos inteligentes?</h3>
          <p>
            La red de Litecoin, no. Un proyecto llamado LitVM quiere añadir{" "}
            <Termino slug="smart-contract">contratos inteligentes</Termino> en una capa aparte. En diciembre de
            2026 seguía en pruebas y no hemos visto confirmado su lanzamiento.
          </p>
          <h3>¿Qué pasa si envío LTC a una dirección de Bitcoin?</h3>
          <p>
            Lo normal es que la cartera lo rechace, porque las direcciones modernas son distintas: «ltc1» en
            Litecoin y «bc1» en Bitcoin. Si una plataforma te deja elegir red, comprueba que pone Litecoin en los dos
            extremos.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── Anuncio final ── */}
      <GuiaAnuncio producto="cursos" estado={d.estado} />

      {/* ── QUIZ ── */}
      <section id="quiz" className="gbc-section">
        <div className="gbc-gc">
          <h2 className="sr-only">Comprueba lo que sabes de Litecoin</h2>
          {d.isRegistered ? <GuideLitecoinQuiz /> : <GuideQuizCuenta slug={SLUG} />}
        </div>
      </section>

      <GuiaFinal slug={SLUG}>
        <GuideInteractions {...d.interacciones} />
      </GuiaFinal>

      <Footer />
    </div>
  );
}
