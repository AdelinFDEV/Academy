import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { CreditCard, Crown, ShieldCheck, Zap } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import Footer from "@/components/Footer";
import SiteNav from "@/components/SiteNav";
import DisclaimerRiesgo from "@/components/DisclaimerRiesgo";
import Tecla from "@/components/cuaderno/Tecla";
import BarraCompra from "@/components/pub/BarraCompra";
import BotonPremium from "@/components/pub/BotonPremium";
import PortadaCurso from "@/app/cursos/PortadaCurso";
import { BREAKDOWNS, MILESTONES } from "@/components/trading/tjStats";
import { INSTAGRAM_DM_URL } from "@/lib/contacto";
import { cursosPublicados, duracion } from "@/lib/cursos";
import { temasDelForo } from "@/lib/foro/datos/hilos";
import { foroALaVista } from "@/lib/foro/permisos";
import { GLOSARIO_CON_PAGINA } from "@/lib/glosario";
import { guiasVisibles } from "@/lib/guiasVisibles";
import { herramienta } from "@/lib/herramientas";
import { resumenPortfolioPublico } from "@/lib/portfolio-publico";
import { PREGUNTAS_FRECUENTES } from "@/lib/preguntas-frecuentes";
import { PREMIUM_PRICE_EUR, precioEur } from "@/lib/stripe";
import "@/components/pub/pub.css";
import "./premium.css";

export const metadata: Metadata = {
  alternates: { canonical: "/premium" },
  title: "Hazte Premium",
  description:
    `Diario de Trading, la cartera real de AdelinBTC en directo y cursos con certificado, por ${PREMIUM_PRICE_EUR.toFixed(2).replace(".", ",")} €/mes. Sin permanencia.`,
};

/**
 * /premium — la página que vende la suscripción. A ella llevan todos los
 * «Ver todo lo que incluye» de la web.
 *
 * Rehecha desde cero el 25-12-2026 en el estilo de las páginas públicas
 * (ESTILO-PUBLICO.md), hermana de /cursos y de las fichas del Portfolio y del
 * Diario: franjas a todo el ancho, titulares en dos colores, líneas finas y
 * ningún dibujo. Color: el violeta de Premium, con el amarillo de la acción.
 *
 * Es UNA página; según quién mira cambian las llamadas y lo que sobra:
 *  · sin sesión → el botón de Premium (/api/checkout pasa solo por el registro
 *    y vuelve al pago) y dos salidas discretas: entrar, o la cuenta gratis;
 *  · con sesión y sin Premium → el mismo botón, directo al pago;
 *  · ya Premium (o admin) → no se le vende nada: ve que lo tiene, sus accesos
 *    (cada herramienta, y sus certificados), cómo gestionar la suscripción y
 *    las preguntas. Ni piezas, ni comparación, ni pasos, ni cierre.
 *
 * De arriba abajo, para quien aún no es Premium:
 *  1. Hero (tinta): qué es, lo que incluye en cuatro líneas y, al lado, el
 *     plan: el precio en grande, el botón y las tres garantías.
 *  2. Las piezas (lila), cada una en su color y con sus cifras reales: los
 *     cursos a todo el ancho, con sus portadas, y debajo el portfolio, el
 *     diario y el foro. Cada una enlaza a su página.
 *  3. La cuenta gratis frente a Premium (blanco): una tabla, fila a fila, y
 *     debajo las dos puertas.
 *  4. El alta y la baja, paso a paso (tinta).
 *  5. Preguntas frecuentes (blanco): todas las de la fuente única
 *     (preguntas-frecuentes.ts).
 *  6. El cierre (violeta): el precio y el botón otra vez. Y, detrás, el
 *     descargo de riesgo (DisclaimerRiesgo, el único de la web).
 *
 * Todo lo que se promete existe y se puede comprobar:
 *  · Las cifras salen de los datos: los cursos publicados (Supabase), el
 *    resumen público del portfolio (solo agregados: ni monedas ni importes),
 *    los hitos y los desgloses del diario (tjStats.ts), los temas del foro,
 *    las guías visibles y los términos con página. Si un dato no llega, esa
 *    cifra no sale: mejor sin ella que con una equivocada.
 *  · El foro: leer es de todos; preguntar, responder y valorar, de Premium
 *    (FORO.md). Si el foro no está abierto para quien mira, no se anuncia.
 *  · La insignia «Miembro Fundador» se da con el primer pago (webhook de
 *    Stripe, logros.tsx: `first-premium`).
 *  · El precio queda fijado mientras siga la suscripción, y se cancela desde
 *    «Mi perfil», en el portal de Stripe (las dos cosas, en las preguntas).
 *  · Del Diario y del Portfolio solo se dice lo que hacen (sus fichas lo
 *    detallan): ni avisos, ni señales, ni conexión con exchanges.
 *
 * Lo que se quitó el 06-11-2026 por no ser verdad (reseñas inventadas, «+100
 * traders», «soporte prioritario», «cancela en 1 clic») no vuelve: presentar
 * reseñas que no son de clientes reales lo prohíbe la normativa europea.
 */

