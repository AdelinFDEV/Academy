import type { Metadata } from "next";
import { TrendingUp } from "lucide-react";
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
import GuideAaveLiquidacion from "./GuideAaveLiquidacion";
import GuideAaveQuiz from "./GuideAaveQuiz";
import "./aave.css";

/**
 * Guía «Qué es Aave» (14-11-2026; revisada a fondo el 20-12-2026). Consulta
 * objetivo: «qué es aave».
 *
 * Lo que tiene y las demás no: un préstamo seguido de principio a fin en
 * euros, con su factor de salud y su liquidación parcial calculados; una
 * calculadora del precio de liquidación; la curva del tipo de interés con
 * números; el incidente de rsETH de abril de 2026 contado como lección sobre
 * el colateral, y lo que dice Hacienda (V0648-24) y lo que no ha dicho.
 *
 * Al revisarla: TVL de DefiLlama, oferta de GHO y de AAVE (CoinGecko), el
 * estado de las recompras y de Aavenomics 3.0 en el foro de gobernanza, el
 * despliegue de v4 por redes, Umbrella frente a stkAAVE y cualquier consulta
 * nueva de la DGT sobre préstamos con colateral. Datos y fuentes:
 * informes/guia-aave-hoja-de-datos.md.
 */
export const metadata: Metadata = {
  alternates: { canonical: "/guias/aave" },
  title: "Qué es Aave (AAVE) y cómo funciona un préstamo",
  description:
    "Qué es Aave y cómo presta sin banco: un préstamo en euros, a qué precio te liquidan con calculadora, los préstamos flash, GHO, el token AAVE y Hacienda.",
  openGraph: {
    title: "Qué es Aave (AAVE): préstamos con colateral, liquidación y token, con números",
    description:
      "Cómo pides prestado en Aave sin intermediario, qué es el factor de salud, a qué precio te liquidan, para qué sirve AAVE y cómo se declara en España. Con calculadora y quiz.",
    type: "article",
  },
};

const SLUG = "aave";

const SECCIONES = [
  { id: "que-es", label: "Qué es" },
  { id: "prestamo", label: "Un préstamo" },
  { id: "liquidacion", label: "Liquidación" },
  { id: "intereses", label: "Intereses" },
  { id: "flash", label: "Préstamos flash" },
  { id: "historia", label: "GHO y versiones" },
  { id: "token", label: "El token AAVE" },
  { id: "espana", label: "Desde España" },
  { id: "riesgos", label: "Riesgos" },
  { id: "preguntas", label: "Preguntas" },
  { id: "quiz", label: "Quiz" },
];

/** Ejemplo del texto: 2 ETH a 3.000 €, 3.000 € de deuda, umbral del 80 %, bono del 5 %. */
const ESCENARIOS = [
  { eth: "3.000 €", colateral: "6.000 €", salud: "1,60", que: "Nada. Tienes margen" },
  { eth: "2.400 €", colateral: "4.800 €", salud: "1,28", que: "Nada todavía, pero el margen se ha ido a la mitad" },
  { eth: "1.875 €", colateral: "3.750 €", salud: "1,00", que: "El límite exacto" },
  { eth: "1.800 €", colateral: "3.600 €", salud: "0,96", que: "Liquidable: alguien devuelve 1.500 € de tu deuda y se lleva 1.575 € de tu ETH" },
];

/** Parámetros de ejemplo: tipo base 0 %, pendiente 1 del 4 %, óptimo del 90 %, pendiente 2 del 40 %, factor de reserva del 10 %. */
const CURVA = [
  { u: "50 %", pide: "2,2 %", deposita: "1,0 %", ancho: 5 },
  { u: "80 %", pide: "3,6 %", deposita: "2,6 %", ancho: 8.1 },
  { u: "90 %", pide: "4,0 %", deposita: "3,2 %", ancho: 9.1 },
  { u: "95 %", pide: "24,0 %", deposita: "20,5 %", ancho: 54.5 },
  { u: "100 %", pide: "44,0 %", deposita: "39,6 %", ancho: 100 },
];

