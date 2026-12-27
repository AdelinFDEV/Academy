import { createClient } from "@/lib/supabase/server";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, BookMarked, BookOpenText, Crown, GraduationCap, MessageCircle, NotebookPen, Shield, Sparkles, Trophy } from "lucide-react";
import DashboardSavedGuides from "@/components/DashboardSavedGuides";
import DashboardSavedTerms from "@/components/DashboardSavedTerms";
import TwoFactorNudge from "@/components/TwoFactorNudge";
import AvatarUsuario from "@/components/AvatarUsuario";
import GuiaPortada from "@/components/GuiaPortada";
import PegatinaLogro, { colorDeLogro } from "@/components/panel/PegatinaLogro";
import RachaSemana from "@/components/panel/RachaSemana";
import Tecla from "@/components/cuaderno/Tecla";
import BotonPremium from "@/components/pub/BotonPremium";
import { pnlStr } from "@/components/trading/tjFormat";
import { milestoneBadgeId } from "@/components/trading/tjStats";
import { certificadosDelAlumno, cursosDelAlumno, logrosDeCursos, type CursoEnMarcha } from "@/lib/cursos";
import { fechaLarga, formatoNota } from "@/lib/cursos-progreso";
import { misPreguntas, novedadesDelForo } from "@/lib/foro/datos/mio";
import { fraseDeAviso } from "@/lib/foro/tipos";
import { GUIDES, GUIDES_NEWEST_FIRST } from "@/lib/guides";
import { destinoPorRuta, detalleDe, herramienta } from "@/lib/herramientas";
import { coleccionDeLogros, diarioLevel, isEarned } from "@/lib/logros";
import { resumenPortfolioPublico } from "@/lib/portfolio-publico";
import { semanaDeRacha } from "@/lib/rachaSemana";
import { getEffectiveStreak, todayStr } from "@/lib/streak";
import { PREMIUM_PRICE_EUR, precioEur } from "@/lib/stripe";

/** La semana de la racha. Fuera del componente: la fecha de hoy no puede leerse en el render. */
function semanaActual(racha: number, ultimoDia: string | null | undefined) {
  return semanaDeRacha(racha, racha > 0 ? ultimoDia ?? null : null, todayStr());
}

/** «2026-11-23» → «23/11», sin pasar por `Date` (que lo leería en UTC y podría mover el día). */
function diaMes(iso: string): string {
  const [, m, d] = iso.slice(0, 10).split("-");
  return d && m ? `${d}/${m}` : iso;
}

