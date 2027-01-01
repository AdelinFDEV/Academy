import GuiaIndice from "@/components/GuiaIndice";
import Link from "next/link";
import Footer from "@/components/Footer";
import SiteNav from "@/components/SiteNav";
import GuideInteractions from "@/components/GuideInteractions";
import { metadatosGuia } from "@/lib/redes";
import GuideBreadcrumbJsonLd from "@/components/GuideBreadcrumbJsonLd";
import GuiaFinal from "@/components/GuiaFinal";
import GuideQuizCuenta from "@/components/GuideQuizCuenta";
import GuideQuantumGame from "@/components/GuideQuantumGame";
import GuideFlipCards, { type TarjetaGiro } from "@/components/GuideFlipCards";
import GuiaAnuncio from "@/components/GuiaAnuncio";
import DisclaimerRiesgo from "@/components/DisclaimerRiesgo";
import Termino from "@/components/Termino";
import PanelDatos from "@/components/guias/PanelDatos";
import GuiaSeccion from "@/components/guias/GuiaSeccion";
import GuiaCaptura from "@/components/guias/GuiaCaptura";
import GuiaNota from "@/components/guias/GuiaNota";
import { datosDeGuia } from "@/lib/guiaDatos";
import GuideQuiz from "./GuideQuiz";
import GuideMineBlock from "./GuideMineBlock";
import "./que-es-la-blockchain.css";

/**
 * Guía «Qué es la blockchain», para quien empieza de cero. Puesta al día el
 * 28-12-2026. Consulta objetivo: «qué es la blockchain».
 *
 * LO QUE CADUCA, y de dónde sale cada cifra (leído el 28-12-2026; el detalle,
 * en informes/guia-que-es-la-blockchain-hoja-de-datos.md):
 *  · Capitalización total y peso de cada moneda: CoinGecko, en euros.
 *  · Depósitos en DeFi, monedas estables y robos: DefiLlama, en dólares.
 *  · Activos tokenizados y fondo BUIDL: RWA.xyz.
 *  · Operaciones al día y tamaño de Bitcoin y Ethereum: Blockchair.
 *  · Los tres bloques encadenados: mempool.space (no caducan).
 *  · Kinexys: su página. ISBE: Alastria y Comunidad de Madrid.
 *  · Euro digital: preguntas frecuentes del BCE (piloto, segundo semestre de 2027).
 *  · Computación cuántica: se mantiene a la par que la guía de ese tema.
 */
export const metadata = metadatosGuia("que-es-la-blockchain", {
  alternates: { canonical: "/guias/que-es-la-blockchain" },
  title: "Qué es la blockchain y cómo funciona, fácil",
  description:
    "Qué es la blockchain, en palabras sencillas: cómo funciona paso a paso, para qué sirve, tipos, ejemplos reales, ventajas, desventajas y si se puede hackear.",
  openGraph: {
    title: "Qué es la blockchain, explicado de forma sencilla",
    description:
      "Cómo funciona paso a paso, qué tipos hay, qué empresas la usan, qué proyectos cerraron y qué se puede hackear de verdad. Con un bloque para minar y un quiz.",
    type: "article",
  },
});

const SLUG = "que-es-la-blockchain";

const SECCIONES = [
  { id: "que-es", label: "Qué es" },
  { id: "como-funciona", label: "Cómo funciona" },
  { id: "origen", label: "Quién la inventó" },
  { id: "blockchain-y-bitcoin", label: "¿Es Bitcoin?" },
  { id: "tipos", label: "Tipos" },
  { id: "para-que-sirve", label: "Para qué sirve" },
  { id: "estado-actual", label: "En cifras" },
  { id: "ventajas", label: "Ventajas y desventajas" },
  { id: "seguridad", label: "¿Se puede hackear?" },
  { id: "computacion-cuantica", label: "Ordenadores cuánticos" },
  { id: "riesgos", label: "Riesgos" },
  { id: "preguntas", label: "Preguntas" },
  { id: "quiz", label: "Quiz" },
];

const PASOS: TarjetaGiro[] = [
  {
    titulo: "Ana firma",
    frente: "Ana envía 0,5 BTC a Luis",
    idea: "Ana **firma** el envío con su **clave privada**.",
    puntos: ["La firma prueba que lo autoriza ella, **sin enseñar la clave**.", "El aviso llega a los ordenadores de la red."],
  },
  {
    titulo: "La red comprueba",
    frente: "¿Tiene Ana ese dinero?",
    idea: "Cada **nodo** revisa la firma y el saldo.",
    puntos: ["Si algo no cuadra, el envío **se descarta**.", "Nadie tiene que fiarse de los demás: **lo comprueba**."],
  },
  {
    titulo: "Se forma un bloque",
    frente: "Los envíos se agrupan",
    idea: "Los envíos válidos entran juntos en un **bloque**.",
    puntos: ["El bloque lleva dentro la **huella del anterior**.", "Un minero o un validador lo propone y la red **lo acepta o lo rechaza**."],
  },
  {
    titulo: "Queda enlazado",
    frente: "¿Se puede cambiar después?",
    idea: "Cambiar un bloque obliga a **rehacer todos los siguientes**.",
    puntos: ["Los demás tienen la copia buena y **notan el cambio**.", "Cuantos más bloques encima, **más difícil** es."],
  },
];

