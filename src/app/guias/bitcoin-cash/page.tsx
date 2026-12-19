import type { Metadata } from "next";
import { GitFork, Layers } from "lucide-react";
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
import GuideBitcoinCashReparto from "./GuideBitcoinCashReparto";
import GuideBitcoinCashQuiz from "./GuideBitcoinCashQuiz";
import "./bitcoin-cash.css";

/**
 * Guía «Qué es Bitcoin Cash» (14-11-2026; revisada a fondo el 19-12-2026).
 * Consulta objetivo: «qué es bitcoin cash».
 *
 * El ángulo es la división y la apuesta por los bloques grandes, no los pagos
 * (eso lo cuenta la guía de Litecoin, que enlaza). Lo que tiene y los primeros
 * resultados no: la cadena de divisiones entera (BCH, BSV, eCash) con una
 * calculadora de lo que recibió cada tenedor, el uso real de los bloques medido
 * en cadena y lo que se sabe, y lo que no, de cómo tributan en España las
 * monedas de una división.
 *
 * LO QUE CADUCA, y de dónde sale cada cifra (todo leído el 19-12-2026; el
 * detalle, en informes/guia-bitcoin-cash-hoja-de-datos.md):
 *  · Precios de BTC, BCH, BSV y XEC, puesto y máximo: CoinGecko.
 *  · Operaciones, comisiones, potencia y tamaño de bloque: API de Blockchair y
 *    mempool.space.
 *  · Lightning: mempool.space. Plataformas: sus API.
 *  · Si la DGT publica una consulta sobre divisiones, se reescribe la sección
 *    de Hacienda.
 * Al revisarla se cambian también los precios de GuideBitcoinCashReparto y el
 * quiz. Fecha que obliga a volver: la mejora anual del 15 de mayo.
 */
export const metadata: Metadata = {
  alternates: { canonical: "/guias/bitcoin-cash" },
  title: "Qué es Bitcoin Cash (BCH) y por qué se separó",
  description:
    "Qué es Bitcoin Cash, por qué se separó de Bitcoin en 2017, cuánto BCH te tocó, cuánto se usan de verdad sus bloques y cómo tributa en España.",
  openGraph: {
    title: "Qué es Bitcoin Cash (BCH): la división de 2017 y la apuesta por los bloques grandes",
    description:
      "La guerra del tamaño de bloque, las tres divisiones con calculadora, cuánto se usan de verdad sus bloques y qué dice Hacienda de las monedas recibidas. Con quiz.",
    type: "article",
  },
};

const SLUG = "bitcoin-cash";

const SECCIONES = [
  { id: "que-es", label: "Qué es" },
  { id: "division", label: "La división" },
  { id: "me-toco", label: "¿Me tocó BCH?" },
  { id: "escalar", label: "Bloques o capa 2" },
  { id: "diferencias", label: "Frente a Bitcoin" },
  { id: "mejoras", label: "Qué ha cambiado" },
  { id: "adopcion", label: "El uso real" },
  { id: "espana", label: "Desde España" },
  { id: "riesgos", label: "Riesgos" },
  { id: "preguntas", label: "Preguntas" },
  { id: "quiz", label: "Quiz" },
];

const HITOS = [
  { fecha: "2010", titulo: "Un límite provisional", texto: "Bitcoin fija un tope de 1 MB por bloque, como medida contra el spam." },
  { fecha: "2015-2017", titulo: "La red se llena", texto: "Las comisiones suben y empieza la discusión sobre cómo ganar capacidad." },
  { fecha: "1 de agosto de 2017", titulo: "Nace Bitcoin Cash", texto: "Tras el bloque 478.558, una parte de la comunidad sigue con otras reglas y bloques de 8 MB." },
  { fecha: "Agosto de 2017", titulo: "Bitcoin activa SegWit", texto: "La mejora que el bando de los bloques grandes rechazaba." },
  { fecha: "Mayo de 2018", titulo: "32 MB", texto: "Bitcoin Cash sube su límite de bloque." },
  { fecha: "15 de noviembre de 2018", titulo: "Se parte otra vez", texto: "Nace Bitcoin SV (BSV), que quería bloques todavía mayores." },
  { fecha: "15 de noviembre de 2020", titulo: "Y otra más", texto: "Un desacuerdo sobre cómo pagar el desarrollo da la rama que hoy se llama eCash (XEC)." },
];

