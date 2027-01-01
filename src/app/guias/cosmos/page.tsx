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
import GuideCosmosStaking from "./GuideCosmosStaking";
import GuideCosmosQuiz from "./GuideCosmosQuiz";
import "./cosmos.css";

/**
 * Guía «Qué es Cosmos (ATOM)» (27-12-2026).
 * Consulta objetivo: «qué es cosmos atom».
 *
 * «Cosmos» también es el universo: el H1 y la primera frase dicen que se habla
 * de blockchains. La confusión que se aclara antes que nada: Cosmos es la
 * tecnología y ATOM, la moneda de una sola red.
 *
 * Lo que tiene y las demás no: la inflación real del 12,8 % corregida el
 * 11-12-2026, lo que queda del staking al descontarla (con calculadora), el fin
 * de la seguridad compartida, qué cadenas se han ido y cuánto dinero mueve IBC.
 *
 * LO QUE CADUCA, y de dónde sale cada cifra (todo leído el 27-12-2026; el
 * detalle, en informes/guia-cosmos-hoja-de-datos.md):
 *  · Suministro, inflación, staking, validadores, castigos y votaciones: la
 *    propia cadena (cosmos-rest.publicnode.com, altura 34.527.500).
 *  · Precio, puesto y máximo: CoinGecko.
 *  · Volumen de IBC y dinero depositado: DefiLlama.
 *  · Calendario del rediseño: foro oficial, hilo 17617. Votos previstos en
 *    enero y febrero de 2027: tras cada uno, revisar el apartado 5.
 *  · 12-1-2027: Circle pausa USDC en Noble. Pasada la fecha, cambia el aviso
 *    del apartado 7.
 *  · IBC con Ethereum, en pausa desde el 10-12-2026: comprobar si ha vuelto.
 * Al revisarla se cambian también las constantes de GuideCosmosStaking y el quiz.
 */
export const metadata = metadatosGuia("cosmos", {
  alternates: { canonical: "/guias/cosmos" },
  title: "Qué es Cosmos (ATOM): staking, IBC y riesgos",
  description:
    "Qué es Cosmos (ATOM) y por qué la red no es la moneda: cuánto queda del staking al descontar la inflación, qué cambia en ATOM y qué cadenas se han ido.",
  openGraph: {
    title: "Qué es Cosmos (ATOM): la red no es la moneda",
    description:
      "Qué hace ATOM y qué no, cuánto deja el staking de verdad, con calculadora, las votaciones que vienen y los sustos de 2026. Con quiz.",
    type: "article",
  },
});

const SLUG = "cosmos";

const SECCIONES = [
  { id: "que-es", label: "Qué es" },
  { id: "como-funciona", label: "Cómo funciona" },
  { id: "usos", label: "Para qué se usa" },
  { id: "moneda", label: "La moneda ATOM" },
  { id: "emision", label: "Cuántos se crean" },
  { id: "staking", label: "Staking" },
  { id: "mover", label: "Mover y vender" },
  { id: "espana", label: "Desde España" },
  { id: "riesgos", label: "Riesgos" },
  { id: "preguntas", label: "Preguntas" },
  { id: "quiz", label: "Quiz" },
];

/** Dinero movido por IBC en noviembre. DefiLlama, sin envíos de más de 1 M$. `ancho`: cifra / 1.304 × 100. */
const IBC = [
  { nombre: "Noviembre de 2024", que: "El punto de partida", cifra: "1.304 M$", ancho: 100 },
  { nombre: "Noviembre de 2025", que: "Un año después", cifra: "398 M$", ancho: 30 },
  { nombre: "Noviembre de 2026", que: "Dos años después", cifra: "295 M$", ancho: 23 },
];

/** Reparto del staking. Leído en la cadena el 27-12-2026. `ancho`: cifra / 19,23 × 100. */
const VALIDADORES = [
  { nombre: "Coinbase", que: "Exchange", cifra: "19,2 %", ancho: 100 },
  { nombre: "Kiln", que: "Empresa de staking", cifra: "7,5 %", ancho: 39 },
  { nombre: "Upbit", que: "Exchange", cifra: "7,4 %", ancho: 39 },
  { nombre: "Kraken", que: "Exchange", cifra: "5,2 %", ancho: 27 },
  { nombre: "Everstake", que: "Empresa de staking", cifra: "4,2 %", ancho: 22 },
  { nombre: "Figment", que: "Empresa de staking", cifra: "3,7 %", ancho: 19 },
  { nombre: "Binance", que: "Exchange", cifra: "2,9 %", ancho: 15 },
];

