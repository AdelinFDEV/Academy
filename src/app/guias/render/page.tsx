import GuiaSeccion from "@/components/guias/GuiaSeccion";
import type { Metadata } from "next";
import GuiaIndice from "@/components/GuiaIndice";
import Link from "next/link";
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
import GuideVideoEmbed from "@/components/GuideVideoEmbed";
import Anotacion from "@/components/cuaderno/Anotacion";
import Postit from "@/components/cuaderno/Postit";
import SimboloEstudio from "@/components/cuaderno/SimboloEstudio";
import GuideRenderNetwork from "./GuideRenderNetwork";
import GuideRenderTokenomics from "./GuideRenderTokenomics";
import GuideRenderQuiz from "./GuideRenderQuiz";
import "./render.css";

export const metadata: Metadata = {
  alternates: { canonical: "/guias/render" },
  title: "¿Qué es Render (RENDER)? La Red que Alquila GPUs",
  description:
    "Render a fondo: cómo funciona el renderizado descentralizado, quién está detrás (OTOY), su tokenomics Burn-and-Mint y por qué lidera el sector DePIN. Con quiz.",
  openGraph: {
    title: "¿Qué es Render (RENDER)? La Red que Alquila la Potencia de tu GPU",
    description: "Renderizado descentralizado con GPUs ociosas, Proof of Render, Burn-and-Mint Equilibrium, migración a Solana y la narrativa DePIN + IA. Con simuladores, quiz y badge.",
    type: "article",
  },
};

const SECTIONS = [
  { id: "origen", label: "Origen" },
  { id: "como-funciona", label: "Cómo funciona" },
  { id: "estado-actual", label: "Estado 2026" },
  { id: "casos-de-uso", label: "Casos de uso" },
  { id: "flashcards", label: "Glosario" },
  { id: "tokenomics", label: "Tokenomics" },
  { id: "riesgos", label: "Riesgos" },
  { id: "quiz", label: "Quiz" },
];

const HERO_STATS = [
  { prefix: "", value: 537, suffix: "M", dec: 0, label: "Suministro máximo\nde tokens RENDER" },
  { prefix: "", value: 2017, suffix: "", dec: 0, label: "Año del ICO\nfundacional (OTOY)" },
  { prefix: "", value: 2023, suffix: "", dec: 0, label: "Migración a\nla red Solana" },
  { prefix: "", value: 24, suffix: "/7", dec: 0, label: "GPUs ociosas\nrenderizando en red" },
];

const USES = [
  { icon: "🎬", title: "VFX y efectos de cine y TV", desc: "Estudios y artistas renderizan planos, efectos visuales y animación 3D repartiendo el trabajo entre miles de GPUs en lugar de comprar granjas de render carísimas.", ex: "Postproducción, tráilers, series" },
  { icon: "🎨", title: "Arte digital y NFTs", desc: "Artistas de obra generativa y 3D usan la red para producir piezas de altísima resolución que su equipo local no podría renderizar en tiempo razonable.", ex: "Beeple y artistas cripto de referencia" },
  { icon: "🤖", title: "Computación de IA y machine learning", desc: "Las mismas GPUs que renderizan gráficos sirven para entrenar y ejecutar modelos de IA — la red se ha ido abriendo a cargas de trabajo de inteligencia artificial.", ex: "Inferencia y entrenamiento de modelos" },
  { icon: "🕶️", title: "Metaverso y mundos 3D", desc: "Renderizado de entornos inmersivos, experiencias de realidad virtual y aumentada, y escenarios interactivos que exigen gráficos fotorrealistas en tiempo real o casi.", ex: "VR/AR, mundos virtuales" },
  { icon: "🏗️", title: "Gemelos digitales y visualización", desc: "Arquitectura, ingeniería y producto crean réplicas 3D fotorrealistas de edificios, ciudades o dispositivos para simular, presentar o inspeccionar antes de construir.", ex: "Arquitectura, automoción, industria" },
  { icon: "📺", title: "Motion graphics y publicidad", desc: "Agencias y creadores producen anuncios, cabeceras y gráficos animados de alta calidad sin cuellos de botella de hardware, escalando la potencia según el proyecto.", ex: "Spots, branding animado" },
];

