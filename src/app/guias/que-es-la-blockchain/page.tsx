import GuiaSeccion from "@/components/guias/GuiaSeccion";
import type { Metadata } from "next";
import GuiaIndice from "@/components/GuiaIndice";
import Link from "next/link";
import GuiaAnuncio from "@/components/GuiaAnuncio";
import { createClient } from "@/lib/supabase/server";
import Footer from "@/components/Footer";
import SiteNav from "@/components/SiteNav";
import GuideHeroStats from "@/components/GuideHeroStats";
import GuideCharts from "./GuideCharts";
import GuideQuiz from "./GuideQuiz";
import GuideMineBlock from "./GuideMineBlock";
import GuideDefiChart from "./GuideDefiChart";
import GuideQuantumGame from "@/components/GuideQuantumGame";
import GuideAnimatedStat from "@/components/GuideAnimatedStat";
import GuideSpotlightCards from "@/components/GuideSpotlightCards";
import GuideInteractions from "@/components/GuideInteractions";
import GuideFlipCards, { type TarjetaGiro } from "@/components/GuideFlipCards";
import GuideBreadcrumbJsonLd from "@/components/GuideBreadcrumbJsonLd";
import GuiaFinal from "@/components/GuiaFinal";
import GuideQuizCuenta from "@/components/GuideQuizCuenta";
import Anotacion from "@/components/cuaderno/Anotacion";
import Postit from "@/components/cuaderno/Postit";
import SimboloEstudio from "@/components/cuaderno/SimboloEstudio";
import "./que-es-la-blockchain.css";

export const metadata: Metadata = {
  alternates: { canonical: "/guias/que-es-la-blockchain" },
  title: "¿Qué es la Blockchain? Guía Completa 2026",
  description:
    "De Satoshi al presente: qué es la blockchain, cómo funciona, por qué es imposible de falsificar y cuál es su futuro ante la computación cuántica. Datos de 2026.",
  openGraph: {
    title: "¿Qué es la Blockchain? Guía Completa 2026",
    description: "Historia, funcionamiento, estado actual ($2.17T market cap) y amenaza cuántica. Con quiz, flashcards y badge.",
    type: "article",
  },
};

const GLOSARIO_CARDS: TarjetaGiro[] = [
  {
    titulo: "Blockchain",
    frente: "¿Qué es, en una línea?",
    idea: "Un **registro compartido** de bloques encadenados.",
    puntos: ["Cada bloque va unido al anterior con **criptografía**.", "**Nadie** lo controla en solitario."],
  },
  {
    titulo: "Hash",
    frente: "La huella digital de un dato",
    idea: "Convierte cualquier dato en una **cadena de longitud fija**.",
    puntos: ["Cambia **un solo byte** y el hash cambia entero.", "Así se detecta **cualquier alteración**."],
  },
  {
    titulo: "Nodo",
    frente: "Cada ordenador de la red",
    idea: "Un participante que **guarda una copia** de la blockchain.",
    puntos: ["Comprueba que las transacciones **son válidas**.", "Cuantos más nodos, **más difícil de tumbar**."],
  },
  {
    titulo: "Consenso",
    frente: "¿Quién decide qué es verdad?",
    idea: "Cómo la red **se pone de acuerdo** sin un árbitro.",
    puntos: ["Todos acaban con **el mismo registro**.", "Las dos vías más usadas: **trabajo** y **participación**."],
  },
  {
    titulo: "Proof of Work",
    frente: "Competir con potencia de cálculo",
    idea: "Para añadir un bloque hay que **resolver un acertijo** costoso.",
    puntos: ["Gasta **mucha electricidad**: eso lo protege.", "Es el sistema de **Bitcoin**."],
  },
  {
    titulo: "Smart Contract",
    frente: "Un programa que se cumple solo",
    idea: "Código en la blockchain que **se ejecuta solo**.",
    puntos: ["Sus condiciones **no se pueden cambiar** una vez publicado.", "Si el código tiene un fallo, **el fallo también se cumple**."],
  },
  {
    titulo: "Wallet",
    frente: "Dónde «guardas» tus criptos",
    idea: "Un programa que **gestiona tus claves** y firma por ti.",
    puntos: ["**No guarda monedas**: guarda las claves.", "Quien tiene la clave, **tiene el dinero**."],
  },
  {
    titulo: "DeFi",
    frente: "Finanzas sin banco",
    idea: "**Finanzas descentralizadas**: préstamos, cambios y ahorro sin bancos.",
    puntos: ["Funciona con **contratos inteligentes**.", "Sin intermediario, pero también **sin a quién reclamar**."],
  },
];

