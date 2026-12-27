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
import GuideMidnightDust from "./GuideMidnightDust";
import GuideMidnightQuiz from "./GuideMidnightQuiz";
import "./midnight.css";

/**
 * Guía «Qué es Midnight (NIGHT)» (27-12-2026).
 * Consulta objetivo: «midnight cardano». «Midnight» a secas es una palabra
 * inglesa; Cardano deshace la duda y es por donde llega casi todo el mundo.
 *
 * Lo que tiene y las demás no: cuánto DUST generan tus NIGHT y cuántas
 * operaciones pagan, con calculadora; por qué «circulan» 16.607 millones si la
 * mayoría son de la Fundación y su filial; el uso medido en la cadena; qué
 * versión de NIGHT compras y para qué sirve cada una; y España.
 *
 * LO QUE CADUCA, y de dónde sale cada cifra (todo leído el 27-12-2026; el
 * detalle, en informes/guia-midnight-hoja-de-datos.md):
 *  · Precio, puesto, máximo, mínimo y circulación: CoinGecko.
 *  · Reparto, comité y nodos: libro blanco de tokenomics, versión 1.81 (mayo de
 *    2026). Reserva y tesorería, comprobadas en Cardano (Koios).
 *  · Quién produce bloques y puente oficial: documentación de Midnight y
 *    explorador 1AM (130 / 0).
 *  · Uso y comisiones: exploradores 1AM y Subscan.
 *  · Parámetros del DUST: documentación, «DUST architecture».
 *  · Fin del plazo para retirar (hacia el 4 de marzo de 2027): el blog oficial
 *    da el fin del deshielo (4-12-2026) y los 90 días; la fecha es una suma.
 *  · Robo de Wanchain (20-07-2026): aviso de la Fundación y prensa.
 * Al revisarla se cambian también COMISIONES y PRECIO de GuideMidnightDust y el
 * quiz.
 */
export const metadata = metadatosGuia("midnight", {
  alternates: { canonical: "/guias/midnight" },
  title: "Qué es Midnight (NIGHT), red hermana de Cardano",
  description:
    "Qué es Midnight (NIGHT), la red hermana de Cardano que demuestra datos sin enseñarlos: para qué sirven NIGHT y DUST, quién la controla hoy y sus riesgos.",
  openGraph: {
    title: "Qué es Midnight (NIGHT), la red hermana de Cardano que demuestra sin enseñar",
    description:
      "Cuánto DUST generan tus NIGHT, con calculadora; quién produce los bloques, de quién son las monedas que circulan y qué pasó con el puente de julio de 2026. Con quiz.",
    type: "article",
  },
});

const SLUG = "midnight";

const SECCIONES = [
  { id: "que-es", label: "Qué es" },
  { id: "como-funciona", label: "Demostrar sin enseñar" },
  { id: "night-dust", label: "NIGHT y DUST" },
  { id: "quien-manda", label: "Quién manda hoy" },
  { id: "uso", label: "Uso real" },
  { id: "moneda", label: "La moneda NIGHT" },
  { id: "tus-night", label: "Qué hacer con NIGHT" },
  { id: "espana", label: "Desde España" },
  { id: "riesgos", label: "Riesgos" },
  { id: "preguntas", label: "Preguntas" },
  { id: "quiz", label: "Quiz" },
];

/** Reparto de los 24.000 millones. Libro blanco, mayo de 2026. `ancho`: cifra / 8.400 × 100. */
const REPARTO = [
  { nombre: "Fundación Midnight", que: "Sin bloqueo", cifra: "8.400 M", ancho: 100 },
  { nombre: "Reserva", que: "Bloqueada: futuras recompensas", cifra: "6.000 M", ancho: 71 },
  { nombre: "Personas", que: "Lo reclamado en 2025", cifra: "4.547 M", ancho: 54 },
  { nombre: "Midnight TGE", que: "Filial de la Fundación, sin bloqueo", cifra: "3.660 M", ancho: 44 },
  { nombre: "Tesorería", que: "Bloqueada hasta que haya votaciones", cifra: "1.200 M", ancho: 14 },
  { nombre: "Lost-and-Found", que: "Para quien no reclamó", cifra: "193 M", ancho: 2 },
];

