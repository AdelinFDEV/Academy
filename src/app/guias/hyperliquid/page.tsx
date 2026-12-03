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
import GuideHyperliquidOrderBook from "./GuideHyperliquidOrderBook";
import GuideHyperliquidQuiz from "./GuideHyperliquidQuiz";
import "./hyperliquid.css";

export const metadata: Metadata = {
  alternates: { canonical: "/guias/hyperliquid" },
  title: "¿Qué es Hyperliquid? El Exchange de Perpetuos",
  description:
    "Hyperliquid a fondo: el libro de órdenes 100% on-chain, su blockchain con consenso HyperBFT, la capa HyperEVM, el vault HLP y el token HYPE. Con quiz y badge.",
  openGraph: {
    title: "¿Qué es Hyperliquid? El Exchange de Perpetuos que Vive On-Chain",
    description:
      "Libro de órdenes on-chain, HyperBFT, HyperEVM, el vault HLP y el token HYPE. Con simulador de order book, quiz y badge.",
    type: "article",
  },
};

const SECTIONS = [
  { id: "problema", label: "El problema" },
  { id: "como-funciona", label: "Cómo funciona" },
  { id: "estado-actual", label: "Estado 2026" },
  { id: "casos-de-uso", label: "Casos de uso" },
  { id: "glosario", label: "Glosario" },
  { id: "tokenomics", label: "Token HYPE" },
  { id: "riesgos", label: "Riesgos" },
  { id: "quiz", label: "Quiz" },
];

const HERO_STATS = [
  { prefix: "", value: 2024, suffix: "", dec: 0, label: "Año del airdrop\nmasivo de HYPE" },
  { prefix: "", value: 1, suffix: "º", dec: 0, label: "DEX de perpetuos por\nvolumen del mercado" },
  { prefix: "", value: 100, suffix: "%", dec: 0, label: "Libro de órdenes\non-chain" },
  { prefix: "", value: 24, suffix: "/7", dec: 0, label: "Mercado abierto\nsin custodia" },
];

const USES = [
  { icon: "📈", title: "Trading de perpetuos con apalancamiento", desc: "El corazón de Hyperliquid: contratos perpetuos sobre decenas de criptomonedas, con apalancamiento, para especular al alza o a la baja sin fecha de vencimiento.", ex: "BTC-PERP, ETH-PERP, y decenas de pares" },
  { icon: "💱", title: "Mercado spot on-chain", desc: "Además de derivados, permite comprar y vender tokens al contado en su propio libro de órdenes, incluyendo tokens nativos del ecosistema.", ex: "Spot de HYPE y otros activos" },
  { icon: "🏦", title: "Depositar en el vault HLP", desc: "Los usuarios pueden aportar liquidez al Hyperliquidity Provider, el vault que hace de creador de mercado y liquidador, y compartir sus resultados.", ex: "Ganar (o perder) con la actividad del protocolo" },
  { icon: "🧩", title: "Aplicaciones sobre HyperEVM", desc: "Su capa compatible con Ethereum permite desplegar contratos inteligentes y apps DeFi que se conectan directamente con la liquidez del exchange.", ex: "Préstamos, staking, protocolos que usan HYPE" },
  { icon: "🛠️", title: "Builder codes e integraciones", desc: "Otras interfaces y bots pueden construir sobre Hyperliquid y enrutar órdenes, cobrando su propia comisión encima del protocolo base.", ex: "Front-ends de terceros, bots de trading" },
  { icon: "🔓", title: "Operar sin KYC y con autocustodia", desc: "Se conecta con una wallet, sin registro ni entrega de documentos, y los fondos nunca salen del control del usuario como sí ocurre en un exchange centralizado.", ex: "Conectas wallet y operas" },
];

