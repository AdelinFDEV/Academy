import GuiaSeccion from "@/components/guias/GuiaSeccion";
import type { Metadata } from "next";
import GuiaIndice from "@/components/GuiaIndice";
import GuiaAnuncio from "@/components/GuiaAnuncio";
import { createClient } from "@/lib/supabase/server";
import Footer from "@/components/Footer";
import SiteNav from "@/components/SiteNav";
import GuideHeroStats from "@/components/GuideHeroStats";
import GuideAnimatedStat from "@/components/GuideAnimatedStat";
import GuideSpotlightCards from "@/components/GuideSpotlightCards";
import GuideFlipCards, { type TarjetaGiro } from "@/components/GuideFlipCards";
import GuideInteractions from "@/components/GuideInteractions";
import GuideBreadcrumbJsonLd from "@/components/GuideBreadcrumbJsonLd";
import GuiaFinal from "@/components/GuiaFinal";
import GuideQuizCuenta from "@/components/GuideQuizCuenta";
import Anotacion from "@/components/cuaderno/Anotacion";
import Postit from "@/components/cuaderno/Postit";
import SimboloEstudio from "@/components/cuaderno/SimboloEstudio";
import GuideXrpConsensus from "./GuideXrpConsensus";
import GuideXrpQuiz from "./GuideXrpQuiz";
import "./xrp.css";

export const metadata: Metadata = {
  alternates: { canonical: "/guias/xrp" },
  title: "¿Qué es XRP y Ripple? El Activo Puente de Pagos",
  description:
    "XRP, Ripple y el XRP Ledger a fondo: empresa contra activo, el consenso sin minería del XRPL, XRP como moneda puente, el juicio con la SEC y el escrow.",
  openGraph: {
    title: "¿Qué es XRP y Ripple? El Activo Puente para Pagos Globales",
    description:
      "Ripple vs XRP vs XRPL, consenso RPCA/UNL, moneda puente y ODL, el caso SEC y el escrow. Con simulador de consenso, quiz y badge.",
    type: "article",
  },
};

const SECTIONS = [
  { id: "problema", label: "El problema" },
  { id: "como-funciona", label: "Cómo funciona" },
  { id: "estado-actual", label: "Estado 2026" },
  { id: "casos-de-uso", label: "Casos de uso" },
  { id: "glosario", label: "Glosario" },
  { id: "tokenomics", label: "Tokenomics" },
  { id: "riesgos", label: "Riesgos" },
  { id: "quiz", label: "Quiz" },
];

const HERO_STATS = [
  { prefix: "", value: 2012, suffix: "", dec: 0, label: "Año de creación\ndel XRP Ledger" },
  { prefix: "", value: 4, suffix: "s", dec: 0, label: "Segundos en cerrar\ncada ledger (aprox.)" },
  { prefix: "", value: 100, suffix: "B", dec: 0, label: "XRP preminados\nal inicio" },
  { prefix: "", value: 2023, suffix: "", dec: 0, label: "Fallo clave del\ncaso SEC (jueza Torres)" },
];

const USES = [
  { icon: "🌍", title: "Pagos transfronterizos", desc: "Mover valor entre países en segundos y con comisiones ínfimas, evitando la lentitud y el coste de la red bancaria tradicional (SWIFT y bancos corresponsales).", ex: "Remesas, pagos B2B internacionales" },
  { icon: "🌉", title: "Liquidez bajo demanda (ODL)", desc: "Usar XRP como moneda puente para no tener dinero inmovilizado en cuentas por todo el mundo: se convierte a XRP, se mueve y se cambia a la divisa destino al instante.", ex: "Corredores de pagos, fintech" },
  { icon: "💵", title: "RLUSD, la stablecoin de Ripple", desc: "Ripple lanzó su propia stablecoin anclada al dólar, que convive con XRP en el ecosistema y refuerza los casos de uso de pagos y DeFi sobre el XRPL.", ex: "Pagos estables, colateral" },
  { icon: "🏛️", title: "Bancos centrales y CBDCs", desc: "Ripple ofrece tecnología basada en el XRP Ledger para que bancos centrales emitan y gestionen monedas digitales (CBDCs) en plataformas dedicadas.", ex: "Pilotos de moneda digital soberana" },
  { icon: "🧱", title: "Tokenización de activos", desc: "El XRP Ledger incorpora funciones nativas para emitir tokens y activos del mundo real, buscando un hueco en la ola de tokenización que persigue todo el sector.", ex: "Activos del mundo real (RWA)" },
  { icon: "⚡", title: "Micropagos y DEX nativo", desc: "El XRPL tiene un exchange descentralizado integrado desde su diseño y comisiones minúsculas, lo que lo hace apto para micropagos e intercambios directos entre activos.", ex: "DEX on-ledger, micropagos" },
];

