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
import GuiaCaptura from "@/components/guias/GuiaCaptura";
import GuiaNota from "@/components/guias/GuiaNota";
import PanelDatos from "@/components/guias/PanelDatos";
import GuiaSeccion from "@/components/guias/GuiaSeccion";
import { datosDeGuia } from "@/lib/guiaDatos";
import GuideSolanaCostes from "./GuideSolanaCostes";
import GuideSolanaQuiz from "./GuideSolanaQuiz";
import "./solana.css";

/**
 * Guía «Qué es Solana» (13-11-2026). Consulta objetivo: «qué es solana».
 *
 * El ángulo: Solana es un intercambio, velocidad a cambio de exigencia y de
 * un historial de caídas. Lo que tiene y las demás no: la tabla de paradas
 * con fecha, duración y causa; el depósito de las cuentas («rent»), que nadie
 * explica; y la cuenta de qué parte del staking es inflación.
 *
 * LO QUE CADUCA, y de dónde sale (releído el 28-12-2026; el detalle, en
 * informes/guia-solana-hoja-de-datos.md):
 *  · Tiempo por bloque, SOL delegado, inflación, validadores y depósito de una
 *    cuenta: la propia red (RPC público) y explorer.solana.com. El depósito
 *    bajará otras dos veces: es la constante DEPOSITO de GuideSolanaCostes.
 *  · Alpenglow, bloques de 0,2 s y depósitos: solana.com/upgrades. Desde el
 *    21-10-2026 la prueba de historia ya no marca el ritmo de los bloques.
 *  · Rendimiento del staking: Solana Compass. Si cambia, también el quiz.
 *  · Paradas: status.solana.com.
 *  · Precio, capitalización y máximo: CoinGecko, en euros.
 */
export const metadata = metadatosGuia("solana", {
  alternates: { canonical: "/guias/solana" },
  title: "Qué es Solana: velocidad, caídas y riesgos",
  description:
    "Qué es Solana y por qué es tan rápida: sus bloques, lo que cuesta una transacción, las seis caídas de la red con fecha y causa, el staking de SOL y sus riesgos.",
  openGraph: {
    title: "Qué es Solana (SOL): por qué es tan rápida y qué ha pagado por ello",
    description:
      "Bloques de 0,2 segundos, comisiones con calculadora, las caídas de la red una a una, Alpenglow, el staking de SOL y los errores típicos. Con quiz.",
    type: "article",
  },
});

const SLUG = "solana";

const SECCIONES = [
  { id: "que-es", label: "Qué es" },
  { id: "velocidad", label: "Por qué es rápida" },
  { id: "costes", label: "Lo que cuesta" },
  { id: "caidas", label: "Las caídas" },
  { id: "validadores", label: "Quién la valida" },
  { id: "sol", label: "La moneda SOL" },
  { id: "ethereum", label: "Solana o Ethereum" },
  { id: "errores", label: "Errores típicos" },
  { id: "riesgos", label: "Riesgos" },
  { id: "preguntas", label: "Preguntas" },
  { id: "quiz", label: "Quiz" },
];

/** Paradas completas de la red principal. Fuente: informes de incidencias de Solana. */
const CAIDAS = [
  { fecha: "14 sep 2021", horas: "17 h", causa: "Una avalancha de transacciones de bots en el lanzamiento de un token desbordó la red." },
  { fecha: "30 abr 2022", horas: "7 h", causa: "Bots compitiendo por acuñar NFT llegaron a enviar millones de peticiones por segundo." },
  { fecha: "1 jun 2022", horas: "4,5 h", causa: "Un fallo de programación en un tipo de transacción poco habitual hizo que los validadores no se pusieran de acuerdo." },
  { fecha: "30 sep 2022", horas: "6 h", causa: "Un validador mal configurado produjo bloques duplicados y destapó un fallo al resolver el conflicto." },
  { fecha: "25 feb 2023", horas: "19 h", causa: "Un bloque anormalmente grande saturó el sistema que reparte los bloques entre validadores." },
  { fecha: "6 feb 2024", horas: "5 h", causa: "Un fallo en la parte que carga los programas dejó a los validadores en bucle." },
];
/** Las horas de una parada, como número («4,5 h» → 4,5). */
const horasDe = (h: string) => Number(h.replace(" h", "").replace(",", "."));
const HORAS_MAX = Math.max(...CAIDAS.map((c) => horasDe(c.horas)));
const HORAS_TOTALES = CAIDAS.reduce((s, c) => s + horasDe(c.horas), 0);

