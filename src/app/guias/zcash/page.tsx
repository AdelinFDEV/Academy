import type { Metadata } from "next";
import { CalendarClock, Coins, Footprints, Layers, Lightbulb, PieChart } from "lucide-react";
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
import GuideZcashTransacciones from "./GuideZcashTransacciones";
import GuideZcashQuiz from "./GuideZcashQuiz";
import "./zcash.css";

/**
 * Guía «Qué es Zcash» (14-11-2026; revisada a fondo el 08-12-2026).
 * Consulta objetivo: «qué es zcash».
 *
 * La idea que la ordena: en Zcash la privacidad es OPCIONAL, y casi todo lo
 * que importa sale de ahí (qué ve un tercero, cuánto está blindado, qué puede
 * hacer un exchange europeo y qué no). Lo que tiene y los primeros resultados
 * en español no (Decrypt, Finst, CoinDesk, CryptoTicker, Datawallet; leídos el
 * 08-12-2026): el comparador de los cuatro tipos de operación, la cuenta de
 * cuánto ZEC nuevo sale cada día y quién lo cobra, el paso a paso para usarlo
 * en privado saliendo de un exchange que solo retira a direcciones «t», y todo
 * lo de España: si es legal, dónde cotiza en euros y qué paga a Hacienda.
 *
 * LO QUE CADUCA, y de dónde sale cada cifra (todo leído el 08-12-2026; el
 * detalle, en informes/guia-zcash-hoja-de-datos.md):
 *  · Precio, puesto y ZEC emitidos: CoinGecko.
 *  · Fondos blindados, porcentaje blindado, migración de Orchard a Ironwood y
 *    operaciones al día: ZecStats (zecstats.org y zecstats.com).
 *  · Alturas y fechas de las actualizaciones, recompensa, comisiones y reglas:
 *    los ZIP (zips.z.cash) y las marcas de tiempo de los bloques.
 *  · Fondo de los poseedores y grandes tenedores: OpenZcash y la nota de
 *    Cypherpunk; el ETF de Grayscale, prensa que cita sus datos (4-12-2026).
 *  · Dónde cotiza en euros: las API públicas de Kraken, Bitstamp y OKX.
 * Al revisarla se cambian también las preguntas 3 y 4 del quiz. Fechas que
 * obligan a volver: la votación del fondo que abre el 17-12-2026, NU7.1 (sin
 * fecha), la transposición de DAC8 en España y el 10-07-2027.
 */
export const metadata: Metadata = {
  alternates: { canonical: "/guias/zcash" },
  title: "Qué es Zcash (ZEC): cómo funciona y si es legal",
  description:
    "Qué es Zcash y qué ve un tercero en cada pago: el 29 % de ZEC blindado, el fallo de 2026, cómo usarlo, si es legal en España y qué paga a Hacienda.",
  openGraph: {
    title: "Qué es Zcash (ZEC): la privacidad que se elige, con datos de la red",
    description:
      "Un comparador de los cuatro tipos de pago, cuánto ZEC está blindado de verdad, el fallo de Orchard y la salida por Ironwood, y Zcash desde España: dónde cotiza, si es legal y Hacienda. Con quiz.",
    type: "article",
  },
};

const SLUG = "zcash";

const SECCIONES = [
  { id: "que-es", label: "Qué es" },
  { id: "transparente-blindada", label: "Transparente o blindada" },
  { id: "como-funciona", label: "Cómo funciona" },
  { id: "orchard-ironwood", label: "El fallo de 2026" },
  { id: "cuanto-blindado", label: "Cuánto está blindado" },
  { id: "moneda", label: "La moneda ZEC" },
  { id: "como-se-usa", label: "Cómo se usa" },
  { id: "espana", label: "Desde España" },
  { id: "errores", label: "Ideas equivocadas" },
  { id: "riesgos", label: "Riesgos" },
  { id: "preguntas", label: "Preguntas" },
  { id: "quiz", label: "Quiz" },
];

/** Los cuatro fondos blindados. Saldos: zecstats.org, 8-12-2026. `ancho`: saldo / saldo de Ironwood × 100. */
const FONDOS = [
  { nombre: "Sprout", desde: "2016", cifra: "12.224 ZEC", ancho: 0.3, texto: "El fondo original, creado con la primera ceremonia. Congelado desde el 6 de noviembre de 2026: lo que queda dentro no se puede gastar." },
  { nombre: "Sapling", desde: "2018", cifra: "256.182 ZEC", ancho: 5.8, texto: "Hizo los pagos privados lo bastante ligeros para un móvil. Nació de una segunda ceremonia, abierta a voluntarios. Sigue abierto." },
  { nombre: "Orchard", desde: "2022", cifra: "310.340 ZEC", ancho: 7.1, texto: "El primero sin ceremonia. Sellado en julio de 2026 tras descubrirse un fallo: ya no admite entradas, solo salidas hacia Ironwood." },
  { nombre: "Ironwood", desde: "2026", cifra: "4.394.151 ZEC", ancho: 100, texto: "El fondo actual, sin ceremonia. Guarda el 88 % de todo lo blindado." },
];

/** El fallo de Orchard y lo que vino después. Alturas y fechas: ZIP 257, 258 y 259 y los bloques. */
const HITOS = [
  { cuando: "29 de mayo", titulo: "Se encuentra el fallo", texto: "Taylor Hornby, investigador independiente, lo descubre mientras audita Orchard por encargo de Shielded Labs. Avisa esa misma noche a los desarrolladores." },
  { cuando: "1 de junio", titulo: "Orchard se apaga", texto: "Una actualización de urgencia desactiva los pagos de Orchard durante unas 24 horas, sin explicar todavía por qué." },
  { cuando: "3 de junio", titulo: "El arreglo", texto: "La actualización NU6.2 corrige el circuito y vuelve a encender Orchard. El aviso oficial dice que no hay pruebas de que nadie lo usara." },
  { cuando: "28 de julio", titulo: "Ironwood", texto: "La actualización NU6.3 abre un fondo nuevo en el bloque 3.428.143 y sella Orchard, que guardaba 3,66 millones de ZEC." },
  { cuando: "6 de noviembre", titulo: "NU7", texto: "Los bloques pasan de 75 a 25 segundos y el fondo Sprout, el de 2016, queda congelado con 12.224 ZEC dentro." },
];

