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
import GuideFilecoinCoste from "./GuideFilecoinCoste";
import GuideFilecoinQuiz from "./GuideFilecoinQuiz";
import "./filecoin.css";

/**
 * Guía «Qué es Filecoin» (27-12-2026).
 * Consulta objetivo: «qué es filecoin».
 *
 * Lo que tiene y las demás no: la caída de la capacidad año a año, cuántos pagan
 * hoy y cuánto, el final de Filecoin Plus con la actualización Solstice, si a un
 * particular le compensa guardar ahí sus fotos (con calculadora) y España.
 *
 * LO QUE CADUCA, y de dónde sale cada cifra (todo leído el 27-12-2026; el
 * detalle, en informes/guia-filecoin-hoja-de-datos.md):
 *  · Capacidad, proveedores, pagadores, pagos, datos guardados, monedas creadas
 *    y quemadas: Filecoin Data Portal, último día publicado, 25-12-2026.
 *  · Precio, puesto, máximo y monedas en circulación: CoinGecko.
 *  · Precios de Filecoin y Fil One: sus webs. iCloud+: apple.com/es. Van también
 *    en GuideFilecoinCoste, con el cambio del dólar.
 *  · Reparto de la recompensa: documentación de Filecoin y FIP-0118. La parte de
 *    los proveedores baja cada día hasta 2029: revisar el apartado 6 cada trimestre.
 *  · GLIF: DefiLlama y su documentación.
 *  · Kraken, Bitvavo y Bit2Me: API de cada plataforma.
 */
export const metadata = metadatosGuia("filecoin", {
  alternates: { canonical: "/guias/filecoin" },
  title: "Qué es Filecoin (FIL): uso, moneda y riesgos",
  description:
    "Qué es Filecoin, cómo demuestra que guarda tus archivos, cuántos lo pagan hoy, cuánto cuesta frente a iCloud, qué hace la moneda FIL y qué riesgos tiene.",
  openGraph: {
    title: "Qué es Filecoin: un disco duro repartido que paga en FIL",
    description:
      "Cómo funciona, quién lo usa de verdad, si te compensa para guardar tus fotos y qué hay detrás del precio de FIL. Con calculadora y quiz.",
    type: "article",
  },
});

const SLUG = "filecoin";

const SECCIONES = [
  { id: "que-es", label: "Qué es" },
  { id: "como-funciona", label: "Cómo funciona" },
  { id: "diferencias", label: "IPFS y la nube" },
  { id: "uso-real", label: "Uso real" },
  { id: "tus-fotos", label: "Guardar tus fotos" },
  { id: "moneda", label: "La moneda FIL" },
  { id: "rendimiento", label: "Prestar FIL" },
  { id: "espana", label: "Desde España" },
  { id: "riesgos", label: "Riesgos" },
  { id: "preguntas", label: "Preguntas" },
  { id: "quiz", label: "Quiz" },
];

/** Capacidad bruta en PiB (Filecoin Data Portal, 25 de diciembre salvo el máximo). El ancho es sobre el máximo. */
const CAPACIDAD = [
  { nombre: "Agosto de 2022", nota: "El máximo", cifra: "17.302 PiB", ancho: 100 },
  { nombre: "Diciembre de 2023", nota: "3.171 proveedores", cifra: "9.041 PiB", ancho: 52.3 },
  { nombre: "Diciembre de 2024", nota: "1.921 proveedores", cifra: "4.389 PiB", ancho: 25.4 },
  { nombre: "Diciembre de 2025", nota: "1.072 proveedores", cifra: "2.513 PiB", ancho: 14.5 },
  { nombre: "Diciembre de 2026", nota: "417 proveedores", cifra: "1.065 PiB", ancho: 6.2 },
];

/** Reparto del máximo de 2.000 millones de FIL (especificación de Filecoin). El ancho es sobre el mayor. */
const REPARTO = [
  { nombre: "Proveedores", nota: "Recompensas por guardar", cifra: "55 %", ancho: 100 },
  { nombre: "Protocol Labs", nota: "Empresa y equipo", cifra: "15 %", ancho: 27.3 },
  { nombre: "Reserva", nota: "Sin destino decidido", cifra: "15 %", ancho: 27.3 },
  { nombre: "Venta y ecosistema", nota: "El 7,5 % se vendió en 2017", cifra: "10 %", ancho: 18.2 },
  { nombre: "Filecoin Foundation", nota: "La fundación", cifra: "5 %", ancho: 9.1 },
];