const GLOSSARY_CARDS: TarjetaGiro[] = [
  {
    titulo: "Contrato perpetuo (perp)",
    frente: "El producto estrella de Hyperliquid",
    idea: "Un derivado con **apalancamiento** y **sin fecha de vencimiento**.",
    puntos: ["Replica el precio de un activo, como **BTC**.", "El **funding rate** lo mantiene pegado al precio real."],
  },
  {
    titulo: "Libro de órdenes (CLOB)",
    frente: "¿Cómo se casan compras y ventas?",
    idea: "La lista de **órdenes de compra y venta** a cada precio.",
    puntos: ["Tu orden se cruza con **contrapartidas reales**.", "Hyperliquid lo tiene **entero on-chain**, algo muy difícil."],
  },
  {
    titulo: "Funding rate",
    frente: "El pegamento entre perp y spot",
    idea: "Un **pago periódico** entre largos y cortos.",
    puntos: ["Si el perp va **por encima** del spot, pagan los largos.", "Así el precio del perpetuo **no se despega** del real."],
  },
  {
    titulo: "HLP (Hyperliquidity Provider)",
    frente: "El «lado de la casa», abierto a todos",
    idea: "Un **fondo común** que hace de creador de mercado.",
    puntos: ["Cualquiera puede **depositar** y repartir resultados.", "**No es dinero garantizado**: en días extremos, pierde."],
  },
  {
    titulo: "HyperBFT",
    frente: "El motor de su blockchain",
    idea: "El **consenso propio** de Hyperliquid, con **latencia bajísima**.",
    puntos: ["Confirma operaciones **casi al instante**.", "Permite un libro on-chain **tan rápido como uno centralizado**."],
  },
  {
    titulo: "HyperEVM",
    frente: "La puerta a las apps DeFi",
    idea: "Una capa **compatible con Ethereum** dentro de Hyperliquid.",
    puntos: ["Los desarrolladores despliegan **contratos** conectados a su liquidez.", "Usa **HYPE como gas**."],
  },
];

const RISK_CARDS: TarjetaGiro[] = [
  {
    titulo: "Centralización de validadores",
    frente: "¿On-chain, pero descentralizado?",
    idea: "**Pocos validadores**, muy ligados al equipo fundador.",
    puntos: ["Pocas manos controlando el consenso **es un riesgo**.", "Plantea dudas ante la **censura** y los errores."],
  },
  {
    titulo: "El incidente JELLY",
    frente: "Cuando el protocolo intervino",
    idea: "En 2025, los validadores **cerraron un mercado** a mano.",
    puntos: ["Protegió al **fondo HLP** de grandes pérdidas.", "Pero demostró que **unas pocas manos** pueden pausarlo todo."],
  },
  {
    titulo: "Riesgo regulatorio",
    frente: "Los perpetuos están en la diana",
    idea: "Los derivados con apalancamiento **están muy vigilados**.",
    puntos: ["El acceso desde países como **EE. UU.** está restringido.", "Una acción de un regulador podría **afectarle de lleno**."],
  },
  {
    titulo: "Dependencia del volumen",
    frente: "El valor vive del uso",
    idea: "HYPE depende de las **comisiones del trading**.",
    puntos: ["Con ellas se **recompran tokens**.", "Si el volumen cae, **el motor del token se debilita**."],
  },
];

