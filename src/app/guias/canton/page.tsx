import type { Metadata } from "next";
import { CalendarClock, Eye } from "lucide-react";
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
import SimboloEstudio from "@/components/cuaderno/SimboloEstudio";
import { datosDeGuia } from "@/lib/guiaDatos";
import GuideCantonEmision from "./GuideCantonEmision";
import GuideCantonQuiz from "./GuideCantonQuiz";
import "./canton.css";

/**
 * Guía «Qué es Canton Network» (14-11-2026; revisada a fondo el 20-12-2026).
 * Consulta objetivo: «qué es canton network».
 *
 * Lo que tiene y las demás en español no: quién ve qué en una operación (y la
 * paradoja de que Canton Coin sea pública en una red privada), el repo
 * explicado con números, la curva de emisión oficial con un simulador de
 * dilución, lo que puede y no puede hacer un particular desde España y cómo lo
 * trata Hacienda.
 *
 * Al revisar: precio, capitalización, puesto y volumen (CoinGecko), precio
 * CC/EUR en Kraken, oferta circulante (también en GuideCantonEmision),
 * estado de JPM Coin en Canton y del servicio de tokenización de DTCC, y las
 * tres capturas (src/lib/capturas.json). Datos y fuentes:
 * informes/guia-canton-hoja-de-datos.md.
 */
export const metadata: Metadata = {
  alternates: { canonical: "/guias/canton" },
  title: "Qué es Canton Network (CC) y cómo funciona",
  description:
    "Qué es Canton Network: la red de bancos donde cada parte solo ve sus contratos, cómo se emite Canton Coin (CC) sin preventa y qué puedes hacer desde España.",
  openGraph: {
    title: "Qué es Canton Network (CC): la blockchain de los bancos, explicada",
    description:
      "Privacidad entre partes, Daml, el Global Synchronizer, quién la usa, cómo se emite Canton Coin y sus riesgos. Con simulador de emisión y quiz.",
    type: "article",
  },
};

const SLUG = "canton";

const SECCIONES = [
  { id: "que-es", label: "Qué es" },
  { id: "privacidad", label: "Quién ve qué" },
  { id: "synchronizer", label: "Global Synchronizer" },
  { id: "quien-la-usa", label: "Quién la usa" },
  { id: "ethereum", label: "Frente a Ethereum" },
  { id: "canton-coin", label: "Canton Coin" },
  { id: "desde-espana", label: "Desde España" },
  { id: "riesgos", label: "Riesgos" },
  { id: "preguntas", label: "Preguntas" },
  { id: "quiz", label: "Quiz" },
];

const VISIBILIDAD: { quien: string; ve: string; noVe: string }[] = [
  { quien: "El banco que presta", ve: "El contrato entero: importe, tipo, plazo y garantía", noVe: "Las demás operaciones de la gestora" },
  { quien: "La gestora que recibe el dinero", ve: "El mismo contrato, y sus propias posiciones", noVe: "Con quién más opera el banco" },
  { quien: "El custodio de los bonos", ve: "Solo la parte que le toca: mover la garantía", noVe: "El tipo de interés pactado" },
  { quien: "El Global Synchronizer", ve: "Que hay mensajes cifrados que ordenar y confirmar", noVe: "Nada del contenido" },
  { quien: "Cualquier otro participante", ve: "Nada", noVe: "Ni siquiera que la operación existe" },
];

const HITOS: { cuando: string; que: string }[] = [
  { cuando: "9 de mayo de 2023", que: "Digital Asset presenta Canton Network con bancos, infraestructuras de mercado y firmas de trading" },
  { cuando: "1 de julio de 2024", que: "Arrancan el Global Synchronizer y Canton Coin, con el voto a favor de los super validadores" },
  { cuando: "19 de marzo de 2025", que: "Goldman Sachs, HKFMI y Moody's se suman a la fundación que gobierna el Global Synchronizer" },
  { cuando: "Agosto de 2025", que: "La plataforma de repos de Broadridge sobre Canton procesa unos 280.000 millones de dólares al día de media" },
  { cuando: "7 de enero de 2026", que: "JPMorgan anuncia que llevará a Canton JPM Coin, su versión digital de los depósitos en dólares, por fases durante 2026" },
  { cuando: "28 de octubre de 2026", que: "DTCC abre su servicio de tokenización de valores, conectado a Canton y a una red propia" },
  { cuando: "19 de diciembre de 2026", que: "La red principal activa las firmas poscuánticas ML-DSA, resistentes a los ordenadores cuánticos" },
];