const GLOSSARY_CARDS: TarjetaGiro[] = [
  {
    titulo: "XRP Ledger (XRPL)",
    frente: "¿Dónde vive XRP?",
    idea: "Una blockchain **pública** pensada para **pagos rápidos y baratos**.",
    puntos: ["Funciona desde **2012** y gasta muy poca energía.", "Es **independiente de Ripple**: cualquiera puede validar o construir en ella."],
  },
  {
    titulo: "RPCA (consenso)",
    frente: "¿Cómo se ponen de acuerdo sin minar?",
    idea: "Los validadores **comparan versiones** del registro hasta coincidir.",
    puntos: ["Con un **80 % de acuerdo**, el registro se cierra.", "Por eso confirma **en segundos** y casi sin gastar luz."],
  },
  {
    titulo: "UNL (Unique Node List)",
    frente: "¿En quién confía cada nodo?",
    idea: "La **lista de validadores** en los que confía un nodo.",
    puntos: ["Cada operador **elige la suya**.", "Cómo se reparten estas listas es la clave del debate sobre la **descentralización**."],
  },
  {
    titulo: "Validador",
    frente: "¿Quién mantiene la red honesta?",
    idea: "Un servidor que **propone y confirma** las transacciones.",
    puntos: ["A diferencia de un minero, **no cobra** recompensa por bloque.", "Los llevan **universidades, empresas y particulares**."],
  },
  {
    titulo: "Escrow",
    frente: "El candado sobre el XRP de Ripple",
    idea: "Un mecanismo que **bloquea XRP** y lo suelta por fechas.",
    puntos: ["Cada mes se libera un tramo; **lo que no se usa, vuelve** al candado.", "Da previsibilidad, pero muestra **cuánto XRP controla Ripple**."],
  },
  {
    titulo: "Moneda puente (bridge)",
    frente: "¿Qué papel juega XRP en un pago?",
    idea: "Hace de **intermediario**: dólar → XRP → euro, en segundos.",
    puntos: ["Evita tener **dinero parado** en cada divisa.", "Es la base de **On-Demand Liquidity (ODL)**."],
  },
];

const RISK_CARDS: TarjetaGiro[] = [
  {
    titulo: "Centralización e influencia de Ripple",
    frente: "El punto más criticado",
    idea: "Una sola empresa **pesa demasiado** en XRP.",
    puntos: ["Ripple ha tenido **gran parte del suministro**.", "Y durante años, mucho peso en la **lista de validadores por defecto**."],
  },
  {
    titulo: "Dependencia del escrow y las ventas",
    frente: "Una oferta que gotea desde arriba",
    idea: "Las ventas de Ripple pueden **presionar el precio**.",
    puntos: ["Cada mes sale XRP **del escrow**.", "El ecosistema depende de las **decisiones de una compañía**."],
  },
  {
    titulo: "Incertidumbre regulatoria",
    frente: "Tras la SEC, no todo está cerrado",
    idea: "El fallo de 2023 fue una **victoria solo parcial**.",
    puntos: ["Las leyes cripto **siguen cambiando** en EE. UU. y fuera.", "Un cambio puede afectar a **cómo se usa o cotiza** XRP."],
  },
  {
    titulo: "Competencia en su propio terreno",
    frente: "Los pagos globales están en disputa",
    idea: "Otros quieren **resolver el mismo problema**.",
    puntos: ["Stablecoins, **SWIFT renovado**, otras blockchains y monedas de bancos centrales.", "XRP necesita **adopción real** para no quedarse atrás."],
  },
];