export default async function GuiaFilecoin() {
  const d = await datosDeGuia(SLUG);

  return (
    <div className="gbc-wrap">
      <GuideBreadcrumbJsonLd slug={SLUG} />
      <SiteNav {...d.nav} />

      <header className="gbc-hero">
        <h1 className="gbc-hero-title">
          Qué es Filecoin:
          <br />
          <span className="gbc-hero-gold">un disco duro repartido por el mundo</span>
        </h1>
        <p className="gbc-respuesta">
          <strong>Filecoin es una red donde unos alquilan espacio de disco y otros pagan por guardar archivos, sin una
          empresa única en medio.</strong>{" "}
          Quien guarda tiene que demostrar a menudo que sigue teniendo los datos, y cobra en su moneda, FIL. La
          tecnología funciona, pero hoy la usan pocos clientes de pago.
        </p>
        <p className="gbc-revisado">
          Revisada el <strong>27 de diciembre de 2026</strong> · 0,41 € por FIL · puesto 105 por capitalización
        </p>
      </header>

      <GuiaIndice slug={SLUG} secciones={SECCIONES} />

      {/* ── 1 ── */}
      <GuiaSeccion
        id="que-es"
        n={1}
        color="cielo"
        rotulo="Lo básico"
        titulo="Qué es Filecoin y quién está detrás"
        enUnaLinea="Un mercado de espacio de disco sobre una cadena de bloques, creado por Protocol Labs y en marcha desde octubre de 2020."
      >
        <div className="gbc-body">
          <p>
            Imagina un guardamuebles sin dueño. Miles de personas ofrecen su trastero, tú eliges uno y pagas por usarlo. Un
            inspector pasa a menudo a comprobar que tus cajas siguen dentro. En Filecoin las cajas son archivos y
            el inspector es una <Termino slug="blockchain">cadena de bloques</Termino>.
          </p>
          <p>
            Quien ofrece espacio se llama <strong>proveedor de almacenamiento</strong>. No es un vecino con un disco
            viejo: suelen ser empresas con servidores. Cobran por dos vías: lo que paga el cliente y las monedas
            nuevas que crea la red.
          </p>
          <h3 className="gbc-sub">De la venta de 2017 a la red de 2020</h3>
          <p>
            Lo creó <strong>Protocol Labs</strong>, la empresa de Juan Benet, que también inventó <Termino slug="ipfs">IPFS</Termino>. En 2017 vendió
            la moneda antes de que existiera la red, en una <Termino slug="ico">ICO</Termino>. Reunió 205,8 millones de
            dólares de más de 2.100 inversores.
          </p>
          <p>
            Los asesores pagaron 0,075 dólares por FIL. El público, desde 1 dólar, antes de descuentos. Hoy vale 0,44
            dólares. La red arrancó tres años después, el 15 de octubre de 2020. La cuida también la Filecoin Foundation,
            una fundación aparte.
          </p>
        </div>
        <p className="gbc-fuente">
          Recaudación: blog de Filecoin, 13 de septiembre de 2017. Precios de la venta y fecha de arranque: demanda de la
          SEC contra Binance, 5 de junio de 2023.
        </p>
      </GuiaSeccion>

      {/* ── 2 ── */}
      <GuiaSeccion
        id="como-funciona"
        n={2}
        color="lila"
        rotulo="Paso a paso"
        titulo="Cómo funciona Filecoin: guardar y demostrarlo"
        enUnaLinea="Pagas a un proveedor, él demuestra una y otra vez que tiene tu archivo y, si falla, deja de cobrar o pierde dinero."
      >
        <div className="gbc-body">
          <p>
            Guardar un archivo en el ordenador de un desconocido tiene un problema: puede borrarlo y seguir cobrando.
            Filecoin lo resuelve con matemáticas. La red pide al azar un trozo de los datos, y solo quien los tiene
            puede contestar a tiempo.
          </p>
        </div>
        <PanelDatos color="lila" rotulo="De tu disco a la red" titulo="El viaje de un archivo">
          <ol className="fil-pasos gbc-pasteles">
            <li><h3>Recibe un identificador</h3><p>Se calcula a partir del contenido. Si cambia una sola letra, cambia el identificador.</p></li>
            <li><h3>Se copia en dos proveedores</h3><p>Dos es lo que viene puesto. Puedes pedir más copias y pagar más.</p></li>
            <li><h3>Cada proveedor demuestra que lo tiene</h3><p>La prueba queda apuntada en la cadena, a la vista de todos.</p></li>
            <li><h3>Cobra solo si cumple</h3><p>El dinero sale poco a poco de un depósito que has puesto tú.</p></li>
          </ol>
        </PanelDatos>
        <div className="gbc-body">
          <h3 className="gbc-sub">Dos formas de guardar, dos pruebas</h3>
          <p>
            <strong>Almacenamiento caliente.</strong> Es para archivos que se abren a menudo. Su prueba se llama PDP y
            comprueba trozos elegidos por sorteo. Existe desde 2025 y es la base del servicio actual.
          </p>
          <p>
            <strong>Archivo.</strong> Es para datos que casi nunca se tocan. El proveedor «sella» una copia única, un
            proceso lento que le impide fingir que tiene varias (PoRep). Después demuestra cada día que sigue ahí (PoSt).
          </p>
          <h3 className="gbc-sub">Qué pasa si un proveedor falla</h3>
          <p>
            En el caliente, no cobra ese periodo y el fallo queda registrado. En el sellado es más duro. El proveedor ha
            dejado FIL como <Termino slug="colateral">garantía</Termino> y sufre{" "}
            <Termino slug="slashing">slashing</Termino>: pierde poder al momento y paga cada día que siga
            fallando. A los 42 días seguidos, la red da ese espacio por terminado.
          </p>
          <p>
            Ese castigo no te devuelve el archivo. Las multas se destruyen, no son una indemnización. Lo que te
            protege es la segunda copia.
          </p>
        </div>
        <p className="gbc-fuente">Pruebas, copias y penalizaciones: documentación de Filecoin, leída el 27 de diciembre de 2026.</p>
      </GuiaSeccion>

      {/* ── 3 ── */}
      <GuiaSeccion
        id="diferencias"
        n={3}
        color="menta"
        rotulo="La comparación"
        titulo="En qué se diferencia Filecoin de IPFS y de la nube"
        enUnaLinea="IPFS encuentra archivos, pero no los guarda; Google o Amazon los guardan, pero tienes que creerles; Filecoin cobra y lo demuestra."
      >
        <div className="gbc-body">
          <p>
            Se confunden porque nacieron en la misma casa. <strong>IPFS</strong> es una forma de poner nombre a los
            archivos y pasarlos de un ordenador a otro. Un archivo sigue ahí mientras alguien quiera tenerlo. Filecoin añade
            lo que faltaba: alguien que cobra por no borrarlo.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th></th><th>Filecoin</th><th>IPFS</th><th>Google, Apple o Amazon</th></tr></thead>
            <tbody>
              <tr><td><strong>Quién guarda</strong></td><td>Proveedores independientes</td><td>Quien quiera, mientras quiera</td><td>Una empresa</td></tr>
              <tr><td><strong>¿Demuestra que lo tiene?</strong></td><td>Sí, en una cadena pública</td><td>No</td><td>No: te fías de su contrato</td></tr>
              <tr><td><strong>¿Se paga?</strong></td><td>Sí</td><td>No forma parte del sistema</td><td>Sí, salvo los planes gratis</td></tr>
              <tr><td><strong>¿Quién puede leerlo?</strong></td><td>Cualquiera, si no lo cifras</td><td>Cualquiera que tenga su identificador</td><td>Tú y, según el servicio, la empresa</td></tr>
              <tr><td><strong>Si pierdes el acceso</strong></td><td>Nadie recupera tu <Termino slug="clave-privada">clave</Termino></td><td>No hay cuentas</td><td>Hay soporte y recuperación</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body">
          <p>
            La ventaja de Filecoin es que no dependes de una sola empresa ni de su palabra. El precio es la comodidad: tú
            eres tu propio servicio técnico.
          </p>
          <p>
            Tampoco es lo mismo que <Link href="/guias/render">Render</Link>, que alquila tarjetas gráficas para hacer
            cálculos. Filecoin alquila disco. Los dos pagan con una moneda a quien pone las máquinas.
          </p>
        </div>
        <p className="gbc-fuente">Funciones de IPFS y de Filecoin: documentación de Filecoin.</p>
      </GuiaSeccion>

      {/* ── 4 ── */}
      <GuiaSeccion
        id="uso-real"
        n={4}
        color="amarillo"
        rotulo="Los números"
        titulo="Quién usa Filecoin de verdad en 2026"
        enUnaLinea="La capacidad ha caído un 94 % desde 2022 y solo 185 cuentas pagan por el almacenamiento caliente, aunque los datos guardados crecen."
      >
        <div className="gbc-body">
          <p>
            Durante años se presumió de tamaño. Un PiB son algo más de mil billones de bytes: unos 1.126 discos de
            1 TB. En agosto de 2022 la red ofrecía 17.302. Desde entonces no ha parado de encoger.
          </p>
        </div>
        <PanelDatos color="amarillo" rotulo="Capacidad de la red" titulo="El disco que ofrece Filecoin, año a año">
          <ul className="fil-barras gbc-pasteles">
            {CAPACIDAD.map((c) => (
              <li key={c.nombre}>
                <span className="fil-barra-nombre">{c.nombre}<small>{c.nota}</small></span>
                <span className="fil-barra" aria-hidden="true"><i style={{ width: `${c.ancho}%` }} /></span>
                <strong>{c.cifra}</strong>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <div className="gbc-body">
          <h3 className="gbc-sub">Por qué había tanto disco y tan pocos clientes</h3>
          <p>
            La red pagaba por tener espacio, estuviera lleno o vacío. Para premiar los datos útiles nació{" "}
            <strong>Filecoin Plus</strong>: un archivo «verificado» contaba diez veces más al repartir monedas. El premio era
            tan grande que atrajo trampas.
          </p>
          <p>
            No lo dicen solo los críticos. La propuesta oficial que lo eliminó habla de «demanda de clientes falsa». Se
            retiró el 19 de octubre de 2026 con la actualización <strong>Solstice</strong>. Ahora todo espacio nuevo cuenta
            igual, tenga datos o no. Por eso la capacidad no dice cuánto se usa la red.
          </p>
          <h3 className="gbc-sub">Cuántos pagan y cuánto</h3>
        </div>
        <PanelDatos color="cielo" rotulo="25 de diciembre de 2026" titulo="El uso que se paga dentro de la cadena">
          <ul className="fil-cifras gbc-pasteles">
            <li><strong>185</strong><span>cuentas pagando por almacenamiento caliente. Hace un año eran 66.</span></li>
            <li><strong>189.000 $</strong><span>pagados desde que existe el sistema de cobro. Casi la mitad, en los últimos 30 días.</span></li>
            <li><strong>925 TiB</strong><span>de datos distintos guardados. El 14 de diciembre eran 42.</span></li>
          </ul>
        </PanelDatos>
        <GuiaCaptura archivo="/capturas/filecoin/portal.webp">
          El panel público de la red. Los pagos van a un ritmo de unos 180.000 dólares al año y la casilla de grandes
          clientes de pago marca cero.
        </GuiaCaptura>
        <div className="gbc-body">
          <p>
            Para comparar: en los últimos doce meses la red creó monedas para sus proveedores por unos 20 millones de
            dólares. Es <strong>unas cien veces lo que pagaron los clientes</strong> en la cadena. Hoy a Filecoin lo sostiene la
            moneda nueva, no el negocio.
          </p>
          <p>
            Dos avisos sobre estos datos. Lo que se cobra con factura o tarjeta fuera de la cadena no aparece. Y el salto
            de diciembre es tan brusco que conviene esperar: no hemos podido averiguar quién está detrás.
          </p>
          <h3 className="gbc-sub">Qué funciona ya y qué está por ver</h3>
          <ul>
            <li><strong>Funciona: Filecoin Onchain Cloud.</strong> El servicio de almacenamiento caliente, abierto desde marzo de 2026.</li>
            <li><strong>Funciona: Fil One.</strong> Almacenamiento para empresas compatible con las herramientas de Amazon. Se paga en dólares y no acepta FIL.</li>
            <li><strong>Por ver: que lleguen clientes grandes.</strong> Es la apuesta de Solstice, y sus primeros resultados son de hace semanas.</li>
            <li><strong>En contra: el mantenimiento de IPFS.</strong> Protocol Labs dejó de pagar al equipo que lo cuidaba, que cesó su trabajo el 30 de septiembre de 2026. En octubre, el proyecto anunció que otros equipos tomaban el relevo.</li>
          </ul>
        </div>
        <p className="gbc-fuente">
          Capacidad, proveedores, pagos y datos: Filecoin Data Portal, último día publicado. Filecoin Plus y Solstice:
          propuesta FIP-0118. IPFS: Cointelegraph, 25 de agosto de 2026, y blog de IPFS, octubre de 2026.
        </p>
      </GuiaSeccion>

      <GuiaAnuncio producto="portfolio" variante="compacto" estado={d.estado} />

      {/* ── 5 ── */}
      <GuiaSeccion
        id="tus-fotos"
        n={5}
        color="cielo"
        rotulo="Para ti"
        titulo="¿Puedes guardar tus fotos en Filecoin? ¿Compensa?"
        enUnaLinea="Se puede y es barato, pero nace público, sin copia automática y sin nadie que te ayude: para fotos personales no suele compensar."
      >
        <div className="gbc-body">
          <p>
            Sí, un particular puede. La consola oficial, todavía en pruebas, deja registrarse con un correo y pagar
            con tarjeta. El precio es de
            5 dólares por TiB al mes con dos copias, más 24 céntimos fijos. Un TiB es un 10 % más que un TB.
          </p>
          <GuiaNota color="coral">
            <div className="gbc-nota-titulo">Lo que subes es público si no lo cifras</div>
            <div className="gbc-nota-cuerpo">
              <p>En el almacenamiento caliente, cualquiera que tenga el identificador puede descargar el archivo. El proveedor
              también puede leerlo. Nunca subas un DNI, un contrato o fotos de tu familia sin cifrarlos antes en tu
              ordenador.</p>
            </div>
          </GuiaNota>
        </div>
        <GuiaCaptura archivo="/capturas/filecoin/publico.webp">
          La documentación oficial lo dice sin rodeos: el almacenamiento caliente es público por defecto y los enlaces no
          son secretos.
        </GuiaCaptura>
        <div className="gbc-body">
          <h3 className="gbc-sub">Cuánto cuesta frente a un servicio normal</h3>
          <p>
            Fil One es la opción privada: 5,99 dólares por TB, con ese mismo importe como mínimo al mes. Cifra los
            archivos, aunque las claves las tiene quien opera el servicio. En la tabla, al lado, los planes de iCloud+ en
            España.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Guardas</th><th>Filecoin directo</th><th>Fil One</th><th>iCloud+</th></tr></thead>
            <tbody>
              <tr><td><strong>50&nbsp;GB</strong></td><td>0,44&nbsp;€ al mes</td><td>5,59&nbsp;€</td><td>0,99&nbsp;€</td></tr>
              <tr><td><strong>200&nbsp;GB</strong></td><td>1,07&nbsp;€</td><td>5,59&nbsp;€</td><td>2,99&nbsp;€</td></tr>
              <tr><td><strong>1&nbsp;TB</strong></td><td>4,46&nbsp;€</td><td>5,59&nbsp;€</td><td>9,99&nbsp;€ (plan de 2 TB)</td></tr>
              <tr><td><strong>2&nbsp;TB</strong></td><td>8,71&nbsp;€</td><td>11,17&nbsp;€</td><td>9,99&nbsp;€</td></tr>
            </tbody>
          </table>
        </div>
        <GuiaCaptura archivo="/capturas/filecoin/fil-one.webp">
          Los precios de Fil One: 5,99 dólares por TB al mes, sin cobrar por descargar, y un mínimo de 5,99 dólares.
        </GuiaCaptura>
        <Practica titulo="Cuánto te costaría guardar tus archivos">
          <GuideFilecoinCoste />
        </Practica>
        <div className="gbc-body">
          <p>
            Con 200 GB te ahorras unos dos euros al mes. A cambio, cifras tú, subes tú y vigilas tú el saldo. Si se agota
            el depósito, los proveedores pueden borrar los archivos. Tampoco hay una aplicación que copie sola las fotos
            del móvil.
          </p>
          <p>
            <strong>Tiene sentido</strong> para datos públicos que quieres que se puedan comprobar, para programadores y
            como copia extra ya cifrada. <strong>No lo uses como única copia</strong> de algo que no puedas perder.
          </p>
        </div>
        <p className="gbc-fuente">
          Precios: documentación de Filecoin, Fil One y Apple España, 27 de diciembre de 2026. En euros, con el dólar a
          0,9326. En Filecoin faltan las tasas sueltas, de menos de tres céntimos cada una, y los posibles impuestos.
        </p>
      </GuiaSeccion>

      {/* ── 6 ── */}
      <GuiaSeccion
        id="moneda"
        n={6}
        color="lila"
        rotulo="La moneda"
        titulo="Para qué sirve FIL y cuántos hay"
        enUnaLinea="FIL paga las operaciones y hace de garantía de los proveedores; se crean unas nueve veces más de los que se queman."
      >
        <div className="gbc-body">
          <p>FIL tiene tres trabajos claros dentro de la red:</p>
          <ul>
            <li><strong>Premio.</strong> La red crea FIL para los proveedores que ganan un bloque.</li>
            <li><strong>Garantía.</strong> Cada proveedor bloquea FIL por el espacio que promete. Hay unos 55 millones parados así.</li>
            <li><strong>Comisión.</strong> Cada operación paga <Termino slug="gas">gas</Termino> en FIL, y una parte se destruye.</li>
          </ul>
          <p>
            Falta uno, y es el que muchos dan por hecho: <strong>para guardar archivos no hace falta comprar FIL</strong>. El
            servicio nuevo tiene el precio en dólares y se paga con una{" "}
            <Termino slug="stablecoin">stablecoin</Termino>. Para las comisiones basta con 0,05 FIL, que la consola añade sola. Si llegan más clientes, FIL se beneficia solo de forma
            indirecta.
          </p>
        </div>
        <PanelDatos color="lila" rotulo="Un máximo de 2.000 millones" titulo="Para quién se reservó cada parte de FIL">
          <ul className="fil-barras gbc-pasteles">
            {REPARTO.map((r) => (
              <li key={r.nombre}>
                <span className="fil-barra-nombre">{r.nombre}<small>{r.nota}</small></span>
                <span className="fil-barra" aria-hidden="true"><i style={{ width: `${r.ancho}%` }} /></span>
                <strong>{r.cifra}</strong>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <div className="gbc-body">
          <h3 className="gbc-sub">Los desbloqueos han terminado</h3>
          <p>
            La parte de Protocol Labs y de la fundación se fue soltando durante seis años, con un calendario de{" "}
            <Termino slug="vesting">vesting</Termino>. Acabó el 15 de octubre de 2026. Es una buena noticia para la moneda:
            en el último año habían entrado por ahí casi 55 millones de FIL.
          </p>
          <p>
            Lo que sigue es la creación para proveedores: 22,6 millones en doce meses, un 2,6 % de los 863 millones en{" "}
            <Termino slug="oferta-circulante">circulación</Termino>. En los últimos 30 días se crearon 1,68 millones y se{" "}
            <Termino slug="quema-de-tokens">quemaron</Termino> 0,18.
          </p>
          <h3 className="gbc-sub">Qué cambió con Solstice</h3>
          <p>
            Antes, toda la recompensa iba a los proveedores. Ahora su parte baja del 95 % al 50 % en unos nueve trimestres.
            Otra parte va a empresas que traigan clientes de pago, y solo crece si esos pagos cumplen objetivos. Lo que no
            llega a nadie se quema.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/filecoin/reparto.webp">
          El reparto de cada recompensa desde el 19 de octubre de 2026: consenso, servicio y quema. Si no llegan clientes,
          la quema puede alcanzar el 40 %.
        </GuiaCaptura>
        <div className="gbc-body">
          <p>
            Tiene doble filo. Se crea menos moneda, pero el proveedor cobra menos y puede apagar sus máquinas. Desde la
            víspera de Solstice, la capacidad ha bajado otro 19 %.
          </p>
        </div>
        <p className="gbc-fuente">
          Reparto: especificación de Filecoin. Creación, quema y garantías: Filecoin Data Portal, 25 de diciembre de 2026.
          Circulación: CoinGecko; la fórmula de la propia red da 933 millones, porque cuenta de otra manera.
        </p>
      </GuiaSeccion>

      {/* ── 7 ── */}
      <GuiaSeccion
        id="rendimiento"
        n={7}
        color="amarillo"
        rotulo="Ganar con FIL"
        titulo="Staking de Filecoin: en realidad es un préstamo"
        enUnaLinea="Filecoin no tiene staking para particulares: lo que se anuncia así es prestar tus FIL a proveedores, y ser proveedor no es para casa."
      >
        <div className="gbc-body">
          <p>
            En otras redes, el <Termino slug="staking">staking</Termino> consiste en bloquear monedas para ayudar a validar.
            Aquí manda el disco, no las monedas. Pero los proveedores necesitan FIL para su garantía y hay quien se los
            presta.
          </p>
          <h3 className="gbc-sub">GLIF, el caso más grande</h3>
          <p>
            Depositas FIL y recibes iFIL, un recibo que sube de valor con los intereses. Tenía 25,1 millones de FIL y pagaba
            un 5,46 % anual el 27 de diciembre de 2026, que cambia cada día. De los intereses que pagan los proveedores, GLIF se
            queda con el 10 %.
          </p>
          <p>
            Es <Termino slug="lending">lending</Termino>, con sus riesgos. Si un proveedor no devuelve, iFIL vale menos.
            Para salir, el fondo tiene que tener monedas libres. Y el programa puede tener un fallo, aunque esté
            auditado.
          </p>
          <GuiaNota color="amarillo">
            <div className="gbc-nota-titulo">Un 5,5 % no tapa una caída del 63 %</div>
            <div className="gbc-nota-cuerpo">
              <p>Mil FIL valen hoy 411 €. En un año, al 5,46 %, serían 1.055 FIL. Si el precio repitiera la caída del último
              año, valdrían unos 160 €.</p>
            </div>
          </GuiaNota>
          <p>
            Hay un aviso cercano. En abril de 2024 la policía china detuvo al equipo de STFIL, otro servicio de este tipo.
            Según la prensa, unos 23 millones de dólares en FIL acabaron en una dirección desconocida.
          </p>
          <h3 className="gbc-sub">Ser proveedor: no es para casa</h3>
          <p>
            Hace falta un mínimo de 10 TiB de poder para optar a ganar bloques. Para sellar datos, la documentación pide 32
            núcleos y 1 TiB de memoria RAM solo en la primera fase. Por 100 TiB de espacio hay que bloquear unos 640 FIL. Y
            una cuarta parte de lo ganado se cobra al momento; el resto, durante unos 180 días.
          </p>
        </div>
        <p className="gbc-fuente">
          GLIF: su documentación y DefiLlama. Requisitos y garantía: documentación de Filecoin; los 640 FIL son un cálculo
          propio con 0,20 por cada 32 GiB. STFIL: prensa, abril de 2024.
        </p>
      </GuiaSeccion>

      {/* ── 8 ── */}
      <GuiaSeccion
        id="espana"
        n={8}
        color="menta"
        rotulo="Si vives en España"
        titulo="Comprar Filecoin desde España y qué pide Hacienda"
        enUnaLinea="FIL se compra con euros en Kraken, Bitvavo y Bit2Me; vender, cambiarlo o cobrar intereses tiene consecuencias en la renta."
      >
        <div className="gbc-body">
          <p>
            <strong>Comprar.</strong> El 27 de diciembre de 2026 tenían FIL con euros Kraken, Bitvavo y Bit2Me, las tres
            autorizadas bajo <Termino slug="mica">MiCA</Termino>.
          </p>
          <p>
            <strong>Sacarlo a tu cartera.</strong> Bitvavo cobra 0,8 FIL, unos 33 céntimos, y pide un mínimo de 2,5. Las
            direcciones de Filecoin empiezan por «f». Las que empiezan por «0x» son del entorno compatible con{" "}
            <Link href="/guias/ethereum">Ethereum</Link>, y no todos los exchanges envían a ellas. Haz antes una prueba
            pequeña.
          </p>
          <p>
            <strong>Hacienda.</strong> Tener FIL guardado no tributa. Esto sí:
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Lo que haces</th><th>Lo que ve Hacienda</th></tr></thead>
            <tbody>
              <tr><td><strong>Vendes FIL por euros</strong></td><td><Termino slug="ganancia-patrimonial">Ganancia o pérdida</Termino>, con el método <Termino slug="fifo">FIFO</Termino></td></tr>
              <tr><td><strong>Cambias FIL por otra moneda</strong></td><td>Una <Termino slug="permuta">permuta</Termino>: tributa como una venta</td></tr>
              <tr><td><strong>Cobras intereses por prestar</strong></td><td><Termino slug="rendimiento-del-capital-mobiliario">Rendimiento del capital mobiliario</Termino></td></tr>
              <tr><td><strong>Recibes iFIL a cambio de FIL</strong></td><td>No está claro: puede verse como una permuta. Consúltalo antes</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">
          Mercados y retirada: API de cada plataforma, 27 de diciembre de 2026. El método completo, en la guía de{" "}
          <Link href="/guias/fiscalidad-cripto-espana">fiscalidad de las criptomonedas en España</Link>.
        </p>
      </GuiaSeccion>

      {/* ── 9 ── */}
      <GuiaSeccion
        id="riesgos"
        n={9}
        color="coral"
        rotulo="Lo que puede salir mal"
        titulo="Los riesgos de Filecoin"
        enUnaLinea="FIL vale un 99,8 % menos que en 2021, la red encoge y los clientes de pago son todavía muy pocos."
      >
        <div className="gbc-body">
          <ul>
            <li><strong>El precio.</strong> De 201,43 € el 1 de abril de 2021 a 0,41 €. En el último año, un 63 % menos; en 30 días, un 15,5 %. El mínimo histórico, 0,34 €, es del 4 de diciembre de 2026.</li>
            <li><strong>Poco negocio.</strong> Los clientes pagan en la cadena unas cien veces menos de lo que la red reparte en monedas nuevas. Si no crecen, el premio sale de quien tiene FIL.</li>
            <li><strong>Menos proveedores.</strong> Quedan 417, uno de cada diez de los que había en agosto de 2022. Con menos manos, la red está menos repartida.</li>
            <li><strong>Copias que faltan.</strong> El 25 de diciembre, solo el 5 % de los datos calientes estaba en dos proveedores o más. Comprueba que los tuyos sí lo están.</li>
            <li><strong>Competencia fuerte.</strong> Amazon, Google y Apple llevan años de ventaja, y hay otras redes de almacenamiento con moneda propia.</li>
            <li><strong>La ley.</strong> En 2023 la SEC, el supervisor de Estados Unidos, dijo que FIL era un valor financiero en sus demandas contra Binance y Coinbase. Las dos se retiraron en 2025 sin que un juez lo decidiera.</li>
          </ul>
        </div>
        <p className="gbc-fuente">
          Precio: CoinGecko, 27 de diciembre de 2026. Red y copias: Filecoin Data Portal. Demandas: documentos del tribunal
          de 2023 y 2025; la retirada de la de Binance, por la prensa.
        </p>
        <DisclaimerRiesgo variante="general" />
      </GuiaSeccion>

      {/* ── 10 ── */}
      <GuiaSeccion
        id="preguntas"
        n={10}
        color="cielo"
        rotulo="Dudas sueltas"
        titulo="Preguntas frecuentes sobre Filecoin"
      >
        <div className="gbc-body fil-preguntas">
          <h3>¿Es lo mismo Filecoin que FIL?</h3>
          <p>Filecoin es la red y FIL es su moneda. Puedes usar la red sin tener FIL, y puedes tener FIL sin guardar nunca un archivo.</p>
          <h3>¿Filecoin tiene futuro?</h3>
          <p>Nadie lo sabe. Mira tres datos: si suben los pagos de clientes, si deja de caer el número de proveedores y si la quema se acerca a lo que se crea. Los tres están en el panel público de la red.</p>
          <h3>¿Puede FIL volver a los 200 euros?</h3>
          <p>Con las monedas que circulan hoy, la red tendría que valer unos 174.000 millones de euros. Son 490 veces los 355 millones actuales. En 2021 circulaban muchas menos.</p>
          <h3>¿Qué pasa si mi proveedor desaparece?</h3>
          <p>Si tenías dos copias, la descargas del otro y haces una nueva. Si solo tenías una, puedes perder el archivo.</p>
          <h3>¿Se puede borrar algo subido a Filecoin?</h3>
          <p>Sí, puedes pedirlo y el proveedor lo quita de sus discos. Queda apuntado que existió. Y nadie puede borrar la copia de quien ya lo descargó.</p>
          <h3>¿Se puede minar Filecoin con un disco duro en casa?</h3>
          <p>En la práctica, no. Entre el mínimo de espacio, los servidores para sellar y los FIL de garantía, es un negocio de centros de datos.</p>
        </div>
      </GuiaSeccion>

      <GuiaAnuncio producto="cursos" estado={d.estado} />

      <section id="quiz" className="gbc-section">
        <div className="gbc-gc">
          <h2 className="sr-only">Quiz: comprueba lo que has aprendido sobre Filecoin</h2>
          {d.isRegistered ? <GuideFilecoinQuiz /> : <GuideQuizCuenta slug={SLUG} />}
        </div>
      </section>

      <GuiaFinal slug={SLUG}>
        <GuideInteractions {...d.interacciones} />
      </GuiaFinal>
      <Footer />
    </div>
  );
}
