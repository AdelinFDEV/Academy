import type { Metadata } from "next";
import { AtSign, Scale } from "lucide-react";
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
import GuideNearAlmacenamiento from "./GuideNearAlmacenamiento";
import GuideNearQuiz from "./GuideNearQuiz";
import "./near.css";

/**
 * Guía «Qué es NEAR Protocol» (14-11-2026; revisada a fondo el 19-12-2026).
 * Consulta objetivo: «qué es near protocol».
 *
 * Lo que tiene y las demás no: una calculadora del NEAR que queda bloqueado
 * por guardar datos (storage staking), lo que rinde el staking descontando la
 * inflación con los datos de la propia red, el fin del 30 % de comisiones para
 * los desarrolladores (versión 2.14, 26-10-2026) y la rebaja de la emisión al
 * 1,6 % (HSP-029), aprobada pero aún sin activar.
 *
 * LO QUE CADUCA, y de dónde sale cada cifra (todo leído el 19-12-2026; el
 * detalle, en informes/guia-near-hoja-de-datos.md):
 *  · NEAR que existen, inflación, fragmentos, bloque, validadores, staking y
 *    almacenamiento: la RPC de la red principal.
 *  · Precio, puesto y máximo: CoinGecko.
 *  · Intents: su explorador oficial. HSP-029: blog oficial de NEAR.
 *  · Plataformas: sus API.
 * Al revisarla se cambian también el precio de partida de
 * GuideNearAlmacenamiento y el quiz. Fecha que obliga a volver: la activación
 * de HSP-029 (no antes de mediados de febrero de 2027), que cambia las cuentas
 * del staking.
 */
export const metadata: Metadata = {
  alternates: { canonical: "/guias/near" },
  title: "Qué es NEAR Protocol: cómo funciona y qué rinde",
  description:
    "Qué es NEAR Protocol, sin jerga: cuentas con nombre, sharding, el NEAR que bloquea guardar datos (con calculadora) y lo que rinde el staking de verdad.",
  openGraph: {
    title: "Qué es NEAR Protocol (NEAR): cuentas con nombre, almacenamiento y staking real",
    description:
      "Cómo funciona NEAR, cuánto NEAR bloquea guardar datos, qué rinde el staking descontando la inflación, la rebaja al 1,6 %, NEAR Intents y lo que pide Hacienda. Con quiz.",
    type: "article",
  },
};

const SLUG = "near";

const SECCIONES = [
  { id: "que-es", label: "Qué es" },
  { id: "cuentas", label: "Cuentas con nombre" },
  { id: "por-dentro", label: "Cómo funciona" },
  { id: "almacenamiento", label: "Almacenamiento" },
  { id: "comisiones", label: "Comisiones" },
  { id: "staking", label: "Staking real" },
  { id: "futuro", label: "Intents e IA" },
  { id: "espana", label: "Desde España" },
  { id: "riesgos", label: "Riesgos" },
  { id: "preguntas", label: "Preguntas" },
  { id: "quiz", label: "Quiz" },
];

const CUENTAS: { tipo: string; ejemplo: string; texto: React.ReactNode }[] = [
  {
    tipo: "Cuenta con nombre",
    ejemplo: "lucia.near",
    texto: <>La eliges tú, con un máximo de 64 caracteres en total. Se lee, se dicta por teléfono y se recuerda. Es lo que la mayoría de <Termino slug="wallet">carteras</Termino> te propone crear.</>,
  },
  {
    tipo: "Cuenta implícita",
    ejemplo: "98793cd91a3f870f…be8ffc0da19",
    texto: <>64 caracteres hexadecimales que salen de tu <Termino slug="clave-publica">clave pública</Termino>. Existe en cuanto alguien le envía NEAR, sin pasos previos. Es la que suelen darte los <Termino slug="exchange">exchanges</Termino>.</>,
  },
  {
    tipo: "Implícita al estilo Ethereum",
    ejemplo: "0x32be343b94f8…a78f6aa8f9",
    texto: "Una dirección de 40 caracteres con 0x delante, como las de Ethereum. Existe para que carteras de esa red puedan usar NEAR sin cambiar de formato.",
  },
];

const CAMINOS = [
  { nombre: "Sin hacer nada", cifra: "1.000 NEAR", peso: "−2,4 % de peso en la red", sube: false, texto: "Tienes las mismas monedas, pero hay un 2,5 % más de NEAR. Tu parte se encoge." },
  { nombre: "Staking, validador al 10 %", cifra: "≈ 1.044 NEAR", peso: "+1,8 % de peso en la red", sube: true, texto: "Ganas más deprisa de lo que crece la oferta. Ese 1,8 % es lo que ganas de verdad, en NEAR." },
  { nombre: "El validador falla medio año", cifra: "≈ 1.022 NEAR", peso: "−0,3 % de peso en la red", sube: false, texto: "Un validador que deja de producir bloques deja de cobrar, y tú con él. Acabas casi como empezaste." },
];