export default async function XrpPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const SLUG = "xrp";

  const [profileResult, likesResult, savedResult, sharesResult] = await Promise.all([
    user
      ? supabase.from("profiles").select("full_name, role").eq("id", user.id).single()
      : Promise.resolve({ data: null }),
    supabase.from("guide_likes").select("id", { count: "exact", head: true }).eq("guide_slug", SLUG),
    user
      ? supabase.from("guide_saves").select("id").eq("guide_slug", SLUG).eq("user_id", user.id).maybeSingle()
      : Promise.resolve({ data: null }),
    supabase.from("guide_shares").select("id", { count: "exact", head: true }).eq("guide_slug", SLUG),
  ]);

  const profileData = profileResult.data;
  const role = profileData?.role ?? "free";
  const isPremium = role === "premium" || role === "admin";
  const isAdmin = role === "admin";
  const userName = profileData?.full_name || user?.email?.split("@")[0] || "Usuario";
  const isRegistered = !!user;

  let initialLiked = false;
  if (user) {
    const { data: likeRow } = await supabase
      .from("guide_likes").select("id").eq("guide_slug", SLUG).eq("user_id", user.id).maybeSingle();
    initialLiked = !!likeRow;
  }
  const initialLikes  = (likesResult as { count?: number | null }).count ?? 0;
  const initialSaved  = !!(savedResult as { data?: unknown }).data;
  const initialShares = (sharesResult as { count?: number | null }).count ?? 0;

  return (
    <div className="gbc-wrap">
      <GuideBreadcrumbJsonLd slug={SLUG} />

      <SiteNav user={!!user} isPremium={isPremium} userName={user ? userName : undefined} isAdmin={isAdmin} />

      <GuiaIndice slug={SLUG} secciones={SECTIONS} />

      {/* Hero */}
      <header className="gbc-hero">
        <h1 className="gbc-hero-title">
          ¿Qué es XRP y Ripple?<br />
          <span className="gbc-hero-gold">El activo puente para mover dinero por el mundo.</span>
        </h1>
        <p className="gbc-hero-desc">
          Enviar dinero de un país a otro sigue tardando días y costando una fortuna en comisiones. XRP nació
          para arreglar exactamente eso: <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>ser el activo intermedio que mueve valor entre divisas en segundos.</Anotacion>{" "}
          Pero pocos proyectos generan tanta confusión: qué es Ripple, qué es XRP, qué es el XRP Ledger y por
          qué se pasó años enfrentado a la SEC. Esta guía avanzada lo aclara todo, hasta el mecanismo de
          consenso que lo hace funcionar sin minería.
        </p>
        <GuideHeroStats stats={HERO_STATS} />
      </header>

      {/* ── SECCIÓN 1: EL PROBLEMA ── FREE */}
      <GuiaSeccion
        id="problema"
        n={1}
        color="cielo"
        rotulo="El problema"
        titulo="El problema: mover dinero entre países es lento y caro"
        enUnaLinea="Ripple es la empresa, XRP la moneda y el XRP Ledger la red; la idea es usar XRP como moneda puente para no tener dinero parado en cada país."
      >
          <div className="gbc-body">
            <p>
              Enviar un pago internacional en 2026 sigue siendo sorprendentemente arcaico. El sistema
              tradicional se apoya en una cadena de <strong>bancos corresponsales</strong> conectados por la red
              de mensajería <strong>SWIFT</strong>. Para que funcione, los bancos mantienen dinero inmovilizado
              en cuentas por todo el mundo —las llamadas <strong>nostro/vostro</strong>— por si hace falta pagar
              en cada divisa. El resultado: <Anotacion tipo="underline" color="var(--coral)" grosor={2} retraso={200}>transferencias que tardan de uno a varios días, comisiones altas y
              billones de dólares parados sin hacer nada</Anotacion>.
            </p>
            <p>
              <SimboloEstudio tipo="estrella" margen semilla={7} retraso={200} />
              Aquí es donde conviene separar tres conceptos que casi todo el mundo mezcla. <Anotacion tipo="bracket" lados="left" color="var(--lila)" relleno={[2, 6, 2, 6]} iteraciones={1}><strong>Ripple</strong>{" "}
              es una <em>empresa</em> (antes Ripple Labs) que vende soluciones de pago a instituciones
              financieras. <strong>XRP</strong> es un <em>activo digital</em>. Y el <strong>XRP Ledger (XRPL)</strong>{" "}
              es la <em>blockchain</em> pública y descentralizada donde vive XRP. Ripple usa XRP y el XRPL en sus
              productos, pero <Anotacion tipo="underline" color="var(--menta)" grosor={2} animar={false}>la red seguiría existiendo aunque Ripple desapareciera</Anotacion>.</Anotacion>
            </p>
          </div>

          <div className="gbc-quote">
            <div className="gbc-quote-t">
              «El dinero debería moverse tan rápido y tan barato como la información. Si internet mueve datos en
              segundos, ¿por qué un pago internacional tarda días?»
            </div>
            <div className="gbc-quote-a">— La motivación detrás del XRP Ledger y su uso como moneda puente</div>
          </div>

          <div className="gbc-body" style={{ marginTop: 28 }}>
            <p>
              La propuesta de XRP es actuar como <Anotacion tipo="box" color="var(--lila)" grosor={2} relleno={[1, 5]} junta retraso={200}><strong>moneda puente</strong></Anotacion>: en vez de tener euros parados en
              una cuenta en Europa y dólares en otra en EE. UU., un pago se convierte a XRP, viaja por el XRPL en
              segundos y se cambia a la divisa destino al llegar. <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={600}>No hace falta prefinanciar cuentas por medio
              mundo.</Anotacion> Esa es, en una frase, la idea que da sentido a todo lo demás.
            </p>
          </div>
      </GuiaSeccion>

      {/* ── SECCIÓN 2: CÓMO FUNCIONA ── FREE */}
      <GuiaSeccion
        id="como-funciona"
        n={2}
        color="lila"
        rotulo="Cómo funciona"
        titulo="Cómo funciona: consenso sin minería"
        enUnaLinea="No hay minería: una lista de validadores se pone de acuerdo en unos segundos, y por eso el XRP Ledger es rápido, barato y gasta muy poca energía."
      >
          <div className="gbc-body">
            <p>
              El XRP Ledger no funciona como Bitcoin. <Anotacion tipo="underline" color="var(--lila)" grosor={2} retraso={200}>No hay <strong>minería</strong> ni prueba de trabajo</Anotacion>, no
              hay competencia por resolver acertijos ni recompensa de bloque. En su lugar usa un mecanismo de
              consenso propio, el <strong>RPCA</strong> (Ripple Protocol Consensus Algorithm), ejecutado por un
              conjunto de <strong>validadores</strong> independientes.
            </p>
            <p>
              La clave está en la <Anotacion tipo="box" color="var(--lila)" grosor={2} relleno={[1, 5]} junta retraso={500}><strong>UNL</strong></Anotacion> (Unique Node List): <Anotacion tipo="underline" color="var(--azul)" grosor={2} animar={false}>la lista de validadores en los que
              cada nodo decide confiar</Anotacion>. En cada ronda, los validadores proponen su versión del ledger y la van
              ajustando hasta que una <strong><Anotacion tipo="underline" color="var(--lila)" grosor={2} animar={false}>supermayoría —en torno al 80%—</Anotacion></strong> coincide. En ese momento el
              ledger se cierra, de forma irreversible, y se abre el siguiente. Todo el proceso dura unos pocos
              segundos. Pruébalo:
            </p>
          </div>

          <div className="gbc-ancho">
            <GuideXrpConsensus />
          </div>

          <div className="gbc-body" style={{ marginTop: 28 }}>
            <p>
              Este diseño explica las tres grandes cualidades del XRPL. Es <strong>rápido</strong>: cierra un
              ledger cada 3–5 segundos. Es <strong>barato</strong>: la comisión por transacción es una fracción
              minúscula de un céntimo, y además se <em>destruye</em>, no va a nadie. Y es de <strong>bajísimo
              consumo energético</strong>, porque no gasta electricidad en minar. El precio a pagar es distinto: <Anotacion tipo="underline" color="var(--coral)" grosor={2} retraso={200}>la seguridad no descansa en el
              poder de cómputo, sino en la <strong>diversidad e independencia de los validadores</strong></Anotacion> — justo
              el punto donde más se le critica, como veremos.
            </p>
          </div>

          <Postit color="amarillo" giro={-1.5}>
            <SimboloEstudio tipo="asterisco" color="naranja" className="postit-esquina" semilla={9} retraso={400} />
            <div className="postit-titulo">Un detalle importante: la comisión se quema</div>
            <div className="postit-cuerpo">
              <p>Cada transacción en el XRPL <Anotacion tipo="underline" color="var(--azul)" grosor={2} animar={false}>destruye una cantidad diminuta de XRP como comisión</Anotacion> (no se la queda
              ningún validador). Es una defensa anti-spam y, a la vez, hace que el suministro total de XRP sea
              muy levemente <em>deflacionario</em> con el tiempo.</p>
            </div>
          </Postit>
      </GuiaSeccion>

      {/* ── Anuncio de media guía ── */}
      <GuiaAnuncio producto="cursos" variante="compacto" estado={isPremium ? "premium" : isRegistered ? "cuenta" : "anonimo"} />

      {/* ── SECCIÓN 3: ESTADO 2026 (SEC) ── */}
      <GuiaSeccion
        id="estado-actual"
        n={3}
        color="amarillo"
        rotulo="Dónde está hoy"
        titulo="XRP en 2026: la larga sombra del caso SEC"
        enUnaLinea="En julio de 2023 una jueza dictó que vender XRP en exchanges no era una oferta de valores, y esa victoria parcial despejó buena parte de la incertidumbre."
      >
          <div className="gbc-body">
            <p>
              No se puede entender XRP sin su batalla legal. A finales de <strong>2020</strong>, la{" "}
              <strong> SEC</strong> (el regulador de valores de EE. UU.) demandó a Ripple alegando que había
              vendido XRP como un <strong><Anotacion tipo="underline" color="var(--azul)" grosor={2} retraso={200}>valor no registrado</Anotacion></strong> (una <em>security</em>). La noticia
              hundió el precio y provocó que varios exchanges estadounidenses suspendieran XRP.
            </p>
            <p>
              <SimboloEstudio tipo="nb" margen semilla={5} retraso={200} />
              En <strong>julio de 2023</strong>, la jueza <strong>Analisa Torres</strong> emitió un fallo
              matizado y muy comentado: <Anotacion tipo="underline" color="var(--lila)" grosor={2} retraso={500}>las <strong>ventas programáticas</strong> de XRP en exchanges (a
              compradores anónimos) <strong>no</strong> constituyeron una oferta de valores</Anotacion>, mientras que{" "}
              <Anotacion tipo="underline" color="var(--lila)" grosor={2} animar={false}>ciertas <strong>ventas institucionales</strong> directas <strong>sí</strong></Anotacion>. Fue interpretado
              como una victoria parcial clave para Ripple, y XRP recuperó protagonismo. En los años
              siguientes el caso fue resolviéndose (sanciones y fin de los recursos), despejando parte de la
              incertidumbre.
            </p>
          </div>

          <div className="gbc-stats">
            <GuideAnimatedStat end={2020} decimals={0} label="Año de la demanda de la SEC" source="SEC vs. Ripple" />
            <GuideAnimatedStat end={2023} decimals={0} label="Fallo parcial de la jueza Torres" source="Tribunal del Distrito Sur de Nueva York" />
            <GuideAnimatedStat end={2012} decimals={0} label="Lanzamiento del XRP Ledger" source="XRP Ledger" />
            <GuideAnimatedStat end={100} suffix="B" decimals={0} label="XRP creados al inicio (preminados)" source="XRP Ledger" />
          </div>

          <Postit color="menta" giro={1.5} className="xrp-nota">
            <SimboloEstudio tipo="check" color="menta" className="postit-esquina" semilla={4} animar={false} />
            <div className="postit-titulo">Por qué fue tan relevante ese fallo</div>
            <div className="postit-cuerpo">
              <p>Más allá de XRP, la distinción entre venta programática e institucional se siguió muy de
              cerca en toda la industria, porque tocaba la gran pregunta: <Anotacion tipo="underline" color="var(--azul)" grosor={2} animar={false}>¿cuándo un criptoactivo es un
              valor?</Anotacion> Esta guía es educativa y no es asesoramiento legal ni financiero.</p>
            </div>
          </Postit>
      </GuiaSeccion>

      {/* ── SECCIÓN 4: CASOS DE USO ── */}
      <GuiaSeccion
        id="casos-de-uso"
        n={4}
        color="menta"
        rotulo="Para qué sirve"
        titulo="Para qué se usa XRP y el XRP Ledger"
        enUnaLinea="El foco siguen siendo los pagos y las instituciones financieras, aunque el XRP Ledger ha ido sumando otras capacidades."
      >
          <div className="gbc-body">
            <p>
              <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={200}>El foco de XRP siempre han sido los pagos y las instituciones financieras</Anotacion>, pero el XRP Ledger
              ha ido sumando capacidades. Estos son sus usos principales.
            </p>
          </div>
          <GuideSpotlightCards uses={USES} />
      </GuiaSeccion>

      {/* ── GLOSARIO: FLASHCARDS ── */}
      <section id="glosario" className="gbc-fc-section">
        <div className="gbc-gc">
          <div className="gbc-ey">Glosario</div>
          <h2 className="gbc-title">Términos clave</h2>
          <GuideFlipCards cards={GLOSSARY_CARDS} />
        </div>
      </section>

      {/* ── SECCIÓN 5: TOKENOMICS ── */}
      <GuiaSeccion
        id="tokenomics"
        n={5}
        color="cielo"
        rotulo="El token"
        titulo="Tokenomics: 100.000 millones preminados y el escrow"
        enUnaLinea="Los 100.000 millones de XRP se crearon de golpe en 2012, y Ripple guarda la mayor parte de los suyos en un escrow que libera un tramo cada mes."
      >
          <div className="gbc-body">
            <p>
              A diferencia de Bitcoin, XRP <strong><Anotacion tipo="circle" junta retraso={200}>no se mina</Anotacion></strong>: los <strong>100.000 millones</strong>{" "}
              de XRP se crearon de golpe al inicio, en 2012. Una gran parte se entregó a la empresa Ripple
              para financiar el desarrollo y la adopción del ecosistema. <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={500}>Esto es, a la vez, su mayor
              eficiencia y su mayor polémica.</Anotacion>
            </p>
            <p>
              Para dar previsibilidad y calmar el miedo a que Ripple vendiera todo de golpe, en 2017 la
              empresa bloqueó la mayor parte de su XRP en un <strong><Anotacion tipo="underline" color="var(--azul)" grosor={2} animar={false}>escrow</Anotacion></strong> dentro del propio XRPL.{" "}
              <Anotacion tipo="underline" color="var(--lila)" grosor={2} animar={false}>El mecanismo libera un tramo cada mes</Anotacion>; lo que no se usa se vuelve a bloquear. Así el mercado
              sabe, más o menos, cuánto XRP puede entrar en circulación. Además, como cada transacción{" "}
              <strong> quema</strong> una fracción de XRP, la oferta total desciende muy lentamente con el
              tiempo.
            </p>
          </div>

          <Postit color="amarillo" giro={-1} className="xrp-nota">
            <SimboloEstudio tipo="nb" color="naranja" className="postit-esquina" semilla={8} animar={false} />
            <div className="postit-titulo">La otra cara del preminado</div>
            <div className="postit-cuerpo">
              <p>El preminado hizo a XRP eficiente y sin coste energético, pero también <Anotacion tipo="underline" color="var(--lila)" grosor={2} animar={false}>concentró una parte
              enorme del suministro en una sola empresa</Anotacion>. El escrow aporta transparencia sobre el calendario
              de liberación, aunque no elimina la crítica de fondo: buena parte del XRP depende de las
              decisiones de Ripple.</p>
            </div>
          </Postit>
      </GuiaSeccion>

      {/* ── SECCIÓN 6: RIESGOS ── */}
      <GuiaSeccion
        id="riesgos"
        n={6}
        color="coral"
        rotulo="Riesgos reales"
        titulo="Lo que puede salir mal: centralización, escrow y regulación"
        enUnaLinea="XRP es rápido y barato, pero depende de una empresa y de un grupo de validadores más de lo que muchos entienden por descentralizado."
      >
          <div className="gbc-body">
            <p>
              XRP resuelve un problema real y tiene una tecnología sólida, pero <Anotacion tipo="underline" color="var(--coral)" grosor={2} retraso={200}>arrastra tensiones que llevan
              años en el centro del debate</Anotacion>. Estas son las cuatro que más se le señalan.
            </p>
          </div>

          <div className="gbc-fc-section" style={{ padding: 0 }}>
            <h3 className="gbc-title" style={{ fontSize: 20, marginTop: 8 }}>Radar de riesgos</h3>
            <GuideFlipCards cards={RISK_CARDS} tipo="riesgo" />
          </div>

          <Postit color="coral" giro={1.5} className="xrp-nota">
            <SimboloEstudio tipo="exclamacion" color="coral" className="postit-esquina" retraso={300} />
            <div className="postit-titulo">La pregunta de fondo</div>
            <div className="postit-cuerpo">
              <p>Todo se reduce a una tensión: XRP ofrece una solución rapidísima y barata para los pagos
              globales, pero <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={500}>lo hace apoyándose en un modelo mucho más ligado a una empresa y a un conjunto de
              validadores de lo que muchos consideran «descentralizado»</Anotacion>. Su futuro depende de ganar adopción
              real y de que la red siga abriéndose. Esta guía es educativa y no es consejo de inversión:
              infórmate y decide por ti mismo.</p>
            </div>
          </Postit>
      </GuiaSeccion>

      {/* ── Anuncio final: tras el contenido y antes del quiz ── */}
      <GuiaAnuncio producto="portfolio" estado={isPremium ? "premium" : isRegistered ? "cuenta" : "anonimo"} />

      {/* ── QUIZ ── */}
      <section id="quiz" className="gbc-section">
        <div className="gbc-gc">
          <h2 className="sr-only">Demuestra lo que sabes — 5 preguntas, badge en juego</h2>
          {isRegistered ? <GuideXrpQuiz /> : <GuideQuizCuenta slug={SLUG} />}
        </div>
      </section>

      <GuiaFinal slug={SLUG}>
        <GuideInteractions
              guideSlug={SLUG}
              initialLikes={initialLikes}
              initialLiked={initialLiked}
              initialSaved={initialSaved}
              initialShares={initialShares}
              isLoggedIn={isRegistered}
            />
      </GuiaFinal>


      <Footer />
    </div>
  );
}
