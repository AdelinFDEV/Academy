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
import GuideArbitrumCaminos from "./GuideArbitrumCaminos";
import GuideArbitrumQuiz from "./GuideArbitrumQuiz";
import "./arbitrum.css";

/**
 * Guía «Qué es Arbitrum» (27-12-2026). Consulta objetivo: «qué es arbitrum».
 *
 * Lo que tiene y las demás no: el comparador de caminos para entrar y salir con
 * costes leídos en la cadena, la espera real del puente oficial (medida, no
 * copiada), lo que ARB no da, y las dos veces de 2026 en que el Consejo de
 * Seguridad movió fondos sin la firma de su dueño, con su devolución.
 *
 * LO QUE CADUCA, y de dónde sale cada cifra (todo leído el 27-12-2026; el
 * detalle, en informes/guia-arbitrum-hoja-de-datos.md):
 *  · Precio, puesto, máximo y circulación: CoinGecko.
 *  · Valor asegurado, etapa, plazos y fianza: ETHBEAT (antes L2BEAT).
 *  · Dinero en aplicaciones, stablecoins, comisiones y puente de Hyperliquid:
 *    DefiLlama.
 *  · Comisiones por operación, espera del puente, tesoro de la DAO y salida de
 *    los fondos congelados: lectura propia de Arbitrum One y de Ethereum.
 *  · Congelaciones, PGA, Nova y Stylus: foro y documentación oficiales.
 *  · Retiradas: tabla de Kraken y API de Bitvavo.
 * Al revisarla se cambian también las constantes de GuideArbitrumCaminos y el
 * quiz. Los desbloqueos de ARB terminan en marzo de 2027: ese apartado caduca.
 */
export const metadata = metadatosGuia("arbitrum", {
  alternates: { canonical: "/guias/arbitrum" },
  title: "Qué es Arbitrum (ARB) y cómo usar su red",
  description:
    "Qué es Arbitrum, la capa 2 de Ethereum: para qué sirve ARB, quién puede congelar fondos y cómo entrar y salir, con los siete días del puente oficial.",
  openGraph: {
    title: "Qué es Arbitrum (ARB) y cómo entrar y salir de su red sin equivocarte",
    description:
      "Lo que ARB da y lo que no, quién manda en la red, qué fondos ha congelado en 2026 y cuánto cuesta cada camino de ida y vuelta. Con comparador y quiz.",
    type: "article",
  },
});

const SLUG = "arbitrum";

const SECCIONES = [
  { id: "que-es", label: "Qué es" },
  { id: "como-funciona", label: "Cómo funciona" },
  { id: "usos", label: "Para qué se usa" },
  { id: "familia", label: "One, Nova y Stylus" },
  { id: "token", label: "El token ARB" },
  { id: "consejo", label: "Quién manda" },
  { id: "mover", label: "Entrar y salir" },
  { id: "espana", label: "Desde España" },
  { id: "riesgos", label: "Riesgos" },
  { id: "preguntas", label: "Preguntas" },
  { id: "quiz", label: "Quiz" },
];

/** DefiLlama, 27-12-2026, solo lo que cada una guarda en Arbitrum. `ancho`: cifra / 367,4 × 100. */
const APLICACIONES = [
  { nombre: "Aave V3", que: "Préstamos", cifra: "367 M$", ancho: 100 },
  { nombre: "Spark", que: "Ahorro en stablecoins", cifra: "326 M$", ancho: 88.7 },
  { nombre: "Morpho", que: "Préstamos", cifra: "156 M$", ancho: 42.3 },
  { nombre: "GMX", que: "Contratos perpetuos", cifra: "143 M$", ancho: 38.9 },
  { nombre: "Fluid", que: "Préstamos", cifra: "132 M$", ancho: 36 },
];

/** Reparto inicial, documentación oficial. `ancho`: cifra / 3.528 × 100. */
const REPARTO = [
  { nombre: "Tesoro de la DAO", cifra: "3.528 M", ancho: 100 },
  { nombre: "Equipo y colaboradores", cifra: "2.694 M", ancho: 76.4 },
  { nombre: "Inversores", cifra: "1.753 M", ancho: 49.7 },
  { nombre: "Usuarios, por airdrop", cifra: "1.162 M", ancho: 32.9 },
  { nombre: "Fundación Arbitrum", cifra: "750 M", ancho: 21.3 },
  { nombre: "Otras DAO", cifra: "113 M", ancho: 3.2 },
];

const ACTUACIONES = [
  { fecha: "21 de abril", que: "Congela 30.765 ETH", detalle: "Eran del atacante de Kelp DAO. El 15 de junio, tras una votación, salieron hacia Aave." },
  { fecha: "24 de mayo", que: "Tapa un fallo", detalle: "Estaba en el contrato que ejecuta las votaciones. Según el aviso oficial, no hubo fondos en riesgo." },
  { fecha: "2 de octubre", que: "Pausa Stylus", detalle: "No se activan programas nuevos de ese tipo. Los que ya funcionaban siguen." },
  { fecha: "30 de octubre", que: "Congela 8.425 ETH y 74,5 M de ARB", detalle: "Venían del robo a Binance. El 21 de diciembre los ARB volvieron a su cartera de recuperación." },
];

