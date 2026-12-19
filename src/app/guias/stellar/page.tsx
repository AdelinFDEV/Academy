import type { Metadata } from "next";
import { History, Sparkles } from "lucide-react";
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
import GuideStellarReserva from "./GuideStellarReserva";
import GuideStellarQuiz from "./GuideStellarQuiz";
import "./stellar.css";

/**
 * Guía «Qué es Stellar» (13-11-2026; revisada a fondo el 19-12-2026).
 * Consulta objetivo: «qué es stellar».
 *
 * Va de lo práctico a lo teórico: empieza por las tres cosas que sorprenden a
 * quien abre su primera cartera (la reserva, la línea de confianza y el memo) y
 * solo después explica la red. Lo que tiene y los resultados en español leídos
 * el 19-12-2026 (CriptoNoticias, DiarioBitcoin, Economipedia, Crypto Economy)
 * no: la reserva calculada en XLM y en euros, el reparto de los XLM con lo que
 * guarda la fundación, los fondos tokenizados (el mayor, en euros), el plan
 * poscuántico, la comparación con XRP en cifras y Hacienda.
 *
 * LO QUE CADUCA, y de dónde sale cada cifra (todo leído el 19-12-2026; el
 * detalle, en informes/guia-stellar-hoja-de-datos.md):
 *  · Precio, puesto y máximo de XLM y de XRP: CoinGecko.
 *  · Reserva, comisión, ritmo de registros y actividad: la API Horizon.
 *  · Reparto de los XLM y plan poscuántico: el panel oficial (dashboard.stellar.org).
 *  · Stablecoins y valor en aplicaciones: DefiLlama. Activos tokenizados:
 *    RWA.xyz, por la prensa.
 *  · Plataformas: sus API.
 * Al revisarla se cambian también RESERVA_BASE y PRECIO_EUR de
 * GuideStellarReserva y el quiz. Fecha que obliga a volver: la etapa 2 del plan
 * poscuántico (primer trimestre de 2027).
 */
export const metadata: Metadata = {
  alternates: { canonical: "/guias/stellar" },
  title: "Qué es Stellar (XLM) y en qué difiere de XRP",
  description:
    "Qué es Stellar y para qué sirve XLM: la reserva con calculadora, el memo, cuántos XLM guarda la fundación, sus fondos tokenizados y en qué difiere de XRP.",
  openGraph: {
    title: "Qué es Stellar (XLM): la red para emitir dinero digital",
    description:
      "Las tres cosas que sorprenden al abrir una cartera de Stellar, la reserva calculada, el reparto de sus 50.000 millones de XLM, sus 5.000 millones en fondos tokenizados y la comparación con XRP. Con quiz.",
    type: "article",
  },
};

const SLUG = "stellar";

const SECCIONES = [
  { id: "que-es", label: "Qué es" },
  { id: "tres-cosas", label: "Tres sorpresas" },
  { id: "reserva", label: "La reserva" },
  { id: "como-funciona", label: "Cómo funciona" },
  { id: "xrp", label: "Stellar y XRP" },
  { id: "xlm", label: "Cuántos XLM hay" },
  { id: "usos", label: "Quién la usa" },
  { id: "espana", label: "Desde España" },
  { id: "riesgos", label: "Riesgos" },
  { id: "preguntas", label: "Preguntas" },
  { id: "quiz", label: "Quiz" },
];

const SORPRESAS = [
  { titulo: "Tu cuenta no existe hasta que recibe 1 XLM", texto: "En Stellar, una dirección vacía no es una cuenta. Hay que activarla enviándole al menos 1 XLM, que se queda retenido mientras la cuenta exista." },
  { titulo: "No puedes recibir una moneda sin dar permiso antes", texto: "Para tener dólares digitales, euros o cualquier otro activo, primero abres una línea de confianza con quien lo emite. Sin ella, el envío falla. Cada línea retiene otros 0,5 XLM." },
  { titulo: "Al enviar a un exchange hace falta el memo", texto: "Los exchanges usan una sola dirección para todos sus clientes. El memo es el número que dice que ese ingreso es tuyo. Si lo olvidas, el dinero llega al exchange y no a tu saldo." },
];

