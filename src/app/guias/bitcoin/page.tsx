import type { Metadata } from "next";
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
import GuiaNota from "@/components/guias/GuiaNota";
import { datosDeGuia } from "@/lib/guiaDatos";
import GuideBitcoinCaidas from "./GuideBitcoinCaidas";
import GuideBitcoinQuiz from "./GuideBitcoinQuiz";
import "./bitcoin.css";

/**
 * Guía «Qué es Bitcoin» (27-12-2026). Consulta objetivo: «qué es bitcoin».
 *
 * La ficha `bitcoin` del diccionario va a por «bitcoin significado» y enlaza
 * aquí: una consulta, una página. El curso «Bitcoin y DCA» es la continuación
 * de pago (cómo comprarlo con un plan) y es el anuncio final.
 *
 * Lo que tiene y las demás no: las cinco grandes caídas con lo que se tardó en
 * volver al máximo, y un simulador para aplicarlas a tu dinero; lo que cuesta
 * hoy un envío, leído en la red; quién mina de verdad; y qué ve Hacienda.
 *
 * LO QUE CADUCA, y de dónde sale (todo leído el 27-12-2026; el detalle, en
 * informes/guia-bitcoin-hoja-de-datos.md):
 *  · Precio, puesto y capitalización: CoinGecko.
 *  · Emitidos, comisiones, reparto de la minería y próximo halving: la propia
 *    red, por la API pública de mempool.space (bloque 981.794).
 *  · Caídas: precio diario de Coin Metrics. La de 2025 sigue abierta.
 *  · Operaciones al día: Coin Metrics, media de 31 días.
 *  · Energía: Universidad de Cambridge, abril de 2025. Han anunciado una segunda
 *    edición: al salir, se cambia.
 * Al revisarla se cambian también PRECIO y la última caída en
 * GuideBitcoinCaidas.
 */