export default async function MidnightPage() {
  const d = await datosDeGuia(SLUG);

  return (
    <div className="gbc-wrap">
      <GuideBreadcrumbJsonLd slug={SLUG} />
      <SiteNav {...d.nav} />

      <header className="gbc-hero">
        <h1 className="gbc-hero-title">
          Qué es Midnight (NIGHT), la red hermana de Cardano<br />{" "}
          <span className="gbc-hero-gold">que demuestra sin enseñar</span>
        </h1>
        <p className="gbc-respuesta">
          <strong>Midnight es una red creada por la empresa que está detrás de Cardano para usar datos privados sin publicarlos.</strong>{" "}
          Su moneda, NIGHT, es pública y no se gasta al operar: genera DUST, un saldo que paga las comisiones y no se puede
          vender. La red funciona desde marzo de 2026, pero hoy solo producen bloques operadores elegidos.
        </p>
        <p className="gbc-revisado">Revisada el <strong>27 de diciembre de 2026</strong> · Actividad leída ese día en los exploradores de la red</p>
      </header>

      <GuiaIndice slug={SLUG} secciones={SECCIONES} />

      {/* ── 1 ── */}
      <GuiaSeccion
        id="que-es"
        n={1}
        color="cielo"
        rotulo="Lo básico"
        titulo="Qué es Midnight y qué tiene que ver con Cardano"
        enUnaLinea="Es una red aparte, con sus propios bloques, que nació en la familia de Cardano y guarda allí la mayor parte de su moneda."
      >
        <div className="gbc-body">
          <p>
            En casi cualquier <Termino slug="blockchain">blockchain</Termino> todo está a la vista: quién paga, a quién y
            cuánto. Eso va bien para comprobar las cuentas, y mal para una nómina, un historial médico o los clientes de un
            banco.
          </p>
          <p>
            Midnight intenta quedarse con lo primero sin lo segundo. Las aplicaciones prueban que algo se cumple y el dato
            no sale de tu equipo. Lo llaman «privacidad racional»: cada aplicación decide qué es público y qué no.
          </p>
          <p>
            La creó Input Output, la empresa de Charles Hoskinson que desarrolla{" "}
            <Link href="/guias/cardano">Cardano</Link>. Pero no es Cardano. Es otra cadena, con sus bloques, sus reglas y su
            moneda. En muchas webs la verás como Midnight Network.
          </p>
        </div>
        <PanelDatos color="cielo" rotulo="Quién es quién" titulo="Tres nombres detrás del proyecto">
          <ul className="mid-fichas gbc-pasteles">
            <li><small>Quien la inventó</small><h3>Input Output</h3><p>La empresa que desarrolla Cardano. De ella salió Midnight.</p></li>
            <li><small>Quien la programa</small><h3>Shielded Technologies</h3><p>Nació como una rama de Input Output. Es el socio técnico principal.</p></li>
            <li><small>Quien la dirige</small><h3>Fundación Midnight</h3><p>Cuida del proyecto, paga a los operadores y recibió el 35 % de todos los NIGHT.</p></li>
          </ul>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            <strong>La relación con Cardano es práctica.</strong> Los 24.000 millones de NIGHT se crearon allí el 25 de
            noviembre de 2025. Midnight mira Cardano para saber quién los tiene. Y está previsto que los operadores de
            Cardano produzcan también sus bloques, algo que aún no ha llegado.
          </p>
        </div>
        <GuiaNota>
          <div className="gbc-nota-titulo">No la confundas</div>
          <div className="gbc-nota-cuerpo">
            <p>Hay un servicio de préstamos llamado «Morpho Midnight» y empresas de otros sectores con el mismo nombre. No
            tienen que ver con esta red ni con NIGHT.</p>
          </div>
        </GuiaNota>
        <p className="gbc-fuente">
          Origen y papeles: Fundación Midnight y su libro blanco, mayo de 2026. Creación de NIGHT: cadena de Cardano.
        </p>
      </GuiaSeccion>

      {/* ── 2 ── */}
      <GuiaSeccion
        id="como-funciona"
        n={2}
        color="lila"
        rotulo="La idea central"
        titulo="Cómo funciona Midnight: demostrar sin enseñar"
        enUnaLinea="Tu equipo hace la cuenta con el dato privado y manda a la red solo una prueba de que está bien hecha."
      >
        <div className="gbc-body">
          <p>
            Piensa en la puerta de un bar. Para demostrar que eres mayor de edad enseñas el DNI, y de paso tu nombre, tu
            dirección y tu fecha de nacimiento. El portero solo necesitaba un sí.
          </p>
          <p>
            Una <Termino slug="prueba-de-conocimiento-cero">prueba de conocimiento cero</Termino> es ese sí, sin el DNI. Son
            matemáticas que convencen a cualquiera de que cumples la condición sin contar nada más. En Midnight ocurre en tres
            pasos:
          </p>
          <ul>
            <li><strong>El dato se queda contigo.</strong> Tu fecha de nacimiento está en tu móvil o en tu ordenador.</li>
            <li><strong>Se fabrica la prueba.</strong> Tu cartera calcula «nació antes de tal día» y crea un justificante.</li>
            <li><strong>La red lo comprueba.</strong> Los nodos validan el justificante y apuntan el resultado, no la fecha.</li>
          </ul>
          <p>
            El mismo truco sirve para una empresa que quiera probar que tiene dinero suficiente sin enseñar sus cuentas.
          </p>
          <h3 className="gbc-sub">¿Es una moneda de privacidad como Monero o Zcash?</h3>
          <p>
            NIGHT, no. Si envías NIGHT, el movimiento se ve. Es la aplicación la que esconde datos, no la moneda.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Red</th><th>Qué oculta</th><th>Envío de su moneda</th></tr></thead>
            <tbody>
              <tr><td><strong><Link href="/guias/monero">Monero</Link></strong></td><td>Quién paga, a quién y cuánto</td><td>Privado siempre</td></tr>
              <tr><td><strong><Link href="/guias/zcash">Zcash</Link></strong></td><td>Lo mismo, si usas direcciones blindadas</td><td>Privado o público, a elegir</td></tr>
              <tr><td><strong>Midnight</strong></td><td>Los datos que decida cada aplicación, y con qué DUST pagas</td><td>NIGHT siempre es público</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body">
          <p>
            Sí se pueden crear otras monedas «blindadas» dentro de Midnight, con envíos ocultos. Existen, pero hoy casi no se
            usan, como verás en el apartado 5.
          </p>
        </div>
        <p className="gbc-fuente">
          Funcionamiento y ejemplo de la edad: documentación oficial de Midnight. Monero y Zcash: nuestras guías.
        </p>
      </GuiaSeccion>

      {/* ── 3 ── */}
      <GuiaSeccion
        id="night-dust"
        n={3}
        color="menta"
        rotulo="Las dos piezas"
        titulo="NIGHT y DUST: una se guarda, la otra se gasta"
        enUnaLinea="NIGHT es la placa solar y DUST la electricidad: cada NIGHT produce hasta 5 DUST en una semana, y con eso pagas."
      >
        <div className="gbc-body">
          <p>
            En otras redes pagas la comisión con su moneda, y cada operación te deja con menos. Aquí no. La documentación usa
            una comparación que lo aclara: NIGHT es una placa solar y DUST, la electricidad que produce.
          </p>
        </div>
        <PanelDatos color="menta" rotulo="Lado a lado" titulo="Qué es cada una">
          <ul className="mid-fichas gbc-pasteles">
            <li><small>La placa</small><h3>NIGHT</h3><p>Se compra y se vende. Es pública. No se gasta al operar: después de mil operaciones tienes los mismos.</p></li>
            <li><small>La electricidad</small><h3>DUST</h3><p>Solo paga comisiones. No se envía a otra persona ni se vende. La red oculta con qué DUST has pagado.</p></li>
            <li><small>La batería</small><h3>El tope</h3><p>Se llena en unos 7 días, a 5 DUST por NIGHT. Si no lo gastas, deja de crecer.</p></li>
          </ul>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            <strong>Con números.</strong> 100 NIGHT, unos 3,67 €, generan 71 DUST al día y se paran en 500. La comisión
            habitual era de 0,125 DUST el 27 de diciembre de 2026. Es decir, unas 571 operaciones diarias sin tocar tus
            NIGHT.
          </p>
          <p>
            Si vendes o mueves los NIGHT, el DUST que habían generado empieza a apagarse al mismo ritmo, y en una semana como
            mucho llega a cero.
          </p>
        </div>

        <Practica titulo="¿Cuánto DUST generan tus NIGHT?">
          <GuideMidnightDust />
        </Practica>

        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            La cuenta es sencilla: NIGHT por 5 da el tope, y NIGHT por 0,714, lo que generas al día. Divide entre la comisión y
            tienes las operaciones. Con 1,75 NIGHT, seis céntimos, bastaría para diez operaciones normales diarias.
          </p>
          <p>
            <strong>¿Y si no tienes NIGHT?</strong> Una aplicación puede pagar la comisión por ti, y un dueño de NIGHT puede
            destinar su DUST a otra dirección. Por eso es posible usar Midnight sin comprar nada.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/midnight/documentacion-dust.webp">
          Los parámetros, en la documentación oficial: 100 NIGHT dan 71 DUST al día y se llenan en una semana, con 500. Abajo,
          las reglas de gasto.
        </GuiaCaptura>
        <GuiaNota color="coral">
          <div className="gbc-nota-titulo">El DUST no es un rendimiento</div>
          <div className="gbc-nota-cuerpo">
            <p>No cobras nada por tener NIGHT. Recibes capacidad para usar la red, y si no la usas no vale dinero. Quien te
            prometa «ganar DUST» como si fuera un interés no te está contando la verdad.</p>
          </div>
        </GuiaNota>
        <p className="gbc-fuente">
          Parámetros: documentación de Midnight, «DUST architecture». Comisión habitual: explorador 1AM, 27 de diciembre de
          2026. Una votación puede cambiar los primeros; la segunda se mueve con el uso.
        </p>
      </GuiaSeccion>

      <GuiaAnuncio producto="portfolio" variante="compacto" estado={d.estado} />

      {/* ── 4 ── */}
      <GuiaSeccion
        id="quien-manda"
        n={4}
        color="amarillo"
        rotulo="La fase de hoy"
        titulo="Quién controla Midnight hoy: 130 plazas, ninguna abierta"
        enUnaLinea="Los bloques los hace un grupo cerrado de operadores al que paga la Fundación, y todavía no hay fecha oficial para abrirlo."
      >
        <div className="gbc-body">
          <p>
            La red principal, o <Termino slug="mainnet">mainnet</Termino>, creó su primer bloque el 17 de marzo de 2026 y
            abrió el 30. Está en una fase que llaman «federada»: solo un grupo de operadores autorizados puede producir
            bloques. No hace falta apostar monedas para ser uno de ellos. Hace falta que te elijan.
          </p>
          <p>
            La cadena lo dice sin rodeos. Uno de sus ajustes reparte los turnos entre operadores autorizados y operadores de
            Cardano que se apuntan. El 27 de diciembre marcaba <strong>130 y 0</strong>.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/midnight/gobernanza-130-0.webp">
          «130 permissioned / 0 registered»: todos los turnos son para operadores autorizados. El reparto no cambia desde el
          24 de abril de 2026.
        </GuiaCaptura>
        <div className="gbc-body">
          <p>
            Esas 130 plazas no son 130 empresas. Ese día el explorador veía una docena de productores activos. La Fundación
            hablaba en mayo de 13 nodos: dos suyos y once de empresas que ella misma contrata y paga.
          </p>
          <p>
            Los nombres anunciados son nueve: Google Cloud, Blockdaemon, Shielded Technologies, AlphaTON, MoneyGram, Worldpay,
            eToro, Bullish y Pairpoint, de Vodafone.
          </p>
          <p>
            Los cambios importantes los aprueban dos comités, uno técnico de 9 miembros y un consejo de 6. Hacen falta seis
            votos del primero y cuatro del segundo. Los dueños de NIGHT aún no votan.
          </p>
          <h3 className="gbc-sub">Qué funciona ya y qué es una promesa</h3>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Pieza</th><th>Estado el 27 de diciembre de 2026</th></tr></thead>
            <tbody>
              <tr><td><strong>Red principal y pago con DUST</strong></td><td>Funciona</td></tr>
              <tr><td><strong>Publicar contratos sin pedir permiso</strong></td><td>Abierto desde el 28 de septiembre de 2026</td></tr>
              <tr><td><strong>Puente oficial con Cardano</strong></td><td>Programado, pero apagado. Lo tiene que encender el comité</td></tr>
              <tr><td><strong>Operadores de Cardano haciendo bloques</strong></td><td>Cerrado. El plan apuntaba a 2026, y la documentación no da fecha</td></tr>
              <tr><td><strong>Recompensas por producir bloques</strong></td><td>Bloqueadas hasta que se abra lo anterior</td></tr>
              <tr><td><strong>Votaciones de los dueños de NIGHT</strong></td><td>Sin fecha</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">
          Turnos: explorador 1AM. Fases, puente y operadores: documentación, blog y libro blanco de Midnight. AlphaTON figura en
          un anuncio de febrero; no hemos podido comprobar que siga activo.
        </p>
      </GuiaSeccion>

      {/* ── 5 ── */}
      <GuiaSeccion
        id="uso"
        n={5}
        color="cielo"
        rotulo="Lo que se puede medir"
        titulo="Para qué se usa Midnight de verdad"
        enUnaLinea="Hay casi 40.000 operaciones al día, pero la parte de monedas blindadas apenas se usa y las aplicaciones están empezando."
      >
        <PanelDatos color="cielo" rotulo="Un día en la red" titulo="Lo que enseñan los exploradores">
          <ul className="mid-fichas gbc-pasteles">
            <li><small>Operaciones en 24 horas</small><h3>39.571</h3><p>Llevaba 3,7 millones en total. Hasta septiembre de 2026 casi no había movimiento.</p></li>
            <li><small>Salidas blindadas en 24 horas</small><h3>151</h3><p>Son envíos de monedas ocultas. Poquísimos para una red de privacidad.</p></li>
            <li><small>Contratos publicados</small><h3>2.119</h3><p>En la hora que miramos se usaron nueve, y uno solo se llevó tres de cada cuatro llamadas.</p></li>
          </ul>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Una advertencia para leer bien ese 151: cuenta monedas ocultas, no datos ocultos. Una aplicación puede proteger
            información sin sumar ahí. Desde fuera no se puede saber cuánto se protege.
          </p>
          <p>
            <strong>Un dato que ayuda a poner los pies en el suelo.</strong> Toda la red pagó unos 270 DUST en una hora. Si ese
            ritmo se mantiene un día entero, lo cubre el DUST de unos 9.100 NIGHT: alrededor de 333 €. Hoy no hace falta comprar
            muchos NIGHT para usar Midnight, así que su precio depende de lo que se espera de ella, no de lo que se usa.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/midnight/actividad-midnight.webp">
          La portada del explorador 1AM: 39.571 operaciones y 151 salidas blindadas en las últimas 24 horas.
        </GuiaCaptura>
        <div className="gbc-body">
          <h3 className="gbc-sub">Las aplicaciones que hay</h3>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Quién</th><th>Qué hace</th><th>Estado</th></tr></thead>
            <tbody>
              <tr><td><strong>Monument Bank</strong></td><td>Banco británico que ofrece <Termino slug="tokenizacion">depósitos tokenizados</Termino> a sus clientes</td><td>Lanzado el 16 de noviembre de 2026, con un tope de 250 millones de libras en esta fase</td></tr>
              <tr><td><strong>DIA</strong></td><td>Un <Termino slug="oraculo">oráculo</Termino>: lleva precios a la red</td><td>En marcha, con 25 precios</td></tr>
              <tr><td><strong>Nightshade</strong></td><td>Cambio de monedas dentro de Midnight</td><td>En marcha</td></tr>
              <tr><td><strong>Abyss Trade</strong></td><td>Cambios con las condiciones ocultas</td><td>En pruebas, fuera de la red principal</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body">
          <p>
            Monument es el caso más llamativo, y hay que leerlo con calma: los 250 millones son un límite, no lo que hay
            dentro. No hemos encontrado publicada la cantidad real.
          </p>
        </div>
        <p className="gbc-fuente">
          Operaciones, salidas blindadas y comisiones: explorador 1AM; contratos publicados: Subscan; los dos, 27 de diciembre de
          2026. Aplicaciones: informes mensuales de la Fundación Midnight y, sobre Monument, prensa financiera.
        </p>
      </GuiaSeccion>

      {/* ── 6 ── */}
      <GuiaSeccion
        id="moneda"
        n={6}
        color="lila"
        rotulo="La criptomoneda"
        titulo="La moneda NIGHT: quién la tiene y cuánta queda por salir"
        enUnaLinea="El deshielo terminó el 4 de diciembre de 2026; lo que pesa ahora es que la Fundación y su filial recibieron la mitad de todo, sin bloqueo."
      >
        <div className="gbc-body">
          <p>
            El 27 de diciembre de 2026, NIGHT costaba 0,0367 € y era la 81.ª por{" "}
            <Termino slug="market-cap">capitalización</Termino>, con 609 millones de euros. Está un 64 % por debajo de su
            máximo, 0,102 € el 9 de diciembre de 2025. En un año ha perdido un 51,4 %; en los últimos 30 días, un 20,2 %.
          </p>
          <p>
            Nunca habrá más de 24.000 millones. Se crearon todos de golpe, y no queda nada por fabricar. Lo que importa es
            quién los tiene:
          </p>
        </div>
        <PanelDatos color="lila" rotulo="Los 24.000 millones" titulo="Cómo se repartió NIGHT">
          <ul className="mid-barras gbc-pasteles">
            {REPARTO.map((r) => (
              <li key={r.nombre}>
                <span className="mid-barra-nombre">{r.nombre}<small>{r.que}</small></span>
                <span className="mid-barra" aria-hidden="true"><i style={{ width: `${r.ancho}%` }} /></span>
                <strong>{r.cifra}</strong>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <h3 className="gbc-sub">Por qué «circulan» 16.607 millones</h3>
          <p>
            Es el número que verás en cualquier web de precios, y confunde. Sale de sumar la Fundación, su filial y lo
            reclamado por personas: 8.400 + 3.660 + 4.547. La{" "}
            <Termino slug="oferta-circulante">oferta en circulación</Termino> cuenta lo que se <em>puede</em> mover, no lo que
            está en el mercado.
          </p>
          <p>
            Dicho de otro modo: de cada 100 NIGHT «en circulación», unos 73 se asignaron a la Fundación y a su filial. El
            propio libro blanco avisa de ello como un riesgo. Pueden usarlos cuando quieran, sin calendario obligatorio.
          </p>
          <h3 className="gbc-sub">El reparto gratuito y el deshielo</h3>
          <p>
            En 2025 se regalaron NIGHT en dos rondas, lo que en este mundo se llama{" "}
            <Termino slug="airdrop">airdrop</Termino>:
          </p>
          <ul>
            <li><strong>Glacier Drop</strong>, de agosto a octubre. Para quien tenía monedas en ocho redes, entre ellas Bitcoin, Ethereum y Cardano. Se reclamaron 3.547 millones desde más de 170.000 carteras.</li>
            <li><strong>Scavenger Mine</strong>, hasta el 19 de noviembre. Para cualquiera con un ordenador que resolviera acertijos matemáticos. Repartió 1.000 millones.</li>
          </ul>
          <p>
            Esas monedas se liberaron en cuatro partes del 25 %, una cada 90 días. La primera cayó en un día al azar a partir
            del 10 de diciembre de 2025. <strong>El deshielo acabó el 4 de diciembre de 2026.</strong>
          </p>
          <h3 className="gbc-sub">Qué puede salir todavía</h3>
          <ul>
            <li><strong>La reserva, 6.000 millones.</strong> Pagará a quien produzca bloques. No sale nada mientras la producción siga cerrada. Después saldrá cada vez más despacio: el plan habla de cientos de años.</li>
            <li><strong>La tesorería, 1.200 millones.</strong> Espera a que los dueños de NIGHT puedan votar.</li>
            <li><strong>Lost-and-Found, 193 millones.</strong> Una última oportunidad para quien no reclamó. No hemos encontrado ningún anuncio de apertura.</li>
          </ul>
        </div>
        <GuiaCaptura archivo="/capturas/midnight/subscan-midnight.webp">
          El explorador Subscan da la misma cifra: 16.607 millones en circulación, el 69 % del total. No dice de quién son.
        </GuiaCaptura>
        <p className="gbc-fuente">
          Precio y circulación: CoinGecko. Reparto: libro blanco de Midnight, versión 1.81. Reserva y tesorería: comprobadas en
          Cardano el 27 de diciembre de 2026, siguen intactas. Rondas y deshielo: blog de Midnight.
        </p>
      </GuiaSeccion>

      {/* ── 7 ── */}
      <GuiaSeccion
        id="tus-night"
        n={7}
        color="menta"
        rotulo="Lo que harás tú"
        titulo="Qué hacer con tus NIGHT: retirar, elegir red y generar DUST"
        enUnaLinea="Si reclamaste en 2025, retíralos antes de marzo de 2027; si compras, mira en qué red te los entregan."
      >
        <div className="gbc-body">
          <h3 className="gbc-sub">Si reclamaste en 2025 y no los has sacado</h3>
          <p>
            Tienes un plazo de gracia de 90 días desde el fin del deshielo: <strong>hasta principios de marzo de 2027</strong>.
            La fecha exacta no está publicada; la suma da el 4 de marzo. Después cierra la página oficial, midnight.gd.
          </p>
          <p>
            Según el libro blanco, tus NIGHT no se borran, pero tendrías que hablar tú con el contrato de Cardano, sin página
            que ayude. Es trabajo de programador. Hazlo ahora. Necesitas la cartera de Cardano que indicaste y algo de ADA para
            la comisión.
          </p>
          <h3 className="gbc-sub">Si los compras: hay tres NIGHT con el mismo nombre</h3>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Dónde vive</th><th>Qué es</th><th>¿Genera DUST?</th></tr></thead>
            <tbody>
              <tr><td><strong>Cardano</strong></td><td>La original. Aquí se crearon los 24.000 millones</td><td>Sí, si la registras</td></tr>
              <tr><td><strong>Midnight</strong></td><td>La versión dentro de la red. Con el puente oficial apagado, lo normal es tener la de Cardano</td><td>Sí, si la registras</td></tr>
              <tr><td><strong>BNB Chain</strong></td><td>Un <Termino slug="token-envuelto">vale</Termino> creado por el puente de Wanchain, una empresa ajena</td><td>No. Y es la que sufrió el robo de julio</td></tr>
            </tbody>
          </table>
        </div>
        <PanelDatos color="menta" rotulo="Paso a paso" titulo="Cómo se genera DUST con NIGHT de Cardano">
          <ol className="mid-pasos gbc-pasteles">
            <li><h3>Lleva los NIGHT a tu cartera de Cardano</h3><p>En un exchange no generan DUST para ti. Lace, GeroWallet y NuFi son las <Termino slug="wallet">carteras</Termino> que cita el proyecto.</p></li>
            <li><h3>Ten al menos 2,5 ADA</h3><p>El registro bloquea 1,59 ADA, que vuelven cuando lo cancelas. El resto es para comisiones.</p></li>
            <li><h3>Registra tu dirección</h3><p>Se hace en la aplicación enlazada en docs.midnight.network o dentro de GeroWallet. Tus NIGHT no salen de tu cartera.</p></li>
            <li><h3>Espera unas 12 horas</h3><p>Es lo que tarda Midnight en ver el registro en Cardano. Después, el DUST crece hasta llenarse en una semana.</p></li>
            <li><h3>No te registres dos veces</h3><p>Solo vale un registro por cartera. Con un segundo dejan de funcionar los dos.</p></li>
          </ol>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            <strong>¿Te compensa?</strong> Solo si vas a usar alguna aplicación de Midnight. Si compraste NIGHT por si sube, el
            DUST no te aporta nada: no se vende ni sube el valor de lo que tienes.
          </p>
          <p>
            <strong>¿Hay staking?</strong> No. Desconfía de quien te ofrezca <Termino slug="staking">staking</Termino> oficial
            de NIGHT: la reserva que debe pagarlo sigue bloqueada.
          </p>
        </div>
        <p className="gbc-fuente">
          Plazo: blog de Midnight, diciembre de 2026, y libro blanco. Registro: documentación oficial. Versión de BNB Chain:
          contrato 0xfe93…224f y CoinGecko.
        </p>
      </GuiaSeccion>

      {/* ── 8 ── */}
      <GuiaSeccion
        id="espana"
        n={8}
        color="amarillo"
        rotulo="Si vives en España"
        titulo="Midnight desde España: comprar NIGHT, la norma de 2027 y Hacienda"
        enUnaLinea="NIGHT se compra con euros en Kraken y Bit2Me; la norma europea sobre monedas anónimas no la nombra, y vender o permutar tributa."
      >
        <div className="gbc-body">
          <p>
            <strong>Comprar.</strong> El 27 de diciembre de 2026 la ofrecían con euros Kraken y Bit2Me, dos{" "}
            <Termino slug="exchange">exchanges</Termino> con licencia <Termino slug="mica">MiCA</Termino>. No aparecía en
            Bitvavo. Sacarla de Kraken costaba 15 NIGHT, unos 55 céntimos, con un mínimo de 20.
          </p>
          <p>
            Antes de comprar para usar la red, pregunta en qué cadena te la envían. Los datos públicos de Bit2Me la asociaban
            ese día a BNB Chain, y esa versión no genera DUST. Si solo quieres tenerla en el exchange, cambia menos.
          </p>
          <h3 className="gbc-sub">¿La afecta la norma europea de 2027?</h3>
          <p>
            Desde el 10 de julio de 2027, el Reglamento (UE) 2024/1624 prohíbe a bancos y plataformas mantener cuentas que
            permitan ocultar operaciones, también con monedas que refuerzan el anonimato. Afecta de lleno a las{" "}
            <Termino slug="moneda-de-privacidad">monedas de privacidad</Termino>.
          </p>
          <p>
            NIGHT es pública, y DUST no se puede enviar a otra persona: a primera vista, no encaja en esa descripción. Pero la
            norma no trae lista de monedas, y no conocemos a ninguna autoridad que se haya pronunciado sobre Midnight. Las
            monedas blindadas que se creen dentro son otro asunto. Hoy nadie puede darte un sí o un no seguro.
          </p>
          <p><strong>Hacienda.</strong> Tener NIGHT no tributa. Esto sí puede hacerlo:</p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Lo que haces</th><th>Lo que ve Hacienda</th></tr></thead>
            <tbody>
              <tr><td><strong>Recibes NIGHT de un reparto gratuito</strong></td><td>Ganancia en la base general, por su valor el día que puedes disponer de ellos</td></tr>
              <tr><td><strong>Generas DUST</strong></td><td>No conocemos una consulta que lo aclare. No se vende ni se transmite</td></tr>
              <tr><td><strong>Cambias NIGHT por otra moneda</strong></td><td>Una <Termino slug="permuta">permuta</Termino>: tributa como una venta</td></tr>
              <tr><td><strong>Vendes NIGHT por euros</strong></td><td><Termino slug="ganancia-patrimonial">Ganancia o pérdida</Termino>, con el método <Termino slug="fifo">FIFO</Termino></td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body">
          <p>
            <strong>Con números.</strong> Un deshielo te dejó 1.000 NIGHT cuando valían 0,04 €: son 40 € de ganancia ese día. Si
            los vendes a 0,0367 €, recibes 36,70 € y declaras además una pérdida de 3,30 €.
          </p>
          <p>
            Cada una de las cuatro partes llegó en una fecha distinta, con su precio. No hay una consulta sobre este deshielo:
            apunta las cuatro y, si la cantidad es grande, pregunta antes de declarar.
          </p>
          <p>
            Si algún día hay recompensas por producir bloques, el criterio conocido para el staking es el{" "}
            <Termino slug="rendimiento-del-capital-mobiliario">rendimiento del capital mobiliario</Termino> (consulta
            V1766-22).
          </p>
        </div>
        <p className="gbc-fuente">
          Mercados: datos públicos de Kraken, Bitvavo y Bit2Me. Norma: artículos 2, 79 y 90 del reglamento. El método completo, en la guía de{" "}
          <Link href="/guias/fiscalidad-cripto-espana">fiscalidad de las criptomonedas en España</Link>.
        </p>
      </GuiaSeccion>

      {/* ── 9 ── */}
      <GuiaSeccion
        id="riesgos"
        n={9}
        color="coral"
        rotulo="Lo que puede salir mal"
        titulo="Los riesgos de Midnight, con cifras"
        enUnaLinea="La red no ha sido atacada que sepamos, pero un puente ajeno perdió 515 millones de NIGHT y el control sigue en pocas manos."
      >
        <div className="gbc-body">
          <h3 className="gbc-sub">El robo del puente, julio de 2026</h3>
          <p>
            Un <Termino slug="bridge">puente</Termino> guarda tus monedas en una red y te da un vale en otra. Wanchain tenía uno
            entre Cardano y BNB Chain. El 20 de julio de 2026 alguien aprovechó un fallo en sus firmas y se llevó unos{" "}
            <strong>515 millones de NIGHT</strong>, entre 9 y 13 millones de dólares según quién haga la cuenta.
          </p>
          <p>
            El precio pasó de 0,0235 € a 0,0133 € en Kraken, un 43 % menos, y marcó el mínimo de su historia. Desde entonces se
            ha multiplicado por 2,7. La Fundación aclaró que el fallo era del puente, no de Midnight.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/midnight/aviso-puente-wanchain.webp" estrecha>
          El aviso de la Fundación Midnight: el incidente está limitado al puente de Wanchain y no afecta a la red.
        </GuiaCaptura>
        <div className="gbc-body">
          <p>
            <strong>Queda una duda abierta.</strong> La prensa contó que el puente se quedó con unos 12 millones de NIGHT de los
            527 que guardaba. El 27 de diciembre seguían emitidos 526 millones en BNB Chain. No hemos encontrado un informe final
            ni la prueba de que se hayan repuesto. Mientras no aparezca, esa versión es la que más riesgo tiene.
          </p>
          <h3 className="gbc-sub">Las webs falsas de reclamo</h3>
          <p>
            Un reparto con plazos es el cebo ideal para el <Termino slug="phishing">phishing</Termino>. Varios servicios de
            seguridad han señalado páginas que imitan el nombre de Midnight para vaciar carteras. Tres reglas:
          </p>
          <ul>
            <li>La página para retirar es <strong>midnight.gd</strong>. Escríbela tú; no entres desde un anuncio ni desde un mensaje.</li>
            <li>Nadie necesita tu <Termino slug="seed-phrase">frase de recuperación</Termino> para darte NIGHT.</li>
            <li>Lost-and-Found se hará con un contrato, y el proyecto dice que no tendrá página propia. Si una web te lo ofrece hoy, sospecha.</li>
          </ul>
          <h3 className="gbc-sub">Los riesgos de fondo</h3>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Riesgo</th><th>La cifra</th><th>Qué significa</th></tr></thead>
            <tbody>
              <tr><td><strong>Control</strong></td><td>130 turnos cerrados, 0 abiertos</td><td>Los bloques dependen de un grupo elegido, y la Fundación paga a casi todos</td></tr>
              <tr><td><strong>Monedas en pocas manos</strong></td><td>12.060 millones, el 50,25 %</td><td>La Fundación y su filial pueden mover su parte sin calendario</td></tr>
              <tr><td><strong>Poco uso</strong></td><td>270 DUST por hora</td><td>El precio descansa en expectativas, no en demanda</td></tr>
              <tr><td><strong>Red joven</strong></td><td>Nueve meses</td><td>Hay auditorías publicadas, pero un error en matemáticas tan nuevas podría tardar en verse</td></tr>
              <tr><td><strong>Precio</strong></td><td>−64 % desde el máximo</td><td>La <Termino slug="volatilidad">volatilidad</Termino> de una <Termino slug="altcoin">altcoin</Termino> con un año de vida</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body">
          <p>
            Y un matiz sobre la privacidad: la red puede ocultar tus datos, pero no puede proteger lo que una
            aplicación decide pedirte o guardar. Mira siempre qué publica cada una.
          </p>
        </div>
        <p className="gbc-fuente">
          Robo: aviso de la Fundación, análisis preliminar de BlockSec y prensa (crypto.news, FinanceFeeds, The Currency
          Analytics). Precio de ese día: Kraken. Emisión en BNB Chain: lectura propia del contrato. Concentración: libro blanco.
        </p>
        <DisclaimerRiesgo variante="general" />
      </GuiaSeccion>

      {/* ── 10 ── */}
      <GuiaSeccion
        id="preguntas"
        n={10}
        color="cielo"
        rotulo="Dudas sueltas"
        titulo="Preguntas frecuentes sobre Midnight"
      >
        <div className="gbc-body mid-preguntas">
          <h3>¿Midnight es lo mismo que Cardano?</h3>
          <p>No. Es otra red, creada por la misma empresa. NIGHT nació en Cardano y la mayoría sigue allí, pero ADA y NIGHT son monedas distintas: tener una no te da la otra.</p>
          <h3>¿Puedo vender el DUST?</h3>
          <p>No. No se puede enviar a otra persona. Solo puedes gastarlo, destinarlo a otra dirección mientras se genera o dejarlo en el tope.</p>
          <h3>¿Todavía puedo reclamar el Glacier Drop?</h3>
          <p>No, si no lo hiciste en 2025: aquel plazo cerró el 20 de octubre. Si lo reclamaste y no has retirado, tienes hasta principios de marzo de 2027. Para quien se lo perdió queda Lost-and-Found, con solo una parte de lo que le tocaba.</p>
          <h3>¿Queda algún desbloqueo grande de NIGHT?</h3>
          <p>El del reparto gratuito terminó el 4 de diciembre de 2026. Lo que falta depende de dos cambios sin fecha: abrir la producción de bloques y poner en marcha las votaciones.</p>
          <h3>¿Los envíos de NIGHT son privados?</h3>
          <p>No, se ven en el explorador. Si buscas pagos ocultos, NIGHT no está hecha para eso.</p>
          <h3>¿Cuántos NIGHT necesito para usar la red?</h3>
          <p>Muy pocos. Con las comisiones del 27 de diciembre de 2026, diez operaciones normales al día se pagaban con el DUST de menos de 2 NIGHT.</p>
        </div>
      </GuiaSeccion>

      <GuiaAnuncio producto="cursos" estado={d.estado} />

      <section id="quiz" className="gbc-section">
        <div className="gbc-gc">
          <h2 className="sr-only">Quiz: comprueba lo que has aprendido sobre Midnight</h2>
          {d.isRegistered ? <GuideMidnightQuiz /> : <GuideQuizCuenta slug={SLUG} />}
        </div>
      </section>

      <GuiaFinal slug={SLUG}>
        <GuideInteractions {...d.interacciones} />
      </GuiaFinal>

      <Footer />
    </div>
  );
}