const ERRORES = [
  { titulo: "Elegir la red que no toca", texto: "Tu dirección 0x es la misma en Ethereum y en Arbitrum, así que nada te avisa. Mira la red en el exchange y en tu cartera antes de firmar." },
  { titulo: "Llegar sin ETH", texto: "Con USDC o ARB, pero sin ETH, puedes recibir y no puedes enviar. Lleva siempre unos euros en ETH." },
  { titulo: "Confundir USDC con USDC.e", texto: "Son dos monedas con dos contratos. Algunos exchanges solo abonan la nativa, la que se llama USDC a secas." },
  { titulo: "Olvidar el último clic", texto: "En el puente oficial, al acabar la espera hay que pulsar «Claim». Si no lo haces, el dinero se queda esperando." },
];

export default async function ArbitrumPage() {
  const d = await datosDeGuia(SLUG);

  return (
    <div className="gbc-wrap">
      <GuideBreadcrumbJsonLd slug={SLUG} />
      <SiteNav {...d.nav} />

      <header className="gbc-hero">
        <h1 className="gbc-hero-title">
          Qué es Arbitrum (ARB), la red rápida sobre Ethereum,<br />
          <span className="gbc-hero-gold">y cómo entrar y salir sin equivocarte</span>
        </h1>
        <p className="gbc-respuesta">
          <strong>Arbitrum es una capa 2: una red que hace las operaciones fuera de Ethereum y las deja apuntadas en
          ella.</strong> Un envío cuesta menos de una décima de céntimo y se confirma casi al instante. Las comisiones
          se pagan en ETH, no en ARB: el token ARB solo sirve para votar. Volver a Ethereum por el puente oficial tarda
          unos siete días.
        </p>
        <p className="gbc-revisado">Revisada el <strong>27 de diciembre de 2026</strong> · Datos leídos ese día en la propia red, ETHBEAT, DefiLlama y CoinGecko</p>
      </header>

      <GuiaIndice slug={SLUG} secciones={SECCIONES} />

      {/* ── 1 ── */}
      <GuiaSeccion
        id="que-es"
        n={1}
        color="cielo"
        rotulo="Lo básico"
        titulo="Qué es Arbitrum y quién está detrás"
        enUnaLinea="Arbitrum es una capa 2 de Ethereum creada por Offchain Labs y abierta al público en 2021; su token, ARB, llegó en 2023 y vale un 95,6 % menos que en su máximo."
      >
        <div className="gbc-body">
          <p>
            Arbitrum es una <Termino slug="capa-2">capa 2</Termino> de{" "}
            <Link href="/guias/ethereum">Ethereum</Link>. Piensa en Ethereum como un notario: muy fiable, pero lento y a
            veces caro. Arbitrum es la oficina de al lado. Atiende a la gente deprisa y le lleva al notario un paquete
            con todo lo hecho, para que quede registrado.
          </p>
          <p>
            La creó Offchain Labs, la empresa de tres investigadores salidos de la Universidad de Princeton: Ed Felten,
            Steven Goldfeder y Harry Kalodner. La red abrió al público el 31 de agosto de 2021. El token ARB llegó
            después, el 23 de marzo de 2023, repartido en parte entre sus usuarios con un{" "}
            <Termino slug="airdrop">airdrop</Termino>.
          </p>
          <p>
            Cuando alguien dice «Arbitrum» a secas habla de <strong>Arbitrum One</strong>, la <Termino slug="mainnet">red principal</Termino>. Usa las
            mismas <Termino slug="wallet">carteras</Termino> y las mismas direcciones 0x que Ethereum, porque ejecuta
            sus mismos programas: es compatible con la <Termino slug="evm">EVM</Termino>.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Arbitrum en cifras</th><th>27 de diciembre de 2026</th></tr></thead>
            <tbody>
              <tr><td><strong>Precio de 1 ARB</strong></td><td>0,096 euros (0,103 dólares)</td></tr>
              <tr><td><strong><Termino slug="market-cap">Capitalización</Termino></strong></td><td>Unos 694 millones de euros, puesto 72</td></tr>
              <tr><td><strong><Termino slug="ath">Máximo histórico</Termino></strong></td><td>2,18 euros, el 12 de enero de 2024: hoy está <strong>un 95,6 %</strong> por debajo</td></tr>
              <tr><td><strong>Valor que guarda la red</strong></td><td>7.180 millones de dólares</td></tr>
              <tr><td><strong>De ellos, en aplicaciones</strong></td><td>1.103 millones de dólares</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">
          Precio, capitalización y máximo: CoinGecko. Valor que guarda la red: ETHBEAT, la web que hasta noviembre de
          2026 se llamaba L2BEAT. En aplicaciones: DefiLlama. Apertura de la red: prensa, 31 de agosto de 2021.
        </p>
      </GuiaSeccion>

      {/* ── 2 ── */}
      <GuiaSeccion
        id="como-funciona"
        n={2}
        color="lila"
        rotulo="Por dentro"
        titulo="Cómo funciona Arbitrum: se da por bueno, salvo que alguien demuestre lo contrario"
        enUnaLinea="Una sola máquina ordena las operaciones, Ethereum guarda los datos y cualquiera puede denunciar una trampa durante unos 6 días y 9 horas."
      >
        <div className="gbc-body">
          <p>
            Técnicamente es un <Termino slug="rollup">rollup</Termino> optimista. «Optimista» quiere decir que el
            resultado se da por bueno sin comprobarlo, pero queda un plazo para que cualquiera demuestre que es falso.
            Tu operación sigue tres pasos:
          </p>
        </div>
        <PanelDatos color="cielo" rotulo="El viaje de una operación" titulo="Ordenar, guardar y vigilar">
          <ol className="arb-pasos gbc-pasteles">
            <li>
              <span className="arb-paso-n" aria-hidden="true">1</span>
              <h3>Se ordena</h3>
              <p>El <Termino slug="secuenciador">secuenciador</Termino>, una sola máquina, la recibe y la coloca en un bloque. Sale uno cada cuarto de segundo.</p>
            </li>
            <li>
              <span className="arb-paso-n" aria-hidden="true">2</span>
              <h3>Se guarda</h3>
              <p>Los datos se publican en Ethereum en paquetes. Con ellos, cualquiera puede rehacer las cuentas.</p>
            </li>
            <li>
              <span className="arb-paso-n" aria-hidden="true">3</span>
              <h3>Se vigila</h3>
              <p>Alguien publica el resultado con una fianza de 3.600 ETH. Si miente y otro lo prueba, la pierde.</p>
            </li>
          </ol>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <h3 className="gbc-sub">Quién puede denunciar: el sistema BoLD</h3>
          <p>
            Las reglas de esa denuncia se llaman BoLD. Antes solo podía denunciar una lista cerrada; ahora puede hacerlo
            cualquiera, y <strong>basta un solo vigilante honrado para tumbar un resultado falso</strong>. BoLD también
            pone un tope al tiempo que dura una disputa, para que nadie la alargue a propósito.
          </p>
          <h3 className="gbc-sub">El punto débil: quién ordena</h3>
          <p>
            El secuenciador lo mantiene la Fundación Arbitrum y es único. No puede gastar tu dinero, pero sí retrasarte.
            Si te ignorase, puedes enviar la operación a través de Ethereum y entrará en un día como mucho.
          </p>
          <p>
            Desde el 23 de septiembre de 2026, quien quiere pasar antes añade una propina. Este sistema, llamado PGA,
            sustituyó a Timeboost, una subasta que vendía el carril rápido por minutos. Sin propina también entras.
          </p>
          <h3 className="gbc-sub">Lo que cuesta de verdad</h3>
          <p>
            El <Termino slug="gas">gas</Termino> de Arbitrum se paga en ETH. Leímos 138 operaciones de los bloques del
            último día. Enviar ETH costaba 0,06 céntimos de euro, y la operación mediana, 0,18. La diferencia con
            Ethereum hoy es pequeña, porque allí un envío ronda los 0,3 céntimos. Se nota cuando Ethereum se llena: a
            20 gwei, ese mismo envío cuesta unos 62 céntimos.
          </p>
        </div>
        <p className="gbc-fuente">
          Fianza, plazos y secuenciador: ETHBEAT y documentación oficial. Cambio a PGA: foro oficial. Plazo de 6 días y
          9 horas y comisiones: lectura propia de Ethereum y Arbitrum One, 27 de diciembre de 2026. El gwei es la unidad
          en que se mide el precio del gas.
        </p>
      </GuiaSeccion>

      {/* ── 3 ── */}
      <GuiaSeccion
        id="usos"
        n={3}
        color="menta"
        rotulo="Lo que hay de verdad"
        titulo="Para qué se usa Arbitrum hoy: préstamos, dólares digitales y derivados"
        enUnaLinea="Arbitrum guarda 1.103 millones de dólares en aplicaciones, sobre todo de préstamos, pero hace un año guardaba 2.814 y Hyperliquid se ha ido casi del todo."
      >
        <div className="gbc-body">
          <p>
            Arbitrum se usa sobre todo para <Termino slug="defi">finanzas descentralizadas</Termino>: prestar, pedir
            prestado y operar con derivados. Por dinero depositado es la séptima red del mundo y la segunda capa 2,
            detrás de Base. Estas son sus cinco aplicaciones más grandes, sin contar exchanges ni puentes:
          </p>
        </div>
        <PanelDatos color="amarillo" rotulo="Dinero depositado, 27 de diciembre de 2026" titulo="Cuatro de las cinco viven de prestar o guardar dólares">
          <ul className="arb-barras gbc-pasteles">
            {APLICACIONES.map((a) => (
              <li key={a.nombre}>
                <span className="arb-barra-nombre">{a.nombre}<small>{a.que}</small></span>
                <span className="arb-barra" aria-hidden="true"><i style={{ width: `${a.ancho}%` }} /></span>
                <strong>{a.cifra}</strong>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <h3 className="gbc-sub">Hyperliquid ya no pasa por aquí</h3>
          <p>
            Durante años, Arbitrum fue la puerta de <Link href="/guias/hyperliquid">Hyperliquid</Link>, el mayor
            mercado de <Termino slug="contrato-perpetuo">contratos perpetuos</Termino> en cadena: para operar allí
            había que depositar USDC desde Arbitrum. En septiembre de 2025 ese puente guardaba 6.005 millones de
            dólares. <strong>Hoy guarda 79.</strong> Hyperliquid recibe ahora el USDC directamente, y su documentación
            da el puente antiguo por retirado.
          </p>
          <p>
            Se nota en toda la red. Las <Termino slug="stablecoin">stablecoins</Termino> en Arbitrum han pasado de unos
            8.300 millones de dólares a unos 3.000 en un año.
          </p>
          <h3 className="gbc-sub">Robinhood se quedó la tecnología y montó su red</h3>
          <p>
            El bróker Robinhood empezó en 2025 vendiendo acciones{" "}
            <Termino slug="tokenizacion">tokenizadas</Termino> a europeos sobre Arbitrum One. El 1 de julio de 2026
            abrió Robinhood Chain, una red propia hecha con el mismo código. Ya guarda 1.021 millones en aplicaciones,
            casi lo mismo que Arbitrum. A cambio de usar la tecnología, paga una parte de sus beneficios a la
            comunidad de Arbitrum.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/arbitrum/ethbeat-arbitrum-one.webp">
          La ficha de Arbitrum One en ETHBEAT el 27 de diciembre de 2026: 7.180 millones de dólares, etapa 1 y ETH como
          moneda del gas. El trozo rojo de la rueda es la falta de margen para salir ante un cambio de urgencia.
        </GuiaCaptura>
        <p className="gbc-fuente">
          Aplicaciones, stablecoins y puente de Hyperliquid: DefiLlama, 27 de diciembre de 2026. Robinhood Chain: blog
          de Arbitrum, 1 de julio de 2026, y DefiLlama.
        </p>
      </GuiaSeccion>

      {/* ── 4 ── */}
      <GuiaSeccion
        id="familia"
        n={4}
        color="amarillo"
        rotulo="Los nombres que se mezclan"
        titulo="Arbitrum One, Nova, Orbit y Stylus: qué es cada cosa"
        enUnaLinea="Para usar Arbitrum elige siempre Arbitrum One: Nova está en retirada, Orbit es para quien monta redes y Stylus, para programadores."
      >
        <div className="gbc-body">
          <p>
            Al retirar fondos o al leer sobre el proyecto verás cuatro nombres. <strong>El único que te hace falta es
            Arbitrum One.</strong>
          </p>
        </div>
        <PanelDatos color="lila" rotulo="La familia" titulo="Cuatro nombres, cuatro cosas distintas">
          <ul className="arb-familia gbc-pasteles">
            <li>
              <h3>Arbitrum One</h3>
              <small>La red principal</small>
              <p>Donde están las aplicaciones y el dinero. Su número de red en MetaMask es el 42161.</p>
            </li>
            <li>
              <h3>Arbitrum Nova</h3>
              <small>En retirada</small>
              <p>Una red pensada para juegos que casi nadie usa. Desde septiembre de 2026 funciona al mínimo. No envíes nada allí.</p>
            </li>
            <li>
              <h3>Orbit</h3>
              <small>Para montar redes</small>
              <p>El código para crear una red propia. Hay más de 30, según Arbitrum. Devuelven el 10 % de su beneficio.</p>
            </li>
            <li>
              <h3>Stylus</h3>
              <small>Para programar</small>
              <p>Permite escribir <Termino slug="smart-contract">contratos</Termino> en lenguajes como Rust. Los nuevos están en pausa desde el 2 de octubre.</p>
            </li>
          </ul>
        </PanelDatos>
        <GuiaCaptura archivo="/capturas/arbitrum/stylus-en-pausa.webp">
          El aviso oficial: no se activan contratos nuevos de Stylus. Los fallos encontrados podían frenar la red, pero
          no ponían en riesgo el dinero de los usuarios. La pausa seguía el 27 de diciembre de 2026.
        </GuiaCaptura>
        <p className="gbc-fuente">Nova: foro oficial, octubre de 2026. Orbit y Stylus: documentación y blog oficiales.</p>
      </GuiaSeccion>

      {/* ── Anuncio de media guía ── */}
      <GuiaAnuncio producto="portfolio" variante="compacto" estado={d.estado} />

      {/* ── 5 ── */}
      <GuiaSeccion
        id="token"
        n={5}
        color="cielo"
        rotulo="La moneda"
        titulo="Para qué sirve el token ARB, y lo que no te da"
        enUnaLinea="ARB da voto y nada más: ni paga las comisiones, ni reparte ingresos, ni tiene staking en la red, y aún quedan tres desbloqueos hasta marzo de 2027."
      >
        <div className="gbc-body">
          <p>
            ARB es un <Termino slug="token-de-gobernanza">token de gobernanza</Termino>. Con él se vota, o se cede el
            voto a otro, en la <Termino slug="dao">DAO</Termino> de Arbitrum: el grupo que decide sobre los cambios de
            la red y sobre su tesoro. Eso es todo lo que da.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>¿Tener ARB te da…?</th><th>A 27 de diciembre de 2026</th></tr></thead>
            <tbody>
              <tr><td><strong>Voto en la DAO</strong></td><td><strong>Sí.</strong> Un ARB, un voto</td></tr>
              <tr><td><strong>Pagar las comisiones</strong></td><td>No. Se pagan en ETH</td></tr>
              <tr><td><strong>Parte de los ingresos</strong></td><td>No. Van al tesoro de la DAO</td></tr>
              <tr><td><strong><Termino slug="staking">Staking</Termino></strong></td><td>No en la red. Se votó estudiarlo en 2024 y no hemos encontrado que esté en marcha</td></tr>
              <tr><td><strong>Descuentos o acceso</strong></td><td>No. Puedes usar Arbitrum toda la vida sin un solo ARB</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Si una plataforma te ofrece un interés por tus ARB, ese dinero lo paga ella o quien los toma prestados. No
            sale de Arbitrum.
          </p>
          <h3 className="gbc-sub">Cuánto ingresa la DAO</h3>
          <p>
            En el primer semestre de 2026 ingresó 6,19 millones de dólares, según el informe sin auditar de la
            Fundación. Suma comisiones, la antigua subasta Timeboost, lo que pagan otras redes y el rendimiento del
            tesoro. <strong>A ese ritmo serían unos 12,4 millones al año, un 1,7 % de lo que vale todo el ARB que
            circula.</strong> Y hoy no se reparte nada.
          </p>
          <h3 className="gbc-sub">Cuántos ARB hay y cuántos faltan por salir</h3>
          <p>
            Se crearon 10.000 millones, y circulan unos 7.205. La DAO puede votar crear hasta un 2 % más al año. Así se
            repartieron:
          </p>
        </div>
        <PanelDatos color="lila" rotulo="Reparto inicial de 10.000 millones" titulo="Equipo e inversores: 44 de cada 100 ARB">
          <ul className="arb-barras gbc-pasteles">
            {REPARTO.map((r) => (
              <li key={r.nombre}>
                <span className="arb-barra-nombre">{r.nombre}</span>
                <span className="arb-barra" aria-hidden="true"><i style={{ width: `${r.ancho}%` }} /></span>
                <strong>{r.cifra}</strong>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Los de equipo e inversores salen poco a poco, en una{" "}
            <Termino slug="liberacion-de-tokens">liberación de tokens</Termino> mensual que acaba en marzo de 2027.
            Quedan tres, de unos 93 millones de ARB cada una. Juntas suman 278 millones, casi un 4 % de la{" "}
            <Termino slug="oferta-circulante">oferta circulante</Termino>. Después seguirá habiendo ARB por salir: el
            tesoro de la DAO guarda 2.458 millones.
          </p>
        </div>
        <p className="gbc-fuente">
          Usos y reparto: documentación oficial. Ingresos: informe de la Fundación Arbitrum del primer semestre de 2026.
          Circulación: CoinGecko. Tesoro: lectura propia de Arbitrum One. Desbloqueos que quedan: cálculo propio,
          (2.694 + 1.753) millones entre 48 meses.
        </p>
      </GuiaSeccion>

      {/* ── 6 ── */}
      <GuiaSeccion
        id="consejo"
        n={6}
        color="lila"
        rotulo="Descentralización a medias"
        titulo="Quién manda en Arbitrum: nueve firmas bastan para congelar fondos"
        enUnaLinea="Nueve de los doce miembros del Consejo de Seguridad pueden cambiar la red al instante, y en 2026 lo usaron dos veces para inmovilizar dinero robado."
      >
        <div className="gbc-body">
          <p>
            En Arbitrum deciden dos órganos. La DAO vota los cambios normales, que tardan semanas en aplicarse. Y para
            las urgencias hay un Consejo de Seguridad: doce miembros elegidos por la DAO que controlan una{" "}
            <Termino slug="multifirma">multifirma</Termino>. <strong>Con nueve firmas cambian los contratos en el
            acto</strong>, sin esperar a nadie. Así lo han usado en 2026:
          </p>
        </div>
        <PanelDatos color="amarillo" rotulo="Actuaciones de urgencia en 2026" titulo="Cuatro intervenciones, dos con dinero de por medio">
          <ol className="arb-linea gbc-pasteles">
            {ACTUACIONES.map((a) => (
              <li key={a.fecha}>
                <small>{a.fecha}</small>
                <h3>{a.que}</h3>
                <p>{a.detalle}</p>
              </li>
            ))}
          </ol>
        </PanelDatos>
        <GuiaCaptura archivo="/capturas/arbitrum/accion-emergencia-binance.webp">
          El aviso oficial del 30 de octubre de 2026. Cuenta el método: cambiaron un contrato de Ethereum, actuaron como
          si fueran el atacante y lo dejaron como estaba. No necesitaron su clave.
        </GuiaCaptura>
        <div className="gbc-body">
          <p>
            En los dos casos el dinero era robado y salió por votación, entre siete y ocho semanas después. Los{" "}
            30.765 ETH del caso Kelp fueron a <Link href="/guias/aave">Aave</Link>, que cargaba con parte del agujero.
            Los de Binance volvieron a la empresa, que ya había cubierto a sus clientes.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/arbitrum/devolucion-fondos-kelp.webp">
          El cierre del caso Kelp en el foro oficial, el 15 de junio de 2026: votación aprobada y 30.765,6 ETH enviados
          a Aave LLC.
        </GuiaCaptura>
        <div className="gbc-body">
          <p>
            Puede parecerte bien o mal, pero conviene saberlo: <strong>quien puede mover el dinero de un ladrón sin su{" "}
            <Termino slug="clave-privada">clave</Termino> puede, técnicamente, mover el de cualquiera</strong>. Lo
            impide que hagan falta nueve firmas, no el código.
          </p>
          <h3 className="gbc-sub">Qué nota le ponen: etapa 1 de 2</h3>
          <p>
            ETHBEAT clasifica las capas 2 en etapas, de la 0 a la 2. Arbitrum está en la 1: podrías sacar tu dinero
            aunque los operadores fueran deshonestos y el Consejo desapareciera. No llega a la 2 por dos motivos. El
            Consejo puede actuar por razones que no son un fallo del código, y los cambios normales dejan 10 días para
            salir, cuando se piden 30. En los urgentes, el margen es cero.
          </p>
        </div>
        <p className="gbc-fuente">
          Intervenciones: foro oficial de Arbitrum. Devolución de los ARB, el 21 de diciembre de 2026: lectura propia de
          la cadena. Etapa, firmas y plazos: ETHBEAT, 27 de diciembre de 2026.
        </p>
      </GuiaSeccion>

      {/* ── 7 ── */}
      <GuiaSeccion
        id="mover"
        n={7}
        color="menta"
        rotulo="Paso a paso"
        titulo="Cómo pasar fondos a Arbitrum y cómo volver"
        enUnaLinea="Para entrar, retira de tu exchange eligiendo Arbitrum One; para salir, envía a un exchange que acepte esa red y te ahorras los siete días."
      >
        <div className="gbc-body">
          <h3 className="gbc-sub">Entrar: lo más simple es no usar ningún puente</h3>
          <ol>
            <li>Abre tu cartera y añade la red <strong>Arbitrum One</strong>, si no la trae.</li>
            <li>En tu <Termino slug="exchange">exchange</Termino>, compra ETH y pulsa retirar.</li>
            <li>Pega tu dirección 0x y, en la lista de redes, elige <strong>Arbitrum One</strong>.</li>
            <li>Envía primero una cantidad pequeña. Cuando la veas llegar, manda el resto.</li>
          </ol>
          <p>
            En Kraken, sacar ETH por Arbitrum cuesta 0,00015 ETH, unos 22 céntimos. Si ya tienes los ETH en Ethereum,
            necesitas un <Termino slug="bridge">puente</Termino>. El oficial los deja en Arbitrum en 15 a 30 minutos.
          </p>
          <h3 className="gbc-sub">Salir: tres caminos, y solo uno tarda una semana</h3>
          <p>
            Si tu destino es vender por euros, envía los ETH <strong>directamente a un exchange que acepte depósitos por
            Arbitrum One</strong>. Cuesta menos de un céntimo y no hay espera. Si los quieres en tu propia cartera, pero
            en Ethereum, hay dos puentes:
          </p>
          <ul>
            <li><strong>El oficial.</strong> No pasa por ninguna empresa intermedia. A cambio, esperas a que venza el plazo para denunciar trampas.</li>
            <li><strong>Uno rápido.</strong> Alguien te adelanta los ETH en Ethereum en menos de un minuto, cobra por ello y espera él. Añades el riesgo de los contratos de ese puente.</li>
          </ul>
        </div>
        <GuiaCaptura archivo="/capturas/arbitrum/documentacion-espera-siete-dias.webp">
          La documentación del puente oficial avisa de una espera mínima de siete días al volver a Ethereum. Los
          resultados que medimos se confirmaron a los 6 días y 9 horas; luego hay que reclamar el dinero a mano.
        </GuiaCaptura>
        <Practica titulo="¿Qué camino te sale mejor?">
          <GuideArbitrumCaminos />
        </Practica>
        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            Con 1.000 euros en ETH y Ethereum como hoy, a 0,1 gwei, volver cuesta menos de un céntimo si vas directo a
            un exchange. Son unos 3 céntimos por el puente oficial y unos 50 por uno rápido. Con Ethereum a 30 gwei cambia
            el orden: el oficial sube a unos 7,37 euros y el rápido a unos 5,13. El último paso, reclamar el dinero,
            se paga en Ethereum.
          </p>
          <p>
            La semana también tiene un precio que no sale en la pantalla. <strong>Si ETH cae un 10 % mientras esperas,
            has perdido 100 euros de esos 1.000</strong> y no podías vender.
          </p>
          <h3 className="gbc-sub">USDC y USDC.e no son lo mismo</h3>
          <p>
            En Arbitrum hay dos USDC. El nativo lo emite Circle, la empresa que lo respalda, y es el que mejor aceptan los
            exchanges. El USDC.e es la versión antigua, un recibo del USDC que se quedó en Ethereum. Del primero hay unos
            1.926 millones; del segundo, 46.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/arbitrum/documentacion-usdc.webp">
          La tabla oficial con las dos direcciones: el USDC nativo empieza por 0xaf88 y el USDC.e, por 0xff97. Compáralas
          con lo que ves en un <Termino slug="explorador-de-bloques">explorador</Termino> antes de enviar.
        </GuiaCaptura>
        <PanelDatos color="coral" rotulo="Antes de firmar" titulo="Cuatro errores que cuestan dinero">
          <ul className="arb-errores gbc-pasteles">
            {ERRORES.map((e) => (
              <li key={e.titulo}><h3>{e.titulo}</h3><p>{e.texto}</p></li>
            ))}
          </ul>
        </PanelDatos>
        <p className="gbc-fuente">
          Pasos, plazos y contratos: documentación oficial del puente. Espera medida en 39 resultados confirmados en
          Ethereum. Costes: tabla de Kraken, lectura propia de ambas redes y cotización del puente rápido Across, puesto
          como ejemplo y no como recomendación. Todo, el 27 de diciembre de 2026.
        </p>
      </GuiaSeccion>

      {/* ── 8 ── */}
      <GuiaSeccion
        id="espana"
        n={8}
        color="amarillo"
        rotulo="Si vives en España"
        titulo="Arbitrum desde España: dónde comprar ARB y qué pide Hacienda"
        enUnaLinea="ARB se compra con euros en Kraken, Bitvavo y Bit2Me; pasar tus propios ETH a Arbitrum no tributa, pero cambiar una moneda por otra sí."
      >
        <div className="gbc-body">
          <p>
            Para usar la red no necesitas ARB, necesitas ETH. Si aun así quieres ARB, lo tenían con euros Kraken, Bitvavo
            y Bit2Me, las tres en el registro europeo de empresas autorizadas bajo <Termino slug="mica">MiCA</Termino>.
            Cambia mucho lo que puedes retirar por Arbitrum:
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th></th><th>Retirar ARB</th><th>Retirar ETH por Arbitrum</th></tr></thead>
            <tbody>
              <tr><td><strong>Kraken</strong></td><td>0,2 ARB, unos 2 céntimos</td><td>Sí, 0,00015 ETH, unos 22 céntimos</td></tr>
              <tr><td><strong>Bitvavo</strong></td><td>3,2 ARB, unos 31 céntimos</td><td>No: solo por Ethereum, 0,00048 ETH, unos 71 céntimos</td></tr>
              <tr><td><strong>Bit2Me</strong></td><td>No hemos encontrado el coste publicado</td><td>Compruébalo en la pantalla de retirada</td></tr>
            </tbody>
          </table>
        </div>
        <GuiaNota color="coral">
          <div className="gbc-nota-titulo">La trampa de retirar solo ARB</div>
          <div className="gbc-nota-cuerpo">
            <p>Si sacas ARB a una cartera nueva, llegan a Arbitrum, pero sin ETH no podrás moverlos.
            Retira también algo de ETH por la misma red. Con un euro tienes para cientos de operaciones.</p>
          </div>
        </GuiaNota>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p><strong>Hacienda</strong> no mira en qué red estás, sino si has cambiado de moneda:</p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Lo que haces</th><th>Lo que ve Hacienda</th></tr></thead>
            <tbody>
              <tr><td><strong>Pasas tus ETH a Arbitrum desde tu exchange</strong></td><td>Nada: siguen siendo tus ETH. Guarda el justificante</td></tr>
              <tr><td><strong>Usas un puente rápido</strong></td><td>No conocemos una consulta que lo trate. Guarda la operación de salida y la de llegada</td></tr>
              <tr><td><strong>Cambias USDC.e por USDC, o ETH por ARB</strong></td><td>Una <Termino slug="permuta">permuta</Termino>: tributa como una venta, aunque la ganancia sea casi cero</td></tr>
              <tr><td><strong>Vendes ARB por euros</strong></td><td><Termino slug="ganancia-patrimonial">Ganancia o pérdida</Termino>, con el método <Termino slug="fifo">FIFO</Termino></td></tr>
              <tr><td><strong>Cobras intereses por prestar</strong></td><td><Termino slug="rendimiento-del-capital-mobiliario">Rendimiento del capital mobiliario</Termino></td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">
          Mercados en euros y retiradas: API de Bitvavo y Bit2Me, API y tabla de Kraken. Autorizaciones: registro de la
          ESMA. Todo, el 27 de diciembre de 2026. El método completo, en la guía de{" "}
          <Link href="/guias/fiscalidad-cripto-espana">fiscalidad de las criptomonedas en España</Link>.
        </p>
      </GuiaSeccion>

      {/* ── 9 ── */}
      <GuiaSeccion
        id="riesgos"
        n={9}
        color="coral"
        rotulo="Lo que puede salir mal"
        titulo="Los riesgos de Arbitrum, con cifras"
        enUnaLinea="El riesgo de la red es que un consejo de doce miembros y una sola máquina pesan mucho; el del token, que la red puede ir bien sin que ARB lo note."
      >
        <div className="gbc-body">
          <ul>
            <li><strong>El precio de ARB.</strong> Cotiza un 95,6 % por debajo de su máximo y un 42,2 % por debajo de hace un año. Es la <Termino slug="volatilidad">volatilidad</Termino> normal en una <Termino slug="altcoin">altcoin</Termino>, no una excepción.</li>
            <li><strong>La red y el token van por separado.</strong> Que Arbitrum se use más no obliga a nadie a comprar ARB: se paga en ETH y los ingresos no se reparten.</li>
            <li><strong>El dinero se está yendo.</strong> Lo depositado en aplicaciones ha bajado un 61 % en un año, de 2.814 a 1.103 millones de dólares. Parte es la caída de precios.</li>
            <li><strong>Nueve firmas.</strong> Si nueve miembros del Consejo se pusieran de acuerdo para robar, o les robaran las claves, no tendrías margen para salir. Los <Termino slug="contrato-actualizable">contratos se pueden cambiar</Termino>.</li>
            <li><strong>Un solo secuenciador.</strong> Si se cae, la red se para para casi todos hasta que vuelva.</li>
            <li><strong>Dinero que depende de terceros.</strong> El 46,4 % de los 7.180 millones que guarda la red llega por puentes o emisores con riesgos propios, según ETHBEAT.</li>
            <li><strong>Las aplicaciones y las estafas.</strong> La red puede ir bien y fallar la aplicación donde metes el dinero. Y abundan las webs falsas que imitan el puente: escribe tú la dirección, sin seguir enlaces, para evitar el <Termino slug="phishing">phishing</Termino>.</li>
          </ul>
        </div>
        <p className="gbc-fuente">Precio: CoinGecko. Dinero en aplicaciones: DefiLlama. Consejo, secuenciador y dependencia de terceros: ETHBEAT. Todo, el 27 de diciembre de 2026.</p>
        <DisclaimerRiesgo variante="general" />
      </GuiaSeccion>

      {/* ── 10 ── */}
      <GuiaSeccion
        id="preguntas"
        n={10}
        color="cielo"
        rotulo="Dudas sueltas"
        titulo="Preguntas frecuentes sobre Arbitrum"
      >
        <div className="gbc-body arb-preguntas">
          <h3>¿Necesito ARB para usar Arbitrum?</h3>
          <p>No. Necesitas ETH dentro de Arbitrum, porque las comisiones se pagan en ETH. ARB solo sirve para votar.</p>
          <h3>¿Cuánto se tarda en volver de Arbitrum a Ethereum?</h3>
          <p>Por el puente oficial, unos siete días, y al final hay que reclamar el dinero. Con un puente rápido, menos de un minuto, pagando. Si vas a un exchange que acepte Arbitrum One, no hace falta volver.</p>
          <h3>¿Arbitrum es seguro?</h3>
          <p>Es de las capas 2 mejor valoradas: etapa 1 de 2 en ETHBEAT. Pero tiene un solo secuenciador y un Consejo que puede cambiar los contratos con nueve firmas. No es tan independiente como Ethereum.</p>
          <h3>¿Se puede hacer staking de ARB?</h3>
          <p>En la red, no. La DAO votó a favor de estudiarlo en 2024, pero a 27 de diciembre de 2026 la documentación oficial solo le reconoce el voto. Lo que ofrezca una plataforma lo paga ella.</p>
          <h3>He enviado fondos a un exchange que no acepta Arbitrum. ¿Los he perdido?</h3>
          <p>Depende del exchange. La documentación oficial dice que Arbitrum no puede recuperarlos y que solo puede ayudarte el soporte de esa plataforma. Escríbeles con el identificador de la operación.</p>
          <h3>¿Qué diferencia hay entre Arbitrum y Base?</h3>
          <p>Las dos son capas 2 optimistas en etapa 1. Base la impulsa Coinbase y, el día que las miramos, movía unas diez veces más operaciones. En Arbitrum decide una DAO, con ARB como voto.</p>
        </div>
      </GuiaSeccion>

      {/* ── Anuncio final ── */}
      <GuiaAnuncio producto="curso-defi" estado={d.estado} />

      {/* ── QUIZ ── */}
      <section id="quiz" className="gbc-section">
        <div className="gbc-gc">
          <h2 className="sr-only">Comprueba lo que sabes de Arbitrum</h2>
          {d.isRegistered ? <GuideArbitrumQuiz /> : <GuideQuizCuenta slug={SLUG} />}
        </div>
      </section>

      <GuiaFinal slug={SLUG}>
        <GuideInteractions {...d.interacciones} />
      </GuiaFinal>

      <Footer />
    </div>
  );
}
