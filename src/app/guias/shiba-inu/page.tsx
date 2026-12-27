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
import GuideShibaInuCuenta from "./GuideShibaInuCuenta";
import GuideShibaInuQuiz from "./GuideShibaInuQuiz";
import "./shiba-inu.css";

/**
 * Guía «Qué es Shiba Inu Coin» (27-12-2026). Consulta objetivo: «qué es shiba
 * inu coin». «Shiba inu» a secas es la raza de perro: no se persigue.
 *
 * Lo que tiene y las demás no: la quema leída en el contrato año por año y
 * puesta en euros, las tres transferencias de Vitalik Buterin en mayo de 2021
 * (quemó el 81 % de lo que tenía, no el 90 %), un día entero de Shibarium
 * contado bloque a bloque, lo que sigue sin devolverse del ataque de 2025 y la
 * cuenta del céntimo sin pronóstico.
 *
 * LO QUE CADUCA, y de dónde sale cada cifra (todo leído el 27-12-2026; el
 * detalle, en informes/guia-shiba-inu-hoja-de-datos.md):
 *  · Precio, puesto, capitalización, oferta y máximos de SHIB, BONE y TREAT:
 *    CoinGecko, en euros.
 *  · Quema, envíos de Vitalik y saldos: lectura propia de Ethereum. Etiquetas de
 *    las direcciones: CoinCodex (30-10-2026).
 *  · Operaciones de Shibarium: lectura propia, los 16.384 bloques del
 *    26-12-2026. Dinero depositado y ShibaSwap: DefiLlama.
 *  · Ataque: DefiLlama y el mensaje oficial del 17-9-2025. SOU: docs.shib.io.
 *    K9 Finance: su aviso de cierre.
 *  · Silencios del equipo y suministro de LEASH de 2025: prensa.
 *  · Mercados y retiradas: Kraken, Bitvavo y Bit2Me.
 * Al revisarla se cambian también las constantes de GuideShibaInuCuenta y el
 * quiz.
 */
export const metadata = metadatosGuia("shiba-inu", {
  alternates: { canonical: "/guias/shiba-inu" },
  title: "Qué es Shiba Inu Coin (SHIB) y cuánto se quema",
  description:
    "Qué es Shiba Inu Coin (SHIB), quién lo creó y para qué sirve: cuánto se quema de verdad, qué pasó con Shibarium y qué haría falta para llegar a 1 céntimo.",
  openGraph: {
    title: "Qué es Shiba Inu Coin (SHIB): la quema y el céntimo, con cuentas",
    description:
      "Lo que se quema al año en euros, el regalo a Vitalik Buterin, el ataque a Shibarium y la cuenta de 1 céntimo. Con calculadora y quiz.",
    type: "article",
  },
});

const SLUG = "shiba-inu";

const SECCIONES = [
  { id: "que-es", label: "Qué es" },
  { id: "funciona", label: "Cómo funciona" },
  { id: "usos", label: "Para qué se usa" },
  { id: "quema", label: "La quema" },
  { id: "un-centimo", label: "¿Llegará a 1 céntimo?" },
  { id: "ataque", label: "El ataque" },
  { id: "quien", label: "Quién manda" },
  { id: "espana", label: "Desde España" },
  { id: "riesgos", label: "Riesgos" },
  { id: "preguntas", label: "Preguntas" },
  { id: "quiz", label: "Quiz" },
];

/** SHIB quemados cada año, en miles de millones. Saldos del contrato a 1 de enero. `ancho`: cifra / 83,35 × 100. */
const QUEMA = [
  { nombre: "2022", cifra: "83.351 M", ancho: 100 },
  { nombre: "2023", cifra: "71.983 M", ancho: 86.4 },
  { nombre: "2024", cifra: "35.637 M", ancho: 42.8 },
  { nombre: "2025", cifra: "7.960 M", ancho: 9.5 },
  { nombre: "2026", nota: "hasta el 27 de diciembre", cifra: "5.263 M", ancho: 6.3 },
];

/** Saldos leídos en Ethereum, sobre los 589,50 billones que existen. Etiquetas: CoinCodex. */
const REPARTO = [
  { nombre: "Upbit", nota: "1 dirección", cifra: "10,9 %", ancho: 10.87 },
  { nombre: "Robinhood", nota: "2 direcciones", cifra: "9,7 %", ancho: 9.66 },
  { nombre: "Binance", nota: "3 direcciones", cifra: "8,6 %", ancho: 8.55 },
  { nombre: "Crypto.com", nota: "1 dirección", cifra: "4,6 %", ancho: 4.58 },
  { nombre: "Bithumb y OKX", nota: "2 direcciones", cifra: "4,1 %", ancho: 4.12 },
];