export default async function HyperliquidPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const SLUG = "hyperliquid";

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
          ¿Qué es Hyperliquid?<br />
          <span className="gbc-hero-gold">El exchange de perpetuos que vive on-chain.</span>
        </h1>
        <p className="gbc-hero-desc">
          Operar con perpetuos siempre había obligado a elegir: la velocidad de un exchange centralizado
          (con custodia y opacidad) o la transparencia de un DEX (lento y con precios malos). Hyperliquid
          se propuso romper ese dilema con una idea difícil: <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>meter un libro de órdenes profesional entero
          dentro de una blockchain</Anotacion>. Esto es qué es, cómo lo consigue y por qué se ha convertido en uno de
          los proyectos más comentados del sector.
        </p>
        <GuideHeroStats stats={HERO_STATS} />
      </header>

      {/* ── SECCIÓN 1: EL PROBLEMA ── FREE */}
      <GuiaSeccion
        id="problema"
        n={1}
        color="cielo"
        rotulo="El problema"
        titulo="El dilema de operar con perpetuos"
        enUnaLinea="Los exchanges centralizados son rápidos pero custodian tu dinero; los descentralizados te dejan la custodia, pero se quedaban cortos para operar derivados."
      >
          <div className="gbc-body">
            <p>
              Los <Anotacion tipo="underline" color="var(--azul)" grosor={2} retraso={200}><strong>contratos perpetuos</strong></Anotacion> son el producto más operado de todo el mercado cripto:
              derivados que permiten apostar al alza o a la baja del precio de una moneda, con apalancamiento y
              sin fecha de caducidad. Casi todo ese volumen se movía en <strong>exchanges centralizados</strong>{" "}
              como Binance: rápidos y cómodos, pero con dos problemas de fondo. <Anotacion tipo="underline" color="var(--coral)" grosor={2} animar={false}>Tú no controlas tus fondos —los
              custodia la empresa— y no ves lo que pasa por dentro.</Anotacion> El colapso de FTX en 2022 recordó a todo el
              mundo lo que puede salir mal cuando confías tu dinero a una caja negra.
            </p>
            <p>
              La alternativa descentralizada, los <strong>DEX</strong>, resolvía la custodia (tú tienes tus
              fondos) pero no encajaba bien con los perpetuos. <Anotacion tipo="underline" color="var(--lila)" grosor={2} retraso={300}>La mayoría usan <strong>AMM</strong> (creadores
              de mercado automáticos)</Anotacion>: pools de liquidez y una fórmula matemática que fija el precio. Funciona
              para intercambios simples, pero para trading serio de derivados —donde importan la profundidad,
              la velocidad y precios finos— se quedaba corto y caro.
            </p>
          </div>

          <div className="gbc-quote">
            <div className="gbc-quote-t">
              «¿Y si un exchange descentralizado pudiera sentirse exactamente igual de rápido que uno
              centralizado, con un libro de órdenes de verdad, pero sin que nadie custodie tu dinero?»
            </div>
            <div className="gbc-quote-a">— La apuesta de Hyperliquid, impulsada por Jeff Yan y Hyperliquid Labs</div>
          </div>

          <div className="gbc-body" style={{ marginTop: 28 }}>
            <p>
              <SimboloEstudio tipo="estrella" margen semilla={7} retraso={200} />
              Esa es la tesis de Hyperliquid. En lugar de conformarse con un AMM, decidió construir lo más
              difícil: un <strong><Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={500}>libro de órdenes completo funcionando 100% on-chain</Anotacion></strong>. Y para que eso
              fuera posible sin ahogarse, no lo montó sobre Ethereum ni otra red existente, sino sobre una{" "}
              <strong> blockchain propia</strong> diseñada desde cero para una sola cosa: aguantar el ritmo
              frenético de un exchange de trading.
            </p>
          </div>
      </GuiaSeccion>

      {/* ── SECCIÓN 2: CÓMO FUNCIONA ── FREE */}
      <GuiaSeccion
        id="como-funciona"
        n={2}
        color="lila"
        rotulo="Cómo funciona"
        titulo="Cómo funciona: un libro de órdenes dentro de una blockchain"
        enUnaLinea="Hyperliquid mantiene un libro de órdenes entero dentro de su propia blockchain: se siente como un exchange centralizado, pero los fondos siguen siendo tuyos."
      >
          <div className="gbc-body">
            <p>
              Para entender Hyperliquid hay que entender primero qué es un <Anotacion tipo="underline" color="var(--azul)" grosor={2} retraso={200}><strong>libro de órdenes</strong></Anotacion>.
              No hay una fórmula que invente el precio: hay dos columnas, las órdenes de <strong>compra</strong>{" "}
              (bids) y las de <strong>venta</strong> (asks) a cada nivel de precio. Cuando lanzas una orden a
              mercado, esta se va cruzando con las contrapartidas reales que hay en el libro. Si tu orden es
              grande, se «come» varios niveles y <Anotacion tipo="underline" color="var(--coral)" grosor={2} animar={false}>acabas pagando un precio medio peor</Anotacion>: eso es el{" "}
              <strong> slippage</strong>. Pruébalo tú mismo:
            </p>
          </div>

          <div className="gbc-ancho">
            <GuideHyperliquidOrderBook />
          </div>

          <div className="gbc-body" style={{ marginTop: 28 }}>
            <p>
              La proeza técnica de Hyperliquid es mantener ese libro —con miles de órdenes cambiando por
              segundo— <strong><Anotacion tipo="box" color="var(--lila)" grosor={2} relleno={[1, 5]} junta retraso={200}>entero on-chain</Anotacion></strong>, sin que ninguna empresa lo gestione en secreto. Lo
              logra con su propia blockchain, la <strong>L1 de Hyperliquid</strong>, cuyo consenso{" "}
              <strong> HyperBFT</strong> confirma las operaciones con una latencia bajísima. El resultado se
              siente como un exchange centralizado —rápido, con órdenes límite, apalancamiento— pero <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={500}>tú nunca
              pierdes la custodia y cada operación es verificable.</Anotacion>
            </p>
          </div>

          <Postit color="amarillo" giro={-1.5}>
            <SimboloEstudio tipo="asterisco" color="naranja" className="postit-esquina" semilla={9} animar={false} />
            <div className="postit-titulo">Dos capas: HyperCore y HyperEVM</div>
            <div className="postit-cuerpo">
              <p>Hyperliquid tiene un núcleo, <em>HyperCore</em>, donde vive el motor de trading (el libro de
              órdenes, los perpetuos, el spot). Y encima añadió <em>HyperEVM</em>, <Anotacion tipo="underline" color="var(--azul)" grosor={2} animar={false}>una capa compatible con
              Ethereum</Anotacion> donde cualquiera puede desplegar aplicaciones DeFi que se conectan directamente con esa
              liquidez. Es como tener el exchange y el «app store» sobre las mismas vías.</p>
            </div>
          </Postit>
      </GuiaSeccion>

      {/* ── Anuncio de media guía ── */}
      <GuiaAnuncio producto="cursos" variante="compacto" estado={isPremium ? "premium" : isRegistered ? "cuenta" : "anonimo"} />

      {/* ── SECCIÓN 3: ESTADO 2026 ── */}
      <GuiaSeccion
        id="estado-actual"
        n={3}
        color="amarillo"
        rotulo="Dónde está hoy"
        titulo="Hyperliquid en 2026: del airdrop de HYPE a líder de los perpetuos"
        enUnaLinea="El airdrop de HYPE del 29 de noviembre de 2024, sin fondos de capital riesgo de por medio, lo consolidó como el mayor DEX de perpetuos por volumen."
      >
          <div className="gbc-body">
            <p>
              Hyperliquid pasó de proyecto de nicho a nombre propio del sector en muy poco tiempo. El punto
              de inflexión fue el <strong>29 de noviembre de 2024</strong>: el lanzamiento de su token{" "}
              <strong> HYPE</strong> con un airdrop que repartió una gran parte del suministro entre los
              usuarios que habían operado en la plataforma. Fue uno de los airdrops más comentados de la
              historia reciente, tanto por su tamaño como por una decisión poco habitual: <Anotacion tipo="underline" color="var(--lila)" grosor={2} retraso={200}>el proyecto no
              había vendido tokens a fondos de capital riesgo</Anotacion>.
            </p>
            <p>
              Desde entonces se ha consolidado como el <strong><Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={500}>mayor DEX de perpetuos por volumen</Anotacion></strong>,
              capturando una porción enorme del trading descentralizado de derivados. En 2025 amplió su
              alcance con el lanzamiento de <strong>HyperEVM</strong>, abriendo la puerta a un ecosistema de
              aplicaciones DeFi construidas sobre su liquidez.
            </p>
          </div>

          <div className="gbc-stats">
            <GuideAnimatedStat end={2024} decimals={0} label="Año del airdrop de HYPE (29 nov)" source="Hyperliquid" />
            <GuideAnimatedStat end={1} suffix="º" decimals={0} label="DEX de perpetuos por volumen" source="Narrativa de mercado 2025–2026" />
            <GuideAnimatedStat end={2025} decimals={0} label="Lanzamiento de la capa HyperEVM" source="Hyperliquid" />
            <GuideAnimatedStat end={0} decimals={0} label="Rondas de financiación con VCs" source="Hyperliquid Labs" />
          </div>

          <Postit color="menta" giro={1.5} className="hl-nota">
            <SimboloEstudio tipo="check" color="menta" className="postit-esquina" semilla={4} animar={false} />
            <div className="postit-titulo">Autofinanciado, sin inversores externos</div>
            <div className="postit-cuerpo">
              <p>A diferencia de casi todos los grandes proyectos cripto, Hyperliquid no levantó rondas con
              fondos de capital riesgo a cambio de una parte del token. El equipo, <em>Hyperliquid Labs</em>,{" "}
              <Anotacion tipo="underline" color="var(--menta)" grosor={2} animar={false}>se autofinanció</Anotacion>, y eso le permitió repartir una porción del suministro mucho mayor entre la
              comunidad. Es parte de por qué su airdrop generó tanto entusiasmo.</p>
            </div>
          </Postit>
      </GuiaSeccion>

      {/* ── SECCIÓN 4: CASOS DE USO ── */}
      <GuiaSeccion
        id="casos-de-uso"
        n={4}
        color="menta"
        rotulo="Para qué sirve"
        titulo="Para qué se usa Hyperliquid"
        enUnaLinea="Nació como exchange de perpetuos y hoy es una pequeña plataforma con varias capas, con aplicaciones construidas sobre su liquidez."
      >
          <div className="gbc-body">
            <p>
              Aunque nació como un exchange de perpetuos, Hyperliquid se ha ido convirtiendo en <Anotacion tipo="underline" color="var(--azul)" grosor={2} retraso={200}>una pequeña
              plataforma con varias capas</Anotacion>. Estos son sus usos principales.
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

      {/* ── SECCIÓN 5: TOKENOMICS HYPE ── */}
      <GuiaSeccion
        id="tokenomics"
        n={5}
        color="cielo"
        rotulo="El token"
        titulo="El token HYPE: comisiones, buybacks y gobernanza"
        enUnaLinea="HYPE paga el gas de HyperEVM, se puede poner en staking y una parte de los ingresos del exchange se dedica a recomprarlo."
      >
          <div className="gbc-body">
            <p>
              HYPE es el token nativo del ecosistema y <Anotacion tipo="underline" color="var(--azul)" grosor={2} animar={false}>cumple varias funciones a la vez</Anotacion>. Es el{" "}
              <strong> gas</strong> que se paga por usar las aplicaciones de HyperEVM, se puede{" "}
              <strong> stakear</strong> para participar en la seguridad de la red, y está pensado como pieza
              central de la gobernanza del protocolo.
            </p>
            <p>
              Pero lo que más atención ha recibido es su relación con las <strong>comisiones</strong>. El
              enorme volumen de trading de Hyperliquid genera muchos ingresos, y una parte se destina a{" "}
              <strong> recomprar HYPE en el mercado</strong> a través del llamado <em>Assistance Fund</em>.
              La idea es que, <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>cuanto más se usa el exchange, más presión de compra recibe el token</Anotacion>, atando su
              valor a la actividad real de la plataforma.
            </p>
          </div>

          <Postit color="amarillo" giro={-1} className="hl-nota">
            <SimboloEstudio tipo="estrella" color="naranja" className="postit-esquina" semilla={15} retraso={300} />
            <div className="postit-titulo">El airdrop que marcó la diferencia</div>
            <div className="postit-cuerpo">
              <p>En noviembre de 2024, Hyperliquid <Anotacion tipo="underline" color="var(--lila)" grosor={2} animar={false}>repartió una porción muy grande del suministro de HYPE
              entre sus usuarios reales</Anotacion>, premiando a quienes habían operado en la plataforma. Al no haber
              vendido tokens a inversores privados, esa distribución hacia la comunidad fue mucho mayor de lo
              habitual — un gesto que reforzó la narrativa de un proyecto «de los usuarios».</p>
            </div>
          </Postit>
      </GuiaSeccion>

      {/* ── SECCIÓN 6: RIESGOS ── */}
      <GuiaSeccion
        id="riesgos"
        n={6}
        color="coral"
        rotulo="Riesgos reales"
        titulo="Lo que puede salir mal: centralización, intervención y regulación"
        enUnaLinea="Para ser tan rápido, Hyperliquid ha sacrificado de momento parte de la descentralización; su reto es abrir el consenso sin perder velocidad."
      >
          <div className="gbc-body">
            <p>
              Hyperliquid es uno de los proyectos más impresionantes a nivel técnico, pero <Anotacion tipo="underline" color="var(--coral)" grosor={2} retraso={200}>eso no lo hace
              inmune a los riesgos</Anotacion>. Antes de sacar conclusiones, conviene mirar las cuatro tensiones que más
              se le señalan.
            </p>
          </div>

          <div className="gbc-fc-section" style={{ padding: 0 }}>
            <h3 className="gbc-title" style={{ fontSize: 20, marginTop: 8 }}>Radar de riesgos</h3>
            <GuideFlipCards cards={RISK_CARDS} tipo="riesgo" />
          </div>

          <Postit color="coral" giro={1.5} className="hl-nota">
            <SimboloEstudio tipo="exclamacion" color="coral" className="postit-esquina" retraso={300} />
            <div className="postit-titulo">La tensión que define su futuro</div>
            <div className="postit-cuerpo">
              <p>Todo se resume en un equilibrio difícil: Hyperliquid ofrece una experiencia de trading
              excepcional, pero para lograr esa velocidad <Anotacion tipo="underline" color="var(--lila)" grosor={2} retraso={500}>ha sacrificado —de momento— parte de la
              descentralización que promete el mundo cripto</Anotacion>. Su reto es abrir el consenso y demostrar que
              puede ser rápido <em>y</em> resistente a la censura a la vez. Esta guía es educativa y no es
              consejo de inversión: infórmate y decide por ti mismo.</p>
            </div>
          </Postit>
      </GuiaSeccion>

      {/* ── Anuncio final: tras el contenido y antes del quiz ── */}
      <GuiaAnuncio producto="diario" estado={isPremium ? "premium" : isRegistered ? "cuenta" : "anonimo"} />

      {/* ── QUIZ ── */}
      <section id="quiz" className="gbc-section">
        <div className="gbc-gc">
          <h2 className="sr-only">Demuestra lo que sabes — 5 preguntas, badge en juego</h2>
          {isRegistered ? <GuideHyperliquidQuiz /> : <GuideQuizCuenta slug={SLUG} />}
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