const GLOSSARY_CARDS: TarjetaGiro[] = [
  {
    titulo: "Render Network",
    frente: "La red que da nombre al proyecto",
    idea: "Un mercado donde se **alquila potencia de GPU** para gráficos 3D.",
    puntos: ["Reparte los trabajos y **verifica** que se hacen bien.", "Paga a quien presta su GPU en **tokens RENDER**."],
  },
  {
    titulo: "Node operator",
    frente: "El que pone la potencia de cálculo",
    idea: "Quien **conecta su GPU** a la red para renderizar.",
    puntos: ["Trabaja para otros **mientras no la usa**.", "Es el **«minero» de Render**, pero renderiza imágenes."],
  },
  {
    titulo: "OctaneRender / OTOY",
    frente: "La tecnología y la empresa de origen",
    idea: "OTOY creó **OctaneRender**, un motor de render muy usado.",
    puntos: ["La fundó **Jules Urbach**.", "Render nació para llevar esa potencia **a cualquiera**."],
  },
  {
    titulo: "Proof of Render",
    frente: "¿Cómo se fía la red del trabajo hecho?",
    idea: "Comprueba que el render **está bien antes de pagar**.",
    puntos: ["El artista recibe **lo que pidió**.", "Ningún nodo cobra por un **trabajo mal hecho**."],
  },
  {
    titulo: "Burn-and-Mint Equilibrium",
    frente: "El motor económico del token",
    idea: "Al pagar se **queman tokens**; al trabajar se **emiten** nuevos.",
    puntos: ["Lo pagan los artistas; lo cobran **los nodos**.", "El balance decide si la oferta **sube o baja**."],
  },
  {
    titulo: "DePIN",
    frente: "La categoría a la que pertenece Render",
    idea: "Redes que coordinan **hardware real** con incentivos en token.",
    puntos: ["Aquí el hardware son **GPUs**.", "Hay DePIN de **almacenamiento, conexión o sensores**."],
  },
];

const RISK_CARDS: TarjetaGiro[] = [
  {
    titulo: "Dependencia de OTOY",
    frente: "El origen es también una debilidad",
    idea: "La red **gira alrededor de una sola empresa**.",
    puntos: ["Tecnología y rumbo dependen de **OTOY y Jules Urbach**.", "Eso pone en duda su **independencia real**."],
  },
  {
    titulo: "Competencia feroz",
    frente: "No está sola en el mercado de GPU",
    idea: "Compite con **gigantes de la nube** y otras redes.",
    puntos: ["**AWS** o **Google Cloud**, y redes como Akash o io.net.", "Necesita ser **más barata y fiable** que ellos."],
  },
  {
    titulo: "Utilidad real frente a especulación",
    frente: "¿Cuánto es uso de verdad?",
    idea: "El precio se ha movido más por **moda** que por uso.",
    puntos: ["La narrativa **IA + DePIN** lo ha inflado.", "A largo plazo necesita **trabajos de render reales**."],
  },
  {
    titulo: "Fiabilidad de los nodos",
    frente: "Repartir el trabajo tiene un coste",
    idea: "Las **GPUs caseras** fallan más que un centro de datos.",
    puntos: ["Caídas, latencia y **calidad desigual**.", "Por eso la **verificación y la reputación** son clave."],
  },
];