function Barras({ filas }: { filas: { nombre: string; nota?: string; cifra: string; ancho: number }[] }) {
  return (
    <ul className="shib-barras gbc-pasteles">
      {filas.map((f) => (
        <li key={f.nombre}>
          <span className="shib-barra-nombre">{f.nombre}{f.nota && <small>{f.nota}</small>}</span>
          <span className="shib-barra" aria-hidden="true"><i style={{ width: `${f.ancho}%` }} /></span>
          <strong>{f.cifra}</strong>
        </li>
      ))}
    </ul>
  );
}

export default async function ShibaInuPage() {
  const d = await datosDeGuia(SLUG);

  return (
    <div className="gbc-wrap">
      <GuideBreadcrumbJsonLd slug={SLUG} />
      <SiteNav {...d.nav} />

      <header className="gbc-hero">
        <h1 className="gbc-hero-title">
          Qué es Shiba Inu Coin (SHIB)<br />
          <span className="gbc-hero-gold">y cuánto se quema de verdad</span>
        </h1>
        <p className="gbc-respuesta">
          <strong>Shiba Inu Coin (SHIB) es una memecoin con imagen de perro que vive en Ethereum desde 2020.</strong>{" "}
          No tiene red propia ni empresa que la respalde, y no se crean más. Hay 589 billones, y por eso cada una vale
          tan poco. La quema que sale en los titulares apenas la reduce: en 2026 destruyó unos 15.700 euros.
        </p>
        <p className="gbc-revisado">Revisada el <strong>27 de diciembre de 2026</strong> · Quema y saldos leídos ese día en el contrato de SHIB</p>
      </header>

      <GuiaIndice slug={SLUG} secciones={SECCIONES} />

      {/* ── 1 ── */}
      <GuiaSeccion
        id="que-es"
        n={1}
        color="cielo"
        rotulo="Lo básico"
        titulo="Qué es Shiba Inu Coin y quién la creó"
        enUnaLinea="SHIB la lanzó en 2020 alguien que firmaba como Ryoshi; nadie sabe quién era, y desapareció al año siguiente."
      >
        <div className="gbc-body">
          <p>
            Shiba Inu Coin es una <Termino slug="memecoin">memecoin</Termino>: una moneda que nace de una broma y vale lo que la
            gente quiera pagar. Toma el nombre de la raza de perro que hizo famosa Dogecoin, y se presentó como su rival.
          </p>
          <p>
            Su contrato se creó el 31 de julio de 2020. Dos días después, una persona anónima, Ryoshi, explicó la idea en
            un texto: probar si una comunidad sin jefe podía sostener una moneda. Contó que un amigo hizo el contrato y
            repartió la cantidad en dos mitades:
          </p>
          <ul>
            <li><strong>Una mitad, a la venta.</strong> Fue a <Link href="/guias/uniswap">Uniswap</Link>, junto a 10 ETH, para que cualquiera pudiera comprar.</li>
            <li><strong>La otra mitad, a Vitalik Buterin,</strong> el creador de Ethereum, sin pedirle permiso. Más abajo verás qué hizo con ella.</li>
          </ul>
          <p>
            Ryoshi escribió que no era nadie importante y que un día se iría sin avisar. Lo cumplió. Su último texto es del 29
            de mayo de 2021, y un año después borró lo que había publicado. Decía no tener ningún SHIB; no hay forma de
            comprobarlo.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Shiba Inu Coin en cifras</th><th>27 de diciembre de 2026</th></tr></thead>
            <tbody>
              <tr><td><strong>Precio de 1 SHIB</strong></td><td>0,00000298 euros: con 1 euro compras unos 335.000</td></tr>
              <tr><td><strong><Termino slug="market-cap">Capitalización</Termino></strong></td><td>1.754 millones de euros, puesto 41</td></tr>
              <tr><td><strong><Termino slug="ath">Máximo histórico</Termino></strong></td><td>0,00007424 euros, el 27 de octubre de 2021: hoy está <strong>un 96 %</strong> por debajo</td></tr>
              <tr><td><strong>En el último año</strong></td><td>Ha perdido un 52,4 %</td></tr>
              <tr><td><strong>SHIB en circulación</strong></td><td>589,24 billones</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">Precio, capitalización y máximo: CoinGecko. Historia: los textos de Ryoshi, archivados por la comunidad.</p>
        <GuiaNota color="amarillo">
          <div className="gbc-nota-titulo">Qué es un billón aquí</div>
          <div className="gbc-nota-cuerpo">
            <p>
              Un billón es un millón de millones: un 1 con doce ceros. En inglés se dice «trillion». Si lees que hay «589
              trillones de SHIB», es una mala traducción.
            </p>
          </div>
        </GuiaNota>
      </GuiaSeccion>

      {/* ── 2 ── */}
      <GuiaSeccion
        id="funciona"
        n={2}
        color="lila"
        rotulo="Por dentro"
        titulo="Cómo funciona Shiba Inu Coin: un token de Ethereum"
        enUnaLinea="SHIB es un contrato muy sencillo de Ethereum: se puede enviar y destruir, pero nadie puede crear más ni cambiar las reglas."
      >
        <div className="gbc-body">
          <p>
            SHIB no tiene cadena propia. Es un <Termino slug="erc-20">token ERC-20</Termino>: una lista de saldos dentro de un{" "}
            <Termino slug="smart-contract">contrato inteligente</Termino> de <Link href="/guias/ethereum">Ethereum</Link>. Los
            ordenadores que protegen Ethereum protegen también esa lista.
          </p>
          <p>
            Leímos su código, que es público, y no tiene dueño. Se crearon mil billones de golpe y no
            existe una función para fabricar más. Tampoco hay forma de congelar tu saldo ni de cobrarte por vender.
            Es lo mejor que se puede decir de SHIB, y no es poco: muchas memecoins hacen trampas justo ahí.
          </p>
          <p>
            Como vive en Ethereum, moverlo se paga en ETH. Esa comisión es el <Termino slug="gas">gas</Termino>. Si solo
            tienes SHIB en tu <Termino slug="wallet">cartera</Termino>, no podrás enviarlo.
          </p>
          <h3 className="gbc-sub">SHIB, BONE, LEASH y TREAT: los cuatro tokens</h3>
          <p>
            Alrededor de SHIB el equipo fue lanzando otros tokens. Son monedas distintas, con precio propio. Tener SHIB no te da
            derecho a ellas.
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Token</th><th>Para qué es</th><th>Cómo le ha ido</th></tr></thead>
            <tbody>
              <tr><td><strong>SHIB</strong></td><td>La moneda principal</td><td>Un 96 % por debajo de su máximo</td></tr>
              <tr><td><strong>BONE</strong></td><td>Paga el gas de Shibarium y sirve para votar</td><td>De 13,11 euros en 2021 a 0,033: un 99,8 % menos</td></tr>
              <tr><td><strong>TREAT</strong></td><td>Premios y servicios del proyecto</td><td>Un 99,5 % por debajo de su máximo, de enero de 2025</td></tr>
              <tr><td><strong>LEASH</strong></td><td>Se vendía como el escaso: unos 107.600</td><td>El original no vale casi nada</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">Precios: CoinGecko, 27 de diciembre de 2026. Funciones: documentación de Shiba Inu.</p>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            LEASH enseña por qué importa el código. En agosto de 2025 su cantidad «fija» creció un 10 %, porque el
            contrato guardaba una forma de cambiarla. El equipo anunció una versión nueva. Hoy el contrato antiguo declara
            una cantidad de 18 cifras.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── 3 ── */}
      <GuiaSeccion
        id="usos"
        n={3}
        color="menta"
        rotulo="Uso real"
        titulo="Para qué sirve hoy Shiba Inu Coin: Shibarium y ShibaSwap"
        enUnaLinea="SHIB se usa sobre todo para comprar y vender; Shibarium, la red del proyecto, está casi vacía."
      >
        <div className="gbc-body">
          <p>
            Lo que más se hace con SHIB es comerciar con él: 25,5 millones de euros en un día. No hace falta para
            usar ningún servicio importante, ni siquiera para pagar en la red de su propio proyecto.
          </p>
          <p>
            Para darle uso, el equipo abrió en agosto de 2023 <strong>Shibarium</strong>, una red más barata unida a
            Ethereum. Se presenta como una <Termino slug="capa-2">capa 2</Termino>, aunque la aseguran sus propios{" "}
            <Termino slug="validador">validadores</Termino>. Contamos todos los bloques de un día para ver
            cuánta gente la usa:
          </p>
        </div>
        <PanelDatos color="menta" rotulo="Shibarium, medida" titulo="400 operaciones en todo un día">
          <ul className="shib-fichas gbc-pasteles">
            <li>
              <h3>Operaciones</h3>
              <strong>400</strong>
              <p>Las del 26 de diciembre de 2026. Antes del ataque de septiembre de 2025 eran cientos de miles al día.</p>
            </li>
            <li>
              <h3>Bloques vacíos</h3>
              <strong>98 %</strong>
              <p>De 16.384 bloques, 16.010 no llevaban ninguna operación.</p>
            </li>
            <li>
              <h3>Dinero dentro</h3>
              <strong>30.072 $</strong>
              <p>Lo depositado en sus aplicaciones. El día del ataque había 1,65 millones.</p>
            </li>
          </ul>
        </PanelDatos>
        <p className="gbc-fuente">Operaciones: lectura propia de la red; las de 2025 son una estimación a partir de 3.000 bloques. Dinero depositado (<Termino slug="tvl">TVL</Termino>): DefiLlama, 27 de diciembre de 2026.</p>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            <strong>ShibaSwap</strong> es el <Termino slug="dex">exchange descentralizado</Termino> del proyecto. Funciona casi
            entero en Ethereum y guarda unos 3,8 millones de dólares. En julio de 2021 llegó a tener 1.758 millones.
          </p>
          <p>
            Ese 27 de diciembre tampoco abría el explorador oficial de Shibarium, la web donde se consultan sus operaciones.
            Miembros de la comunidad mantienen otro por su cuenta desde noviembre.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── 4 ── */}
      <GuiaSeccion
        id="quema"
        n={4}
        color="amarillo"
        rotulo="La moneda"
        titulo="La quema de Shiba Inu Coin: cuánto se destruye"
        enUnaLinea="Se ha quemado el 41 % de los SHIB, pero casi todo lo hizo Vitalik Buterin en un solo envío de 2021; en 2026 se quemaron unos 15.700 euros."
      >
        <div className="gbc-body">
          <p>
            <Termino slug="quema-de-tokens">Quemar</Termino> es mandar monedas a una dirección de la que nadie puede sacarlas.
            De los mil billones del principio se han quemado 410,5 billones. Esa historia tiene un protagonista.
          </p>
          <h3 className="gbc-sub">El regalo a Vitalik Buterin</h3>
          <p>
            En mayo de 2021, con SHIB disparado, Vitalik tenía más de 500 billones que no había pedido. En la cadena se ve lo que
            hizo en seis días:
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Día</th><th>Qué hizo</th><th>SHIB</th></tr></thead>
            <tbody>
              <tr><td><strong>12 de mayo</strong></td><td>Los dona a CryptoRelief, un fondo contra la covid en la India</td><td>50,7 billones</td></tr>
              <tr><td><strong>16 de mayo</strong></td><td>Los quema en un solo envío</td><td>410,2 billones</td></tr>
              <tr><td><strong>17 de mayo</strong></td><td>Los envía a otra dirección. En 2026 contó que donó una parte similar al Future of Life Institute</td><td>46 billones</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">Envíos leídos en Ethereum. Destinatarios: lo contado por Vitalik y la prensa. Que la dirección del 17 de mayo sea la del instituto es una deducción nuestra.</p>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Quemó, por tanto, un 81 % de lo que tenía. El 90 % que se suele leer sale de no contar la primera donación. En marzo de
            2026 explicó que esperaba que cada entidad sacara 25 millones de dólares como mucho; según él, lograron
            unos 500.
          </p>
          <h3 className="gbc-sub">Lo que se quema desde entonces</h3>
          <p>
            Ese envío es el 99,9 % de todo lo quemado. El resto lo destruyen usuarios que mandan sus monedas, y cada
            vez son menos:
          </p>
        </div>
        <PanelDatos color="amarillo" rotulo="SHIB quemados cada año, en millones" titulo="En 2026 se quemó 16 veces menos que en 2022">
          <Barras filas={QUEMA} />
        </PanelDatos>
        <p className="gbc-fuente">Lectura propia del contrato y de las dos direcciones de quema principales, el 1 de enero de cada año y el 27 de diciembre de 2026.</p>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Los últimos doce meses suman 5.278 millones de SHIB. Suena enorme, pero son <strong>unos 15.700 euros: el 0,0009 %
            de lo que existe</strong>. En diciembre, hasta el día 27, fueron unos 740 euros. A ese ritmo, quemar solo un 1 %
            llevaría más de 1.100 años.
          </p>
          <h3 className="gbc-sub">«La quema sube un 10.000 %»: el truco del titular</h3>
          <p>
            Esos porcentajes comparan un día con el anterior. Si ayer se quemaron 30 céntimos y hoy 30 euros, la quema «sube» un
            9.900 %. Un caso real: el 12 de diciembre de 2026 se publicó una subida del 544 %. Eran 13 millones
            de SHIB, unos 39 euros.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/shiba-inu/contador-quema-shibburn.webp" estrecha>
          El contador de Shibburn, la web que siguen los titulares. Suma algo más que nosotros, 410,8 billones, y no dice que
          casi todo es de un solo día de 2021. Sus comas son nuestros puntos.
        </GuiaCaptura>
      </GuiaSeccion>

      <GuiaAnuncio producto="portfolio" variante="compacto" estado={d.estado} />

      {/* ── 5 ── */}
      <GuiaSeccion
        id="un-centimo"
        n={5}
        color="cielo"
        rotulo="Haz tú la cuenta"
        titulo="¿Llegará Shiba Inu Coin a 1 céntimo?"
        enUnaLinea="A 1 céntimo, todos los SHIB valdrían 5,9 billones de euros: más de seis veces lo que vale Bitcoin entero."
      >
        <div className="gbc-body">
          <p>
            Es la pregunta que más se hace, y es lógica: si algo cuesta 0,00000298 euros, 1 céntimo parece cerca. Nadie puede
            decirte el precio futuro. Lo que sí sale con una multiplicación es <strong>lo que tendría que pasar</strong>:
          </p>
          <p>
            0,01 euros × 589,24 billones de SHIB = 5,89 billones de euros. Es unas 3.360 veces lo que vale SHIB hoy y 6,3
            veces lo que vale Bitcoin.
          </p>
        </div>
        <Practica titulo="La cuenta del precio y de la quema">
          <GuideShibaInuCuenta />
        </Practica>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            <strong>¿Y si se quema mucho?</strong> Para llegar a 1 céntimo sin que entre dinero nuevo habría que destruir el
            99,97 % de los SHIB. Al ritmo de 2026 serían unos 111.600 años. Y nadie puede quemar los tuyos: tendría que
            querer casi todo el mundo.
          </p>
          <p>
            <strong>¿Y volver al récord?</strong> Son 0,00007424 euros, unas 25 veces el precio de hoy. SHIB valdría en total unos
            43.700 millones. Ya lo consiguió una vez, durante unos días de octubre de 2021. Eso no dice que vaya a repetirse.
          </p>
          <p>
            Quédate con la idea, porque sirve para cualquier moneda. El precio de una unidad no dice si es barata; lo dice
            el total. Un millón de SHIB cuesta 3 euros porque es una parte diminuta: una de cada 589 millones.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── 6 ── */}
      <GuiaSeccion
        id="ataque"
        n={6}
        color="coral"
        rotulo="Lo que salió mal"
        titulo="El ataque a Shibarium de 2025 y lo que falta por devolver"
        enUnaLinea="En septiembre de 2025 robaron unos 4,1 millones de dólares del puente de Shibarium; no hemos encontrado ninguna cifra de lo devuelto."
      >
        <div className="gbc-body">
          <p>
            Para pasar monedas de Ethereum a Shibarium se usa un <Termino slug="bridge">puente</Termino>: dejas las tuyas en un
            contrato y recibes copias al otro lado. El 12 de septiembre de 2025 alguien se llevó de ese depósito unos 4,1 millones de dólares.
          </p>
          <ol>
            <li><strong>Tenía las llaves.</strong> Controlaba las claves de 10 de los 12 validadores de la red.</li>
            <li><strong>Pidió votos prestados.</strong> Con un <Termino slug="prestamo-flash">préstamo instantáneo</Termino> consiguió 4,6 millones de BONE y se los asignó a un validador. Así pasó de dos tercios del voto.</li>
            <li><strong>Firmó una mentira.</strong> Con esa mayoría dio por bueno un estado falso de la red y retiró monedas que no eran suyas, de 17 tokens distintos.</li>
          </ol>
        </div>
        <GuiaCaptura archivo="/capturas/shiba-inu/tuit-ataque-puente-shibarium.webp" estrecha>
          La explicación oficial, el 17 de septiembre de 2025, con una recompensa de 50 ETH al atacante si devolvía el dinero.
          El título del mensaje lleva mal el año.
        </GuiaCaptura>
        <div className="gbc-body">
          <p>
            <strong>Los SHIB guardados en Ethereum no se tocaron.</strong> Perdió quien tenía monedas en el puente. El atacante
            no aceptó la oferta, y el puente volvió a abrir para BONE en octubre, con siete días de espera para retirar.
          </p>
          <h3 className="gbc-sub">SOU: el «te debo» de Shiba Inu</h3>
          <p>
            En febrero de 2026 llegó la solución del equipo, SOU, de «Shib Owes You»: Shib te debe. El afectado recibe un{" "}
            <Termino slug="nft">NFT</Termino> con la cantidad que perdió, y se le irá pagando con ingresos del proyecto y
            donaciones. Es un reconocimiento de deuda, no una devolución. No hemos encontrado cuánto se ha pagado hasta ahora.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/shiba-inu/deuda-sou-shib.webp">
          La documentación oficial de SOU. Lo llama «un compromiso» y separa lo que perdiste de lo que aún se te debe.
        </GuiaCaptura>
        <div className="gbc-body">
          <p>
            Hubo quien no esperó. K9 Finance, el socio que permitía sacar rendimiento a BONE, había perdido unos 700.000 dólares en su
            token. El 25 de febrero de 2026 cerró sus productos.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/shiba-inu/cierre-k9-finance-shibarium.webp">
          El aviso de K9 Finance: productos cerrados «por el ataque al puente de Shibarium».
        </GuiaCaptura>
        <p className="gbc-fuente">Importe y método: DefiLlama y el mensaje oficial. Claves de validadores y pérdida de K9: comunicados recogidos por la prensa.</p>
      </GuiaSeccion>

      {/* ── 7 ── */}
      <GuiaSeccion
        id="quien"
        n={7}
        color="lila"
        rotulo="Quién manda"
        titulo="Quién dirige Shiba Inu y quién guarda los SHIB"
        enUnaLinea="Los líderes son anónimos o llevan meses callados, y las nueve mayores direcciones, todas de exchanges, guardan el 38 % de los SHIB."
      >
        <div className="gbc-body">
          <p>
            Tras Ryoshi, la cara visible fue <strong>Shytoshi Kusama</strong>, otro seudónimo. A principios de 2025 dejó de ser el
            líder del proyecto. Su último mensaje en X es de mayo de 2026, y trabajaba en un producto de inteligencia
            artificial aparte.
          </p>
          <p>
            Quien dio la cara tras el ataque fue <strong>Kaal Dhairya</strong>, responsable técnico. Su última publicación que
            recoge la prensa es de julio de 2026, el mes en que calló también la cuenta oficial de Shibarium. El diario del
            proyecto no publica desde marzo.
          </p>
          <p>
            Que callen no rompe SHIB: su contrato funciona solo. Sí afecta a lo demás. Shibarium, ShibaSwap y la deuda de SOU
            necesitan a alguien que trabaje.
          </p>
          <h3 className="gbc-sub">Quién tiene los SHIB</h3>
        </div>
        <PanelDatos color="lila" rotulo="Las nueve mayores direcciones" titulo="Seis empresas custodian el 38 % de los SHIB">
          <Barras filas={REPARTO} />
        </PanelDatos>
        <p className="gbc-fuente">Saldos leídos en Ethereum el 27 de diciembre de 2026, sin contar lo quemado. Nombres: etiquetas publicadas por CoinCodex.</p>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            <strong>Esas monedas no son de seis dueños.</strong> Son <Termino slug="exchange">exchanges</Termino> que guardan los
            SHIB de sus clientes. Por debajo sí hay <Termino slug="whale">ballenas</Termino>. Las 50 mayores direcciones
            juntan un 62 %, y de muchas no se sabe quién está detrás.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── 8 ── */}
      <GuiaSeccion
        id="espana"
        n={8}
        color="menta"
        rotulo="Si vives en España"
        titulo="Shiba Inu Coin desde España: comprar, retirar y Hacienda"
        enUnaLinea="SHIB se compra con euros en Kraken, Bitvavo y Bit2Me; se retira por la red Ethereum y solo tributa al vender, cambiar o gastar."
      >
        <div className="gbc-body">
          <p>
            <strong>Comprar.</strong> El 27 de diciembre de 2026 tenían SHIB con euros Kraken, Bitvavo y Bit2Me, exchanges
            autorizados bajo <Termino slug="mica">MiCA</Termino>. En Bitvavo el mínimo son 5 euros. En los otros dos, 770.000 SHIB:
            unos 2,30 euros.
          </p>
          <p>
            <strong>Retirar.</strong> Sacarlo a tu cartera tiene un coste fijo, así que con poco dinero pesa mucho. Bitvavo cobraba
            320.000 SHIB, unos 95 céntimos. De una compra de 5 euros es casi un 20 %; de una de 200, medio punto.
          </p>
          <p>
            <strong>La red.</strong> El SHIB original está en Ethereum. En otras redes hay copias hechas por terceros. Elige la
            misma red en los dos lados y ten algo de ETH en la cartera. Mover SHIB costaba ese día menos de un céntimo, pero cuando
            Ethereum se llena puede costar varios euros.
          </p>
          <GuiaNota color="menta">
            <div className="gbc-nota-titulo">El contrato bueno</div>
            <div className="gbc-nota-cuerpo">
              <p>
                <span className="shib-contrato">0x95aD61b0a150d79219dCF64E1E6Cc01f0B64C4cE</span>. Cualquiera puede crear un token
                que se llame SHIB. Compara la dirección entera, no solo el principio y el final.
              </p>
            </div>
          </GuiaNota>
          <p>
            <strong>Hacienda.</strong> Tener SHIB no tributa, por mucho que suba. Cuenta lo que haces con él:
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Lo que haces</th><th>Lo que ve Hacienda</th></tr></thead>
            <tbody>
              <tr><td><strong>Vendes SHIB por euros</strong></td><td><Termino slug="ganancia-patrimonial">Ganancia o pérdida</Termino>. Se venden primero los más antiguos: es el método <Termino slug="fifo">FIFO</Termino></td></tr>
              <tr><td><strong>Cambias SHIB por otra moneda</strong></td><td>Una <Termino slug="permuta">permuta</Termino>: tributa como una venta</td></tr>
              <tr><td><strong>Lo pasas a tu cartera</strong></td><td>Nada, sigue siendo tuyo. Guarda el registro</td></tr>
            </tbody>
          </table>
        </div>
        <div className="gbc-body" style={{ marginTop: 24 }}>
          <p>
            Ejemplo: compraste 300 euros de SHIB en 2024 y los vendes hoy por 90. Declaras una pérdida de 210 euros, que se resta de
            otras ganancias. Si nunca vendes, esa pérdida no cuenta.
          </p>
        </div>
        <p className="gbc-fuente">
          Mercados y retirada: páginas y API de cada exchange, 27 de diciembre de 2026. El método completo, en la guía de{" "}
          <Link href="/guias/fiscalidad-cripto-espana">fiscalidad de las criptomonedas en España</Link>.
        </p>
      </GuiaSeccion>

      {/* ── 9 ── */}
      <GuiaSeccion
        id="riesgos"
        n={9}
        color="coral"
        rotulo="Antes de comprar"
        titulo="Los riesgos de Shiba Inu"
        enUnaLinea="SHIB vale un 96 % menos que en 2021, no genera ingresos, su red está casi vacía y hay muchas estafas con su nombre."
      >
        <div className="gbc-body">
          <ul>
            <li><strong>El precio.</strong> Quien puso 100 euros en el máximo de 2021 tiene hoy unos 4. Para recuperarlos, SHIB tendría que multiplicarse por 25. Así es la <Termino slug="volatilidad">volatilidad</Termino> de una memecoin.</li>
            <li><strong>Nada lo sostiene.</strong> No hay beneficios que repartir, y la quema de todo un año son 15.700 euros.</li>
            <li><strong>Un equipo difícil de encontrar.</strong> No hay una empresa con nombre y dirección a la que reclamar.</li>
            <li><strong>Shibarium.</strong> Ya la atacaron una vez, y no consta que el dinero haya vuelto. Lo que cruces por su puente depende de unos pocos validadores.</li>
            <li><strong>Los otros tokens.</strong> BONE vale 8 millones de euros en total. Con tan poco mercado, una venta mediana mueve el precio.</li>
          </ul>
        </div>
        <GuiaNota color="coral">
          <div className="gbc-nota-titulo">Tres trampas con el nombre de SHIB</div>
          <div className="gbc-nota-cuerpo">
            <p>
              <strong>El SOU regalado.</strong> El SOU nunca llega solo a tu cartera: el equipo avisó de webs falsas en febrero de 2026.{" "}
              <strong>El soporte que te escribe.</strong> Nadie necesita tu <Termino slug="seed-phrase">frase de recuperación</Termino>.{" "}
              <strong>La web abandonada.</strong> Una dirección que un registro público daba como la de Shibarium enseñaba un casino el
              27 de diciembre de 2026.
            </p>
          </div>
        </GuiaNota>
        <p className="gbc-fuente">Precios: CoinGecko, 27 de diciembre de 2026. Aviso sobre SOU: Susbarium, el canal de alertas de la comunidad.</p>
        <DisclaimerRiesgo variante="general" />
      </GuiaSeccion>

      {/* ── 10 ── */}
      <GuiaSeccion
        id="preguntas"
        n={10}
        color="amarillo"
        rotulo="Dudas sueltas"
        titulo="Preguntas frecuentes sobre Shiba Inu Coin"
      >
        <div className="gbc-body shib-preguntas">
          <h3>¿Qué diferencia hay entre Shiba Inu y Dogecoin?</h3>
          <p>Dogecoin tiene red propia, mineros y crea monedas nuevas cada día. SHIB es un token de Ethereum y no crea más. Las dos dependen de la atención que reciben.</p>
          <h3>¿Quién es el dueño de Shiba Inu Coin?</h3>
          <p>El contrato no tiene dueño. La marca, la web y Shibarium las lleva un equipo cuya cara más conocida, Shytoshi Kusama, usa seudónimo.</p>
          <h3>¿Cuánto valen 1 millón de SHIB?</h3>
          <p>Unos 3 euros el 27 de diciembre de 2026. En el máximo de octubre de 2021 valían unos 74.</p>
          <h3>¿Se puede minar Shiba Inu Coin?</h3>
          <p>No. Se crearon todos de una vez en 2020. Una aplicación que diga que mina SHIB en tu móvil te está engañando o te paga con otra cosa.</p>
          <h3>¿Se quema SHIB cada vez que alguien compra?</h3>
          <p>No. El contrato no destruye nada por su cuenta. Solo se quema cuando alguien decide enviar sus monedas a una dirección sin salida.</p>
          <h3>¿Hay un ETF de Shiba Inu Coin?</h3>
          <p>A 27 de diciembre de 2026 no hemos encontrado ninguno solo de SHIB aprobado en Estados Unidos. En Suecia cotiza un producto parecido, un <Termino slug="etp">ETP</Termino> de Valour, con un 1,9 % de comisión anual.</p>
          <h3>¿Es legal Shiba Inu Coin?</h3>
          <p>Sí, en España se puede comprar y vender. En marzo de 2026, los supervisores de Estados Unidos lo pusieron como ejemplo de «materia prima digital», no de acción. Eso no lo hace más seguro.</p>
          <h3>¿Shiba Inu puede llegar a cero?</h3>
          <p>El contrato seguirá ahí mientras exista Ethereum. El precio es otra cosa: si nadie quiere comprar, vale cero. A LEASH, de la misma familia, casi le ha pasado.</p>
        </div>
      </GuiaSeccion>

      {/* ── Anuncio final ── */}
      <GuiaAnuncio producto="cursos" estado={d.estado} />

      {/* ── QUIZ ── */}
      <section id="quiz" className="gbc-section">
        <div className="gbc-gc">
          <h2 className="sr-only">Comprueba lo que sabes de Shiba Inu Coin</h2>
          {d.isRegistered ? <GuideShibaInuQuiz /> : <GuideQuizCuenta slug={SLUG} />}
        </div>
      </section>

      <GuiaFinal slug={SLUG}>
        <GuideInteractions {...d.interacciones} />
      </GuiaFinal>

      <Footer />
    </div>
  );
}