/** Tres bloques seguidos de Bitcoin, leídos en mempool.space. */
const BLOQUES = [
  { n: "981.964", ops: "6.934", anterior: "…7a6ba0f3", propia: "…a8ab47fe" },
  { n: "981.965", ops: "1.865", anterior: "…a8ab47fe", propia: "…b61bf874" },
  { n: "981.966", ops: "3.609", anterior: "…b61bf874", propia: "…53faacbc" },
];

const HISTORIA = [
  { yr: "1991", ev: "El sello de tiempo", desc: "Stuart Haber y W. Scott Stornetta publican cómo fechar un documento digital para que nadie pueda cambiar la fecha después." },
  { yr: "2008", ev: "El documento de Bitcoin", desc: "Alguien que firma como Satoshi Nakamoto describe un dinero electrónico sin bancos. Cita el trabajo de Haber y Stornetta." },
  { yr: "2009", ev: "El primer bloque", desc: "El 3 de enero nace la cadena de Bitcoin. Dentro lleva un titular del periódico The Times de ese día, sobre el rescate de los bancos." },
  { yr: "2015", ev: "Ethereum", desc: "La cadena pasa a guardar también programas, los contratos inteligentes. De ahí salen los préstamos, los tokens y los NFT." },
  { yr: "2022", ev: "Ethereum deja de minar", desc: "El 15 de septiembre cambia los mineros por validadores y gasta un 99,95 % menos de energía, según su fundación." },
  { yr: "2025", ev: "España estrena red", desc: "El 18 de diciembre arranca ISBE, la infraestructura blockchain que impulsan la Comunidad de Madrid y Alastria." },
];

/** Dinero depositado en aplicaciones DeFi cada 27 de diciembre, en miles de millones de dólares. DefiLlama. `ancho`: cifra / 173,3 × 100. */
const DEFI = [
  { nombre: "2020", cifra: "14,6", ancho: 8.4 },
  { nombre: "2021", cifra: "173,3", ancho: 100 },
  { nombre: "2022", cifra: "38,8", ancho: 22.4 },
  { nombre: "2023", cifra: "52,0", ancho: 30 },
  { nombre: "2024", cifra: "115,6", ancho: 66.7 },
  { nombre: "2025", cifra: "110,7", ancho: 63.9 },
  { nombre: "2026", cifra: "61,0", ancho: 35.2 },
];