export default async function SolanaPage() {
  const d = await datosDeGuia(SLUG);

  return (
    <div className="gbc-wrap">
      <GuideBreadcrumbJsonLd slug={SLUG} />
      <SiteNav {...d.nav} />


      <header className="gbc-hero">
        <h1 className="gbc-hero-title">
          Qué es Solana<br />
          <span className="gbc-hero-gold">y qué ha pagado por ser tan rápida</span>
        </h1>
        <p className="gbc-respuesta">
          <strong>Solana es una blockchain diseñada para ser rápida y barata</strong>: confirma operaciones en
          menos de un segundo y cada una cuesta una fracción de céntimo. Lo consigue pidiendo ordenadores muy potentes a
          quienes la mantienen, y eso tiene un precio: menos gente puede validarla, y la red se ha parado entera
          varias veces. Su moneda es <strong>SOL</strong>.
        </p>
        <p className="gbc-revisado">Revisada el <strong>28 de diciembre de 2026</strong> · Datos leídos en la propia red, en solana.com y en su página de incidencias</p>
      </header>

      <GuiaIndice slug={SLUG} secciones={SECCIONES} />

      {/* ── 1 ── */}
      <GuiaSeccion
        id="que-es"
        n={1}
        color="cielo"
        rotulo="Lo básico"
        titulo="Qué es Solana y para qué se usa"
        enUnaLinea="Solana es una red para ejecutar programas que apuesta por hacerlo todo en una sola cadena, rápida y barata."
      >
        <div className="gbc-body">
          <p>
            Solana es una <Termino slug="blockchain">blockchain</Termino> sobre la que se pueden ejecutar
            programas, igual que en Ethereum. La ideó Anatoly Yakovenko, un ingeniero que venía de Qualcomm, en
            2017, y la red principal arrancó en marzo de 2020.
          </p>
          <p>
            Su apuesta es distinta a la de casi todas las demás. En vez de repartir el trabajo entre varias
            redes, Solana intenta que <strong>una sola red lo aguante todo</strong>, exprimiendo al máximo los
            ordenadores que la sostienen.
          </p>
          <p>Eso la ha hecho fuerte en los usos donde la velocidad y el coste mandan:</p>
          <ul>
            <li><strong>Pagos con <Termino slug="stablecoin">stablecoins</Termino></strong>: mover dólares digitales cuesta menos de un céntimo.</li>
            <li><strong>Intercambio de monedas</strong> en un <Termino slug="dex">exchange descentralizado</Termino>, con órdenes que se ejecutan casi al instante. Para comparar precios entre ellos se usa <Link href="/guias/jupiter">Jupiter</Link>.</li>
            <li><strong>Memecoins</strong>: crear y lanzar una moneda cuesta casi nada, para bien y para mal. Así funciona <Link href="/guias/pump-fun">Pump.fun</Link>.</li>
            <li><strong><Termino slug="nft">NFT</Termino> y juegos</strong>, donde hay muchas operaciones pequeñas.</li>
          </ul>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th>Solana en cifras</th><th>28 de diciembre de 2026</th></tr></thead>
            <tbody>
              <tr><td><strong>Precio de 1 SOL</strong></td><td>54,73 euros</td></tr>
              <tr><td><strong><Termino slug="market-cap">Capitalización</Termino></strong></td><td>32.660 millones de euros, puesto 7</td></tr>
              <tr><td><strong><Termino slug="ath">Máximo histórico</Termino></strong></td><td>285,60 euros, el 19 de enero de 2025: hoy está <strong>un 80,8 %</strong> por debajo</td></tr>
              <tr><td><strong>En el último año</strong></td><td>Ha perdido un 52,9 %</td></tr>
              <tr><td><strong>Monedas que existen</strong></td><td>640 millones, sin máximo; circulan 596,7</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">Precio, capitalización y máximo: CoinGecko. Monedas: explorador oficial de Solana.</p>
      </GuiaSeccion>

      {/* ── 2 ── */}
      <GuiaSeccion
        id="velocidad"
        n={2}
        color="lila"
        rotulo="Cómo funciona"
        titulo="Por qué Solana es tan rápida"
        pegatina="/cuaderno/cronometro-pegatina.webp"
        enUnaLinea="Los turnos son muy cortos, los validadores votan directamente entre ellos y la red atiende muchas operaciones a la vez."
      >
        <div className="gbc-body">
          <p>Tres ideas explican casi toda su velocidad. Dos son nuevas: la red cambió por dentro en octubre de 2026.</p>
          <h3 className="gbc-sub">Turnos fijos y muy cortos</h3>
          <p>
            En Solana se sabe de antemano a qué validador le toca escribir. Cada uno tiene su turno y no hay que competir
            por él. Desde el 9 de octubre de 2026, el turno de un bloque dura unos <strong>0,2 segundos</strong>, la mitad
            que antes.
          </p>
          <h3 className="gbc-sub">Votos que van directos</h3>
          <p>
            Antes, los validadores votaban cada bloque enviando operaciones a la propia red, y un bloque tardaba casi 13
            segundos en ser definitivo. Ahora se mandan los votos entre ellos y basta con una o dos rondas.
          </p>
          <h3 className="gbc-sub">Muchas cajas abiertas a la vez</h3>
          <p>
            Ethereum procesa las operaciones de una en una, como un supermercado con una sola caja. Solana
            mira antes qué cuentas toca cada operación y atiende en paralelo las que no se pisan entre sí. Dos
            pagos entre personas distintas no tienen por qué esperar el uno al otro.
          </p>
          <p>
            La cifra de 65.000 operaciones por segundo que se repite por ahí es un máximo teórico. El 28 de diciembre de
            2026, la red procesaba entre <strong>1.500 y 2.000</strong>. Ethereum hace unas 19 en su red principal.
          </p>
        </div>
        <GuiaNota color="amarillo">
          <div className="gbc-nota-titulo">Lo que cambió el 21 de octubre de 2026</div>
          <div className="gbc-nota-cuerpo">
            <p>Ese día se activó <strong>Alpenglow</strong>, el mayor cambio en la historia de la red: el nuevo sistema de
            votos. Su objetivo es que una operación sea irreversible en unos 150 milisegundos. Lo miramos el 28 de
            diciembre: el último bloque definitivo iba solo un turno por detrás del más reciente, unas dos décimas de segundo.</p>
            <p>Si has leído que Solana es rápida por su «prueba de historia», esa explicación ya es antigua. Aquel reloj
            interno dejó de marcar el ritmo de los bloques con este cambio.</p>
          </div>
        </GuiaNota>
        <GuiaCaptura archivo="/capturas/solana/explorador-solana.webp">
          El explorador oficial. «Slot time» es lo que dura el turno de cada bloque: 216 milisegundos de media en la última
          hora.
        </GuiaCaptura>
        <GuiaCaptura archivo="/capturas/solana/tiempo-de-bloque.webp">
          La ficha de solana.com sobre los bloques más cortos: de 400 a 200 milisegundos, ya en la red principal.
        </GuiaCaptura>
        <p className="gbc-fuente">Funcionamiento y fechas: solana.com. Operaciones por segundo y bloques definitivos: lectura propia de la red. Ethereum: Blockchair.</p>
      </GuiaSeccion>

      {/* ── 3 ── */}
      <GuiaSeccion
        id="costes"
        n={3}
        color="amarillo"
        rotulo="Lo que cuesta de verdad"
        titulo="Cuánto cuesta una transacción en Solana"
        enUnaLinea="Una operación cuesta menos de un céntimo, pero cada moneda nueva que recibes retiene unos 0,00075 SOL de fianza."
      >
        <div className="gbc-body">
          <p>
            La comisión base es fija: <strong>0,000005 SOL por firma</strong>, y casi todas las operaciones
            llevan una sola. Con la red muy cargada puedes añadir una propina para pasar antes, pero incluso
            así se habla de céntimos.
          </p>
          <p>
            Lo que casi nadie te cuenta es el <strong>depósito</strong>. La primera vez que recibes una moneda
            nueva, Solana te abre una pequeña cuenta para guardarla y te retiene unos{" "}
            <strong> 0,00075 SOL</strong>, 4 céntimos, como fianza por el espacio que ocupa. No es una comisión: lo recuperas
            si cierras esa cuenta. Pero si entras con el SOL justo, esa fianza es lo que te deja a medias.
          </p>
          <p>
            Hasta septiembre de 2026 eran 0,002 SOL. La red lo está bajando en cinco pasos, y van tres. Cuando acabe, será
            una décima parte de lo que era.
          </p>
        </div>

        <GuideSolanaCostes />

        <p className="gbc-fuente">
          Comisión base: documentación de Solana. Depósito de una cuenta de token: leído en la red el 28 de diciembre de 2026. La propina de
          prioridad no está incluida: depende de lo llena que esté la red en ese momento.
        </p>
      </GuiaSeccion>

      {/* ── 4 ── */}
      <GuiaSeccion
        id="caidas"
        n={4}
        color="cielo"
        rotulo="La otra cara"
        titulo="Las caídas de Solana: cuántas ha habido y por qué"
        enUnaLinea="Solana se ha parado seis veces, casi 60 horas en total; la más reciente de la lista es de febrero de 2024."
      >
        <div className="gbc-body">
          <p>
            Una caída, aquí, significa que la red entera deja de producir bloques: nadie puede enviar, vender
            ni retirar nada hasta que los validadores la reinician a mano. Tu dinero no se pierde, pero se
            queda quieto, y eso en plena caída de precios importa.
          </p>
          <p>Solana ha tenido <strong>seis paradas completas</strong>. Estas son, con lo que duraron:</p>
        </div>

        {/* El registro de paradas (30-11-2026, rehecho: antes eran filas
            blancas que se camuflaban con la hoja). Panel coral con el total,
            una línea de tiempo con el año en cada nodo y, en cada parada,
            una barra que compara lo que duró con la más larga. */}
        <PanelDatos
          color="coral"
          rotulo="Registro de paradas"
          titulo={<>{CAIDAS.length} paradas · {HORAS_TOTALES.toLocaleString("es-ES")} h sin funcionar</>}
        >
          <ol className="sol-paradas-lista gbc-pasteles">
            {CAIDAS.map((c) => {
              const h = horasDe(c.horas);
              return (
                <li key={c.fecha} className="sol-parada">
                  <span className="sol-parada-nodo" aria-hidden="true">{c.fecha.slice(-4)}</span>
                  <div className="sol-parada-tarjeta">
                    <div className="sol-parada-top">
                      <span className="sol-parada-fecha">{c.fecha}</span>
                      <span className="sol-parada-horas">{c.horas}</span>
                    </div>
                    <p className="sol-parada-causa">{c.causa}</p>
                    <span className="sol-parada-barra" aria-hidden="true"><i style={{ width: `${(h / HORAS_MAX) * 100}%` }} /></span>
                  </div>
                </li>
              );
            })}
          </ol>
        </PanelDatos>
        <p className="gbc-fuente">
          Duración aproximada de cada parada completa, según los informes de incidencias publicados por Solana.
          No se incluyen los episodios de lentitud en los que la red siguió funcionando.
        </p>

        <div className="gbc-body" style={{ marginTop: 26 }}>
          <p>
            Dos lecturas, las dos ciertas. La mala: casi 60 horas parada en total, cuando Bitcoin y Ethereum no
            se han detenido así en ese tiempo. La buena: cinco de las seis ocurrieron en año y medio, entre
            2021 y principios de 2023, y desde febrero de 2024 la página oficial no registra ninguna.
          </p>
          <p>
            Parte de la mejora viene de no depender de un solo programa. Durante años, todos los validadores
            usaban el mismo: un fallo en él tumbaba la red entera. Desde diciembre de 2025 existe un segundo,{" "}
            <strong> Firedancer</strong>, escrito desde cero por otro equipo. Pero el cambio a Alpenglow se hizo sin él:
            solana.com pidió a los validadores usar programas de la familia del primero, Agave.
          </p>
        </div>
        <GuiaCaptura archivo="/capturas/solana/incidencias-solana.webp">
          La página de estado de Solana: ningún incidente anotado en octubre, noviembre ni diciembre de 2026.
        </GuiaCaptura>
      </GuiaSeccion>

      {/* ── Anuncio de media guía ── */}
      <GuiaAnuncio producto="cursos" variante="compacto" estado={d.estado} />

      {/* ── 5 ── */}
      <GuiaSeccion
        id="validadores"
        n={5}
        color="menta"
        rotulo="Quién la mantiene"
        titulo="Quién valida Solana y por qué importa"
        enUnaLinea="Validar Solana exige un servidor profesional: es el precio de su velocidad y la crítica que más se le hace."
      >
        <div className="gbc-body">
          <p>
            Solana funciona con <Termino slug="prueba-de-participacion">prueba de participación</Termino>: los
            bloques los proponen y comprueban los <Termino slug="validador">validadores</Termino>, que dejan
            SOL bloqueado como fianza. Quien tiene SOL puede <Termino slug="delegacion">delegarlo</Termino> en uno y repartirse lo que gana.
          </p>
          <p>
            La pega es lo que cuesta ser validador. La documentación de Solana pide un servidor con 256 GB de
            memoria o más, discos muy rápidos y buena conexión: un equipo profesional, no el ordenador de casa. Un <Termino slug="nodo">nodo</Termino>{" "}
            de Bitcoin, en cambio, funciona en un miniordenador doméstico.
          </p>
          <p>
            Cuanto más cuesta participar, menos gente lo hace, y más se parece la red a un grupo de empresas
            especializadas. Hoy hay <strong>638 validadores activos</strong>, y los 18 mayores reúnen un tercio de todo el
            SOL delegado.
          </p>
        </div>
        <p className="gbc-fuente">Validadores: lectura propia de la red, 28 de diciembre de 2026. Requisitos: documentación de Agave, el programa que usan.</p>
      </GuiaSeccion>

      {/* ── 6 ── */}
      <GuiaSeccion
        id="sol"
        n={6}
        color="amarillo"
        rotulo="La moneda"
        titulo="Para qué sirve SOL y cuánto rinde su staking"
        enUnaLinea="El staking de SOL paga algo más de un 5 %, pero casi todo es SOL recién creado: lo que ganas de verdad ronda el 1,7 %."
      >
        <div className="gbc-body">
          <p>
            SOL se usa para tres cosas: pagar las comisiones, cubrir los depósitos de las cuentas y hacer{" "}
            <Termino slug="staking">staking</Termino>. No tiene un máximo de monedas. La red crea SOL nuevo
            cada año para pagar a los validadores. Esa <Termino slug="inflacion">inflación</Termino>
            empezó en el 8 % y baja un 15 % cada año, hasta quedarse en el 1,5 %.
          </p>
          <p>
            El 28 de diciembre de 2026 esa inflación era del 3,5 %. El staking pagaba un 5,2 % antes de la comisión del
            validador, y el 65 % de todo el SOL estaba delegado.
          </p>
        </div>
        {/* La cuenta del staking (30-11-2026, rehecha: antes eran tres
            fichas sueltas). Un panel con su cabecera, la operación en una
            línea y tres barras a la misma escala: lo que paga el staking,
            cuánto de eso es solo SOL nuevo y lo que queda de verdad. */}
        <PanelDatos
          color="lila"
          rotulo="La cuenta que casi nunca se enseña"
          titulo="Lo que rinde el staking, de verdad"
        >
          <p className="sol-cuenta-op" aria-label="5,2 % menos 3,5 % igual a 1,7 %">
            <span className="es-paga">≈ 5,2 %</span>
            <i aria-hidden="true">−</i>
            <span className="es-nuevo">≈ 3,5 %</span>
            <i aria-hidden="true">=</i>
            <span className="es-real">≈ 1,7 %</span>
          </p>
          <ul className="sol-cuenta-barras">
            <li className="es-paga">
              <span className="sol-cuenta-nombre">Lo que paga el staking</span>
              <span className="sol-cuenta-barra" aria-hidden="true"><i style={{ width: "100%" }} /></span>
              <strong>≈ 5,2 %</strong>
            </li>
            <li className="es-nuevo">
              <span className="sol-cuenta-nombre">De eso, SOL nuevo que se crea</span>
              <span className="sol-cuenta-barra" aria-hidden="true"><i style={{ width: `${(3.5 / 5.2) * 100}%` }} /></span>
              <strong>≈ 3,5 %</strong>
            </li>
            <li className="es-real">
              <span className="sol-cuenta-nombre">Lo que ganas de verdad</span>
              <span className="sol-cuenta-barra" aria-hidden="true"><i style={{ width: `${(1.7 / 5.2) * 100}%` }} /></span>
              <strong>≈ 1,7 %</strong>
            </li>
          </ul>
        </PanelDatos>
        <p className="gbc-fuente">Rendimiento: Solana Compass, con las propinas incluidas. Inflación y SOL delegado: la propia red. 28 de diciembre de 2026.</p>
        <div className="gbc-body" style={{ marginTop: 22 }}>
          <p>
            Esa cuenta es la que casi nunca se enseña. La mayor parte de lo que «rinde» el staking es SOL
            recién creado, que <Termino slug="dilucion">diluye</Termino> a todo el mundo. Quien hace staking mantiene su parte del pastel y gana
            un poco; quien no lo hace, la va perdiendo. Y todo ello en SOL, cuyo precio se mueve mucho más que
            ese 1,7 %.
          </p>
          <p>
            Si declaras en España, lo que cobras por el staking tributa al recibirlo. Está explicado en la
            guía de <Link href="/guias/fiscalidad-cripto-espana">fiscalidad de las criptomonedas</Link>.
          </p>
        </div>
      </GuiaSeccion>

      {/* ── 7 ── */}
      <GuiaSeccion
        id="ethereum"
        n={7}
        color="lila"
        rotulo="La comparación"
        titulo="Solana o Ethereum: qué cambia para ti"
        enUnaLinea="Solana es más rápida y barata; Ethereum no se ha parado nunca y guarda la mayor parte del dinero."
      >
        <div className="gbc-body">
          <p>
            Las dos sirven para lo mismo, ejecutar programas, y han tomado caminos opuestos.
            <Link href="/guias/ethereum"> Ethereum</Link> mantiene su red principal lenta y fácil de validar, y
            manda el tráfico a otras redes construidas encima. <strong>Solana lo hace todo en una.</strong>
          </p>
        </div>
        <div className="gbc-tabla-caja">
          <table className="gbc-tabla">
            <thead><tr><th></th><th>Solana</th><th>Ethereum</th></tr></thead>
            <tbody>
              <tr><td><strong>Una operación sencilla</strong></td><td>Menos de un céntimo</td><td>Unos céntimos hoy, varios euros con la red llena; menos en sus <Termino slug="capa-2">capas 2</Termino></td></tr>
              <tr><td><strong>Un bloque nuevo</strong></td><td>Cada 0,2 segundos</td><td>Cada 12 segundos</td></tr>
              <tr><td><strong>Paradas completas</strong></td><td>Seis, la última en febrero de 2024</td><td>Ninguna</td></tr>
              <tr><td><strong>Montar un validador</strong></td><td>Servidor profesional</td><td>Un ordenador normal y 32 ETH</td></tr>
              <tr><td><strong>Dónde está el dinero</strong></td><td>El 7 % de lo depositado en <Termino slug="defi">finanzas descentralizadas</Termino></td><td>El 55 %</td></tr>
              <tr><td><strong>Vale en total</strong></td><td>32.660 millones de euros</td><td>175.201 millones de euros</td></tr>
            </tbody>
          </table>
        </div>
        <p className="gbc-fuente">Dinero depositado: DefiLlama. Capitalización: CoinGecko. 28 de diciembre de 2026.</p>
      </GuiaSeccion>

      {/* ── 8 ── */}
      <GuiaSeccion
        id="errores"
        n={8}
        color="menta"
        rotulo="El error típico"
        titulo="En qué se equivoca la gente con Solana"
        enUnaLinea="Lee antes de firmar, no trates una memecoin como una inversión y entra siempre con algo de SOL de margen."
      >
        <div className="gbc-body">
          <ul>
            <li>
              <strong>Tratar una memecoin como una inversión.</strong> En Solana, lanzar una moneda cuesta
              minutos y céntimos. La inmensa mayoría sube, quien la creó vende y se queda en nada: es el
              mecanismo de un <Termino slug="pump-and-dump">pump and dump</Termino>.
            </li>
            <li>
              <strong>Firmar sin leer.</strong> Como todo es rápido y barato, se firma sin mirar. Una web
              falsa que imita a una conocida puede pedirte una firma que le da el control de tus monedas. Es{" "}
              <Termino slug="phishing">phishing</Termino>, y es el robo más frecuente.
            </li>
            <li>
              <strong>Entrar con el SOL justo.</strong> Entre comisiones y depósitos de cuentas, quien llega
              con lo exacto se queda sin poder mover nada. Deja siempre un pequeño margen.
            </li>
            <li>
              <strong>Creer que barato es lo mismo que seguro.</strong> Que una operación cueste un céntimo no
              dice nada de la aplicación en la que la haces.
            </li>
          </ul>
        </div>
      </GuiaSeccion>

      {/* ── 9 ── */}
      <GuiaSeccion
        id="riesgos"
        n={9}
        color="coral"
        rotulo="Lo que puede salir mal"
        titulo="Los riesgos de Solana"
        enUnaLinea="Solana puede volver a pararse, está en pocas manos y SOL ya cayó más de un 95 % una vez."
      >
        <div className="gbc-body">
          <ul>
            <li><strong>Que vuelva a pararse.</strong> Lleva tiempo sin hacerlo, pero un sistema tan exigido tiene menos margen ante un fallo.</li>
            <li><strong>La concentración.</strong> Los 18 mayores validadores reúnen un tercio del SOL delegado. Y Alpenglow, un cambio muy profundo, lleva solo dos meses en marcha.</li>
            <li><strong>La dilución.</strong> No hay un máximo de SOL: quien lo tiene parado pierde peso cada año.</li>
            <li><strong>El ruido.</strong> Buena parte de la actividad son memecoins. Si esa moda se enfría, las cifras de uso se enfrían con ella.</li>
            <li><strong>El precio.</strong> SOL cayó <strong>más de un 95 %</strong> entre 2021 y finales de 2022, y hoy está un 80,8 % por debajo de su máximo de 2025. Esa <Termino slug="volatilidad">volatilidad</Termino> forma parte del activo.</li>
          </ul>
        </div>
        <DisclaimerRiesgo variante="general" />
      </GuiaSeccion>

      {/* ── 10 ── */}
      <GuiaSeccion
        id="preguntas"
        n={10}
        color="cielo"
        rotulo="Dudas sueltas"
        titulo="Preguntas frecuentes sobre Solana"
      >
        <div className="gbc-body sol-preguntas">
          <h3>¿Solana es una buena inversión?</h3>
          <p>Nadie puede asegurarlo. A favor tiene mucho uso y comisiones bajísimas. En contra, que ha perdido más de la mitad de su valor en un año, que crea monedas sin límite y que parte de su actividad son memecoins. No pongas dinero que vayas a necesitar.</p>
          <h3>¿Puede Solana llegar a 1.000 euros?</h3>
          <p>Es posible, pero nadie lo sabe. Con las monedas que circulan hoy valdría unos 597.000 millones de euros, más del triple que Ethereum ahora. Además, cada año hay más SOL: el mismo precio exige cada vez más dinero.</p>
          <h3>¿Cuánto valdrá Solana en 2030?</h3>
          <p>No se puede saber, y quien da una cifra la inventa. Sí se conoce el número de monedas: con la inflación prevista, en 2030 habrá cerca de un 10 % más de SOL que hoy. Todo lo demás depende de cuánta gente lo quiera.</p>
          <h3>¿Por qué está bajando Solana?</h3>
          <p>No hay una causa única demostrada. En 2026 ha caído casi todo el mercado, también Bitcoin y Ethereum. La prensa señala además la salida de dinero de los fondos cotizados y el enfriamiento de las memecoins, que movían buena parte de la red.</p>
          <h3>¿Se puede minar Solana?</h3>
          <p>No. Solana no tiene minería: los bloques los escriben validadores con SOL en fianza. Cualquier aplicación que prometa minar SOL con el móvil es un engaño. Lo que sí existe es delegar SOL en un validador.</p>
          <h3>¿Solana puede superar a Ethereum?</h3>
          <p>En velocidad y número de operaciones ya lo hace. En valor, tendría que multiplicarse por más de cinco con Ethereum quieto. Y en dinero depositado en aplicaciones, Ethereum tiene unas ocho veces más. Puedes comparar las dos con <Link href="/guias/ethereum">la guía de Ethereum</Link>.</p>
          <h3>¿Dónde comprar Solana en España?</h3>
          <p>En un <Termino slug="exchange">exchange</Termino> con licencia MiCA, como Kraken, Bitvavo o Bit2Me. Los tres tienen SOL en euros. Binance ya no da servicio normal en España. Si la vas a sacar a tu cartera, comprueba que eliges la red de Solana.</p>
          <h3>¿Solana es segura?</h3>
          <p>En las paradas de la red los saldos no se han perdido. El peligro está en lo que se firma: webs falsas, permisos y monedas creadas para estafar. También en guardar mal la <Termino slug="seed-phrase">frase de recuperación</Termino>.</p>
        </div>
      </GuiaSeccion>

      {/* ── Anuncio final ── */}
      <GuiaAnuncio producto="portfolio" estado={d.estado} />

      {/* ── QUIZ ── */}
      <section id="quiz" className="gbc-section">
        <div className="gbc-gc">
          <h2 className="sr-only">Comprueba lo que sabes de Solana</h2>
          {d.isRegistered ? <GuideSolanaQuiz /> : <GuideQuizCuenta slug={SLUG} />}
        </div>
      </section>

      <GuiaFinal slug={SLUG}>
        <GuideInteractions {...d.interacciones} />
      </GuiaFinal>

      <Footer />
    </div>
  );
}