const OFERTA = [
  { cuando: "2014", titulo: "100.000 millones de golpe", texto: "Se crean todos de una vez. La red añade además un 1 % nuevo cada año." },
  { cuando: "Octubre de 2019", titulo: "Se elimina la inflación", texto: "Los validadores votan quitarla: casi nadie la reclamaba. Para entonces había creado 5.444 millones." },
  { cuando: "Noviembre de 2019", titulo: "Se queman 55.442 millones", texto: "La fundación destruye más de la mitad de lo que existía. Quedan unos 50.000 millones, y no se crearán más." },
  { cuando: "19 de diciembre de 2026", titulo: "35.670 millones en circulación", texto: "Otros 14.331 millones no circulan; 14.061 de ellos los guarda la fundación, que los va repartiendo." },
];

export default async function StellarPage() {
  const d = await datosDeGuia(SLUG);

  return (
    <div className="gbc-wrap">
      <GuideBreadcrumbJsonLd slug={SLUG} />
      <SiteNav {...d.nav} />

      <GuiaIndice slug={SLUG} secciones={SECCIONES} />

      <header className="gbc-hero">
        <h1 className="gbc-hero-title">
          Qué es Stellar (XLM)<br />
          <span className="gbc-hero-gold">y en qué se diferencia de XRP</span>
        </h1>
        <p className="gbc-respuesta">
          <SimboloEstudio tipo="estrella" margen className="gbc-respuesta-estrella" retraso={200} />
          <strong><Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>Stellar es una red para emitir y enviar dinero digital, sea cual sea: dólares, euros o fondos
          de inversión convertidos en fichas.</Anotacion></strong> Su moneda, el lumen o XLM,{" "}
          <Anotacion tipo="underline" color="var(--azul)" grosor={2} retraso={1300}>no es el producto</Anotacion>: es lo que se paga por usar la red y lo que impide que se llene de
          basura. Una operación cuesta una millonésima de euro y se confirma en unos cinco segundos.
        </p>
        <p className="gbc-revisado">Revisada el <strong>19 de diciembre de 2026</strong> · Datos: la propia red, el panel oficial de Stellar, CoinGecko y DefiLlama</p>
      </header>

      {/* ── 1 ── */}
      <GuiaSeccion
        id="que-es"
        n={1}
        color="cielo"
        rotulo="Lo básico"
        titulo="Qué es Stellar y para qué se creó"
        enUnaLinea="Stellar nació en 2014 para mover el dinero de siempre, no para tener su propia moneda, y la sostiene una fundación sin accionistas."
      >
        <div className="gbc-body">
          <p>
            La mayoría de las <Termino slug="blockchain">blockchains</Termino> nacieron para tener su propia
            moneda.{" "}
            <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>Stellar nació para mover las de siempre.</Anotacion> La idea es sencilla: que enviar 50 euros de
            Madrid a Manila sea tan rápido y tan barato como enviar un correo.
          </p>
          <p>
            La fundó en 2014 Jed McCaleb, que venía de crear Ripple, la empresa detrás de{" "}
            <Link href="/guias/xrp">XRP</Link>. Se marchó por desacuerdos y montó un proyecto con el mismo objetivo
            y otra filosofía. Detrás no hay una empresa con accionistas, sino una fundación sin ánimo de lucro:{" "}
            <Anotacion tipo="underline" color="var(--azul)" grosor={2} animar={false}>la Stellar Development Foundation</Anotacion>.
          </p>
          <p>
            En Stellar, cualquier entidad puede emitir un activo: un banco, una empresa de pagos o una gestora de
            fondos. La red lleva la cuenta y cambia unos por otros. El XLM hace de aceite en el engranaje.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Stellar en cifras</th><th>19 de diciembre de 2026</th></tr></thead>
            <tbody>
              <tr><td><strong>Puesto de XLM por <Termino slug="market-cap">capitalización</Termino></strong></td><td>20.º</td></tr>
              <tr><td><strong>Precio de 1 XLM</strong></td><td>0,11 € (0,12 dólares)</td></tr>
              <tr><td><strong>XLM que existen</strong></td><td>50.002 millones, y no se crean más</td></tr>
              <tr><td><strong>Operaciones al día</strong></td><td>Unos 3,3 millones</td></tr>
              <tr><td><strong>Un registro cada…</strong></td><td>5 segundos</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">
          Precio y puesto: CoinGecko. XLM: panel oficial de Stellar. Operaciones y ritmo: los últimos 200 registros
          de la red, leídos en su API pública; la cuenta diaria es nuestra.
        </p>
      </GuiaSeccion>

      {/* ── 2 ── */}
      <GuiaSeccion
        id="tres-cosas"
        n={2}
        color="lila"
        rotulo="Antes de la teoría"
        titulo="Tres cosas que sorprenden al usar Stellar por primera vez"
        enUnaLinea="En Stellar una cuenta necesita 1 XLM para existir, cada moneda pide permiso antes de recibirla y los exchanges exigen el memo."
      >
        <div className="gbc-body">
          <p>
            Quien viene de Bitcoin o de Ethereum se encuentra en Stellar con tres reglas que no esperaba.{" "}
            <Anotacion tipo="underline" color="var(--menta)" grosor={2} retraso={300}>Ninguna es un fallo.</Anotacion> Las tres salen de la misma decisión de diseño, y conocerlas ahorra el
            primer susto.
          </p>
        </div>
        <PanelDatos
          color="cielo"
          icono={<Sparkles size={20} strokeWidth={2.6} />}
          rotulo="Al abrir tu primera cartera"
          titulo="Tres reglas que no esperabas"
        >
          <ol className="xlm-fichas xlm-fichas--tres gbc-pasteles">
            {SORPRESAS.map((s, i) => (
              <li key={s.titulo}>
                <span aria-hidden="true">{i + 1}</span>
                <h3>{s.titulo}</h3>
                <p>{s.texto}</p>
              </li>
            ))}
          </ol>
        </PanelDatos>
        <Postit color="coral" giro={-1.5}>
          <SimboloEstudio tipo="exclamacion" color="coral" className="postit-esquina" retraso={400} />
          <div className="postit-titulo">El error que más dinero cuesta</div>
          <div className="postit-cuerpo">
            <p>Enviar XLM a un <Termino slug="exchange">exchange</Termino> sin el <Termino slug="memo">memo</Termino>. La
            operación sale bien, es definitiva, y{" "}
            <Anotacion tipo="underline" color="var(--lila)" grosor={2} animar={false}>el exchange no sabe de quién es</Anotacion>. Recuperarlo depende de su soporte, que puede
            tardar semanas, cobrar o negarse.{" "}
            <Anotacion tipo="underline" color="var(--menta)" grosor={2} animar={false}>Copia siempre los dos datos: dirección y memo.</Anotacion></p>
          </div>
        </Postit>
      </GuiaSeccion>

      {/* ── 3 ── */}
      <GuiaSeccion
        id="reserva"
        n={3}
        color="amarillo"
        rotulo="Con números"
        titulo="La reserva mínima de XLM: cuánto se queda bloqueado"
        enUnaLinea="Cada cuenta retiene 1 XLM y cada línea de confianza otros 0,5: asusta en XLM, pero a precio de hoy son unos 11 céntimos por cuenta."
      >
        <div className="gbc-body">
          <p>
            Las dos primeras sorpresas tienen la misma explicación. Como usar Stellar es casi gratis, llenar la red
            de cuentas inútiles también lo sería. Para evitarlo, cada cosa que ocupa sitio en el registro exige dejar
            una pequeña fianza en XLM.
          </p>
          <p>
            La unidad se llama reserva base y vale{" "}
            <Anotacion tipo="box" color="var(--lila)" grosor={2} relleno={[1, 4]} retraso={300} junta>0,5 XLM</Anotacion>.{" "}
            <Anotacion tipo="underline" color="var(--lila)" grosor={2} retraso={900}>Una cuenta necesita dos, es decir, 1 XLM.</Anotacion> Cada{" "}
            <Termino slug="linea-de-confianza">línea de confianza</Termino>, cada orden de compraventa abierta y
            cada firmante añadido cuesta una más. Calcula lo que retendría la tuya:
          </p>
        </div>

        <Practica titulo="¿Cuánto XLM se te queda bloqueado?">
          <GuideStellarReserva />
        </Practica>

        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>Ese XLM no se pierde.</Anotacion> Sigue siendo tuyo, pero no puedes gastarlo mientras lo que lo
            retiene siga abierto.{" "}
            <Anotacion tipo="underline" color="var(--menta)" grosor={2} animar={false}>Si cierras una línea de confianza, recuperas sus 0,5 XLM.</Anotacion> Si fusionas la cuenta con otra,
            recuperas todo. Y en euros es calderilla: con XLM a 0,11 €, una cuenta con dos líneas retiene unos 23
            céntimos.
          </p>
          <p>
            La comisión es aparte y es mínima: la base es{" "}
            <Anotacion tipo="circle" junta animar={false}>0,00001 XLM</Anotacion> por operación, y la mitad de las del 19 de diciembre pagaron 0,00005 XLM
            o menos. Con un solo XLM se pagan veinte mil. Solo sube cuando la red está saturada, y entonces pasan
            primero quienes ofrecen más.
          </p>
        </div>
        <p className="gbc-fuente">
          Reserva y comisiones: API pública de la red (Horizon), 19 de diciembre de 2026. El valor en euros es
          nuestro, con el precio de CoinGecko.
        </p>
      </GuiaSeccion>

      {/* ── Anuncio de media guía ── */}
      <GuiaAnuncio producto="portfolio" variante="compacto" estado={d.estado} />

      {/* ── 4 ── */}
      <GuiaSeccion
        id="como-funciona"
        n={4}
        color="menta"
        rotulo="Por dentro"
        titulo="Cómo funciona Stellar: sin minería y sin staking"
        enUnaLinea="Stellar se pone de acuerdo por confianza declarada entre validadores: es rápida y casi gratis, pero XLM no rinde nada por tenerlo."
      >
        <div className="gbc-body">
          <p>
            En Stellar no hay <Termino slug="minero">mineros</Termino> que gasten electricidad, como en la{" "}
            <Termino slug="prueba-de-trabajo">prueba de trabajo</Termino>. Tampoco hay monedas bloqueadas como
            fianza, como en la <Termino slug="prueba-de-participacion">prueba de participación</Termino>. Usa un
            sistema propio, el <Termino slug="mecanismo-de-consenso">Protocolo de Consenso de Stellar</Termino>, que
            funciona con confianza declarada.
          </p>
          <p>
            Cada <Termino slug="validador">validador</Termino> publica una lista de otros validadores de los que se
            fía. Una operación se da por buena cuando suficientes de esos grupos, que se solapan entre sí, coinciden.
            Como nadie compite, no hay recompensa que repartir:{" "}
            <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>validar no se paga.</Anotacion>
          </p>
          <p>De ahí salen tres consecuencias, y conviene tener las tres en la cabeza.</p>
          <Llave color="azul" semilla={7}>
          <ul>
            <li><strong>Es rápida y casi gratuita.</strong> Cierra un registro cada cinco segundos, y lo confirmado es definitivo.</li>
            <li><strong><Anotacion tipo="underline" color="var(--lila)" grosor={2} retraso={600}>XLM no rinde nada por tenerlo.</Anotacion></strong> No hay <Termino slug="staking">staking</Termino> en la red. Si alguien te ofrece un rendimiento por tus XLM, lo paga una empresa por su cuenta, con el riesgo de esa empresa.</li>
            <li><strong><Anotacion tipo="underline" color="var(--coral)" grosor={2} animar={false}>La validan pocos.</Anotacion></strong> Los validadores de más peso pertenecen a menos de una decena de organizaciones, entre ellas la propia fundación.</li>
          </ul>
          </Llave>
          <p>
            Desde febrero de 2024 admite además <Termino slug="smart-contract">contratos inteligentes</Termino>, con una
            plataforma llamada Soroban. Llegó tarde frente a otras redes, y su ecosistema de{" "}
            <Termino slug="defi">finanzas descentralizadas</Termino> es pequeño: unos 185 millones de dólares
            depositados, según DefiLlama.
          </p>
          <p>
            Y hay algo en lo que va por delante. Stellar tiene un plan para resistir a los ordenadores cuánticos, con
            fechas. La primera etapa funciona desde noviembre de 2026, y la segunda, que dará a cada cuenta una firma
            segura frente a ellos, está prevista para principios de 2027. Lo que está en juego lo explica la guía de{" "}
            <Link href="/guias/criptomonedas-poscuanticas">criptomonedas poscuánticas</Link>.
          </p>
        </div>

        <GuiaCaptura archivo="/capturas/stellar/panel-plan-poscuantico.webp">
          El panel oficial de Stellar: la primera etapa del plan poscuántico, activa; la segunda, para el primer
          trimestre de 2027; y la tercera, retirar las firmas actuales, lista en el segundo.
        </GuiaCaptura>
      </GuiaSeccion>

      {/* ── 5 ── */}
      <GuiaSeccion
        id="xrp"
        n={5}
        color="cielo"
        rotulo="La comparación de siempre"
        titulo="Stellar y XRP: en qué se parecen y en qué no"
        enUnaLinea="Stellar y XRP comparten fundador, reserva y memo, pero XRP vale unas 12 veces más y lo sostiene una empresa, no una fundación."
      >
        <div className="gbc-body">
          <p>
            Comparten fundador, objetivo y hasta varios detalles técnicos: las dos exigen una reserva mínima y las
            dos usan un número para identificar los ingresos en un exchange. Stellar lo llama memo. XRP, etiqueta de
            destino. Las diferencias están en a quién sirven y en quién las sostiene.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th></th><th>Stellar (XLM)</th><th>XRP</th></tr></thead>
            <tbody>
              <tr><td><strong>Quién está detrás</strong></td><td>Una fundación sin ánimo de lucro</td><td>Ripple, una empresa privada</td></tr>
              <tr><td><strong>A quién se dirige</strong></td><td>Personas, empresas de pagos y emisores de activos</td><td>Bancos y grandes entidades financieras</td></tr>
              <tr><td><strong>Monedas que existen</strong></td><td><Anotacion tipo="underline" color="var(--lila)" grosor={2} animar={false}>50.000 millones, tras quemar más de la mitad en 2019</Anotacion></td><td>Unos 100.000 millones, creados al inicio</td></tr>
              <tr><td><strong>Reserva para abrir cuenta</strong></td><td>1 XLM, unos 11 céntimos</td><td>1 XRP, unos 74 céntimos</td></tr>
              <tr><td><strong>Rendimiento por tenerla</strong></td><td>Ninguno</td><td>Ninguno</td></tr>
              <tr><td><strong>Valor de todas sus monedas</strong></td><td>Unos 4.300 millones de dólares</td><td>Unos 50.600 millones: doce veces más</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">Precios y valor de mercado: CoinGecko, 19 de diciembre de 2026.</p>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            En el mercado suelen moverse juntas, y muchas veces XLM sigue a XRP con retraso.{" "}
            <Anotacion tipo="underline" color="var(--coral)" grosor={2} retraso={300}>Eso es un hábito de los operadores, no una ley.</Anotacion> Son dos redes distintas, con riesgos distintos.
            La otra mitad de la historia está en la <Link href="/guias/xrp">guía de XRP</Link>.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── 6 ── */}
      <GuiaSeccion
        id="xlm"
        n={6}
        color="amarillo"
        rotulo="La moneda"
        titulo="Cuántos XLM hay y quién los tiene"
        enUnaLinea="Hay 50.000 millones de XLM y no se crearán más, pero la fundación guarda el 28 % y cada uno que reparte es uno más en el mercado."
      >
        <div className="gbc-body">
          <p>
            La historia de la <Termino slug="oferta-circulante">oferta</Termino> de XLM tiene un giro poco habitual:
            la fundación destruyó más de la mitad de las monedas de un día para otro.
          </p>
        </div>
        <PanelDatos
          color="lila"
          icono={<History size={20} strokeWidth={2.6} />}
          rotulo="De 2014 a hoy"
          titulo="De 100.000 a 50.000 millones"
        >
          <ol className="xlm-fichas gbc-pasteles">
            {OFERTA.map((o, i) => (
              <li key={o.cuando}>
                <span aria-hidden="true">{i + 1}</span>
                <small>{o.cuando}</small>
                <h3>{o.titulo}</h3>
                <p>{o.texto}</p>
              </li>
            ))}
          </ol>
        </PanelDatos>

        <GuiaCaptura archivo="/capturas/stellar/panel-suministro-lumens.webp">
          El reparto de los XLM en el panel oficial: 50.002 millones en total, 35.670 en circulación y 14.331
          millones que no circulan.
        </GuiaCaptura>

        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            <SimboloEstudio tipo="exclamacion" color="naranja" margen semilla={9} retraso={200} />
            Lo último es lo que importa a quien compra.{" "}
            <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={500}>No hay <Termino slug="inflacion">inflación</Termino>, pero sí un vendedor que conoce todo el mundo.</Anotacion>{" "}
            La fundación guarda 14.061 millones, el 28 % de todos, que destina a subvenciones, inversiones y
            desarrollo. A mediados de 2026 circulaban unos 34.000 millones; en diciembre, 35.670: un{" "}
            <Anotacion tipo="circle" junta animar={false}>5 % más</Anotacion> en medio año.
          </p>
        </div>
        <p className="gbc-fuente">
          Reparto: panel oficial de Stellar, 19 de diciembre de 2026. Circulación a mediados de 2026: informe de
          Blockworks.
        </p>
      </GuiaSeccion>

      {/* ── 7 ── */}
      <GuiaSeccion
        id="usos"
        n={7}
        color="lila"
        rotulo="Lo que hay de verdad"
        titulo="Quién usa Stellar hoy: fondos tokenizados más que stablecoins"
        enUnaLinea="Stellar guarda más de 5.000 millones de dólares en fondos convertidos en fichas, el mayor en euros, pero apenas 554 millones en stablecoins."
      >
        <div className="gbc-body">
          <p>
            Stellar lleva años anunciando acuerdos.{" "}
            <Anotacion tipo="underline" color="var(--azul)" grosor={2} retraso={300}>Conviene separar lo que funciona de lo que fue una nota de prensa.</Anotacion> A diciembre
            de 2026, lo comprobable es esto.
          </p>
          <ul>
            <li><strong>Fondos convertidos en fichas.</strong> Es su uso más grande, y crece. Esa <Termino slug="tokenizacion">tokenización</Termino> sumaba unos 5.040 millones de dólares en fondos el 19 de diciembre. El mayor es un fondo monetario en euros de la gestora francesa Spiko, con unos 1.980 millones. Le sigue el de Franklin Templeton, con 1.230.</li>
            <li><strong>Dinero en efectivo.</strong> La empresa de envíos MoneyGram permite convertir dólares digitales en billetes, y al revés, en sus oficinas de decenas de países.</li>
            <li><strong><Termino slug="stablecoin">Stablecoins</Termino>.</strong> Pocas: 534 millones de dólares en las de dólar y 20 millones en las de euro.</li>
          </ul>
        </div>

        <GuiaCaptura archivo="/capturas/stellar/cryptonomist-fondos-tokenizados-stellar.webp">
          The Cryptonomist, 19 de diciembre de 2026: los fondos tokenizados en Stellar llegan a 5.040 millones de
          dólares, y lo que se mueve al mes casi se duplica.
        </GuiaCaptura>

        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            La cifra de stablecoins pone a Stellar en su sitio. En la red <Link href="/guias/tron">TRON</Link> circulan
            unos 89.000 millones de dólares solo en USDT.{" "}
            <Anotacion tipo="underline" color="var(--menta)" grosor={2} retraso={300}>Stellar ha encontrado su hueco en los fondos regulados, no en los pagos del día a día.</Anotacion>
          </p>
        </div>
        <p className="gbc-fuente">
          Fondos tokenizados: RWA.xyz, citado por The Cryptonomist; su web no se pudo abrir. Stablecoins: API de
          DefiLlama, 19 de diciembre de 2026.
        </p>
      </GuiaSeccion>

      {/* ── 8 ── */}
      <GuiaSeccion
        id="espana"
        n={8}
        color="menta"
        rotulo="Si vives en España"
        titulo="Stellar desde España: comprar XLM y Hacienda"
        enUnaLinea="XLM se compra con euros en Kraken, Bitvavo y Bit2Me; para Hacienda tributa como cualquier criptomoneda, y la reserva bloqueada no es una venta."
      >
        <div className="gbc-body">
          <p>
            <strong>Comprar.</strong> El 19 de diciembre de 2026 tenían XLM con euros Kraken, Bitvavo y Bit2Me, las
            tres con licencia europea. Bitvavo cobra 2,9 XLM, unos 33 céntimos, por retirarlo a tu cartera. Al
            hacerlo, recuerda que tu cartera necesitará su reserva.
          </p>
          <p><strong>Hacienda.</strong> Así ve cada operación:</p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Lo que haces</th><th>Lo que ve Hacienda</th></tr></thead>
            <tbody>
              <tr><td><strong>Compras XLM con euros</strong></td><td>Nada que declarar todavía; apunta lo que te costó</td></tr>
              <tr><td><strong>Lo vendes por euros</strong></td><td><Termino slug="ganancia-patrimonial">Ganancia o pérdida</Termino>, calculada con el método <Termino slug="fifo">FIFO</Termino></td></tr>
              <tr><td><strong>Lo cambias por otra moneda en la red</strong></td><td>Una <Termino slug="permuta">permuta</Termino>: también es una venta</td></tr>
              <tr><td><strong>Queda retenido como reserva</strong></td><td>Nada: no sale de tu cuenta</td></tr>
              <tr><td><strong>Lo guardas en una plataforma extranjera</strong></td><td>Puede tocarte el <Termino slug="modelo-721">modelo 721</Termino> si pasas de 50.000 € en total</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">
          Mercados en euros: API de cada plataforma, 19 de diciembre de 2026. El cálculo completo, en la guía de{" "}
          <Link href="/guias/fiscalidad-cripto-espana">fiscalidad de las criptomonedas en España</Link>.
        </p>
      </GuiaSeccion>

      {/* ── 9 ── */}
      <GuiaSeccion
        id="riesgos"
        n={9}
        color="coral"
        rotulo="Lo que puede salir mal"
        titulo="Los riesgos de Stellar y de XLM"
        enUnaLinea="XLM vale un 86 % menos que en 2018, la fundación tiene el 28 % de las monedas y que la red crezca no obliga a comprar XLM."
      >
        <div className="gbc-body">
          <Llave color="azul" semilla={9}>
          <ul>
            <li><strong>El precio.</strong> XLM marcó su <Termino slug="ath">máximo histórico</Termino>, 0,88 dólares, el 2 de enero de 2018. El 19 de diciembre de 2026 valía 0,12: <Anotacion tipo="circle" junta animar={false}>un 86 % menos</Anotacion>. En el último año ha perdido un 45 %, y su <Termino slug="volatilidad">volatilidad</Termino> es la de cualquier criptomoneda.</li>
            <li><strong>La fundación tiene el 28 % de las monedas.</strong> Su ritmo de reparto pesa sobre el precio, y lo decide ella.</li>
            <li><strong><Anotacion tipo="underline" color="var(--coral)" grosor={2} retraso={300}>El uso no obliga a comprar XLM.</Anotacion></strong> Con comisiones de cienmilésimas, una gestora puede mover miles de millones en la red con un puñado de monedas. <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={800}>Que Stellar crezca no significa que XLM suba.</Anotacion></li>
            <li><strong>La red se ha parado.</strong> En septiembre de 2014, unas 11 horas; el 15 de mayo de 2019, cerca de una hora; y el 6 de abril de 2021 cayeron los validadores de la fundación y varios exchanges pausaron las retiradas.</li>
            <li><strong>Quien emite un activo puede bloquearlo.</strong> En Stellar, el emisor puede reservarse el permiso de congelar o retirar lo que ha emitido. Mira quién emite lo que tienes.</li>
            <li><strong>La competencia es enorme.</strong> Otras redes mueven mucho más dinero en stablecoins, y los bancos prueban las suyas.</li>
          </ul>
          </Llave>
        </div>
        <p className="gbc-fuente">
          Precio y máximo: CoinGecko, 19 de diciembre de 2026. Paradas: comunicados de la Stellar Development
          Foundation y prensa de cada fecha.
        </p>
        <DisclaimerRiesgo variante="general" />
      </GuiaSeccion>

      {/* ── 10 ── */}
      <GuiaSeccion
        id="preguntas"
        n={10}
        color="cielo"
        rotulo="Dudas sueltas"
        titulo="Preguntas frecuentes sobre Stellar"
      >
        <div className="gbc-body xlm-preguntas">
          <h3>¿Stellar y Lumens son lo mismo?</h3>
          <p>
            Stellar es la red; el lumen, o XLM, su moneda. Se usa para pagar las comisiones y las reservas de la red.
          </p>
          <h3>¿Qué pasa si envío XLM a un exchange sin memo?</h3>
          <p>
            El dinero llega a la dirección del exchange, pero no a tu saldo. Tienes que escribir a su soporte con el
            identificador de la operación y esperar a que lo asigne. Puede tardar o cobrar por ello.
          </p>
          <h3>¿Se puede hacer staking con XLM?</h3>
          <p>
            No en la red: validar no se paga. Lo que ofrezca un rendimiento por tus XLM es un producto de una
            empresa, con sus propios riesgos.
          </p>
          <h3>¿Cuántos XLM hay?</h3>
          <p>
            50.002 millones, y no se crearán más. 35.670 millones circulan; casi todo el resto lo guarda la fundación.
          </p>
          <h3>¿Por qué no puedo recibir USDC en mi cartera de Stellar?</h3>
          <p>
            Porque antes tienes que abrir una línea de confianza con su emisor, que retiene 0,5 XLM. Sin ella, el
            envío se rechaza.
          </p>
          <h3>¿Stellar es mejor que XRP?</h3>
          <p>
            No hay una respuesta única. Stellar va más a fondos tokenizados y a pagos de personas, con una fundación
            detrás; XRP, a grandes entidades, con una empresa detrás, y vale unas doce veces más.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── Anuncio final ── */}
      <GuiaAnuncio producto="cursos" estado={d.estado} />

      {/* ── QUIZ ── */}
      <section id="quiz" className="gbc-section">
        <div className="gbc-gc">
          <h2 className="sr-only">Comprueba lo que sabes de Stellar</h2>
          {d.isRegistered ? <GuideStellarQuiz /> : <GuideQuizCuenta slug={SLUG} />}
        </div>
      </section>

      <GuiaFinal slug={SLUG}>
        <GuideInteractions {...d.interacciones} />
      </GuiaFinal>

      <Footer />
    </div>
  );
}