export default async function NearPage() {
  const d = await datosDeGuia(SLUG);

  return (
    <div className="gbc-wrap">
      <GuideBreadcrumbJsonLd slug={SLUG} />
      <SiteNav {...d.nav} />

      <GuiaIndice slug={SLUG} secciones={SECCIONES} />

      <header className="gbc-hero">
        <h1 className="gbc-hero-title">
          Qué es NEAR Protocol (NEAR)<br />
          <span className="gbc-hero-gold">y en qué se diferencia de las demás redes</span>
        </h1>
        <p className="gbc-respuesta">
          <SimboloEstudio tipo="estrella" margen className="gbc-respuesta-estrella" retraso={200} />
          <strong><Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>NEAR Protocol es una blockchain para ejecutar aplicaciones, pensada para que usarla se parezca
          a usar internet</Anotacion></strong>: las cuentas tienen nombre, como «lucia.near», y enviar dinero cuesta en torno a
          una centésima de céntimo. Escala{" "}
          <Anotacion tipo="underline" color="var(--azul)" grosor={2} retraso={1300}>repartiendo el trabajo en fragmentos que funcionan en paralelo</Anotacion>. Su moneda, NEAR, paga
          las comisiones, respalda los datos que guardas y se usa para el staking.
        </p>
        <p className="gbc-revisado">Revisada el <strong>19 de diciembre de 2026</strong> · Datos leídos en la propia red ese día</p>
      </header>

      {/* ── 1 ── */}
      <GuiaSeccion
        id="que-es"
        n={1}
        color="cielo"
        rotulo="Lo básico"
        titulo="Qué es NEAR Protocol y quién lo creó"
        enUnaLinea="NEAR Protocol es una red propia para aplicaciones, nacida de dos ingenieros de inteligencia artificial, con 1.314,8 millones de NEAR en diciembre de 2026."
      >
        <div className="gbc-body">
          <p>
            NEAR Protocol es una <Termino slug="blockchain">blockchain</Termino> de{" "}
            <Termino slug="capa-1">capa 1</Termino>: una red propia, con sus propios{" "}
            <Termino slug="validador">validadores</Termino>, sobre la que se ejecutan{" "}
            <Termino slug="smart-contract">contratos inteligentes</Termino>. Compite en la misma liga que Ethereum o
            Solana, pero ha puesto el foco en otra cosa:{" "}
            <Anotacion tipo="underline" color="var(--azul)" retraso={300}>que quien la usa no tenga que entender direcciones, redes ni comisiones</Anotacion>.
          </p>
          <p>
            Sus fundadores venían de la inteligencia artificial, no de las criptomonedas. Illia Polosukhin había
            trabajado en Google. Es uno de los ocho autores de «Attention Is All You Need», el artículo de 2017 que
            presentó la arquitectura sobre la que funcionan los modelos de lenguaje actuales. Alexander Skidanov venía
            de Microsoft. En 2017 montaron NEAR.ai, una empresa que intentaba enseñar a una máquina a programar.
          </p>
          <p>
            Para pagar a quienes les ayudaban a entrenar sus modelos, buscaron una blockchain barata y rápida, y no
            encontraron ninguna que sirviera. En 2018 cambiaron de rumbo y se pusieron a construirla. La red arrancó
            en abril de 2020 con 1.000 millones de NEAR. Hoy la gestiona un ecosistema de entidades encabezado por la
            NEAR Foundation, con sede en Suiza.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>NEAR Protocol en cifras</th><th>19 de diciembre de 2026</th></tr></thead>
            <tbody>
              <tr><td><strong>Puesto por <Termino slug="market-cap">capitalización</Termino></strong></td><td>24.º</td></tr>
              <tr><td><strong>Precio de 1 NEAR</strong></td><td>2,27 € (2,43 dólares)</td></tr>
              <tr><td><strong>NEAR que existen</strong></td><td>1.314,8 millones, sin tope</td></tr>
              <tr><td><strong>Caída desde su <Termino slug="ath">máximo histórico</Termino></strong></td><td>−88 %: tocó 20,44 dólares el 16 de enero de 2022</td></tr>
              <tr><td><strong>En el último año</strong></td><td>+56 %, pese a perder un 25 % en el último mes</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">NEAR que existen: la propia red, bloque 229.793.343. Precio, puesto y máximo: CoinGecko.</p>
      </GuiaSeccion>

      {/* ── 2 ── */}
      <GuiaSeccion
        id="cuentas"
        n={2}
        color="lila"
        rotulo="Lo que se nota al usarla"
        titulo="Cuentas con nombre: «lucia.near» en vez de una cadena de 64 caracteres"
        enUnaLinea="En NEAR tu cuenta puede ser un nombre y tener varias llaves con permisos distintos: cómodo, pero un nombre también se imita."
      >
        <div className="gbc-body">
          <p>
            En Bitcoin o en Ethereum, tu cuenta es una dirección: una ristra de letras y números que nadie recuerda.
            En NEAR Protocol puede ser un nombre. Hay tres formas de cuenta,{" "}
            <Anotacion tipo="underline" color="var(--lila)" retraso={300}>y las tres reciben NEAR igual</Anotacion>:
          </p>
        </div>
        <PanelDatos
          color="cielo"
          icono={<AtSign size={20} strokeWidth={2.6} />}
          rotulo="Tres formas de cuenta"
          titulo="Un nombre o una ristra, y las tres valen"
        >
          <ul className="near-cuentas gbc-pasteles">
            {CUENTAS.map((c) => (
              <li key={c.tipo}>
                <h3>{c.tipo}</h3>
                <code>{c.ejemplo}</code>
                <p>{c.texto}</p>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <p className="gbc-fuente">Formatos y longitudes: especificación del protocolo NEAR (Nomicon). Las direcciones de ejemplo son inventadas y están recortadas.</p>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Los nombres funcionan como dominios. La cuenta «near» crea «lucia.near», y solo «lucia.near» puede crear
            «tienda.lucia.near». Así una empresa puede tener cuentas hijas ordenadas bajo su nombre, y tú puedes saber
            de un vistazo de quién es cada una.
          </p>
          <h3 className="gbc-sub">Una cuenta, varias llaves</h3>
          <p>
            La otra diferencia está dentro. En casi todas las redes, una cuenta es una{" "}
            <Termino slug="clave-privada">clave privada</Termino>: quien la tiene, lo puede todo. En NEAR una cuenta
            puede tener varias claves, y cada una con sus permisos.
          </p>
          <Llave color="azul">
          <ul>
            <li><strong>Clave de acceso total.</strong> Mueve fondos, añade o borra claves. Es la que protege tu <Termino slug="seed-phrase">frase semilla</Termino>.</li>
            <li><strong>Clave de llamada a funciones.</strong> Solo puede usar un contrato concreto, no puede enviar NEAR y tiene un tope para gastar en comisiones. Es la que deja una aplicación en tu navegador para no pedirte firma a cada clic.</li>
          </ul>
          </Llave>
          <p>
            Esa segunda llave es la razón de que muchas aplicaciones de NEAR no te pidan confirmar cada movimiento. Es
            cómodo, y su daño está acotado:{" "}
            <Anotacion tipo="underline" color="var(--menta)" grosor={2} animar={false}>si alguien la roba, puede usar esa aplicación en tu nombre, pero no vaciarte la cuenta</Anotacion>.
          </p>
        </div>
        <Postit color="coral" giro={1.5}>
          <SimboloEstudio tipo="exclamacion" color="coral" className="postit-esquina" retraso={400} />
          <div className="postit-titulo">El error típico con los nombres</div>
          <div className="postit-cuerpo">
            <p>Un nombre legible también se puede imitar.{" "}
            <Anotacion tipo="underline" color="var(--coral)" grosor={2} animar={false}>«lucia.near» y «luc1a.near» son cuentas distintas</Anotacion>, y la segunda puede ser de un
            estafador. Es la versión con nombres del{" "}
            <Termino slug="envenenamiento-de-direcciones">envenenamiento de direcciones</Termino>. Copia el nombre de
            un sitio de confianza, compruébalo letra a letra y, si es la primera vez, envía antes una cantidad
            pequeña.</p>
          </div>
        </Postit>
      </GuiaSeccion>

      {/* ── 3 ── */}
      <GuiaSeccion
        id="por-dentro"
        n={3}
        color="amarillo"
        rotulo="Cómo funciona"
        titulo="Cómo funciona NEAR Protocol: Nightshade y el sharding"
        enUnaLinea="NEAR reparte el trabajo en 10 fragmentos que forman una sola cadena, con un bloque cada 0,63 segundos y 324 validadores."
      >
        <div className="gbc-body">
          <p>
            Una blockchain normal es una sola fila: todos los validadores procesan todas las operaciones. NEAR usa{" "}
            <Termino slug="sharding">sharding</Termino>:{" "}
            <Anotacion tipo="underline" color="var(--azul)" retraso={200}>parte la red en fragmentos que trabajan a la vez</Anotacion>, cada uno con un grupo de cuentas. Su
            diseño se llama <strong><Anotacion tipo="circle" junta animar={false}>Nightshade</Anotacion></strong>.
          </p>
          <p>
            Lo particular de Nightshade es que los fragmentos no son redes separadas. Cada bloque recoge un trozo de
            cada fragmento, así que{" "}
            <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>sigue habiendo una sola cadena y una sola historia</Anotacion>. Para ti es invisible: no
            eliges fragmento ni ves en cuál está tu cuenta.
          </p>
          <p>
            Desde la mejora de 2024, conocida como Nightshade 2.0, los validadores ya no tienen que guardar todos los
            saldos y contratos de un fragmento para comprobar su trabajo. Reciben, junto con el trozo que revisan,
            solo los datos que ese trozo toca. Eso abarata el equipo necesario y permite añadir fragmentos sin que
            cada <Termino slug="nodo">nodo</Termino> cargue con más.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Dato</th><th>NEAR Protocol, diciembre de 2026</th></tr></thead>
            <tbody>
              <tr><td><strong>Fragmentos en marcha</strong></td><td>10, que se reparten las cuentas por orden alfabético</td></tr>
              <tr><td><strong>Un bloque nuevo</strong></td><td>Cada 0,63 segundos de media en los últimos 100.000 bloques</td></tr>
              <tr><td><strong><Termino slug="confirmacion">Confirmación</Termino> definitiva</strong></td><td>En torno a 1,2 segundos</td></tr>
              <tr><td><strong>Enviar NEAR a otra cuenta</strong></td><td>0,000045 NEAR de comisión: una centésima de céntimo</td></tr>
              <tr><td><strong>Validadores activos</strong></td><td>324</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">
          Fragmentos, validadores y tiempo de bloque: la red principal, leída el 19 de diciembre de 2026. Comisión:
          documentación oficial de NEAR, al precio mínimo del gas. Confirmación: anuncio de NEAR de mayo de 2025.
        </p>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Es la misma meta que persiguen las otras grandes redes por caminos opuestos.{" "}
            <Link href="/guias/ethereum">Ethereum</Link> deja su red principal lenta y manda el tráfico a{" "}
            <Termino slug="capa-2">capas 2</Termino> construidas encima. <Link href="/guias/solana">Solana</Link> lo
            hace todo en una sola fila con máquinas muy potentes.{" "}
            <Anotacion tipo="underline" color="var(--menta)" grosor={2} animar={false}>NEAR reparte el trabajo dentro de la propia red, y eso le permite crecer añadiendo fragmentos.</Anotacion>
          </p>
        </div>
      </GuiaSeccion>

      {/* ── Anuncio de media guía ── */}
      <GuiaAnuncio producto="portfolio" variante="compacto" estado={d.estado} />

      {/* ── 4 ── */}
      <GuiaSeccion
        id="almacenamiento"
        n={4}
        color="menta"
        rotulo="Lo que casi nadie explica"
        titulo="El almacenamiento en NEAR Protocol: por qué parte de tu saldo queda bloqueado"
        enUnaLinea="Guardar datos en NEAR no se paga: se respalda con 1 NEAR por cada 100.000 bytes, que vuelve a ti si borras los datos."
      >
        <div className="gbc-body">
          <p>
            <SimboloEstudio tipo="estrella" margen semilla={14} animar={false} />
            <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={200}>Guardar datos en NEAR Protocol no se paga: se respalda.</Anotacion>{" "}
            <Anotacion tipo="underline" color="var(--lila)" retraso={900}>Por cada 100.000 bytes que ocupe tu cuenta, 1 NEAR de tu saldo queda inmovilizado.</Anotacion> Es lo que la
            red llama <em>storage staking</em>. El NEAR sigue siendo tuyo, pero no lo puedes mover mientras los datos
            existan. <Anotacion tipo="underline" color="var(--menta)" grosor={2} animar={false}>Si los borras, se libera.</Anotacion>
          </p>
          <p>
            El motivo es económico. Cada dato que se guarda lo tienen que conservar los validadores mientras exista.
            Si se pagara una sola vez, nadie tendría motivo para borrar nada. Con este sistema, ocupar sitio tiene un
            coste continuo, el de no poder usar ese NEAR, y liberar sitio tiene premio.
          </p>
          <p>Lo vas a notar en tres situaciones:</p>
          <ul>
            <li><strong>Al recibir un token por primera vez.</strong> El contrato de ese token tiene que apuntar tu saldo, y te pide un depósito por el sitio que ocupa. En wNEAR y en la <Termino slug="stablecoin">stablecoin</Termino> USDT son 0,00125 NEAR: 125 bytes.</li>
            <li><strong>Al intentar vaciar tu cuenta.</strong> Si ocupa más de lo que la red regala, no puedes enviar todo tu saldo: una parte respalda tus propios datos. Las cuentas que ocupan menos de 770 bytes pueden quedarse a cero.</li>
            <li><strong>Si despliegas un contrato.</strong> El código cuenta como datos. <Anotacion tipo="underline" color="var(--lila)" grosor={2} animar={false}>Un contrato de 200 kB inmoviliza 2 NEAR.</Anotacion></li>
          </ul>
          <p>Pon tus números:</p>
        </div>

        <Practica titulo="¿Cuánto NEAR se te queda bloqueado?">
          <GuideNearAlmacenamiento />
        </Practica>

        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            A gran escala la cifra deja de ser pequeña. El contrato de wNEAR, la versión de NEAR que usan las
            aplicaciones de <Termino slug="defi">finanzas descentralizadas</Termino>, ocupaba 170,5 millones de bytes
            el 19 de diciembre de 2026. Eso son 1.705 NEAR bloqueados, unos 3.870 euros, solo por guardar los saldos
            de sus usuarios.
          </p>
        </div>
        <p className="gbc-fuente">
          Regla de 1 NEAR por 100.000 bytes, depósitos de wNEAR (wrap.near) y USDT (usdt.tether-token.near) y lo que
          ocupa wrap.near: leídos en la red principal el 19 de diciembre de 2026. Límite de 770 bytes: documentación
          oficial de NEAR.
        </p>
      </GuiaSeccion>

      {/* ── 5 ── */}
      <GuiaSeccion
        id="comisiones"
        n={5}
        color="cielo"
        rotulo="Un cambio de octubre de 2026"
        titulo="Adónde van las comisiones: el fin del 30 % para los desarrolladores"
        enUnaLinea="Desde la versión 2.14, de octubre de 2026, toda la comisión de NEAR se quema: ya no hay un 30 % para quien escribe el contrato."
      >
        <div className="gbc-body">
          <p>
            Durante seis años, NEAR Protocol tuvo una regla que no tenía casi ninguna otra red: el 30 % de la comisión
            que pagabas al usar un contrato iba a la cuenta de ese contrato. El resto se quemaba. Era una forma de
            pagar a quien construía aplicaciones sin que tuviera que cobrarte aparte.
          </p>
          <p>
            <Anotacion tipo="circle" junta>Ya no es así.</Anotacion> El 3 de julio de 2026, la cámara de gobierno de NEAR Protocol, la House of
            Stake, ratificó la propuesta HSP-027, aprobada por 46 votos a 2. La versión 2.14 del software de la red,
            publicada el 26 de octubre de 2026, lleva ese reparto a cero:{" "}
            <strong><Anotacion tipo="box" color="var(--lila)" grosor={2} relleno={[1, 5]} junta retraso={400}>toda la comisión se quema</Anotacion></strong>.
          </p>
        </div>

        <GuiaCaptura archivo="/capturas/near/nearcore-version-2-14.webp">
          Las notas oficiales de la versión 2.14.0, del 26 de octubre de 2026: la parte de la comisión que iba al
          contrato pasa del 30 % al 0 %.
        </GuiaCaptura>

        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Conviene saberlo porque{" "}
            <Anotacion tipo="underline" color="var(--coral)" grosor={2} animar={false}>la mayoría de las guías en español todavía cuenta el 30 % como vigente</Anotacion>. Y porque cambia lo
            que significa la actividad de la red: cada operación ahora retira NEAR de la circulación en lugar de
            repartirlo.
          </p>
        </div>
        <Postit color="amarillo" giro={-2}>
          <SimboloEstudio tipo="asterisco" color="cielo" className="postit-esquina" retraso={400} />
          <div className="postit-titulo">Que se queme no significa que haya menos NEAR</div>
          <div className="postit-cuerpo">
            <p>Con comisiones de una centésima de céntimo, lo que se quema es poco frente a lo que se crea. La prueba
            está en la cuenta: el 14 de noviembre de 2026 había 1.311,7 millones de NEAR, y el 19 de diciembre,
            1.314,8.{" "}
            <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} animar={false}>La <Termino slug="quema-de-tokens">quema</Termino> frena la <Termino slug="inflacion">inflación</Termino>, no la anula.</Anotacion></p>
          </div>
        </Postit>
        <p className="gbc-fuente">
          Ratificación: foro de gobernanza de NEAR, HSP-027 (3 de julio de 2026). Recuento de votos: Forklog y The
          Defiant. Estado de la red: parámetro de recompensa por gas quemado, a cero en la versión de protocolo 89.
        </p>
      </GuiaSeccion>

      {/* ── 6 ── */}
      <GuiaSeccion
        id="staking"
        n={6}
        color="amarillo"
        rotulo="Lo que rinde de verdad"
        titulo="Cuánto rinde el staking en NEAR Protocol, descontando la inflación"
        enUnaLinea="El staking de NEAR paga un 4,4 % neto de comisión, pero como cada año hay un 2,5 % más de NEAR, lo que ganas de verdad ronda el 1,8 %."
      >
        <div className="gbc-body">
          <p>
            NEAR Protocol se valida con <Termino slug="prueba-de-participacion">prueba de participación</Termino>. Los
            validadores bloquean NEAR como garantía y cobran por producir bloques. Tú puedes hacer{" "}
            <Termino slug="staking">staking</Termino> sin montar nada: eliges un validador y le haces una{" "}
            <Termino slug="delegacion">delegación</Termino> de tus NEAR. Él se queda una comisión, que fija cada uno,
            y te reparte el resto.
          </p>
          <p>
            Lo que se reparte sale de monedas nuevas. Desde el 30 de octubre de 2025, la red crea como máximo{" "}
            <Anotacion tipo="underline" color="var(--lila)" grosor={2} animar={false}>un 2,5 % de NEAR al año</Anotacion>; antes era un 5 %. De cada emisión, el 90 % va a los
            validadores y a quienes delegan en ellos, y el 10 % a la cuenta del tesoro del protocolo.
          </p>
          <p>
            El 19 de diciembre de 2026 había 606 millones de NEAR en staking, el 46,1 % del total. El 90 % de ese
            2,5 % repartido entre menos de la mitad de las monedas da un 4,9 % bruto anual. Con un validador que cobre
            el 10 %, te queda un 4,4 %.{" "}
            <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>Falta restar lo que no sale en el folleto: en ese mismo año, la cantidad total de NEAR crece otro 2,5 %.</Anotacion>
          </p>
          <p>Así quedan 1.000 NEAR al cabo de un año, en tres casos:</p>
        </div>
        <PanelDatos
          color="lila"
          icono={<Scale size={20} strokeWidth={2.6} />}
          rotulo="1.000 NEAR, un año después"
          titulo="Lo que cuenta es tu parte del total"
        >
          <ul className="near-caminos gbc-pasteles">
            {CAMINOS.map((c) => (
              <li key={c.nombre}>
                <h3>{c.nombre}</h3>
                <strong>{c.cifra}</strong>
                <span className={`near-camino-peso ${c.sube ? "es-sube" : "es-baja"}`}>{c.peso}</span>
                <p>{c.texto}</p>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <p className="gbc-fuente">
          Cálculo propio con la inflación máxima (2,5 %), la parte en staking (46,1 %) y el reparto 90/10 entre
          staking y tesoro. Es una aproximación: el rendimiento baja si entra más NEAR en staking, y sube si sale.
        </p>

        <div className="gbc-body" style={{ marginTop: 24 }}>
          <h3 className="gbc-sub">Lo que viene: un tope del 1,6 %</h3>
          <p>
            El 16 de noviembre de 2026 la House of Stake ratificó la propuesta HSP-029, que baja la emisión máxima del
            2,5 % al 1,6 % de forma gradual, a lo largo de 24 meses.{" "}
            <Anotacion tipo="underline" color="var(--lila)" grosor={2} animar={false}>A 19 de diciembre ninguna versión del programa de la red la aplica</Anotacion>, y su activación
            no se espera antes de mediados de febrero de 2027. Cuando llegue, bajará el rendimiento bruto, y también la
            dilución de quien no hace staking.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/near/blog-near-inflacion-1-6.webp">
          El anuncio oficial de NEAR: la inflación máxima pasará del 2,5 % al 1,6 %, rebajada en cada época durante 24
          meses.
        </GuiaCaptura>

        <div className="gbc-body" style={{ marginTop: 24 }}>
          <h3 className="gbc-sub">Lo que cuesta salir</h3>
          <p>
            A diferencia de <Link href="/guias/cardano">Cardano</Link>, donde tus monedas no se mueven nunca de tu
            cartera, en NEAR quedan bloqueadas mientras las tienes en staking. Al retirarlas esperas cuatro{" "}
            <Termino slug="epoca">épocas</Termino>. Cada época son 43.200 bloques, unas 7,6 horas al ritmo actual.
            Como la cuenta empieza al cerrar la época en curso, la espera va de unas 30 a unas 38 horas.{" "}
            <Anotacion tipo="underline" color="var(--coral)" grosor={2} animar={false}>Durante ese tiempo no cobras ni puedes vender.</Anotacion>
          </p>
        </div>
        <Postit color="coral" giro={1.5}>
          <SimboloEstudio tipo="exclamacion" color="coral" className="postit-esquina" retraso={400} />
          <div className="postit-titulo">El staking no protege del precio</div>
          <div className="postit-cuerpo">
            <p>Todo lo anterior se mide en NEAR. Ganar un 1,8 % de peso en la red no compensa una caída del 25 % en un
            mes, como la de noviembre a diciembre de 2026.{" "}
            <Anotacion tipo="underline" color="var(--coral)" grosor={2} animar={false}>El staking reparte la tarta; no decide cuánto vale.</Anotacion></p>
          </div>
        </Postit>
      </GuiaSeccion>

      {/* ── 7 ── */}
      <GuiaSeccion
        id="futuro"
        n={7}
        color="lila"
        rotulo="Hacia dónde va"
        titulo="NEAR Protocol hoy: abstracción de cadenas, Intents e inteligencia artificial"
        enUnaLinea="Desde una cuenta de NEAR puedes manejar direcciones de otras redes, y sus Intents ya han movido más de 45.000 millones de dólares."
      >
        <div className="gbc-body">
          <p>
            NEAR Protocol ya no se presenta solo como una red rápida. Su apuesta de los últimos dos años tiene dos
            patas, y las dos salen de la misma idea que las cuentas con nombre: esconder la complejidad.
          </p>
          <h3 className="gbc-sub">Una cuenta para todas las redes</h3>
          <p>
            La <Termino slug="abstraccion-de-cadenas">abstracción de cadenas</Termino> busca que no tengas que saber en
            qué red está cada cosa. Su pieza central son las <strong>firmas en cadena</strong>, en marcha desde el 8
            de agosto de 2024. Un grupo de nodos firma operaciones en nombre de tu cuenta de NEAR mediante{" "}
            <Termino slug="computacion-multiparte">computación multiparte</Termino>:{" "}
            <Anotacion tipo="underline" color="var(--lila)" retraso={300}>cada uno aporta un trozo de la firma y ninguno tiene la clave entera</Anotacion>.{" "}
            <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} animar={false}>Así, desde «lucia.near» puedes controlar una dirección de Bitcoin o de Ethereum.</Anotacion>
          </p>
          <p>
            Encima funcionan los <strong>NEAR Intents</strong>. Dices qué quieres, por ejemplo cambiar bitcoin por
            USDC en otra red, y unos intermediarios compiten por hacerlo. No eliges{" "}
            <Termino slug="bridge">puente</Termino> ni red. El 19 de diciembre de 2026 su explorador oficial sumaba
            45.229 millones de dólares movidos desde su lanzamiento, 5.164 millones solo en el último mes.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/near/explorador-near-intents.webp">
          El explorador oficial de NEAR Intents: 45.229 millones de dólares en total y 5.164 millones en 30 días. Los
          mayores cambios del día, de USDT de TRON a USDT y ETH de Ethereum.
        </GuiaCaptura>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <h3 className="gbc-sub">El giro hacia la IA</h3>
          <p>
            El proyecto habla de «IA propiedad del usuario». En diciembre de 2025 lanzó NEAR AI Cloud y un chat
            privado. Ejecutan modelos abiertos en chips capaces de cifrar los datos incluso mientras los procesan, para
            que ni quien opera la máquina vea lo que le preguntas.
          </p>
          <p>
            <SimboloEstudio tipo="exclamacion" color="coral" margen semilla={9} animar={false} />
            Una advertencia sobre todo esto.{" "}
            <Anotacion tipo="underline" color="var(--coral)" retraso={300}>Que los Intents muevan miles de millones no significa que el token NEAR gane valor con ello</Anotacion>: la
            mayor parte de ese dinero son otras monedas que cruzan de una red a otra. Las cifras de la IA las publica
            el propio proyecto y no las ha auditado nadie de fuera.
          </p>
        </div>
        <p className="gbc-fuente">
          Firmas en cadena: blog de NEAR, 8 de agosto de 2024. Intents: su explorador oficial, 19 de diciembre de 2026
          (DefiLlama da 43.632 millones en total). NEAR AI Cloud: anuncio de NEAR AI, diciembre de 2025.
        </p>
      </GuiaSeccion>

      {/* ── 8 ── */}
      <GuiaSeccion
        id="espana"
        n={8}
        color="menta"
        rotulo="Si vives en España"
        titulo="NEAR Protocol desde España: comprar NEAR y qué pide Hacienda"
        enUnaLinea="NEAR se compra con euros en Kraken, Bitvavo y Bit2Me; el staking es renta el día que llega y un cambio por Intents tributa como una venta."
      >
        <div className="gbc-body">
          <p>
            <strong>Comprar.</strong> El 19 de diciembre de 2026 tenían NEAR con euros Kraken, Bitvavo y Bit2Me, las
            tres con licencia europea. Bitvavo cobra 0,12 NEAR, unos 27 céntimos, por retirarlo a tu cartera.
          </p>
          <p>
            <strong>Hacienda.</strong>{" "}
            <Anotacion tipo="underline" color="var(--menta)" retraso={200}>Mientras tus NEAR solo estén en tu cuenta, no hay nada que declarar por ellos.</Anotacion> Las situaciones
            propias de NEAR Protocol se tratan así:
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Lo que haces</th><th>Lo que ve Hacienda</th></tr></thead>
            <tbody>
              <tr><td><strong>Cobras el staking</strong></td><td><Termino slug="rendimiento-del-capital-mobiliario">Rendimiento del capital mobiliario</Termino> el día que llega, por su valor en euros (consulta V1766-22). Llega con cada época: más de mil apuntes al año</td></tr>
              <tr><td><strong>Cambias NEAR por otra moneda con Intents</strong></td><td>Una <Termino slug="permuta">permuta</Termino>: tributa como una venta, aunque no veas euros ni elijas red</td></tr>
              <tr><td><strong>Vendes NEAR por euros</strong></td><td><Termino slug="ganancia-patrimonial">Ganancia o pérdida</Termino>, calculada con el método <Termino slug="fifo">FIFO</Termino></td></tr>
              <tr><td><strong>Queda bloqueado por almacenamiento</strong></td><td>Nada: no sale de tu cuenta ni lo cambias por nada</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">
          Mercados en euros: API de cada plataforma, 19 de diciembre de 2026. El método, los tramos y cómo presentarlo,
          en la guía de <Link href="/guias/fiscalidad-cripto-espana">fiscalidad de las criptomonedas en España</Link>.
        </p>
      </GuiaSeccion>

      {/* ── 9 ── */}
      <GuiaSeccion
        id="riesgos"
        n={9}
        color="coral"
        rotulo="Lo que puede salir mal"
        titulo="Los riesgos de NEAR Protocol"
        enUnaLinea="NEAR no tiene tope de monedas, sus reglas han cambiado tres veces en un año y vale un 88 % menos que en enero de 2022."
      >
        <div className="gbc-body">
          <Llave color="azul" semilla={9}>
          <ul>
            <li><strong>La emisión sin techo.</strong> <Anotacion tipo="underline" color="var(--coral)" retraso={200}>El protocolo no fija un número final de NEAR</Anotacion>: cada época crea monedas nuevas, y con las comisiones actuales la quema retira una fracción mínima de lo que entra.</li>
            <li><strong>Las reglas cambian.</strong> En un año se ha rebajado la inflación, se ha suprimido el reparto a los desarrolladores y se ha aprobado otra rebaja de la emisión. La de 2025 salió adelante aunque la primera votación de la comunidad no alcanzó el umbral, y hubo validadores que lo criticaron.</li>
            <li><strong>La competencia.</strong> Ethereum, Solana y decenas de redes buscan a los mismos usuarios y desarrolladores, y casi todas prometen lo mismo: rápida y barata.</li>
            <li><strong>Las piezas nuevas.</strong> Firmas en cadena, Intents y NEAR AI son recientes. <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} animar={false}>Un fallo en el grupo de nodos que firma por ti afectaría a fondos en otras redes.</Anotacion></li>
            <li><strong>Los nombres se imitan.</strong> Una cuenta legible facilita el engaño de los nombres parecidos y el <Termino slug="phishing">phishing</Termino>.</li>
            <li><strong>El precio.</strong> NEAR es una <Termino slug="altcoin">altcoin</Termino> con mucha <Termino slug="volatilidad">volatilidad</Termino>: el 19 de diciembre de 2026 estaba un 88 % por debajo de los 20,44 dólares de enero de 2022, y había perdido un 25 % en un mes.</li>
          </ul>
          </Llave>
        </div>
        <p className="gbc-fuente">Precio y máximo: CoinGecko, 19 de diciembre de 2026.</p>
        <DisclaimerRiesgo variante="general" />
      </GuiaSeccion>

      {/* ── 10 ── */}
      <GuiaSeccion
        id="preguntas"
        n={10}
        color="cielo"
        rotulo="Dudas sueltas"
        titulo="Preguntas frecuentes sobre NEAR Protocol"
      >
        <div className="gbc-body near-preguntas">
          <h3>¿NEAR y NEAR Protocol son lo mismo?</h3>
          <p>
            NEAR Protocol es la red; NEAR, su moneda. Paga las comisiones, respalda los datos que guardas y se usa para
            el staking.
          </p>
          <h3>¿Cuántos NEAR hay?</h3>
          <p>
            1.314,8 millones el 19 de diciembre de 2026, y no hay un número máximo. La red crea hasta un 2,5 % nuevo
            al año, que bajará hacia el 1,6 % cuando se active HSP-029.
          </p>
          <h3>¿Cuánto tarda en salir del staking?</h3>
          <p>
            Cuatro épocas: entre unas 30 y unas 38 horas al ritmo de diciembre de 2026. Durante ese tiempo no cobras
            ni puedes mover esas monedas.
          </p>
          <h3>¿Por qué no puedo enviar todo mi saldo?</h3>
          <p>
            Porque una parte respalda los datos que ocupa tu cuenta: 1 NEAR por cada 100.000 bytes. Si borras datos o
            te das de baja de un token, se libera.
          </p>
          <h3>¿Qué es NEAR Intents?</h3>
          <p>
            Un sistema en el que dices qué cambio quieres y unos intermediarios compiten por hacerlo, entre redes
            distintas y sin que elijas puente. Para Hacienda, cada cambio es una permuta.
          </p>
          <h3>¿Sigue existiendo el 30 % para los desarrolladores?</h3>
          <p>
            No. Desde la versión 2.14, de octubre de 2026, toda la comisión se quema.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── Anuncio final ── */}
      <GuiaAnuncio producto="cursos" estado={d.estado} />

      {/* ── QUIZ ── */}
      <section id="quiz" className="gbc-section">
        <div className="gbc-gc">
          <h2 className="sr-only">Comprueba lo que sabes de NEAR Protocol</h2>
          {d.isRegistered ? <GuideNearQuiz /> : <GuideQuizCuenta slug={SLUG} />}
        </div>
      </section>

      <GuiaFinal slug={SLUG}>
        <GuideInteractions {...d.interacciones} />
      </GuiaFinal>

      <Footer />
    </div>
  );
}