const CURVA: { fase: string; ritmo: string; apps: string; validadores: string; sv: string }[] = [
  { fase: "Jul. 2024 – ene. 2025", ritmo: "40.000 M", apps: "15 %", validadores: "5 %", sv: "80 %" },
  { fase: "Ene. 2025 – ene. 2026", ritmo: "20.000 M", apps: "40 %", validadores: "12 %", sv: "48 %" },
  { fase: "Ene. 2026 – jul. 2029", ritmo: "10.000 M", apps: "62 %", validadores: "18 %", sv: "20 %" },
  { fase: "Jul. 2029 – jul. 2034", ritmo: "5.000 M", apps: "69 %", validadores: "21 %", sv: "10 %" },
  { fase: "Desde jul. 2034", ritmo: "2.500 M", apps: "75 %", validadores: "20 %", sv: "5 %" },
];

export default async function CantonPage() {
  const d = await datosDeGuia(SLUG);

  return (
    <div className="gbc-wrap">
      <GuideBreadcrumbJsonLd slug={SLUG} />
      <SiteNav {...d.nav} />

      <GuiaIndice slug={SLUG} secciones={SECCIONES} />

      <header className="gbc-hero">
        <h1 className="gbc-hero-title">
          Qué es Canton Network (CC)<br />
          <span className="gbc-hero-gold">la blockchain que usan los bancos</span>
        </h1>
        <p className="gbc-respuesta">
          <SimboloEstudio tipo="estrella" margen className="gbc-respuesta-estrella" retraso={200} />
          <strong><Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>Canton Network es una blockchain pensada para bancos y gestoras, en la que cada participante
          solo ve los contratos en los que interviene.</Anotacion></strong> Sus instituciones la usan para mover bonos
          tokenizados, préstamos con garantía y dinero bancario. Su moneda, Canton Coin (CC), paga el uso de la
          red y <Anotacion tipo="underline" color="var(--azul)" grosor={2} retraso={1300}>se crea como recompensa a quien la mantiene</Anotacion>, sin preventa. Puedes comprarla en algunos
          exchanges, pero no te da acceso a lo que hacen los bancos dentro.
        </p>
        <p className="gbc-revisado">Revisada el <strong>20 de diciembre de 2026</strong> · Datos de mercado: CoinGecko y Kraken, misma fecha</p>
      </header>

      {/* ── 1 ── */}
      <GuiaSeccion
        id="que-es"
        n={1}
        color="cielo"
        rotulo="Lo básico"
        titulo="Qué es Canton Network, en pocas palabras"
        enUnaLinea="Canton Network es una red de capa 1 hecha para que bancos y gestoras compartan operaciones sin enseñárselas al resto."
      >
        <div className="gbc-body">
          <p>
            Canton Network es una <Termino slug="capa-1">red de capa 1</Termino>: una{" "}
            <Termino slug="blockchain">blockchain</Termino> con sus propias reglas y su propia moneda. La
            diferencia está en para quién se hizo. <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={200}>No nació para que cualquiera mueva criptomonedas, sino para
            que un banco, una gestora y un custodio compartan operaciones sin enseñárselas al resto.</Anotacion>
          </p>
          <p>
            En <Termino slug="bitcoin">Bitcoin</Termino> o en Ethereum todos los{" "}
            <Termino slug="nodo">nodos</Termino> guardan una copia de todo. Para un banco eso es
            inaceptable: sus clientes, sus precios y sus posiciones serían públicos. Canton resuelve
            ese problema al revés. <Anotacion tipo="underline" color="var(--azul)" grosor={2} retraso={300}>Cada participante guarda solo sus contratos</Anotacion>, y la red se limita a garantizar
            que todos los implicados ven la misma versión.
          </p>
          <p>
            La desarrolló Digital Asset, una empresa de Nueva York fundada en 2015, que la presentó en mayo de
            2023. Desde el 1 de julio de 2024 funciona su capa común, el Global Synchronizer, junto con su
            moneda nativa, Canton Coin, con el símbolo <strong>CC</strong>.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Canton Coin en cifras</th><th>20 de diciembre de 2026</th></tr></thead>
            <tbody>
              <tr><td><strong>Precio de 1 CC</strong></td><td>0,074 euros (0,079 dólares)</td></tr>
              <tr><td><strong><Termino slug="market-cap">Capitalización</Termino></strong></td><td>Unos 2.980 millones de euros, puesto 25</td></tr>
              <tr><td><strong><Termino slug="ath">Máximo histórico</Termino></strong></td><td>0,194 dólares, el 3 de febrero de 2026: hoy está <Anotacion tipo="circle" relleno={[4, 8]} junta retraso={300}>un 59 %</Anotacion> por debajo</td></tr>
              <tr><td><strong>CC en circulación</strong></td><td>Unos 40.250 millones, sin tope total</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">Precio, capitalización, puesto, máximo y oferta: CoinGecko, 20 de diciembre de 2026.</p>
      </GuiaSeccion>

      {/* ── 2 ── */}
      <GuiaSeccion
        id="privacidad"
        n={2}
        color="lila"
        rotulo="Cómo funciona"
        titulo="Cómo funciona Canton: cada participante solo ve sus contratos"
        enUnaLinea="Cada contrato de Canton dice quién puede verlo, y la red reparte a cada parte solo su trozo de la operación."
      >
        <div className="gbc-body">
          <p>
            Los contratos de Canton se escriben en <Termino slug="daml">Daml</Termino>, un lenguaje de{" "}
            <Termino slug="smart-contract">contratos inteligentes</Termino> creado por Digital Asset. Su rasgo
            principal es que cada contrato declara quién lo firma, quién puede ejecutarlo y quién puede verlo.{" "}
            <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={200}>La privacidad no se añade después: va escrita en el propio contrato.</Anotacion>
          </p>
          <p>
            Cuando se ejecuta una operación, la red la parte en «vistas». Cada parte recibe solo la suya. Lo
            ves mejor con un ejemplo: un banco presta 10 millones de euros a una gestora durante una noche, y
            la gestora entrega bonos como garantía a través de un custodio.
          </p>
        </div>
        <PanelDatos
          color="lila"
          icono={<Eye size={20} strokeWidth={2.6} />}
          rotulo="Un préstamo de una noche"
          titulo="Quién ve qué en la misma operación"
        >
          <ul className="cc-lista gbc-pasteles">
            {VISIBILIDAD.map((v) => (
              <li key={v.quien}>
                <strong>{v.quien}</strong>
                <p>Ve: {v.ve}<small>No ve: {v.noVe}</small></p>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <p className="gbc-fuente">
          Ejemplo propio. El reparto de lo que ve cada uno sigue la documentación técnica de Canton
          («What is Canton»), consultada el 20 de diciembre de 2026.
        </p>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Lo importante es la última fila. En una blockchain pública, hasta quien no participa ve que algo
            ha ocurrido. <Anotacion tipo="underline" color="var(--lila)" grosor={2} retraso={200}>En Canton, quien no está en el contrato no recibe nada</Anotacion>, y el nodo de cada institución
            guarda solo lo suyo.
          </p>
        </div>
        <Postit color="amarillo" giro={-1.5}>
          <SimboloEstudio tipo="nb" color="naranja" className="postit-esquina" retraso={400} />
          <div className="postit-titulo">La paradoja: Canton Coin es pública</div>
          <div className="postit-cuerpo">
            <p>
              En una red construida para ocultar, su moneda no se oculta. El libro blanco de Canton Coin dice
              expresamente que <Anotacion tipo="underline" color="var(--lila)" grosor={2} animar={false}>las posiciones y transferencias de CC son visibles</Anotacion>. Lo hicieron a propósito:
              así cualquiera puede medir cuánto se usa cada aplicación. Las operaciones privadas pueden ir en
              la misma transacción que un pago en CC, y siguen siendo privadas.
            </p>
          </div>
        </Postit>
      </GuiaSeccion>

      {/* ── 3 ── */}
      <GuiaSeccion
        id="synchronizer"
        n={3}
        color="amarillo"
        rotulo="La capa común"
        titulo="Qué es el Global Synchronizer y quién gobierna Canton Network"
        enUnaLinea="El Global Synchronizer ordena las operaciones sin leerlas, y lo gobiernan por votación unas decenas de super validadores."
      >
        <div className="gbc-body">
          <p>
            Si cada uno guarda solo lo suyo, alguien tiene que poner orden. Esa pieza es el sincronizador. No
            guarda contratos: recibe mensajes cifrados, los ordena y confirma que todas las partes han dado su
            visto bueno. Así una operación entre tres entidades <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} animar={false}>se cierra de golpe para las tres, o no se
            cierra</Anotacion>.
          </p>
          <p>
            El Global Synchronizer es el sincronizador público y compartido de la red. Lo operan los{" "}
            <strong><Anotacion tipo="underline" color="var(--azul)" grosor={2} retraso={200}>super validadores</Anotacion></strong>: organizaciones que funcionan como{" "}
            <Termino slug="validador">validadores</Termino> y, además, mantienen esta capa común. Deciden por
            mayorías de unos dos tercios. Con ese voto fijan casi todo: quién entra como super validador, las
            comisiones y hasta la curva de emisión de la moneda.
          </p>
          <p>
            Por encima hay una fundación sin ánimo de lucro, la Canton Foundation (antes Global Synchronizer
            Foundation), constituida en Delaware el 24 de junio de 2024 y apoyada por la Linux Foundation.
            Coordina la <Termino slug="gobernanza">gobernanza</Termino>, pero vota como un super validador
            más. El desarrollo técnico sigue en manos de Digital Asset y de otros colaboradores, según el
            documento oficial de Canton Coin.
          </p>
          <p>
            Esa gobernanza acaba de mostrar cómo funciona. La fundación anunció el 8 de diciembre de 2026 una
            actualización extraordinaria de la red, y <Anotacion tipo="underline" color="var(--menta)" retraso={200}>el 19 de diciembre la red principal activó las firmas ML-DSA</Anotacion>,
            una forma de <Termino slug="criptografia-poscuantica">criptografía poscuántica</Termino> pensada
            para resistir a los ordenadores cuánticos. Se decidió y se ejecutó en once días.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/canton/fundacion-firma-poscuantica.webp">
          El aviso de la Canton Foundation: firmas poscuánticas en la red principal el 19 de diciembre de 2026, y
          protección completa prevista para julio de 2027. Un cambio así lo aprueban los super validadores, no los
          que tienen CC.
        </GuiaCaptura>
        <div className="gbc-body">
          <p>
            Un detalle que la separa de Ethereum: <Anotacion tipo="underline" color="var(--coral)" retraso={200}>no cualquiera conecta un validador a la red principal</Anotacion>.
            Necesitas que un super validador te patrocine, que tu dirección IP entre en una lista autorizada y
            una aprobación previa. La documentación oficial habla de unas dos a cuatro semanas de trámite.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── Anuncio de media guía ── */}
      <GuiaAnuncio producto="cursos" variante="compacto" estado={d.estado} />

      {/* ── 4 ── */}
      <GuiaSeccion
        id="quien-la-usa"
        n={4}
        color="menta"
        rotulo="Para qué sirve"
        titulo="Quién usa Canton Network: bancos, gestoras y el mercado de repos"
        enUnaLinea="Bancos, gestoras y DTCC la usan para tokenizar bonos, depósitos y repos, casi siempre sin necesitar Canton Coin."
      >
        <div className="gbc-body">
          <p>
            El uso principal de Canton Network es la <Termino slug="tokenizacion">tokenización</Termino> de
            activos financieros: convertir un bono, un fondo o un depósito en un registro digital que se mueve
            en minutos y a cualquier hora. El caso con más volumen es el <Termino slug="repo">repo</Termino>.
          </p>
          <p>
            <Anotacion tipo="underline" color="var(--azul)" grosor={2} retraso={200}>Un repo es un préstamo a muy corto plazo con garantía.</Anotacion> Una gestora necesita 10 millones de euros
            para una noche. Entrega bonos del Estado por valor de algo más y recibe el dinero. Al día
            siguiente devuelve los 10 millones más un interés pequeño, por ejemplo 1.000 euros, y recupera sus
            bonos. Es la fontanería de los mercados: cada día se mueven así billones.
          </p>
          <p>
            Hacerlo en Canton tiene una ventaja concreta. <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} animar={false}>El dinero y la garantía cambian de manos en el mismo
            instante</Anotacion>, sin esperar a que dos sistemas distintos cuadren sus registros. Y ninguno de los
            competidores del banco ve a quién presta ni a qué tipo.
          </p>
        </div>
        <PanelDatos
          color="menta"
          icono={<CalendarClock size={20} strokeWidth={2.6} />}
          rotulo="De 2023 a hoy"
          titulo="Los hitos de Canton Network"
        >
          <ul className="cc-lista gbc-pasteles">
            {HITOS.map((h) => (
              <li key={h.cuando}>
                <strong>{h.cuando}</strong>
                <p>{h.que}</p>
              </li>
            ))}
          </ul>
        </PanelDatos>
        <p className="gbc-fuente">
          Fuentes: comunicados de Digital Asset (9-5-2023), Canton Network (1-7-2024), Linux Foundation (19-3-2025), Broadridge
          (10-9-2025, datos de agosto), Digital Asset y Kinexys by J.P. Morgan (7-1-2026), DTCC (28-10-2026) y Canton
          Foundation (8-12-2026).
        </p>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Lee esa lista con cuidado. Casi todo lo que hacen estas entidades ocurre en contratos privados
            entre ellas, y <Anotacion tipo="underline" color="var(--lila)" grosor={2} retraso={200}>casi nunca exige que tengan Canton Coin</Anotacion>. Que JPMorgan lleve su{" "}
            <Termino slug="token-de-deposito">token de depósito</Termino> a Canton dice mucho de la red. De
            la demanda de CC dice bastante menos.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/canton/theblock-jpm-coin-canton.webp">
          El titular de The Block del 7 de enero de 2026. JPMorgan lleva a Canton su JPM Coin, que ya funcionaba en
          Base. El anuncio habla de una integración por fases durante 2026, no de un lanzamiento cerrado.
        </GuiaCaptura>
        <div className="gbc-body">
          <p>
            Con DTCC pasa lo mismo. Es el depositario central de valores de Estados Unidos. En julio de 2026
            hizo sus primeras operaciones reales con valores tokenizados en dos redes, una de ellas Canton, y el
            28 de octubre abrió su servicio de tokenización con una veintena de entidades. Para Canton Network es
            un respaldo enorme; para quien tenga CC, <Anotacion tipo="underline" color="var(--menta)" animar={false}>un dato que no cambia cuántas monedas se crean</Anotacion>.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/canton/dtcc-tokenizacion.webp">
          El comunicado de DTCC del 15 de julio de 2026: valores custodiados en DTC convertidos en tokens y usados
          en operaciones reales, sobre su red privada y sobre Canton, como paso previo al servicio de octubre.
        </GuiaCaptura>
      </GuiaSeccion>

      {/* ── 5 ── */}
      <GuiaSeccion
        id="ethereum"
        n={5}
        color="cielo"
        rotulo="La comparación"
        titulo="En qué se diferencia Canton Network de Ethereum"
        enUnaLinea="Ethereum busca que cualquiera lo compruebe todo; Canton, que nadie vea lo que no le toca."
      >
        <div className="gbc-body">
          <p>
            Las dos son redes de capa 1 con contratos inteligentes, y ahí acaban casi todas las similitudes.{" "}
            <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={200}><Link href="/guias/ethereum">Ethereum</Link> busca que cualquiera pueda comprobarlo todo. Canton
            busca que nadie vea lo que no le toca.</Anotacion>
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th></th><th>Ethereum</th><th>Canton Network</th></tr></thead>
            <tbody>
              <tr><td><strong>Quién ve las operaciones</strong></td><td>Todo el mundo</td><td>Solo las partes de cada contrato</td></tr>
              <tr><td><strong>Qué guarda cada nodo</strong></td><td>La cadena entera</td><td>Solo los contratos de sus partes</td></tr>
              <tr><td><strong>Quién valida</strong></td><td>Cualquiera que deposite 32 ETH</td><td>Validadores aprobados; capa común en manos de super validadores</td></tr>
              <tr><td><strong>Lenguaje</strong></td><td>Solidity, sobre todo</td><td>Daml</td></tr>
              <tr><td><strong>Pagar el uso</strong></td><td>En ETH, obligatorio en cada operación</td><td>En CC o mediante un tercero que lo prepaga: <Anotacion tipo="underline" color="var(--lila)" grosor={2} animar={false}>la moneda es opcional</Anotacion></td></tr>
              <tr><td><strong>Usuarios típicos</strong></td><td>Particulares, <Termino slug="defi">DeFi</Termino>, <Termino slug="nft">NFT</Termino>, empresas</td><td>Bancos, gestoras, custodios, infraestructuras de mercado</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Por eso hay un debate abierto sobre si Canton es «una blockchain de verdad». Sus defensores dicen
            que es pública porque cualquier institución aprobada puede conectarse. Sus críticos responden que
            una red donde no puedes comprobar lo que hacen los demás pide confianza en quien la gobierna. <Anotacion tipo="underline" color="var(--menta)" retraso={200}>Las
            dos cosas son ciertas a la vez.</Anotacion>
          </p>
        </div>
      </GuiaSeccion>

      {/* ── 6 ── */}
      <GuiaSeccion
        id="canton-coin"
        n={6}
        color="lila"
        rotulo="La moneda"
        titulo="Canton Coin (CC): cómo se emite sin preventa"
        enUnaLinea="Toda CC nace como pago por mantener o usar la red; el techo actual es de 10.000 millones al año y no hay tope total."
      >
        <div className="gbc-body">
          <p>
            Canton Coin no se vendió a inversores antes de existir. El libro blanco que la Canton Foundation
            presentó bajo el reglamento europeo <Termino slug="mica">MiCA</Termino>, notificado el 9 de
            septiembre de 2025, lo dice sin rodeos: <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={200}>no hubo preventas ni reservas para fundadores</Anotacion>. <Anotacion tipo="underline" color="var(--lila)" grosor={2} retraso={800}>Toda CC en
            circulación se ha acuñado a cambio de prestar un servicio a la red.</Anotacion>
          </p>
          <p>
            El mecanismo se llama equilibrio de quema y acuñación. Quien usa la red paga el tráfico con CC, y
            esas monedas se destruyen: es una <Termino slug="quema-de-tokens">quema de tokens</Termino>. A la
            vez, cada diez minutos se acuñan monedas nuevas para super validadores, validadores y aplicaciones,
            en proporción a lo que han aportado. Si se quema más de lo que se crea, la{" "}
            <Termino slug="oferta-circulante">oferta</Termino> baja; si no, sube.
          </p>
          <p>
            Lo que se puede crear tiene un techo, y está escrito. En los diez primeros años, como máximo
            100.000 millones de CC. Después, 2.500 millones al año para siempre. <Anotacion tipo="circle" junta retraso={200}>No hay tope total.</Anotacion>
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Fase</th><th>Máximo al año</th><th>Aplicaciones</th><th>Validadores</th><th>Super validadores</th></tr></thead>
            <tbody>
              {CURVA.map((c) => (
                <tr key={c.fase}><td><strong>{c.fase}</strong></td><td>{c.ritmo}</td><td>{c.apps}</td><td>{c.validadores}</td><td>{c.sv}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">
          Fuente: libro blanco MiCA de Canton Coin (Canton Foundation, 9-9-2025), tabla «Canton Coin Minting
          Curve». Fechas calculadas desde el arranque del 1 de julio de 2024. El reparto ya se ha retocado por
          votación: desde la propuesta CIP-0082, un 5 % de cada ronda va a un fondo de desarrollo que gestiona
          la fundación (documentación de Canton, consultada el 20-12-2026).
        </p>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            A 20 de diciembre de 2026 circulan unos 40.250 millones de CC, según CoinGecko. Estás en la fase de
            10.000 millones al año, que dura hasta julio de 2029. Haz la cuenta: si hasta entonces se acuñara el
            máximo y no se quemara nada, saldrían unos 25.300 millones de CC nuevos. <Anotacion tipo="underline" color="var(--coral)" animar={false}>Sería un 63 % más de oferta</Anotacion>, y
            quien tenga hoy 1.000 CC tendría una porción de la red un 39 % menor.
          </p>
          <p>
            La realidad va, por ahora, muy por debajo de ese techo. Entre el 14 de noviembre y el 20 de diciembre
            la oferta que publica CoinGecko pasó de 40.050 a 40.250 millones: unos 200 millones en 36 días.{" "}
            <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={200}>A ese ritmo serían unos 2.000 millones al año, una quinta parte del máximo.</Anotacion> Prueba
            otros plazos y otros niveles de quema:
          </p>
        </div>

        <Practica titulo="¿Cuánto puede crecer la oferta de Canton Coin?">
          <GuideCantonEmision />
        </Practica>

        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            Fíjate también en la primera fila de la tabla. Durante el primer medio año, el 80 % de lo acuñable
            fue para los super validadores, que al arrancar eran un grupo reducido de empresas e instituciones.
            Ahora es el 20 %, y bajando. <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={200}>No hubo preventa, pero el reparto inicial tampoco fue para el público.</Anotacion>
          </p>
        </div>
      </GuiaSeccion>

      {/* ── 7 ── */}
      <GuiaSeccion
        id="desde-espana"
        n={7}
        color="amarillo"
        rotulo="Desde España"
        titulo="¿Se puede comprar Canton Coin en España? Lo que puedes hacer y lo que no"
        enUnaLinea="Puedes comprar CC en euros en Kraken, pero no entrar en los bonos ni en los repos de los bancos."
      >
        <div className="gbc-body">
          <p>
            <Anotacion tipo="underline" color="var(--menta)" retraso={200}>Sí, puedes comprar CC.</Anotacion> Según su libro blanco MiCA, la Canton Foundation pidió su admisión a
            negociación en la UE empezando por Kraken, a través de su sociedad irlandesa, y España figura entre
            los países de destino. El 20 de diciembre de 2026 Kraken tenía par directo con el euro, CC/EUR, a
            0,0737 euros. También cotiza en Bybit, OKX, KuCoin y Gate, entre otros, según CoinGecko.
          </p>
          <p>
            Ese documento lleva una advertencia que debes leer: <Anotacion tipo="underline" color="var(--coral)" retraso={500}>ninguna autoridad europea lo ha aprobado</Anotacion>. MiCA
            exige publicarlo, no que un supervisor dé por buena la moneda. Comprueba además que el{" "}
            <Termino slug="exchange">exchange</Termino> que uses está autorizado en la UE: ESMA mantiene el
            registro público de proveedores autorizados bajo MiCA.
          </p>
        </div>
        <div className="cc-puedes">
          <div className="cc-puedes-col cc-puedes-col--si">
            <SimboloEstudio tipo="check" color="menta" className="cc-puedes-simbolo" semilla={4} retraso={200} />
            <p className="cc-puedes-titulo">Lo que sí puedes hacer</p>
            <ul>
              <li>Comprar y vender CC en un exchange, como cualquier otra criptomoneda.</li>
              <li>Guardarla en una <Termino slug="wallet">cartera</Termino> de la red, a través de un validador de un tercero.</li>
              <li>Ver sus movimientos: las transferencias de CC son públicas.</li>
              <li>Leer el código de Daml y de la red, que es abierto.</li>
            </ul>
          </div>
          <div className="cc-puedes-col cc-puedes-col--no">
            <SimboloEstudio tipo="exclamacion" color="coral" className="cc-puedes-simbolo" semilla={6} animar={false} />
            <p className="cc-puedes-titulo">Lo que no</p>
            <ul>
              <li>Comprar los bonos tokenizados ni entrar en los repos de los bancos: son contratos privados entre instituciones.</li>
              <li>Montar un validador en la red principal sin patrocinio y aprobación.</li>
              <li>Esperar que el éxito de esos bancos llegue al precio de CC: no hay un vínculo directo.</li>
            </ul>
          </div>
        </div>
        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            Con Hacienda, CC funciona como cualquier criptomoneda. Si la vendes por euros, o la cambias por
            otra criptomoneda o por una <Termino slug="stablecoin">stablecoin</Termino>, la diferencia entre
            lo que te costó y lo que vale en ese momento <Anotacion tipo="underline" color="var(--lila)" grosor={2} retraso={200}>es una ganancia o pérdida patrimonial</Anotacion>. Va a la base
            del ahorro de tu renta, aunque nunca hayas tocado euros.
          </p>
          <p>
            Dos detalles más. Desde el 1 de enero de 2026, los exchanges de la UE recogen tus operaciones para
            comunicárselas a Hacienda, por la directiva DAC8; el primer envío llega en 2027. Y si a 31 de
            diciembre tienes más de 50.000 euros en criptomonedas custodiadas en el extranjero, hay que presentar
            el modelo 721. El método de cálculo, con ejemplos, está en la guía de{" "}
            <Link href="/guias/fiscalidad-cripto-espana">fiscalidad de las criptomonedas en España</Link>.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── 8 ── */}
      <GuiaSeccion
        id="riesgos"
        n={8}
        color="coral"
        rotulo="Lo que puede salir mal"
        titulo="Los riesgos de Canton Coin para un inversor particular"
        enUnaLinea="El riesgo principal es que la red triunfe sin que la moneda lo haga: CC es opcional para los bancos."
      >
        <div className="gbc-body">
          <ul>
            <li><strong><Anotacion tipo="underline" color="var(--coral)" retraso={200}>La red puede crecer sin que CC lo haga.</Anotacion></strong> Las instituciones pueden pagar el tráfico mediante un tercero, y sus activos no son CC. <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} animar={false}>El propio diseño llama a la moneda «opcional».</Anotacion></li>
            <li><strong>La oferta puede crecer mucho.</strong> Hasta 10.000 millones de CC al año ahora, sin tope total. Hoy crece mucho menos, pero el techo está ahí, y si la quema no acompaña cada moneda vale una parte menor de la red.</li>
            <li><strong>Concentración del poder.</strong> Unas decenas de super validadores, casi todos grandes instituciones, pueden cambiar por votación las comisiones y la curva de emisión. No tienes voto.</li>
            <li><strong>Dependencia de Digital Asset.</strong> Es la empresa que creó la red y sigue desarrollando el protocolo. Sus problemas o sus decisiones serían los de Canton.</li>
            <li><strong><Termino slug="liquidez">Liquidez</Termino> escasa para su tamaño.</strong> El 20 de diciembre de 2026 se negociaron unos 5,3 millones de euros en 24 horas, un 0,18 % de su capitalización. En una caída fuerte, vender sin mover el precio puede costar.</li>
            <li><strong>Pequeñas tasas por guardarla en la red.</strong> Cada posición de CC en una cartera de Canton paga una tasa fija con el tiempo, y las posiciones diminutas pueden acabar caducadas.</li>
            <li><strong>El precio.</strong> Su <Termino slug="volatilidad">volatilidad</Termino> es la de cualquier criptomoneda. Marcó su máximo, 0,194 dólares, el 3 de febrero de 2026; el 20 de diciembre cotizaba un 59 % por debajo, según CoinGecko.</li>
          </ul>
        </div>
        <DisclaimerRiesgo variante="general" />
      </GuiaSeccion>

      {/* ── 9 ── */}
      <GuiaSeccion
        id="preguntas"
        n={9}
        color="menta"
        rotulo="Dudas sueltas"
        titulo="Preguntas frecuentes sobre Canton Network"
      >
        <div className="gbc-body cc-preguntas">
          <h3>¿Canton Network y Canton Coin son lo mismo?</h3>
          <p>No. Canton Network es la red; Canton Coin (CC), su moneda. Paga el uso de la red y recompensa a quien la mantiene, pero las instituciones pueden usar la red sin tenerla.</p>
          <h3>¿Canton Network es una blockchain pública o privada?</h3>
          <p>Las dos cosas a la vez. Cualquier institución aprobada puede conectarse, pero cada contrato solo lo ven sus partes. Las transferencias de CC, en cambio, son públicas.</p>
          <h3>¿Cuántos CC hay y cuántos habrá?</h3>
          <p>Unos 40.250 millones el 20 de diciembre de 2026. No hay tope total: hasta julio de 2029 se pueden acuñar como máximo 10.000 millones al año, y desde 2034, 2.500 millones al año para siempre.</p>
          <h3>¿Dónde compro Canton Coin en euros?</h3>
          <p>Kraken tiene par CC/EUR. Antes de comprar, comprueba que el exchange está autorizado bajo MiCA en el registro de ESMA.</p>
          <h3>¿Comprar CC me deja invertir en los bonos tokenizados de los bancos?</h3>
          <p>No. Esos activos viven en contratos privados entre instituciones. Tener CC no te da acceso a ellos ni una parte de sus beneficios.</p>
          <h3>¿Quién controla Canton Network?</h3>
          <p>Los super validadores, por mayorías de unos dos tercios, coordinados por la Canton Foundation. Digital Asset sigue desarrollando el protocolo.</p>
        </div>
      </GuiaSeccion>

      {/* ── Anuncio final ── */}
      <GuiaAnuncio producto="portfolio" estado={d.estado} />

      {/* ── QUIZ ── */}
      <section id="quiz" className="gbc-section">
        <div className="gbc-gc">
          <h2 className="sr-only">Comprueba lo que sabes de Canton Network</h2>
          {d.isRegistered ? <GuideCantonQuiz /> : <GuideQuizCuenta slug={SLUG} />}
        </div>
      </section>

      <GuiaFinal slug={SLUG}>
        <GuideInteractions {...d.interacciones} />
      </GuiaFinal>

      <Footer />
    </div>
  );
}
