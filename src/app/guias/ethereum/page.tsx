import GuiaSeccion from "@/components/guias/GuiaSeccion";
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
import GuiaCaptura from "@/components/guias/GuiaCaptura";
import GuiaNota from "@/components/guias/GuiaNota";
import { datosDeGuia } from "@/lib/guiaDatos";
import GuideEthereumGas from "./GuideEthereumGas";
import GuideEthereumQuiz from "./GuideEthereumQuiz";
import "./ethereum.css";

/**
 * Guía «Qué es Ethereum» (13-11-2026). Consulta objetivo: «qué es ethereum».
 *
 * Lo que tiene y las demás no: el coste de usar la red explicado con una
 * calculadora de gas y una tabla de ejemplos, los tres errores que más dinero
 * cuestan, y lo que cambia para quien declara en España.
 *
 * LO QUE CADUCA, y de dónde sale (releído el 28-12-2026; el detalle, en
 * informes/guia-ethereum-hoja-de-datos.md):
 *  · Glamsterdam: ethereum.org la espera el 26-01-2027, sin confirmar. Al
 *    activarse se pasa a HITOS.
 *  · Precio, capitalización y máximo: CoinGecko, en euros.
 *  · Precio del gas: lectura propia de 1.024 bloques. Coste en las capas 2:
 *    growthepie.
 *  · ETH en staking, rendimiento y cola de salida: validatorqueue.com.
 * Al revisarla se cambian también el precio y el gas de partida de la
 * calculadora (GuideEthereumGas).
 */
export const metadata = metadatosGuia("ethereum", {
  alternates: { canonical: "/guias/ethereum" },
  title: "Qué es Ethereum: cómo funciona y qué cuesta",
  description:
    "Qué es Ethereum y cómo funciona, sin jerga: contratos inteligentes, el gas con una calculadora, el staking, las capas 2 y los errores que más dinero cuestan.",
  openGraph: {
    title: "Qué es Ethereum: cómo funciona, cuánto cuesta usarlo y qué riesgos tiene",
    description:
      "Contratos inteligentes, gas con calculadora, staking, capas 2, diferencias con Bitcoin y los tres errores que más dinero cuestan. Con quiz.",
    type: "article",
  },
});

const SLUG = "ethereum";

const SECCIONES = [
  { id: "que-es", label: "Qué es" },
  { id: "contratos", label: "Contratos inteligentes" },
  { id: "gas", label: "Cuánto cuesta" },
  { id: "staking", label: "Del minado al staking" },
  { id: "capas-2", label: "Capas 2" },
  { id: "bitcoin", label: "Ethereum y Bitcoin" },
  { id: "errores", label: "Errores caros" },
  { id: "hacienda", label: "Hacienda" },
  { id: "riesgos", label: "Riesgos" },
  { id: "preguntas", label: "Preguntas" },
  { id: "quiz", label: "Quiz" },
];

/** Las actualizaciones que explican el Ethereum de hoy. Fechas: ethereum.org. */
const HITOS = [
  { fecha: "30 jul 2015", nombre: "Lanzamiento", que: "Arranca la red. Se valida con minería, como Bitcoin." },
  { fecha: "5 ago 2021", nombre: "London (EIP-1559)", que: "Cada transacción quema una parte de su comisión. Las tarifas se vuelven más previsibles." },
  { fecha: "15 sep 2022", nombre: "The Merge", que: "Fin de la minería: la red pasa a la prueba de participación y su consumo de energía cae en torno a un 99,95 %." },
  { fecha: "12 abr 2023", nombre: "Shapella", que: "Quien tenía ETH en staking puede retirarlo por primera vez." },
  { fecha: "13 mar 2024", nombre: "Dencun", que: "Llegan los «blobs»: espacio barato para las capas 2, que bajan sus comisiones de golpe." },
  { fecha: "7 may 2025", nombre: "Pectra", que: "Un validador puede acumular hasta 2.048 ETH y las carteras ganan funciones de cuenta inteligente." },
  { fecha: "3 dic 2025", nombre: "Fusaka", que: "PeerDAS: los nodos comprueban los datos de las capas 2 por muestreo, lo que deja sitio para muchos más." },
];