export default async function CosmosPage() {
  const d = await datosDeGuia(SLUG);

  return (
    <div className="gbc-wrap">
      <GuideBreadcrumbJsonLd slug={SLUG} />
      <SiteNav {...d.nav} />

      <header className="gbc-hero">
        <h1 className="gbc-hero-title">
          Qué es Cosmos (ATOM):<br />
          <span className="gbc-hero-gold">la red no es la moneda</span>
        </h1>
        <p className="gbc-respuesta">
          <strong>Cosmos es un juego de herramientas para crear blockchains y conectarlas entre sí.</strong> ATOM es la moneda
          de una sola de esas redes, Cosmos Hub. Muchos proyectos usan la tecnología sin tocar ATOM, así que uno puede
          crecer y el otro no. El 27 de diciembre de 2026 ATOM valía 0,88 €, un 97,7 % menos que en su máximo de 2022.
        </p>
        <p className="gbc-revisado">Revisada el <strong>27 de diciembre de 2026</strong> · Staking y emisión leídos ese día en la propia red</p>
      </header>

      <GuiaIndice slug={SLUG} secciones={SECCIONES} />

      {/* ── 1 ── */}
      <GuiaSeccion
        id="que-es"
        n={1}
        color="cielo"
        rotulo="Lo básico"
        titulo="Qué es Cosmos y qué es ATOM"
        enUnaLinea="Cosmos es la tecnología, Cosmos Hub es una red hecha con ella y ATOM es la moneda de esa red."
      >
        <div className="gbc-body">
          <p>
            La mayoría de las criptomonedas tienen una red y una moneda. Cosmos no funciona así, y de ahí sale casi toda la
            confusión. Bajo ese nombre hay tres cosas distintas:
          </p>
        </div>
        <PanelDatos color="cielo" rotulo="No las mezcles" titulo="Un nombre, tres cosas">
          <ul className="cos-fichas gbc-pasteles">
            <li><small>La tecnología</small><h3>Cosmos</h3><p>Programas de código abierto para montar una <Termino slug="blockchain">blockchain</Termino> propia y conectarla con otras. Cualquiera puede usarlos sin comprar nada.</p></li>
            <li><small>Una red concreta</small><h3>Cosmos Hub</h3><p>La primera que se hizo con esas piezas. Funciona desde marzo de 2019 y tiene sus propias reglas y sus propios votos.</p></li>
            <li><small>Una moneda</small><h3>ATOM</h3><p>La de Cosmos Hub, y de ninguna más. Es lo que compras en un <Termino slug="exchange">exchange</Termino> cuando buscas «Cosmos».</p></li>
          </ul>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Piensa en un fabricante de ladrillos con un edificio propio. Medio barrio puede construirse con sus ladrillos,
            pero comprar un piso en su edificio no te da parte de los demás. ATOM es ese piso.
          </p>
          <h3 className="gbc-sub">Quién está detrás</h3>
          <p>
            Lo fundaron Jae Kwon y Ethan Buchman. Hoy el dinero lo administra la Interchain Foundation, una fundación suiza
            sin ánimo de lucro. El trabajo técnico lo lleva Cosmos Labs, una empresa que es suya al 100 %. La fundación la
            compró a finales de 2024, cuando se llamaba Skip, y le puso el nombre actual en septiembre de 2025.
          </p>
          <p>
            Su web se dirige hoy sobre todo a bancos y empresas que quieren su propia red. Es buen negocio para los ladrillos.
            Que lo sea para ATOM es otra cuestión, y la vemos en el apartado 4.
          </p>
        </div>
        <p className="gbc-fuente">
          Estructura y nombres: Cosmos Labs, 4 de septiembre de 2025. Red principal: marzo de 2019, CoinDesk y TechCrunch.
          Precio y máximo: CoinGecko, 27 de diciembre de 2026.
        </p>
      </GuiaSeccion>

      {/* ── 2 ── */}
      <GuiaSeccion
        id="como-funciona"
        n={2}
        color="lila"
        rotulo="Por dentro"
        titulo="Cómo funciona Cosmos: cadenas sueltas que se hablan"
        enUnaLinea="Cada cadena se gobierna y se protege sola; IBC es el idioma que comparten para enviarse monedas."
      >
        <div className="gbc-body">
          <p>
            En <Link href="/guias/ethereum">Ethereum</Link> o en <Link href="/guias/solana">Solana</Link>, miles de aplicaciones
            comparten la misma red. En Cosmos, cada proyecto puede tener la suya: decide sus comisiones, su moneda y quién la
            mantiene. <Link href="/guias/avalanche">Avalanche</Link> persigue una idea parecida.
          </p>
          <p>La caja de herramientas tiene tres piezas:</p>
          <ul>
            <li><strong>Cosmos SDK.</strong> Las piezas de la aplicación: cuentas, votaciones, <Termino slug="staking">staking</Termino>. Se montan y se cambian como bloques.</li>
            <li><strong>CometBFT.</strong> El motor que pone de acuerdo a los <Termino slug="validador">validadores</Termino>, los ordenadores que confirman cada bloque. En Cosmos Hub sale uno cada 5,6 segundos.</li>
            <li><strong>IBC.</strong> El protocolo con el que dos cadenas se envían monedas y mensajes.</li>
          </ul>
          <h3 className="gbc-sub">IBC, sin tecnicismos</h3>
          <p>
            Envías 10 ATOM a otra cadena. Cosmos Hub los guarda bajo llave y manda un aviso. La otra cadena comprueba ese
            aviso por sí misma y te entrega un vale por 10 ATOM. Cuando devuelves el vale, se rompe, y tus ATOM se
            liberan.
          </p>
          <p>
            La diferencia con muchos <Termino slug="bridge">puentes</Termino> es quién vigila. Aquí no hay un grupo de personas
            con las llaves de una caja común: cada cadena lleva la cuenta de la otra. Eso quita un intermediario, pero deja
            un riesgo: el vale vale lo que valga la seguridad de las dos cadenas.
          </p>
          <p>
            IBC también llega a Ethereum, aunque <strong>esa conexión estaba en pausa desde el 10 de diciembre de 2026</strong>.
            La pararon por precaución, tras un aviso de la Ethereum Foundation sobre una pieza de criptografía. No constan
            pérdidas.
          </p>
        </div>
        <p className="gbc-fuente">
          Funcionamiento: documentación de Cosmos e IBC. Tiempo por bloque: medido entre los bloques 34.300.000 y 34.527.500.
          Pausa con Ethereum: Cosmos Labs, diciembre de 2026.
        </p>
      </GuiaSeccion>

      {/* ── 3 ── */}
      <GuiaSeccion
        id="usos"
        n={3}
        color="menta"
        rotulo="Lo que hay hoy"
        titulo="Para qué se usa: quién construye con Cosmos"
        enUnaLinea="La tecnología está muy repartida, pero el dinero no pasa por Cosmos Hub, y por IBC circula mucho menos que hace dos años."
      >
        <div className="gbc-body">
          <p>
            Cosmos dice que más de 200 cadenas usan sus herramientas. Es una cifra suya. Lo que sí se puede comprobar es con qué
            moneda se protege cada una, porque está escrito en la propia red. Estas son algunas conocidas:
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Red hecha con Cosmos</th><th>A qué se dedica</th><th>Se protege con</th></tr></thead>
            <tbody>
              <tr><td><strong>dYdX</strong></td><td>Mercado de futuros</td><td>DYDX</td></tr>
              <tr><td><strong><Link href="/guias/injective">Injective</Link></strong></td><td>Finanzas y mercados</td><td>INJ</td></tr>
              <tr><td><strong>Celestia</strong></td><td>Guarda los datos de otras cadenas</td><td>TIA</td></tr>
              <tr><td><strong>Cronos POS</strong></td><td>La red de Crypto.com</td><td>CRO</td></tr>
              <tr><td><strong>Osmosis</strong></td><td>Cambio de monedas entre cadenas</td><td>OSMO</td></tr>
              <tr><td><strong>Cosmos Hub</strong></td><td>La red original</td><td>ATOM</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body">
          <p>
            Solo una fila lleva ATOM. Y tampoco es donde está el dinero. En las aplicaciones de Cosmos Hub había depositados
            unos 83.000 dólares el 27 de diciembre. En Provenance, otra red hecha con las mismas herramientas, 212 millones.
          </p>
          <h3 className="gbc-sub">Cuánto dinero mueve IBC</h3>
          <p>
            Bastante menos que antes. Esta es la suma de lo enviado en tres noviembres. No incluye las transferencias de más de
            un millón de dólares, que la fuente descarta:
          </p>
        </div>
        <PanelDatos color="menta" rotulo="Envíos por IBC" titulo="De 1.304 a 295 millones de dólares en dos años">
          <ul className="cos-barras gbc-pasteles">
            {IBC.map((r) => (
              <li key={r.nombre}>
                <span className="cos-barra-nombre">{r.nombre}<small>{r.que}</small></span>
                <span className="cos-barra" aria-hidden="true"><i style={{ width: `${r.ancho}%` }} /></span>
                <strong>{r.cifra}</strong>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Diciembre iba peor: 51 millones hasta el día 26. La caída coincide con el cierre o la marcha de varias cadenas
            conocidas. Las verás en el apartado 7.
          </p>
        </div>
        <p className="gbc-fuente">
          Moneda de cada red: leída en la cadena, 27 de diciembre de 2026. Dinero depositado y volumen de IBC: DefiLlama, mismo
          día. Las 200 cadenas: cosmos.network.
        </p>
      </GuiaSeccion>

      {/* ── 4 ── */}
      <GuiaSeccion
        id="moneda"
        n={4}
        color="amarillo"
        rotulo="Lo que compras"
        titulo="Para qué sirve ATOM, y para qué no"
        enUnaLinea="ATOM protege Cosmos Hub, paga sus comisiones y vota; varios intentos de darle más uso se han parado o rechazado."
      >
        <div className="gbc-body">
          <p>
            Con ATOM puedes hacer tres cosas: pagar comisiones en Cosmos Hub, que son de milésimas de ATOM; ponerlo en staking
            a cambio de más ATOM; y votar. No recibes nada de lo que ganen dYdX, Injective ni las demás.
          </p>
          <p>
            El 27 de diciembre valía 0,88 € y ocupaba el puesto 94 por{" "}
            <Termino slug="market-cap">capitalización</Termino>, con 482 millones de euros. Su{" "}
            <Termino slug="ath">máximo histórico</Termino> fue de 38,15 €, el 16 de enero de 2022.
          </p>
          <h3 className="gbc-sub">Los intentos de darle más valor</h3>
          <p>
            El propio proyecto sabe que este es su punto débil. Lleva años buscando que el éxito de la tecnología acabe en ATOM.
            Así ha ido:
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>La idea</th><th>Qué pasó</th></tr></thead>
            <tbody>
              <tr><td><strong>«ATOM 2.0»</strong>, un rediseño completo (propuesta 82)</td><td>Rechazada en noviembre de 2022. Más votos a favor que en contra, pero el 37,4 % fueron vetos, y basta con un tercio</td></tr>
              <tr><td><strong>Seguridad compartida</strong>: que ATOM protegiera a otras cadenas y cobrara por ello</td><td>Estrenada en 2023. Neutron, una de las cadenas protegidas, se fue en 2025. Se eliminó del programa en 2026</td></tr>
              <tr><td><strong>Aplicaciones como las de Ethereum</strong> en Cosmos Hub, con la <Termino slug="evm">EVM</Termino></td><td>Anunciado y cancelado en 2025</td></tr>
              <tr><td><strong>Abrir la red a los <Termino slug="smart-contract">contratos</Termino> de cualquiera</strong></td><td>Abierta en agosto de 2025. Cerrada otra vez el 21 de diciembre de 2026, tras dos fallos graves</td></tr>
              <tr><td><strong>Fusionar Osmosis</strong> con Cosmos Hub</td><td>Rechazada en abril de 2026, con más noes que síes</td></tr>
            </tbody>
          </table>
        </div>
        <GuiaCaptura archivo="/capturas/cosmos/sin-cadenas.webp">
          La documentación oficial lo dice en el primer aviso: Cosmos Hub ya no protege a otras cadenas. También avisa de que
          muchas guías antiguas siguen contando lo contrario.
        </GuiaCaptura>
        <p className="gbc-fuente">
          Propuestas 82, 1007, 1029 y 1065: resultado leído en la cadena. Fin de la seguridad compartida: documentación de Cosmos
          Hub, versión 28. Cancelación de la EVM: Blockworks, julio de 2025. Precio: CoinGecko.
        </p>
      </GuiaSeccion>

      <GuiaAnuncio producto="portfolio" variante="compacto" estado={d.estado} />

      {/* ── 5 ── */}
      <GuiaSeccion
        id="emision"
        n={5}
        color="cielo"
        rotulo="Los ATOM nuevos"
        titulo="Cuántos ATOM se crean, y qué se va a votar"
        enUnaLinea="No hay un máximo de ATOM: cada año se crea en torno a un 10 % más, y su rediseño solo ha dado el primero de cuatro pasos."
      >
        <div className="gbc-body">
          <p>
            Hay 549,3 millones de ATOM y ningún tope. La red fabrica monedas nuevas en cada bloque para pagar el staking. Es su{" "}
            <Termino slug="inflacion">inflación</Termino>, y se mueve entre el 7 % y el 10 %. Baja cuando más de dos tercios
            de los ATOM están en staking. Hoy es el 63,5 %, así que está en el máximo.
          </p>
          <p>
            Un 10 % son <strong>54,9 millones de ATOM nuevos al año</strong>. Al precio de hoy, unos 48 millones de euros que
            alguien tiene que comprar, o guardar, para que el precio no baje.
          </p>
          <h3 className="gbc-sub">El 10 % era un 12,8 %</h3>
          <p>
            En noviembre de 2023 se votó bajar el máximo del 20 % al 10 % (propuesta 848). Salió por poco: un 41 % a favor,
            un 38,5 % entre noes y vetos, y el resto, abstenciones. Pero la red siguió creando de más durante años.
          </p>
          <p>
            La causa era un ajuste viejo. El programa calculaba 4,36 millones de bloques al año y la red ya hacía unos 5,6
            millones. Cada bloque extra traía su paga, y la inflación real rondaba el 12,8 %. Se corrigió con la propuesta 1063,
            aprobada el 11 de diciembre de 2026.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/cosmos/propuesta-inflacion.webp">
          La propuesta 1063 en el explorador. El texto admite que la red creaba en torno a un 12,8 % al año, y no el 10 %
          aprobado.
        </GuiaCaptura>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <h3 className="gbc-sub">Lo que viene</h3>
          <p>
            Ese arreglo es el primero de cuatro pasos que Cosmos Labs presentó en noviembre. Los otros tres <strong>no están
            aprobados</strong>. Las fechas son las previstas:
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Paso</th><th>Qué propone</th><th>Cuándo se votaría</th></tr></thead>
            <tbody>
              <tr><td><strong>1</strong></td><td>Corregir el cálculo de la emisión</td><td>Hecho: 11 de diciembre de 2026</td></tr>
              <tr><td><strong>2</strong></td><td>Un pequeño extra para quien no saca sus recompensas y las vuelve a poner</td><td>Finales de enero de 2027</td></tr>
              <tr><td><strong>3</strong></td><td>Bajar la inflación, pero solo cuando la red tenga ingresos</td><td>Febrero de 2027</td></tr>
              <tr><td><strong>4</strong></td><td>Decidir a qué se dedica Cosmos Hub: emitir y distribuir activos</td><td>Finales de febrero de 2027</td></tr>
            </tbody>
          </table>
        </div>
        <GuiaCaptura archivo="/capturas/cosmos/hoja-de-ruta.webp">
          La hoja de ruta en el foro oficial. Es una propuesta abierta a debate, y así lo dice: ese día no cambiaba nada.
        </GuiaCaptura>
        <p className="gbc-fuente">
          Suministro, inflación y votos: leídos en la cadena, 27 de diciembre de 2026. Calendario: Cosmos Labs, foro de Cosmos
          Hub, 26 de noviembre de 2026.
        </p>
      </GuiaSeccion>

      {/* ── 6 ── */}
      <GuiaSeccion
        id="staking"
        n={6}
        color="lila"
        rotulo="Haz tus cuentas"
        titulo="Staking de ATOM: cuánto queda de verdad"
        enUnaLinea="Paga cerca de un 14,7 % anual en ATOM, pero la inflación se come más de dos tercios y salir tarda 21 días."
      >
        <div className="gbc-body">
          <p>
            Hacer staking aquí es <Termino slug="delegacion">delegar</Termino>: prestas el peso de tus ATOM a un validador y
            cobras una parte de lo que gana. Los ATOM siguen siendo tuyos y el validador no puede gastarlos.
          </p>
          <p>
            La cuenta sale de la propia red. Los ATOM nuevos, menos un 2 % que va a un bote común, se reparten entre los 349
            millones en staking. Eso da un <strong>15,4 % anual</strong>. El validador cobra su comisión, del 5 % como mínimo, y
            te queda un <strong>14,7 %</strong>.
          </p>
          <p>
            Suena muy bien hasta que miras de dónde sale. Son monedas recién creadas, y también las recibe el vecino. Si tienes un
            14,7 % más de ATOM pero hay un 10 % más en total, <strong>tu parte de la red solo crece un 4,2 %</strong>. Quien no
            hace staking va hacia atrás: pierde un 9,1 % de la suya.
          </p>
        </div>

        <Practica titulo="Un año de staking, con la inflación y el precio dentro">
          <GuideCosmosStaking />
        </Practica>

        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            <strong>Un ejemplo.</strong> Pones 1.000 ATOM, unos 878 €, con un validador que cobra el 5 %. En un año tienes 1.146
            ATOM. Si el precio cae a la mitad, como en los últimos doce meses, valen 503 €: 374 € menos que al empezar. Sin
            staking tendrías 439 €. Amortigua, pero no salva.
          </p>
          <p>
            El punto de equilibrio está en un 12,8 %. Si ATOM baja más que eso en un año, acabas con menos euros aunque hayas
            cobrado todo.
          </p>
        </div>

        <PanelDatos color="lila" rotulo="Antes de empezar" titulo="Lo que hay que saber del staking de ATOM">
          <ul className="cos-fichas es-pares gbc-pasteles">
            <li><small>Salir</small><h3>21 días</h3><p>Desde que pides la salida no cobras ni puedes vender. Puedes arrepentirte y cancelarla antes de que acabe.</p></li>
            <li><small>Cobrar</small><h3>A mano</h3><p>Las recompensas se acumulan, pero no se reinvierten solas. Hay que reclamarlas, y cada operación cuesta milésimas de ATOM.</p></li>
            <li><small>Castigo grave</small><h3>5 %</h3><p>Si tu validador firma dos veces el mismo bloque, lo expulsan y tú también pierdes un 5 %. De 1.000 ATOM, 50. Es el llamado <Termino slug="slashing">slashing</Termino>.</p></li>
            <li><small>Castigo leve</small><h3>0,01 %</h3><p>Por estar casi todo el tiempo apagado. Duele más lo otro: mientras no vuelve, no cobras.</p></li>
          </ul>
        </PanelDatos>

        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            El castigo grave es raro, pero existe: la red tiene nueve validadores expulsados para siempre desde 2019. Por eso
            conviene repartir entre dos o tres.
          </p>
          <h3 className="gbc-sub">Cómo elegir validador</h3>
          <ul>
            <li><strong>Mira la comisión.</strong> Más de la mitad cobra el mínimo, un 5 %. El de Coinbase cobra un 20 %, y con él te quedaría un 12,3 %.</li>
            <li><strong>Que no sea de los siete primeros.</strong> Ya suman la mitad de la red, y darles más la hace más frágil.</li>
            <li><strong>Que vote y no falle.</strong> El explorador enseña los bloques perdidos y en cuántas votaciones participa.</li>
          </ul>
          <p>
            Cambiar de validador es inmediato y no pasa por los 21 días. Eso sí, esos ATOM no podrán volver a cambiar hasta que
            pasen otros 21.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/cosmos/validadores.webp">
          La lista de validadores. «Onchain APR» es el rendimiento antes de comisión, y «Comm.», lo que se queda cada uno.
        </GuiaCaptura>
        <p className="gbc-fuente">
          Emisión, reparto, comisiones, castigos y plazos: leídos en la cadena, 27 de diciembre de 2026. Cambia cada día: si más
          gente hace staking, toca a menos. Precio: CoinGecko.
        </p>
      </GuiaSeccion>

      {/* ── 7 ── */}
      <GuiaSeccion
        id="mover"
        n={7}
        color="menta"
        rotulo="Paso a paso"
        titulo="Cómo mover y vender ATOM sin perderlo"
        enUnaLinea="Los dos errores caros son olvidar el memo al enviar a un exchange y dejar monedas en una cadena que cierra."
      >
        <PanelDatos color="menta" rotulo="De staking a euros" titulo="Vender ATOM, en cinco pasos">
          <ol className="cos-pasos gbc-pasteles">
            <li><h3>Reclama las recompensas</h3><p>Guarda la fecha y el precio de ese día: te harán falta para Hacienda.</p></li>
            <li><h3>Pide la salida del staking</h3><p>Empieza la cuenta de 21 días. Si crees que vas a necesitar el dinero, no lo dejes para el final.</p></li>
            <li><h3>Copia la dirección y el memo</h3><p>El exchange usa la misma dirección para todos sus clientes. El <Termino slug="memo">memo</Termino> es el número que dice que el ingreso es tuyo.</p></li>
            <li><h3>Haz una prueba pequeña</h3><p>Envía por la red Cosmos Hub. Cuando llegue, manda el resto con los mismos datos.</p></li>
            <li><h3>Vende y anota</h3><p>Apunta el precio de venta y las comisiones.</p></li>
          </ol>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Para guardarlos por tu cuenta necesitas una <Termino slug="wallet">cartera</Termino> compatible. La documentación
            oficial cita Keplr y Trust Wallet, y los dispositivos Ledger. Leap, que sale en muchas guías, cerró en mayo de 2026.
          </p>
          <h3 className="gbc-sub">Cadenas que han cerrado o se van</h3>
          <p>
            Si usas otras redes de Cosmos, revisa esta lista. Cuando una cadena se apaga, lo que quede dentro se puede quedar
            atascado.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Red</th><th>Qué ha pasado</th></tr></thead>
            <tbody>
              <tr><td><strong>Evmos</strong></td><td>Cerró en mayo de 2026</td></tr>
              <tr><td><strong>Noble</strong></td><td>Anunció en enero de 2026 que se marcha a una red propia de otro tipo</td></tr>
              <tr><td><strong>Akash</strong></td><td>Votó en noviembre de 2026 mudarse a Solana. De momento sigue en marcha</td></tr>
              <tr><td><strong>Stride</strong></td><td>Cierra su cadena. Era la principal opción de <Termino slug="staking-liquido">staking líquido</Termino> de ATOM</td></tr>
            </tbody>
          </table>
        </div>
        <GuiaNota color="amarillo">
          <div className="gbc-nota-titulo">Si tienes USDC en una red de Cosmos, mira esta fecha: 12 de enero de 2027</div>
          <div className="gbc-nota-cuerpo">
            <p>
              Buena parte del USDC de estas redes, una <Termino slug="stablecoin">stablecoin</Termino>, se emitió en Noble. Circle, su emisor, dejó de crearlo en octubre y
              ese día pausará el contrato. Sácalo antes. Después solo quedará pedir un reembolso a Circle, con condiciones, y lo
              que esté dentro de un fondo o un contrato podría no entrar.
            </p>
          </div>
        </GuiaNota>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Y una regla de IBC: <strong>vuelve por donde viniste</strong>. Si un ATOM pasó de Cosmos Hub a Osmosis, devuélvelo por
            el mismo camino. Por otra ruta te llega un vale distinto, que en muchos sitios no aceptan.
          </p>
        </div>
        <p className="gbc-fuente">
          Carteras y plazos: documentación de Cosmos Hub. USDC en Noble: Circle, 10 de septiembre de 2026, y CryptoSlate. Noble y
          Leap: The Block. Akash: propuesta 346, leída en su cadena. Evmos y Stride: prensa y avisos de los proyectos.
        </p>
      </GuiaSeccion>

      {/* ── 8 ── */}
      <GuiaSeccion
        id="espana"
        n={8}
        color="amarillo"
        rotulo="Si vives en España"
        titulo="Cosmos desde España: comprar ATOM y qué pide Hacienda"
        enUnaLinea="ATOM se compra con euros en Kraken, Bitvavo y Bit2Me; cada recompensa que reclamas tributa por lo que vale ese día."
      >
        <div className="gbc-body">
          <p>
            <strong>Comprar.</strong> El 27 de diciembre de 2026 ofrecían ATOM con euros Kraken, Bitvavo y Bit2Me, las tres
            autorizadas bajo <Termino slug="mica">MiCA</Termino>. En Kraken el pedido mínimo era de 4 ATOM, unos 3,50 €. Bitvavo
            cobraba 0,32 ATOM, unos 28 céntimos, por retirarlos.
          </p>
          <p><strong>Hacienda.</strong> Tener ATOM guardado no tributa. Esto sí cuenta:</p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Lo que haces</th><th>Lo que ve Hacienda</th></tr></thead>
            <tbody>
              <tr><td><strong>Cobras el staking</strong></td><td><Termino slug="rendimiento-del-capital-mobiliario">Rendimiento del capital mobiliario</Termino>, por su valor ese día (consulta V1766-22)</td></tr>
              <tr><td><strong>Pasas ATOM a otra cadena por IBC</strong></td><td>No hay venta: siguen siendo los mismos ATOM. Guarda el registro</td></tr>
              <tr><td><strong>Cambias ATOM por otra moneda</strong></td><td>Una <Termino slug="permuta">permuta</Termino>: tributa como una venta</td></tr>
              <tr><td><strong>Vendes ATOM por euros</strong></td><td><Termino slug="ganancia-patrimonial">Ganancia o pérdida</Termino>, con el método <Termino slug="fifo">FIFO</Termino></td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body">
          <p>
            <strong>Con números.</strong> Reclamas 100 ATOM cuando están a 0,88 €: declaras 88 € de rendimiento. Si meses después
            los vendes a 0,50 €, tienes además una pérdida de 38 €. Los 88 € se declaran igual.
          </p>
          <p>
            Sobre los envíos por IBC no conocemos una consulta concreta. Es la lectura lógica, porque sigues siendo dueño de lo
            mismo.
          </p>
        </div>
        <p className="gbc-fuente">
          Mercados: API de Kraken y Bitvavo y web de Bit2Me, 27 de diciembre de 2026. El método completo, en la guía de{" "}
          <Link href="/guias/fiscalidad-cripto-espana">fiscalidad de las criptomonedas en España</Link>.
        </p>
      </GuiaSeccion>

      {/* ── 9 ── */}
      <GuiaSeccion
        id="riesgos"
        n={9}
        color="coral"
        rotulo="Lo que puede salir mal"
        titulo="Los riesgos de Cosmos y ATOM, con lo que ya ha pasado"
        enUnaLinea="Dos paradas de la red en tres meses, un fallo que pudo crear ATOM sin límite y un precio que ha caído a la mitad en un año."
      >
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Cuándo</th><th>Qué pasó</th><th>Qué enseña</th></tr></thead>
            <tbody>
              <tr><td><strong>Agosto de 2026</strong></td><td>Un fallo en una pieza compartida costó unos 5,7 millones de dólares en seis cadenas. Cosmos Hub no la usaba</td><td>Compartir herramientas es compartir sus errores. El aviso había llegado en abril y se descartó</td></tr>
              <tr><td><strong>Septiembre de 2026</strong></td><td>Se descubrió un fallo que habría permitido crear ATOM sin límite. Se arregló antes de que nadie lo usara</td><td>Varios exchanges cortaron ingresos, retiradas o compraventa de ATOM durante parte de esos días</td></tr>
              <tr><td><strong>22 de septiembre de 2026</strong></td><td>Alguien tomó el control de una votación de Neutron y sacó 1,7 millones de ATOM. Los validadores pararon Cosmos Hub 25 horas y recuperaron 1,2 millones</td><td>Si la mayoría se pone de acuerdo, puede mover saldos ajenos. Aquí fue para devolverlos</td></tr>
              <tr><td><strong>30 de noviembre de 2026</strong></td><td>Otra parada, de 12 horas, para tapar un segundo fallo que nadie llegó a usar</td><td>Durante ese tiempo no podías mover ni vender desde tu cartera</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body">
          <h3 className="gbc-sub">El precio</h3>
          <p>
            En un año ATOM ha perdido un 50,4 % en euros. En los últimos 30 días cayó un 21,7 %, frente al 14,8 % de bitcoin. El
            4 de diciembre marcó su mínimo histórico, 0,83 €, en plena bajada general del mercado. No hemos encontrado una
            noticia propia que explique la diferencia, así que no te damos ninguna.
          </p>
          <h3 className="gbc-sub">Quién sostiene la red</h3>
          <p>
            Hay 180 validadores, pero el peso está en pocos. Con un tercio del total se puede frenar la red, y los tres primeros
            suman un 34,1 %. Buena parte son ATOM de clientes de exchanges.
          </p>
        </div>
        <PanelDatos color="coral" rotulo="El reparto del staking" titulo="Siete validadores tienen la mitad">
          <ul className="cos-barras gbc-pasteles">
            {VALIDADORES.map((r) => (
              <li key={r.nombre}>
                <span className="cos-barra-nombre">{r.nombre}<small>{r.que}</small></span>
                <span className="cos-barra" aria-hidden="true"><i style={{ width: `${r.ancho}%` }} /></span>
                <strong>{r.cifra}</strong>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <h3 className="gbc-sub">La polémica de los desarrolladores norcoreanos</h3>
          <p>
            En octubre de 2024, el cofundador Jae Kwon denunció que personas ligadas a Corea del Norte habían escrito buena parte
            del módulo de staking líquido, y que se instaló sin revisarlo lo suficiente. El responsable de aquel trabajo respondió que
            el código se rehízo antes de instalarlo.
          </p>
          <p>
            En junio de 2025, la empresa que hoy es Cosmos Labs confirmó otro caso: un colaborador con esos vínculos, activo
            entre 2022 y 2024. Dijo que las auditorías no encontraron fallos pendientes. Aquel módulo ya se sustituyó. No hemos
            encontrado pérdidas que se atribuyan a esto.
          </p>
        </div>
        <GuiaNota color="coral">
          <div className="gbc-nota-titulo">Nadie regala ATOM por votar</div>
          <div className="gbc-nota-cuerpo">
            <p>
              En 2026 se colaron en la página de votaciones de Cosmos Hub muchas propuestas falsas que anunciaban un reparto
              gratis. El engaño típico es llevarte a una web, pedirte una firma y vaciarte la cartera. Que algo aparezca en la votación oficial no lo hace oficial:
              cualquiera puede publicar una propuesta.
            </p>
          </div>
        </GuiaNota>
        <p className="gbc-fuente">
          Paradas: marcas de tiempo de los bloques. Fallos de septiembre y noviembre: Cosmos Labs, propuesta 1065. Neutron:
          propuesta 1058. Fallo de agosto y polémica de 2024: The Block. Validadores: leídos en la cadena, 27 de diciembre de
          2026. Precios: CoinGecko.
        </p>
        <DisclaimerRiesgo variante="general" />
      </GuiaSeccion>

      {/* ── 10 ── */}
      <GuiaSeccion
        id="preguntas"
        n={10}
        color="cielo"
        rotulo="Dudas sueltas"
        titulo="Preguntas frecuentes sobre Cosmos"
      >
        <div className="gbc-body cos-preguntas">
          <h3>¿Cosmos y ATOM son lo mismo?</h3>
          <p>No. Cosmos es la tecnología. ATOM es la moneda de Cosmos Hub, una de las redes hechas con ella.</p>
          <h3>Si una red de Cosmos triunfa, ¿sube ATOM?</h3>
          <p>No tiene por qué. Cada red tiene su moneda y sus ingresos, y no paga nada a quien tiene ATOM.</p>
          <h3>¿Cuántos ATOM habrá como máximo?</h3>
          <p>No hay máximo. El 27 de diciembre existían 549,3 millones y se creaban unos 54,9 millones más al año.</p>
          <h3>¿Puedo perder ATOM haciendo staking?</h3>
          <p>Sí, si castigan a tu validador: un 5 % en el caso grave. Lo más habitual es otra pérdida, la del precio mientras esperas los 21 días.</p>
          <h3>¿ATOM puede volver a 38 €?</h3>
          <p>Nadie lo sabe. Con los ATOM que hay hoy, ese precio supondría valer unos 21.000 millones de euros, más de 43 veces lo de ahora. Y cada año hay más monedas entre las que repartir.</p>
          <h3>¿Tiene algo que ver con el universo o con la serie Cosmos?</h3>
          <p>Solo el nombre.</p>
        </div>
      </GuiaSeccion>

      <GuiaAnuncio producto="cursos" estado={d.estado} />

      <section id="quiz" className="gbc-section">
        <div className="gbc-gc">
          <h2 className="sr-only">Quiz: comprueba lo que has aprendido sobre Cosmos</h2>
          {d.isRegistered ? <GuideCosmosQuiz /> : <GuideQuizCuenta slug={SLUG} />}
        </div>
      </section>

      <GuiaFinal slug={SLUG}>
        <GuideInteractions {...d.interacciones} />
      </GuiaFinal>

      <Footer />
    </div>
  );
}
