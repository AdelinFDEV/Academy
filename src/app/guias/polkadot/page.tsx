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
import GuidePolkadotStaking from "./GuidePolkadotStaking";
import GuidePolkadotQuiz from "./GuidePolkadotQuiz";
import "./polkadot.css";

/**
 * Guía «Qué es Polkadot» (27-12-2026).
 * Consulta objetivo: «qué es polkadot».
 *
 * Lo que tiene y las demás no: las reglas de 2026 leídas en la propia cadena
 * (tope de 2.100 millones, retirada en 2 días, 320 validadores), la cuenta del
 * staking menos la emisión, cuántas cadenas producen bloques de verdad y
 * quién se ha ido. Muchas webs siguen contando 28 días, subastas y emisión
 * sin límite.
 *
 * LO QUE CADUCA, y de dónde sale cada cifra (todo leído el 27-12-2026; el
 * detalle, en informes/guia-polkadot-hoja-de-datos.md):
 *  · DOT emitidos, en staking, premios por día, mínimos, validadores, días de
 *    retirada y cadenas activas: la propia red, por su RPC público (Asset Hub
 *    y Relay Chain).
 *  · Emisión por tramos: referéndum 1710, contrastado con los DOT creados en
 *    30 días. El siguiente recorte es en marzo de 2028.
 *  · Precio, puesto, máximo y mínimo: CoinGecko. Dinero en aplicaciones:
 *    DefiLlama. ETF: la ficha de 21Shares.
 *  · JAM («mediados de 2027»): blog de Parity, 9-12-2026.
 *  · Desde enero de 2027 puede cambiar el reparto de la emisión (Metanode).
 *    El premio de quien delega no cambiaría.
 * Al revisarla se cambian también las constantes de GuidePolkadotStaking y el quiz.
 */
export const metadata = metadatosGuia("polkadot", {
  alternates: { canonical: "/guias/polkadot" },
  title: "Qué es Polkadot (DOT): staking, tope y uso real",
  description:
    "Qué es Polkadot (DOT) y cómo funciona hoy: el tope de 2.100 millones, el staking que se retira en 2 días, cuánto rinde de verdad y qué cadenas se han ido.",
  openGraph: {
    title: "Qué es Polkadot (DOT): cómo funciona, cuánto rinde su staking y quién lo usa",
    description:
      "La red que presta su seguridad a otras cadenas, con las reglas de 2026 leídas en la propia red: tope de emisión, retirada en 2 días y uso real. Con calculadora y quiz.",
    type: "article",
  },
});

const SLUG = "polkadot";

const SECCIONES = [
  { id: "que-es", label: "Qué es" },
  { id: "como-funciona", label: "Cómo funciona" },
  { id: "coretime", label: "Subastas y coretime" },
  { id: "uso", label: "Quién lo usa" },
  { id: "moneda", label: "La moneda DOT" },
  { id: "staking", label: "Staking" },
  { id: "jam", label: "JAM y el futuro" },
  { id: "espana", label: "Desde España" },
  { id: "riesgos", label: "Riesgos" },
  { id: "preguntas", label: "Preguntas" },
  { id: "quiz", label: "Quiz" },
];

const PIEZAS = [
  {
    nombre: "Relay Chain",
    para: "La cadena que vigila",
    texto: "Reúne a los validadores y comprueba los bloques de todas las demás. No la usas directamente: es el vigilante del edificio.",
  },
  {
    nombre: "Polkadot Hub",
    para: "La cadena donde está tu dinero",
    texto: <>Aquí viven tus DOT, el <Termino slug="staking">staking</Termino>, las votaciones y los <Termino slug="smart-contract">contratos inteligentes</Termino>. Por dentro se llama Asset Hub.</>,
  },
  {
    nombre: "Parachains",
    para: "Las cadenas de los proyectos",
    texto: <>Cada <Termino slug="parachain">parachain</Termino> tiene su función, sus reglas y, a menudo, su moneda. Alquila la vigilancia de la Relay Chain en vez de montar la suya.</>,
  },
];

/** DefiLlama, 27-12-2026. `ancho`: cifra / 30,5 × 100. */
const DINERO = [
  { nombre: "Hydration", que: "Intercambio y préstamos", cifra: "30,5 M$", ancho: 100 },
  { nombre: "Bifrost", que: <Termino slug="staking-liquido">Staking líquido</Termino>, cifra: "1,6 M$", ancho: 5.2 },
  { nombre: "Astar", que: "Contratos inteligentes", cifra: "0,7 M$", ancho: 2.4 },
];