/** Un porcentaje con su signo y una decimal, a la española: «+12,4 %», «−3,0 %». */
function pctConSigno(n: number) {
  const v = Math.abs(n).toLocaleString("es-ES", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  return `${n > 0 ? "+" : n < 0 ? "−" : ""}${v} %`;
}

/** La fecha de un logro, en palabras; vacía si no la tiene. */
function fechaDelLogro(iso: string): string {
  return iso ? fechaLarga(new Date(iso)) : "";
}

/** Ahora, en milisegundos. Fuera del componente, como `semanaActual`: el render no lee el reloj. */
function ahoraMs(): number {
  return Date.now();
}

/** Hace cuánto, en palabras: para la última actividad de una pregunta. */
function haceCuanto(iso: string, ahora: number): string {
  const ms = ahora - new Date(iso).getTime();
  if (!Number.isFinite(ms) || ms < 0) return "";
  const min = Math.floor(ms / 60_000);
  if (min < 60) return min <= 1 ? "hace un momento" : `hace ${min} min`;
  const horas = Math.floor(min / 60);
  if (horas < 24) return horas === 1 ? "hace 1 hora" : `hace ${horas} horas`;
  const dias = Math.floor(horas / 24);
  if (dias < 30) return dias === 1 ? "ayer" : `hace ${dias} días`;
  const meses = Math.floor(dias / 30);
  return meses <= 1 ? "hace un mes" : `hace ${meses} meses`;
}

type Operacion = { date: string; pair: string; direction: string; pnl: number | null; result: string };

/** Cuántas operaciones salen en el resumen del diario. */
const ULTIMAS_OPERACIONES = 6;
/** Cuántos cursos a medias salen como mucho (los más avanzados). */
const CURSOS_EN_MARCHA = 4;
/** Cuántos logros conseguidos se enseñan (los más recientes); menos si al lado solo va una hoja. */
const ULTIMOS_LOGROS = 6;

/** Lo que le toca ahora en un curso, en una frase. */
function loQueToca(siguiente: CursoEnMarcha["siguiente"]): string {
  if (!siguiente) return "Sigue donde lo dejaste";
  if (siguiente.tipo === "leccion") return siguiente.titulo;
  return siguiente.tipo === "examen" ? `Examen del módulo ${siguiente.moduloOrden}` : "Examen final";
}

/** «1 respuesta», «3 respuestas». */
function respuestas(n: number): string {
  return n === 1 ? "1 respuesta" : `${n} respuestas`;
}

/**
 * El panel: el sitio privado de cada usuario. Enseña cómo va, no un índice de
 * la web, y cada bloque sale de sus datos. Con el estilo de dentro
 * (ESTILO-PUBLICO.md) desde el 25-12-2026.
 *
 * 1. En tinta: el saludo, por dónde seguir (su curso, su guía guardada o la
 *    primera guía) y su racha, sus logros y sus guías. Al admin, la tecla de
 *    su panel (se decide en el servidor: a nadie más le llega).
 * 2. Su Diario de Trading y, al lado, sus cursos y su foro. El foro solo sale
 *    si ha preguntado algo o tiene novedades.
 * 3. Sus guías: guardadas y completadas; sin ninguna, por dónde empezar.
 * 4. Sus logros y, si tiene, sus certificados y su diccionario.
 * 5. Lo demás de su cuenta y Premium a quien no lo tiene.
 */
export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, role, current_streak, last_seen, is_featured")
    .eq("id", user.id)
    .single();

  const effectiveStreak = getEffectiveStreak(profile?.current_streak, profile?.last_seen);

  const name = profile?.full_name || user.email?.split("@")[0] || "Usuario";
  const inicial = (name.trim().charAt(0) || "U").toUpperCase();
  // En el saludo, solo el nombre de pila: el completo se partía en dos líneas
  // y se comía media cabecera (27-12-2026).
  const nombrePila = name.trim().split(/\s+/)[0] || name;
  const role = profile?.role || "free";
  const isAdmin = role === "admin";
  const isPremium = role === "premium" || isAdmin;
  const planLabel = isAdmin ? "Admin" : isPremium ? "Premium" : "Plan gratuito";

  const [
    { data: savedTermsData },
    { data: savedGuidesData },
    { data: userBadgesData },
    { data: foto },
    { data: operacionesData },
    preguntas,
    certificados,
    cursos,
    novedades,
    logrosCursos,
    cartera,
  ] = await Promise.all([
    supabase
      .from("saved_terms")
      .select("term, definition, category")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false }),
    supabase
      .from("guide_saves")
      .select("guide_slug, saved_at")
      .eq("user_id", user.id)
      .order("saved_at", { ascending: false }),
    supabase
      .from("user_badges")
      .select("badge_id, unlocked_at")
      .eq("user_id", user.id)
      .order("unlocked_at", { ascending: false }),
    // La foto de perfil, para el saludo. Aparte: si la columna aún no existe,
    // falla sola y sale la inicial.
    supabase.from("profiles").select("avatar").eq("id", user.id).maybeSingle(),
    // El diario solo se resume a quien puede abrirlo. Sus operaciones, con su sesión.
    isPremium
      ? supabase
          .from("trades")
          .select("date, pair, direction, pnl, result")
          .eq("user_id", user.id)
          .order("date", { ascending: false })
          .order("created_at", { ascending: false })
          .limit(5000)
      : Promise.resolve({ data: [] as Operacion[] }),
    misPreguntas(user.id, 4),
    certificadosDelAlumno(user.id),
    cursosDelAlumno(user.id, isAdmin),
    novedadesDelForo(user.id, 3),
    // Un logro por curso publicado: se gana con el certificado, no con `user_badges`.
    logrosDeCursos(user.id),
    // El Portfolio Adelin, en agregados (los mismos de su ficha pública): a
    // quien es Premium, cómo va hoy; al resto, cuántas posiciones tiene. Si
    // falla devuelve null y su tarjeta sale sin cifras.
    resumenPortfolioPublico(),
  ]);

  // ── El foro: la tarjeta sale si tiene preguntas o si hay algo nuevo para él
  // (una respuesta, una réplica, un me gusta…), aunque no haya preguntado nada.
  const hayForo = preguntas.length > 0 || novedades.sinLeer > 0;
  // Las preguntas con una respuesta que aún no ha visto: llevan su marca.
  const conRespuestaNueva = new Set(
    novedades.avisos.flatMap((a) => (a.tipo === "respuesta" && a.hilo ? [a.hilo.id] : [])),
  );

  // ── Los cursos: a la vista, los que tiene a medias; los terminados se cuentan
  // (sus certificados salen más abajo).
  const enMarcha = cursos.filter((c) => !c.terminado);
  const terminados = cursos.length - enMarcha.length;

  const avatar = (foto as { avatar?: string | null } | null)?.avatar ?? null;
  const ahora = ahoraMs();

  // ── Guías ──
  const savedTermsList = savedTermsData ?? [];
  const savedGuidesList = (savedGuidesData ?? [])
    .map((sg) => ({ slug: sg.guide_slug, savedAt: sg.saved_at, meta: GUIDES.find((g) => g.slug === sg.guide_slug) }))
    .filter((sg): sg is { slug: string; savedAt: string; meta: NonNullable<typeof sg.meta> } => !!sg.meta);
  // Lo que tiene: los logros de `user_badges` y, por cada certificado, el de su curso.
  const earnedBadgeIds = new Set<string>([
    ...(userBadgesData ?? []).map((b) => b.badge_id as string),
    ...logrosCursos.filter((c) => c.conseguido).map((c) => `curso-${c.slug}`),
  ]);
  // Una guía está completada cuando tiene su logro: el quiz con nota perfecta.
  const guiasHechas = GUIDES_NEWEST_FIRST.filter((g) => earnedBadgeIds.has(g.badgeId));
  const sinGuias = savedGuidesList.length === 0 && guiasHechas.length === 0;
  // Las tres más nuevas que ni ha completado ni tiene ya guardadas.
  const guiasPorLeer = GUIDES_NEWEST_FIRST.filter(
    (g) => !earnedBadgeIds.has(g.badgeId) && !savedGuidesList.some((x) => x.slug === g.slug),
  ).slice(0, 3);

  // ── Logros ──
  // La cuenta única de la web (`coleccionDeLogros`): actividad, guías, cursos
  // y los hitos del diario. La misma cifra que enseña «Mis logros».
  const { defs: DASH_BADGES, total: logrosTotales } = coleccionDeLogros(earnedBadgeIds, logrosCursos);
  const conseguidos = DASH_BADGES.filter((b) => isEarned(earnedBadgeIds, b));
  const badgesPct = logrosTotales ? Math.round((conseguidos.length / logrosTotales) * 100) : 0;
  // Los más recientes primero, por su fecha. Un hito del diario se guarda
  // nivel a nivel: cuenta el último nivel que subió.
  const fechaDe = new Map<string, string>([
    ...(userBadgesData ?? []).map((b): [string, string] => [b.badge_id as string, String(b.unlocked_at ?? "")]),
    ...logrosCursos.flatMap((c): [string, string][] => (c.conseguido ? [[`curso-${c.slug}`, c.conseguido.fecha]] : [])),
  ]);
  const ultimaVez = (b: (typeof DASH_BADGES)[number]) => {
    const hito = b.diario;
    const ids = hito ? Array.from({ length: hito.levels }, (_, i) => milestoneBadgeId(hito.family, i + 1)) : [b.id];
    return ids.map((id) => fechaDe.get(id) ?? "").sort().at(-1) ?? "";
  };
  const ultimosLogros = [...conseguidos].sort((a, b) => ultimaVez(b).localeCompare(ultimaVez(a))).slice(0, certificados.length > 0 && savedTermsList.length === 0 ? 3 : savedTermsList.length > 0 && certificados.length === 0 ? 4 : ULTIMOS_LOGROS);
  // Sin ninguno: los primeros a por los que ir, con lo que piden a la vista.
  const proximosLogros = conseguidos.length === 0 ? DASH_BADGES.filter((b) => !b.diario && !b.cursoSlug).slice(0, 3) : [];

  const semana = semanaActual(effectiveStreak, profile?.last_seen);

  // ── El diario ──
  const operaciones = (operacionesData ?? []) as Operacion[];
  const totalOps = operaciones.length;
  const ganadas = operaciones.filter((o) => o.result === "win").length;
  const acierto = totalOps ? Math.round((ganadas / totalOps) * 100) : 0;
  const resultado = operaciones.reduce((s, o) => s + Number(o.pnl ?? 0), 0);
  const ultimas = operaciones.slice(0, ULTIMAS_OPERACIONES);
  const destinoDiario = destinoPorRuta("/dashboard/trading", { logueado: true, premium: isPremium });
  const signo = (n: number) => (n > 0 ? "dn-sube" : n < 0 ? "dn-baja" : "");

  // ── Por dónde seguir: el curso más avanzado; si no, la última guía que guardó
  // y no ha completado; si no, la primera guía básica que le falte.
  const cursoActual = isPremium ? enMarcha[0] ?? null : null;
  const pendiente = (slug: string) => !guiasHechas.some((g) => g.slug === slug);
  const guardadaActual = savedGuidesList.find((g) => pendiente(g.slug))?.meta ?? null;
  const guiaActual = guardadaActual ?? GUIDES.find((g) => g.difficulty === "básico" && pendiente(g.slug)) ?? null;
  const guiasParaEmpezar = GUIDES_NEWEST_FIRST.filter((g) => g.slug !== guiaActual?.slug).slice(0, 3);

  const hayLado = certificados.length > 0 || savedTermsList.length > 0;

  return (
    <main className="pb-main dn" style={{ "--dn-c": "#5642d6" } as React.CSSProperties}>

      {/* ── El saludo, por dónde seguir y sus cifras ── */}
      <section className="pb-franja pb-franja--tinta pb-franja--hero">
        <div className="pb-in">
          <div className="pl-hero">
            <div className="pl-saludo">
              {avatar && <AvatarUsuario avatar={avatar} inicial={inicial} className="pl-foto" />}
              <h1 className="dn-h1 pl-h1">Hola, <span className="pb-color">{nombrePila}.</span></h1>
              <div className="pl-plan">
                <span className={`pb-etiqueta ${isPremium ? "pb-etiqueta--premium" : "pb-etiqueta--clara"}`}>
                  {isPremium && <Crown size={13} aria-hidden="true" />}
                  {planLabel}
                </span>
                {profile?.is_featured && <span title="30 días de racha">Usuario destacado</span>}
              </div>
              {(!isPremium || isAdmin) && (
                <div className="dn-acciones">
                  {!isPremium && <BotonPremium href="/premium" tamano="peq" />}
                  {isAdmin && (
                    <Tecla href="/admin" color="blanca" tamano="peq">
                      <Shield size={15} strokeWidth={2.4} aria-hidden="true" /> Panel admin
                    </Tecla>
                  )}
                </div>
              )}
            </div>

            {cursoActual ? (
              <div className="pl-sigue">
                <p className="dn-rotulo">Sigue donde lo dejaste</p>
                <h2 className="dn-h2">{loQueToca(cursoActual.siguiente)}</h2>
                <p className="dn-sub">{cursoActual.titulo}</p>
                <div className="pl-avance">
                  <span className="dn-barra" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={cursoActual.porcentaje} aria-label={`Progreso de ${cursoActual.titulo}`}>
                    <i style={{ width: `${cursoActual.porcentaje}%` }} />
                  </span>
                  <b>{cursoActual.porcentaje} %</b>
                </div>
                <Tecla href={`/aula/${cursoActual.slug}`} color="amarillo">Seguir el curso</Tecla>
              </div>
            ) : guiaActual && (
              <div className="pl-sigue">
                <p className="dn-rotulo">{guardadaActual ? "La tienes guardada" : sinGuias ? "Empieza por aquí" : "Tu siguiente guía"}</p>
                <h2 className="dn-h2">{guiaActual.title}</h2>
                <p className="dn-sub">Guía de nivel {guiaActual.difficulty} · {guiaActual.readTime}</p>
                <Tecla href={`/guias/${guiaActual.slug}`} color={isPremium ? "amarillo" : "blanca"}>Leer la guía</Tecla>
              </div>
            )}
          </div>

          <div className="pl-cifras">
            <div className="pl-cifra pl-cifra--racha">
              <Link href="/dashboard/logros">
                <span className="dn-rotulo">Racha</span>
                <span className="dn-numero">{effectiveStreak} <small>{effectiveStreak === 1 ? "día" : "días"}</small></span>
              </Link>
              <RachaSemana dias={semana} etiqueta="Tu racha en los últimos siete días" />
            </div>
            <Link href="/dashboard/logros" className="pl-cifra">
              <span className="dn-rotulo">Logros</span>
              <span className="dn-numero">{conseguidos.length} <small>de {logrosTotales}</small></span>
            </Link>
            <Link href="/guias" className="pl-cifra">
              <span className="dn-rotulo">Guías completadas</span>
              <span className="dn-numero">{guiasHechas.length} <small>de {GUIDES.length}</small></span>
            </Link>
          </div>
        </div>
      </section>

      {/* ── El diario y, al lado, los cursos y el foro. En el móvil, en ese
          mismo orden (los cursos, justo tras el diario: pedido por el admin). ── */}
      <section className="pb-franja pb-franja--lila">
        <div className="pb-in dn-pila">
          {/* El aviso del segundo paso, si le falta: lo primero tras el saludo. */}
          <TwoFactorNudge />

          {/* A la cuenta gratuita, las tres piezas de pago en su color y con su
              dibujo, como en el hero de la portada (27-12-2026): eran dos
              hojas blancas con un párrafo, y el Portfolio ni salía. */}
          {!isPremium && (
            <ul className="pl-piezas" aria-label="Lo que abre Premium">
              {[
                {
                  id: "diario",
                  nombre: herramienta("diario").label,
                  linea: "Apunta tus operaciones y mira dónde fallas",
                  href: detalleDe(herramienta("diario")),
                  dibujo: "/cuaderno/diario-pegatina.webp",
                },
                {
                  id: "cursos",
                  nombre: "Cursos",
                  linea: "Por módulos, con examen y certificado",
                  href: "/cursos",
                  dibujo: "/cuaderno/cursos-pegatina.webp",
                },
                {
                  id: "portfolio",
                  nombre: herramienta("portfolio").label,
                  linea: cartera
                    ? `Mi cartera real: ${cartera.posiciones} ${cartera.posiciones === 1 ? "posición" : "posiciones"}${cartera.dca ? ` y ${cartera.dca.compras} compras de DCA` : ""}`
                    : "Mi cartera real, posición a posición",
                  href: detalleDe(herramienta("portfolio")),
                  dibujo: "/cuaderno/portfolio-pegatina.webp",
                },
              ].map((p) => (
                <li key={p.id} className={`pl-pieza pl-pieza--${p.id}`}>
                  <Image src={p.dibujo} alt="" width={200} height={200} className="pl-pieza-dibujo" draggable={false} />
                  <span className="pl-pieza-etiqueta"><Crown size={13} strokeWidth={2.4} fill="currentColor" aria-hidden="true" /> Premium</span>
                  <h2 className="pl-pieza-nombre"><Link href={p.href}>{p.nombre}</Link></h2>
                  <p className="pl-pieza-linea">{p.linea}</p>
                  <span className="pl-pieza-ir" aria-hidden="true">Ver cómo es <ArrowRight size={18} strokeWidth={2.8} /></span>
                </li>
              ))}
            </ul>
          )}

          <div className={`pl-dos${isPremium && totalOps > 0 ? "" : " is-sueltas"}${isPremium ? "" : " pl-dos--suelta"}`}>
            {isPremium && (
            <section className="dn-hoja pl-hoja pl-hoja--diario pl-diario" aria-labelledby="pl-diario">
              <header className="dn-hoja-cab">
                <h2 id="pl-diario" className="dn-h2"><span className="pl-cab-icono" aria-hidden="true"><NotebookPen size={20} strokeWidth={2.3} /></span>Tu diario</h2>
                {totalOps > 0 && <Link href={destinoDiario} className="pl-ir">Abrir mi diario <ArrowRight size={17} strokeWidth={2.8} aria-hidden="true" /></Link>}
              </header>

              {totalOps === 0 ? (
                <div className="dn-vacio">
                  <p>Tu diario está listo. Apunta tu primera operación y aquí verás tu resultado y tu acierto.</p>
                  <Tecla href={destinoDiario} color="tinta">Apuntar la primera</Tecla>
                </div>
              ) : (
                <>
                  <p className="dn-rotulo">Resultado</p>
                  <p className={`dn-numero dn-numero--grande ${signo(resultado)}`}>{pnlStr(resultado)}</p>
                  <dl className="dn-cifras pl-diario-cifras">
                    <div>
                      <dt className="dn-rotulo">Operaciones</dt>
                      <dd className="dn-numero">{totalOps}</dd>
                    </div>
                    <div>
                      <dt className="dn-rotulo">Acierto</dt>
                      <dd className="dn-numero">{acierto} %</dd>
                    </div>
                  </dl>
                  <h3 className="dn-h3 pl-h3">Últimas operaciones</h3>
                  <ul className="dn-filas">
                    {ultimas.map((o, i) => (
                      <li key={`${o.date}-${o.pair}-${i}`} className="dn-fila pl-op">
                        <b className="dn-crece">{o.pair}</b>
                        <span className="pb-suave">{o.direction === "short" ? "Short" : "Long"}</span>
                        <span className="pb-suave">{diaMes(o.date)}</span>
                        <b className={`pl-op-pnl ${signo(Number(o.pnl ?? 0))}`}>{pnlStr(Number(o.pnl ?? 0))}</b>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </section>
            )}

            <div className="pl-columna">
              {(isPremium || enMarcha.length > 0) && (
              <section className="dn-hoja pl-hoja pl-hoja--cursos" aria-labelledby="pl-cursos">
                <header className="dn-hoja-cab">
                  <h2 id="pl-cursos" className="dn-h2"><span className="pl-cab-icono" aria-hidden="true"><GraduationCap size={20} strokeWidth={2.3} /></span>Tus cursos</h2>
                  {cursos.length > 0 && <Link href="/cursos" className="pl-ir">Ver cursos <ArrowRight size={17} strokeWidth={2.8} aria-hidden="true" /></Link>}
                </header>
                {enMarcha.length === 0 ? (
                  <div className="dn-vacio">
                    <p>
                      {terminados > 0
                        ? `Has terminado ${terminados === 1 ? "tu curso" : `tus ${terminados} cursos`}. Cuando empieces otro, aquí verás por dónde vas.`
                        : "Cursos por módulos, con examen y certificado. Cuando empieces uno, aquí verás por dónde vas y qué te toca."}
                    </p>
                    {terminados === 0 && <Tecla href="/cursos" color="blanca" className="pb-tecla-linea">Ver los cursos</Tecla>}
                  </div>
                ) : (
                  <>
                    <ul className="dn-filas">
                      {enMarcha.slice(0, CURSOS_EN_MARCHA).map((c) => (
                        <li key={c.slug}>
                          <Link href={isPremium ? `/aula/${c.slug}` : `/cursos/${c.slug}`} className="dn-fila">
                            <span className="dn-crece">
                              <b className="pl-fila-titulo">{c.titulo}</b>
                              <span className="dn-detalle">Ahora: {loQueToca(c.siguiente)}</span>
                              <span className="pl-avance">
                                <span className="dn-barra" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={c.porcentaje} aria-label={`Progreso de ${c.titulo}`}>
                                  <i style={{ width: `${c.porcentaje}%` }} />
                                </span>
                                <b>{c.porcentaje} %</b>
                              </span>
                              <span className="dn-detalle">
                                Módulos {c.modulosAprobados}/{c.modulosTotales} · Lecciones {c.leccionesHechas}/{c.leccionesTotales}
                              </span>
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                    {terminados > 0 && (
                      <p className="dn-sub">{terminados === 1 ? "Y 1 curso terminado." : `Y ${terminados} cursos terminados.`}</p>
                    )}
                  </>
                )}
              </section>
              )}

              {hayForo && (
                <section className="dn-hoja pl-hoja pl-hoja--foro" aria-labelledby="pl-foro">
                  <header className="dn-hoja-cab">
                    <h2 id="pl-foro" className="dn-h2"><span className="pl-cab-icono" aria-hidden="true"><MessageCircle size={20} strokeWidth={2.3} /></span>{preguntas.length ? "Tus preguntas" : "Tu foro"}</h2>
                    <Link href="/foro/mio" className="pl-ir">Lo mío <ArrowRight size={17} strokeWidth={2.8} aria-hidden="true" /></Link>
                  </header>
                  <ul className="dn-filas">
                    {/* Lo nuevo lleva a «Lo mío»: allí se lee y se marca. */}
                    {novedades.sinLeer > 0 && (
                      <li>
                        <Link href="/foro/mio" className="dn-fila">
                          <span className="dn-crece">
                            <b className="pl-nuevo">{novedades.sinLeer === 1 ? "Tienes 1 novedad" : `Tienes ${novedades.sinLeer} novedades`}</b>
                            {novedades.avisos.map((a) => (
                              <span key={a.id} className="dn-detalle">{fraseDeAviso(a)}{a.hilo && <>: «{a.hilo.titulo}»</>}</span>
                            ))}
                            {novedades.sinLeer > novedades.avisos.length && (
                              <span className="dn-detalle">y {novedades.sinLeer - novedades.avisos.length} más</span>
                            )}
                          </span>
                        </Link>
                      </li>
                    )}
                    {preguntas.map((p) => {
                      const oculta = p.estado === "oculta";
                      const estado = oculta ? "Oculta" : p.resuelta ? "Resuelta" : p.respuestas > 0 ? respuestas(p.respuestas) : "Esperando respuesta";
                      const cuerpo = (
                        <span className="dn-crece">
                          <b className="pl-fila-titulo">{p.titulo}</b>
                          <span className="pl-pregunta-pie">
                            <span className={`dn-chip${p.resuelta && !oculta ? " dn-chip--sube" : ""}`}>{estado}</span>
                            {conRespuestaNueva.has(p.id) && !oculta && <span className="pl-nuevo">Nueva respuesta</span>}
                            {p.resuelta && !oculta && p.respuestas > 0 && <span>{respuestas(p.respuestas)}</span>}
                            <span>{haceCuanto(p.ultimaActividad, ahora)}</span>
                          </span>
                          {oculta && (
                            <span className="dn-detalle">
                              {p.motivo ? `La moderación la ocultó: ${p.motivo}` : "La moderación la ocultó. Solo la ves tú."}
                            </span>
                          )}
                        </span>
                      );
                      return (
                        <li key={p.id}>
                          {/* Una pregunta oculta ya no tiene página pública: se explica aquí, sin enlace. */}
                          {oculta
                            ? <div className="dn-fila">{cuerpo}</div>
                            : <Link href={`/foro/${p.id}-${p.slug}`} className="dn-fila">{cuerpo}</Link>}
                        </li>
                      );
                    })}
                  </ul>
                </section>
              )}
            </div>
          </div>

          {/* El Portfolio Adelin, para quien es Premium: cómo va hoy y la
              puerta (27-12-2026; el panel enseñaba el diario, los cursos y el
              foro, y de la tercera pieza de pago, nada). Si las cifras no
              llegan, la tarjeta sale igual, sin ellas. */}
          {isPremium && (
            <section className="pl-cartera" aria-labelledby="pl-cartera">
              <Image src="/cuaderno/portfolio-pegatina.webp" alt="" width={200} height={200} className="pl-cartera-dibujo" draggable={false} />
              <div className="pl-cartera-texto">
                <h2 id="pl-cartera" className="pl-cartera-titulo">{herramienta("portfolio").label}</h2>
                <p>Mi cartera real, posición a posición. También lo que va en pérdidas.</p>
              </div>
              {cartera && (
                <dl className="pl-cartera-cifras">
                  <div>
                    <dt>Cartera spot</dt>
                    <dd>{pctConSigno(cartera.rentabilidadPct)}</dd>
                  </div>
                  {cartera.dca && (
                    <div>
                      <dt>DCA de Bitcoin</dt>
                      <dd>{pctConSigno(cartera.dca.rentabilidadPct)}</dd>
                    </div>
                  )}
                  <div>
                    <dt>Posiciones</dt>
                    <dd>{cartera.posiciones}</dd>
                  </div>
                </dl>
              )}
              <Tecla href={herramienta("portfolio").premiumHref ?? "/portfolio"} color="blanca">Abrir el portfolio</Tecla>
            </section>
          )}
        </div>
      </section>

      {/* ── Sus guías ── Rehecha el 27-12-2026: era un titular y una lista de
          nombres sobre rayas. Ahora, cuántas lleva de las que hay, con su
          barra; las guardadas a un lado (o cómo se guarda una, si no tiene) y,
          al otro, las tres siguientes que le quedan, con su portada. */}
      <section className="pb-franja pl-guias-franja" aria-labelledby="pl-guias">
        <div className="pb-in">
          <header className="pl-guias-cab">
            <div>
              <h2 id="pl-guias" className="pb-h2">{sinGuias ? <>Por dónde <span className="pb-color">empezar</span></> : <>Tus <span className="pb-color">guías</span></>}</h2>
              {!sinGuias && (
                <p className="pl-guias-avance">
                  <span className="dn-barra" role="progressbar" aria-valuemin={0} aria-valuemax={GUIDES.length} aria-valuenow={guiasHechas.length} aria-label="Guías completadas">
                    <i style={{ width: `${(guiasHechas.length / Math.max(GUIDES.length, 1)) * 100}%` }} />
                  </span>
                  <b>{guiasHechas.length} de {GUIDES.length}</b> completadas
                </p>
              )}
            </div>
            <Link href="/guias" className="pl-ir pl-ir--tinta">Ver todas las guías <ArrowRight size={17} strokeWidth={2.8} aria-hidden="true" /></Link>
          </header>
          {sinGuias ? (
            <ul className="pl-portadas">
              {guiasParaEmpezar.map((guide) => (
                <li key={guide.slug}>
                  <Link href={`/guias/${guide.slug}`}>
                    <GuiaPortada guia={guide} sizes="(max-width: 719px) 100vw, 380px" />
                    <b className="pl-fila-titulo">{guide.title}</b>
                    <span className="dn-detalle">Nivel {guide.difficulty} · {guide.readTime}</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <div className="pl-guias">
              <section className="pl-guias-caja" aria-labelledby="pl-guardadas">
                <h3 id="pl-guardadas" className="pl-guias-rotulo"><BookMarked size={19} strokeWidth={2.4} aria-hidden="true" />Guardadas para leer</h3>
                {savedGuidesList.length > 0 ? (
                  <DashboardSavedGuides initialGuides={savedGuidesList} />
                ) : (
                  <div className="pl-guias-vacio">
                    <p>Aún no has guardado ninguna. Pulsa el marcador al final de cualquier guía y te esperará aquí.</p>
                    <Tecla href="/guias" color="tinta" tamano="peq">Buscar una guía</Tecla>
                  </div>
                )}
              </section>
              {/* Lo que le queda por leer, no lo que ya leyó (27-12-2026): las
                  completadas ya se cuentan arriba y sus logros están en su
                  sitio; aquí sirve más saber cuál es la siguiente. */}
              <section className="pl-guias-caja pl-guias-caja--siguientes" aria-labelledby="pl-siguientes">
                <h3 id="pl-siguientes" className="pl-guias-rotulo"><Sparkles size={19} strokeWidth={2.4} aria-hidden="true" />{guiasPorLeer.length > 0 ? "Tus siguientes guías" : "Las has leído todas"}</h3>
                {guiasPorLeer.length > 0 ? (
                  <ul className="dn-filas">
                    {/* Las mismas filas que las guardadas de al lado (portada,
                        título y nivel): los dos paneles se leen igual. */}
                    {guiasPorLeer.map((g) => (
                      <li key={g.slug} className="pl-guardada">
                        <Link href={`/guias/${g.slug}`} className="dn-fila">
                          <GuiaPortada guia={g} className="pl-guardada-portada" sizes="112px" />
                          <span className="dn-crece">
                            <b className="pl-fila-titulo">{g.title}</b>
                            <span className="dn-detalle">Nivel {g.difficulty} · {g.readTime}</span>
                          </span>
                          <span className="pl-siguiente-ir" aria-hidden="true"><ArrowRight size={18} strokeWidth={2.8} /></span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="pl-guias-vacio">
                    <p>No te queda ninguna por completar. Cuando publique una nueva, saldrá aquí.</p>
                  </div>
                )}
              </section>
            </div>
          )}
        </div>
      </section>

      {/* ── Sus logros y, al lado, sus certificados y su diccionario ── */}
      <section className="pb-franja pb-franja--lila">
        <div className={`pb-in${hayLado ? " pl-dos" : ""}`}>
          <section className="dn-hoja pl-hoja pl-hoja--logros" aria-labelledby="pl-logros">
            <header className="dn-hoja-cab">
              <h2 id="pl-logros" className="dn-h2"><span className="pl-cab-icono" aria-hidden="true"><Trophy size={20} strokeWidth={2.3} /></span>{conseguidos.length ? "Tus últimos logros" : "Tus primeros logros"}</h2>
              <Link href="/dashboard/logros" className="pl-ir">Ver todos <ArrowRight size={17} strokeWidth={2.8} aria-hidden="true" /></Link>
            </header>
            {conseguidos.length === 0 ? (
              <p className="pl-entrada">Completa el quiz de una guía o entra unos días seguidos para conseguir el primero.</p>
            ) : (
              <div className="pl-avance pl-avance--logros">
                <span className="dn-barra" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={badgesPct} aria-label="Progreso de logros">
                  <i style={{ width: `${badgesPct}%` }} />
                </span>
                <b>{conseguidos.length} de {logrosTotales}</b>
              </div>
            )}
            <ul className={`pl-logros${hayLado ? " is-filas" : ""}`}>
              {(conseguidos.length ? ultimosLogros : proximosLogros).map((badge) => {
                const unlocked = conseguidos.length > 0;
                const nivel = badge.diario ? diarioLevel(earnedBadgeIds, badge) : 0;
                return (
                  <li key={badge.id}>
                    <PegatinaLogro icono={badge.icon} color={colorDeLogro(badge)} conseguida={unlocked} tamano="peq" especial={badge.special} metal={nivel || undefined} />
                    <span>
                      <b>{badge.label}<span className="sr-only">{unlocked ? " (conseguido)" : " (sin conseguir)"}</span></b>
                      {/* Sin conseguir, lo que pide; conseguido, cuándo. */}
                      <span className="dn-detalle">{unlocked ? fechaDelLogro(ultimaVez(badge)) : badge.condition}</span>
                      {badge.diario && <span className="dn-detalle">Nivel {nivel} de {badge.diario.levels}</span>}
                      {badge.reward && <span className="dn-detalle">{badge.reward}</span>}
                    </span>
                  </li>
                );
              })}
            </ul>
          </section>

          {hayLado && (
            <div className="pl-columna">
              {certificados.length > 0 && (
                <section className="dn-hoja pl-hoja pl-hoja--certificados" aria-labelledby="pl-certificados">
                  <header className="dn-hoja-cab">
                    <h2 id="pl-certificados" className="dn-h2"><span className="pl-cab-icono" aria-hidden="true"><Award size={20} strokeWidth={2.3} /></span>Tus certificados</h2>
                    <Link href="/dashboard/certificados" className="pl-ir">Ver todos <ArrowRight size={17} strokeWidth={2.8} aria-hidden="true" /></Link>
                  </header>
                  <ul className="dn-filas">
                    {certificados.map((c) => (
                      <li key={c.codigo}>
                        <Link href={`/dashboard/certificados/${c.codigo}`} className="dn-fila">
                          <span className="dn-crece">
                            <b className="pl-fila-titulo">{c.curso.titulo}</b>
                            <span className="dn-detalle">{fechaLarga(new Date(c.created_at))}</span>
                          </span>
                          <span className="pl-nota"><span className="dn-rotulo">Nota</span><span className="dn-numero">{formatoNota(c.nota_final)}</span></span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
              {savedTermsList.length > 0 && (
                <section className="dn-hoja pl-hoja pl-hoja--diccionario" aria-labelledby="dh-terminos-titulo">
                  <header className="dn-hoja-cab">
                    {/* Este id lo enlazan el diccionario y sus fichas: no se cambia. */}
                    <h2 id="dh-terminos-titulo" className="dn-h2"><span className="pl-cab-icono" aria-hidden="true"><BookOpenText size={20} strokeWidth={2.3} /></span>Tu diccionario</h2>
                    <Link href="/glosario" className="pl-ir">Ver todo <ArrowRight size={17} strokeWidth={2.8} aria-hidden="true" /></Link>
                  </header>
                  <DashboardSavedTerms initialTerms={savedTermsList} />
                </section>
              )}
            </div>
          )}
        </div>
      </section>

      {/* ── Lo demás de su cuenta (Mi perfil, Diccionario y Calculadora: pedido
          por el admin) ── Tres tarjetas de color con su dibujo, las mismas del
          «Ahora, a fondo» del diccionario (pub.css, `.pb-sigue`): eran tres
          nombres sobre una raya (27-12-2026). */}
      <nav className="pb-franja pl-accesos" aria-label="Tu cuenta">
        <div className="pb-in">
          <ul className="pb-sigue">
            {[
              { id: "perfil", href: "/dashboard/perfil", nombre: "Mi perfil", linea: "Tu alias, tu plan y tu seguridad", ir: "Abrir mi perfil", dibujo: "/cuaderno/pasaporte-sello-pegatina.webp" },
              { id: "diccionario", href: "/glosario", nombre: "Diccionario", linea: "Los términos, explicados sin tecnicismos", ir: "Abrir el diccionario", dibujo: "/iconos/terminos.svg" },
              { id: "calculadora", href: "/calculadora", nombre: "Calculadora", linea: "¿Puede llegar a ese precio? Compruébalo", ir: "Abrir la calculadora", dibujo: "/iconos/calculadora.svg" },
            ].map((a) => (
              <li key={a.id} className={`pb-sigue-pieza pb-sigue-pieza--${a.id}`}>
                <Image src={a.dibujo} alt="" width={200} height={200} className="pb-sigue-dibujo" unoptimized={a.dibujo.endsWith(".svg")} draggable={false} />
                <h2 className="pb-sigue-nombre"><Link href={a.href}>{a.nombre}</Link></h2>
                <p className="pb-sigue-linea">{a.linea}</p>
                <span className="pb-sigue-ir" aria-hidden="true">{a.ir} <ArrowRight size={18} strokeWidth={2.8} /></span>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* ── Premium, solo a quien no lo tiene ── */}
      {!isPremium && (
        <section className="pb-franja pb-franja--color" aria-labelledby="pl-premium">
          <div className="pb-in pl-premium">
            <div>
              <h2 id="pl-premium" className="pb-h2">Opera con método, <span className="pb-color">no de memoria.</span></h2>
              <ul className="pb-checks">
                <li>Diario de Trading con diez estadísticas</li>
                <li>Portfolio Adelin: mi cartera real, en vivo</li>
                <li>Cursos con examen y certificado</li>
              </ul>
            </div>
            <div className="pl-premium-compra">
              <p className="pl-precio">{precioEur(PREMIUM_PRICE_EUR)} <small>al mes</small></p>
              <BotonPremium href="/premium" tamano="grande" ancho />
              <p>Sin permanencia. Cancela cuando quieras.</p>
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