export default async function RenderPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const SLUG = "render";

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
          ¿Qué es Render?<br />
          <span className="gbc-hero-gold">La cripto que alquila la potencia de tu GPU.</span>
        </h1>
        <p className="gbc-hero-desc">
          Renderizar una escena 3D fotorrealista puede tardar horas en un solo ordenador — mientras
          millones de tarjetas gráficas por el mundo están apagadas o sin usar. <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>Render conecta ambas
          cosas: quien necesita potencia de renderizado y quien tiene una GPU ociosa.</Anotacion> Esto es Render,
          cómo funciona y por qué se ha convertido en la estrella del sector DePIN.
        </p>
        <GuideHeroStats stats={HERO_STATS} />
      </header>

      {/* ── SECCIÓN 1: ORIGEN ── FREE */}
      <GuiaSeccion
        id="origen"
        n={1}
        color="cielo"
        rotulo="El problema"
        titulo="El problema: renderizar en 3D es carísimo y lento"
        enUnaLinea="Renderizar en 3D exige granjas de tarjetas gráficas carísimas, mientras millones de GPU pasan el día encendidas sin hacer nada útil."
      >
          <div className="gbc-body">
            <p>
              Detrás de cada plano de una película de animación, de cada efecto visual imposible y de
              cada anuncio en 3D fotorrealista hay un proceso invisible y brutalmente exigente: el{" "}
              <strong> renderizado</strong>. <Anotacion tipo="underline" color="var(--azul)" grosor={2} retraso={200}>Es el cálculo que convierte un modelo 3D en una imagen final</Anotacion>,
              simulando cómo la luz rebota en cada superficie. Una sola imagen compleja puede tardar horas
              en calcularse, y una película tiene decenas de miles de fotogramas.
            </p>
            <p>
              Para hacerlo, los estudios montan «granjas de render»: naves llenas de tarjetas gráficas (GPUs)
              que cuestan una fortuna en hardware, electricidad y mantenimiento. Los que no pueden permitírselo
              alquilan potencia en la nube (AWS, Google Cloud), que también sale cara. Mientras tanto,
              millones de GPUs potentes —en ordenadores de gamers, estudios pequeños o mineros reconvertidos—
              pasan gran parte del día <strong><Anotacion tipo="underline" color="var(--coral)" grosor={2} animar={false}>encendidas sin hacer nada útil</Anotacion></strong>.
            </p>
          </div>

          <div className="gbc-quote">
            <div className="gbc-quote-t">
              «El poder de cómputo gráfico del mundo está infrautilizado. Si pudiéramos conectar toda esa
              GPU ociosa en una sola red, tendríamos una capacidad de renderizado prácticamente ilimitada.»
            </div>
            <div className="gbc-quote-a">— La tesis fundacional de Render, impulsada por Jules Urbach (OTOY)</div>
          </div>

          <div className="gbc-body" style={{ marginTop: 28 }}>
            <p>
              <SimboloEstudio tipo="estrella" margen semilla={7} retraso={200} />
              De esa idea nació Render Network. Su creador, <Anotacion tipo="underline" color="var(--lila)" grosor={2} animar={false}><strong>Jules Urbach</strong></Anotacion>, no es un recién llegado: lleva décadas en el mundo del
              renderizado. Es el fundador de <Anotacion tipo="box" color="var(--lila)" grosor={2} relleno={[1, 5]} junta retraso={500}><strong>OTOY</strong></Anotacion>, la empresa detrás de{" "}
              <strong>OctaneRender</strong>, uno de los motores de render por GPU más usados de la industria. Es su apuesta por descentralizar
              esa potencia: en lugar de granjas
              propiedad de unos pocos, un mercado abierto donde cualquiera con una buena GPU puede ofrecer su
              capacidad y cobrar por ella.
            </p>
          </div>
      </GuiaSeccion>

      {/* ── SECCIÓN 2: CÓMO FUNCIONA ── FREE */}
      <GuiaSeccion
        id="como-funciona"
        n={2}
        color="lila"
        rotulo="Cómo funciona"
        titulo="Cómo funciona: un mercado de GPUs que se reparten el trabajo"
        enUnaLinea="Render trocea cada trabajo, lo reparte entre muchas GPU a la vez y solo paga al nodo cuando comprueba que el resultado es correcto."
      >
          <div className="gbc-body">
            <p>
              <Anotacion tipo="bracket" lados="left" color="var(--azul)" relleno={[2, 6, 2, 6]} iteraciones={1}>
                El funcionamiento tiene tres protagonistas. Por un lado, el <strong>artista o estudio</strong>{" "}
                que necesita renderizar y sube su trabajo a la red. Por otro, los <strong>node operators</strong>:
                personas que conectan su GPU ociosa para hacer ese trabajo a cambio de tokens RENDER. Y en el
                medio, la <strong>propia red</strong>, que reparte las tareas, verifica los resultados y liquida
                los pagos.
              </Anotacion>
            </p>
            <p>
              La clave está en el <strong><Anotacion tipo="circle" junta retraso={300}>reparto en paralelo</Anotacion></strong>. Un trabajo de render no se envía entero
              a una sola máquina: se trocea en fragmentos (tiles o fotogramas) que se distribuyen entre muchas
              GPUs a la vez. Cada una renderiza su parte y devuelve el resultado, que la red recompone. <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} animar={false}>Así, un
              trabajo que tardaría horas en un solo equipo puede terminarse en minutos entre decenas de nodos.</Anotacion>
            </p>
          </div>

          <GuideRenderNetwork />

          <Postit color="amarillo" giro={-1.5} className="render-nota">
            <SimboloEstudio tipo="nb" color="naranja" className="postit-esquina" retraso={300} />
            <div className="postit-titulo">La pieza de confianza: Proof of Render</div>
            <div className="postit-cuerpo">
              <p>¿Cómo sabe la red que un nodo ha hecho bien su trabajo antes de pagarle? Mediante el{" "}
              <em> Proof of Render</em>: <Anotacion tipo="underline" color="var(--azul)" grosor={2} animar={false}>un sistema de verificación y reputación que comprueba que el resultado
              es correcto</Anotacion> y penaliza a quien intente cobrar por trabajo defectuoso o falso. Sin este mecanismo,
              nadie confiaría su render —ni su dinero— a un desconocido al otro lado de internet.</p>
            </div>
          </Postit>
      </GuiaSeccion>

      {/* ── SECCIÓN 3: ESTADO 2026 ── */}
      <GuiaSeccion
        id="estado-actual"
        n={3}
        color="amarillo"
        rotulo="Dónde está hoy"
        titulo="Render en 2026: de RNDR en Ethereum a RENDER en Solana"
        enUnaLinea="A finales de 2023 la comunidad aprobó mudar la red de Ethereum a Solana y el token pasó de RNDR a RENDER; desde 2024 sus GPU también trabajan para la inteligencia artificial."
      >
          <div className="gbc-body">
            <p>
              Render no ha dejado de moverse. Nació con un ICO en 2017 impulsado por OTOY y lanzó su
              mainnet sobre <Link href="/guias/ethereum">Ethereum</Link> en 2020, con el token bajo el ticker <strong>RNDR</strong>. Pero las
              comisiones altas y la congestión de Ethereum lastraban una red que necesita liquidar muchos
              micropagos entre artistas y nodos.
            </p>
            <p>
              La respuesta llegó a finales de <strong>2023</strong>: <Anotacion tipo="underline" color="var(--lila)" grosor={2} retraso={200}>la comunidad aprobó migrar la red a{" "}
              <strong> <Link href="/guias/solana">Solana</Link></strong></Anotacion>, una blockchain mucho más rápida y barata, y aprovechó para renombrar
              el token de <Anotacion tipo="box" color="var(--lila)" grosor={2} relleno={[1, 5]} junta animar={false}><strong>RNDR a RENDER</strong></Anotacion>. Desde entonces, el proyecto ha surfeado la
              narrativa que lo cambió todo en 2024: la unión de <strong><Anotacion tipo="circle" junta retraso={600}>IA y DePIN</Anotacion></strong>. Las mismas GPUs
              que renderizan gráficos sirven para entrenar y ejecutar modelos de inteligencia artificial, y
              eso colocó a Render en el centro de una de las tesis de inversión más calientes del sector.
            </p>
          </div>

          <div className="gbc-stats">
            <GuideAnimatedStat end={537} suffix="M" decimals={0} label="Suministro máximo de tokens RENDER" source="Render Network Foundation" />
            <GuideAnimatedStat end={2017} decimals={0} label="Año del ICO fundacional (OTOY)" source="Render Network" />
            <GuideAnimatedStat end={2023} decimals={0} label="Migración de Ethereum a Solana" source="Render Network Foundation" />
            <GuideAnimatedStat end={1} suffix="º" decimals={0} label="Referente del sector DePIN de GPU" source="Narrativa de mercado 2024–2026" />
          </div>

          <Postit color="menta" giro={1.5} className="render-nota">
            <SimboloEstudio tipo="check" color="menta" className="postit-esquina" semilla={4} animar={false} />
            <div className="postit-titulo">Gobernanza por propuestas: las RNP</div>
            <div className="postit-cuerpo">
              <p>Los grandes cambios de Render —incluida la migración a Solana o su modelo económico— no
              los decide una sola empresa a puerta cerrada, sino que se discuten y votan como{" "}
              <em> Render Network Proposals</em> (RNP), al estilo de otras comunidades cripto. Es el intento
              del proyecto de gobernarse de forma cada vez más descentralizada, aunque, como veremos en los
              riesgos, <Anotacion tipo="underline" color="var(--coral)" grosor={2} animar={false}>el peso de OTOY sigue siendo grande</Anotacion>.</p>
            </div>
          </Postit>
      </GuiaSeccion>

      {/* ── Anuncio de media guía ── */}
      <GuiaAnuncio producto="cursos" variante="compacto" estado={isPremium ? "premium" : isRegistered ? "cuenta" : "anonimo"} />

      {/* ── SECCIÓN 4: CASOS DE USO ── */}
      <GuiaSeccion
        id="casos-de-uso"
        n={4}
        color="menta"
        rotulo="Para qué sirve"
        titulo="Para qué se usa Render de verdad"
        enUnaLinea="Empezó en el 3D y los efectos visuales, y se ha ido abriendo al cómputo para inteligencia artificial y a los mundos inmersivos."
      >
          <div className="gbc-body">
            <p>
              <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={200}>Render no es una idea abstracta: mueve trabajo real.</Anotacion> Empezó centrado en el renderizado 3D y
              los efectos visuales, y con el tiempo se ha ido abriendo a la computación de IA y a mundos
              inmersivos. Estos son sus usos principales.
            </p>
          </div>
          <GuideSpotlightCards uses={USES} />
      </GuiaSeccion>

      {/* ── FLASHCARDS: GLOSARIO ── */}
      <section id="flashcards" className="gbc-fc-section">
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
        titulo="Tokenomics: cómo el token RENDER conecta pagos y recompensas"
        enUnaLinea="Lo que paga el artista se quema y la red emite tokens nuevos para los nodos: cuanto más se usa de verdad, menos RENDER queda en circulación."
      >
          <div className="gbc-body">
            <p>
              El token RENDER es el que engrasa toda la máquina. Los artistas pagan sus trabajos en RENDER
              y los node operators cobran en RENDER. Pero lo interesante es <strong>cómo</strong> se conecta
              lo uno con lo otro: mediante un modelo llamado <Anotacion tipo="box" color="var(--lila)" grosor={2} relleno={[1, 5]} junta retraso={200}><strong>Burn-and-Mint Equilibrium</strong></Anotacion> (BME).
            </p>
            <p>
              <SimboloEstudio tipo="flecha" color="azul" margen giro={-10} semilla={12} animar={false} />
              La idea es sencilla: <Anotacion tipo="underline" color="var(--lila)" grosor={2} animar={false}>cuando un artista paga un trabajo, esos tokens se <strong>queman</strong></Anotacion>{" "}
              (burn) — desaparecen de circulación. A la vez, <Anotacion tipo="underline" color="var(--lila)" grosor={2} animar={false}>la red <strong>emite</strong></Anotacion> (mint) tokens
              nuevos para pagar a los nodos que hicieron el trabajo. <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={500}>Si se quema más de lo que se emite, la
              oferta baja (deflacionario)</Anotacion>; si se emite más de lo que se quema, sube (inflacionario). Prueba
              a mover la demanda y observa el efecto:
            </p>
          </div>

          <GuideRenderTokenomics />

          <Postit color="amarillo" giro={-1} className="render-nota">
            <SimboloEstudio tipo="estrella" color="naranja" className="postit-esquina" semilla={15} retraso={300} />
            <div className="postit-titulo">Por qué importa el equilibrio</div>
            <div className="postit-cuerpo">
              <p>El BME ata el valor del token a la <strong><Anotacion tipo="circle" junta animar={false}>utilidad real</Anotacion></strong> de la red: cuanto más
              renderizado de verdad se paga, más RENDER se quema. En teoría, una red muy usada tiende a ser
              deflacionaria, lo que alinea el interés de los que tienen tokens con el crecimiento del uso.{" "}
              <Anotacion tipo="underline" color="var(--coral)" grosor={2} animar={false}>El reto es que ese uso sea genuino y no solo especulación</Anotacion> — algo que abordamos en los riesgos.</p>
            </div>
          </Postit>
      </GuiaSeccion>

      {/* ── SECCIÓN 6: RIESGOS ── */}
      <GuiaSeccion
        id="riesgos"
        n={6}
        color="coral"
        rotulo="Riesgos reales"
        titulo="Lo que puede salir mal: dependencia, competencia y especulación"
        enUnaLinea="Todo depende de que haya demanda real de renderizado y de cómputo para IA; sin ella, el valor del token es solo narrativa."
      >
          <div className="gbc-body">
            <p>
              Render es uno de los proyectos DePIN más sólidos por tener un producto y una empresa reales
              detrás, pero <Anotacion tipo="underline" color="var(--coral)" grosor={2} retraso={200}>eso no lo hace inmune a los riesgos</Anotacion>. Antes de sacar conclusiones, conviene mirar
              las cuatro tensiones que más se le señalan.
            </p>
          </div>

          <div className="gbc-fc-section" style={{ padding: 0 }}>
            <h3 className="gbc-title" style={{ fontSize: 20, marginTop: 8 }}>Radar de riesgos</h3>
            <GuideFlipCards cards={RISK_CARDS} tipo="riesgo" />
          </div>

          <Postit color="coral" giro={1.5} className="render-nota">
            <SimboloEstudio tipo="exclamacion" color="coral" className="postit-esquina" retraso={300} />
            <div className="postit-titulo">La pregunta que decide su futuro</div>
            <div className="postit-cuerpo">
              <p>Todo se reduce a una cosa: <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={500}>¿habrá suficiente demanda real de renderizado (y de cómputo de
              IA) para sostener la red más allá de los ciclos de entusiasmo del mercado?</Anotacion> Si la respuesta es
              sí, Render tiene una utilidad tangible que pocas criptomonedas pueden presumir. Si es no, su
              valor dependerá sobre todo de la narrativa. Esta guía es educativa y no es consejo de
              inversión: infórmate y decide por ti mismo.</p>
            </div>
          </Postit>
      </GuiaSeccion>

      {/* ── VÍDEO ── */}
      <section id="video" className="gbc-section">
        <div className="gbc-gc">
          <GuideVideoEmbed youtubeId="tPUQUnytU_Q" title="¿Qué es Render Network? Explicado" />
        </div>
      </section>

      {/* ── Anuncio final: tras el contenido y antes del quiz ── */}
      <GuiaAnuncio producto="portfolio" estado={isPremium ? "premium" : isRegistered ? "cuenta" : "anonimo"} />

      {/* ── QUIZ ── */}
      <section id="quiz" className="gbc-section">
        <div className="gbc-gc">
          <h2 className="sr-only">Demuestra lo que sabes — 5 preguntas, badge en juego</h2>
          {isRegistered ? <GuideRenderQuiz /> : <GuideQuizCuenta slug={SLUG} />}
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