// El precio sale de la misma constante que cobra Stripe: nunca a mano.
const PRECIO = precioEur(PREMIUM_PRICE_EUR);
const PRECIO_DIA = precioEur(Math.round((PREMIUM_PRICE_EUR / 30) * 100) / 100);

const nf = (n: number) => new Intl.NumberFormat("es-ES").format(n);

/** Los hitos con niveles del diario, de la misma lista que usa (sin el súper hito). */
const HITOS = MILESTONES.filter((m) => m.group !== "leyenda").length;
/** Por cuántos lados desglosa el diario el resultado: par, estrategia, dirección, día y hora. */
const DESGLOSES = Object.keys(BREAKDOWNS).length;

/** Las fichas públicas de las dos herramientas y dónde se abren, del catálogo (fuente única). */
const PORTFOLIO = herramienta("portfolio");
const DIARIO = herramienta("diario");

const NUMERO = ["", "Una pieza", "Dos piezas", "Tres piezas", "Cuatro piezas"];

/** Las tres garantías, las mismas en el hero y en el cierre. */
function Garantias() {
  return (
    <ul className="pm-garantias">
      <li><ShieldCheck size={18} strokeWidth={2.4} aria-hidden="true" />Sin permanencia</li>
      <li><Zap size={18} strokeWidth={2.4} aria-hidden="true" />Acceso inmediato</li>
      <li><CreditCard size={18} strokeWidth={2.4} aria-hidden="true" />Pago seguro con Stripe</li>
    </ul>
  );
}

/** Una celda de la comparación: incluido o no, con su texto para el lector de pantalla. */
function Marca({ si }: { si: boolean }) {
  return (
    <span className={si ? "pm-si" : "pm-no"}>
      <span className="sr-only">{si ? "Incluido" : "No incluido"}</span>
    </span>
  );
}

/**
 * Una pieza de Premium, en su color: su nombre, lo que es en una frase, sus
 * cifras reales, lo que trae en filas y el botón que lleva a su página, donde
 * se ve por dentro. Con `lado`, va a todo el ancho y lleva
 * algo más (las portadas de los cursos): a la derecha en el ordenador y, en el
 * móvil, tras las cifras, que es donde va en el HTML.
 */
function Pieza({ id, tono, nombre, lema, datos, filas, accion, lado, pegatina }: {
  id: string;
  tono: "cursos" | "portfolio" | "diario" | "foro";
  nombre: string;
  lema: ReactNode;
  /** Sus cifras (o, en el foro, sus temas). Sin datos, la franja no sale. */
  datos: ReactNode;
  filas: ReactNode[];
  accion: ReactNode;
  lado?: ReactNode;
  /** Su dibujo, el mismo que en el hero de la portada: va en la esquina. */
  pegatina?: string;
}) {
  return (
    <article id={id} className={`pm-pieza pm-pieza--${tono}${lado ? " pm-pieza--ancha" : ""}${pegatina ? " pm-pieza--dibujo" : ""}`}>
      {pegatina && <Image src={pegatina} alt="" width={200} height={200} className="pm-pieza-pegatina" draggable={false} />}
      <header className="pm-pieza-cab">
        <h3 className="pm-pieza-nombre">{nombre}</h3>
        <p>{lema}</p>
      </header>
      {datos ? <div className="pm-pieza-datos">{datos}</div> : null}
      {lado}
      <ul className="pm-filas">
        {filas.map((f, i) => <li key={i}>{f}</li>)}
      </ul>
      <div className="pm-pieza-pie">{accion}</div>
    </article>
  );
}

