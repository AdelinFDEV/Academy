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
import GuideOrbScanner from "./GuideOrbScanner";
import GuideWorldTokenomics from "./GuideWorldTokenomics";
import GuideWorldQuiz from "./GuideWorldQuiz";
import "./worldcoin.css";

export const metadata: Metadata = {
  alternates: { canonical: "/guias/worldcoin" },
  title: "¿Qué es Worldcoin? La Cripto que Escanea tu Iris",
  description:
    "Worldcoin a fondo: el Orb, World ID, World Chain, el token WLD y por qué el proyecto de Sam Altman ha sido prohibido en varios países. Con quiz y badge.",
  openGraph: {
    title: "¿Qué es Worldcoin? La Criptomoneda que Escanea tu Iris",
    description: "Cómo funciona el Orb, qué es la prueba de personalidad (Proof of Personhood), tokenomics de WLD y las controversias regulatorias. Con simulador, quiz y badge.",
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
  { id: "controversias", label: "Controversias" },
  { id: "quiz", label: "Quiz" },
];

const HERO_STATS = [
  { prefix: "", value: 26, suffix: "M+", dec: 0, label: "Humanos verificados\ncon el Orb" },
  { prefix: "", value: 160, suffix: "+", dec: 0, label: "Países con\nOrbs activos" },
  { prefix: "", value: 10, suffix: "B", dec: 0, label: "Tope máximo\nde tokens WLD" },
  { prefix: "", value: 15, suffix: " años", dec: 0, label: "Plazo de reparto\nde grants" },
];

const USES = [
  { icon: "🆔", title: "World ID: identidad sin identidad", desc: "Demuestra que eres un humano único ante cualquier app, sin revelar quién eres, mediante pruebas de conocimiento cero.", ex: "World App, integraciones de terceros" },
  { icon: "💰", title: "Grants tipo renta básica", desc: "Cada humano verificado recibe WLD periódicamente — el experimento de UBI cripto más grande jamás intentado.", ex: "World App, grants semanales" },
  { icon: "🗳️", title: "Votaciones sin bots ni duplicados", desc: "Sistemas de voto y encuestas donde cada persona cuenta exactamente una vez, sin cuentas falsas ni granjas de bots.", ex: "DAOs, consultas públicas piloto" },
  { icon: "🎯", title: "Airdrops resistentes a sybil attacks", desc: "Proyectos reparten tokens solo entre humanos verificados, evitando que una sola persona reclame miles de veces con bots.", ex: "Airdrops en World Chain" },
  { icon: "🔞", title: "Verificación de edad privada", desc: "Demuestra que eres mayor de edad sin enseñar tu DNI ni tu fecha de nacimiento real a la plataforma.", ex: "Apps de contenido restringido" },
  { icon: "🤖", title: "Distinguir humano de IA", desc: "En la era de los deepfakes y los agentes de IA, World ID certifica que hay una persona real detrás de una cuenta o publicación.", ex: "Redes sociales, foros" },
];

const GLOSSARY_CARDS: TarjetaGiro[] = [
  {
    titulo: "El Orb",
    frente: "La esfera que escanea tu iris",
    idea: "Un aparato que **fotografía tu iris** para verificarte.",
    puntos: ["Convierte la imagen en un **código matemático** (hash).", "Según Tools for Humanity, **borra la foto** tras procesarla."],
  },
  {
    titulo: "World ID",
    frente: "Tu pasaporte de «humano único»",
    idea: "Una credencial que prueba que eres **una persona real**.",
    puntos: ["Y que **no te has verificado dos veces**.", "**No lleva tu nombre**: usa pruebas de conocimiento cero."],
  },
  {
    titulo: "Proof of Personhood",
    frente: "El problema que quiere resolver",
    idea: "Demostrar en internet que **no eres un bot**.",
    puntos: ["Sin depender de un **DNI centralizado**.", "Como enseñar la cara, pero **verificable con matemáticas**."],
  },
  {
    titulo: "Sybil attack",
    frente: "El ataque que quiere hacer imposible",
    idea: "Una persona crea **miles de identidades falsas**.",
    puntos: ["Para acaparar **votos, airdrops o recursos**.", "Con World ID, **cada iris da un solo ID**."],
  },
  {
    titulo: "Tools for Humanity",
    frente: "La empresa detrás de Worldcoin",
    idea: "Fundada en **2019** por **Sam Altman** y otros dos socios.",
    puntos: ["Altman es el CEO de **OpenAI**.", "Ha recaudado **más de 250 millones** de dólares."],
  },
  {
    titulo: "World Chain",
    frente: "Dónde vive el token WLD",
    idea: "Una **capa 2 de Ethereum** hecha con OP Stack.",
    puntos: ["Forma parte de la **Superchain** de Optimism.", "**Da prioridad** a los usuarios verificados frente a los bots."],
  },
];

const COUNTRY_CARDS: TarjetaGiro[] = [
  {
    titulo: "🇰🇪 Kenia",
    frente: "El primero en frenarlo, en 2023",
    idea: "Suspendió los Orbs por **seguridad de los datos**.",
    puntos: ["Preocupaban las **colas de gente pobre** por la recompensa.", "Se reanudó en 2024 **con más control**."],
  },
  {
    titulo: "🇪🇸 España",
    frente: "La AEPD actuó en marzo de 2024",
    idea: "Paró el uso de **datos biométricos** de forma urgente.",
    puntos: ["Por riesgo para **menores** y consentimiento poco claro.", "La medida se **recurrió** ante los tribunales."],
  },
  {
    titulo: "🇭🇰 Hong Kong",
    frente: "Prohibición directa",
    idea: "El regulador vio la recogida de iris **excesiva**.",
    puntos: ["Ordenó **cesar operaciones**.", "Y **borrar los datos** de los residentes."],
  },
  {
    titulo: "🇵🇹 Portugal / 🇫🇷 Francia",
    frente: "Investigaciones abiertas",
    idea: "Ambos cuestionan **pagar a cambio del iris**.",
    puntos: ["Portugal limitó los datos de **menores**.", "Francia duda de que ese **consentimiento sea válido**."],
  },
];

export default async function WorldcoinPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const SLUG = "worldcoin";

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
          ¿Qué es Worldcoin?<br />
          <span className="gbc-hero-gold">La cripto que te paga por escanear tu iris.</span>
        </h1>
        <p className="gbc-hero-desc">
          Sam Altman, el CEO de OpenAI, cree que en un mundo lleno de IA vamos a necesitar una forma
          de demostrar que somos humanos. Su respuesta: <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={300}>un dispositivo esférico llamado Orb que escanea
          tu iris y te regala criptomoneda a cambio</Anotacion>. Esto es Worldcoin — cómo funciona, y por qué
          medio mundo lo está investigando.
        </p>
        <GuideHeroStats stats={HERO_STATS} />
      </header>

      {/* ── SECCIÓN 1: ORIGEN ── FREE */}
      <GuiaSeccion
        id="origen"
        n={1}
        color="cielo"
        rotulo="El problema"
        titulo="El problema que Sam Altman quiere resolver: ¿quién es humano?"
        enUnaLinea="Worldcoin nace de una pregunta: cómo demostrar que eres una persona real en un internet lleno de inteligencia artificial."
      >
          <div className="gbc-body">
            <p>
              En 2019, Sam Altman dirigía OpenAI y veía de primera mano hacia dónde iba la inteligencia
              artificial. Llegó a una conclusión incómoda: la IA ya puede generar texto, voces, caras y
              comportamientos indistinguibles de los humanos. Y eso deja a internet con un problema de fondo: <Anotacion tipo="underline" color="var(--azul)" grosor={2} retraso={200}>ya
              no vamos a poder saber si hay una persona real al otro lado de la pantalla</Anotacion>.
            </p>
            <p>
              <SimboloEstudio tipo="estrella" margen semilla={7} retraso={200} />
              <Anotacion tipo="underline" color="var(--lila)" grosor={2} animar={false}>Junto al físico Alex Blania y Max Novendstern fundó Tools for Humanity</Anotacion>. La propuesta era radical:{" "}
              <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={500}>un sistema biométrico que verifica que eres un humano único</Anotacion>, sin depender de un DNI, un gobierno
              ni una red social. Y que, de paso, reparte una nueva criptomoneda entre todos los verificados,
              como una especie de renta básica universal experimental.
            </p>
          </div>

          <div className="gbc-quote">
            <div className="gbc-quote-t">
              «Si la IA automatiza la mayoría del trabajo, necesitaremos algo como una renta básica universal.
              Y para repartirla de forma justa, primero necesitas saber quién es una persona real.»
            </div>
            <div className="gbc-quote-a">— Sam Altman, sobre la tesis fundacional de Worldcoin</div>
          </div>

          <div className="gbc-body" style={{ marginTop: 28 }}>
            <p>
              El proyecto se presentó públicamente en 2021 y lanzó su token en julio de 2023. En 2025, la compañía renombró el ecosistema de <strong>Worldcoin</strong> a{" "}
              <Anotacion tipo="underline" color="var(--azul)" grosor={2} animar={false}><strong>World</strong></Anotacion>. Quería dejar claro que el proyecto es mucho más que un token: es una
              identidad digital (World ID), una app (World App) y su propia red blockchain (World Chain). El token sigue llamándose <Anotacion tipo="circle" junta animar={false}>WLD</Anotacion>.
            </p>
          </div>
      </GuiaSeccion>

      {/* ── SECCIÓN 2: CÓMO FUNCIONA ── FREE */}
      <GuiaSeccion
        id="como-funciona"
        n={2}
        color="lila"
        rotulo="Cómo funciona"
        titulo="Cómo funciona: el Orb, World ID y World Chain"
        enUnaLinea="El Orb convierte tu iris en un código que solo sirve para comprobar que eres único, y World ID lo demuestra ante una aplicación sin revelar quién eres."
      >
          <div className="gbc-body">
            <p>
              El proceso, en teoría, es sencillo. Te acercas a un Orb, un dispositivo esférico pulido del tamaño de un balón de playa. Miras a su
              cámara durante unos segundos y el aparato <Anotacion tipo="underline" color="var(--lila)" grosor={2} retraso={200}>captura el patrón único de tu iris</Anotacion> con sensores
              infrarrojos y de luz visible.
            </p>
            <p>
              Ese patrón se convierte en <Anotacion tipo="underline" color="var(--azul)" grosor={2} animar={false}>un código matemático (un <em>hash</em>)</Anotacion> que representa tu iris sin ser
              una imagen legible. Según Tools for Humanity, la fotografía original se elimina del dispositivo tras
              el procesado — solo el hash, cifrado, se usa para comprobar en el futuro que ese iris no se ha
              verificado ya con otra cuenta. A cambio, recibes tu <strong><Anotacion tipo="circle" junta retraso={500}>World ID</Anotacion></strong> y un primer reparto de
              tokens WLD en la app.
            </p>
          </div>

          <Postit color="amarillo" giro={-1.5}>
            <SimboloEstudio tipo="nb" color="naranja" className="postit-esquina" retraso={300} />
            <div className="postit-titulo">La pieza clave: pruebas de conocimiento cero</div>
            <div className="postit-cuerpo">
              <p>Cuando usas World ID para verificarte en una app, no le envías tu iris ni tu hash — le envías una{" "}
              <em> prueba matemática</em> <Anotacion tipo="underline" color="var(--lila)" grosor={2} animar={false}>de que posees un World ID válido y único, sin revelar cuál</Anotacion>. Es como
              demostrar que tienes carné de conducir sin enseñar el carné: la app solo aprende «sí, es un
              humano único verificado», nada más.</p>
            </div>
          </Postit>

          <div className="gbc-ancho">
            <GuideOrbScanner />
          </div>
      </GuiaSeccion>

      {/* ── SECCIÓN 3: ESTADO 2026 ── */}
      <GuiaSeccion
        id="estado-actual"
        n={3}
        color="amarillo"
        rotulo="Dónde está hoy"
        titulo="Worldcoin en 2026: de experimento a red global"
        enUnaLinea="Más de 26 millones de personas han pasado por un Orb, y el proyecto ahora se llama World: identidad, aplicación y red propia."
      >
          <div className="gbc-body">
            <p>
              Lo que empezó como un proyecto experimental con un puñado de Orbs en San Francisco y Nairobi
              se ha convertido en una de las redes de identidad digital más grandes del mundo. <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={200}>Más de 26
              millones de personas han pasado por un Orb</Anotacion>, y la compañía sigue desplegando dispositivos —
              ahora también en tiendas, quioscos y puntos de venta en más de 160 países.
            </p>
            <p>
              <Anotacion tipo="underline" color="var(--lila)" grosor={2} retraso={500}>World Chain, la Layer 2 de <Link href="/guias/ethereum">Ethereum</Link> del proyecto</Anotacion>, prioriza el tráfico de usuarios verificados
              con World ID frente al de bots — una propuesta directa contra el problema del spam y el MEV
              (extracción de valor por bots) que afecta a otras redes.
            </p>
          </div>

          <div className="gbc-stats">
            <GuideAnimatedStat end={26} suffix="M+" decimals={0} label="Humanos verificados con el Orb" source="Tools for Humanity, 2026" />
            <GuideAnimatedStat end={160} suffix="+" decimals={0} label="Países con Orbs activos" source="World Network, 2026" />
            <GuideAnimatedStat end={250} prefix="$" suffix="M+" decimals={0} label="Financiación recaudada" source="Crunchbase, rondas acumuladas" />
            <GuideAnimatedStat end={10} suffix="B" decimals={0} label="Tope máximo de tokens WLD" source="Worldcoin Foundation" />
          </div>

          <Postit color="menta" giro={1.5} className="wld-nota">
            <SimboloEstudio tipo="check" color="menta" className="postit-esquina" semilla={4} animar={false} />
            <div className="postit-titulo">De Worldcoin a World</div>
            <div className="postit-cuerpo">
              <p>En 2025 la marca «Worldcoin» pasó a un segundo plano y la compañía adoptó «World» como
              nombre paraguas de todo el ecosistema: World ID (identidad), World App (la super-app/wallet)
              y World Chain (la red). El token conserva el ticker WLD. El cambio refleja la ambición del
              proyecto: dejar de ser «una cripto más» para convertirse en <Anotacion tipo="underline" color="var(--menta)" grosor={2} animar={false}>la capa de identidad de internet</Anotacion>.</p>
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
        titulo="Para qué sirve World ID más allá de cobrar tokens"
        enUnaLinea="El reparto de WLD es el gancho; el producto de verdad es World ID, una forma de demostrar que detrás de una cuenta hay una persona."
      >
          <div className="gbc-body">
            <p>
              El reparto de WLD es solo el gancho inicial. <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={200}>El verdadero producto es World ID</Anotacion>, y ya se está
              usando — o probando — para resolver problemas muy concretos de la era digital.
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
        titulo="Tokenomics: cómo se reparten los 10.000 millones de WLD"
        enUnaLinea="Hay un máximo de 10.000 millones de WLD, y tres de cada cuatro se reparten entre personas verificadas a lo largo de unos 15 años."
      >
          <div className="gbc-body">
            <p>
              El suministro de WLD tiene un tope máximo de 10.000 millones de tokens. <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={200}>La mayor parte —
              tres de cada cuatro tokens — está reservada para repartirse entre los humanos verificados</Anotacion> <Anotacion tipo="underline" color="var(--azul)" grosor={2} animar={false}>a
              lo largo de unos 15 años</Anotacion>, en forma de grants periódicos. El resto se divide entre el equipo
              de Tools for Humanity, los inversores que financiaron el proyecto antes del lanzamiento, y
              una reserva gestionada por la Worldcoin Foundation.
            </p>
          </div>
          <GuideWorldTokenomics />
          <Postit color="amarillo" giro={-1} className="wld-nota">
            <SimboloEstudio tipo="estrella" color="naranja" className="postit-esquina" semilla={15} retraso={300} />
            <div className="postit-titulo">Por qué importa el reparto a 15 años</div>
            <div className="postit-cuerpo">
              <p>Repartir el 75% del suministro tan lentamente busca dos cosas: <Anotacion tipo="underline" color="var(--azul)" grosor={2} animar={false}>evitar que la entrada masiva
              de tokens dispare la inflación de golpe</Anotacion>, y dar tiempo a que la red crezca — cuantos más humanos
              se verifiquen con el tiempo, más «tarta» queda por repartir entre los que llegan tarde. Los
              tokens del equipo e inversores, como en la mayoría de proyectos cripto, están sujetos a
              periodos de bloqueo (vesting) para evitar ventas masivas nada más salir a bolsa.</p>
            </div>
          </Postit>
      </GuiaSeccion>

      {/* ── SECCIÓN 6: CONTROVERSIAS ── */}
      <GuiaSeccion
        id="controversias"
        n={6}
        color="coral"
        rotulo="Riesgos reales"
        titulo="Las controversias: privacidad, ética y prohibiciones"
        enUnaLinea="Un iris filtrado no se puede cambiar como una contraseña: por eso los reguladores miran a Worldcoin con lupa."
      >
          <div className="gbc-body">
            <p>
              Worldcoin no ha sido bien recibido en todas partes. Pedir a millones de personas que entreguen
              su dato biométrico más único e irremplazable — <Anotacion tipo="underline" color="var(--coral)" grosor={2} retraso={200}>el iris no se puede «cambiar» como una
              contraseña si se filtra</Anotacion> — ha puesto al proyecto bajo la lupa de reguladores de todo el mundo.
            </p>
            <p>
              <SimboloEstudio tipo="exclamacion" color="coral" margen semilla={9} animar={false} />
              Hay dos críticas centrales. La <strong><Anotacion tipo="circle" junta animar={false}>de privacidad</Anotacion></strong>: ¿qué pasa si esa base de datos
              biométrica se filtra o se usa para algo distinto a lo prometido? Y la <strong><Anotacion tipo="circle" junta animar={false}>ética</Anotacion></strong>:
              varios de los primeros despliegues del Orb se hicieron en países con ingresos bajos —
              Kenia, Indonesia — pagando cantidades pequeñas a cambio del escaneo, lo que generó dudas
              sobre si el consentimiento era realmente libre o si se estaba explotando la necesidad económica
              de la gente.
            </p>
          </div>

          <div className="gbc-fc-section" style={{ padding: 0 }}>
            <h3 className="gbc-title" style={{ fontSize: 20, marginTop: 8 }}>Radar regulatorio</h3>
            <GuideFlipCards cards={COUNTRY_CARDS} tipo="riesgo" />
          </div>

          <Postit color="coral" giro={1.5} className="wld-nota">
            <SimboloEstudio tipo="exclamacion" color="coral" className="postit-esquina" retraso={300} />
            <div className="postit-titulo">El riesgo que no tiene marcha atrás</div>
            <div className="postit-cuerpo">
              <p>Una contraseña filtrada se puede cambiar. Una tarjeta de crédito robada se puede cancelar.{" "}
              <Anotacion tipo="highlight" color="var(--amarillo)" grosor={2} iteraciones={1} retraso={500}>Un iris filtrado es para siempre</Anotacion> — es la razón por la que <Anotacion tipo="underline" color="var(--lila)" grosor={2} animar={false}>los reguladores tratan los datos
              biométricos con un estándar de protección mucho más alto</Anotacion> que cualquier otro dato personal.
              Tools for Humanity insiste en que no almacena imágenes y en que el sistema está diseñado para
              minimizar ese riesgo, pero la discusión sobre si es suficiente sigue abierta en varios países.</p>
            </div>
          </Postit>
      </GuiaSeccion>

      {/* ── VÍDEO ── */}
      <section id="video" className="gbc-section">
        <div className="gbc-gc">
          <GuideVideoEmbed youtubeId="SXYGxTEcP_w" title="¿Qué es Worldcoin? Explicado" />
        </div>
      </section>

      {/* ── Anuncio final: tras el contenido y antes del quiz ── */}
      <GuiaAnuncio producto="portfolio" estado={isPremium ? "premium" : isRegistered ? "cuenta" : "anonimo"} />

      {/* ── QUIZ ── */}
      <section id="quiz" className="gbc-section">
        <div className="gbc-gc">
          <h2 className="sr-only">Demuestra lo que sabes — 5 preguntas, badge en juego</h2>
          {isRegistered ? <GuideWorldQuiz /> : <GuideQuizCuenta slug={SLUG} />}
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