export default async function EthereumPage() {
  const d = await datosDeGuia(SLUG);

  return (
    <div className="gbc-wrap">
      <GuideBreadcrumbJsonLd slug={SLUG} />
      <SiteNav {...d.nav} />


      <header className="gbc-hero">
        <h1 className="gbc-hero-title">
          Qué es Ethereum<br />
          <span className="gbc-hero-gold">y cómo funciona, sin jerga</span>
        </h1>
        <p className="gbc-respuesta">
          <strong>Ethereum es una red de ordenadores que ejecuta programas además de mover dinero.</strong> Esos
          programas se llaman contratos inteligentes, y sobre ellos funcionan los préstamos sin banco, las
          stablecoins y los NFT. Su moneda es el <strong>ether (ETH)</strong>: con ella se paga cada operación y
          se protege la red.
        </p>
        <p className="gbc-revisado">Revisada el <strong>28 de diciembre de 2026</strong> · Fechas y datos técnicos: ethereum.org</p>
      </header>

      <GuiaIndice slug={SLUG} secciones={SECCIONES} />

      {/* ── 1 · Qué es ── */}
      <GuiaSeccion
        id="que-es"
        n={1}
        color="cielo"
        rotulo="Lo básico"
        titulo="Qué es Ethereum y en qué se diferencia de una moneda"
        enUnaLinea="Ethereum es la red y ether (ETH) su moneda: una blockchain que, además de pagos, guarda programas y los ejecuta."
      >
          <div className="gbc-body">
            <p>
              Ethereum es una <Termino slug="blockchain">blockchain</Termino>: un registro compartido que nadie
              controla y que miles de ordenadores mantienen idéntico. Hasta ahí, igual que Bitcoin. La
              diferencia está en lo que se puede apuntar en él.
            </p>
            <p>
              En <Link href="/guias/bitcoin">Bitcoin</Link> se apuntan pagos: «Ana envía 0,1 a Luis». En Ethereum se apuntan también{" "}
              <strong> programas</strong>, y la red los ejecuta. Por eso se le suele llamar «el ordenador mundial»:
              un ordenador lento y caro comparado con el tuyo, pero que nadie puede apagar ni trampear.
            </p>
            <p>
              Lo propuso Vitalik Buterin en 2013, con 19 años, y la red arrancó el 30 de julio de 2015. Hoy es la
              segunda criptomoneda por <Termino slug="market-cap">capitalización</Termino>, detrás de Bitcoin, y
              la base de las finanzas descentralizadas: guarda el 55 % del dinero depositado en ellas.
            </p>
          </div>
          <div className="gbc-tabla-caja">
            <table className="gbc-tabla">
              <thead><tr><th>Ethereum en cifras</th><th>28 de diciembre de 2026</th></tr></thead>
              <tbody>
                <tr><td><strong>Precio de 1 ETH</strong></td><td>1.432 euros</td></tr>
                <tr><td><strong>Vale en total</strong></td><td>175.201 millones de euros, puesto 2</td></tr>
                <tr><td><strong><Termino slug="ath">Máximo histórico</Termino></strong></td><td>4.230 euros, el 24 de agosto de 2025: hoy está <strong>un 66 %</strong> por debajo</td></tr>
                <tr><td><strong>En el último año</strong></td><td>Ha perdido un 48 %</td></tr>
                <tr><td><strong>Monedas que existen</strong></td><td>122,3 millones, sin máximo</td></tr>
              </tbody>
            </table>
          </div>
          <p className="gbc-fuente">Precio, capitalización, máximo y monedas: CoinGecko. Dinero depositado: DefiLlama.</p>
          <GuiaNota color="amarillo">
            <div className="gbc-nota-titulo">Ethereum no es lo mismo que ether</div>
            <div className="gbc-nota-cuerpo">
              <p><strong>Ethereum</strong> es la red. <strong>Ether (ETH)</strong> es su moneda. Cuando alguien dice
              «he comprado Ethereum», ha comprado ether. La distinción importa porque sobre la red viven miles de
              monedas más que no son ETH, y se confunden con facilidad.</p>
            </div>
          </GuiaNota>
      </GuiaSeccion>

      {/* ── 2 · Contratos inteligentes ── */}
      <GuiaSeccion
        id="contratos"
        n={2}
        color="lila"
        rotulo="Cómo funciona"
        titulo="Cómo funciona Ethereum: los contratos inteligentes"
        enUnaLinea="Un contrato inteligente hace lo que dice su código sin nadie en medio, también cuando el código tiene un fallo."
      >
          <div className="gbc-body">
            <p>
              Un <Termino slug="smart-contract">contrato inteligente</Termino> es un programa guardado en la
              blockchain que hace lo que dice su código cuando se cumplen sus condiciones. No hay nadie en medio
              que pueda decidir otra cosa.
            </p>
            <p>
              Un ejemplo. Quieres un préstamo de 1.000 dólares y dejas 1.500 en ether como garantía. El contrato
              guarda la garantía, te entrega el préstamo y, si el ether cae por debajo de un límite, la vende
              solo para devolver el dinero al prestamista. Ningún empleado aprueba ni revisa nada.
            </p>
            <p>De esa idea salen casi todos los usos de Ethereum:</p>
            <ul>
              <li><strong>Finanzas descentralizadas</strong> (<Termino slug="defi">DeFi</Termino>): préstamos, ahorro e intercambio de monedas en un <Termino slug="dex">exchange descentralizado</Termino>, sin banco.</li>
              <li><strong><Termino slug="stablecoin">Stablecoins</Termino></strong>: dólares digitales como USDT o USDC, que en buena parte circulan sobre Ethereum.</li>
              <li><strong><Termino slug="nft">NFT</Termino></strong>: certificados de propiedad de algo único, de una entrada a una obra digital.</li>
              <li><strong>Tokens</strong>: cualquiera puede crear una moneda nueva encima de la red, sin montar una blockchain propia.</li>
            </ul>
            <p>
              El reverso de la moneda: un contrato hace lo que dice su código, también cuando el código tiene un
              fallo. Un error de programación es un <Termino slug="exploit">exploit</Termino> esperando a ocurrir,
              y no hay ventanilla donde reclamar.
            </p>
          </div>
      </GuiaSeccion>

      {/* ── 3 · Gas ── */}
      <GuiaSeccion
        id="gas"
        n={3}
        color="amarillo"
        rotulo="Lo que cuesta de verdad"
        titulo="Cuánto cuesta usar Ethereum: el gas, con números"
        enUnaLinea="La comisión es el gas que gasta la operación por el precio del gas, y ese precio sube cuando mucha gente quiere operar a la vez."
      >
          <div className="gbc-body">
            <p>
              Cada operación en Ethereum consume trabajo de los ordenadores de la red, y ese trabajo se paga. La
              unidad con la que se mide es el <Termino slug="gas">gas</Termino>, y la comisión sale de una
              multiplicación:
            </p>
            <p className="eth-formula"><strong>comisión = gas que gasta la operación × precio del gas</strong></p>
            <p>
              El primer número depende de lo que hagas: enviar ETH gasta siempre <strong>21.000 unidades</strong>, y cambiar una
              moneda por otra, varias veces más. El segundo lo fija la demanda: cuanta más gente quiere operar a
              la vez, más sube. Se expresa en <strong>gwei</strong>, que es una milmillonésima de ether.
            </p>
            <p>
              Con eso ya puedes hacer la cuenta tú. Pon el precio del gas que marque tu cartera y el precio del
              ETH de hoy:
            </p>
          </div>

          <GuideEthereumGas />

          <div className="gbc-tabla-caja">
            <table className="gbc-tabla">
              <thead>
                <tr><th>Operación</th><th>Gas aproximado</th><th>Con el gas a 1 gwei</th><th>Con el gas a 30 gwei</th></tr>
              </thead>
              <tbody>
                <tr><td>Enviar ETH</td><td className="es-num">21.000</td><td className="es-num">0,03 €</td><td className="es-num">0,90 €</td></tr>
                <tr><td>Enviar un token (USDT, USDC…)</td><td className="es-num">65.000</td><td className="es-num">0,09 €</td><td className="es-num">2,79 €</td></tr>
                <tr><td>Cambiar una moneda por otra</td><td className="es-num">150.000</td><td className="es-num">0,21 €</td><td className="es-num">6,44 €</td></tr>
              </tbody>
            </table>
          </div>
          <p className="gbc-fuente">
            El gas de enviar ETH (21.000) es fijo y está en el protocolo. Los otros dos son valores orientativos:
            dependen del contrato de cada token y de cada exchange. Euros calculados con el ETH a 1.432 euros.
          </p>

          <div className="gbc-body" style={{ marginTop: 26 }}>
            <p>
              Fíjate en lo que dice la tabla: la misma operación cuesta <strong>treinta veces más</strong> con la
              red llena que con la red vacía. Hoy está vacía: el 28 de diciembre de 2026, el gas llevaba horas en torno
              a <strong>0,1 gwei</strong>, y enviar ETH costaba menos de un céntimo. Por eso en Ethereum importa cuándo operas, y por eso existen las{" "}
              <Termino slug="capa-2">capas 2</Termino> que verás más abajo.
            </p>
            <p>
              Un detalle más. Desde agosto de 2021, una parte de cada comisión no la cobra nadie: se destruye.
              Con la red muy usada se destruye más ETH del que se crea, y la cantidad total baja. Con poca
              actividad, como ahora, ocurre lo contrario. <strong>A diferencia de Bitcoin, ETH no tiene un tope máximo de monedas.</strong>
            </p>
          </div>
      </GuiaSeccion>

      {/* ── 4 · Staking ── */}
      <GuiaSeccion
        id="staking"
        n={4}
        color="menta"
        rotulo="Quién mantiene la red"
        titulo="Del minado al staking: cómo se protege Ethereum"
        enUnaLinea="Desde The Merge, en septiembre de 2022, la red la protegen validadores que dejan ETH como fianza; lo que rinde se cobra en ETH, que sube y baja."
      >
          <div className="gbc-body">
            <p>
              Hasta 2022, Ethereum se validaba con minería, la misma{" "}
              <Termino slug="prueba-de-trabajo">prueba de trabajo</Termino> de Bitcoin: ordenadores gastando
              electricidad para ganarse el derecho a escribir el siguiente bloque. El 15 de septiembre de 2022, en
              una actualización llamada <strong>The Merge</strong>, la red cambió de sistema sin detenerse.
            </p>
            <p>
              Desde entonces usa la <Termino slug="prueba-de-participacion">prueba de participación</Termino>. <strong>En
              lugar de electricidad, se arriesga dinero</strong>: un <Termino slug="validador">validador</Termino> bloquea
              ETH como fianza y, a cambio, cobra por proponer y comprobar bloques. Si hace trampas, la red le
              quita parte de esa fianza. Según la Fundación Ethereum, el cambio redujo el consumo de energía de
              la red en torno a un 99,95 %.
            </p>
            <p>
              Montar un validador propio pide 32 ETH y un ordenador encendido siempre. Para el resto existe el{" "}
              <Termino slug="staking">staking</Termino> <Termino slug="delegacion">delegado</Termino>: dejas tu ETH a un servicio que lo junta con el
              de otros y reparte lo que gana, quedándose una comisión.
            </p>
          </div>
          <div className="gbc-tabla-caja">
            <table className="gbc-tabla">
              <thead><tr><th>El staking de Ethereum</th><th>28 de diciembre de 2026</th></tr></thead>
              <tbody>
                <tr><td><strong>ETH en staking</strong></td><td>44,4 millones, el 36 % de todo el que existe</td></tr>
                <tr><td><strong>Lo que rinde</strong></td><td>Alrededor de un 2,4 % al año, en ETH y antes de la comisión del servicio</td></tr>
                <tr><td><strong>Espera para entrar</strong></td><td>Casi 2 días</td></tr>
                <tr><td><strong>Espera para salir</strong></td><td>21 días en la cola, y unos 5 más hasta cobrar</td></tr>
              </tbody>
            </table>
          </div>
          <GuiaCaptura archivo="/capturas/ethereum/cola-validadores.webp">
            La cola de los validadores. «Exit Queue» es la gente que espera para sacar su ETH: más de un millón de
            monedas por delante.
          </GuiaCaptura>
          <GuiaNota color="coral">
            <div className="gbc-nota-titulo">El staking no es una cuenta de ahorro</div>
            <div className="gbc-nota-cuerpo">
              <p>Lo que rinde se paga en ETH, y el ETH sube y baja. Un 2,4 % anual en ETH no compensa una caída
              como la del último año, del 48 %. Además, retirar puede tardar semanas cuando mucha gente quiere salir a la vez. Y si
              haces staking a través de un intermediario, dependes de que ese intermediario no falle.</p>
            </div>
          </GuiaNota>
      </GuiaSeccion>

      {/* ── Anuncio de media guía ── */}
      <GuiaAnuncio producto="portfolio" variante="compacto" estado={d.estado} />

      {/* ── 5 · Capas 2 ── */}
      <GuiaSeccion
        id="capas-2"
        n={5}
        color="cielo"
        rotulo="Por qué hay tantas redes"
        titulo="Qué son las capas 2 de Ethereum y por qué existen"
        enUnaLinea="Una capa 2 procesa miles de operaciones fuera y apunta en Ethereum solo el resultado: operar cuesta céntimos o menos y la seguridad la sigue poniendo Ethereum."
      >
          <div className="gbc-body">
            <p>
              Ethereum procesa unas 19 operaciones por segundo. Cuando mucha gente quiere usarlo a la vez, no
              cabe todo el mundo y las comisiones se disparan. La solución que eligió la red no fue hacerse más
              grande, sino dejar que otras redes trabajen por encima de ella.
            </p>
            <p>
              Una <strong>capa 2</strong> es una red aparte que agrupa miles de operaciones, las procesa fuera y
              apunta en Ethereum solo el resultado. <Link href="/guias/arbitrum">Arbitrum</Link>, Optimism, Base o <Link href="/guias/starknet">Starknet</Link> son capas 2. En
              Arbitrum o Base, una operación normal cuesta menos de un céntimo de dólar, y <strong>la seguridad de fondo la sigue poniendo Ethereum</strong>.
            </p>
            <p>
              Casi todas las actualizaciones recientes van en esa dirección: abaratar el espacio que las capas 2
              alquilan a Ethereum.
            </p>
          </div>

          <ol className="eth-hitos">
            {HITOS.map((h) => (
              <li key={h.nombre}>
                <span className="eth-hito-fecha">{h.fecha}</span>
                <span className="eth-hito-cuerpo"><strong>{h.nombre}</strong>{h.que}</span>
              </li>
            ))}
          </ol>
          <p className="gbc-fuente">
            Fechas de activación en la red principal, según ethereum.org. Operaciones por segundo: Blockchair. Coste en
            las capas 2: growthepie. Leído el 28 de diciembre de 2026.
          </p>
          <GuiaCaptura archivo="/capturas/ethereum/comisiones-capas-2.webp">
            Lo que cuesta una operación normal, en dólares: 0,0010 en Base y 0,0106 en la red principal de Ethereum.
          </GuiaCaptura>
          <div className="gbc-body" style={{ marginTop: 24 }}>
            <h3 className="gbc-sub">Glamsterdam, la próxima actualización</h3>
            <p>
              Quiere que quepan más operaciones en la propia red, procesando varias a la vez. Ya funciona en redes de
              prueba. Los desarrolladores apuntan al <strong>26 de enero de 2027</strong>, sin confirmar, y la fecha ya se
              ha retrasado antes. No tendrás que cambiar tu ETH por otro: si alguien te lo pide, es una estafa.
            </p>
          </div>
          <GuiaCaptura archivo="/capturas/ethereum/glamsterdam-ethereum-org.webp">
            La ficha de Glamsterdam en ethereum.org: en pruebas y con fecha prevista, «not yet confirmed».
          </GuiaCaptura>
      </GuiaSeccion>

      {/* ── 6 · Ethereum y Bitcoin ── */}
      <GuiaSeccion
        id="bitcoin"
        n={6}
        color="lila"
        rotulo="La comparación de siempre"
        titulo="Diferencias entre Ethereum y Bitcoin"
        enUnaLinea="Bitcoin quiere ser dinero escaso que apenas cambia; Ethereum, una plataforma donde se construye y que se actualiza a menudo."
      >
          <div className="gbc-body">
            <p>
              No compiten por lo mismo. Bitcoin quiere ser dinero escaso y difícil de cambiar. Ethereum quiere
              ser una plataforma donde se construyen cosas, y por eso cambia a menudo.
            </p>
          </div>
          <div className="gbc-tabla-caja">
            <table className="gbc-tabla">
              <thead><tr><th></th><th>Bitcoin</th><th>Ethereum</th></tr></thead>
              <tbody>
                <tr><td><strong>Para qué nació</strong></td><td>Dinero sin banco central</td><td>Ejecutar programas sin intermediarios</td></tr>
                <tr><td><strong>Cómo se valida</strong></td><td>Minería (prueba de trabajo)</td><td>Staking (prueba de participación)</td></tr>
                <tr><td><strong>Cuántas monedas habrá</strong></td><td>21 millones, ni una más</td><td><strong>Sin tope</strong>; parte de las comisiones se destruye</td></tr>
                <tr><td><strong>Un bloque nuevo</strong></td><td>Cada 10 minutos, de media</td><td>Cada 12 segundos</td></tr>
                <tr><td><strong>Con qué frecuencia cambia</strong></td><td>Muy poco, a propósito</td><td>Una o dos actualizaciones grandes al año</td></tr>
                <tr><td><strong>Vale en total</strong></td><td>903.801 millones de euros</td><td>175.201 millones de euros</td></tr>
              </tbody>
            </table>
          </div>
          <p className="gbc-fuente">Capitalización: CoinGecko, 28 de diciembre de 2026.</p>
          <div className="gbc-body" style={{ marginTop: 24 }}>
            <p>
              ¿Puede Ethereum superar a Bitcoin? Hoy tendría que multiplicar su valor por más de cinco con Bitcoin
              quieto. No ha ocurrido nunca, y nadie puede decir si ocurrirá.
            </p>
          </div>
      </GuiaSeccion>

      {/* ── 7 · Errores ── */}
      <GuiaSeccion
        id="errores"
        n={7}
        color="coral"
        rotulo="El error típico"
        titulo="Los tres errores que más dinero cuestan en Ethereum"
        enUnaLinea="Comprueba la red antes de enviar, deja siempre algo de ETH para el gas y no des permisos sin límite."
      >
          <div className="gbc-body">
            <p>Ninguno tiene que ver con el precio. Los tres ocurren al mover monedas, y los tres se pueden evitar.</p>
          </div>
          <div className="eth-errores">
            <div className="eth-error">
              <span className="eth-error-n">1</span>
              <h3>Enviar por la red equivocada</h3>
              <p>La misma dirección sirve en Ethereum y en sus capas 2, así que es fácil retirar de un{" "}
              <Termino slug="exchange">exchange</Termino> por una red y esperar el dinero en otra. Antes de
              enviar, comprueba que la red de salida y la de llegada son la misma, y manda primero una cantidad
              pequeña de prueba.</p>
            </div>
            <div className="eth-error">
              <span className="eth-error-n">2</span>
              <h3>Quedarse sin ETH para el gas</h3>
              <p>Las comisiones se pagan siempre en ETH, también cuando lo que mueves es otra moneda. Quien
              tiene 500 USDC en su <Termino slug="wallet">cartera</Termino> y cero ETH no puede moverlos. Deja
              siempre un poco de ETH para pagar la salida.</p>
            </div>
            <div className="eth-error">
              <span className="eth-error-n">3</span>
              <h3>Dar permisos sin límite</h3>
              <p>Para usar una aplicación, primero le das permiso para mover tus tokens. Muchas piden permiso
              ilimitado, y ese permiso sigue vivo cuando ya no la usas. Si la aplicación resulta ser una estafa
              o la atacan, pueden vaciarte esa moneda. Es lo que explica la ficha de la{" "}
              <Termino slug="aprobacion-de-token">aprobación de tokens</Termino>.</p>
            </div>
          </div>
      </GuiaSeccion>

      {/* ── 8 · Hacienda ── */}
      <GuiaSeccion
        id="hacienda"
        n={8}
        color="amarillo"
        rotulo="Desde España"
        titulo="Ethereum y Hacienda: lo que cambia si declaras en España"
        enUnaLinea="Guardar ETH no tributa; cambiarlo por otra moneda y cobrar lo que rinde el staking, sí."
      >
          <div className="gbc-body">
            <p>
              Tener ETH guardado no tributa. Lo que cuenta es lo que haces con él, y en Ethereum se hacen dos
              cosas que mucha gente no sabe que tributan:
            </p>
            <ul>
              <li><strong>Cambiar ETH por otra moneda es una venta.</strong> Aunque no pases por euros, Hacienda lo trata como una permuta: calculas lo que has ganado o perdido en ese momento.</li>
              <li><strong>Lo que rinde el staking se declara al recibirlo.</strong> Según el criterio de la Dirección General de Tributos (consulta V1766-22), es un rendimiento del capital mobiliario, valorado en euros el día que lo cobras.</li>
            </ul>
            <p>
              El detalle, con los tramos y el método de cálculo, está en la guía de{" "}
              <Link href="/guias/fiscalidad-cripto-espana"> fiscalidad de las criptomonedas en España</Link>.
            </p>
          </div>
      </GuiaSeccion>

      {/* ── 9 · Riesgos ── */}
      <GuiaSeccion
        id="riesgos"
        n={9}
        color="coral"
        rotulo="Lo que puede salir mal"
        titulo="Los riesgos de Ethereum"
        enUnaLinea="ETH ha caído más de un 70 % desde máximos más de una vez, y los fallos de código están en las aplicaciones que corren encima, no en la red."
      >
          <div className="gbc-body">
            <ul>
              <li><strong>El precio.</strong> ETH ha caído más de un 70 % desde máximos en más de una ocasión. Hoy está un 66 % por debajo del suyo. Esa <Termino slug="volatilidad">volatilidad</Termino> es lo normal en este activo.</li>
              <li><strong>La competencia.</strong> Redes más rápidas y baratas le disputan las aplicaciones, y sus propias capas 2 se quedan con comisiones que antes cobraba Ethereum.</li>
              <li><strong>La complejidad.</strong> Entre capas 2, <Termino slug="bridge">puentes</Termino> y permisos, es fácil equivocarse. Los tres errores de arriba salen de ahí.</li>
              <li><strong>La concentración del staking.</strong> Una parte grande del ETH en staking pasa por unos pocos servicios. Si uno falla, afecta a muchos a la vez.</li>
              <li><strong>Los fallos de código.</strong> <strong>Ethereum como red no ha sido vulnerada, pero las aplicaciones que corren encima sí</strong>, y con frecuencia.</li>
            </ul>
          </div>
          <DisclaimerRiesgo variante="general" />
      </GuiaSeccion>

      {/* ── 10 · Preguntas ── */}
      <GuiaSeccion
        id="preguntas"
        n={10}
        color="cielo"
        rotulo="Dudas sueltas"
        titulo="Preguntas frecuentes sobre Ethereum"
      >
          <div className="gbc-body eth-preguntas">
            <h3>¿Ethereum es una buena inversión?</h3>
            <p>Nadie puede asegurarlo. A favor tiene su uso: es la red con más dinero depositado en aplicaciones. En contra, que ha perdido un 48 % en un año y que cobra muy poco por operación, así que apenas destruye ETH. No pongas dinero que vayas a necesitar.</p>
            <h3>¿Puede Ethereum llegar a 10.000 euros?</h3>
            <p>Es posible, pero nadie lo sabe. Con las monedas de hoy valdría 1,2 billones de euros, siete veces lo que vale ahora y más que todo Bitcoin a día de hoy. Tendría que entrar muchísimo dinero nuevo.</p>
            <h3>¿Cuánto valdrá Ethereum en 2030?</h3>
            <p>No se puede saber, y las webs que dan una cifra la inventan. Lo que sí se puede seguir es cuánto se usa la red, cuánto cobra y si las aplicaciones se quedan en ella o se van a otras.</p>
            <h3>¿Por qué está bajando Ethereum?</h3>
            <p>No hay una causa única. Todo el mercado ha caído este año, y los fondos cotizados de ether de Estados Unidos encadenaron semanas de salidas de dinero entre septiembre y diciembre de 2026, según la prensa. Además, con el gas tan barato la red quema menos ETH.</p>
            <h3>¿Se puede minar Ethereum?</h3>
            <p>No. La minería se acabó el 15 de septiembre de 2022. Quien te ofrezca «minar ETH» desde el móvil te engaña. Sí se mina <Link href="/guias/ethereum-classic">Ethereum Classic</Link>, que es otra moneda.</p>
            <h3>¿Qué es mejor, Solana o Ethereum?</h3>
            <p>Depende de para qué. <Link href="/guias/solana">Solana</Link> confirma antes y lo hace todo en una sola red. Ethereum tiene ocho veces más dinero depositado en sus aplicaciones y no ha sufrido paradas totales como las de Solana, pero reparte la actividad entre muchas capas 2.</p>
            <h3>¿Dónde comprar Ethereum en España?</h3>
            <p>En un exchange con licencia MiCA, como Kraken, Bitvavo o Bit2Me. Los tres tienen ETH en euros. Binance ya no da servicio normal en España. Antes de elegir, compara lo que cobran por comprar y por sacar las monedas a tu cartera.</p>
            <h3>¿Hay un ETF de Ethereum en España?</h3>
            <p>No como los de Estados Unidos, que no se venden a particulares europeos. Aquí existen los <Termino slug="etp">ETP</Termino>, productos de bolsa que siguen el precio del ether. Con ellos no tienes ETH: no puedes enviarlo ni usarlo.</p>
          </div>
      </GuiaSeccion>

      {/* ── Anuncio final: tras el contenido y antes del quiz ── */}
      <GuiaAnuncio producto="cursos" estado={d.estado} />

      {/* ── QUIZ ── */}
      <section id="quiz" className="gbc-section">
        <div className="gbc-gc">
          <h2 className="sr-only">Comprueba lo que sabes de Ethereum</h2>
          {d.isRegistered ? <GuideEthereumQuiz /> : <GuideQuizCuenta slug={SLUG} />}
        </div>
      </section>

      <GuiaFinal slug={SLUG}>
        <GuideInteractions {...d.interacciones} />
      </GuiaFinal>

      <Footer />
    </div>
  );
}