export default async function BitcoinCashPage() {
  const d = await datosDeGuia(SLUG);

  return (
    <div className="gbc-wrap">
      <GuideBreadcrumbJsonLd slug={SLUG} />
      <SiteNav {...d.nav} />

      <GuiaIndice slug={SLUG} secciones={SECCIONES} />

      <header className="gbc-hero">
        <h1 className="gbc-hero-title">
          Qué es Bitcoin Cash (BCH)<br />
          <span className="gbc-hero-gold">y por qué se separó de Bitcoin</span>
        </h1>
        <p className="gbc-respuesta">
          <SimboloEstudio tipo="estrella" margen className="gbc-respuesta-estrella" retraso={200} />
          <strong><Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>Bitcoin Cash es la criptomoneda que nació el 1 de agosto de 2017, cuando Bitcoin se partió en
          dos por una discusión sobre el tamaño de sus bloques.</Anotacion></strong>{" "}
          <Anotacion tipo="underline" color="var(--lila)" grosor={2} animar={false}>Quien tenía bitcoin ese día recibió la misma cantidad de BCH.</Anotacion> Su apuesta fue meter más
          operaciones en cada bloque para que pagar fuera barato; las comisiones son hoy de fracciones de céntimo,
          pero la red se usa poco.
        </p>
        <p className="gbc-revisado">Revisada el <strong>19 de diciembre de 2026</strong> · Datos en cadena de Blockchair y mempool.space y precios de CoinGecko de esa fecha</p>
      </header>

      {/* ── 1 ── */}
      <GuiaSeccion
        id="que-es"
        n={1}
        color="cielo"
        rotulo="La respuesta corta"
        titulo="Qué es Bitcoin Cash, en tres ideas"
        enUnaLinea="Bitcoin Cash es una copia de Bitcoin que siguió su camino en 2017 con bloques mucho mayores, el mismo algoritmo y el mismo tope de 21 millones."
      >
        <div className="gbc-body">
          <p>
            <strong>Es una copia de <Termino slug="bitcoin">Bitcoin</Termino> que siguió su propio camino.</strong>{" "}
            Hasta el <Anotacion tipo="circle" junta>bloque 478.558</Anotacion> las dos comparten la misma historia. A partir de ahí, cada una tiene su propia{" "}
            <Termino slug="blockchain">blockchain</Termino>, sus <Termino slug="minero">mineros</Termino> y su precio. A esa
            separación se le llama <Termino slug="hard-fork">hard fork</Termino>, o división.
          </p>
          <p>
            <strong><Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={400}>Su diferencia de fondo es el tamaño del bloque.</Anotacion></strong> Bitcoin mantuvo un límite pequeño y
            confió en otras capas para crecer. Bitcoin Cash eligió bloques mucho mayores: hoy, como mínimo, de 32 MB,
            y con un límite que se ajusta solo si la demanda sube.
          </p>
          <p>
            <strong>Por lo demás, se parece mucho al original.</strong> Usa{" "}
            <Termino slug="prueba-de-trabajo">prueba de trabajo</Termino> con el mismo algoritmo, saca un bloque cada
            diez minutos y nunca habrá más de 21 millones de BCH.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Bitcoin Cash en cifras</th><th>19 de diciembre de 2026</th></tr></thead>
            <tbody>
              <tr><td><strong>Puesto por <Termino slug="market-cap">capitalización</Termino></strong></td><td>22.º</td></tr>
              <tr><td><strong>Precio de 1 BCH</strong></td><td>172,09 €, un 70 % menos que hace un año</td></tr>
              <tr><td><strong>BCH emitidos</strong></td><td>20,13 millones de 21 (el 95,9 %)</td></tr>
              <tr><td><strong>Operaciones en 24 horas</strong></td><td>10.976</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">Precio y puesto: CoinGecko. Emisión y operaciones: API de Blockchair.</p>
      </GuiaSeccion>

      {/* ── 2 ── */}
      <GuiaSeccion
        id="division"
        n={2}
        color="lila"
        rotulo="El origen"
        titulo="Por qué se creó Bitcoin Cash: la guerra del tamaño de bloque"
        enUnaLinea="En 2017 todos querían más capacidad, pero no cómo; sin nadie que pudiera imponerlo, el bando de los bloques grandes arrancó su propia cadena."
      >
        <div className="gbc-body">
          <p>
            Bitcoin tenía desde 2010 un límite de 1 MB por bloque. En 2017 ese espacio se quedó corto. Las
            operaciones esperaban en la <Termino slug="mempool">mempool</Termino> y ganaba sitio quien más pagaba.
            Según BitInfoCharts,{" "}
            <Anotacion tipo="underline" color="var(--coral)" grosor={2} retraso={200}>la comisión media superó los 50 dólares</Anotacion> un día de diciembre de 2017.
          </p>
          <p>
            <Anotacion tipo="bracket" lados="left" color="var(--lila)" relleno={[2, 6, 2, 6]} iteraciones={1} animar={false}>
            Todos querían más capacidad. Discutían cómo conseguirla. Un bando defendía subir el{" "}
            <Termino slug="tamano-de-bloque">tamaño de bloque</Termino>: más operaciones por bloque, comisiones más
            bajas y el pago sencillo en la propia cadena que describía el documento original de Satoshi. El otro temía
            que bloques grandes encarecieran mantener un <Termino slug="nodo">nodo</Termino> y dejaran la red en manos
            de pocos. Prefería <Termino slug="segwit">SegWit</Termino> y pagos fuera de la cadena.
            </Anotacion>
          </p>
          <p>
            No hubo acuerdo, y en Bitcoin no hay nadie que pueda imponerlo. Así que el bando de los bloques grandes
            hizo lo único posible: arrancar con otras reglas. Los programas antiguos rechazaron sus bloques, y la
            cadena se partió en dos. Lo impulsaron algunos grandes mineros, como ViaBTC, que minó su primer bloque, y
            defensores conocidos de los bloques grandes, como Roger Ver.
          </p>
        </div>
        <PanelDatos
          color="amarillo"
          icono={<GitFork size={20} strokeWidth={2.6} />}
          rotulo="De 2010 a 2020"
          titulo="Una división que trajo otras dos"
        >
          <ol className="bch-fichas gbc-pasteles">
            {HITOS.map((h, i) => (
              <li key={h.fecha}>
                <span aria-hidden="true">{i + 1}</span>
                <small>{h.fecha}</small>
                <h3>{h.titulo}</h3>
                <p>{h.texto}</p>
              </li>
            ))}
          </ol>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            La división de 2018 fue la más dura. El grupo de Bitcoin SV, encabezado por Craig Wright, quería bloques
            enormes y rechazaba los cambios técnicos del otro bando. Durante días, los dos bandos lanzaron potencia de
            minado el uno contra el otro, lo que se llamó «guerra de hash». En marzo de 2024, el Tribunal Superior de
            Inglaterra concluyó que Wright no es Satoshi Nakamoto, como él afirmaba; la sentencia escrita es del 20
            de mayo.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/bitcoin-cash/sentencia-copa-wright.webp">
          La página oficial de la sentencia COPA contra Wright, del 20 de mayo de 2024: el tribunal declara que Craig
          Wright, impulsor de Bitcoin SV, no es Satoshi Nakamoto.
        </GuiaCaptura>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            <Anotacion tipo="bracket" lados="left" color="var(--menta)" relleno={[2, 6, 2, 6]} iteraciones={1} retraso={300}>
            La lección es incómoda para el propio Bitcoin Cash. Nació para defender una visión frente a la mayoría, y
            él mismo se partió dos veces cuando dentro hubo minorías que pensaban distinto.
            </Anotacion>
          </p>
        </div>
      </GuiaSeccion>

      {/* ── 3 ── */}
      <GuiaSeccion
        id="me-toco"
        n={3}
        color="amarillo"
        rotulo="Si tenías bitcoin en 2017"
        titulo="Tenía bitcoin en 2017: ¿me tocó Bitcoin Cash?"
        enUnaLinea="Si tenías bitcoin antes del bloque 478.558 recibiste lo mismo en BCH, pero hoy las tres divisiones juntas valen el 0,43 % de aquel bitcoin."
      >
        <div className="gbc-body">
          <p>
            <SimboloEstudio tipo="estrella" margen semilla={7} retraso={200} />
            <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>Sí, si los tenías antes del bloque 478.558.</Anotacion> Una división copia el historial entero
            hasta ese punto. Tus monedas existían en las dos cadenas, una por una, y las mismas{" "}
            <Termino slug="clave-privada">claves privadas</Termino> abrían las dos.{" "}
            <Anotacion tipo="underline" color="var(--lila)" grosor={2} animar={false}>Con 1 BTC tenías también 1 BCH.</Anotacion> Lo mismo pasó después: cada BCH dio 1 BSV en 2018, y otra
            moneda en 2020 que hoy equivale a un millón de XEC.
          </p>
          <p>
            <Anotacion tipo="underline" color="var(--coral)" grosor={2} animar={false}>Que te tocara no significa que lo tengas.</Anotacion> Depende de dónde estaban tus bitcoin:
          </p>
          <ul>
            <li><strong>En tu propia <Termino slug="wallet">cartera</Termino>.</strong> El BCH sigue ahí, aunque tu cartera no lo muestre. Para verlo hay que abrir esas claves en un programa compatible con Bitcoin Cash.</li>
            <li><strong>En un <Termino slug="exchange">exchange</Termino>.</strong> Dependía de él. Muchos lo abonaron, algunos tarde y otros nunca. Con BSV y eCash, la lista de los que pagaron fue más corta.</li>
          </ul>
        </div>

        <Practica titulo="¿Cuánto te tocó en cada división?">
          <GuideBitcoinCashReparto />
        </Practica>

        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            Con 1 BTC, la cuenta de hoy sale así: 172,09 euros en BCH, 13,11 en BSV y unos 4,29 en XEC. En total,
            189,49 euros, frente a los 44.224 que vale ese bitcoin. Las tres divisiones juntas suman{" "}
            <Anotacion tipo="circle" junta>un 0,43 %</Anotacion> de la moneda de la que salieron, con precios de CoinGecko del 19 de diciembre de
            2026.
          </p>
        </div>
        <Postit color="amarillo" giro={-2}>
          <SimboloEstudio tipo="nb" color="naranja" className="postit-esquina" retraso={400} />
          <div className="postit-titulo">Si vas a recuperar BCH antiguo</div>
          <div className="postit-cuerpo">
            <p>Mueve antes tus bitcoin a una cartera nueva. Después, abre las claves viejas en una cartera conocida de
            Bitcoin Cash, descargada de su web oficial.{" "}
            <Anotacion tipo="underline" color="var(--coral)" grosor={2} animar={false}>Nunca escribas tu <Termino slug="seed-phrase">frase semilla</Termino> en una web que promete «reclamar» monedas de una división</Anotacion>:
            es un <Termino slug="phishing">phishing</Termino> clásico. En noviembre de 2017, una web falsa para reclamar
            Bitcoin Gold, otra división de Bitcoin, robó así las monedas de quienes la usaron.</p>
          </div>
        </Postit>
      </GuiaSeccion>

      {/* ── Anuncio de media guía ── */}
      <GuiaAnuncio producto="portfolio" variante="compacto" estado={d.estado} />

      {/* ── 4 ── */}
      <GuiaSeccion
        id="escalar"
        n={4}
        color="menta"
        rotulo="Dos formas de crecer"
        titulo="Bloques grandes o capa 2: qué eligió cada uno, y cómo le va"
        enUnaLinea="Bitcoin Cash lo mete todo en la cadena y Bitcoin usa Lightning encima; hoy los bloques de Bitcoin llevan unas 19 veces más datos."
      >
        <div className="gbc-body">
          <p>La pregunta de 2017 sigue abierta: ¿dónde se apuntan los pagos pequeños? Cada red dio una respuesta distinta.</p>
        </div>
        <PanelDatos
          color="cielo"
          icono={<Layers size={20} strokeWidth={2.6} />}
          rotulo="Dos respuestas"
          titulo="En la cadena o encima de ella"
        >
          <ul className="bch-caminos gbc-pasteles">
            <li>
              <small>Bitcoin Cash</small>
              <h3>Todo en la cadena</h3>
              <p>Cada pago, por pequeño que sea, va a un bloque. Para que quepan muchos, bloques grandes. Es simple de usar, pero cada nodo guarda y valida todo.</p>
            </li>
            <li>
              <small>Bitcoin</small>
              <h3>Una capa encima</h3>
              <p>La cadena se reserva para liquidar. Los pagos pequeños van por una <Termino slug="capa-2">capa 2</Termino>, sobre todo <Termino slug="lightning-network">Lightning Network</Termino>, que solo apunta la apertura y el cierre de cada canal.</p>
            </li>
          </ul>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>Estas son las cifras de las dos redes en las últimas 24 horas, a 19 de diciembre de 2026:</p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th></th><th>Bitcoin</th><th>Bitcoin Cash</th></tr></thead>
            <tbody>
              <tr><td><strong>Comisión mediana</strong></td><td>Unos 1,4 céntimos</td><td>Menos de una décima de céntimo</td></tr>
              <tr><td><strong>Comisión media</strong></td><td>Unos 21 céntimos</td><td>Menos de medio céntimo</td></tr>
              <tr><td><strong>Operaciones en 24 horas</strong></td><td>511.263</td><td>10.976</td></tr>
              <tr><td><strong>Tamaño medio de bloque</strong></td><td>Unos 1,64 MB</td><td><Anotacion tipo="box" color="var(--lila)" grosor={2} relleno={[1, 4]} junta>Unos 84 KB</Anotacion>, el 0,26 % de su límite</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">
          API de Blockchair, 19 de diciembre de 2026, en dólares pasados a euros a 1,067 $/€. Tamaño de bloque: media
          de los cien últimos bloques de Bitcoin Cash (Blockchair) y de los quince últimos de Bitcoin (mempool.space).
        </p>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Fíjate en la última fila:{" "}
            <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>los bloques de Bitcoin, con su límite pequeño, llevan unas 19 veces más datos que los de Bitcoin Cash</Anotacion>.
            Hoy enviar en Bitcoin también es barato, porque su red va tranquila. La diferencia aparece cuando hay
            demanda: entonces la comisión de Bitcoin sube hasta varios euros, y la de Bitcoin Cash, con sus bloques
            casi vacíos, no se mueve.
          </p>
          <p>
            Lightning, por su parte, existe y funciona, pero es pequeño. En su último recuento, del 30 de agosto de
            2026, mempool.space le daba unos 3.794 BTC de capacidad en 32.674 canales.{" "}
            <Anotacion tipo="underline" color="var(--menta)" grosor={2} animar={false}>Ninguna de las dos apuestas ha llevado los pagos con criptomoneda al uso cotidiano que se prometía en 2017.</Anotacion>
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/bitcoin-cash/mempool-lightning-capacidad.webp">
          Las estadísticas de Lightning en mempool.space: unos 3.794 BTC de capacidad, 16.235 nodos y 32.665 canales.
          Pequeño al lado de los 20 millones de BTC que existen.
        </GuiaCaptura>
      </GuiaSeccion>

      {/* ── 5 ── */}
      <GuiaSeccion
        id="diferencias"
        n={5}
        color="cielo"
        rotulo="Lado a lado"
        titulo="Diferencias entre Bitcoin Cash y Bitcoin"
        enUnaLinea="Comparten diseño y tope de monedas; Bitcoin Cash tiene bloques mayores, ajuste de dificultad en cada bloque y menos del 0,5 % de la potencia de Bitcoin."
      >
        <div className="gbc-body">
          <p>Comparten el diseño de base. Lo que cambia son unas pocas reglas, y con ellas el comportamiento de la red.</p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th></th><th>Bitcoin (BTC)</th><th>Bitcoin Cash (BCH)</th></tr></thead>
            <tbody>
              <tr><td><strong>Tamaño de bloque</strong></td><td>Un tope de casi 4 MB desde SegWit; en la práctica, unos 1,6 MB</td><td>32 MB como mínimo, con límite que se adapta a la demanda</td></tr>
              <tr><td><strong>Cómo escala</strong></td><td>SegWit y capa 2 (Lightning)</td><td>Más espacio en la propia cadena</td></tr>
              <tr><td><strong>Ajuste de <Termino slug="dificultad-de-minado">dificultad</Termino></strong></td><td>Cada 2.016 bloques, unas dos semanas</td><td>En cada bloque (algoritmo ASERT, desde 2020)</td></tr>
              <tr><td><strong>Monedas máximas</strong></td><td>21 millones</td><td>21 millones</td></tr>
              <tr><td><strong>Monedas <Termino slug="oferta-circulante">emitidas</Termino></strong></td><td>Unos 20,1 millones</td><td>Unos 20,1 millones (el 95,9 %)</td></tr>
              <tr><td><strong>Último <Termino slug="halving">halving</Termino></strong></td><td>Abril de 2024</td><td>Abril de 2024, unas dos semanas antes</td></tr>
              <tr><td><strong><Termino slug="hash-rate">Hash rate</Termino></strong></td><td>Unos 878 EH/s</td><td>Unos 4,3 EH/s, <Anotacion tipo="circle" relleno={[4, 8]} junta>el 0,49 %</Anotacion> del de Bitcoin</td></tr>
              <tr><td><strong>Capitalización</strong></td><td>Unos 890.000 millones de euros</td><td>Unos 3.465 millones de euros, puesto 22</td></tr>
              <tr><td><strong>Contratos y tokens</strong></td><td>Muy limitados en la cadena</td><td>Tokens propios desde 2023 (CashTokens)</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">Hash rate, emisión y bloques: API de Blockchair y mempool.space. Capitalización y puesto: CoinGecko. Todo, 19 de diciembre de 2026.</p>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            El halving cae casi a la vez en las dos redes porque{" "}
            <Anotacion tipo="underline" color="var(--azul)" grosor={2} animar={false}>comparten la numeración de bloques</Anotacion>: ocurre cada 210.000. El de 2024 dejó la recompensa en 3,125
            monedas por bloque. Bitcoin Cash llegó antes al bloque 840.000, el 3 de abril frente al 20 de Bitcoin,
            porque durante sus primeros meses sacó bloques más deprisa de lo previsto. El próximo será hacia 2028.
          </p>
          <p>
            <SimboloEstudio tipo="exclamacion" color="coral" margen semilla={5} animar={false} />
            La fila del hash rate es la que más pesa. Las dos redes se minan con las mismas máquinas, los{" "}
            <Termino slug="asic">ASIC</Termino>, así que{" "}
            <Anotacion tipo="underline" color="var(--lila)" grosor={2} retraso={300}>la potencia puede saltar de una a otra en minutos</Anotacion>. Para Bitcoin Cash, que mueve menos de la
            mitad del 1 % de la potencia de Bitcoin, eso es una amenaza permanente.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── 6 ── */}
      <GuiaSeccion
        id="mejoras"
        n={6}
        color="amarillo"
        rotulo="Desde 2017"
        titulo="Qué ha cambiado en Bitcoin Cash desde la división"
        enUnaLinea="Bitcoin Cash se actualiza cada 15 de mayo y ya tiene tokens, límite de bloque adaptativo y contratos más capaces, pero hay más capacidad que uso."
      >
        <div className="gbc-body">
          <p>
            Bitcoin Cash cambia sus reglas con más facilidad que Bitcoin. Hasta 2020 hubo dos actualizaciones al año;
            desde 2021, una, cada 15 de mayo. Estas son las que más importan:
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Cuándo</th><th>Qué cambió</th><th>Para qué sirve</th></tr></thead>
            <tbody>
              <tr><td><strong>Noviembre de 2020</strong></td><td>ASERT, el nuevo ajuste de dificultad</td><td>Recalcula la dificultad en cada bloque. Evita los saltos de los primeros años, cuando los mineros entraban y salían según qué red pagaba más</td></tr>
              <tr><td><strong>Mayo de 2023</strong></td><td>CashTokens</td><td>Permite crear tokens y <Termino slug="nft">NFT</Termino> directamente en la cadena, sin otra red</td></tr>
              <tr><td><strong>Mayo de 2024</strong></td><td>Límite de bloque adaptativo (ABLA)</td><td>El tope deja de ser fijo: parte de 32 MB y sube o baja según lo llenos que vayan los bloques, sin necesidad de otra división</td></tr>
              <tr><td><strong>Mayo de 2025</strong></td><td>Nuevos límites para los programas de la cadena y cálculo con números muy grandes</td><td>Programas más complejos dentro de la cadena</td></tr>
              <tr><td><strong>Mayo de 2026</strong></td><td>Bucles, funciones, operaciones con bits y pago directo a un programa (P2S)</td><td>Sigue en la misma línea: un lenguaje de <Termino slug="smart-contract">contratos inteligentes</Termino> más capaz</td></tr>
            </tbody>
          </table>
        </div>
        <GuiaCaptura archivo="/capturas/bitcoin-cash/especificacion-mejora-2026.webp">
          La especificación oficial de la mejora del 15 de mayo de 2026: pago a un programa (P2S), bucles, funciones y
          operaciones con bits.
        </GuiaCaptura>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            <Anotacion tipo="underline" color="var(--azul)" grosor={2} animar={false}>El límite adaptativo</Anotacion> es la mejora que mejor resume la apuesta. Bitcoin se partió en 2017 porque subir
            un número exigía un acuerdo que no hubo. Bitcoin Cash ha intentado que eso no vuelva a hacer falta:{" "}
            <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>el tamaño lo decide el uso</Anotacion>.
          </p>
          <p>
            Por ahora, el límite no se ha movido de su suelo, porque la red no lo necesita: su bloque más grande de
            los cien últimos pesaba 474 KB.{" "}
            <Anotacion tipo="underline" color="var(--coral)" grosor={2} animar={false}>Hay más capacidad técnica que gente usándola</Anotacion>.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── 7 ── */}
      <GuiaSeccion
        id="adopcion"
        n={7}
        color="lila"
        rotulo="La promesa y los datos"
        titulo="Por qué Bitcoin Cash no se ha convertido en el dinero de los pagos"
        enUnaLinea="Las comisiones son mínimas y la gente no paga con BCH: el efecto red se quedó en Bitcoin y los pagos baratos los hacen hoy las stablecoins."
      >
        <div className="gbc-body">
          <p>
            La idea era que, con comisiones mínimas, la gente pagaría con BCH.{" "}
            <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>Las comisiones son mínimas. La gente no paga.</Anotacion> En las 24 horas medidas, la red de Bitcoin
            Cash registró unas <Anotacion tipo="circle" relleno={[4, 8]} animar={false} junta>47 veces menos</Anotacion> operaciones que la de Bitcoin. Hay
            cuatro motivos que se ven en los datos:
          </p>
          <Llave color="azul" semilla={7}>
          <ul>
            <li><strong>El efecto red se quedó en Bitcoin.</strong> Los exchanges, las carteras, los cajeros y los <Termino slug="etf-de-bitcoin">ETF</Termino> se construyeron sobre BTC. Una moneda vale como medio de pago si la acepta mucha gente, y la mayoría siguió con el original.</li>
            <li><strong>Quien quiere pagar barato usa otra cosa.</strong> Para mover dinero entre personas, hoy se usan sobre todo las <Termino slug="stablecoin">stablecoins</Termino>, que no cambian de valor de un día para otro.</li>
            <li><strong>El precio no acompañó.</strong> Su <Termino slug="ath">máximo histórico</Termino> fue de 3.187 euros el 19 de diciembre de 2017, según CoinGecko. Nueve años después, el 19 de diciembre de 2026, cotiza a 172,09: un 94,6 % por debajo.</li>
            <li><strong>Las divisiones dañaron la confianza.</strong> Partirse en 2018 y en 2020 repartió desarrolladores, mineros y comunidad.</li>
          </ul>
          </Llave>
          <p>
            No todo el mercado de pagos con criptomoneda está en Bitcoin Cash. Otras redes antiguas, como{" "}
            <Link href="/guias/litecoin">Litecoin</Link>, compiten por ese mismo uso con argumentos parecidos.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── 8 ── */}
      <GuiaSeccion
        id="espana"
        n={8}
        color="menta"
        rotulo="Desde España"
        titulo="Cómo tributa en España el Bitcoin Cash recibido en una división"
        enUnaLinea="No hay una regla escrita para las monedas de una división: circulan tres lecturas, y la venta de hoy tributa siempre."
      >
        <div className="gbc-body">
          <p>
            <strong><Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>La respuesta honesta: no hay una regla escrita para este caso.</Anotacion></strong> A diciembre de
            2026 no conocemos ninguna consulta vinculante de la Dirección General de Tributos (DGT) dedicada a las
            divisiones de una cadena. Lo que hay son las normas generales del IRPF y el trato que se da a casos
            parecidos.
          </p>
          <p>
            El más cercano son los <Termino slug="airdrop">airdrops</Termino>: monedas que te llegan gratis por tener
            otra. La Ley del IRPF considera{" "}
            <Anotacion tipo="underline" color="var(--azul)" grosor={2} animar={false}><Termino slug="ganancia-patrimonial">ganancia patrimonial</Termino></Anotacion> cualquier bien que entra en tu patrimonio sin venir de
            una venta, y la cuenta por su valor de mercado. Esa ganancia va a la base general, la que se suma a tu
            sueldo, y no a la del ahorro. Es el trato habitual de los airdrops en España.
          </p>
          <p>Aplicado al BCH, el BSV o el XEC recibidos, circulan tres lecturas, y dan cifras distintas:</p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Lectura</th><th>Al recibirlo</th><th>Al venderlo</th></tr></thead>
            <tbody>
              <tr><td><strong>Como un airdrop</strong></td><td>Ganancia por su valor de mercado ese día, en la base general</td><td>Ganancia o pérdida frente a ese valor, en la base del ahorro</td></tr>
              <tr><td><strong>Con coste cero</strong></td><td>Nada</td><td>Todo lo que cobras es ganancia, en la base del ahorro</td></tr>
              <tr><td><strong>Como un reparto del bitcoin original</strong></td><td>Nada: tu bitcoin se ha partido en dos</td><td>Lo que pagaste por el bitcoin se reparte entre las dos monedas, y la ganancia se calcula frente a esa parte</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">
          Primera fila: artículos 37.1.l, 45 y 46 de la Ley 35/2006 del IRPF. Las otras dos son interpretaciones de
          asesores; que sepamos, ninguna tiene respaldo expreso de la DGT.
        </p>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Hay un dato práctico. Las tres divisiones ocurrieron en 2017, 2018 y 2020, y el plazo general de Hacienda
            para revisar un año es de cuatro, contados desde que acaba el plazo de declararlo. Salvo que algo lo haya
            interrumpido, <Anotacion tipo="underline" color="var(--menta)" grosor={2} animar={false}>esos ejercicios están prescritos</Anotacion>. La duda que queda viva es otra: qué valor de compra usas
            cuando vendes hoy. Con la lectura del airdrop es el precio del día de la división; con la del coste cero,
            nada.
          </p>
          <p>
            <SimboloEstudio tipo="exclamacion" color="coral" margen semilla={12} animar={false} />
            Ahí está el error típico:{" "}
            <Anotacion tipo="underline" error color="var(--coral)" grosor={2.5} iteraciones={1} animar={false}>vender BCH antiguo y no declararlo porque «fue gratis»</Anotacion>.{" "}
            <Anotacion tipo="underline" color="var(--lila)" grosor={2} retraso={300}>La venta tributa siempre.</Anotacion> Si te pasa, guarda la prueba de cuántos bitcoin tenías el 1 de
            agosto de 2017 y del precio del BCH ese día, y consulta con un asesor qué lectura aplicar.
          </p>
          <p>
            <strong>Comprar BCH hoy</strong> es sencillo: el 19 de diciembre de 2026 lo tenían con euros Kraken,
            Bitvavo, Bit2Me y Coinbase. Bitvavo cobra 0,006 BCH, alrededor de un euro, por retirarlo a tu cartera.
          </p>
        </div>
        <Postit color="amarillo" giro={1.5}>
          <SimboloEstudio tipo="asterisco" color="naranja" className="postit-esquina" semilla={9} animar={false} />
          <div className="postit-titulo">Para el resto de operaciones</div>
          <div className="postit-cuerpo">
            <p>Cambiar BCH por otra criptomoneda también cuenta como venta, y el orden de salida lo marca el método{" "}
            <Termino slug="fifo">FIFO</Termino>. Todo eso, con ejemplos, está en la guía de{" "}
            <Link href="/guias/fiscalidad-cripto-espana">fiscalidad de las criptomonedas en España</Link>.</p>
          </div>
        </Postit>
      </GuiaSeccion>

      {/* ── 9 ── */}
      <GuiaSeccion
        id="riesgos"
        n={9}
        color="coral"
        rotulo="Lo que puede salir mal"
        titulo="Los riesgos de Bitcoin Cash"
        enUnaLinea="Con el 0,49 % de la potencia de Bitcoin, poco uso y un 70 % de caída en un año, Bitcoin Cash depende de que sus mineros no cambien de red."
      >
        <div className="gbc-body">
          <Llave color="azul" semilla={9}>
          <ul>
            <li><strong>Seguridad prestada.</strong> Con el 0,49 % de la potencia de Bitcoin,{" "}
              <Anotacion tipo="underline" color="var(--coral)" grosor={2} retraso={200}>un grupo de mineros de BTC podría reunir más de la mitad de la de Bitcoin Cash</Anotacion>. Es lo que permite un{" "}
              <Termino slug="ataque-del-51">ataque del 51 %</Termino>.</li>
            <li><strong>Más divisiones.</strong> Ya se ha partido dos veces. Cada una reparte comunidad, mineros y atención.</li>
            <li><strong>Poco uso.</strong> Si la demanda no llega, sobra capacidad y faltan razones para tener la moneda.</li>
            <li><strong>Liquidez.</strong> Se negocia en los grandes exchanges, pero con mucha menos <Termino slug="liquidez">liquidez</Termino> que Bitcoin: en un mal día, vender una cantidad grande mueve el precio.</li>
            <li><strong>El precio.</strong> Su <Termino slug="volatilidad">volatilidad</Termino> es alta: ha perdido un 70 % en el último año y <Anotacion tipo="circle" relleno={[4, 8]} animar={false} junta>un 94,6 %</Anotacion> desde el máximo.</li>
            <li><strong>Estafas con su nombre.</strong> Las webs que prometen «reclamar» monedas de una división <Anotacion tipo="underline" color="var(--coral)" grosor={2} animar={false}>piden tu frase semilla para robarte</Anotacion>.</li>
          </ul>
          </Llave>
        </div>
        <p className="gbc-fuente">Potencia: API de Blockchair. Precio: CoinGecko. 19 de diciembre de 2026.</p>
        <DisclaimerRiesgo variante="general" />
      </GuiaSeccion>

      {/* ── 10 ── */}
      <GuiaSeccion
        id="preguntas"
        n={10}
        color="cielo"
        rotulo="Dudas sueltas"
        titulo="Preguntas frecuentes sobre Bitcoin Cash"
      >
        <div className="gbc-body bch-preguntas">
          <h3>¿Bitcoin Cash es lo mismo que Bitcoin?</h3>
          <p>
            No. Comparten historia hasta el 1 de agosto de 2017; desde entonces son dos redes y dos monedas distintas,
            con precios muy distintos: 44.224 euros un bitcoin y 172,09 un BCH el 19 de diciembre de 2026.
          </p>
          <h3>¿Puedo enviar BCH a una dirección de Bitcoin?</h3>
          <p>
            No lo hagas. Algunas direcciones antiguas se parecen, y un envío a la red equivocada puede perderse o
            exigir recuperarlo con las claves. Las carteras de Bitcoin Cash usan direcciones que empiezan por
            «bitcoincash:» para evitarlo.
          </p>
          <h3>¿Qué es Bitcoin SV?</h3>
          <p>
            Una división de Bitcoin Cash de noviembre de 2018, impulsada por Craig Wright, que quería bloques aún
            mayores. Un tribunal inglés concluyó en 2024 que Wright no es Satoshi Nakamoto.
          </p>
          <h3>¿Cuántos Bitcoin Cash hay?</h3>
          <p>Unos 20,13 millones, el 95,9 % de los 21 millones que habrá como máximo.</p>
          <h3>¿Cuánto cuesta enviar Bitcoin Cash?</h3>
          <p>La comisión mediana del 19 de diciembre de 2026 fue de menos de una décima de céntimo. La plataforma desde la que retires puede cobrar bastante más.</p>
          <h3>¿Tengo que declarar el BCH que me tocó en 2017?</h3>
          <p>Ese año probablemente esté prescrito, pero la venta de hoy sí tributa. Lo que cambia según la lectura es el valor de compra que usas.</p>
        </div>
      </GuiaSeccion>

      {/* ── Anuncio final ── */}
      <GuiaAnuncio producto="premium" estado={d.estado} />

      {/* ── QUIZ ── */}
      <section id="quiz" className="gbc-section">
        <div className="gbc-gc">
          <h2 className="sr-only">Comprueba lo que sabes de Bitcoin Cash</h2>
          {d.isRegistered ? <GuideBitcoinCashQuiz /> : <GuideQuizCuenta slug={SLUG} />}
        </div>
      </section>

      <GuiaFinal slug={SLUG}>
        <GuideInteractions {...d.interacciones} />
      </GuiaFinal>

      <Footer />
    </div>
  );
}