export default async function AavePage() {
  const d = await datosDeGuia(SLUG);

  return (
    <div className="gbc-wrap">
      <GuideBreadcrumbJsonLd slug={SLUG} />
      <SiteNav {...d.nav} />

      <GuiaIndice slug={SLUG} secciones={SECCIONES} />

      <header className="gbc-hero">
        <h1 className="gbc-hero-title">
          Qué es Aave (AAVE)<br />
          <span className="gbc-hero-gold">y cómo funciona un préstamo sin banco</span>
        </h1>
        <p className="gbc-respuesta">
          <SimboloEstudio tipo="estrella" margen className="gbc-respuesta-estrella" retraso={200} />
          <strong><Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>Aave es el mayor protocolo de préstamos de las <Termino slug="defi">finanzas descentralizadas</Termino>:
          unos contratos en Ethereum y otras redes donde depositas criptomonedas para cobrar intereses o las dejas
          como garantía para pedir prestado, sin nadie en medio.</Anotacion></strong> Siempre se presta menos de lo que vale la
          garantía, y <Anotacion tipo="underline" color="var(--coral)" grosor={2} retraso={1300}>si su precio cae demasiado, el protocolo la vende para cobrarse</Anotacion>. AAVE es su token: sirve para
          votar los cambios del protocolo.
        </p>
        <p className="gbc-revisado">Revisada el <strong>20 de diciembre de 2026</strong> · Datos de DefiLlama, CoinGecko, la app y la gobernanza de Aave</p>
      </header>

      {/* ── 1 ── */}
      <GuiaSeccion
        id="que-es"
        n={1}
        color="cielo"
        rotulo="Lo básico"
        titulo="Qué es Aave y para qué sirve"
        enUnaLinea="Aave es el mayor protocolo de préstamos de las finanzas descentralizadas: depositas para cobrar intereses o dejas garantía para pedir prestado."
      >
          <div className="gbc-body">
            <p>
              <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>Aave hace lo que hace un banco con los depósitos y los préstamos, pero sin banco.</Anotacion> Unos usuarios
              depositan criptomonedas y cobran intereses. Otros las piden prestadas y pagan intereses. Entre medias
              solo hay <Termino slug="smart-contract">contratos inteligentes</Termino>: código publicado en la{" "}
              <Termino slug="blockchain">cadena de bloques</Termino> que guarda el dinero, calcula los tipos y ejecuta las garantías.
            </p>
            <p>
              No hay estudio de riesgo ni nómina que enseñar. Lo que Aave te pide es una garantía, el{" "}
              <Termino slug="colateral">colateral</Termino>, y que <Anotacion tipo="circle" retraso={600} junta>valga más</Anotacion> que lo que te llevas. Si dejas 1.000 €
              en ETH, puedes pedir, por ejemplo, 500 € en una <Termino slug="stablecoin">stablecoin</Termino>. Si
              no devuelves, nadie te reclama: el contrato vende tu garantía.
            </p>
            <p>
              Es el mayor de su clase. Según DefiLlama, a 20 de diciembre de 2026 Aave tenía depositados unos
              13.900 millones de dólares, su <Termino slug="tvl">valor total bloqueado</Termino>, repartidos
              entre Ethereum y una veintena de redes. El segundo de la lista, Morpho, rondaba los 8.600 millones.
              La propia app de Aave, que suma también lo que está prestado, habla de 25.600 millones en depósitos.
            </p>
            <p>
              Cuando depositas, recibes un aToken: aUSDC si depositas USDC, aWETH si depositas WETH, que es ETH
              convertido en un token estándar. Es tu justificante, y su saldo crece solo, segundo a segundo, con
              los intereses que pagan los prestatarios. Para recuperar tu dinero devuelves el aToken y te llevas
              lo depositado más lo ganado, <Anotacion tipo="underline" color="var(--coral)" grosor={2} animar={false}>siempre que haya <Termino slug="liquidez">liquidez</Termino> libre en
              ese momento</Anotacion>.
            </p>
          </div>
          <GuiaCaptura archivo="/capturas/aave/app-aave-mercados.webp">
            La app oficial de Aave, mercado Core de v3, el 20 de diciembre de 2026: 25.610 millones de dólares en
            depósitos y 10.200 millones en préstamos en todo Aave. En cada fila, lo depositado y lo prestado de un
            activo, con el tipo que cobras al depositar y el que pagas al pedir.
          </GuiaCaptura>
      </GuiaSeccion>

      {/* ── 2 ── */}
      <GuiaSeccion
        id="prestamo"
        n={2}
        color="lila"
        rotulo="Cómo funciona"
        titulo="Cómo funciona Aave: un préstamo con colateral, en euros"
        enUnaLinea="Depositas una garantía que vale más que lo que pides; el LTV dice cuánto puedes pedir y el umbral, cuándo te liquidan."
      >
          <div className="gbc-body">
            <p>
              Sigue un préstamo de principio a fin. Tienes 2 ETH y supón que ETH vale 3.000 €: son 6.000 €. No
              quieres venderlos, porque crees que subirán y porque venderlos te obligaría a pagar a Hacienda.
              Necesitas 3.000 € para otra cosa.
            </p>
            <p>
              Depositas los 2 ETH en Aave y los marcas como colateral. Siguen siendo tuyos y siguen cobrando un
              pequeño interés, pero ya no puedes sacarlos mientras debas dinero. Con ellos pides 3.000 € en USDC,
              una stablecoin que sigue al dólar. El USDC llega a tu <Termino slug="wallet">cartera</Termino> al
              momento.
            </p>
            <p>
              <SimboloEstudio tipo="exclamacion" color="naranja" margen semilla={9} />
              Hay dos límites, y conviene no confundirlos. El primero es el{" "}
              <Anotacion tipo="underline" color="var(--azul)" grosor={2} retraso={200}><Termino slug="ltv">LTV máximo</Termino></Anotacion>, el porcentaje de tu garantía que puedes pedir de golpe.
              El segundo es el <strong><Anotacion tipo="underline" color="var(--azul)" grosor={2} retraso={700}>umbral de liquidación</Anotacion></strong>, algo más alto: si tu deuda llega a ese
              porcentaje de lo que vale tu garantía, te pueden liquidar. Los dos los fija la{" "}
              <Termino slug="gobernanza">gobernanza</Termino> para cada activo. En ETH rondan el 80-85 %.
            </p>
            <p>
              Para seguir el ejemplo, usaremos un umbral del 80 %, el mismo que usa Aave en su centro de ayuda.
              Con 6.000 € de garantía, tu deuda podría llegar hasta 4.800 € antes de que te liquiden. Debes 3.000
              €. <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} animar={false}>Ese margen es lo que mide el número más importante de Aave.</Anotacion>
            </p>
            <p>
              En la práctica, todo esto son cuatro pasos en app.aave.com: conectas tu cartera, eliges la red,
              depositas el activo y marcas si cuenta como colateral, y en la pestaña de pedir prestado eliges qué
              y cuánto. Cada paso es una transacción que firmas tú y que paga su comisión de{" "}
              <Termino slug="gas">gas</Termino>. Para devolver, el camino es el inverso: primero la deuda, después
              la retirada.
            </p>
          </div>
          <Postit color="amarillo" giro={-2}>
            <SimboloEstudio tipo="nb" color="naranja" className="postit-esquina" retraso={400} />
            <div className="postit-titulo">¿Para qué pide nadie un préstamo con más garantía que dinero?</div>
            <div className="postit-cuerpo">
              <p>Para tener liquidez sin vender lo que tiene. Para cubrir un gasto sin deshacer una posición a
              largo plazo. Y, lo más habitual, para operar con <Termino slug="apalancamiento">apalancamiento</Termino>:
              pedir stablecoins contra ETH, comprar más ETH y volver a depositarlo. Lo primero tiene sentido en
              casos concretos. Lo segundo multiplica tanto lo que ganas como lo que pierdes.</p>
            </div>
          </Postit>
      </GuiaSeccion>

      {/* ── 3 ── */}
      <GuiaSeccion
        id="liquidacion"
        n={3}
        color="amarillo"
        rotulo="Lo que decide todo"
        titulo="El factor de salud de Aave: a qué precio te liquidan"
        enUnaLinea="Si el factor de salud baja de 1, un bot devuelve parte de tu deuda y se lleva tu garantía con un premio; sin aviso."
      >
          <div className="gbc-body">
            <p>
              El <Termino slug="factor-de-salud">factor de salud</Termino> resume tu posición en una cifra. <Anotacion tipo="underline" color="var(--lila)" grosor={2} retraso={300}>Es
              lo que vale tu garantía multiplicado por su umbral de liquidación, dividido entre lo que debes.</Anotacion> En
              el ejemplo: 6.000 € × 0,80 / 3.000 € = <strong><Anotacion tipo="box" color="var(--lila)" grosor={2} relleno={[1, 5]} animar={false} junta>1,6</Anotacion></strong>.
            </p>
            <p>
              <SimboloEstudio tipo="estrella" color="naranja" margen semilla={11} retraso={200} />
              Mientras esté por encima de 1, no pasa nada. <Anotacion tipo="circle" retraso={700} junta>Si baja de 1</Anotacion>, cualquiera puede{" "}
              <Termino slug="liquidacion">liquidarte</Termino>. De ahí sale el precio que debes tener apuntado:{" "}
              tu deuda dividida entre la cantidad de garantía y el umbral. Aquí, 3.000 / (2 × 0,80) ={" "}
              <strong><Anotacion tipo="box" color="var(--lila)" grosor={2} relleno={[1, 5]} animar={false} junta>1.875 € por ETH</Anotacion></strong>. Una caída del 37,5 %.
            </p>
          </div>
          <div className="gbc-tabla-caja">
            <table className="gbc-tabla">
              <thead><tr><th>Si ETH vale…</th><th>Tu garantía</th><th>Factor de salud</th><th>Qué pasa</th></tr></thead>
              <tbody>
                {ESCENARIOS.map((e) => (
                  <tr key={e.eth}><td><strong>{e.eth}</strong></td><td>{e.colateral}</td><td>{e.salud}</td><td>{e.que}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="gbc-fuente">
            Cálculo propio con 2 ETH de colateral, 3.000 € de deuda en stablecoin, un umbral del 80 % y un bono de
            liquidación de ejemplo del 5 %. Sin contar los intereses, que hacen crecer la deuda.
          </p>
          <div className="gbc-body" style={{ marginTop: 24 }}>
            <p>
              Una liquidación no se lo lleva todo, pero cuesta. Con el factor de salud entre 0,95 y 1, el
              liquidador puede devolver hasta la mitad de tu deuda. Con 0,95 o menos, o si tu garantía o tu deuda
              valen menos de 2.000 dólares, puede devolverla entera. Son las reglas de Aave v3, según su centro de ayuda.
            </p>
            <p>
              A cambio, se lleva tu ETH por el valor de lo que devolvió más un premio, el bono de liquidación. En
              la última fila: devuelve 1.500 € y se lleva 1.575 € en ETH. Esos 75 € son lo que pierdes. Te quedan
              1,125 ETH y 1.500 € de deuda, con un factor de salud de 1,08. Si el precio sigue cayendo, vuelta a
              empezar.
            </p>
            <p>
              <SimboloEstudio tipo="exclamacion" color="coral" margen />
              <Anotacion tipo="underline" color="var(--coral)" retraso={300}>No hay aviso previo ni plazo para reaccionar.</Anotacion> Liquidan bots que vigilan todas las posiciones y actúan
              en segundos, porque el bono es su negocio. Y el precio que manda no es el de tu{" "}
              <Termino slug="exchange">exchange</Termino>, sino el que lee Aave de su{" "}
              <Termino slug="oraculo">oráculo</Termino>, normalmente{" "}
              <Link href="/guias/chainlink">Chainlink</Link>.
            </p>
          </div>

          <Practica titulo="¿A qué precio te liquidan?">
            <GuideAaveLiquidacion />
          </Practica>

          <div className="gbc-body" style={{ marginTop: 26 }}>
            <p>
              Prueba a mover el umbral y la deuda. Verás que la regla práctica sale sola: <Anotacion tipo="underline" color="var(--menta)" retraso={300}>con un factor de salud
              de 2, el precio de tu garantía puede caer a la mitad antes de que te liquiden</Anotacion>. Con 1,25, basta una
              caída del 20 %. ETH ha caído más del 20 % en una semana muchas veces.
            </p>
          </div>
          <Postit color="coral" giro={1.5}>
            <SimboloEstudio tipo="exclamacion" color="coral" className="postit-esquina" retraso={400} />
            <div className="postit-titulo">El error típico</div>
            <div className="postit-cuerpo">
              <p>Pedir el máximo que deja la web. <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} animar={false}>El LTV máximo dice cuánto puedes pedir, no cuánto deberías.</Anotacion> Quien
              pide hasta el límite empieza con un factor de salud muy cerca de 1 y lo pierde con el primer
              movimiento brusco. Y como los intereses suman cada segundo, tu factor de salud baja aunque el
              precio no se mueva.</p>
            </div>
          </Postit>
      </GuiaSeccion>

      {/* ── Anuncio de media guía ── */}
      <GuiaAnuncio producto="cursos" variante="compacto" estado={d.estado} />

      {/* ── 4 ── */}
      <GuiaSeccion
        id="intereses"
        n={4}
        color="menta"
        rotulo="El precio del dinero"
        titulo="Por qué cambian los tipos de interés en Aave"
        enUnaLinea="El tipo depende de qué parte de lo depositado está prestada: sube despacio hasta un codo y luego se dispara."
      >
          <div className="gbc-body">
            <p>
              En Aave nadie fija el tipo de interés a mano. Lo decide una curva, distinta para cada activo, que
              depende de una sola variable: la <Anotacion tipo="underline" color="var(--azul)" grosor={2} retraso={200}><Termino slug="tasa-de-utilizacion">tasa de utilización</Termino></Anotacion>,
              es decir, qué parte de lo depositado está prestada. Con mucho dinero ocioso, pedir es barato. Con
              casi todo prestado, se encarece.
            </p>
            <p>
              La curva tiene un codo, el punto óptimo. Hasta ahí sube despacio. A partir de ahí, <Anotacion tipo="circle" retraso={600} junta>se dispara</Anotacion>. La
              razón es práctica: si el 100 % estuviera prestado, ningún depositante podría retirar. <Anotacion tipo="underline" color="var(--lila)" grosor={2} animar={false}>El salto de
              tipos empuja a los prestatarios a devolver y atrae depósitos nuevos.</Anotacion>
            </p>
          </div>
          <PanelDatos
            color="menta"
            icono={<TrendingUp size={20} strokeWidth={2.6} />}
            rotulo="La curva, con números"
            titulo="Lo que pagas al pedir, según cuánto está prestado"
          >
            <ul className="aave-curva" aria-label="Tipo que pagas al pedir prestado según la utilización, con parámetros de ejemplo">
              {CURVA.map((c) => (
                <li key={c.u}>
                  <span className="aave-curva-u">{c.u} prestado</span>
                  <span className="aave-curva-barra"><span style={{ width: `${c.ancho}%` }} /></span>
                  <span className="aave-curva-tipo">{c.pide}</span>
                </li>
              ))}
            </ul>
          </PanelDatos>
          <div className="gbc-tabla-caja">
            <table className="gbc-tabla">
              <thead><tr><th>Utilización</th><th>Pagas al pedir</th><th>Cobras al depositar</th></tr></thead>
              <tbody>
                {CURVA.map((c) => (
                  <tr key={c.u}><td><strong>{c.u}</strong></td><td>{c.pide}</td><td>{c.deposita}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="gbc-fuente">
            Cálculo propio con parámetros de ejemplo, del orden de los que usa Aave en stablecoins. Óptimo del 90 %,
            pendiente del 4 % antes del codo y del 40 % después, y un 10 % de los intereses para la tesorería. Los
            reales de cada activo cambian por votación y se ven en la propia app.
          </p>
          <div className="gbc-body" style={{ marginTop: 24 }}>
            <p>
              Lo que cobras al depositar siempre es menos de lo que se paga al pedir, por dos motivos. Solo una
              parte de lo depositado está prestada y genera intereses. Y una porción de esos intereses, el factor
              de reserva, va a la tesorería de Aave. Es de donde salen sus ingresos.
            </p>
            <p>
              <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>Por eso el <Termino slug="apy">APY</Termino> que ves en la web no es una promesa.</Anotacion> Es el tipo de ese
              momento, y puede cambiar en la siguiente operación de cualquier usuario. Si pides prestado a un 4 %
              y el mercado se tensa, puedes acabar pagando un 20 % sin haber firmado nada nuevo.
            </p>
            <p>
              Un ejemplo real. El 20 de diciembre de 2026, en el mercado principal de Aave en Ethereum, depositar USDC
              rendía un 3,36 % y pedirlo prestado costaba un 4,51 %. En ETH, un 1,41 % y un 1,98 %. Son cifras de ese
              día, en la app de Aave: mañana serán otras.
            </p>
            <p>
              Si quieres practicar estas cuentas con calma, el curso{" "}
              <Link href="/cursos/defi-y-stablecoins">DeFi y stablecoins</Link> de la academia trata los
              préstamos con colateral y las stablecoins paso a paso.
            </p>
          </div>
      </GuiaSeccion>

      {/* ── 5 ── */}
      <GuiaSeccion
        id="flash"
        n={5}
        color="cielo"
        rotulo="El invento de Aave"
        titulo="Qué son los préstamos flash de Aave"
        enUnaLinea="Un préstamo flash se pide y se devuelve en la misma transacción; si no se devuelve, la operación entera se anula."
      >
          <div className="gbc-body">
            <p>
              <Anotacion tipo="bracket" lados="left" color="var(--azul)" relleno={[2, 6, 2, 6]} iteraciones={1}>
                Un <Termino slug="prestamo-flash">préstamo flash</Termino> es un préstamo sin garantía que se pide
                y se devuelve dentro de la misma transacción.
              </Anotacion> Puede ser de millones. Funciona porque una transacción
              en Ethereum es todo o nada: <Anotacion tipo="underline" color="var(--lila)" grosor={2} retraso={400}>si al final no está devuelto el dinero más la comisión, la transacción
              entera se anula</Anotacion>, como si nunca hubiera ocurrido.
            </p>
            <p>
              Aave no corre riesgo, porque o le devuelven o el préstamo no existió. Cobra una comisión que en v3
              se fijó en el 0,05 %, según su documentación: 50 € por cada 100.000 € prestados durante unos
              segundos. La gobernanza puede cambiarla.
            </p>
            <p>
              Sirven para operaciones que necesitan mucho capital un instante. Un{" "}
              <Termino slug="arbitraje">arbitraje</Termino> entre dos mercados. Cambiar tu garantía de un activo
              a otro sin devolver antes la deuda. O liquidar a otro usuario sin tener el dinero. No son para ti
              salvo que programes: se piden desde un contrato, no desde la web.
            </p>
            <p>
              También tienen su cara oscura. Varios ataques a otros protocolos, como el de Beanstalk en abril de
              2022, usaron préstamos flash para reunir por unos segundos el capital que necesitaban. El fallo
              estaba en el protocolo atacado, no en Aave, pero el préstamo flash fue la palanca.
            </p>
          </div>
      </GuiaSeccion>

      {/* ── 6 ── */}
      <GuiaSeccion
        id="historia"
        n={6}
        color="lila"
        rotulo="De dónde viene"
        titulo="De ETHLend a Aave v4, y qué es GHO"
        enUnaLinea="Aave nació como ETHLend en 2017; hoy convive v3, que es casi todo, con v4, y tiene su propia stablecoin, GHO."
      >
          <div className="gbc-body">
            <p>
              Aave empezó en 2017 con otro nombre, ETHLend, creado por el finlandés Stani Kulechov. Entonces
              casaba préstamos entre dos personas, como un tablón de anuncios. Funcionaba mal: había que esperar a
              que alguien aceptara tu oferta. En 2018 cambió de nombre a Aave, «fantasma» en finés, y de modelo: un
              fondo común del que todos piden y en el que todos depositan.
            </p>
          </div>
          <div className="gbc-tabla-caja">
            <table className="gbc-tabla">
              <thead><tr><th>Cuándo</th><th>Qué</th><th>Qué cambió</th></tr></thead>
              <tbody>
                <tr><td><strong>2017</strong></td><td>ETHLend</td><td>Préstamos entre particulares, con el token LEND</td></tr>
                <tr><td><strong>Enero de 2020</strong></td><td>Aave v1</td><td>Fondos comunes con tipos automáticos y los préstamos flash</td></tr>
                <tr><td><strong>Octubre de 2020</strong></td><td>Token AAVE</td><td>100 LEND se cambian por 1 AAVE; oferta máxima de 16 millones</td></tr>
                <tr><td><strong>Marzo de 2022</strong></td><td>Aave v3</td><td>Mercados en muchas redes y límites de riesgo por activo</td></tr>
                <tr><td><strong>Julio de 2023</strong></td><td>GHO</td><td>La stablecoin propia de Aave</td></tr>
                <tr><td><strong>Junio de 2025</strong></td><td>Umbrella</td><td>Nuevo sistema de respaldo ante deudas impagadas</td></tr>
                <tr><td><strong>30 de marzo de 2026</strong></td><td>Aave v4</td><td>Liquidez central compartida y mercados especializados</td></tr>
              </tbody>
            </table>
          </div>
          <p className="gbc-fuente">
            Fuentes: registro de cambios de la documentación de Aave (v3, Umbrella y v4) y anuncio de la migración
            de LEND a AAVE, que empezó el 2 de octubre de 2020.
          </p>
          <div className="gbc-body" style={{ marginTop: 24 }}>
            <p>
              <strong>GHO</strong> es la stablecoin de Aave. No nace de dólares guardados en un banco: <Anotacion tipo="underline" color="var(--azul)" grosor={2} retraso={300}>se crea
              cuando alguien la pide prestada contra su colateral en Aave, y se destruye cuando la devuelve.</Anotacion>{" "}
              También hay módulos que la cambian uno a uno por USDC o USDT. Su tipo de interés no sale de la curva
              de utilización, porque no hay depósitos de GHO que prestar: lo fija la gobernanza. Según CoinGecko, a 20 de diciembre de 2026 había unos 710 millones de GHO en
              circulación, cotizando a 0,999 dólares.
            </p>
            <p>
              <strong>Aave v4</strong> se lanzó en Ethereum el 30 de marzo de 2026 con un diseño de «hubs» y
              «spokes». Un hub es un depósito central de liquidez. Los spokes son mercados conectados a él, cada
              uno con sus propias reglas: uno para monedas que se mueven juntas, otro para activos más
              arriesgados. La idea es que un mercado nuevo no empiece de cero, sino que tire de la liquidez del hub.
            </p>
            <p>
              Desde entonces ha llegado a Avalanche, a Arc, la <Termino slug="capa-1">capa 1</Termino> de
              Circle, y a Base. Aun así, <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} animar={false}>v3 sigue siendo
              casi todo Aave</Anotacion>. Según el informe de 180 días de Aave Labs, a 1 de octubre de 2026 había 1.340 millones
              de dólares depositados en v4, frente a 31.900 millones en v3. El 20 de diciembre, DefiLlama daba unos 970
              millones en v4 y 12.700 millones en v3. Como en{" "}
              <Link href="/guias/uniswap">Uniswap</Link>, las versiones conviven: la nueva no apaga la anterior.
            </p>
          </div>
          <GuiaCaptura archivo="/capturas/aave/documentacion-aave-v4.webp">
            La documentación oficial de Aave v4: un «hub» de liquidez reúne el dinero y la contabilidad de todo el
            protocolo, y cada «spoke» presta con sus propias reglas y su riesgo aislado. Así se añaden mercados sin
            mover la liquidez.
          </GuiaCaptura>
          <div className="gbc-body">
          </div>
      </GuiaSeccion>

      {/* ── 7 ── */}
      <GuiaSeccion
        id="token"
        n={7}
        color="amarillo"
        rotulo="La moneda"
        titulo="Para qué sirve el token AAVE: votar, respaldar y, a veces, recomprarse"
        enUnaLinea="AAVE sirve para votar; no hace falta para usar Aave, y sus recompras siguen pendientes de un nuevo plan."
      >
          <div className="gbc-body">
            <p>
              <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>No necesitas AAVE para usar Aave.</Anotacion> Depositas y pides prestado con cualquier activo admitido. El
              token sirve para otra cosa: es el <Termino slug="token-de-gobernanza">token de gobernanza</Termino>{" "}
              del protocolo. Quien lo tiene vota qué activos se admiten, con qué umbrales, qué curvas de interés y
              en qué redes se despliega. La <Termino slug="dao">DAO</Termino> de Aave gestiona además una
              tesorería propia.
            </p>
            <p>
              Hay 16 millones de AAVE como máximo y, según CoinGecko, unos 15,4 millones en{" "}
              <Termino slug="oferta-circulante">circulación</Termino> a 20 de diciembre de 2026. Ese día cotizaba a
              unos 89 € (94 dólares), con una <Termino slug="market-cap">capitalización</Termino> cercana a los
              1.460 millones de dólares, en el puesto 53. Su <Termino slug="ath">máximo histórico</Termino> fue de 661 dólares, el 18
              de mayo de 2021: <Anotacion tipo="underline" color="var(--coral)" grosor={2} animar={false}>hoy vale un 85 % menos</Anotacion>.
            </p>
          </div>

          <h3 className="aave-subtitulo">Staking: de stkAAVE a Umbrella</h3>
          <div className="gbc-body">
            <p>
              Durante años, el uso principal de AAVE fue el <Termino slug="staking">staking</Termino> en el Safety
              Module: lo bloqueabas, cobrabas una recompensa y, a cambio, aceptabas que una parte pudiera usarse
              para tapar un agujero. Era un seguro pagado por los propios tenedores, con riesgo de{" "}
              <Termino slug="slashing">slashing</Termino>.
            </p>
            <p>
              Desde junio de 2025 ese papel pasa a <strong>Umbrella</strong>. Ya no se bloquea AAVE, sino aTokens
              (aUSDC, aUSDT, aWETH) y GHO. Cada depósito cubre solo su activo: si aparece una{" "}
              <Termino slug="deuda-incobrable">deuda incobrable</Termino> en USDC, se recorta lo depositado en
              aUSDC, de forma automática y sin votación. Para salir hay que esperar 20 días y retirar en las 48
              horas siguientes. stkAAVE sigue existiendo durante la transición, pero la documentación de Aave dice
              que su penalización se desactiva cuando Umbrella alcanza escala suficiente.
            </p>
          </div>

          <h3 className="aave-subtitulo">Recompras: aprobadas, pausadas y en espera</h3>
          <div className="gbc-body">
            <p>
              En 2025 la gobernanza aprobó usar parte de los ingresos para recomprar AAVE en el mercado, con un
              presupuesto que llegó a rondar los 50 millones de dólares al año. Tras el incidente de abril de
              2026, que verás en los riesgos, las recompras se pausaron para reforzar la tesorería.
            </p>
            <p>
              En junio de 2026 Kulechov anunció un modelo nuevo, Aavenomics 3.0, con recompras automáticas que no
              dependerían de una votación cada vez. En octubre se abrió en el foro el debate sobre si debe incluir
              también staking. A 20 de diciembre de 2026 no hemos encontrado en el foro de gobernanza una votación
              aprobada con su presupuesto y su fecha. La propuesta del 17 de diciembre que cierra el agujero de rsETH
              promete una actualización de Aavenomics, con recompras y staking, «en las próximas semanas». Hasta que
              llegue, es un anuncio. Y aunque llegue, <Anotacion tipo="underline" color="var(--coral)" retraso={300}>una recompra no garantiza que el precio suba</Anotacion>: depende de lo
              que gane Aave y de lo que haga el mercado.
            </p>
          </div>
      </GuiaSeccion>

      {/* ── 8 ── */}
      <GuiaSeccion
        id="espana"
        n={8}
        color="menta"
        rotulo="Desde España"
        titulo="Aave y Hacienda: lo que tributa al prestar y al pedir prestado"
        enUnaLinea="Los intereses que cobras tributan como rendimiento del capital mobiliario; los que pagas no se restan, y una liquidación es una venta."
      >
          <div className="gbc-body">
            <p>
              Que no haya un banco no cambia tu declaración. Hay un criterio de la Dirección General de Tributos
              que toca de lleno a Aave: la consulta vinculante V0648-24, de 11 de abril de 2024. Lo que dice, y lo
              que no dice, es esto:
            </p>
          </div>
          <div className="gbc-tabla-caja">
            <table className="gbc-tabla">
              <thead><tr><th>Lo que haces en Aave</th><th>Cómo tributa en España</th><th>Seguridad del criterio</th></tr></thead>
              <tbody>
                <tr><td><strong>Cobrar intereses por depositar</strong></td><td><Anotacion tipo="underline" color="var(--lila)" grosor={2} retraso={300}>Rendimiento del capital mobiliario, valorado en euros, en la base del ahorro</Anotacion></td><td>Lo dice la V0648-24</td></tr>
                <tr><td><strong>Cobrar intereses por lo que dejas de colateral</strong></td><td>Igual: rendimiento del capital mobiliario</td><td>Lo dice la V0648-24</td></tr>
                <tr><td><strong>Pagar intereses por lo que pides</strong></td><td>No se pueden restar de esos rendimientos</td><td>Lo dice la V0648-24</td></tr>
                <tr><td><strong>Recibir el préstamo</strong></td><td>No es una ganancia: es una deuda que devolverás</td><td>Principio general</td></tr>
                <tr><td><strong>Cambiar lo prestado por otra criptomoneda</strong></td><td>Permuta: ganancia o pérdida en ese momento</td><td>Lo dice la V0648-24, como otras anteriores</td></tr>
                <tr><td><strong>Depositar y recibir el aToken</strong></td><td>Sin aclarar si es una permuta</td><td>Nadie lo ha resuelto</td></tr>
                <tr><td><strong>Que te liquiden</strong></td><td>Lo razonable es tratarlo como una venta de tu colateral</td><td>Sin consulta específica</td></tr>
              </tbody>
            </table>
          </div>
          <div className="gbc-body" style={{ marginTop: 24 }}>
            <p>
              <SimboloEstudio tipo="exclamacion" color="coral" margen semilla={4} />
              La liquidación es la fila que más duele. Si te liquidan 0,875 ETH que compraste a 1.000 € la unidad
              cuando valen 1.800 €, <Anotacion tipo="underline" color="var(--coral)" retraso={300}>has transmitido un activo con ganancia</Anotacion>: unos 700 €, aunque la operación te haya
              costado dinero. No hay una consulta de la DGT sobre este caso exacto. Lo prudente es declararlo como
              transmisión y, con importes grandes, preguntar a un asesor.
            </p>
            <p>
              Los intereses tienen además un problema práctico. Tu aToken crece cada segundo, y no hay un día de
              cobro. Apunta el saldo al entrar y al salir, con su valor en euros. Los tramos de la base del ahorro y
              el método de cálculo están en la guía de{" "}
              <Link href="/guias/fiscalidad-cripto-espana">fiscalidad de las criptomonedas en España</Link>.
            </p>
          </div>
          <Postit color="amarillo" giro={-1.5}>
            <SimboloEstudio tipo="asterisco" color="naranja" className="postit-esquina" semilla={12} retraso={400} />
            <div className="postit-titulo">Un registro por posición, no por año</div>
            <div className="postit-cuerpo">
              <p>Abre una hoja para cada posición de Aave y apunta cinco momentos: depósito, préstamo, devolución,
              retirada y, si llega, la liquidación. En cada uno, la cantidad, el precio en euros y el enlace a la
              transacción en el <Termino slug="explorador-de-bloques">explorador de bloques</Termino>. Al
              cerrar, las unidades que retiras de más sobre las que depositaste son el interés cobrado. Cómo
              valorarlas en euros, si al retirar o día a día, no lo ha aclarado Hacienda: por eso conviene tener
              cada fecha.</p>
            </div>
          </Postit>
          <div className="gbc-body" style={{ marginTop: 20 }}>
            <p>
              Una nota de supervisión. Aave es un protocolo, no una entidad autorizada por la CNMV ni por el
              Banco de España. Si algo sale mal, <Anotacion tipo="underline" color="var(--coral)" grosor={2} animar={false}>no hay fondo de garantía de depósitos ni servicio de reclamaciones
              al que acudir</Anotacion>.
            </p>
          </div>
      </GuiaSeccion>

      {/* ── 9 ── */}
      <GuiaSeccion
        id="riesgos"
        n={9}
        color="coral"
        rotulo="Lo que puede salir mal"
        titulo="¿Es fiable Aave? Los riesgos, con un caso de 2026"
        enUnaLinea="El caso rsETH de 2026 dejó un agujero de 52.964 WETH que la tesorería cierra en diciembre: falló la garantía, no el código."
      >
          <div className="gbc-body">
            <p>
              El 18 de abril de 2026 alguien atacó el <Termino slug="bridge">puente</Termino> entre redes de
              rsETH, un token de <Termino slug="staking-liquido">staking líquido</Termino> del proyecto Kelp.
              Sacó 116.500 rsETH sin respaldo. Depositó 89.567 en Aave como colateral, y Aave los
              valoró como si fueran buenos. Con ellos pidió prestados 82.650 WETH. <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>Los contratos de Aave no
              fallaron: falló lo que aceptaban como garantía.</Anotacion>
            </p>
            <p>
              Aave congeló los mercados afectados en 85 minutos. Después, una coalición de proyectos llamada DeFi
              United reunió aportaciones en ETH para devolver el respaldo, y Kelp lo repuso en cinco tramos. Según
              el informe de 180 días de Aave Labs, el 26 de mayo el rsETH volvía a estar respaldado y los mercados funcionaban con normalidad, sin tocar
              Umbrella. Por el camino, la confianza se resintió: según el mismo informe, el valor total bloqueado
              en Aave pasó de 26.180 millones de dólares el 1 de abril a 13.930 millones el 1 de julio.
            </p>
            <p>
              Quedaba una deuda. Las posiciones respaldadas con aquel rsETH dejaron en Aave v3 Ethereum Core <Anotacion tipo="underline" color="var(--coral)" grosor={2} retraso={200}>un
              déficit de 52.964 WETH</Anotacion>, dinero de los depositantes que nadie había devuelto. El 17 de diciembre de 2026,
              TokenLogic llevó al foro de gobernanza la propuesta para cerrarlo: la DAO aporta hasta 39.639 ETH de su
              tesorería y DeFi United pone el resto. Sin vender AAVE ni tocar Umbrella, Aave v3 Core acabaría 2026 sin
              deuda incobrable, ocho meses después del ataque.
            </p>
          </div>
          <GuiaCaptura archivo="/capturas/aave/foro-deficit-weth.webp">
            La propuesta del foro de gobernanza de Aave del 17 de diciembre de 2026. El déficit de 52.964 WETH que
            dejó el caso rsETH queda financiado al 100 % entre la DAO y DeFi United, sin vender AAVE ni pedir prestado.
          </GuiaCaptura>
          <div className="gbc-body">
            <p>
              Hay matices. La propuesta solo cubre el mercado Core de Ethereum: según la prensa del sector, un déficit
              aparte de unos 29.800 WETH en Arbitrum queda pendiente de procesos judiciales. Y la cuenta la paga la
              tesorería de la DAO, que en 2026 llevaba ingresados 109 millones de dólares a 14 de diciembre.
            </p>
          </div>
          <div className="gbc-body">
            <Llave color="coral">
            <ul>
              <li><strong>La liquidación.</strong> Es el riesgo que eliges tú. Una caída rápida, con un factor de salud bajo, te cuesta el bono y te deja con menos garantía.</li>
              <li><strong>El colateral de otros.</strong> El caso de rsETH lo demostró: si Aave acepta un activo que resulta no valer lo que dice, el agujero afecta a todo el mercado, y cerrarlo costó ocho meses y casi 53.000 ETH.</li>
              <li><strong>Quedarte sin poder retirar.</strong> Si la utilización llega al 100 %, tu depósito sigue siendo tuyo, pero no puedes sacarlo hasta que alguien devuelva o deposite.</li>
              <li><strong>El oráculo.</strong> Te liquidan por el precio que lee Aave. Un dato erróneo, o un <Termino slug="depeg">depeg</Termino> brusco de una stablecoin, puede disparar liquidaciones.</li>
              <li><strong>El código.</strong> Los contratos llevan años en uso y pasan <Termino slug="auditoria-de-seguridad">auditorías de seguridad</Termino>, pero un <Termino slug="exploit">exploit</Termino> nunca es imposible. Y v4 es código nuevo.</li>
              <li><strong>Las webs falsas.</strong> El <Termino slug="phishing">phishing</Termino> imita la app de Aave para que firmes una <Termino slug="aprobacion-de-token">aprobación</Termino> que vacía tu cartera. <Anotacion tipo="underline" color="var(--menta)" grosor={2} animar={false}>Escribe tú la dirección.</Anotacion></li>
              <li><strong>El precio de AAVE.</strong> Su <Termino slug="volatilidad">volatilidad</Termino> es la de cualquier criptomoneda. Lleva más de cuatro años muy por debajo de su máximo.</li>
            </ul>
            </Llave>
          </div>
          <DisclaimerRiesgo variante="general" />
      </GuiaSeccion>

      {/* ── 10 ── */}
      <GuiaSeccion
        id="preguntas"
        n={10}
        color="cielo"
        rotulo="Dudas sueltas"
        titulo="Preguntas frecuentes sobre Aave"
      >
        <div className="gbc-body aave-preguntas">
          <h3>¿Aave y AAVE son lo mismo?</h3>
          <p>Aave es el protocolo de préstamos; AAVE, su token de gobernanza. No necesitas AAVE para depositar ni para pedir prestado.</p>
          <h3>¿Cuánto rinde depositar en Aave?</h3>
          <p>Depende del activo y del momento. El 20 de diciembre de 2026, USDC rendía un 3,36 % en el mercado principal de Ethereum. Cambia con cada operación.</p>
          <h3>¿Qué es el factor de salud?</h3>
          <p>Lo que vale tu garantía por su umbral de liquidación, dividido entre lo que debes. Si baja de 1, pueden liquidarte.</p>
          <h3>¿Puedo perder dinero depositando en Aave?</h3>
          <p>Sí: por un fallo del código, por una garantía mala de otros, como en el caso rsETH, o por no poder retirar si todo está prestado.</p>
          <h3>¿Qué es GHO?</h3>
          <p>La stablecoin de Aave. Se crea cuando alguien la pide prestada contra su garantía y se destruye al devolverla. Circulan unos 710 millones.</p>
          <h3>¿Cómo tributa en España?</h3>
          <p>Los intereses que cobras son rendimiento del capital mobiliario (consulta V0648-24). Los que pagas no se restan, y una liquidación es una venta de tu garantía.</p>
        </div>
      </GuiaSeccion>

      {/* ── Anuncio final ── */}
      <GuiaAnuncio producto="portfolio" estado={d.estado} />

      {/* ── QUIZ ── */}
      <section id="quiz" className="gbc-section">
        <div className="gbc-gc">
          <h2 className="sr-only">Comprueba lo que sabes de Aave</h2>
          {d.isRegistered ? <GuideAaveQuiz /> : <GuideQuizCuenta slug={SLUG} />}
        </div>
      </section>

      <GuiaFinal slug={SLUG}>
        <GuideInteractions {...d.interacciones} />
      </GuiaFinal>

      <Footer />
    </div>
  );
}