const BLOCK_FLOW_CARDS: TarjetaGiro[] = [
  {
    titulo: "La transacción",
    frente: "Alice envía 0,5 BTC a Bob",
    idea: "Alice **firma** el envío con su **clave privada**.",
    puntos: ["La firma prueba que lo autoriza **sin revelar la clave**.", "Los nodos comprueban **saldo y firma**."],
  },
  {
    titulo: "El bloque",
    frente: "Las transacciones se agrupan",
    idea: "Las válidas se meten en un **bloque** con su huella.",
    puntos: ["Lleva el **hash del bloque anterior**: así se encadenan.", "Si cambias **una coma**, la huella cambia entera."],
  },
  {
    titulo: "El consenso",
    frente: "¿Cuál es el bloque bueno?",
    idea: "La red **se pone de acuerdo** en el siguiente bloque.",
    puntos: ["**Prueba de trabajo**: los mineros compiten con cálculo.", "**Prueba de participación**: validadores con dinero en garantía."],
  },
  {
    titulo: "La inmutabilidad",
    frente: "¿Se puede cambiar el pasado?",
    idea: "Alterar un bloque obliga a **rehacer todos los siguientes**.",
    puntos: ["En Bitcoin haría falta **más del 51 %** de la potencia.", "Costaría **miles de millones** en máquinas y luz."],
  },
];

const HERO_STATS = [
  { prefix: "$", value: 2.17, suffix: "T", dec: 2, label: "Capitalización\ncrypto global" },
  { prefix: "", value: 350, suffix: "M+", dec: 0, label: "Usuarios activos\nestimados 2026" },
  { prefix: "$", value: 71.77, suffix: "B", dec: 2, label: "Total Value Locked\nen DeFi" },
  { prefix: "$", value: 32, suffix: "B+", dec: 0, label: "Activos reales\ntokenizados (RWA)" },
  { prefix: "", value: 15000, suffix: "+", dec: 0, label: "Proyectos activos\nen blockchain" },
];

const SECTIONS = [
  { id: "origen", label: "Origen" },
  { id: "como-funciona", label: "Cómo funciona" },
  { id: "estado-actual", label: "Estado 2026" },
  { id: "para-que-sirve", label: "Usos reales" },
  { id: "flashcards", label: "Flashcards" },
  { id: "potencial", label: "Potencial" },
  { id: "computacion-cuantica", label: "Amenaza cuántica" },
  { id: "quiz", label: "Quiz" },
];

const TIMELINE = [
  { yr: "1991", ev: "La idea precursora", desc: "Stuart Haber y W. Scott Stornetta publican el primer concepto de documento con marca de tiempo inmutable encadenada criptográficamente." },
  { yr: "2008", ev: "El whitepaper de Satoshi", desc: "El seudónimo Satoshi Nakamoto publica «Bitcoin: A Peer-to-Peer Electronic Cash System». La blockchain nace como soporte de Bitcoin." },
  { yr: "2009", ev: "Bloque génesis", desc: "El 3 de enero se mina el primer bloque de Bitcoin. El mensaje embebido: «Chancellor on brink of second bailout for banks» — un manifiesto de época." },
  { yr: "2015", ev: "Ethereum y los smart contracts", desc: "Vitalik Buterin lanza Ethereum. La blockchain deja de ser solo dinero y se convierte en plataforma programable." },
  { yr: "2020", ev: "El verano DeFi", desc: "Protocolos como Uniswap, Compound y Aave explotan. El TVL en DeFi pasa de $1B a $15B en meses." },
  { yr: "2021", ev: "Mainstream y NFTs", desc: "Bitcoin supera los $64,000. Los NFTs generan $25B en volumen. PayPal, Visa y Tesla integran crypto en sus balances." },
  { yr: "2022", ev: "Ethereum Merge", desc: "Ethereum migra de Proof of Work a Proof of Stake, reduciendo su consumo energético un 99.95%." },
  { yr: "2024", ev: "ETFs de Bitcoin en EE.UU.", desc: "La SEC aprueba los primeros ETFs spot de Bitcoin. En 10 días de trading se acumulan más de $10B en activos." },
  { yr: "2026", ev: "Tokenización masiva", desc: "El mercado de Real World Assets (RWA) tokenizados supera los $32B. BlackRock, JPMorgan y Santander operan activamente en cadena." },
];