/** 13,14 % al año de lo que falta al empezar cada tramo de dos años. `ancho`: cifra / 120 × 100. */
const EMISION = [
  { nombre: "Hasta marzo de 2026", cifra: "120 M", ancho: 100 },
  { nombre: "2026 a 2028", cifra: "55,9 M", ancho: 46.6 },
  { nombre: "2028 a 2030", cifra: "41,2 M", ancho: 34.4 },
  { nombre: "2030 a 2032", cifra: "30,4 M", ancho: 25.3 },
  { nombre: "2032 a 2034", cifra: "22,4 M", ancho: 18.7 },
];

export default async function PolkadotPage() {
  const d = await datosDeGuia(SLUG);

  return (
    <div className="gbc-wrap">
      <GuideBreadcrumbJsonLd slug={SLUG} />
      <SiteNav {...d.nav} />

      <header className="gbc-hero">
        <h1 className="gbc-hero-title">
          Qué es Polkadot (DOT)<br />
          <span className="gbc-hero-gold">y qué queda de su idea de unir cadenas</span>
        </h1>
        <p className="gbc-respuesta">
          <strong>Polkadot es una red que presta su seguridad a otras cadenas de bloques, y DOT es su criptomoneda.</strong>{" "}
          Un proyecto monta su propia cadena, y los validadores de Polkadot la vigilan por él. DOT sirve para pagar
          comisiones, votar y hacer staking, que hoy da un 2,8 % al año mientras la cantidad de DOT crece un 3,3 %.
          En 2026 cambió casi todo: hay un tope de monedas, se retira en unos 2 días y varios proyectos se han ido.
        </p>
        <p className="gbc-revisado">Revisada el <strong>27 de diciembre de 2026</strong> · Datos leídos en la propia red ese día</p>
      </header>

      <GuiaIndice slug={SLUG} secciones={SECCIONES} />

      {/* ── 1 ── */}
      <GuiaSeccion
        id="que-es"
        n={1}
        color="cielo"
        rotulo="Lo básico"
        titulo="Qué es Polkadot y quién está detrás"
        enUnaLinea="Polkadot es una red de 2020, creada por Gavin Wood, que vigila las cadenas de otros; su moneda DOT vale un 98,9 % menos que en su máximo."
      >
        <div className="gbc-body">
          <p>
            Piensa en un edificio de oficinas con vigilante. Cada empresa decora su planta como quiere, pero nadie
            contrata su propia seguridad: es la misma para todas. Polkadot es ese edificio. Las oficinas son{" "}
            <Termino slug="blockchain">blockchains</Termino> independientes, y el vigilante, los{" "}
            <Termino slug="validador">validadores</Termino> de Polkadot.
          </p>
          <p>
            ¿Por qué hace falta? Una cadena nueva es fácil de atacar, porque protegerla exige mucho dinero bloqueado.
            Polkadot le presta el suyo desde el primer día. A eso lo llama seguridad compartida. Y como todas
            comparten vigilante, pueden enviarse mensajes y monedas entre ellas: es la{" "}
            <Termino slug="interoperabilidad">interoperabilidad</Termino>.
          </p>
          <p>
            La ideó Gavin Wood, cofundador de <Link href="/guias/ethereum">Ethereum</Link>, que publicó el proyecto en
            2016. La red arrancó el 26 de mayo de 2020. Hay dos nombres que conviene distinguir: la{" "}
            <strong>Web3 Foundation</strong>, una fundación suiza que la impulsa, y <strong>Parity Technologies</strong>,
            la empresa que ha escrito gran parte de su tecnología. Wood volvió a dirigir Parity en agosto de 2025.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Polkadot en cifras</th><th>27 de diciembre de 2026</th></tr></thead>
            <tbody>
              <tr><td><strong>Precio de 1 DOT</strong></td><td>0,50 euros (0,54 dólares)</td></tr>
              <tr><td><strong><Termino slug="market-cap">Capitalización</Termino></strong></td><td>Unos 860 millones de euros, puesto 67</td></tr>
              <tr><td><strong><Termino slug="ath">Máximo histórico</Termino></strong></td><td>47,60 euros, el 4 de noviembre de 2021: hoy está <strong>un 98,9 %</strong> por debajo</td></tr>
              <tr><td><strong><Termino slug="atl">Mínimo histórico</Termino></strong></td><td>0,43 euros, el 5 de diciembre de 2026</td></tr>
              <tr><td><strong>DOT creados</strong></td><td>1.718,6 millones de un máximo de 2.100</td></tr>
              <tr><td><strong>Validadores</strong></td><td>320 (eran 600 a principios de noviembre)</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">
          Precio, puesto, máximo y mínimo: CoinGecko. DOT creados, validadores y fecha de arranque: lectura propia de la
          red. Vuelta de Wood: blog de Parity, agosto de 2025.
        </p>
      </GuiaSeccion>

      {/* ── 2 ── */}
      <GuiaSeccion
        id="como-funciona"
        n={2}
        color="lila"
        rotulo="Cómo está montada"
        titulo="Cómo funciona Polkadot: una cadena vigila y las demás trabajan"
        enUnaLinea="La Relay Chain vigila, las parachains hacen el trabajo y tus DOT viven en Polkadot Hub desde el 4 de noviembre de 2025."
      >
        <div className="gbc-body">
          <p>
            Polkadot reparte el trabajo entre tres tipos de cadena. Como cada una avanza a la vez que las demás, un
            atasco en una no frena al resto.
          </p>
        </div>
        <PanelDatos color="cielo" rotulo="Las tres piezas" titulo="Quién hace qué dentro de Polkadot">
          <ul className="dot-piezas gbc-pasteles">
            {PIEZAS.map((p) => (
              <li key={p.nombre}>
                <h3>{p.nombre}</h3>
                <small>{p.para}</small>
                <p>{p.texto}</p>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <div className="gbc-body">
          <h3 className="gbc-sub">Quién vigila a los vigilantes</h3>
          <p>
            Polkadot usa <Termino slug="prueba-de-participacion">prueba de participación</Termino>: los validadores
            dejan DOT como fianza, y si hacen trampa pierden una parte. Desde 2026 cada uno tiene que poner al menos
            10.000 DOT suyos. Quien no quiere montar un ordenador apoya con sus DOT a los validadores que elija. A
            esa persona Polkadot la llama <strong>nominador</strong>.
          </p>
          <h3 className="gbc-sub">Tus DOT se mudaron, y no tuviste que hacer nada</h3>
          <p>
            Hasta 2025, los saldos y el staking estaban en la Relay Chain. El 4 de noviembre de 2025 pasaron a Asset
            Hub: 1.633 millones de DOT y 1,5 millones de cuentas en menos de nueve horas. Desde el 27 de enero de 2026,
            ese mismo sitio ejecuta contratos escritos para Ethereum, y la marca lo llama Polkadot Hub.
          </p>
        </div>
        <GuiaNota color="coral">
          <div className="gbc-nota-titulo">El error típico: creer que tus DOT han desaparecido</div>
          <div className="gbc-nota-cuerpo">
            <p>
              Una <Termino slug="wallet">cartera</Termino> sin actualizar sigue mirando la Relay Chain y puede marcar
              cero. Tus DOT están en Asset Hub, con tu misma dirección. Actualiza la cartera antes de nada, y no
              escribas tu <Termino slug="seed-phrase">frase de recuperación</Termino> en ninguna web que prometa «migrarlos»: esa migración ya se hizo sola.
            </p>
          </div>
        </GuiaNota>
        <p className="gbc-fuente">
          Mudanza: informe de la migración en el foro oficial de Polkadot, noviembre de 2025. Contratos: blog de Parity,
          27 de enero de 2026. Fianza mínima: lectura propia de la red.
        </p>
      </GuiaSeccion>

      {/* ── 3 ── */}
      <GuiaSeccion
        id="coretime"
        n={3}
        color="menta"
        rotulo="Lo que muchas webs cuentan mal"
        titulo="Las subastas de parachains ya no existen: ahora se alquila coretime"
        enUnaLinea="Una cadena ya no gana una subasta para entrar en Polkadot: compra coretime, tiempo de vigilancia, en bloques de 28 días o según lo use."
      >
        <div className="gbc-body">
          <p>
            Si lees que para entrar en Polkadot hay que ganar una subasta, el texto es antiguo. Las subastas empezaron en
            noviembre de 2021 y dejaban los DOT inmovilizados casi dos años. La primera la ganó Acala con 32,5
            millones de DOT, prestados en su mayoría por sus seguidores.
          </p>
          <p>
            Desde septiembre de 2024 se vende <strong>coretime</strong>: tiempo de trabajo de los validadores. Es la
            diferencia entre dejar una fianza enorme por un local y alquilarlo por meses.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th></th><th>Antes: subasta</th><th>Ahora: coretime</th></tr></thead>
            <tbody>
              <tr><td><strong>Qué se hace</strong></td><td>Bloquear DOT, que vuelven al final</td><td>Pagar DOT por el tiempo usado</td></tr>
              <tr><td><strong>Plazo</strong></td><td>Hasta 96 semanas</td><td>Bloques de 28 días, o bajo demanda</td></tr>
              <tr><td><strong>Para quién es</strong></td><td>Proyectos capaces de reunir millones</td><td>Cualquiera que pague su tiempo</td></tr>
              <tr><td><strong>Lo malo</strong></td><td>Dejaba fuera a los pequeños</td><td>Es más fácil entrar, y también irse</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body">
          <p>
            Otras redes lo resuelven de otra forma. En <Link href="/guias/avalanche">Avalanche</Link>, cada{" "}
            <Termino slug="subred">red a medida</Termino> pone sus propios validadores. Una{" "}
            <Termino slug="capa-2">capa 2</Termino> se apoya en Ethereum. En Polkadot, la vigilancia la ponen los
            validadores comunes.
          </p>
          <p>
            <strong>La seguridad compartida tiene un límite.</strong> Los validadores comprueban que una cadena cumple
            sus propias reglas, no que esas reglas sean buenas. Si una aplicación tiene un fallo, Polkadot no lo tapa.
          </p>
        </div>
        <p className="gbc-fuente">Coretime y plazos: documentación oficial de Polkadot, «Agile Coretime».</p>
      </GuiaSeccion>

      {/* ── 4 ── */}
      <GuiaSeccion
        id="uso"
        n={4}
        color="amarillo"
        rotulo="Lo que hay de verdad"
        titulo="Quién usa Polkadot hoy: 28 cadenas activas y varias despedidas"
        enUnaLinea="Solo 28 de las 87 cadenas registradas producen bloques, 6 son de la propia red, y casi todo el dinero está en una: Hydration."
      >
        <div className="gbc-body">
          <p>
            Aquí es donde la idea choca con la realidad. El 27 de diciembre de 2026 leímos el registro de Polkadot:
            tiene 87 cadenas apuntadas, pero <strong>solo 28 habían producido bloques en la última hora</strong>. Seis de
            ellas son de la propia red. Quedan 22 de proyectos.
          </p>
          <p>
            El dinero depositado en sus aplicaciones, lo que se llama <Termino slug="tvl">TVL</Termino>, está casi todo en
            un solo sitio:
          </p>
        </div>
        <PanelDatos color="lila" rotulo="Dinero en aplicaciones, 27 de diciembre de 2026" titulo="Una cadena guarda casi todo">
          <ul className="dot-barras gbc-pasteles">
            {DINERO.map((l) => (
              <li key={l.nombre}>
                <span className="dot-barra-nombre">{l.nombre}<small>{l.que}</small></span>
                <span className="dot-barra" aria-hidden="true"><i style={{ width: `${l.ancho}%` }} /></span>
                <strong>{l.cifra}</strong>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <div className="gbc-body">
          <p>
            Hydration llegó a guardar 376 millones de dólares en septiembre de 2025: ha perdido un 92 %. En Polkadot
            Hub hay además unos 66 millones en <Termino slug="stablecoin">stablecoins</Termino>, en USDT y USDC.
          </p>
          <p>
            Tampoco hay mucho movimiento. Miramos 1.200 bloques de Polkadot Hub del último día: salen unas{" "}
            <strong>4.000 operaciones firmadas al día</strong>. Es una estimación, y en plena Navidad, pero dice lo mismo
            que el dinero: poca gente lo usa.
          </p>
          <h3 className="gbc-sub">Los que se han ido</h3>
          <ul>
            <li><strong>Moonbeam</strong>, la cadena que traía las aplicaciones de Ethereum. En julio de 2026 anunció su mudanza a Base, una capa 2 de Ethereum. Ya no figura en el registro de Polkadot.</li>
            <li><strong>Acala</strong>, la ganadora de la primera subasta. Prevé apagarse el 10 de febrero de 2027. Su equipo culpa a la falta de <Termino slug="liquidez">liquidez</Termino>, repartida entre demasiadas cadenas.</li>
          </ul>
          <h3 className="gbc-sub">La nueva apuesta: una aplicación para todos</h3>
          <p>
            Polkadot ha cambiado de rumbo. El 11 de noviembre de 2026 aprobó una estrategia centrada en productos para
            gente corriente. El primero es una aplicación de mensajes privados y pagos, disponible en Android desde el 9
            de diciembre. La versión de iPhone estaba en revisión. Es pronto para saber cuánta gente la usará.
          </p>
        </div>
        <p className="gbc-fuente">
          Cadenas activas y operaciones: lectura propia de la red. Dinero y stablecoins: DefiLlama. Moonbeam: Cointelegraph y registro
          de la red. Acala: su carta a la comunidad, recogida por crypto.news. Aplicación: polkadot.com.
        </p>
      </GuiaSeccion>

      {/* ── Anuncio de media guía ── */}
      <GuiaAnuncio producto="portfolio" variante="compacto" estado={d.estado} />

      {/* ── 5 ── */}
      <GuiaSeccion
        id="moneda"
        n={5}
        color="cielo"
        rotulo="La moneda"
        titulo="DOT: un tope de 2.100 millones y la emisión a menos de la mitad"
        enUnaLinea="Desde el 14 de marzo de 2026 se crean unos 55,9 millones de DOT al año en vez de 120, y el tope es de 2.100 millones."
      >
        <div className="gbc-body">
          <p>
            DOT tiene cuatro usos: pagar comisiones, comprar coretime, hacer staking y votar los cambios de la red. Esa
            votación abierta es su <Termino slug="gobernanza">gobernanza</Termino>, y ha servido para cambiar la propia
            moneda.
          </p>
          <p>
            Durante años DOT no tuvo límite. En septiembre de 2025, el referéndum 1710 fijó un{" "}
            <strong>tope de 2.100 millones</strong> con el 81 % de los votos a favor. El primer recorte llegó el 14 de
            marzo de 2026, y dejó la emisión en menos de la mitad.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/polkadot/referendum-tope-dot.webp">
          El referéndum 1710, ya ejecutado: 81,1 % a favor y 18,9 % en contra. De ahí sale el tope de DOT.
        </GuiaCaptura>
        <PanelDatos color="menta" rotulo="DOT nuevos cada año, en millones" titulo="La emisión baja cada dos años">
          <ul className="dot-barras gbc-pasteles">
            {EMISION.map((l) => (
              <li key={l.nombre}>
                <span className="dot-barra-nombre">{l.nombre}</span>
                <span className="dot-barra" aria-hidden="true"><i style={{ width: `${l.ancho}%` }} /></span>
                <strong>{l.cifra}</strong>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <div className="gbc-body">
          <p>
            La regla es sencilla. Cada dos años, en marzo, se mira cuántos DOT faltan para el tope. Durante los dos
            siguientes se crea cada año el 13,14 % de esa cantidad. Como cada vez falta menos, cada vez se crea menos. El
            siguiente recorte toca en marzo de 2028.
          </p>
          <p>
            Lo hemos comprobado en la cadena: del 26 de noviembre al 27 de diciembre de 2026 nacieron 4,7 millones de
            DOT, unos 153.000 al día. Al año son unos 55,9 millones: una{" "}
            <Termino slug="inflacion">inflación</Termino> del 3,3 %.
          </p>
          <h3 className="gbc-sub">Quién recibe los DOT nuevos</h3>
          <ul>
            <li><strong>El 45,2 %</strong>, quienes hacen staking.</li>
            <li><strong>El 12,1 %</strong>, los validadores, por el dinero propio que arriesgan.</li>
            <li><strong>El 42,7 %</strong>, una reserva común cuyo uso decide la gobernanza.</li>
          </ul>
          <p>
            Hay una propuesta para subir la parte de los validadores al 24,7 % desde enero de 2027. Saldría de la
            reserva, así que el premio del staking no cambiaría.
          </p>
        </div>
        <p className="gbc-fuente">
          Reglas de emisión: referéndum 1710 y foro oficial de Polkadot. Tramos futuros: cálculo propio con esa regla.
          Reparto y propuesta: foro oficial, contrastado con lo que paga la red. DOT creados: lectura propia, 27 de
          diciembre de 2026.
        </p>
      </GuiaSeccion>

      {/* ── 6 ── */}
      <GuiaSeccion
        id="staking"
        n={6}
        color="lila"
        rotulo="Lo que cambió en julio"
        titulo="Staking de DOT: cuánto rinde y cuánto tardas en recuperarlo"
        enUnaLinea="El staking de DOT da un 2,8 % al año, menos de lo que crece la moneda; se retira en unos 2 días y quien nomina ya no sufre castigos."
      >
        <div className="gbc-body">
          <p>
            Hacer staking con DOT rinde hoy <strong>un 2,8 % al año, en DOT</strong>.
            Con la emisión antigua rendía bastante más, así que desconfía de las páginas que aún enseñan porcentajes
            altos. A cambio, desde el 6 de julio de 2026 es más cómodo:
          </p>
          <ul>
            <li><strong>Esperas unos 2 días para recuperarlo</strong>, no 28.</li>
            <li><strong>No te castigan si tu validador hace trampas.</strong> El <Termino slug="slashing">slashing</Termino>, la multa que quita parte de la fianza, solo alcanza ya al validador.</li>
          </ul>
        </div>
        <GuiaCaptura archivo="/capturas/polkadot/foro-desvinculacion-dos-dias.webp">
          El aviso del foro oficial, del 6 de julio de 2026: quien nomina ya no sufre recortes y la espera baja de 28 días
          a unos 2. Parte de la documentación de Polkadot aún decía 28 el día de esta revisión.
        </GuiaCaptura>
        <div className="gbc-body">
          <h3 className="gbc-sub">Las dos formas de hacerlo</h3>
          <p>Puedes elegir tú los validadores o sumarte a un grupo que lo hace por ti. La diferencia está en el mínimo:</p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th></th><th>Nominar tú</th><th>Entrar en un <Termino slug="pool-de-staking">grupo</Termino></th></tr></thead>
            <tbody>
              <tr><td><strong>Mínimo</strong></td><td>250 DOT (unos 125 euros)</td><td>1 DOT (unos 50 céntimos)</td></tr>
              <tr><td><strong>Quién elige validador</strong></td><td>Tú</td><td>Quien lleva el grupo</td></tr>
              <tr><td><strong>Comisión</strong></td><td>0 %: la red no deja cobrarla</td><td>La que ponga el grupo, 10 % como máximo</td></tr>
              <tr><td><strong>Cobro</strong></td><td>Se calcula cada día y llega cuando se reparte</td><td>Se acumula hasta que lo pides</td></tr>
              <tr><td><strong>Espera para salir</strong></td><td>Unos 2 días</td><td>Unos 2 días</td></tr>
            </tbody>
          </table>
        </div>
        <Practica titulo="¿Ganas algo con el staking de DOT?">
          <GuidePolkadotStaking />
        </Practica>
        <div className="gbc-body">
          <h3 className="gbc-sub">La cuenta que casi nadie hace</h3>
          <p>
            Con 1.000 DOT nominados durante un año recibes unos 28 DOT, que al precio de hoy son 14 euros. Pero en ese año
            la cantidad total de DOT crece un 3,3 %. Tienes más monedas y, aun así, tu trozo de la tarta se encoge un
            0,4 %. Sin staking, se encoge un 3,2 %.
          </p>
          <p>
            <strong>En Polkadot, el staking hoy no te hace ganar terreno: frena la{" "}
            <Termino slug="dilucion">dilución</Termino>.</strong> La razón es que menos de la mitad de los DOT nuevos va a
            quien hace staking. Y basta con que el precio baje un 2,7 % para borrar el premio de un año entero.
          </p>
        </div>
        <p className="gbc-fuente">
          Premio diario (69.216 DOT), DOT en staking (897,8 millones, el 52,2 % del total), mínimos y comisiones: lectura
          propia de la red, 27 de diciembre de 2026. El 2,8 % coincide con el que publica 21Shares para su fondo.
        </p>
      </GuiaSeccion>

      {/* ── 7 ── */}
      <GuiaSeccion
        id="jam"
        n={7}
        color="menta"
        rotulo="Lo que está por llegar"
        titulo="Qué es JAM y en qué punto está Polkadot"
        enUnaLinea="JAM sustituiría a la Relay Chain, sigue en una red de pruebas pequeña y Parity apunta a mediados de 2027, sin garantías."
      >
        <div className="gbc-body">
          <p>
            JAM es el rediseño previsto del corazón de Polkadot. Hoy la Relay Chain se dedica a vigilar cadenas. Con JAM,
            esa red de ordenadores podría ejecutar también programas corrientes, y las parachains actuales seguirían
            funcionando encima.
          </p>
          <p>
            <strong>Todavía no existe en la <Termino slug="mainnet">red principal</Termino>.</strong> La comunidad respaldó la idea en mayo de 2024. El 15
            de diciembre de 2026, sus desarrolladores contaron que la versión de Parity funciona en una red de pruebas
            pequeña junto a las de otros equipos. Parity apunta a mediados de 2027. El cambio exigirá un{" "}
            <Termino slug="hard-fork">hard fork</Termino>: toda la red tendrá que cambiar de versión a la vez.
          </p>
          <p>
            La empresa llega a esa cita más pequeña. El 29 de octubre de 2026, Gavin Wood anunció que Parity reduce costes
            y puestos de trabajo. Se queda con tres tareas: terminar la plataforma, la nueva economía de DOT y JAM.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/polkadot/carta-gavin-wood-parity.webp">
          La nota de Gavin Wood del 29 de octubre de 2026, en el blog de Parity, donde anuncia el recorte y sus tres
          prioridades.
        </GuiaCaptura>
        <div className="gbc-body">
          <p>
            Otro frente es la <Termino slug="criptografia-poscuantica">criptografía poscuántica</Termino>. Parity quiere
            ofrecer cuentas resistentes a ordenadores cuánticos antes de que acabe marzo de 2027. Puedes ver cómo van
            otras redes en la guía de{" "}
            <Link href="/guias/criptomonedas-poscuanticas">criptomonedas poscuánticas</Link>.
          </p>
        </div>
        <p className="gbc-fuente">
          Fechas de JAM y cuentas poscuánticas: blog de Parity, 9 de diciembre de 2026. Voto de 2024: Decrypt. Estado de
          las pruebas: acta de la reunión técnica del 15 de diciembre, en el foro oficial.
        </p>
      </GuiaSeccion>

      {/* ── 8 ── */}
      <GuiaSeccion
        id="espana"
        n={8}
        color="amarillo"
        rotulo="Si vives en España"
        titulo="Polkadot desde España: comprar DOT y qué pide Hacienda"
        enUnaLinea="DOT se compra con euros en Kraken, Bitvavo y Bit2Me; cada premio del staking tributa el día en que lo cobras, aunque no lo vendas."
      >
        <div className="gbc-body">
          <p>
            <strong>Comprar.</strong> El 27 de diciembre de 2026 vendían DOT con euros Kraken, Bitvavo y Bit2Me, tres{" "}
            <Termino slug="exchange">exchanges</Termino> autorizados bajo <Termino slug="mica">MiCA</Termino>. Bitvavo
            cobra 0,57 DOT por retirarlos, unos 29 céntimos, con un mínimo de 2 DOT.
          </p>
          <p>
            <strong>Retirar a tu cartera.</strong> Si te dan a elegir red, busca Polkadot Asset Hub. Deja siempre algo en
            la cuenta: si baja de 0,01 DOT, la red la borra y ese resto se pierde. Prueba antes con una cantidad pequeña.
          </p>
          <h3 className="gbc-sub">¿Hay un ETF de Polkadot?</h3>
          <p>
            Sí, en Estados Unidos. 21Shares lanzó TDOT en el Nasdaq el 6 de marzo de 2026. Es diminuto: 5,46 millones
            de dólares el 24 de diciembre. No esperes de él una ola de compras.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/polkadot/etf-tdot-21shares.webp">
          La ficha de TDOT al 24 de diciembre de 2026: 5,46 millones de dólares, un 0,30 % de comisión, el 85 % de sus DOT
          en staking y unas recompensas del 2,80 %.
        </GuiaCaptura>
        <div className="gbc-body">
          <p><strong>Hacienda.</strong> Tener DOT guardados no tributa. Lo que cuenta es lo que haces con ellos:</p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Lo que haces</th><th>Lo que ve Hacienda</th></tr></thead>
            <tbody>
              <tr><td><strong>Cobras el staking</strong></td><td><Termino slug="rendimiento-del-capital-mobiliario">Rendimiento del capital mobiliario</Termino>, por su valor en euros el día que lo recibes (consulta V1766-22)</td></tr>
              <tr><td><strong>Metes o sacas DOT del staking</strong></td><td>Nada: siguen siendo tus mismos DOT</td></tr>
              <tr><td><strong>Cambias DOT por otra moneda</strong></td><td>Una <Termino slug="permuta">permuta</Termino>: tributa como una venta</td></tr>
              <tr><td><strong>Vendes DOT por euros</strong></td><td><Termino slug="ganancia-patrimonial">Ganancia o pérdida</Termino>, con el método <Termino slug="fifo">FIFO</Termino></td></tr>
            </tbody>
          </table>
        </div>
        <GuiaNota color="amarillo">
          <div className="gbc-nota-titulo">Nominar por tu cuenta puede dejarte 365 apuntes al año</div>
          <div className="gbc-nota-cuerpo">
            <p>
              La red calcula premios cada día. Son cantidades pequeñas, pero cada cobro tiene su fecha y su valor en euros.
              Descarga el historial de tu cartera cada pocos meses: reconstruirlo en plena campaña de la renta es mucho peor.
            </p>
          </div>
        </GuiaNota>
        <p className="gbc-fuente">
          Mercados en euros y retirada: API de Kraken y Bitvavo y web de Bit2Me, 27 de diciembre de 2026. Fondo: ficha de
          21Shares y The Block. El método completo, en la guía de{" "}
          <Link href="/guias/fiscalidad-cripto-espana">fiscalidad de las criptomonedas en España</Link>.
        </p>
      </GuiaSeccion>

      {/* ── 9 ── */}
      <GuiaSeccion
        id="riesgos"
        n={9}
        color="coral"
        rotulo="Lo que puede salir mal"
        titulo="Los riesgos de Polkadot, con cifras"
        enUnaLinea="DOT ha perdido un 69,1 % en un año, proyectos conocidos se marchan y en 2026 hubo tres ataques en su entorno."
      >
        <div className="gbc-body">
          <ul>
            <li><strong>El precio.</strong> DOT cae un 69,1 % en un año y un 17,8 % en el último mes. Un premio del 2,8 % no compensa nada parecido.</li>
            <li><strong>Que se vacíe.</strong> La red vende seguridad a otras cadenas. Si las cadenas se van, hay menos clientes que paguen por ella. Moonbeam ya se fue y Acala tiene fecha.</li>
            <li><strong>Los puentes.</strong> En abril de 2026, un atacante creó 1.000 millones de DOT falsos en Ethereum a través de Hyperbridge, un <Termino slug="bridge">puente</Termino>. El equipo calculó unos 2,5 millones de dólares de pérdidas. Los DOT de la propia red no se vieron afectados.</li>
            <li><strong>Los fallos propios.</strong> En octubre de 2026, un error en Asset Hub costó unos 1,38 millones de dólares a la <Termino slug="tesoreria">tesorería</Termino> de Polkadot. Parity tenía el arreglo desde junio, pero no lo había llevado a la red.</li>
            <li><strong>Las aplicaciones.</strong> El 3 de diciembre de 2026, un precio falso permitió sacar 2,23 millones de dólares de Hydration. Su tesorería cubrió la deuda y los depositantes no perdieron, según el proyecto.</li>
            <li><strong>Deciden pocos.</strong> La estrategia de noviembre salió con el 97 % de los votos, pero la respaldaron 2,2 millones de DOT: el 0,13 % del total.</li>
          </ul>
        </div>
        <p className="gbc-fuente">
          Precio: CoinGecko, 27 de diciembre de 2026. Hyperbridge: Decrypt y The Block. Asset Hub: informe del incidente
          en el foro oficial. Hydration: crypto.news, sobre el informe del proyecto. Votos: referéndum 1954.
        </p>
        <DisclaimerRiesgo variante="general" />
      </GuiaSeccion>

      {/* ── 10 ── */}
      <GuiaSeccion
        id="preguntas"
        n={10}
        color="cielo"
        rotulo="Dudas sueltas"
        titulo="Preguntas frecuentes sobre Polkadot"
      >
        <div className="gbc-body dot-preguntas">
          <h3>¿Para qué sirve DOT?</h3>
          <p>Para pagar comisiones, comprar coretime, hacer staking y votar los cambios de la red.</p>
          <h3>¿Cuántos DOT habrá?</h3>
          <p>Como máximo 2.100 millones. El 27 de diciembre de 2026 había 1.718,6 millones creados: faltan unos 381.</p>
          <h3>¿Cuánto tardo en sacar mis DOT del staking?</h3>
          <p>Unos 2 días desde el 6 de julio de 2026. Los 28 días solo siguen para los validadores.</p>
          <h3>¿Puedo perder DOT haciendo staking?</h3>
          <p>La red ya no castiga a quien nomina. Pero DOT puede bajar de precio, y los premios que nadie reclama en 84 días se pierden.</p>
          <h3>¿Polkadot es una capa 2 de Ethereum?</h3>
          <p>No. Es una red propia, con sus validadores. Polkadot Hub ejecuta contratos escritos para Ethereum, pero no depende de él.</p>
          <h3>¿Qué es Kusama?</h3>
          <p>La red hermana de Polkadot, con su propia moneda, KSM. Allí se prueban antes muchos cambios, con dinero real.</p>
          <h3>¿Tengo que hacer algo con mis DOT por JAM?</h3>
          <p>Hoy, no. JAM no está en marcha. Si alguien te pide enviar tus DOT para «pasarlos a JAM», es una estafa.</p>
        </div>
      </GuiaSeccion>

      {/* ── Anuncio final ── */}
      <GuiaAnuncio producto="cursos" estado={d.estado} />

      {/* ── QUIZ ── */}
      <section id="quiz" className="gbc-section">
        <div className="gbc-gc">
          <h2 className="sr-only">Comprueba lo que sabes de Polkadot</h2>
          {d.isRegistered ? <GuidePolkadotQuiz /> : <GuideQuizCuenta slug={SLUG} />}
        </div>
      </section>

      <GuiaFinal slug={SLUG}>
        <GuideInteractions {...d.interacciones} />
      </GuiaFinal>

      <Footer />
    </div>
  );
}