/** Quién ha cobrado el 20 % del bloque que no va al minero. ZIP 1014, 1015 y 1016. */
const REPARTO = [
  { cuando: "2016-2020", que: "Recompensa de los fundadores", texto: "El 20 % de cada bloque iba a los fundadores, a la empresa que creó Zcash y a sus inversores. Fue la crítica más repetida de sus primeros años." },
  { cuando: "2020-2024", que: "Fondo de desarrollo", texto: "El mismo 20 %, repartido: 7 % para la empresa creadora, 5 % para la Zcash Foundation y 8 % para becas a terceros." },
  { cuando: "Desde noviembre de 2024", que: "Becas y una hucha cerrada", texto: "El 8 % sigue en becas (Zcash Community Grants). El 12 % pasa a una hucha que nadie puede gastar hasta decidir cómo." },
  { cuando: "Desde noviembre de 2025", que: "Lo votan los poseedores", texto: "La hucha se convierte en un fondo que reparten quienes tienen ZEC: votan cada tres meses, y hacen falta 420.000 ZEC participando y mayoría simple." },
];

/** A dónde van los 1.800 ZEC que se emiten cada día. ZIP 218 y 1016; la cuenta es nuestra. `ancho`: parte / 1.440 × 100. */
const EMISION = [
  { nombre: "Mineros", parte: "80 %", cifra: "1.440 ZEC", ancho: 100 },
  { nombre: "Fondo de los poseedores", parte: "12 %", cifra: "216 ZEC", ancho: 15 },
  { nombre: "Becas (ZCG)", parte: "8 %", cifra: "144 ZEC", ancho: 10 },
];

/** Usar Zcash en privado saliendo de un exchange. Formatos de retirada: ayuda de Kraken, 21-10-2026. */
const PASOS = [
  { titulo: "Instala una cartera que blinde sola", texto: "Zodl, Zingo o Edge figuran en la web oficial como carteras que blindan por defecto. Apunta las palabras de recuperación en papel antes de recibir nada." },
  { titulo: "Compra ZEC en una plataforma autorizada", texto: "Con euros, como cualquier otra criptomoneda. Mientras esté ahí, el ZEC lo guarda la plataforma y ella sabe quién eres." },
  { titulo: "Retira a tu dirección transparente", texto: "Muchos exchanges solo envían a direcciones «t». Ese paso queda público: se ve que salieron tantos ZEC del exchange hacia esa dirección." },
  { titulo: "Blinda", texto: "La cartera mueve el saldo de la dirección transparente al fondo blindado. Se ve cuánto entra; a partir de ahí, se le pierde la pista." },
  { titulo: "Paga dentro del fondo, y sin prisa", texto: "La privacidad está en los pagos de una dirección blindada a otra. Si vas a sacar dinero, que no sea la misma cifra ni el mismo día en que entró." },
];

/** Las tres ideas equivocadas: la frase que se oye y lo que pasa de verdad. */
const IDEAS = [
  {
    mal: "«Zcash es anónimo»",
    bien: "Solo lo es el pago entre direcciones blindadas. El 8 de diciembre de 2026, el 70 % de los ZEC estaba en direcciones transparentes, tan públicas como las de Bitcoin, y los exchanges trabajan sobre todo con ellas.",
  },
  {
    mal: "«Si paso mis ZEC por el fondo blindado, ya no se me puede seguir»",
    bien: "Al entrar y al salir, la cantidad se ve. Quien blinda 2,5 ZEC y saca 2,5 ZEC diez minutos después ha dejado una pista evidente. Lo que protege es el tiempo dentro y no repetir las cifras.",
  },
  {
    mal: "«En 2027 Zcash será ilegal en Europa»",
    bien: "La norma europea obliga a bancos y plataformas, no a ti. Tener ZEC en tu cartera y enviarlo seguirá siendo legal. Lo que puede cerrarse es la vía cómoda para cambiarlo por euros.",
  },
];