const USES = [
  { icon: "💸", title: "Transferencias globales", desc: "Enviar dinero a cualquier parte del mundo en minutos, sin bancos, con fees de céntimos.", ex: "Bitcoin Lightning, Stellar" },
  { icon: "🏦", title: "DeFi: Banca sin bancos", desc: "Préstamos, intereses y trading descentralizado. $71.77B en valor bloqueado operando 24/7.", ex: "Aave, Uniswap, Curve" },
  { icon: "🏠", title: "Tokenización de activos reales", desc: "Inmuebles, bonos, materias primas y arte tokenizados. El mercado RWA ya supera los $32B.", ex: "Ondo Finance, Maple, RealT" },
  { icon: "🆔", title: "Identidad soberana", desc: "Credenciales digitales que el usuario controla, sin depender de ninguna empresa o gobierno.", ex: "Polygon ID, Sovrin" },
  { icon: "🗳️", title: "Gobernanza y DAOs", desc: "Organizaciones autónomas donde los poseedores de tokens votan decisiones de protocolo.", ex: "MakerDAO, Uniswap DAO" },
  { icon: "🎮", title: "Gaming y metaverso", desc: "Propiedad real de items digitales, mercados P2P y economías abiertas entre juegos.", ex: "Immutable X, Ronin" },
  { icon: "📋", title: "Cadena de suministro", desc: "Trazabilidad de productos desde origen hasta consumidor final, inmutable y auditable.", ex: "VeChain, IBM Food Trust" },
  { icon: "🏥", title: "Salud y registros médicos", desc: "Historial clínico portable controlado por el paciente, compartible con cualquier hospital.", ex: "Medibloc, Coral Health" },
];