export default async function QueEsLaBlockchainPage() {
  const d = await datosDeGuia(SLUG);

  return (
    <div className="gbc-wrap">
      <GuideBreadcrumbJsonLd slug={SLUG} />
      <SiteNav {...d.nav} />

      <header className="gbc-hero">
        <h1 className="gbc-hero-title">
          ¿Qué es la blockchain?<br />
          <span className="gbc-hero-gold">Una explicación sencilla, paso a paso</span>
        </h1>
        <p className="gbc-respuesta">
          <strong>La blockchain, o cadena de bloques, es un registro compartido que guardan muchos ordenadores a la vez.</strong>{" "}
          Las anotaciones se agrupan en bloques, y cada bloque queda enlazado con el anterior. Si alguien cambia algo
          antiguo, los demás lo notan. Por eso sirve para apuntar quién tiene qué sin que un banco lleve la cuenta.
        </p>
        <p className="gbc-revisado">Revisada el <strong>28 de diciembre de 2026</strong> · Cifras leídas ese día en su fuente</p>
      </header>

      <GuiaIndice slug={SLUG} secciones={SECCIONES} />

      {/* ── 1 ── */}
      <GuiaSeccion
        id="que-es"
        n={1}
        color="cielo"
        rotulo="Lo básico"
        titulo="Qué es la blockchain, con un ejemplo de todos los días"
        enUnaLinea="Es un cuaderno de cuentas con muchas copias iguales: se puede añadir una línea nueva, pero no borrar una vieja sin que se note."
      >
        <div className="gbc-body">
          <p>
            Imagina una comunidad de vecinos que apunta sus gastos en un cuaderno. Si solo lo guarda el presidente, hay
            que fiarse de él. Ahora imagina que <strong>cada vecino tiene una copia</strong>, y que una línea solo vale cuando las
            copias coinciden.
          </p>
          <p>
            Si el del tercero cambia una cifra en la suya, su copia deja de coincidir y los demás la ignoran. La
            blockchain hace eso mismo con ordenadores repartidos por el mundo. Cada uno se llama{" "}
            <Termino slug="nodo">nodo</Termino>.
          </p>
          <p>Con ese cuaderno compartido se consiguen tres cosas:</p>
          <ul>
            <li><strong>Nadie lo lleva solo.</strong> En una blockchain pública, ninguna empresa puede borrar tu saldo ni cerrar la red.</li>
            <li><strong>Cualquiera puede revisarlo.</strong> Las anotaciones de Bitcoin o Ethereum se ven en un <Termino slug="explorador-de-bloques">explorador de bloques</Termino>, sin registrarse.</li>
            <li><strong>Lo viejo no se toca.</strong> Se añaden líneas al final. Un error se corrige con otra línea, como en la contabilidad.</li>
          </ul>
        </div>
        <GuiaCaptura archivo="/capturas/que-es-la-blockchain/bloque-mempool.webp">
          Así se ve una blockchain de verdad: los bloques de Bitcoin en fila, con el último abierto. Llevaba 3.609
          operaciones y un enlace al bloque anterior.
        </GuiaCaptura>
      </GuiaSeccion>

      {/* ── 2 ── */}
      <GuiaSeccion
        id="como-funciona"
        n={2}
        color="lila"
        rotulo="Paso a paso"
        titulo="Cómo funciona la blockchain, paso a paso"
        enUnaLinea="Alguien firma una operación, la red la comprueba, se guarda en un bloque y ese bloque queda enlazado con el anterior."
      >
        <GuideFlipCards cards={PASOS} tipo="paso" />

        <div className="gbc-body" style={{ marginTop: 28 }}>
          <h3>La huella que une los bloques</h3>
          <p>
            Cada bloque tiene una huella, que en inglés se llama <em>hash</em>. Es una fila de letras y números que sale de
            pasar su contenido por una <Termino slug="funcion-hash">función hash</Termino>. Si cambias una sola coma del
            bloque, sale otra huella.
          </p>
          <p>
            El truco está en que <strong>cada bloque guarda dentro la huella del anterior</strong>. Míralo en tres bloques
            seguidos de Bitcoin: la última columna de una fila es la tercera de la siguiente.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Bloque</th><th>Operaciones</th><th>Huella del anterior</th><th>Su huella</th></tr></thead>
            <tbody>
              {BLOQUES.map((b) => (
                <tr key={b.n}>
                  <td className="es-num"><strong>{b.n}</strong></td>
                  <td className="es-num">{b.ops}</td>
                  <td><code className="bc-huella">{b.anterior}</code></td>
                  <td><code className="bc-huella">{b.propia}</code></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">Últimos caracteres de cada huella. Leído en mempool.space, 28 de diciembre de 2026.</p>

        <div className="gbc-body" style={{ marginTop: 28 }}>
          <h3>Quién decide qué bloque vale</h3>
          <p>
            Como no hay un jefe, hace falta una regla común. Se llama{" "}
            <Termino slug="mecanismo-de-consenso">mecanismo de consenso</Termino>, y hay dos muy usadas:
          </p>
          <ul>
            <li>
              <strong><Termino slug="prueba-de-trabajo">Prueba de trabajo</Termino>.</strong> Es la de Bitcoin. Los{" "}
              <Termino slug="minero">mineros</Termino> compiten por encontrar una huella que empiece por muchos ceros. Cuesta
              electricidad, y quien acierta cobra.
            </li>
            <li>
              <strong><Termino slug="prueba-de-participacion">Prueba de participación</Termino>.</strong> Es la de Ethereum. Los{" "}
              <Termino slug="validador">validadores</Termino> dejan monedas en garantía. Si hacen trampas, pierden una parte.
            </li>
          </ul>
          <p>Prueba tú la primera. Pulsa el botón y mira cuántos intentos hacen falta al pedir más ceros:</p>
        </div>

        <GuideMineBlock />
      </GuiaSeccion>

      {/* ── 3 ── */}
      <GuiaSeccion
        id="origen"
        n={3}
        color="amarillo"
        rotulo="Su historia"
        titulo="Quién inventó la blockchain y cuándo nació"
        enUnaLinea="La primera blockchain en marcha fue la de Bitcoin, el 3 de enero de 2009. La creó alguien que firmaba como Satoshi Nakamoto."
      >
        <div className="gbc-body">
          <p>
            Las piezas ya existían. En 1991, Haber y Stornetta habían propuesto encadenar documentos para fecharlos.
            Satoshi juntó esa idea con la prueba de trabajo y resolvió un problema concreto: cómo evitar que alguien gaste
            dos veces la misma moneda digital sin un banco que lo vigile.
          </p>
          <p>
            Lo que buscaba lo dice en la primera página de su documento, publicado en 2008: un sistema de pago «basado en
            prueba criptográfica en vez de en confianza» (traducción propia). No se sabe quién es. La historia
            completa está en <Link href="/guias/bitcoin">la guía de Bitcoin</Link>.
          </p>
        </div>
        <div className="gbc-tl">
          {HISTORIA.map((t) => (
            <div key={t.yr} className="gbc-tl-item">
              <div className="gbc-tl-yr">{t.yr}</div>
              <div>
                <div className="gbc-tl-ev">{t.ev}</div>
                <div className="gbc-tl-desc">{t.desc}</div>
              </div>
            </div>
          ))}
        </div>
        <p className="gbc-fuente">Documento de Bitcoin (bitcoin.org), ethereum.org y Alastria, leídos el 28 de diciembre de 2026.</p>
      </GuiaSeccion>

      {/* ── 4 ── */}
      <GuiaSeccion
        id="blockchain-y-bitcoin"
        n={4}
        color="menta"
        rotulo="Para no confundirlas"
        titulo="¿Blockchain y Bitcoin es lo mismo?"
        enUnaLinea="No. Bitcoin es una moneda; la blockchain es la tecnología donde se apunta. Hay miles de monedas y muchas cadenas distintas."
      >
        <div className="gbc-body">
          <p>
            Piensa en el correo electrónico y en internet: el correo funciona sobre internet, pero internet da para más
            cosas. Con Bitcoin y la blockchain pasa algo parecido. Estas son las palabras que más se mezclan:
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Palabra</th><th>Qué es</th><th>Ejemplo</th></tr></thead>
            <tbody>
              <tr><td><strong>Blockchain</strong></td><td>La tecnología: un registro en bloques enlazados</td><td>La cadena de Bitcoin, la de Ethereum</td></tr>
              <tr><td><strong>Criptomoneda</strong></td><td>El dinero digital que se apunta en una cadena y paga a quien la mantiene</td><td>BTC, ETH</td></tr>
              <tr><td><strong>Token</strong></td><td>Una ficha creada encima de una cadena que ya existe</td><td>USDC, UNI</td></tr>
              <tr><td><strong>Blockchain.com</strong></td><td>Una empresa privada con ese nombre, que ofrece cartera y compraventa</td><td>No es la dueña de la tecnología</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body" style={{ marginTop: 28 }}>
          <h3>Diferencia entre una blockchain y una base de datos</h3>
          <p>
            Las dos guardan información. La diferencia es <strong>quién manda</strong>. En una base de datos normal, su dueño puede
            corregir, borrar y decidir quién entra. En una blockchain pública, nadie tiene ese poder.
          </p>
          <p>
            Eso se paga: la blockchain es más lenta y más cara de cambiar. Si todos los que usan el registro se fían de
            quien lo lleva, <strong>una base de datos suele ser mejor</strong>.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── Anuncio de media guía ── */}
      <GuiaAnuncio producto="premium" variante="compacto" estado={d.estado} />

      {/* ── 5 ── */}
      <GuiaSeccion
        id="tipos"
        n={5}
        color="cielo"
        rotulo="Pública, privada o de consorcio"
        titulo="Qué tipos de blockchain existen"
        enUnaLinea="Hay tres tipos principales: pública, privada y de consorcio. Cambia quién puede leerla, quién puede escribir y quién manda."
      >
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Tipo</th><th>Quién la lee</th><th>Quién añade bloques</th><th>Ejemplo</th></tr></thead>
            <tbody>
              <tr><td><strong>Pública</strong></td><td>Cualquiera</td><td>Cualquiera que cumpla las reglas</td><td>Bitcoin, Ethereum, Solana</td></tr>
              <tr><td><strong>Privada</strong></td><td>A quien deje su dueña</td><td>Una sola empresa</td><td>Una red interna hecha con Hyperledger Fabric</td></tr>
              <tr><td><strong>De consorcio</strong></td><td>Los miembros, y a veces el público</td><td>Un grupo que se reparte el control</td><td>ISBE, en España; EBSI, en Europa</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body" style={{ marginTop: 28 }}>
          <p>
            La diferencia entre una blockchain pública y una privada importa mucho. La pública aguanta aunque su creador
            desaparezca. La privada es más rápida y discreta, pero <strong>quien la controla puede cambiar las normas</strong>. Ahí
            vuelves a fiarte de alguien.
          </p>
          <p>
            Algunos autores añaden un cuarto tipo, la híbrida: una parte es pública y otra queda reservada. También oirás
            hablar de capas. Una <Termino slug="capa-1">capa 1</Termino> es una cadena con su propia seguridad, como Ethereum. Una{" "}
            <Termino slug="capa-2">capa 2</Termino> se apoya en ella para ir más rápido, como{" "}
            <Link href="/guias/arbitrum">Arbitrum</Link>.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── 6 ── */}
      <GuiaSeccion
        id="para-que-sirve"
        n={6}
        color="amarillo"
        rotulo="Ejemplos reales"
        titulo="Para qué sirve la blockchain: ejemplos en empresas y logística"
        enUnaLinea="Hoy se usa sobre todo para mover dinero. En empresas hay casos en marcha, y también proyectos famosos que cerraron."
      >
        <PanelDatos color="cielo" rotulo="En marcha en diciembre de 2026" titulo="Seis usos con nombre propio">
          <ul className="bc-fichas gbc-pasteles">
            <li>
              <h3>Pagos en dólares digitales</h3>
              <strong>279.000 M$</strong>
              <p>Es lo que suman las <Termino slug="stablecoin">stablecoins</Termino>, monedas que siguen al dólar. Se envían a cualquier país a cualquier hora.</p>
            </li>
            <li>
              <h3>Pagos entre empresas</h3>
              <strong>7.000 M$ al día</strong>
              <p>Es la media que declara Kinexys, la red de JPMorgan para grandes clientes. El dato es del propio banco.</p>
            </li>
            <li>
              <h3>Fondos tokenizados</h3>
              <strong>2.400 M$</strong>
              <p>Tiene BUIDL, el fondo de BlackRock cuyas participaciones se apuntan en una cadena. Eso es la <Termino slug="tokenizacion">tokenización</Termino>. <Link href="/guias/ondo">Ondo</Link> hace lo mismo con deuda pública y acciones.</p>
            </li>
            <li>
              <h3>Préstamos y cambios</h3>
              <strong>61.000 M$</strong>
              <p>Hay depositados en aplicaciones <Termino slug="defi">DeFi</Termino> como <Link href="/guias/aave">Aave</Link> o <Link href="/guias/uniswap">Uniswap</Link>. Funcionan sin banco, con <Termino slug="smart-contract">contratos inteligentes</Termino>.</p>
            </li>
            <li>
              <h3>Artículos de lujo</h3>
              <strong>Aura</strong>
              <p>Es la red que crearon LVMH, Prada, OTB y Richemont. Da a cada producto un pasaporte digital para probar que es auténtico.</p>
            </li>
            <li>
              <h3>Documentos públicos</h3>
              <strong>ISBE</strong>
              <p>La Comunidad de Madrid anunció en julio de 2026 su puesta en marcha para acreditar documentos, identidades y trámites.</p>
            </li>
          </ul>
        </PanelDatos>
        <p className="gbc-fuente">DefiLlama, RWA.xyz, JPMorgan, Aura Consortium y Comunidad de Madrid. Leído el 28 de diciembre de 2026, en dólares.</p>

        <GuiaCaptura archivo="/capturas/que-es-la-blockchain/isbe-en-marcha.webp">
          España tiene su propia red desde diciembre de 2025. Alastria, la asociación que la gestiona, contó su arranque,
          con el primer bloque creado ante auditores.
        </GuiaCaptura>

        <div className="gbc-body" style={{ marginTop: 28 }}>
          <h3>Blockchain en logística: qué prometía y qué pasó</h3>
          <p>
            La idea es buena sobre el papel. Productor, transporte, aduana y tienda apuntan cada paso en el mismo
            registro, y nadie puede cambiarlo después. Carrefour lo estrenó en España en noviembre de 2018 con su pollo campero, junto a IBM:
            un código QR enseñaba el recorrido. No hemos encontrado una confirmación reciente de que siga activo.
          </p>
          <p>
            El proyecto más grande acabó mal. <strong>TradeLens, de Maersk e IBM, cerró</strong>. Maersk explicó que la plataforma
            funcionaba, pero que no logró la colaboración de todo el sector ni ser rentable.
            La red pública más ligada a este uso es <Link href="/guias/vechain">VeChain</Link>: su guía cuenta qué queda de sus acuerdos con Walmart o BMW.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/que-es-la-blockchain/cierre-tradelens.webp">
          El anuncio del cierre de TradeLens, el 29 de noviembre de 2022. Aún aparece en muchas páginas como ejemplo de
          éxito.
        </GuiaCaptura>
        <GuiaNota color="amarillo">
          <div className="gbc-nota-titulo">Lo que una blockchain no puede saber</div>
          <div className="gbc-nota-cuerpo">
            <p>
              La cadena protege lo que se apunta, pero no comprueba si es verdad. Si alguien registra como ecológico un
              tomate que no lo es, la mentira queda guardada para siempre.
            </p>
          </div>
        </GuiaNota>
      </GuiaSeccion>

      {/* ── 7 ── */}
      <GuiaSeccion
        id="estado-actual"
        n={7}
        color="lila"
        rotulo="Los números"
        titulo="La blockchain en cifras a cierre de 2026"
        enUnaLinea="Todas las criptomonedas juntas valen 1,64 billones de euros, y más de la mitad es Bitcoin. El uso sube y baja con los precios."
      >
        <div className="gbc-body">
          <p>
            El 28 de diciembre de 2026, Bitcoin era el 55,1 % de ese valor y Ethereum el 10,7 %. Las dos mayores{" "}
            <Termino slug="stablecoin">stablecoins</Termino>, USDT y USDC, sumaban otro 13,7 %. Queda alrededor de un 20 % para
            todas las demás.
          </p>
          <p>
            Para ver si se usa más o menos, sirve mirar cuánto dinero hay depositado en DeFi, lo que se llama{" "}
            <Termino slug="tvl">TVL</Termino>. No crece en línea recta:
          </p>
        </div>
        <PanelDatos color="menta" rotulo="Dinero en DeFi cada 27 de diciembre" titulo="Un tercio de lo que había en 2021">
          <ul className="bc-barras gbc-pasteles">
            {DEFI.map((f) => (
              <li key={f.nombre}>
                <span className="bc-barra-nombre">{f.nombre}</span>
                <span className="bc-barra" aria-hidden="true"><i style={{ width: `${f.ancho}%` }} /></span>
                <strong>{f.cifra}</strong>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <p className="gbc-fuente">En miles de millones de dólares. DefiLlama. Parte de la bajada se debe a que las monedas depositadas valen menos. Valor total: CoinGecko, en euros.</p>
        <div className="gbc-body" style={{ marginTop: 28 }}>
          <p>
            Verás titulares que hablan de mercados enormes para 2030. Son previsiones, muchas de empresas que venden
            estos servicios. Aquí solo ponemos lo que ya se puede contar.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── 8 ── */}
      <GuiaSeccion
        id="ventajas"
        n={8}
        color="menta"
        rotulo="Lo bueno y lo malo"
        titulo="Ventajas y desventajas de la blockchain"
        enUnaLinea="Su ventaja es no depender de un intermediario. Sus desventajas: es lenta, no perdona errores y casi todo queda a la vista."
      >
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Ventaja</th><th>La otra cara</th></tr></thead>
            <tbody>
              <tr><td><strong>Sin intermediario.</strong> Nadie te pide permiso para enviar</td><td>Tampoco hay un teléfono de atención al que reclamar</td></tr>
              <tr><td><strong>No se puede borrar.</strong> Lo apuntado, apuntado queda</td><td>Un envío a una dirección equivocada no vuelve</td></tr>
              <tr><td><strong>Transparente.</strong> Cualquiera revisa las cuentas</td><td>Si alguien sabe cuál es tu dirección, ve tu saldo y tus movimientos</td></tr>
              <tr><td><strong>Siempre abierta.</strong> Funciona de noche y en festivos</td><td>Cuando hay mucha gente, la <Termino slug="gas">comisión</Termino> sube</td></tr>
              <tr><td><strong>Muchas copias.</strong> Si cae un ordenador, siguen los demás</td><td>Repetir el trabajo la hace lenta y gasta recursos</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body" style={{ marginTop: 28 }}>
          <p>
            ¿Cómo de lenta? El 28 de diciembre de 2026, Bitcoin llevaba unas 898.000 operaciones en 24 horas:{" "}
            <strong>unas 10 por segundo en todo el mundo</strong>. Ethereum, 1,66 millones, unas 19 por segundo. Otras cadenas van
            mucho más rápido, a cambio de pedir ordenadores más potentes.
          </p>
          <p>
            Sobre la energía, depende del sistema. Cambridge calculó en 2025 que Bitcoin gasta unos 138 TWh al año, cerca del 0,5 % de la
            electricidad mundial. Las redes con prueba de participación gastan una parte mínima de eso.
          </p>
        </div>
        <p className="gbc-fuente">Operaciones: Blockchair, 28 de diciembre de 2026; las divisiones son nuestras. Energía: Cambridge, abril de 2025.</p>
      </GuiaSeccion>

      {/* ── 9 ── */}
      <GuiaSeccion
        id="seguridad"
        n={9}
        color="cielo"
        rotulo="Seguridad"
        titulo="¿Es segura la blockchain? ¿Se puede hackear?"
        enUnaLinea="Cambiar el pasado de una red grande es muy difícil; en una pequeña ya ha ocurrido. La mayoría de robos ataca lo que hay alrededor."
      >
        <div className="gbc-body">
          <p>
            Para reescribir una cadena con prueba de trabajo hay que tener más potencia que todos los mineros honrados
            juntos. Se llama <Termino slug="ataque-del-51">ataque del 51 %</Termino>. En Bitcoin nadie lo ha conseguido.
          </p>
          <p>
            En redes con pocos mineros sí ha pasado. En agosto de 2020, alguien alquiló potencia por unos 192.000 dólares y
            rehízo 3.693 bloques de <Link href="/guias/ethereum-classic">Ethereum Classic</Link>. Con eso gastó dos veces unos 5,6
            millones de dólares.
          </p>
          <h3>Dónde se pierde el dinero de verdad</h3>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Qué falla</th><th>Caso real</th><th>¿Falló la cadena?</th></tr></thead>
            <tbody>
              <tr><td><strong>La plataforma</strong> que guarda las monedas</td><td>Binance, 29-10-2026: unos 6.340 M$, por el servicio interno que firmaba las retiradas. Lo cubrió con su dinero</td><td>No</td></tr>
              <tr><td><strong>Las personas</strong> que firman</td><td>Bybit, 21-2-2025: unos 1.400 M$, tras engañar a quienes autorizaban el envío</td><td>No</td></tr>
              <tr><td><strong>El puente</strong> entre dos redes</td><td>Ronin, marzo de 2022: unos 624 M$, con claves de validadores robadas</td><td>Falló el puente</td></tr>
              <tr><td><strong>El usuario</strong></td><td><Termino slug="phishing">Phishing</Termino>: una web falsa te pide la <Termino slug="seed-phrase">frase de recuperación</Termino></td><td>No</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">Bybit y Ronin: registro de robos de DefiLlama. Binance: CoinDesk, 30 de octubre de 2026. Ethereum Classic: Bitquery.</p>
        <GuiaNota color="menta">
          <div className="gbc-nota-titulo">Lo que depende de ti</div>
          <div className="gbc-nota-cuerpo">
            <p>
              Quien tiene la <Termino slug="clave-privada">clave privada</Termino> puede mover las monedas. No la escribas en una web
              ni se la des a nadie, tampoco a un supuesto servicio técnico. Una <Termino slug="wallet">wallet</Termino> guarda esas
              claves, no el dinero.
            </p>
          </div>
        </GuiaNota>
      </GuiaSeccion>

      {/* ── 10 ── */}
      <GuiaSeccion
        id="computacion-cuantica"
        n={10}
        color="lila"
        rotulo="A largo plazo"
        titulo="Blockchain y ordenadores cuánticos: el riesgo, en resumen"
        enUnaLinea="Un ordenador cuántico grande podría falsificar las firmas de una blockchain; hoy no existe, y las redes ya preparan el cambio."
      >
        <div className="gbc-body">
          <p>
            Una blockchain demuestra de quién es cada moneda con <Termino slug="firma-digital">firmas digitales</Termino>, y{" "}
            <strong>un ordenador cuántico lo bastante grande podría falsificarlas</strong>. Con la{" "}
            <Termino slug="clave-publica">clave pública</Termino> delante, calcularía la privada. Esa máquina no existe hoy. Willow, el
            chip que Google presentó en diciembre de 2024, tiene 105 <Termino slug="cubit">cúbits</Termino>. El cálculo que publicó
            Google en marzo de 2026 pide algo menos de 500.000.
          </p>
          <p>
            No todo está igual de expuesto. Las huellas que enlazan los bloques aguantan bien, y una dirección de la que
            nunca has gastado suele mantener su clave pública escondida. También hay defensa: Estados Unidos aprobó en 2024
            los primeros estándares de firmas resistentes, y las grandes redes discuten cómo adoptarlos.
          </p>
          <p>
            Una blockchain es un programa y se puede actualizar. Lo difícil es cambiarla en marcha sin romperla. Las
            direcciones expuestas y los plazos de cada red están en la guía de{" "}
            <Link href="/guias/computacion-cuantica-bitcoin">computación cuántica y Bitcoin</Link>.
          </p>
        </div>

        <GuideQuantumGame />
      </GuiaSeccion>

      {/* ── 11 ── */}
      <GuiaSeccion
        id="riesgos"
        n={11}
        color="coral"
        rotulo="Antes de poner dinero"
        titulo="Los riesgos de invertir en blockchain"
        enUnaLinea="Que la tecnología funcione no hace buena una inversión: los precios caen mucho, los proyectos cierran y los errores no se deshacen."
      >
        <div className="gbc-body">
          <ul>
            <li><strong>El precio.</strong> El dinero en DeFi bajó un 78 % entre diciembre de 2021 y diciembre de 2022. Esa <Termino slug="volatilidad">volatilidad</Termino> es normal en este mercado.</li>
            <li><strong>La palabra como reclamo.</strong> Poner «blockchain» en un folleto no da valor a nada. Pregunta qué se apunta en la cadena y por qué no basta con una base de datos.</li>
            <li><strong>Los proyectos cierran.</strong> TradeLens tenía detrás a Maersk e IBM. La Fundación Sovrin, de identidad digital, también se ha disuelto.</li>
            <li><strong>Los robos.</strong> DefiLlama cuenta unos 9.000 millones de dólares robados en 2026. Más de dos tercios son del caso de Binance.</li>
            <li><strong>Los errores propios.</strong> Si pierdes la frase de recuperación o envías a otra dirección, nadie puede devolverte las monedas.</li>
            <li><strong>Las estafas.</strong> Una rentabilidad fija «gracias a la blockchain» es una señal clásica de <Termino slug="esquema-ponzi">esquema Ponzi</Termino>.</li>
          </ul>
        </div>
        <p className="gbc-fuente">DefiLlama, Maersk y Fundación Sovrin. Leído el 28 de diciembre de 2026.</p>
        <DisclaimerRiesgo variante="general" />
      </GuiaSeccion>

      {/* ── 12 ── */}
      <GuiaSeccion
        id="preguntas"
        n={12}
        color="cielo"
        rotulo="Dudas sueltas"
        titulo="Preguntas frecuentes sobre la blockchain"
      >
        <div className="gbc-body bc-preguntas">
          <h3>¿Es seguro invertir en blockchain?</h3>
          <p>No hay una inversión segura en blockchain. La tecnología no se compra: se compran criptomonedas, o acciones de empresas que la usan, y las dos pueden perder casi todo su valor. No pongas dinero que vayas a necesitar.</p>
          <h3>¿Cuánto pesa la blockchain de Bitcoin?</h3>
          <p>Unos 793 GB el 28 de diciembre de 2026, según Blockchair. Para usar Bitcoin no hace falta descargarla. Solo la necesitas si quieres tener tu propio nodo, y aun así puedes guardar solo la parte más reciente.</p>
          <h3>¿Cuánto tarda la blockchain en confirmar una operación?</h3>
          <p>Depende de la red. Bitcoin saca un bloque cada diez minutos de media, y Ethereum cada doce segundos. Las plataformas suelen esperar varios bloques, o <Termino slug="confirmacion">confirmaciones</Termino>, antes de dar un ingreso por bueno.</p>
          <h3>¿Qué diferencia hay entre blockchain y DLT?</h3>
          <p>DLT es la familia y blockchain es un miembro. Las siglas en inglés significan «tecnología de registro distribuido»: cualquier registro repartido entre varios ordenadores. Si además se guarda en bloques enlazados, es una blockchain.</p>
          <h3>¿Es legal la blockchain en España?</h3>
          <p>Sí, usarla es legal. Lo que está regulado son los servicios: las empresas que guardan o cambian criptomonedas necesitan autorización según el reglamento europeo <Termino slug="mica">MiCA</Termino>. Y lo que ganes, se declara: lo contamos en <Link href="/guias/fiscalidad-cripto-espana">la guía de fiscalidad</Link>.</p>
          <h3>¿El euro digital usará blockchain?</h3>
          <p>No. El Banco Central Europeo dice que funcionará en una plataforma centralizada, aunque toma ideas de esta tecnología. Tampoco existe todavía: el piloto está previsto para la segunda mitad de 2027.</p>
          <h3>¿Se puede borrar algo de la blockchain?</h3>
          <p>En una red pública, en la práctica, no. Puedes añadir una operación que corrija la anterior, pero las dos quedan. Por eso no conviene escribir en ella nombres, documentos ni ningún dato personal.</p>
          <h3>¿Cómo se crea una blockchain propia?</h3>
          <p>Lo habitual es partir de un programa de <Termino slug="codigo-abierto">código abierto</Termino> ya probado, como Hyperledger Fabric para empresas. Copiar el programa es lo fácil. Lo difícil es que haya gente independiente que la mantenga: sin ella, es una base de datos con más trabajo.</p>
        </div>
      </GuiaSeccion>

      {/* ── Anuncio final ── */}
      <GuiaAnuncio producto="cursos" estado={d.estado} />

      {/* ── QUIZ ── */}
      <section id="quiz" className="gbc-section">
        <div className="gbc-gc">
          <h2 className="sr-only">Comprueba lo que sabes de la blockchain</h2>
          {d.isRegistered ? <GuideQuiz /> : <GuideQuizCuenta slug={SLUG} />}
        </div>
      </section>

      <GuiaFinal slug={SLUG}>
        <GuideInteractions {...d.interacciones} />
      </GuiaFinal>

      <Footer />
    </div>
  );
}