export const metadata: Metadata = {
  alternates: { canonical: "/guias/bitcoin" },
  title: "Qué es Bitcoin y cómo funciona, sin tecnicismos",
  description:
    "Qué es Bitcoin, explicado desde cero: quién lo creó, cómo se envía, por qué solo habrá 21 millones, cuánto ha llegado a caer y qué pide Hacienda en España.",
  openGraph: {
    title: "Qué es Bitcoin y cómo funciona, explicado desde cero",
    description:
      "Un pago paso a paso, quién vigila la red, los 21 millones, las cinco grandes caídas con un simulador y lo que tributa en España. Con quiz.",
    type: "article",
    images: [{ url: "/guias/bitcoin-cuaderno.webp", width: 1600, height: 845, alt: "Portada de la guía: ¿Qué es Bitcoin?" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Qué es Bitcoin y cómo funciona, explicado desde cero",
    description:
      "Un pago paso a paso, quién vigila la red, los 21 millones, las cinco grandes caídas con un simulador y lo que tributa en España. Con quiz.",
    images: ["/guias/bitcoin-cuaderno.webp"],
  },
};

const SLUG = "bitcoin";

const SECCIONES = [
  { id: "que-es", label: "Qué es" },
  { id: "pago", label: "Cómo funciona un pago" },
  { id: "mineria", label: "La minería" },
  { id: "21-millones", label: "Los 21 millones" },
  { id: "valor", label: "Para qué sirve" },
  { id: "caidas", label: "Las grandes caídas" },
  { id: "comprar", label: "Comprar y guardar" },
  { id: "espana", label: "Hacienda" },
  { id: "riesgos", label: "Riesgos" },
  { id: "preguntas", label: "Preguntas" },
  { id: "quiz", label: "Quiz" },
];

/** La recompensa por bloque tras cada halving. `ancho`: recompensa / 50 × 100. */
const HALVINGS = [
  { ano: "2009", premio: "50 BTC", ancho: 100 },
  { ano: "2012", premio: "25 BTC", ancho: 50 },
  { ano: "2016", premio: "12,5 BTC", ancho: 25 },
  { ano: "2020", premio: "6,25 BTC", ancho: 12.5 },
  { ano: "2024", premio: "3,125 BTC", ancho: 6.25 },
];

export default async function BitcoinPage() {
  const d = await datosDeGuia(SLUG);

  return (
    <div className="gbc-wrap">
      <GuideBreadcrumbJsonLd slug={SLUG} />
      <SiteNav {...d.nav} />

      <header className="gbc-hero">
        <h1 className="gbc-hero-title">
          Qué es Bitcoin y cómo funciona,<br />
          <span className="gbc-hero-gold">explicado desde cero</span>
        </h1>
        <p className="gbc-respuesta">
          <strong>Bitcoin es dinero digital que no controla ningún banco ni gobierno.</strong> Lo mantienen miles de
          ordenadores repartidos por el mundo, que guardan la misma lista de quién tiene qué. Puedes enviarlo a
          cualquiera sin pedir permiso, y nunca habrá más de 21 millones. A cambio, su precio se mueve muchísimo: el 27
          de diciembre de 2026 valía 45.870 euros, un 57 % menos que en su máximo de 2025.
        </p>
        <p className="gbc-revisado">Revisada el <strong>27 de diciembre de 2026</strong> · Datos leídos ese día en la propia red de Bitcoin</p>
      </header>

      <GuiaIndice slug={SLUG} secciones={SECCIONES} />

      {/* ── 1 ── */}
      <GuiaSeccion
        id="que-es"
        n={1}
        color="cielo"
        rotulo="Lo básico"
        titulo="Qué es Bitcoin y quién lo creó"
        enUnaLinea="Bitcoin es una red para enviar dinero sin intermediarios, creada en 2009 por alguien que firmó como Satoshi Nakamoto y desapareció."
      >
        <div className="gbc-body">
          <p>
            Piensa en una hoja de cuentas que no está en un banco, sino copiada en miles de ordenadores a la vez. Cada
            línea dice «esta dirección le ha enviado tanto a esta otra». Nadie puede borrar una línea ni inventarse otra,
            porque los demás verían que su copia no coincide. <strong>Esa hoja compartida es la{" "}
            <Termino slug="blockchain">blockchain</Termino>, y el dinero que apunta es bitcoin.</strong>
          </p>
          <p>
            La idea la publicó el 31 de octubre de 2008 alguien que firmaba como Satoshi Nakamoto, en un documento de
            nueve páginas. Nadie ha podido demostrar quién era, y dejó el proyecto poco después de lanzarlo. Hoy no hay
            empresa, director ni oficina: el programa es de <Termino slug="codigo-abierto">código abierto</Termino> y lo
            usa quien quiere.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/bitcoin/documento-satoshi.webp">
          El documento original. Su primera frase resume la idea: pagos en línea de una persona a otra, sin pasar por una
          institución financiera.
        </GuiaCaptura>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            La red arrancó el 3 de enero de 2009. En su primer bloque, Satoshi dejó escrito el titular de ese día del
            periódico <em>The Times</em>, sobre el segundo rescate a los bancos. Sigue ahí, y cualquiera puede leerlo.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/bitcoin/bloque-genesis.webp">
          La primera operación de Bitcoin, vista en un <Termino slug="explorador-de-bloques">explorador de bloques</Termino>:
          50 bitcoin recién creados y, arriba, el titular del 3 de enero de 2009.
        </GuiaCaptura>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Bitcoin en cifras</th><th>27 de diciembre de 2026</th></tr></thead>
            <tbody>
              <tr><td><strong>Precio de 1 bitcoin</strong></td><td>45.870 euros (49.185 dólares)</td></tr>
              <tr><td><strong><Termino slug="market-cap">Valor de todos juntos</Termino></strong></td><td>Unos 923.700 millones de euros: la primera criptomoneda, con <Termino slug="dominancia-de-bitcoin">más de la mitad del mercado</Termino></td></tr>
              <tr><td><strong><Termino slug="ath">Máximo histórico</Termino></strong></td><td>107.662 euros, el 6 de octubre de 2025: hoy está <strong>un 57 %</strong> por debajo</td></tr>
              <tr><td><strong>Bitcoin que ya existen</strong></td><td>20,13 millones de 21: el 95,9 %</td></tr>
            </tbody>
          </table>
        </div>
        <GuiaNota color="menta">
          <div className="gbc-nota-titulo">No hace falta comprar uno entero</div>
          <div className="gbc-nota-cuerpo">
            <p>Cada bitcoin se parte en 100 millones de trozos, llamados <Termino slug="satoshi">satoshis</Termino>. Con
            10 euros tendrías unos 21.800 satoshis. Y la moneda se abrevia BTC.</p>
          </div>
        </GuiaNota>
        <p className="gbc-fuente">
          Documento de Satoshi Nakamoto, 31 de octubre de 2008. Primer bloque y bitcoin creados: lectura propia de la red.
          Precio, máximo y valor total: CoinGecko.
        </p>
      </GuiaSeccion>

      {/* ── 2 ── */}
      <GuiaSeccion
        id="pago"
        n={2}
        color="lila"
        rotulo="Por dentro"
        titulo="Cómo funciona Bitcoin: un pago, paso a paso"
        enUnaLinea="Firmas el envío con tu clave, la red comprueba que tienes ese dinero y un minero lo apunta en un bloque: a los diez minutos, de media, empieza a estar hecho."
      >
        <div className="gbc-body">
          <p>
            Para tener bitcoin necesitas dos cosas. Una <strong>dirección</strong>, que es como tu número de cuenta y la
            puedes dar a cualquiera. Y una <strong><Termino slug="clave-privada">clave privada</Termino></strong>, que es
            lo que permite gastar. El programa que guarda la clave es la <Termino slug="wallet">cartera</Termino>. Los
            bitcoin no están dentro: están en la hoja común, y tu clave demuestra que son tuyos.
          </p>
          <p>Ana quiere enviarle 0,01 bitcoin a Luis. Esto es lo que ocurre:</p>
        </div>
        <PanelDatos color="cielo" rotulo="De Ana a Luis" titulo="Cuatro pasos, sin ningún banco">
          <ol className="btc-pasos gbc-pasteles">
            <li><h3>Ana firma</h3><p>Su cartera crea la orden y la <Termino slug="firma-digital">firma</Termino> con su clave privada. La clave nunca sale de su móvil.</p></li>
            <li><h3>La red comprueba</h3><p>Los <Termino slug="nodo">nodos</Termino> miran en su copia si Ana tiene ese dinero y si la firma es buena.</p></li>
            <li><h3>El envío espera</h3><p>Se queda en la <Termino slug="mempool">sala de espera</Termino>. Quien paga más comisión suele pasar antes.</p></li>
            <li><h3>Un minero lo apunta</h3><p>Entra en un bloque nuevo. Sale uno cada diez minutos, de media, y Luis ya lo ve.</p></li>
          </ol>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <h3 className="gbc-sub">¿Cuánto tarda y cuánto cuesta?</h3>
          <p>
            Cada bloque que se añade encima es una <Termino slug="confirmacion">confirmación</Termino> más. Para una
            cantidad pequeña suele bastar con una; para una grande se esperan seis, cerca de una hora. Deshacerlo
            obligaría a rehacer todos esos bloques más rápido que el resto del mundo.
          </p>
          <p>
            <strong>La comisión no depende de cuánto envías, sino de cuánto ocupa la operación</strong> y de la cola que
            haya. El 27 de diciembre de 2026 casi no había: un envío normal pasaba con 1 satoshi por unidad de espacio,
            unos 140 en total, que son 6 céntimos. En días de mucha demanda ha llegado a costar decenas de euros.
          </p>
        </div>
        <GuiaNota color="coral">
          <div className="gbc-nota-titulo">El error típico: pensar que alguien puede deshacerlo</div>
          <div className="gbc-nota-cuerpo">
            <p>No hay atención al cliente. Si copias mal la dirección o se los mandas a un estafador, no vuelven.
            Comprueba los primeros y los últimos caracteres y, si es una cantidad seria, envía antes una prueba pequeña.</p>
          </div>
        </GuiaNota>
        <p className="gbc-fuente">
          Comisión recomendada: API pública de mempool.space, 27 de diciembre de 2026. Cálculo propio para un envío de
          unos 140 bytes virtuales.
        </p>
      </GuiaSeccion>

      {/* ── 3 ── */}
      <GuiaSeccion
        id="mineria"
        n={3}
        color="amarillo"
        rotulo="Quién vigila la red"
        titulo="Qué es la minería de Bitcoin y por qué gasta tanta luz"
        enUnaLinea="Los mineros compiten por apuntar el siguiente bloque gastando electricidad, y ese gasto es lo que hace carísimo falsear el registro."
      >
        <div className="gbc-body">
          <p>
            Si nadie manda, ¿quién decide qué se apunta? Un sorteo que cuesta dinero. Los{" "}
            <Termino slug="minero">mineros</Termino> son empresas con miles de máquinas que prueban números al azar hasta
            dar con uno que cumple una condición. El primero que lo encuentra añade el bloque y cobra. Eso es la{" "}
            <Termino slug="prueba-de-trabajo">prueba de trabajo</Termino>.
          </p>
          <p>
            Encontrar el número es difícil; comprobarlo, instantáneo.{" "}
            <strong>Hacer trampas exige gastar más electricidad que todos los mineros honrados juntos</strong>, y el
            tramposo se arriesga a no cobrar nada. Cada 2.016 bloques, unas dos semanas, la red ajusta la{" "}
            <Termino slug="dificultad-de-minado">dificultad</Termino> para que siga saliendo un bloque cada diez minutos.
          </p>
          <h3 className="gbc-sub">Cuánto cobran y quiénes son</h3>
          <p>
            Por cada bloque se llevan 3,125 bitcoin nuevos más las comisiones: unos 144.000 euros. Casi nadie mina solo:
            se juntan en <Termino slug="pool-de-mineria">grupos</Termino> para repartirse los premios. En la semana que acabó el 27 de diciembre de 2026, los tres
            mayores sumaban el 62 % de los bloques.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/bitcoin/reparto-mineria.webp">
          Quién encontró los bloques de la última semana: Foundry, un 25,6 %; AntPool, un 20,1 %; F2Pool, un 16,4 %.
        </GuiaCaptura>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Tres grupos parecen pocos, y lo son. El matiz es que un grupo no es dueño de las máquinas: las aportan
            mineros que pueden irse a otro en minutos. Aun así, es uno de los puntos débiles de Bitcoin.
          </p>
          <h3 className="gbc-sub">El consumo, con cifras</h3>
          <p>
            La Universidad de Cambridge calculó en abril de 2025 que Bitcoin usaba 138 teravatios hora al año, en torno al
            0,5 % de la electricidad mundial. El 52,4 % venía de fuentes sostenibles, contando la nuclear. Es una
            estimación hecha con una encuesta a mineros que sumaban el 48 % de la actividad.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/bitcoin/cambridge-energia.webp">
          El estudio de Cambridge: la energía sostenible sube al 52,4 % y el gas natural sustituye al carbón como primera
          fuente.
        </GuiaCaptura>
        <p className="gbc-fuente">
          Reparto y premio por bloque: mempool.space, 27 de diciembre de 2026. Consumo: Cambridge Centre for Alternative
          Finance, 28 de abril de 2025.
        </p>
      </GuiaSeccion>

      {/* ── Anuncio de media guía ── */}
      <GuiaAnuncio producto="portfolio" variante="compacto" estado={d.estado} />

      {/* ── 4 ── */}
      <GuiaSeccion
        id="21-millones"
        n={4}
        color="menta"
        rotulo="La cantidad"
        titulo="Por qué solo habrá 21 millones de bitcoin"
        enUnaLinea="Los bitcoin nuevos salen como premio a los mineros, y ese premio se parte por la mitad cada cuatro años hasta agotarse: el tope son 21 millones."
      >
        <div className="gbc-body">
          <p>
            Todos los bitcoin que existen nacieron igual: como premio por un bloque. Al principio eran 50. Cada 210.000
            bloques, unos cuatro años, el premio se parte por la mitad. Es el{" "}
            <Termino slug="halving">halving</Termino>, y ya ha pasado cuatro veces:
          </p>
        </div>
        <PanelDatos color="amarillo" rotulo="Bitcoin nuevos por bloque" titulo="De 50 a 3,125 en quince años">
          <ul className="btc-barras gbc-pasteles">
            {HALVINGS.map((h) => (
              <li key={h.ano}>
                <span className="btc-barra-nombre">Desde {h.ano}</span>
                <span className="btc-barra" aria-hidden="true"><i style={{ width: `${h.ancho}%` }} /></span>
                <strong>{h.premio}</strong>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Hoy se crean unos 450 al día. A ese ritmo, la cantidad total crece un 0,8 % al año, y el siguiente recorte
            llegará en torno a abril de 2028. Quedan por salir unos 869.000 bitcoin, y el último trocito no lo hará hasta
            alrededor del año 2140.
          </p>
          <p>
            <strong>¿Podría alguien subir el tope?</strong> Cambiar el programa es fácil; que los demás lo acepten, no.
            Cada nodo comprueba las reglas por su cuenta y rechaza los bloques que no las cumplen. Quien quisiera más de
            21 millones acabaría con una <Termino slug="hard-fork">moneda distinta</Termino>, como ya pasó en 2017 con{" "}
            <Link href="/guias/bitcoin-cash">Bitcoin Cash</Link> por otro desacuerdo.
          </p>
        </div>
        <GuiaNota color="amarillo">
          <div className="gbc-nota-titulo">Escaso no significa que vaya a subir</div>
          <div className="gbc-nota-cuerpo">
            <p>El tope limita cuántos hay, no cuánta gente los quiere. En el último año, con menos bitcoin nuevos que
            nunca, su precio en euros bajó un 38 %.</p>
          </div>
        </GuiaNota>
        <p className="gbc-fuente">
          Creados y pendientes: cálculo propio con las reglas de la red en el bloque 981.794. Próximo halving: bloque
          1.050.000, faltan 68.206. Precio en euros a un año: CoinGecko, 27 de diciembre de 2026.
        </p>
      </GuiaSeccion>

      {/* ── 5 ── */}
      <GuiaSeccion
        id="valor"
        n={5}
        color="cielo"
        rotulo="Lo que hay de verdad"
        titulo="Para qué sirve Bitcoin y qué le da valor"
        enUnaLinea="Casi nadie usa Bitcoin para pagar el pan: se compra como reserva a largo plazo o para mover dinero sin intermediarios, y vale lo que otros paguen por él."
      >
        <div className="gbc-body">
          <p>
            Bitcoin no da intereses, no reparte beneficios y no hay una empresa detrás. <strong>Su precio sale solo de
            cuánta gente quiere comprarlo y a cuánto.</strong> Quienes lo quieren suelen dar una de estas razones:
          </p>
        </div>
        <PanelDatos color="lila" rotulo="Tres usos reales" titulo="Lo que promete y dónde se queda corto">
          <ul className="btc-usos gbc-pasteles">
            <li>
              <h3>Guardar valor</h3>
              <p>Escaso y difícil de confiscar: lo llaman oro digital.</p>
              <p><strong>El pero:</strong> una <Termino slug="reserva-de-valor">reserva</Termino> que cae más de la mitad en un año aguanta mal un apuro.</p>
            </li>
            <li>
              <h3>Mover dinero</h3>
              <p>A cualquier país, cualquier día y sin permiso.</p>
              <p><strong>El pero:</strong> si te equivocas nadie te lo devuelve, y a menudo hay que cambiarlo luego por moneda local.</p>
            </li>
            <li>
              <h3>Pagar</h3>
              <p>La <Termino slug="lightning-network">red Lightning</Termino>, montada encima, lo hace al instante y por céntimos.</p>
              <p><strong>El pero:</strong> pocos comercios lo aceptan, y cada pago cuenta para Hacienda.</p>
            </li>
          </ul>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            La red apunta unas 549.000 operaciones al día. Es muy poco para ser el dinero del mundo: caben entre tres y
            siete por segundo, a propósito, para que cualquiera pueda guardar el historial en un ordenador corriente.
          </p>
          <p>
            ¿Y las demás? Bitcoin hace una sola cosa y cambia despacio.{" "}
            <Link href="/guias/ethereum">Ethereum</Link> y otras redes ejecutan programas; las{" "}
            <Termino slug="stablecoin">stablecoins</Termino> imitan al dólar. Todo lo que no es bitcoin se llama{" "}
            <Termino slug="altcoin">altcoin</Termino>.
          </p>
        </div>
        <p className="gbc-fuente">Operaciones al día: Coin Metrics, media de los 31 días hasta el 26 de diciembre de 2026.</p>
      </GuiaSeccion>

      {/* ── 6 ── */}
      <GuiaSeccion
        id="caidas"
        n={6}
        color="amarillo"
        rotulo="Lo que nadie te enseña primero"
        titulo="Cuánto puede caer Bitcoin: las cinco grandes caídas"
        enUnaLinea="En sus cinco grandes caídas, Bitcoin perdió entre un 65 % y un 93 %; de las cuatro primeras se recuperó, pero tardó entre un año y ocho meses y más de tres años."
      >
        <div className="gbc-body">
          <p>
            Antes de mirar lo que ha subido, mira lo que ha bajado. Estas son sus grandes caídas, del punto más alto al
            más bajo, y lo que tardó en volver:
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Máximo</th><th>Caída</th><th>Hasta tocar fondo</th><th>Hasta recuperar el máximo</th></tr></thead>
            <tbody>
              <tr><td><strong>Junio de 2011</strong></td><td>−92,7 %</td><td>5 meses</td><td>1 año y 8 meses</td></tr>
              <tr><td><strong>Diciembre de 2013</strong></td><td>−84,5 %</td><td>1 año y 1 mes</td><td>3 años y 3 meses</td></tr>
              <tr><td><strong>Diciembre de 2017</strong></td><td>−83,8 %</td><td>1 año</td><td>2 años y 11 meses</td></tr>
              <tr><td><strong>Noviembre de 2021</strong></td><td>−76,7 %</td><td>1 año</td><td>2 años y 4 meses</td></tr>
              <tr><td><strong>Octubre de 2025</strong></td><td>−65,7 %, por ahora</td><td>1 año y 2 meses, por ahora</td><td><strong>Sin recuperar</strong></td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Las caídas engañan. <strong>Si algo baja un 80 %, no basta con que suba un 80 % para volver: tiene que subir
            un 400 %.</strong> Con 100 euros te quedan 20, y de 20 a 100 hay que multiplicar por cinco. Pruébalo con tu
            cantidad:
          </p>
        </div>
        <Practica titulo="¿Y si lo hubieras comprado el peor día?">
          <GuideBitcoinCaidas />
        </Practica>
        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            Por ejemplo: 500 euros el día del máximo de 2017, con un 1 % de comisión, se quedaban en unos 80 un año
            después. Para volver hacía falta que bitcoin subiera un 517 %, y eso llevó casi tres años en total.
          </p>
          <p>
            ¿Por qué se mueve tanto? No hay beneficios ni intereses a los que agarrarse, así que manda el ánimo. La última
            gran bajada llegó tras un aviso de la NSA sobre criptografía que ni siquiera nombraba a Bitcoin: lo contamos
            en la guía de <Link href="/guias/computacion-cuantica-bitcoin">computación cuántica y Bitcoin</Link>.
          </p>
        </div>
        <p className="gbc-fuente">
          Precio diario en dólares de Coin Metrics, leído el 27 de diciembre de 2026. Hubo otras más cortas: un 71 %
          de abril a julio de 2013 y un 53 % de abril a julio de 2021. En euros las cifras cambian algo.
        </p>
      </GuiaSeccion>

      {/* ── 7 ── */}
      <GuiaSeccion
        id="comprar"
        n={7}
        color="lila"
        rotulo="Lo práctico"
        titulo="Cómo se compra Bitcoin y dónde se guarda"
        enUnaLinea="Se compra con euros en una plataforma autorizada, y luego decides: dejarlo allí y fiarte de ella, o pasarlo a tu cartera y cuidar tú las claves."
      >
        <div className="gbc-body">
          <p>
            Lo habitual es usar un <Termino slug="exchange">exchange</Termino>: abres cuenta, demuestras quién eres, el{" "}
            <Termino slug="kyc">KYC</Termino>, metes euros y compras desde unos pocos. Desde el 1 de julio de 2026, en
            España solo pueden atenderte plataformas autorizadas en la Unión Europea bajo{" "}
            <Termino slug="mica">MiCA</Termino>. Compruébalo en el registro de la CNMV o en el de ESMA. El 27 de diciembre
            de 2026 vendían bitcoin por euros, entre otras, Kraken, Bitvavo y Bit2Me.
          </p>
          <p>Después viene la decisión que de verdad importa:</p>
        </div>
        <PanelDatos color="menta" rotulo="Dónde lo guardas" titulo="Quién tiene la clave, manda">
          <ul className="btc-guardar gbc-pasteles">
            <li>
              <h3>En la plataforma</h3>
              <p>Cómodo: si olvidas la contraseña, la recuperas. Pero la clave es suya. Si quiebra o te bloquea la cuenta, haces cola.</p>
              <small>Para cantidades pequeñas y para empezar</small>
            </li>
            <li>
              <h3>En tu propia cartera</h3>
              <p>Es la <Termino slug="autocustodia">autocustodia</Termino>: nadie puede bloquearte. Pero si pierdes las 12 o 24 palabras de la <Termino slug="seed-phrase">frase semilla</Termino>, lo pierdes todo.</p>
              <small>Mejor en una <Termino slug="cold-wallet">cartera fría</Termino> si es una cantidad que te dolería perder</small>
            </li>
          </ul>
        </PanelDatos>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Sacarlo también cuesta. Bitvavo cobraba ese día 0,000028 bitcoin por retirada, 1,28 euros, sea cual sea la
            cantidad. Sacar 20 euros cada semana sale caro; juntar varias compras y hacer una sola retirada, no.
          </p>
          <p>
            Hay gente que compra siempre lo mismo cada semana o cada mes, sin mirar el precio. Se llama{" "}
            <Termino slug="dca">DCA</Termino>. Quita el agobio de acertar el momento, pero no evita las pérdidas. Y quien
            no quiere tocar claves puede comprar un producto cotizado que lo sigue, como un{" "}
            <Termino slug="etf-de-bitcoin">ETF de bitcoin</Termino>, que en Europa suele tener otra forma legal.
          </p>
        </div>
        <GuiaNota color="coral">
          <div className="gbc-nota-titulo">Tres señales de que es una estafa</div>
          <div className="gbc-nota-cuerpo">
            <p>Te prometen una ganancia fija. Te piden tus 12 o 24 palabras, aunque digan ser soporte. O te contactan ellos
            y te meten prisa. Bitcoin no llama a nadie: cualquiera que diga hablar en su nombre miente.</p>
          </div>
        </GuiaNota>
        <p className="gbc-fuente">
          Fin del periodo transitorio: CNMV. Mercados en euros y retirada: API pública de Kraken y Bitvavo y web de Bit2Me,
          27 de diciembre de 2026. No recomendamos ninguna.
        </p>
      </GuiaSeccion>

      {/* ── 8 ── */}
      <GuiaSeccion
        id="espana"
        n={8}
        color="menta"
        rotulo="Si vives en España"
        titulo="Bitcoin y Hacienda: qué tributa y qué no"
        enUnaLinea="Comprar bitcoin y guardarlo no tributa; vender, pagar con él o cambiarlo por otra criptomoneda, sí, y solo por la ganancia."
      >
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Lo que haces</th><th>Lo que ve Hacienda</th></tr></thead>
            <tbody>
              <tr><td><strong>Compras con euros y guardas</strong></td><td>Nada, aunque valga más</td></tr>
              <tr><td><strong>Lo pasas a tu cartera</strong></td><td>Nada: sigue siendo tuyo. Guarda el registro</td></tr>
              <tr><td><strong>Vendes por euros</strong></td><td><Termino slug="ganancia-patrimonial">Ganancia o pérdida</Termino>. Se venden primero los más antiguos (<Termino slug="fifo">FIFO</Termino>)</td></tr>
              <tr><td><strong>Lo cambias por otra criptomoneda</strong></td><td>Una <Termino slug="permuta">permuta</Termino>: como si lo hubieras vendido</td></tr>
              <tr><td><strong>Pagas algo con él</strong></td><td>También cuenta: es entregar bitcoin a cambio de otra cosa</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Un ejemplo. Compras por 1.000 euros y vendes por 1.600. Tributas por los 600 que has ganado, no por los
            1.600. Con ganancias de hasta 6.000 euros al año se paga un 19 %: aquí, 114 euros. Si vendes perdiendo, la
            pérdida <Termino slug="compensacion-de-perdidas">resta de otras ganancias</Termino>.
          </p>
          <p>
            Si a 31 de diciembre tienes más de 50.000 euros en plataformas de fuera de España, puede tocarte además el{" "}
            <Termino slug="modelo-721">modelo 721</Termino>, que solo informa. Todo el detalle, en la guía de{" "}
            <Link href="/guias/fiscalidad-cripto-espana">fiscalidad de las criptomonedas en España</Link>.
          </p>
        </div>
        <p className="gbc-fuente">Ejemplo sin comisiones, con el primer tramo de la <Termino slug="base-del-ahorro">base del ahorro</Termino>. Reglas de la renta de 2026.</p>
      </GuiaSeccion>

      {/* ── 9 ── */}
      <GuiaSeccion
        id="riesgos"
        n={9}
        color="coral"
        rotulo="Lo que puede salir mal"
        titulo="Los riesgos de Bitcoin"
        enUnaLinea="Puedes perder casi todo por el precio, perderlo todo por un descuido con las claves, y nadie te lo va a devolver."
      >
        <div className="gbc-body">
          <ul>
            <li><strong>El precio.</strong> Ha caído más de un 75 % cuatro veces, y ahora vale un 57 % menos que en octubre de 2025. Nada garantiza que se recupere. Esa <Termino slug="volatilidad">volatilidad</Termino> no es un fallo: es lo normal.</li>
            <li><strong>Perder las claves.</strong> Sin la frase semilla no hay forma de recuperar los fondos. No hay contraseña que restablecer.</li>
            <li><strong>Que <Termino slug="riesgo-de-contraparte">quiebre quien te lo guarda</Termino>.</strong> Un exchange no es un banco: el fondo de garantía de depósitos no cubre criptomonedas.</li>
            <li><strong>Las estafas.</strong> Como los pagos no se deshacen, es el dinero preferido de quien engaña.</li>
            <li><strong>La minería, en pocas manos.</strong> Los tres mayores grupos hacen el 62 % de los bloques. Si se pusieran de acuerdo podrían retrasar o deshacer pagos recientes, un <Termino slug="ataque-del-51">ataque del 51 %</Termino>. No podrían gastar tus monedas ni crear más.</li>
            <li><strong>Quién pagará la seguridad.</strong> Las comisiones son hoy el 0,6 % de lo que cobran los mineros; el resto son bitcoin nuevos, que se acaban. Nadie sabe si bastarán para pagar ese <Termino slug="presupuesto-de-seguridad">presupuesto de seguridad</Termino>.</li>
            <li><strong>La <Termino slug="computacion-cuantica">computación cuántica</Termino>.</strong> Hoy no puede romperlo. Es un riesgo a años vista que obligará a cambiar las firmas.</li>
          </ul>
        </div>
        <GuiaCaptura archivo="/capturas/bitcoin/aviso-esma.webp">
          El aviso conjunto de los tres supervisores financieros europeos, de marzo de 2022: estos activos no son adecuados
          para la mayoría de los pequeños ahorradores.
        </GuiaCaptura>
        <p className="gbc-fuente">
          Caídas: Coin Metrics. Reparto de la minería y peso de las comisiones (últimos 1.008 bloques): mempool.space, 27 de
          diciembre de 2026. Aviso: ESMA, EBA y EIOPA.
        </p>
        <DisclaimerRiesgo variante="general" />
      </GuiaSeccion>

      {/* ── 10 ── */}
      <GuiaSeccion id="preguntas" n={10} color="cielo" rotulo="Dudas sueltas" titulo="Preguntas frecuentes sobre Bitcoin">
        <div className="gbc-body btc-preguntas">
          <h3>¿Es legal Bitcoin en España?</h3>
          <p>Sí. Puedes comprarlo, tenerlo y venderlo. No es moneda de curso legal: nadie está obligado a aceptártelo como pago.</p>
          <h3>¿Cuánto dinero necesito para empezar?</h3>
          <p>Muy poco: muchas plataformas dejan comprar desde unos euros. La pregunta útil es otra: cuánto podrías perder sin que te afecte.</p>
          <h3>¿Bitcoin es anónimo?</h3>
          <p>No. Todas las operaciones son públicas. No llevan tu nombre, pero la plataforma donde compraste sabe quién eres, y seguir el rastro es posible.</p>
          <h3>¿Puede alguien apagar Bitcoin?</h3>
          <p>Habría que apagar a la vez miles de ordenadores en muchos países. Un gobierno puede prohibir las plataformas o ponerlo difícil, pero no borrar la red.</p>
          <h3>¿Puedo minar bitcoin en casa?</h3>
          <p>Con un ordenador normal, no: compites con naves llenas de máquinas hechas solo para esto. Gastarías mucho más en luz de lo que ganarías.</p>
          <h3>¿Qué pasará cuando se hayan creado los 21 millones?</h3>
          <p>Los mineros cobrarán solo las comisiones. Falta más de un siglo para el último, pero el premio ya se irá quedando pequeño mucho antes.</p>
          <h3>¿Se escribe Bitcoin o bitcoin?</h3>
          <p>Con mayúscula suele ser la red; con minúscula, la moneda. «Bitcoin funciona sin bancos», «tengo medio bitcoin».</p>
        </div>
      </GuiaSeccion>

      {/* ── Anuncio final ── */}
      <GuiaAnuncio producto="curso-bitcoin" estado={d.estado} />

      {/* ── QUIZ ── */}
      <section id="quiz" className="gbc-section">
        <div className="gbc-gc">
          <h2 className="sr-only">Comprueba lo que sabes de Bitcoin</h2>
          {d.isRegistered ? <GuideBitcoinQuiz /> : <GuideQuizCuenta slug={SLUG} />}
        </div>
      </section>

      <GuiaFinal slug={SLUG}>
        <GuideInteractions {...d.interacciones} />
      </GuiaFinal>

      <Footer />
    </div>
  );
}