export default async function QueEsLaBlockchainPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const SLUG = "que-es-la-blockchain";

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

      {/* Nav */}
      <SiteNav user={!!user} isPremium={isPremium} userName={user ? userName : undefined} isAdmin={isAdmin} />

      {/* Index */}
      <GuiaIndice slug={SLUG} secciones={SECTIONS} />

      {/* Hero */}
      <header className="gbc-hero">
        <h1 className="gbc-hero-title">
          ¿Qué es la Blockchain?<br />
          <span className="gbc-hero-gold">El registro que nadie puede falsificar.</span>
        </h1>
        <p className="gbc-hero-desc">
          Desde el whitepaper de Satoshi hasta los $2.17 billones en capitalización actual.
          Entiende el mecanismo que está rehaciendo las finanzas, la identidad y el contrato social —
          y <Anotacion tipo="underline" color="var(--lila)" grosor={2} retraso={400}>qué amenaza representa la computación cuántica para su futuro</Anotacion>.
        </p>
        <GuideHeroStats stats={HERO_STATS} />
      </header>

      {/* ── SECTION 1: ORIGEN ── FREE */}
      <GuiaSeccion
        id="origen"
        n={1}
        color="cielo"
        rotulo="De dónde viene"
        titulo="El origen: un problema de confianza de 5.000 años"
        enUnaLinea="La blockchain nació en 2008 con Bitcoin para resolver un problema muy antiguo: llevar un registro fiable sin depender de un intermediario."
      >
          <div className="gbc-body">
            <p>
              El dinero siempre ha dependido de un intermediario de confianza: el orfebre que guardaba el oro, el banco que anotaba el depósito, el banco central que garantizaba el billete. <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>El problema no era técnico — era la confianza.</Anotacion> ¿Quién certifica que el registro es verdadero?
            </p>
            <p>
              En 2008, en pleno colapso financiero global, un mensaje apareció en una lista de correo de criptografía. Lo firmaba alguien llamado Satoshi Nakamoto. La propuesta era radical: <Anotacion tipo="underline" color="var(--azul)" grosor={2} retraso={800}>un sistema de efectivo electrónico entre pares que funcionara sin ninguna institución de confianza</Anotacion>. El mecanismo que lo hacía posible se llamaba blockchain.
            </p>
          </div>

          <div className="gbc-quote">
            <div className="gbc-quote-t">
              «Lo que necesitamos es un sistema de pago electrónico basado en prueba criptográfica en lugar de confianza, que permita a dos partes dispuestas a realizar transacciones directamente entre sí sin necesidad de un tercero de confianza.»
            </div>
            <div className="gbc-quote-a">— Satoshi Nakamoto, Bitcoin Whitepaper, 2008</div>
          </div>

          <div className="gbc-body" style={{ marginTop: 28 }}>
            <p>
              La idea no era completamente nueva. En 1991, los criptógrafos Stuart Haber y W. Scott Stornetta habían descrito un sistema para marcar documentos con un sello temporal inmutable. En 1997, Adam Back inventó Hashcash — prueba de trabajo computacional para frenar el spam. En 2004, Hal Finney refinó el concepto con «reusable proofs of work». <Anotacion tipo="underline" color="var(--menta)" grosor={2} animar={false}>Satoshi unió todas estas piezas.</Anotacion>
            </p>
          </div>

          <h3 className="gbc-title" style={{ fontSize: 20, marginTop: 36 }}>Línea del tiempo: de la idea al billón</h3>
          <div className="gbc-tl">
            {TIMELINE.map((t) => (
              <div key={t.yr} className="gbc-tl-item">
                <div className="gbc-tl-yr">{t.yr}</div>
                <div className="gbc-tl-col">
                  <div className="gbc-tl-dot" />
                  <div className="gbc-tl-line" />
                </div>
                <div className="gbc-tl-cnt">
                  <div className="gbc-tl-ev">{t.ev}</div>
                  <div className="gbc-tl-desc">{t.desc}</div>
                </div>
              </div>
            ))}
          </div>
      </GuiaSeccion>

      {/* ── SECTION 2: CÓMO FUNCIONA ── FREE */}
      <GuiaSeccion
        id="como-funciona"
        n={2}
        color="lila"
        rotulo="Cómo funciona"
        titulo="Cómo funciona: bloques, hashes y consenso"
        enUnaLinea="Cada bloque guarda el hash del anterior y miles de copias se vigilan entre sí: por eso cambiar un dato antiguo es prácticamente imposible."
      >
          <div className="gbc-body">
            <p>
              <SimboloEstudio tipo="estrella" color="naranja" margen semilla={13} retraso={200} />
              Una blockchain es, literalmente, una cadena de bloques. Cada bloque contiene un conjunto de transacciones, una marca de tiempo, y <Anotacion tipo="box" color="var(--lila)" grosor={2} relleno={[1, 4]} retraso={500}>el hash del bloque anterior</Anotacion>. <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={1100}>Este último detalle es lo que lo hace inviolable.</Anotacion>
            </p>
          </div>

          <GuideFlipCards cards={BLOCK_FLOW_CARDS} tipo="paso" />

          <Postit color="amarillo" giro={-1.5}>
            <SimboloEstudio tipo="nb" color="naranja" className="postit-esquina" semilla={4} animar={false} />
            <div className="postit-titulo">La analogía del libro contable público</div>
            <div className="postit-cuerpo">
              <p>Imagina un libro contable que una ciudad entera tiene en copia. Cada vez que alguien quiere añadir una entrada, la mayoría de los ciudadanos debe confirmarla. <Anotacion tipo="underline" color="var(--azul)" grosor={2} animar={false}>Si alguien intenta borrar una página antigua, todos los demás tienen la versión correcta.</Anotacion> Eso es la blockchain — pero con miles de copias en todo el mundo, actualización en segundos y verificación matemática automática.</p>
            </div>
          </Postit>

          <GuideMineBlock />
      </GuiaSeccion>

      {/* ── Anuncio de media guía ── */}
      <GuiaAnuncio producto="premium" variante="compacto" estado={isPremium ? "premium" : isRegistered ? "cuenta" : "anonimo"} />

      {/* ── SECTION 3: ESTADO ACTUAL 2026 ── */}
      <GuiaSeccion
        id="estado-actual"
        n={3}
        color="amarillo"
        rotulo="Los números"
        titulo="El estado de la blockchain en 2026: los números reales"
        enUnaLinea="Con fondos cotizados de BlackRock o Fidelity y bancos centrales probando su moneda digital, la blockchain ha dejado de ser un experimento marginal."
      >
          <div className="gbc-body">
            <p>
              La blockchain ya no es un experimento marginal. En junio de 2026, la capitalización total del mercado crypto supera los <Anotacion tipo="box" color="var(--lila)" grosor={2} relleno={[1, 4]} retraso={300} junta>$2.17 billones</Anotacion> (trillion), con Bitcoin representando el 52% y Ethereum el 18%. Más de 350 millones de personas tienen algún tipo de exposición a activos digitales.
            </p>
            <p>
              Los gobiernos de <Anotacion tipo="circle" junta animar={false}>más de 130 países</Anotacion> están desarrollando activamente CBDCs (monedas digitales de banco central). El Banco Central Europeo tiene el Digital Euro en fase piloto. China ya tiene 260 millones de usuarios en el e-CNY.
            </p>
          </div>

          <div className="gbc-stats">
            <GuideAnimatedStat end={2.17} prefix="$" suffix="T" decimals={2} label="Market cap crypto global" source="CoinMarketCap, Jun 2026" />
            <GuideAnimatedStat end={71.77} prefix="$" suffix="B" decimals={2} label="TVL en DeFi" source="DeFiLlama, Jun 2026" />
            <GuideAnimatedStat end={32} prefix="$" suffix="B+" decimals={0} label="RWA tokenizados" source="RWA.xyz, Jun 2026" />
            <GuideAnimatedStat end={350} suffix="M+" decimals={0} label="Usuarios activos estimados" source="Chainalysis, Triple-A" />
            <GuideAnimatedStat end={130} suffix="+" decimals={0} label="Países con CBDC en desarrollo" source="Atlantic Council CBDC Tracker" />
            <GuideAnimatedStat end={10} prefix="$" suffix="B+" decimals={0} label="ETFs Bitcoin spot (primeras semanas)" source="Bloomberg, ene 2024" />
          </div>

          <GuideCharts chart="adoption" />
          <GuideCharts chart="market" />
          <GuideDefiChart />

          <Postit color="menta" giro={1.5}>
            <SimboloEstudio tipo="check" color="menta" className="postit-esquina" semilla={6} retraso={300} />
            <div className="postit-titulo">Institucionalización acelerada</div>
            <div className="postit-cuerpo">
              <p>BlackRock, el mayor gestor de activos del mundo, lanzó su ETF de Bitcoin (IBIT) en enero de 2024. En 2026 gestiona más de $18B en Bitcoin. Fidelity, ARK y Franklin Templeton también operan ETFs spot. JPMorgan procesa pagos en blockchain mediante JPM Coin. <Anotacion tipo="underline" color="var(--menta)" grosor={2} animar={false}>El mundo institucional ya no ignora la blockchain — la integra.</Anotacion></p>
            </div>
          </Postit>
      </GuiaSeccion>

      {/* ── SECTION 4: USOS REALES ── */}
      <GuiaSeccion
        id="para-que-sirve"
        n={4}
        color="menta"
        rotulo="Para qué sirve"
        titulo="Para qué sirve realmente: 8 casos de uso que ya existen"
        enUnaLinea="Más allá del precio de Bitcoin, la blockchain ya resuelve problemas concretos en producción, con millones de usuarios."
      >
          <div className="gbc-body">
            <p>
              Más allá del precio de Bitcoin, la blockchain resuelve problemas concretos en industrias reales. <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>Estos no son casos hipotéticos — están en producción hoy</Anotacion>, con millones de usuarios y miles de millones en valor.
            </p>
          </div>
          <GuideSpotlightCards uses={USES} />

          <Postit color="amarillo" giro={-1}>
            <SimboloEstudio tipo="asterisco" color="naranja" className="postit-esquina" semilla={11} animar={false} />
            <div className="postit-titulo">El caso Ethereum: el ordenador mundial</div>
            <div className="postit-cuerpo">
              <p><Link href="/guias/ethereum">Ethereum</Link> es la segunda blockchain por capitalización y la primera en actividad de desarrolladores. Su propuesta es ser un ordenador global descentralizado donde <Anotacion tipo="underline" color="var(--lila)" grosor={2} animar={false}>cualquiera puede desplegar código que se ejecuta exactamente como está programado, sin downtime, sin censura, sin intermediarios</Anotacion>. En 2026 procesa más de 1.2 millones de transacciones diarias y tiene más de 4,000 aplicaciones desplegadas.</p>
            </div>
          </Postit>
      </GuiaSeccion>

      {/* ── FLASHCARDS ── */}
      <section id="flashcards" className="gbc-fc-section">
        <div className="gbc-gc">
          <div className="gbc-ey">Flashcards</div>
          <h2 className="gbc-title">Términos clave</h2>
          <GuideFlipCards cards={GLOSARIO_CARDS} />
        </div>
      </section>

      {/* ── SECTION 5: POTENCIAL ── */}
      <GuiaSeccion
        id="potencial"
        n={5}
        color="cielo"
        rotulo="Lo que viene"
        titulo="El potencial: lo que todavía no hemos visto"
        enUnaLinea="Lo que existe hoy es solo el principio: tokenizar activos, mover valor por internet sin plataformas en medio y dar identidad a quien no tiene papeles están entre sus grandes promesas."
      >
          <div className="gbc-body">
            <p>
              Todo lo que existe hoy — $2 billones en cripto, $71B en DeFi, $32B en RWA — es <Anotacion tipo="circle" junta retraso={300}>la fase 0</Anotacion>. La blockchain aún no ha alcanzado ni el 5% de su potencial de disrupción. Las estimaciones más conservadoras sitúan el mercado total addressable en $16 billones para 2030.
            </p>
          </div>

          <div className="gbc-cards" style={{ marginTop: 28 }}>
            <div className="gbc-card">
              <div className="gbc-card-title">Tokenización de todo</div>
              <div className="gbc-card-text">
                <p>El mercado inmobiliario global vale $330 billones. Las acciones privadas, $13 billones. La deuda global, $300 billones. La tokenización de estos activos significaría liquidez instantánea, fraccionalización y acceso global para inversores de cualquier tamaño.</p>
                <p><Anotacion tipo="underline" color="var(--azul)" grosor={2} animar={false}>BlackRock estima que el mercado de activos tokenizados alcanzará los $10 billones en 2030.</Anotacion></p>
              </div>
            </div>
            <div className="gbc-card">
              <div className="gbc-card-title">Internet del Valor (Web3)</div>
              <div className="gbc-card-text">
                <p>Internet movió información. La blockchain mueve valor. En la Web3, cada interacción digital puede llevar micropagos, derechos de propiedad o recompensas — sin que una plataforma intermedie y se quede el 30%.</p>
                <p>Imagina un creador de contenido que recibe pagos directos de sus seguidores en fracciones de centavo por cada visualización.</p>
              </div>
            </div>
            <div className="gbc-card">
              <div className="gbc-card-title">Identidad soberana global</div>
              <div className="gbc-card-text">
                <p>1.100 millones de personas en el mundo no tienen documentación legal. Sin DNI, no pueden abrir cuentas bancarias, acceder a servicios o demostrar su identidad. Una blockchain de identidad podría resolver esto con un móvil básico.</p>
                <p>La ONU, el Banco Mundial y Microsoft ya tienen proyectos activos en esta dirección.</p>
              </div>
            </div>
            <div className="gbc-card">
              <div className="gbc-card-title">Automatización de contratos</div>
              <div className="gbc-card-text">
                <p>Los contratos inteligentes podrían automatizar seguros (pago automático si el vuelo se retrasa), hipotecas (liberación automática del título al último pago), herencias y cualquier acuerdo con condiciones verificables objetivamente.</p>
                <p>El mercado global de gestión de contratos vale $2.7 billones anuales — una fracción de lo que los smart contracts podrían capturar.</p>
              </div>
            </div>
          </div>

          <Postit color="amarillo" giro={1.5}>
            <SimboloEstudio tipo="flecha" color="naranja" className="postit-esquina" semilla={9} giro={60} animar={false} />
            <div className="postit-titulo">La curva S de la adopción tecnológica</div>
            <div className="postit-cuerpo">
              <p>Internet tardó 15 años en pasar de 1 millón a 1.000 millones de usuarios (1993-2008). El móvil tardó 12 años. La blockchain lleva 15 años y está en ~350 millones de usuarios — <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} animar={false}>exactamente donde estaba internet en 2000</Anotacion>, justo antes de la explosión masiva. La infraestructura (wallets, on-ramps, regulación) está llegando a la madurez necesaria para la adopción masiva.</p>
            </div>
          </Postit>
      </GuiaSeccion>

      {/* ── SECTION 6: QUANTUM ── */}
      <GuiaSeccion
        id="computacion-cuantica"
        n={6}
        color="coral"
        rotulo="El riesgo a largo plazo"
        titulo="La amenaza cuántica: ¿puede un ordenador cuántico romper Bitcoin?"
        enUnaLinea="La amenaza cuántica es real, pero está lejos, y la industria ya prepara la defensa antes de que llegue."
      >
          <div className="gbc-body">
            <p>
              En diciembre de 2024, Google presentó Willow, un chip cuántico de 105 qubits capaz de resolver en 5 minutos un cálculo que los mejores superordenadores clásicos tardarían 10 septillones de años. La noticia sacudió el mundo de la blockchain: ¿es esto el fin de la criptografía actual?
            </p>
            <p>
              <SimboloEstudio tipo="exclamacion" color="naranja" margen semilla={17} retraso={200} />
              La respuesta es matizada: <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={500}>la amenaza es real, pero está lejos — y la industria ya está preparando la defensa.</Anotacion>
            </p>
          </div>

          <div className="gbc-cards" style={{ marginTop: 28 }}>
            <div className="gbc-card">
              <div className="gbc-card-title">Qué es la computación cuántica</div>
              <div className="gbc-card-text">
                <p>Los ordenadores clásicos usan bits: 0 o 1. Los ordenadores cuánticos usan qubits, que pueden ser 0 y 1 simultáneamente (superposición) y correlacionarse entre sí (entrelazamiento). Esto les permite explorar millones de soluciones en paralelo.</p>
                <p>Para ciertos problemas matemáticos específicos — como factorizar números enormes o resolver logaritmos discretos — un ordenador cuántico es exponencialmente más rápido.</p>
              </div>
            </div>
            <div className="gbc-card">
              <div className="gbc-card-title">La vulnerabilidad real</div>
              <div className="gbc-card-text">
                <p>Bitcoin y la mayoría de blockchains usan ECDSA (Elliptic Curve Digital Signature Algorithm) para las firmas. El algoritmo de Shor, ejecutado en un ordenador cuántico suficientemente potente, <Anotacion tipo="underline" color="var(--lila)" grosor={2} animar={false}>podría derivar la clave privada desde la clave pública</Anotacion>.</p>
                <p>El problema: si tu dirección ha recibido pero no enviado, la clave pública no está expuesta. Pero <Anotacion tipo="underline" color="var(--coral)" grosor={2} animar={false}>si has reutilizado direcciones o has enviado transacciones, tu clave pública es pública — y vulnerable.</Anotacion></p>
              </div>
            </div>
            <div className="gbc-card">
              <div className="gbc-card-title">La escala del problema</div>
              <div className="gbc-card-text">
                <p>Romper ECDSA-256 requeriría un ordenador cuántico con ~4.000 qubits lógicos tolerantes a fallos (no qubits físicos ruidosos). Willow tiene 105 qubits físicos con alta tasa de error. La estimación más optimista habla de 10-20 años para alcanzar esa capacidad.</p>
                <p>El SHA-256 (usado para el mining de Bitcoin) es mucho más resistente al cuántico — requeriría ~2.500 veces más qubits que el ataque a ECDSA.</p>
              </div>
            </div>
            <div className="gbc-card">
              <div className="gbc-card-title">La solución: criptografía post-cuántica</div>
              <div className="gbc-card-text">
                <p>El NIST (Instituto Nacional de Estándares de EE.UU.) publicó en 2024 los primeros estándares de criptografía post-cuántica (PQC): CRYSTALS-Kyber, CRYSTALS-Dilithium y SPHINCS+. Estos algoritmos son resistentes a ataques cuánticos.</p>
                <p>Ethereum ya tiene una propuesta activa (EIP) para migrar a firmas post-cuánticas. Bitcoin también tiene desarrolladores trabajando en esto. La transición será gradual — pero está en marcha.</p>
              </div>
            </div>
          </div>

          <GuideQuantumGame />

          <Postit color="coral" giro={-1.5}>
            <SimboloEstudio tipo="exclamacion" color="coral" className="postit-esquina" semilla={12} retraso={300} />
            <div className="postit-titulo">El riesgo más inmediato: «harvest now, decrypt later»</div>
            <div className="postit-cuerpo">
              <p>Los actores más peligrosos — estados-nación — no esperarán a tener un ordenador cuántico para actuar. <Anotacion tipo="underline" color="var(--coral)" grosor={2} animar={false}>Ya están recopilando tráfico cifrado hoy para descifrarlo cuando tengan la capacidad cuántica.</Anotacion> Para transacciones financieras con datos sensibles a largo plazo, la migración a PQC no puede esperar. Para Bitcoin, el riesgo es más lejano pero igualmente real.</p>
            </div>
          </Postit>

          <Postit color="menta" giro={1}>
            <SimboloEstudio tipo="check" color="menta" className="postit-esquina" semilla={3} animar={false} />
            <div className="postit-titulo">Conclusión: la blockchain sobrevivirá al cuántico</div>
            <div className="postit-cuerpo">
              <p><Anotacion tipo="underline" color="var(--menta)" grosor={2} animar={false}>La blockchain no es un protocolo fijo — es software que se puede actualizar.</Anotacion> La transición a criptografía post-cuántica es un problema técnico con soluciones conocidas. El verdadero riesgo es la complacencia: asumir que la amenaza está lejos y no prepararse. Las blockchains que sobrevivan serán las que migren antes.</p>
            </div>
          </Postit>

          <div className="gbc-stats" style={{ marginTop: 28 }}>
            <div className="gbc-stat-c">
              <div className="gbc-stat-num">105</div>
              <div className="gbc-stat-lbl">Qubits físicos<br />Google Willow (2024)</div>
            </div>
            <div className="gbc-stat-c">
              <div className="gbc-stat-num">~4.000</div>
              <div className="gbc-stat-lbl">Qubits lógicos<br />necesarios para romper ECDSA</div>
            </div>
            <div className="gbc-stat-c">
              <div className="gbc-stat-num">10-20</div>
              <div className="gbc-stat-lbl">Años estimados<br />para alcanzar esa capacidad</div>
            </div>
            <div className="gbc-stat-c">
              <div className="gbc-stat-num">3</div>
              <div className="gbc-stat-lbl">Estándares PQC publicados<br />por NIST en 2024</div>
            </div>
          </div>
      </GuiaSeccion>

      {/* ── Anuncio final: tras el contenido y antes del quiz ── */}
      <GuiaAnuncio producto="cursos" estado={isPremium ? "premium" : isRegistered ? "cuenta" : "anonimo"} />

      {/* ── QUIZ ── */}
      <section id="quiz" className="gbc-section">
        <div className="gbc-gc">
          <h2 className="sr-only">Demuestra lo que sabes — 5 preguntas, badge en juego</h2>
          {isRegistered ? <GuideQuiz /> : <GuideQuizCuenta slug={SLUG} />}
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