export default async function ZcashPage() {
  const d = await datosDeGuia(SLUG);

  return (
    <div className="gbc-wrap">
      <GuideBreadcrumbJsonLd slug={SLUG} />
      <SiteNav {...d.nav} />

      <GuiaIndice slug={SLUG} secciones={SECCIONES} />

      <header className="gbc-hero">
        <h1 className="gbc-hero-title">
          Qué es Zcash (ZEC)<br />
          <span className="gbc-hero-gold">la privacidad que eliges tú</span>
        </h1>
        <p className="gbc-respuesta">
          <SimboloEstudio tipo="estrella" margen className="gbc-respuesta-estrella" retraso={200} />
          <strong><Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>Zcash es una criptomoneda nacida en 2016 que te deja elegir, en cada pago, si es público como
          en Bitcoin o privado.</Anotacion></strong> Con una dirección blindada se ocultan quién paga, quién cobra y cuánto.{" "}
          <Anotacion tipo="underline" color="var(--azul)" grosor={2} retraso={1300}>Esa privacidad es opcional</Anotacion>: en diciembre de 2026 solo el 29 % de los ZEC está blindado. Tenerla es
          legal en España; cambiarla por euros en una plataforma europea puede complicarse desde julio de 2027.
        </p>
        <p className="gbc-revisado">Revisada el <strong>8 de diciembre de 2026</strong> · Datos: ZecStats, las propuestas oficiales de Zcash (ZIP), CoinGecko y la normativa europea</p>
      </header>

      {/* ── 1 ── */}
      <GuiaSeccion
        id="que-es"
        pegatina="/cuaderno/moneda-cortina-pegatina.webp"
        n={1}
        color="cielo"
        rotulo="Lo básico"
        titulo="Qué es Zcash y en qué se diferencia de Bitcoin y de Monero"
        enUnaLinea="Zcash es Bitcoin con una segunda forma de pagar que oculta los datos, y esa forma se usa solo si tú quieres."
      >
        <div className="gbc-body">
          <p>
            Zcash es una <Termino slug="moneda-de-privacidad">moneda de privacidad</Termino>, pero de un tipo
            distinto a las demás. Parte del código de <Termino slug="bitcoin">Bitcoin</Termino> y le añade una
            segunda forma de pagar, en la que los datos del pago no se publican. Su moneda se llama ZEC.
          </p>
          <p>
            Frente a Bitcoin, la diferencia es esa segunda forma: en Bitcoin todo pago queda a la vista para
            siempre. Frente a Monero, la diferencia cabe en una palabra: <strong><Anotacion tipo="circle" junta retraso={200}>opcional</Anotacion></strong>.
            En la <Link href="/guias/monero">guía de Monero</Link> verás que allí todo pago es privado y no se
            puede desactivar. En Zcash conviven dos mundos en la misma{" "}
            <Termino slug="blockchain">blockchain</Termino>: <Anotacion tipo="underline" color="var(--azul)" grosor={2} animar={false}>direcciones transparentes, que lo enseñan todo, y
            direcciones blindadas, que lo ocultan</Anotacion>.
          </p>
          <p>
            La idea sale de un artículo académico de 2014, Zerocash, firmado por siete criptógrafos. La red
            arrancó el 28 de octubre de 2016, impulsada por Zooko Wilcox y su empresa, Electric Coin Company.
          </p>
          <p>
            Esa empresa ya no dirige el proyecto. En enero de 2026 su equipo entero la dejó y fundó ZODL, que
            hoy hace la <Termino slug="wallet">cartera</Termino> más usada, Zodl (antes Zashi). Junto a ZODL
            trabajan la Zcash Foundation, Shielded Labs y varios grupos financiados con becas.{" "}
            <Anotacion tipo="underline" color="var(--lila)" grosor={2} animar={false}>No hay una única empresa al mando</Anotacion>, y el programa es de{" "}
            <Termino slug="codigo-abierto">código abierto</Termino>.
          </p>
        </div>

        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Zcash en cifras</th><th>8 de diciembre de 2026</th></tr></thead>
            <tbody>
              <tr><td><strong>Puesto por <Termino slug="market-cap">capitalización</Termino></strong></td><td>11.º</td></tr>
              <tr><td><strong>Precio de 1 ZEC</strong></td><td>707 € (768 dólares)</td></tr>
              <tr><td><strong>ZEC que habrá como máximo</strong></td><td>21 millones, igual que Bitcoin</td></tr>
              <tr><td><strong>ZEC ya emitidos</strong></td><td>17,08 millones, el 81 %</td></tr>
              <tr><td><strong>ZEC en fondos blindados</strong></td><td>4,97 millones, el 29,1 % de los emitidos</td></tr>
              <tr><td><strong>Un bloque nuevo cada</strong></td><td>25 segundos</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">
          Precio, puesto y monedas emitidas: CoinGecko, 8 de diciembre de 2026. ZEC blindados: ZecStats, el
          mismo día. Tiempo de bloque: propuesta ZIP 218, en vigor desde el 6 de noviembre de 2026.
        </p>
      </GuiaSeccion>

      {/* ── 2 ── */}
      <GuiaSeccion
        id="transparente-blindada"
        n={2}
        color="lila"
        rotulo="La diferencia, a la vista"
        titulo="Direcciones transparentes y blindadas: qué ve un tercero en cada pago"
        enUnaLinea="Solo el pago de una dirección blindada a otra lo oculta todo: al entrar y al salir del fondo, la cantidad se ve."
      >
        <div className="gbc-body">
          <p>
            Para entender Zcash en la práctica, empieza por sus direcciones. Las transparentes empiezan por
            «t» y funcionan como las de Bitcoin. Las blindadas, que otras webs llaman «protegidas», guardan el
            dinero en lo que Zcash llama un fondo blindado. Las carteras actuales usan además direcciones
            unificadas, que empiezan por «u» y agrupan los dos tipos en una sola.
          </p>
          <p>
            Según de dónde sale el dinero y adónde llega, hay cuatro tipos de operación. Cada uno deja ver
            cosas distintas en el <Termino slug="explorador-de-bloques">explorador de bloques</Termino>. Pruébalo
            con un pago de ejemplo:
          </p>
        </div>

        <Practica titulo="Ana paga 2,5 ZEC a Luis: ¿qué ve un tercero?">
          <GuideZcashTransacciones />
        </Practica>

        <div className="gbc-tabla-caja" style={{ marginTop: 26 }}>
          <table className="gbc-tabla">
            <thead><tr><th>Tipo</th><th>De dónde a dónde</th><th>Qué se ve</th><th>Qué se oculta</th></tr></thead>
            <tbody>
              <tr><td><strong>Transparente</strong></td><td>t → t</td><td>Emisor, receptor y cantidad</td><td>Nada</td></tr>
              <tr><td><strong>Blindar</strong></td><td>t → z</td><td>Quién mete el dinero y cuánto</td><td>Quién lo recibe dentro</td></tr>
              <tr><td><strong>Blindada</strong></td><td>z → z</td><td>Que existió, la fecha y la comisión</td><td>Emisor, receptor, cantidad y nota</td></tr>
              <tr><td><strong>Desblindar</strong></td><td>z → t</td><td>Quién recibe y cuánto</td><td>De qué dirección blindada salió</td></tr>
            </tbody>
          </table>
        </div>

        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            <SimboloEstudio tipo="exclamacion" color="coral" margen semilla={6} animar={false} />
            El error típico está en las dos filas del medio. Si blindas 2,5 ZEC y diez minutos después
            desblindas 2,5 ZEC, la cadena no une las dos operaciones, pero cualquiera puede sospecharlo.{" "}
            <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>La privacidad la da mover el dinero <strong>dentro</strong> del fondo blindado, no entrar y salir.</Anotacion>
          </p>
          <p>
            Hay una puerta que abres tú. Cada dirección blindada tiene su{" "}
            <Termino slug="clave-de-visualizacion">clave de visualización</Termino>: <Anotacion tipo="underline" color="var(--azul)" grosor={2} animar={false}>quien la tenga puede ver
            tus operaciones, pero no gastar</Anotacion>. Sirve para enseñarle tus cuentas a un asesor o a una auditoría sin
            hacerlas públicas para todos.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── 3 ── */}
      <GuiaSeccion
        id="como-funciona"
        pegatina="/cuaderno/sobre-sello-pegatina.webp"
        n={3}
        color="menta"
        rotulo="Por dentro"
        titulo="Cómo funciona Zcash: pruebas de conocimiento cero, sin fórmulas"
        enUnaLinea="Cada pago blindado lleva una prueba matemática de que es válido, y la red la comprueba sin ver ni la cantidad ni las direcciones."
      >
        <div className="gbc-body">
          <p>
            <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>Zcash funciona con una idea: demostrar que algo es cierto sin enseñar por qué.</Anotacion> Eso es una{" "}
            <Termino slug="prueba-de-conocimiento-cero">prueba de conocimiento cero</Termino>. El ejemplo de
            siempre: probar que eres mayor de edad sin enseñar tu fecha de nacimiento.
          </p>
          <p>
            En Zcash, cada pago blindado lleva una prueba que dice «este dinero existe, es de quien lo gasta y
            no se ha gastado antes». La red lo comprueba sin ver la cantidad ni las direcciones. La variante
            que usa se llama zk-SNARK: pruebas cortas que cualquier <Termino slug="nodo">nodo</Termino> verifica
            en milisegundos.
          </p>
          <p>
            Las primeras tenían un precio. Para crearlas hacía falta una{" "}
            <Termino slug="configuracion-de-confianza">configuración de confianza</Termino>: una ceremonia que
            fabrica unos parámetros y debe destruir después las claves usadas para hacerlos. Si alguien las
            hubiera guardado, <Anotacion tipo="underline" color="var(--coral)" grosor={2} animar={false}>podría fabricar ZEC falsos dentro del fondo blindado, y nadie lo vería</Anotacion>.
          </p>
          <p>
            En octubre de 2016 la ceremonia la hicieron seis personas en lugares distintos; bastaba con que
            una destruyera su parte. Una firmaba como «John Dobbertin», y en abril de 2022 se supo que era
            Edward Snowden. En 2018 se repitió para el fondo Sapling, abierta a voluntarios, con más de 170
            aportaciones entre sus dos fases.
          </p>
          <p>
            <SimboloEstudio tipo="estrella" margen semilla={8} retraso={200} />
            El paso que lo cambió todo llegó el 31 de mayo de 2022. Ese día se activó Orchard, un fondo con
            un sistema de pruebas nuevo, Halo 2, <Anotacion tipo="underline" color="var(--lila)" grosor={2} retraso={400}>que no necesita ceremonia</Anotacion>. Cada cambio de este tipo es un{" "}
            <Termino slug="hard-fork">hard fork</Termino> pactado, y a lo largo de diez años ha dejado cuatro
            fondos:
          </p>
        </div>

        <PanelDatos
          color="amarillo"
          icono={<Layers size={20} strokeWidth={2.6} />}
          rotulo="Dónde está el ZEC blindado"
          titulo="Cuatro fondos, 4,97 millones de ZEC"
        >
          <ul className="zec-barras gbc-pasteles">
            {FONDOS.map((f) => (
              <li key={f.nombre}>
                <span className="zec-barra-nombre">{f.nombre}<small>desde {f.desde}</small></span>
                <span className="zec-barra" aria-hidden="true"><i style={{ width: `${f.ancho}%` }} /></span>
                <strong>{f.cifra}</strong>
                <p>{f.texto}</p>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <p className="gbc-fuente">
          Saldos de cada fondo: ZecStats, 8 de diciembre de 2026. Fechas de cada fondo: las marcas de tiempo
          de sus bloques de activación. Aportaciones a la ceremonia de Sapling: anuncio de su cierre, agosto de
          2018.
        </p>
      </GuiaSeccion>

      {/* ── Anuncio de media guía ── */}
      <GuiaAnuncio producto="portfolio" variante="compacto" estado={d.estado} />

      {/* ── 4 ── */}
      <GuiaSeccion
        id="orchard-ironwood"
        n={4}
        color="amarillo"
        rotulo="Lo que pasó en 2026"
        titulo="El fallo de Orchard y la salida por Ironwood"
        enUnaLinea="En 2026 se descubrió que Orchard permitía falsificar ZEC desde 2022; se arregló en cinco días y el fondo se selló."
      >
        <div className="gbc-body">
          <p>
            Quitar la ceremonia no quitó todos los riesgos. El 29 de mayo de 2026 se encontró un fallo en el
            circuito de pruebas de Orchard. <Anotacion tipo="underline" color="var(--coral)" grosor={2} retraso={200}>Permitía crear ZEC de la nada sin dejar rastro</Anotacion>, y
            llevaba abierto desde que Orchard se activó: cuatro años.
          </p>
        </div>

        <PanelDatos
          color="lila"
          icono={<CalendarClock size={20} strokeWidth={2.6} />}
          rotulo="2026, mes a mes"
          titulo="Del hallazgo al fondo nuevo, en dos meses"
        >
          <ol className="zec-fichas gbc-pasteles">
            {HITOS.map((h, i) => (
              <li key={h.titulo}>
                <span aria-hidden="true">{i + 1}</span>
                <small>{h.cuando}</small>
                <h3>{h.titulo}</h3>
                <p>{h.texto}</p>
              </li>
            ))}
          </ol>
        </PanelDatos>
        <p className="gbc-fuente">
          Fechas y bloques: propuestas ZIP 257, 258 y 259 y las marcas de tiempo de cada bloque. Hallazgo y
          arreglo: avisos de seguridad de ZODL y de la Zcash Foundation, junio de 2026. Saldo de Orchard al
          sellarse: ZecStats.
        </p>

        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            Lo difícil no era arreglarlo, sino otra pregunta: ¿alguien lo había usado antes? Los avisos
            oficiales dicen que no hay pruebas de ello. Shielded Labs fue más precisa: lo cree improbable,
            pero no puede descartarlo. <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>Probar que nunca se fabricó una moneda falsa es imposible en un fondo
            donde las cantidades no se ven.</Anotacion>
          </p>
          <p>
            Por eso existe Ironwood. Orchard ya no recibe pagos, y solo se puede salir de él hacia el fondo
            nuevo. Esa salida pasa por un <strong><Anotacion tipo="box" color="var(--lila)" grosor={2} relleno={[1, 5]} animar={false} junta>torniquete</Anotacion></strong>, una regla de contabilidad{" "}
            <Anotacion tipo="underline" color="var(--lila)" grosor={2} retraso={300}>que no deja sacar más ZEC de los que entraron de forma verificable</Anotacion>. Si
            alguien hubiera fabricado monedas falsas, se quedarían atrapadas dentro.
          </p>
          <p>
            El precio es doble: cada dueño tiene que mover sus ZEC, y la cantidad que cruza de un fondo a otro
            queda a la vista. Las carteras lo suavizan partiendo el traslado en cifras redondas y espaciadas.
            El 8 de diciembre de 2026 quedaban en Orchard 310.340 ZEC:{" "}
            <Anotacion tipo="underline" color="var(--menta)" grosor={2} animar={false}>más del 90 % ya había cruzado</Anotacion>, y el torniquete no ha saltado.
          </p>
          <p>
            Ironwood nació además con una comprobación que Orchard no tuvo. El día de su activación, el equipo
            de Project Tachyon publicó una demostración revisada por ordenador, con más de 2.700 teoremas, de
            que en el fondo nuevo no cabe una falsificación invisible. Es una garantía mayor, no absoluta:
            descansa en supuestos criptográficos que la demostración da por buenos.
          </p>
        </div>

        <Postit color="amarillo" giro={-2}>
          <SimboloEstudio tipo="nb" color="naranja" className="postit-esquina" retraso={400} />
          <div className="postit-titulo">Ya había pasado una vez</div>
          <div className="postit-cuerpo">
            <p>El 1 de marzo de 2018, Ariel Gabizon, ingeniero de la empresa que creó Zcash, encontró otro fallo
            de falsificación, en las pruebas del fondo original. Se arregló en silencio con Sapling, en octubre
            de 2018, y se hizo público el 5 de febrero de 2019. Tampoco se encontraron pruebas de que se usara.{" "}
            <Anotacion tipo="underline" color="var(--coral)" grosor={2} animar={false}>Dos fallos en diez años</Anotacion>, los dos hallados por gente que trabajaba para el proyecto, es lo que
            tienes que saber antes de comprar.</p>
          </div>
        </Postit>

        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            Mover los fondos también tiene fecha de caducidad. La actualización NU7 dejó de aceptar el formato
            de operación que usaba Sprout, el fondo de 2016. Los <Anotacion tipo="circle" relleno={[4, 8]} animar={false} junta>12.224 ZEC</Anotacion>{" "}
            que nadie había sacado, unos 8,6 millones de euros, no se pueden gastar. No se han destruido, pero
            la propia propuesta avisa de que la posibilidad de gastarlos quizá no vuelva nunca.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── 5 ── */}
      <GuiaSeccion
        id="cuanto-blindado"
        n={5}
        color="cielo"
        rotulo="El dato que importa"
        titulo="¿Cuánto ZEC está blindado de verdad, y por qué te afecta?"
        enUnaLinea="Solo el 29,1 % de los ZEC está blindado, y el porcentaje lleva un año sin crecer: tu privacidad depende de cuánta gente blinda."
      >
        <div className="gbc-body">
          <p>
            <SimboloEstudio tipo="estrella" margen semilla={11} retraso={200} />
            El 8 de diciembre de 2026 había 4,97 millones de ZEC en fondos blindados. Son el{" "}
            <Anotacion tipo="circle" retraso={400} junta>29,1 %</Anotacion> de los 17,08 millones emitidos. El otro 70 % está en direcciones transparentes, a la vista
            como en Bitcoin, y un 0,5 % espera en la hucha del desarrollo.
          </p>
          <p>
            Hay un matiz que casi nadie cuenta: <Anotacion tipo="underline" color="var(--lila)" grosor={2} animar={false}>ese porcentaje no está subiendo</Anotacion>. Según las gráficas de
            ZecStats, rondaba el 30,7 % en diciembre de 2025, cayó al 25,5 % en julio de 2026, tras el fallo de
            Orchard, y se ha recuperado solo en parte. En el mismo periodo el precio se multiplicó: ha entrado
            mucho dinero en Zcash, pero no en su parte privada.
          </p>
          <p>
            Te afecta por una razón sencilla: en privacidad, te escondes entre los demás. Ese grupo se llama{" "}
            <Termino slug="conjunto-de-anonimato">conjunto de anonimato</Termino>, y <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>cuanto más grande, mejor</Anotacion>.
            Si casi nadie blinda, los pocos que lo hacen destacan, y es más fácil relacionar lo que entra con
            lo que sale.
          </p>
          <p>
            Es la crítica que se le hace desde Monero, donde todo pago es privado y el grupo es la red entera.
            La respuesta de Zcash es que, dentro de Ironwood, tu pago se confunde con más de cuatro millones de
            ZEC a la vez, y no con un puñado de señuelos. Las dos cosas son ciertas, y miden cosas distintas.
          </p>
          <p>
            El uso sí crece más que el saldo. De unas 6.850 operaciones de usuarios al día, el 44,6 % tocó una
            dirección blindada, según la media de siete días de ZecStats. Las carteras actuales blindan por
            defecto lo que reciben, y eso se nota.
          </p>
          <p>
            La parte transparente tiene su utilidad: es la que permite a cada{" "}
            <Termino slug="exchange">exchange</Termino> y a los <Termino slug="etp">fondos cotizados</Termino>{" "}
            trabajar con ZEC sin tocar la privacidad. Lo que no cambia es la{" "}
            <Termino slug="fungibilidad">fungibilidad</Termino>. <Anotacion tipo="underline" color="var(--coral)" grosor={2} animar={false}>Un ZEC con historial transparente sí arrastra su
            pasado</Anotacion>, igual que un bitcoin, hasta que pasa un tiempo dentro del fondo blindado.
          </p>
        </div>
        <p className="gbc-fuente">
          ZEC blindados, transparentes y operaciones al día: ZecStats, 8 de diciembre de 2026. Porcentajes de
          meses anteriores: etiquetas de su gráfica histórica, que son aproximadas.
        </p>
      </GuiaSeccion>

      {/* ── 6 ── */}
      <GuiaSeccion
        id="moneda"
        n={6}
        color="lila"
        rotulo="La moneda"
        titulo="Cuántos ZEC hay: 21 millones, halvings y quién cobra cada bloque"
        enUnaLinea="Habrá 21 millones de ZEC, salen 1.800 nuevos cada día y uno de cada cinco no va al minero, sino al desarrollo."
      >
        <div className="gbc-body">
          <p>
            En lo económico, Zcash copia a Bitcoin más de lo que parece. Usa{" "}
            <Termino slug="prueba-de-trabajo">prueba de trabajo</Termino>, con un{" "}
            <Termino slug="algoritmo-de-minado">algoritmo de minado</Termino> llamado Equihash, tiene un tope de
            21 millones y reduce su emisión a la mitad cada cuatro años, con su
            propio <Termino slug="halving">halving</Termino>. La diferencia está en quién cobra cada bloque.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th></th><th>Bitcoin</th><th>Zcash</th></tr></thead>
            <tbody>
              <tr><td><strong>Tope de monedas</strong></td><td>21 millones</td><td>21 millones</td></tr>
              <tr><td><strong>Emitidas</strong></td><td>Cerca de 20 millones</td><td>17,08 millones (8-12-2026)</td></tr>
              <tr><td><strong>Un bloque cada</strong></td><td>10 minutos</td><td>25 segundos (desde el 6-11-2026; antes, 75)</td></tr>
              <tr><td><strong>Recompensa por bloque</strong></td><td>3,125 BTC</td><td>0,52 ZEC</td></tr>
              <tr><td><strong>Monedas nuevas al día</strong></td><td>Unas 450 BTC</td><td>Unos 1.800 ZEC</td></tr>
              <tr><td><strong>Halvings</strong></td><td>2012, 2016, 2020 y 2024</td><td>Noviembre de 2020 y de 2024; el próximo, hacia noviembre de 2028</td></tr>
              <tr><td><strong>Quién cobra el bloque</strong></td><td>El <Termino slug="minero">minero</Termino>, entero</td><td><Anotacion tipo="box" color="var(--lila)" grosor={2} relleno={[2, 5]} animar={false}>El minero, el 80 %; el 20 %, el desarrollo</Anotacion></td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">
          Recompensa, tiempo de bloque y próximo halving (bloque 6.132.390): propuesta ZIP 218. Monedas
          emitidas: CoinGecko, 8 de diciembre de 2026. Con NU7 los bloques salen tres veces más rápido y pagan
          un tercio, así que la emisión diaria no cambió.
        </p>

        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            <SimboloEstudio tipo="estrella" color="naranja" margen semilla={12} animar={false} />
            Hagamos la cuenta que no suele hacerse. Salen 3.456 bloques al día, a 0,52 ZEC cada uno: unos
            1.800 ZEC nuevos. A 707 €, son <strong>1,27 millones de euros diarios</strong> que alguien tiene que
            comprar para que el precio se mantenga. En un año, 657.000 ZEC: una{" "}
            <Termino slug="inflacion">inflación</Termino> del 3,8 %, <Anotacion tipo="underline" color="var(--lila)" grosor={2} retraso={300}>casi cinco veces la de Bitcoin</Anotacion>, que ronda el 0,8 %. Y así se
            reparte cada día:
          </p>
        </div>

        <PanelDatos
          color="menta"
          icono={<PieChart size={20} strokeWidth={2.6} />}
          rotulo="A dónde van los ZEC nuevos"
          titulo="1.800 ZEC al día, unos 1,27 millones de euros"
        >
          <ul className="zec-barras gbc-pasteles">
            {EMISION.map((e) => (
              <li key={e.nombre}>
                <span className="zec-barra-nombre">{e.nombre}<small>{e.parte} del bloque</small></span>
                <span className="zec-barra" aria-hidden="true"><i style={{ width: `${e.ancho}%` }} /></span>
                <strong>{e.cifra}</strong>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <p className="gbc-fuente">
          Reparto: propuestas ZIP 1015 y 1016. La cuenta diaria, en ZEC y en euros, es nuestra, con el precio
          de CoinGecko del 8 de diciembre de 2026.
        </p>

        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>Ese 20 % para el desarrollo es la seña de identidad de Zcash</Anotacion>, y la fuente de casi todas sus
            discusiones. Ha pasado por cuatro etapas:
          </p>
        </div>

        <PanelDatos
          color="cielo"
          icono={<Coins size={20} strokeWidth={2.6} />}
          rotulo="El 20 % que no va al minero"
          titulo="Cuatro repartos en diez años"
        >
          <ol className="zec-fichas gbc-pasteles">
            {REPARTO.map((r, i) => (
              <li key={r.cuando}>
                <span aria-hidden="true">{i + 1}</span>
                <small>{r.cuando}</small>
                <h3>{r.que}</h3>
                <p>{r.texto}</p>
              </li>
            ))}
          </ol>
        </PanelDatos>

        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            El 8 de diciembre de 2026 ese fondo de los poseedores guardaba 152.359 ZEC, unos 108 millones de
            euros, y su siguiente votación de becas abre el 17 de diciembre. Es una forma de{" "}
            <Termino slug="gobernanza">gobernanza</Termino> poco común: decide quien tiene monedas, no una
            empresa. El modelo dura hasta el tercer halving, y ya se discute qué viene después.
          </p>
          <p>
            Lo último: en una consulta cerrada el 30 de noviembre de 2026, los poseedores apoyaron llevar
            también el 8 % de las becas a una hucha cerrada y bajar los bloques a 20 segundos. Las
            organizaciones del proyecto lo dieron por acordado el 1 de diciembre, para una actualización
            llamada NU7.1. <Anotacion tipo="underline" color="var(--coral)" grosor={2} animar={false}>No tiene fecha, y hay mineros que se oponen</Anotacion>.
          </p>
          <p>
            NU7 añadió una pieza más: <Anotacion tipo="underline" color="var(--azul)" grosor={2} animar={false}>el 60 % de las comisiones de cada operación sale de la circulación</Anotacion>, y el
            minero se queda el resto. Ese dinero no se destruye: volverá a emitirse como recompensa a partir
            de un bloque que, al ritmo actual, llegará hacia 2031. Hoy pesa poco: en su primer mes apartó unos
            30 ZEC, cuando la red emite 1.800 al día.
          </p>
        </div>
        <p className="gbc-fuente">
          Saldo del fondo: OpenZcash, 8 de diciembre de 2026. Consulta de NU7.1: resultados publicados por la
          Zcash Foundation el 1 de diciembre de 2026. Comisiones: propuestas ZIP 235 y 237, y el informe mensual
          de CoinDesk Research de diciembre de 2026.
        </p>
      </GuiaSeccion>

      {/* ── 7 ── */}
      <GuiaSeccion
        id="como-se-usa"
        pegatina="/cuaderno/cartera-mochila-pegatina.webp"
        n={7}
        color="menta"
        rotulo="Cómo hacerlo bien"
        titulo="Cómo se usa Zcash: carteras, comisiones y el paso a paso"
        enUnaLinea="Para usar Zcash en privado necesitas tu propia cartera: el exchange te entrega los ZEC a la vista y blindarlos es cosa tuya."
      >
        <div className="gbc-body">
          <p>
            Usar Zcash en privado tiene un requisito: <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>una cartera tuya</Anotacion>. Mientras tus ZEC estén en un
            exchange, no hay privacidad que valga: la plataforma sabe quién eres, porque te pidió el documento
            en su proceso de <Termino slug="kyc">KYC</Termino>, y sabe lo que tienes.
          </p>
          <p>
            Hay además un detalle que sorprende a quien empieza. Muchas plataformas solo retiran ZEC a
            direcciones transparentes: Kraken, por ejemplo, lo dice así en su ayuda. El blindaje lo haces tú
            después, desde tu cartera. Guardar tus propias claves es{" "}
            <Termino slug="autocustodia">autocustodia</Termino>, con lo bueno y con la responsabilidad que trae.
          </p>
        </div>

        <PanelDatos
          color="lila"
          icono={<Footprints size={20} strokeWidth={2.6} />}
          rotulo="Paso a paso"
          titulo="Del exchange a un pago privado, en cinco pasos"
        >
          <ol className="zec-fichas gbc-pasteles">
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
          Carteras que blindan por defecto: lista de la web oficial de Zcash, 8 de diciembre de 2026. Formatos
          de retirada de Kraken: su página de ayuda, actualizada el 21 de octubre de 2026.
        </p>

        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            Las palabras del primer paso son tu <Termino slug="seed-phrase">frase semilla</Termino>: quien las
            tenga, tiene tus ZEC, y si las pierdes nadie te los devuelve.
          </p>
          <p>
            <strong>Cuánto cuesta.</strong> Muy poco. La comisión mínima era de 0,0001 ZEC, unos 7 céntimos de
            euro. Desde el 19 de noviembre de 2026 la tarifa recomendada bajó a 0,00002 ZEC, algo más de un
            céntimo, aunque muchas carteras siguen pagando la antigua. Un pago blindado cuesta lo mismo que uno
            transparente.
          </p>
          <p>
            <strong>Cuánto tarda.</strong> Con bloques de 25 segundos, tu pago suele entrar en el siguiente.
            Las plataformas esperan varias <Termino slug="confirmacion">confirmaciones</Termino> antes de darlo
            por bueno, así que un ingreso tarda minutos, no segundos.
          </p>
          <p>
            <strong>Y si tienes ZEC antiguos.</strong> Si están en Orchard, tu cartera actualizada los pasa a
            Ironwood. Si estaban en Sprout y no los moviste antes del 6 de noviembre de 2026, hoy no se pueden
            gastar.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── 8 ── */}
      <GuiaSeccion
        id="espana"
        n={8}
        color="amarillo"
        rotulo="Si declaras en España"
        titulo="Zcash desde España: si es legal, dónde se compra y qué paga a Hacienda"
        enUnaLinea="Tener ZEC es legal en España; desde el 10 de julio de 2027 las plataformas europeas no podrán operar con monedas de anonimato."
      >
        <div className="gbc-body">
          <p>
            <Anotacion tipo="underline" color="var(--menta)" grosor={2} retraso={200}>Sí, Zcash es legal en España: puedes tener ZEC en tu cartera, recibirlo y enviarlo.</Anotacion> Lo
            que cambia en 2027 no te obliga a ti, sino a las plataformas.
          </p>
          <p>
            <strong>La norma.</strong> El Reglamento (UE) 2024/1624 prohíbe a bancos y plataformas de
            criptomonedas, <Anotacion tipo="circle" retraso={600}>desde el 10 de julio de 2027</Anotacion>, mantener cuentas que permitan ocultar operaciones,
            también mediante monedas que refuerzan el anonimato. Y las define como las que ocultan los datos
            del envío «de forma sistemática u opcional». <Anotacion tipo="underline" color="var(--coral)" grosor={2} animar={false}>Ese «opcional» describe a Zcash.</Anotacion>
          </p>
          <p>
            El reglamento no nombra ninguna moneda, y no hemos encontrado una lista ni una guía de las
            autoridades europeas. La duda que queda abierta es si una plataforma que solo trabaje con
            direcciones transparentes cumple. La <Link href="/guias/monero">guía de Monero</Link> explica la
            norma entera.
          </p>
          <p>
            <strong>Dónde se compra hoy.</strong> El 8 de diciembre de 2026, ZEC cotizaba en euros en Kraken,
            Bitstamp y OKX, entre otras plataformas. Bit2Me, la española, lo retiró en abril de 2025. Antes de
            enviar dinero, comprueba que la plataforma figura en el registro de la CNMV: desde el 1 de julio
            de 2026 solo pueden operar en España las autorizadas bajo el reglamento{" "}
            <Termino slug="mica">MiCA</Termino>.
          </p>
          <p>
            La historia muestra lo frágil que es esa puerta. Binance anunció en 2023 que retiraría ZEC en
            España, Francia, Italia y Polonia, y rectificó el 26 de junio. OKX lo retiró el 5 de enero de 2024
            y lo recuperó a finales de 2025.
          </p>
          <p>
            <strong>Sin comprar la moneda.</strong> En Estados Unidos cotiza desde el 25 de agosto de 2026 un
            fondo de Grayscale con ZEC, que un particular español no puede comprar: le falta el{" "}
            <Termino slug="kid">documento de datos fundamentales</Termino> que exige la norma europea. En
            Europa hay dos productos cotizados en Euronext desde otoño de 2026, de 21Shares y de CoinShares,
            con comisiones del 2,5 % y del 1,5 % al año. Que tu bróker los ofrezca es otra cosa: compruébalo.
          </p>
        </div>

        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Lo que haces</th><th>Lo que ve Hacienda</th></tr></thead>
            <tbody>
              <tr><td><strong>Vendes ZEC por euros</strong></td><td>Una <Termino slug="ganancia-patrimonial">ganancia o pérdida patrimonial</Termino>, calculada con el método <Termino slug="fifo">FIFO</Termino></td></tr>
              <tr><td><strong>Cambias ZEC por otra criptomoneda</strong></td><td>Lo mismo: es una <Termino slug="permuta">permuta</Termino>, y tributa aunque no toques euros</td></tr>
              <tr><td><strong>Blindas o desblindas tus propios ZEC</strong></td><td>Nada: las monedas siguen siendo tuyas</td></tr>
              <tr><td><strong>Guardas ZEC en tu propia cartera</strong></td><td>No cuenta para el <Termino slug="modelo-721">modelo 721</Termino>, que solo mira lo que te guarda una plataforma extranjera</td></tr>
            </tbody>
          </table>
        </div>

        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            Un ejemplo: compras 1 ZEC por 500 € y lo vendes por 707 €. Ganas 207 €, y al 19 % del primer tramo
            del ahorro pagas unos 39 €. No hay ninguna consulta de la Dirección General de Tributos sobre
            monedas de privacidad: se aplica el criterio general, y que un pago no se vea en la cadena{" "}
            <Anotacion tipo="underline" color="var(--coral)" grosor={2} animar={false}>no cambia lo que tienes que declarar</Anotacion>.
          </p>
          <p>
            Sobre lo que Hacienda llega a saber: la directiva europea <Termino slug="dac8">DAC8</Termino>{" "}
            obliga a las plataformas a informar de las operaciones de sus clientes desde 2026. En diciembre de
            2026 España aún no la ha convertido en ley, pero las plataformas de los países que sí lo han hecho
            ya recogen los datos de sus clientes españoles.
          </p>
        </div>

        <Postit color="amarillo" giro={1.5}>
          <SimboloEstudio tipo="asterisco" color="naranja" className="postit-esquina" semilla={9} animar={false} />
          <div className="postit-titulo">Lo que conviene guardar</div>
          <div className="postit-cuerpo">
            <p>Si un día tienes que justificar de dónde salen unos ZEC que pasaron por el fondo blindado, tu
            prueba es la clave de visualización: <Anotacion tipo="underline" color="var(--menta)" grosor={2} animar={false}>enseña tus movimientos sin dar acceso al dinero</Anotacion>. Lo que
            sí tienes que apuntar tú es el precio en euros de cada compra y de cada cambio. Cómo se calcula la
            ganancia lo explica la guía de{" "}
            <Link href="/guias/fiscalidad-cripto-espana">fiscalidad de las criptomonedas en España</Link>.</p>
          </div>
        </Postit>
        <p className="gbc-fuente">
          Norma europea: artículos 2, 79 y 90 del Reglamento (UE) 2024/1624. Cotización en euros: datos
          públicos de cada plataforma, 8 de diciembre de 2026. Permuta: consulta V0999-18 de la Dirección
          General de Tributos. Fondos cotizados: fichas de 21Shares y CoinShares y documentación de Grayscale
          ante el regulador estadounidense.
        </p>
      </GuiaSeccion>

      {/* ── 9 ── */}
      <GuiaSeccion
        id="errores"
        n={9}
        color="cielo"
        rotulo="El error típico"
        titulo="Tres ideas equivocadas sobre Zcash"
        enUnaLinea="Zcash no es anónimo por defecto, pasar por el fondo blindado no borra tu rastro y Europa no te prohíbe tenerlo."
      >
        <PanelDatos
          color="coral"
          icono={<Lightbulb size={20} strokeWidth={2.6} />}
          rotulo="Lo que se oye, y lo que pasa"
          titulo="Tres frases que conviene desmontar"
        >
          <ul className="zec-ideas gbc-pasteles">
            {IDEAS.map((idea, i) => (
              <li key={idea.mal}>
                <p className="zec-idea-mal"><Anotacion tipo="underline" error color="var(--coral)" grosor={2.5} iteraciones={1} retraso={i * 250}>{idea.mal}</Anotacion></p>
                <p><SimboloEstudio tipo="check" color="menta" className="zec-idea-check" semilla={4 + i} animar={false} />{idea.bien}</p>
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
        titulo="Los riesgos de Zcash y de ZEC"
        enUnaLinea="Su criptografía ha fallado dos veces, su salida en euros tiene fecha y ZEC vale hoy menos de la mitad que en septiembre."
      >
        <div className="gbc-body">
          <p>
            Los riesgos de Zcash son de dos tipos: los de la red, que afectan a quien la usa, y los de la
            moneda, que afectan a quien compra ZEC.
          </p>
          <Llave color="azul" semilla={9}>
          <ul>
            <li><strong>La criptografía puede fallar.</strong> Ha pasado dos veces, en 2018 y en 2026. Las dos se cerraron sin pruebas de abuso, pero <Anotacion tipo="underline" color="var(--coral)" grosor={2} retraso={200}>en un fondo blindado nadie puede demostrar que no lo hubo</Anotacion>.</li>
            <li><strong>La salida europea puede cerrarse.</strong> Desde el 10 de julio de 2027, si las plataformas tienen que retirar ZEC, se irá su <Termino slug="liquidez">liquidez</Termino> en euros.</li>
            <li><strong>La privacidad depende de ti.</strong> Blindar y desblindar la misma cantidad en poco tiempo, o usar direcciones transparentes por comodidad, te deja a la vista.</li>
            <li><strong>Las migraciones dejan monedas atrás.</strong> NU7 dejó 12.224 ZEC de Sprout sin poder gastarse. Si guardas ZEC en una cartera antigua, sigue las actualizaciones.</li>
            <li><strong>Quién manda está en discusión.</strong> En 2026 el equipo principal dejó su empresa, el reparto del 20 % del bloque se está renegociando y los mineros discrepan del último acuerdo.</li>
            <li><strong>Pocas manos tienen mucho.</strong> El fondo de Grayscale guardaba 558.099 ZEC el 4 de diciembre de 2026, y la empresa Cypherpunk, 341.859: entre los dos, <Anotacion tipo="underline" color="var(--lila)" grosor={2} animar={false}>más del 5 % de todos los ZEC</Anotacion>.</li>
            <li><strong>El precio.</strong> Su <Termino slug="volatilidad">volatilidad</Termino> es extrema. En 2026 ZEC valió 197 dólares en marzo y 1.653 en septiembre. Al conocerse el fallo de Orchard cayó de 621 a 362 dólares en tres días. El 8 de diciembre costaba 768: <Anotacion tipo="circle" junta animar={false}>un 54 % menos</Anotacion> que en su máximo del año.</li>
          </ul>
          </Llave>
        </div>
        <p className="gbc-fuente">
          Precios diarios: CoinGecko, 8 de diciembre de 2026. ZEC de Cypherpunk: su nota de resultados del 16
          de noviembre de 2026. ZEC del fondo de Grayscale: prensa que cita sus datos del 4 de diciembre de
          2026.
        </p>
        <DisclaimerRiesgo variante="general" />
      </GuiaSeccion>

      {/* ── 11 ── */}
      <GuiaSeccion
        id="preguntas"
        n={11}
        color="lila"
        rotulo="Dudas sueltas"
        titulo="Preguntas frecuentes sobre Zcash y ZEC"
      >
        <div className="gbc-body zec-preguntas">
          <h3>¿Zcash es anónimo?</h3>
          <p>
            Solo si usas direcciones blindadas, y bien. Un pago entre direcciones transparentes se ve entero,
            como en Bitcoin. Un pago entre blindadas oculta quién paga, quién cobra y cuánto.
          </p>
          <h3>¿Se pueden rastrear las operaciones de Zcash?</h3>
          <p>
            Las transparentes, sí. Las blindadas no se pueden leer, pero las entradas y salidas del fondo
            enseñan su cantidad, y por ahí se puede relacionar a quien entra y sale con la misma cifra.
          </p>
          <h3>¿Cuántos ZEC hay y cuándo es el próximo halving?</h3>
          <p>
            Habrá 21 millones. En diciembre de 2026 se habían emitido 17,08 millones. El próximo halving
            llegará en el bloque 6.132.390, hacia finales de noviembre de 2028, y bajará la recompensa de 0,52
            a 0,26 ZEC por bloque.
          </p>
          <h3>¿Se puede minar Zcash?</h3>
          <p>
            Sí, pero no con un ordenador de casa: desde 2018 lo minan máquinas especializadas,
            los <Termino slug="asic">ASIC</Termino>. Hay un plan para sumar{" "}
            <Termino slug="prueba-de-participacion">prueba de participación</Termino>, llamado Crosslink, que en
            diciembre de 2026 sigue en pruebas y sin fecha.
          </p>
          <h3>¿Tengo que mover mis ZEC después de Ironwood?</h3>
          <p>
            Si están en Orchard, conviene: tu cartera actualizada los pasa a Ironwood, y el traslado enseña su
            cantidad. Si están en una dirección transparente o en una plataforma, no tienes que hacer nada.
          </p>
          <h3>¿Zcash resiste a los ordenadores cuánticos?</h3>
          <p>
            Todavía no. Ironwood guarda los pagos de forma que podrían recuperarse tras un cambio de
            criptografía, pero no es resistente por sí mismo. Shielded Labs trabaja para tenerlo en 2027. El
            problema de fondo lo explica la guía de{" "}
            <Link href="/guias/computacion-cuantica-bitcoin">computación cuántica y Bitcoin</Link>.
          </p>
          <h3>¿Es mejor Zcash o Monero?</h3>
          <p>
            Depende de lo que busques. Monero es privado siempre, y por eso casi ha desaparecido de las
            plataformas europeas. Zcash deja elegir, lo que le ha dado fondos cotizados y más sitios donde
            comprarlo, a cambio de que menos de un tercio de sus monedas esté blindado.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── Anuncio final ── */}
      <GuiaAnuncio producto="cursos" estado={d.estado} />

      {/* ── QUIZ ── */}
      <section id="quiz" className="gbc-section">
        <div className="gbc-gc">
          <h2 className="sr-only">Comprueba si has entendido qué es Zcash</h2>
          {d.isRegistered ? <GuideZcashQuiz /> : <GuideQuizCuenta slug={SLUG} />}
        </div>
      </section>

      <GuiaFinal slug={SLUG}>
        <GuideInteractions {...d.interacciones} />
      </GuiaFinal>

      <Footer />
    </div>
  );
}