export default async function PremiumPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  // El perfil y todo lo que no depende de quién mira, a la vez. Lo que puede
  // fallar por su cuenta (el foro, las guías) no tumba la página: sin dato.
  const [{ data: profile }, cursos, cartera, guias, foroAbierto, temasForo] = await Promise.all([
    user ? supabase.from("profiles").select("role, full_name").eq("id", user.id).single() : Promise.resolve({ data: null }),
    cursosPublicados(),
    resumenPortfolioPublico(),
    guiasVisibles().catch(() => []),
    foroALaVista(!!user),
    temasDelForo().catch(() => []),
  ]);
  const role = profile?.role ?? "free";
  const isPremium = role === "premium" || role === "admin";
  // Su nombre de pila, si lo ha puesto: solo para saludar a quien ya es Premium.
  const nombre = (profile as { full_name?: string | null } | null)?.full_name?.trim().split(/\s+/)[0] || null;

  // Los totales de los cursos publicados: crecen solos con cada curso nuevo.
  // Un examen por módulo más el final de cada curso, como en /cursos.
  const total = cursos.length;
  const totalModulos = cursos.reduce((t, c) => t + c.modulos, 0);
  const totalLecciones = cursos.reduce((t, c) => t + c.lecciones, 0);
  const totalMinutos = cursos.reduce((t, c) => t + c.minutos, 0);
  const losCursos = total > 1 ? `Los ${nf(total)} cursos` : total === 1 ? "El curso" : "Todos los cursos";

  const temas = foroAbierto ? temasForo : [];
  const numPiezas = 3 + (foroAbierto ? 1 : 0);

  /* ── Lo que incluye, en una línea por pieza: el hero de quien compra y los
        accesos de quien ya es Premium. Cada una, a su sección de más abajo
        o, con Premium, a la herramienta. ── */
  const incluye: { id: string; nombre: string; union: string; texto: string; abrir: string }[] = [
    { id: "cursos", nombre: losCursos, union: ", ", texto: "con examen y certificado", abrir: "/cursos" },
    { id: "portfolio", nombre: PORTFOLIO.label, union: ": ", texto: "mi cartera real, en spot y DCA de Bitcoin", abrir: PORTFOLIO.premiumHref ?? "/portfolio" },
    { id: "diario", nombre: DIARIO.label, union: ": ", texto: "tus operaciones y tus cifras, calculadas solas", abrir: DIARIO.premiumHref ?? "/dashboard/trading" },
    ...(foroAbierto ? [{ id: "foro", nombre: "Foro", union: ": ", texto: "preguntar y responder", abrir: "/foro" }] : []),
  ];
  // Lo mismo, en una frase, para el cierre.
  const todo = `${losCursos}, el ${PORTFOLIO.label}${foroAbierto ? `, el ${DIARIO.label} y el foro` : ` y el ${DIARIO.label}`}.`;

  /* ── La cuenta gratis frente a Premium. Cada fila se puede comprobar: las
        guías y el diccionario se leen sin cuenta y la cuenta añade el quiz y
        guardar; la calculadora pierde su tope con la cuenta; los logros son
        de la cuenta (herramientas.ts); y el foro se lee sin Premium. ── */
  const gratis: { nombre: string; texto: string; href?: string }[] = [
    { nombre: "Guías de criptomonedas", texto: `${guias.length > 0 ? `Las ${nf(guias.length)}, enteras` : "Enteras"}, con su quiz y su logro`, href: "/guias" },
    { nombre: "Diccionario", texto: `${nf(GLOSARIO_CON_PAGINA.length)} términos explicados, y guardar los tuyos`, href: "/glosario" },
    { nombre: "Calculadora de precio", texto: "Sin límite de cálculos", href: "/calculadora" },
    // Los logros piden sesión: a quien no ha entrado no se le enlaza una página que le rebota al acceso.
    { nombre: "Logros y racha", texto: "Lo que vas completando, en tu panel", href: user ? "/logros" : undefined },
    ...(foroAbierto ? [{ nombre: "Foro: leer", texto: "Todas las preguntas y sus respuestas", href: "/foro" }] : []),
  ];
  const dePago: { nombre: string; texto: string; href?: string }[] = [
    { nombre: "Cursos", texto: `${total > 0 ? `${losCursos}, con` : "Con"} examen y certificado`, href: "/cursos" },
    { nombre: PORTFOLIO.label, texto: "Mi cartera real: spot y DCA de Bitcoin", href: PORTFOLIO.paginaPublica },
    { nombre: DIARIO.label, texto: "Tus operaciones y tus estadísticas", href: DIARIO.paginaPublica },
    ...(foroAbierto ? [{ nombre: "Foro: participar", texto: "Preguntar, responder y valorar", href: "/foro" }] : []),
    { nombre: "Logro «Miembro Fundador»", texto: "Con tu primer pago, para siempre en tu perfil" },
  ];

  /* ── El alta y la baja. Lo que pasa de verdad: /api/checkout manda al
        registro a quien no ha entrado y vuelve solo al pago (Stripe); al
        confirmarse, la cuenta pasa a Premium; y la baja se hace en el portal
        de Stripe, desde «Mi perfil». A quien ya ha entrado no se le cuenta el
        primer paso: ya lo dio. ── */
  const pasos: { titulo: string; texto: string }[] = [
    ...(user ? [] : [{
      titulo: "Crea tu cuenta",
      texto: "Con Google o con tu correo. Si ya tienes una, entras con ella. Después pasas solo al pago.",
    }]),
    {
      titulo: "Paga con tarjeta",
      texto: "A través de Stripe, con el pago cifrado. Nosotros nunca vemos los datos de tu tarjeta.",
    },
    {
      titulo: "Entra al momento",
      texto: "En cuanto Stripe confirma el pago, tu cuenta tiene abierto todo lo de Premium.",
    },
    {
      // Corto a propósito: cabe en una línea, como los otros tres, y los textos
      // de los cuatro pasos arrancan pegados a su título.
      titulo: "Cancela cuando quieras",
      texto: "Desde «Mi perfil», en el portal seguro de Stripe. Mantienes el acceso hasta el final del periodo que ya has pagado.",
    },
  ];

  return (
    <div className="blog-page pb">
      <SiteNav user={!!user} isPremium={isPremium} isAdmin={role === "admin"} />

      <main className="pb-main pm">
        {/* ── 1 · El hero ── */}
        <section className="pb-franja pb-franja--tinta pb-franja--hero pm-hero" aria-labelledby="pm-titulo">
          <div className="pb-in">
            {isPremium ? (
              /* Quien ya es Premium: que lo tiene, y por dónde entrar. */
              <div className="pm-hero-rejilla pm-hero-rejilla--socio">
                <div className="pm-hero-texto">
                  <p className="pb-sello">
                    <Crown size={14} strokeWidth={2.4} fill="currentColor" aria-hidden="true" /> Premium activo
                  </p>
                  <h1 id="pm-titulo" className="pb-h1 pm-titulo pm-titulo--socio">
                    Ya eres <span className="pb-color">Premium</span>
                  </h1>
                  <p className="pb-lead">
                    {nombre ? `${nombre}, tienes` : "Tienes"} todo desbloqueado. Gracias por apoyar el proyecto.
                  </p>
                  <div className="pm-socio-acciones">
                    <Tecla href="/dashboard" color="amarillo" tamano="grande">Ir a mi panel</Tecla>
                    <Tecla href="/dashboard/perfil#suscripcion" color="blanca" tamano="grande">Gestionar mi suscripción</Tecla>
                  </div>
                </div>

                <nav className="pm-plan" aria-label="Tus accesos de Premium">
                  <p className="pm-plan-cab">Entra por donde quieras</p>
                  <ul className="pm-accesos">
                    {incluye.map((p) => (
                      <li key={p.id}>
                        <Link href={p.abrir}>
                          <b>{p.id === "cursos" ? "Cursos" : p.nombre}</b>
                          <span>{p.texto.charAt(0).toUpperCase() + p.texto.slice(1)}</span>
                        </Link>
                      </li>
                    ))}
                    <li>
                      <Link href="/dashboard/certificados"><b>Mis certificados</b><span>Los que has ganado, en tu vitrina</span></Link>
                    </li>
                  </ul>
                </nav>
              </div>
            ) : (
              <div className="pm-hero-rejilla">
                <div className="pm-hero-texto">
                  <p className="pb-sello">
                    <Crown size={14} strokeWidth={2.4} fill="currentColor" aria-hidden="true" /> Un solo plan
                  </p>
                  {/* Dos líneas fijas: cada una entra entera en su columna (premium.css). */}
                  <h1 id="pm-titulo" className="pb-h1 pm-titulo">
                    <span className="pm-linea">AdelinBTC Premium:</span>{" "}
                    <span className="pm-linea pb-color">deja de operar a ciegas</span>
                  </h1>
                  {/* Que es un solo plan ya lo dicen el sello y el titular de
                      la sección siguiente: aquí, lo que se paga y lo que se
                      tiene a cambio. */}
                  <p className="pb-lead">
                    Aprende con cursos, mira cómo gestiono mi cartera real y mide cada operación tuya. Un solo plan, sin permanencia.
                  </p>
                </div>

                {/* El plan: el precio en grande, el botón y las garantías. En
                    el móvil va justo debajo del texto, antes de la lista. */}
                <aside className="pm-plan" aria-label="El precio de Premium" data-compra>
                  <p className="pm-plan-cab">Todo incluido, por</p>
                  <p className="pm-plan-precio">
                    <strong>{PRECIO}</strong> <span>al mes</span>
                  </p>
                  <p className="pm-plan-nota">
                    Unos {PRECIO_DIA} al día. El precio se te queda fijado mientras sigas suscrito.
                  </p>
                  <BotonPremium tamano="grande" ancho />
                  <Garantias />
                  {/* Solo para quien no ha entrado: la puerta de quien ya tiene
                      cuenta (vuelve solo al pago) y, para quien no se decide,
                      la comparación de más abajo, donde sí está la cuenta gratis
                      (aquí era una salida dentro de la caja del precio, 27-12-2026). */}
                  {!user && (
                    <ul className="pm-otras">
                      <li>¿Ya tienes cuenta? <Link href="/login?next=/api/checkout">Inicia sesión</Link></li>
                      <li>¿Aún no te decides? <a href="#pm-compara">Compara gratis y Premium<span className="pb-flecha" aria-hidden="true">↓</span></a></li>
                    </ul>
                  )}
                </aside>

                {/* Lo que incluye, en una línea por pieza: cada una baja a su ficha. */}
                <ul className="pb-checks pm-incluye" aria-label="Lo que incluye Premium">
                  {incluye.map((p) => (
                    <li key={p.id}>
                      <a href={`#${p.id}`} className="pb-enlace">{p.nombre}</a>{p.union}{p.texto}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>

        {!isPremium && (
          <>
            {/* ── 2 · Las piezas, cada una en su color ── */}
            <section className="pb-franja pb-franja--lila pm-formas" aria-labelledby="pm-piezas">
              <div className="pb-in">
                <header className="pm-cab">
                  <h2 id="pm-piezas" className="pb-h2">
                    {NUMERO[numPiezas]}. <span className="pb-color">Una sola suscripción.</span>
                  </h2>
                  <p className="pb-lead">Cada una, con lo que trae dentro y un enlace para verla antes de decidir.</p>
                </header>

                {/* Los cursos, a todo el ancho: son la pieza con más dentro. */}
                <Pieza
                  id="cursos"
                  tono="cursos"
                  nombre="Cursos"
                  lema={
                    total > 0
                      ? <>Aprende en orden y termina con tu certificado: {duracion(totalMinutos)} de clase, por módulos y a tu ritmo.</>
                      : "Aprende en orden, por módulos y a tu ritmo, y termina con tu certificado."
                  }
                  datos={total > 0 && (
                    <ul className="pb-cifras">
                      <li><b>{nf(total)}</b><span>{total === 1 ? "curso" : "cursos"}</span></li>
                      <li><b>{nf(totalLecciones)}</b><span>lecciones</span></li>
                      <li><b>{nf(totalModulos + total)}</b><span>exámenes</span></li>
                    </ul>
                  )}
                  filas={[
                    <><b>Examen en cada módulo</b> y examen final, con nota de 0 a 10.</>,
                    <><b>Certificado verificable</b> con tu nombre: sigue siendo tuyo aunque dejes Premium.</>,
                    <><b>Los cursos que se publiquen</b>, también incluidos, sin pagar aparte.</>,
                  ]}
                  accion={<Tecla href="/cursos" color="blanca">{total > 1 ? `Ver los ${nf(total)} cursos` : "Ver los cursos"}</Tecla>}
                  lado={total > 0 && (
                    /* Las portadas de verdad, cada una a su curso. */
                    <ul className="pm-cursos" aria-label="Los cursos publicados">
                      {cursos.map((c) => (
                        <li key={c.slug}>
                          <Link href={`/cursos/${c.slug}`} style={{ "--c": c.color } as CSSProperties}>
                            <span className="pm-curso-portada">
                              <PortadaCurso slug={c.slug} titulo={c.titulo} sizes="(max-width: 1199px) 25vw, (min-width: 1900px) 190px, 150px" />
                            </span>
                            <span className="pm-curso-titulo">{c.titulo}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                />

                <div className={`pm-trio${foroAbierto ? "" : " pm-trio--dos"}`}>
                  <Pieza
                    id="portfolio"
                    pegatina="/cuaderno/portfolio-pegatina.webp"
                    tono="portfolio"
                    nombre={PORTFOLIO.label}
                    lema="Mi cartera real, posición a posición. También lo que va en pérdidas."
                    datos={cartera ? (
                      <ul className="pb-cifras">
                        <li><b>{nf(cartera.posiciones)}</b><span>{cartera.posiciones === 1 ? "posición" : "posiciones"} en spot</span></li>
                        {cartera.dca && (
                          <li><b>{nf(cartera.dca.compras)}</b><span>{cartera.dca.compras === 1 ? "compra" : "compras"} de DCA</span></li>
                        )}
                      </ul>
                    ) : (
                      <p>Dos carteras, cada una por su lado: spot y DCA de Bitcoin.</p>
                    )}
                    filas={[
                      <><b>Cada moneda</b>, con su precio de entrada, su P&amp;L y su peso en la cartera.</>,
                      <><b>El DCA de Bitcoin</b>, compra a compra: fecha, importe y precio.</>,
                      <><b>Precios de mercado</b> de CoinGecko, al abrir la página.</>,
                      <><b>Sin señales ni avisos:</b> es para aprender a gestionar, no para copiar.</>,
                    ]}
                    accion={<Tecla href={PORTFOLIO.paginaPublica ?? "/herramientas/portfolio"} color="blanca">Ver cómo es por dentro</Tecla>}
                  />

                  <Pieza
                    id="diario"
                    pegatina="/cuaderno/diario-pegatina.webp"
                    tono="diario"
                    nombre={DIARIO.label}
                    lema="Tú apuntas cada operación; el diario hace las cuentas."
                    datos={
                      /* Lo que calcula, por su nombre: «17 hitos con niveles» no
                         le decía nada a quien aún no lo ha abierto (27-12-2026). */
                      <ul className="pm-temas" aria-label="Lo que calcula el diario">
                        {["Acierto", "Profit factor", "Esperanza", "Drawdown", "Rachas", "Curva de capital", "Calendario"].map((c) => (
                          <li key={c}><span>{c}</span></li>
                        ))}
                      </ul>
                    }
                    filas={[
                      <><b>Tus cifras, al día:</b> se calculan solas con cada operación que apuntas.</>,
                      <><b>Tu resultado, por {DESGLOSES} lados:</b> par, estrategia, dirección, día y hora.</>,
                      <><b>Tu ánimo de cada día</b>, cruzado con tus resultados.</>,
                      <><b>{nf(HITOS)} hitos con niveles</b>, que premian cómo operas antes que cuánto ganas. Y privado: solo lo ves tú.</>,
                    ]}
                    accion={<Tecla href={DIARIO.paginaPublica ?? "/herramientas/diario"} color="blanca">Ver cómo es por dentro</Tecla>}
                  />

                  {foroAbierto && (
                    <Pieza
                      id="foro"
                      pegatina="/cuaderno/burbujas-pegatina.webp"
                      tono="foro"
                      nombre="Foro"
                      lema="Pregunta lo que no te ha quedado claro, y ayuda a quien viene detrás."
                      datos={temas.length > 0 ? (
                        <ul className="pm-temas" aria-label="Temas del foro">
                          {temas.map((t) => (
                            <li key={t.slug}><Link href={`/foro/${t.slug}`}>{t.nombre}</Link></li>
                          ))}
                        </ul>
                      ) : (
                        <p>Preguntas y respuestas de la comunidad.</p>
                      )}
                      filas={[
                        <><b>Preguntar y responder</b>, con imágenes si hacen falta.</>,
                        <><b>Me gusta, etiquetas</b> y la mejor respuesta, que elige quien pregunta.</>,
                        <><b>Avisos</b> en la web cuando alguien te responde.</>,
                        <><b>Leerlo es gratis:</b> míralo antes de suscribirte.</>,
                      ]}
                      accion={<Tecla href="/foro" color="blanca">Entrar al foro</Tecla>}
                    />
                  )}
                </div>
              </div>
            </section>

            {/* ── 3 · La cuenta gratis frente a Premium ── */}
            <section className="pb-franja" aria-labelledby="pm-compara">
              <div className="pb-in">
                <header className="pm-cab">
                  <h2 id="pm-compara" className="pb-h2">
                    Lo gratuito sigue siendo tuyo. <span className="pb-color pm-bloque">Premium abre lo demás.</span>
                  </h2>
                  <p className="pb-lead">Qué da la cuenta gratis y qué añade la suscripción, fila a fila.</p>
                </header>

                <table className="pm-tabla">
                  <caption className="sr-only">Qué incluye la cuenta gratis y qué incluye Premium</caption>
                  <colgroup>
                    <col />
                    <col className="pm-col-plan" />
                    <col className="pm-col-plan" />
                  </colgroup>
                  <thead>
                    <tr>
                      <th scope="col"><span className="sr-only">Qué incluye</span></th>
                      <th scope="col">
                        <span className="pm-plan-nombre"><span className="pm-solo-pc">Cuenta </span>gratis</span>
                        <small>0€</small>
                      </th>
                      <th scope="col" className="pm-de-premium">
                        <span className="pm-plan-nombre">Premium</span>
                        <small>{PRECIO}<span className="pm-solo-pc"> al mes</span></small>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="pm-grupo"><th scope="rowgroup">Con la cuenta gratis</th><td /><td className="pm-de-premium" /></tr>
                    {gratis.map((f) => (
                      <tr key={f.nombre}>
                        <th scope="row">
                          <span className="pm-rotulo">
                            {f.href ? <Link href={f.href}>{f.nombre}</Link> : <b>{f.nombre}</b>} <span>{f.texto}</span>
                          </span>
                        </th>
                        <td><Marca si /></td>
                        <td className="pm-de-premium"><Marca si /></td>
                      </tr>
                    ))}
                  </tbody>
                  <tbody>
                    <tr className="pm-grupo"><th scope="rowgroup">Solo con Premium</th><td /><td className="pm-de-premium" /></tr>
                    {dePago.map((f) => (
                      <tr key={f.nombre}>
                        <th scope="row">
                          <span className="pm-rotulo">
                            {f.href ? <Link href={f.href}>{f.nombre}</Link> : <b>{f.nombre}</b>} <span>{f.texto}</span>
                          </span>
                        </th>
                        <td><Marca si={false} /></td>
                        <td className="pm-de-premium"><Marca si /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {/* Las dos puertas, bajo sus columnas: la llamada de mitad de
                    página. A quien ya ha entrado no se le pide registrarse. */}
                <div className="pm-puertas" data-compra>
                  <p className="pm-puertas-texto">
                    {user
                      ? "La cuenta gratis ya la tienes. Lo de Premium se abre en cuanto se confirma el pago."
                      : "La cuenta gratis no pide tarjeta. Y si empiezas por ella, te haces Premium cuando quieras."}
                  </p>
                  <BotonPremium className="pm-puerta-premium" />
                  {!user && (
                    <Tecla href="/register?next=/premium" color="blanca" className="pb-tecla-linea pm-puerta-gratis">Crear cuenta gratis</Tecla>
                  )}
                </div>
              </div>
            </section>

            {/* ── 4 · El alta y la baja ── */}
            <section className="pb-franja pb-franja--tinta" aria-labelledby="pm-alta">
              <div className="pb-in">
                <header className="pm-cab">
                  <h2 id="pm-alta" className="pb-h2">
                    El alta, paso a paso. <span className="pb-color pm-bloque">Y la baja, cuando quieras.</span>
                  </h2>
                </header>
                <ol className={`pb-pasos pb-pasos--${pasos.length}`}>
                  {pasos.map((p, i) => (
                    <li key={p.titulo}>
                      <span className="pb-paso-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                      <h3 className="pb-paso-titulo">{p.titulo}</h3>
                      <p>{p.texto}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </section>
          </>
        )}

        {/* ── 5 · Preguntas frecuentes ── Las de la fuente única, todas. */}
        <section className="pb-franja" aria-labelledby="pm-faq">
          <div className="pb-in">
            <div className="pb-preguntas">
              <div className="pb-preguntas-lado">
                <h2 id="pm-faq" className="pb-h2">Preguntas <span className="pb-color">frecuentes</span></h2>
                <p className="pb-suave">
                  {isPremium ? "Lo que conviene saber de tu suscripción." : "Lo que conviene saber antes de suscribirte."}
                </p>
                <p>
                  <a href={INSTAGRAM_DM_URL} target="_blank" rel="noopener noreferrer" className="pb-enlace">
                    ¿No está tu duda? Escríbeme por Instagram
                  </a>
                </p>
              </div>
              <div className="pb-faq">
                {PREGUNTAS_FRECUENTES.map((f) => (
                  <details key={f.q}>
                    <summary>{f.q}</summary>
                    <p>{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── 6 · El cierre: el precio y el botón otra vez ── */}
        {!isPremium && (
          <section className="pb-franja pb-franja--color pm-cierre" aria-labelledby="pm-cierre">
            <div className="pb-in">
              <div className="pm-cierre-rejilla">
                <div>
                  <h2 id="pm-cierre" className="pb-h2">
                    Todo incluido, <span className="pb-color pm-bloque">por {PRECIO} al mes</span>
                  </h2>
                  {/* «Sin permanencia» ya va al lado, en las garantías. */}
                  <p className="pb-lead">
                    {todo} Si no te convence, te das de baja desde tu perfil.
                  </p>
                </div>
                <div className="pm-cierre-accion" data-compra>
                  <BotonPremium tamano="grande" ancho />
                  <Garantias />
                  {!user && (
                    <ul className="pm-otras">
                      <li>¿Ya tienes cuenta? <Link href="/login?next=/api/checkout">Inicia sesión</Link></li>
                    </ul>
                  )}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ── El descargo de riesgo, el único de la web, donde ha ido siempre
            en esta página: después de la última llamada. ── */}
        {!isPremium && (
          <div className="pb-franja pm-descargo">
            <div className="pb-in">
              <DisclaimerRiesgo variante="portfolio" />
            </div>
          </div>
        )}
      </main>

      {/* La barra de compra del móvil: la página mide unas doce pantallas. */}
      {!isPremium && (
        <BarraCompra>
          <p className="pb-barra-precio"><strong>{PRECIO}</strong> al mes<small>Todo incluido</small></p>
          <BotonPremium />
        </BarraCompra>
      )}

      <Footer />
    </div>
  );
}
