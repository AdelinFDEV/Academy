import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Check, Crown } from "lucide-react";
import AvatarUsuario from "@/components/AvatarUsuario";
import { Fila2FA, FilaEliminar, FilaPassword, FilaSesion } from "@/components/PerfilAcciones";
import PerfilEditor from "@/components/PerfilEditor";
import Tecla from "@/components/cuaderno/Tecla";
import BotonPremium from "@/components/pub/BotonPremium";
import { INSTAGRAM_DM_URL } from "@/lib/contacto";
import { logrosDeCursos } from "@/lib/cursos";
import { coleccionDeLogros, isEarned } from "@/lib/logros";
import { ALIAS_DIAS_ENTRE_CAMBIOS } from "@/lib/perfilPublico";
import { getEffectiveStreak } from "@/lib/streak";
import { PREMIUM_PRICE_EUR, precioEur } from "@/lib/stripe";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";
import "./perfil.css";

export const metadata: Metadata = {
  title: "Mi perfil",
  robots: { index: false, follow: false },
};

const DIA_MS = 24 * 60 * 60 * 1000;

/** Días que faltan para poder cambiar otra vez el alias (0 = ya puede).
 *  Fuera del componente: `Date.now()` no puede ir en el render. */
function diasParaCambiar(cambiadoAt: string | null, esAdmin: boolean): number {
  if (!cambiadoAt || esAdmin) return 0;
  const pasado = Date.now() - new Date(cambiadoAt).getTime();
  return Math.max(0, Math.ceil((ALIAS_DIAS_ENTRE_CAMBIOS * DIA_MS - pasado) / DIA_MS));
}

/** Días que quedan hasta una fecha, sin bajar de 0. Fuera del render por lo mismo. */
function diasHasta(iso: string): number {
  return Math.max(0, Math.ceil((new Date(iso).getTime() - Date.now()) / DIA_MS));
}

function mesYAnio(iso: string | null | undefined): string | null {
  if (!iso) return null;
  return new Date(iso).toLocaleDateString("es-ES", { month: "long", year: "numeric" });
}

function fechaLarga(iso: string): string {
  return new Date(iso).toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" });
}

function estadoSuscripcion(status: string | null, seCancela: boolean): { texto: string; tono: "sube" | "baja" | "neutro" } {
  if (seCancela) return { texto: "No se renovará", tono: "neutro" };
  switch (status) {
    case "active": return { texto: "Activa", tono: "sube" };
    case "trialing": return { texto: "En prueba", tono: "sube" };
    case "past_due": return { texto: "Pago pendiente", tono: "baja" };
    case "unpaid": return { texto: "Impagada", tono: "baja" };
    case "canceled": return { texto: "Cancelada", tono: "neutro" };
    default: return { texto: "—", tono: "neutro" };
  }
}

/** Lo que da el foro: leer, para todos; lo demás, con Premium. */
const PERMISOS_FORO = [
  { titulo: "Leer", texto: "Todas las preguntas y respuestas", gratis: true },
  { titulo: "Preguntar", texto: "Lo que no encuentres en las guías", gratis: false },
  { titulo: "Responder", texto: "Y ayudar a otros miembros", gratis: false },
  { titulo: "Avisos", texto: "Cuando alguien responda a lo tuyo", gratis: false },
];

/**
 * «Mi perfil»: TODO lo del usuario en una página. Su identidad pública, su
 * plan, su seguridad, el foro, el soporte y borrar la cuenta (/cuenta redirige
 * aquí). El foro solo enseña de cada autor lo que se elige aquí, el alias y la
 * foto, nunca el nombre de la cuenta ni el email (FORO.md). Página de ajustes:
 * cada bloque con su título a la izquierda y su hoja a la derecha.
 *
 * La verificación en dos pasos se destaca SOLO si no está activada. El estado
 * se lee en el servidor (factores TOTP verificados): no parpadea al cargar.
 *
 * Los datos de Stripe no tienen GRANT de lectura para `authenticated` (la
 * policy de `profiles` es pública), así que se leen con la clave de servicio
 * una vez comprobada la sesión: igual que hacía /cuenta.
 */
export default async function PerfilPage({
  searchParams,
}: {
  searchParams: Promise<{ portal_error?: string }>;
}) {
  const { portal_error } = await searchParams;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=/dashboard/perfil");

  const admin = createAdminClient();
  const [{ data: profile }, { data: publico, error: errPublico }, { data: factores }, { data: insignias }, logrosCursos] = await Promise.all([
    admin
      .from("profiles")
      .select("full_name, role, premium_since, created_at, current_streak, last_seen, subscription_status, subscription_current_period_end, subscription_cancel_at_period_end, stripe_customer_id")
      .eq("id", user.id)
      .single(),
    // Aparte: si las columnas del perfil público aún no existen, esta falla
    // sola y la página lo dice, en vez de quedarse sin plan ni nombre.
    admin.from("profiles").select("alias, avatar, alias_cambiado_at").eq("id", user.id).maybeSingle(),
    admin.auth.admin.mfa.listFactors({ userId: user.id }),
    supabase.from("user_badges").select("badge_id").eq("user_id", user.id),
    logrosDeCursos(user.id),
  ]);

  const role = profile?.role ?? "free";
  const esAdmin = role === "admin";
  const esPremium = role === "premium" || esAdmin;
  const nombre = profile?.full_name || user.email?.split("@")[0] || "Usuario";
  const inicial = (nombre.trim().charAt(0) || "U").toUpperCase();
  const listo = !errPublico;
  const alias = publico?.alias ?? null;
  const con2fa = (factores?.factors ?? []).some((f) => f.factor_type === "totp" && f.status === "verified");

  const premiumDesde = esPremium ? mesYAnio(profile?.premium_since) : null;
  const miembroDesde = mesYAnio(profile?.created_at ?? user.created_at);
  const planTexto = esAdmin ? "Admin" : esPremium ? "Premium" : "Plan gratuito";
  const racha = getEffectiveStreak(profile?.current_streak, profile?.last_seen);
  // La misma cuenta que el panel y «Mis logros»: un hito del Diario con varios
  // niveles es un logro, no uno por nivel.
  const ganados = new Set<string>([
    ...(insignias ?? []).map((b) => b.badge_id as string),
    ...logrosCursos.filter((c) => c.conseguido).map((c) => `curso-${c.slug}`),
  ]);
  const { defs, total: logrosTotales } = coleccionDeLogros(ganados, logrosCursos, esPremium);
  const logros = defs.filter((b) => isEarned(ganados, b)).length;

  // Los pasos para completar el perfil. Solo lo que depende del usuario y
  // tiene sitio en esta página: la foto, el alias y el segundo paso.
  const pasos = [
    { texto: "Foto de perfil", hecho: !!publico?.avatar, href: "#perfil-publico" },
    { texto: "Alias para el foro", hecho: !!alias, href: "#perfil-publico" },
    { texto: "Verificación en dos pasos", hecho: con2fa, href: "#seguridad" },
  ];
  const completado = pasos.filter((x) => x.hecho).length;
  const pctPerfil = Math.round((completado / pasos.length) * 100);

  // ── La suscripción ──
  const conStripe = esPremium && !esAdmin && !!profile?.stripe_customer_id;
  const status = profile?.subscription_status ?? null;
  const seCancela = !!profile?.subscription_cancel_at_period_end && status === "active";
  const estado = estadoSuscripcion(status, seCancela);
  const finPeriodo = profile?.subscription_current_period_end ?? null;
  const diasRestantes = finPeriodo && status === "active" ? diasHasta(finPeriodo) : null;
  const CICLO = 31;
  const pctCiclo = diasRestantes !== null ? Math.min(100, Math.max(3, Math.round(((CICLO - diasRestantes) / CICLO) * 100))) : null;

  return (
    <main className="pb-main dn" style={{ "--dn-c": "#5642d6" } as React.CSSProperties}>

      {/* ── Quién eres aquí ── */}
      <section className="pb-franja pb-franja--tinta pb-franja--hero" aria-label="Tu perfil">
        <div className="pb-in">
          <ol className="pb-migas">
            <li><Link href="/dashboard">Mi panel</Link></li>
            <li aria-current="page">Mi perfil</li>
          </ol>
          <div className="pf-hero">
            <div className="pf-identidad">
              <AvatarUsuario avatar={publico?.avatar} inicial={inicial} className="pf-foto" />
              <div>
                <h1 className="dn-h1">{alias ? <><span className="pb-color">@</span>{alias}</> : nombre}</h1>
                <p className="dn-sub">
                  {alias
                    ? <>{nombre} · {user.email}</>
                    : <Link href="#perfil-publico" className="pb-enlace">Elige tu alias para el foro</Link>}
                </p>
                <p className="pf-plan-etiqueta">
                  <span className={`pb-etiqueta ${esPremium ? "pb-etiqueta--premium" : "pb-etiqueta--clara"}`}>
                    {esPremium && <Crown size={13} aria-hidden="true" />}
                    {planTexto}
                  </span>
                </p>
              </div>
            </div>

            {/* Lo que le falta al perfil: cada paso lleva a su sitio. */}
            <div className="pf-progreso">
              <p className="pf-progreso-cab">
                <strong>{completado === pasos.length ? "Perfil completo" : "Completa tu perfil"}</strong>
                <span>{completado} de {pasos.length}</span>
              </p>
              <span className="dn-barra" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pctPerfil} aria-label="Perfil completado">
                <i style={{ width: `${pctPerfil}%` }} />
              </span>
              <ul>
                {pasos.map((p) => (
                  <li key={p.texto}>
                    {p.hecho
                      ? <><Check size={17} strokeWidth={3} aria-hidden="true" /> {p.texto}<span className="sr-only">: hecho</span></>
                      : <Link href={p.href} className="pb-enlace">{p.texto}</Link>}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <dl className="dn-cifras pf-cifras">
            <div><dt className="dn-rotulo">Racha</dt><dd className="dn-numero">{racha} <small>{racha === 1 ? "día" : "días"}</small></dd></div>
            <div><dt className="dn-rotulo">Logros</dt><dd className="dn-numero">{logros} <small>de {logrosTotales}</small></dd></div>
            <div><dt className="dn-rotulo">En la academia desde</dt><dd className="dn-numero">{miembroDesde ? miembroDesde.charAt(0).toUpperCase() + miembroDesde.slice(1) : "—"}</dd></div>
          </dl>
        </div>
      </section>

      {/* ── Lo que ven los demás y su plan ── */}
      <div className="pb-franja pb-franja--lila">
        <div className="pb-in">
          {portal_error && (
            <p className="dn-aviso dn-aviso--error pf-aviso" role="alert">No se pudo abrir el portal de pagos. Inténtalo de nuevo en unos minutos.</p>
          )}
          {!listo && (
            <p className="dn-aviso pf-aviso" role="status">El perfil público aún no está activado. Vuelve en un rato.</p>
          )}

          <section className="pf-seccion" id="perfil-publico" aria-labelledby="pf-s1">
            <header>
              <h2 id="pf-s1" className="dn-h2">Perfil público</h2>
              <p>Lo único que verán los demás en el foro. Tu nombre y tu email no salen nunca.</p>
            </header>
            <PerfilEditor
              inicial={inicial}
              aliasInicial={alias ?? ""}
              avatarInicial={publico?.avatar ?? null}
              diasParaCambiar={diasParaCambiar(publico?.alias_cambiado_at ?? null, esAdmin)}
              tieneAlias={!!alias}
              esPremium={esPremium}
              esAdmin={esAdmin}
              premiumDesde={premiumDesde}
              activo={listo}
            />
          </section>

          <section className="pf-seccion" id="suscripcion" aria-labelledby="pf-s2">
            <header>
              <h2 id="pf-s2" className="dn-h2">Plan</h2>
              <p>
                {conStripe
                  ? "Tu suscripción. Los pagos los gestiona Stripe: aquí no se guarda ninguna tarjeta."
                  : esAdmin ? "Tu acceso a la academia." : "Lo que incluye tu cuenta y lo que suma Premium."}
              </p>
            </header>

            {conStripe ? (
              <div className="dn-hoja">
                <div className="pf-plan-cab">
                  <h3 className="dn-h2">Premium</h3>
                  <span className={`dn-chip${estado.tono === "neutro" ? "" : ` dn-chip--${estado.tono}`}`}>{estado.texto}</span>
                </div>
                <p className="dn-sub">{precioEur(PREMIUM_PRICE_EUR)} al mes{premiumDesde ? ` · Premium desde ${premiumDesde}` : ""}</p>

                {finPeriodo && (
                  <dl className="dn-cifras pf-plan-cifras">
                    <div>
                      <dt className="dn-rotulo">{status === "canceled" || seCancela ? "Acceso hasta" : "Próxima renovación"}</dt>
                      <dd className="dn-numero">{fechaLarga(finPeriodo)}</dd>
                    </div>
                    {diasRestantes !== null && (
                      <div>
                        <dt className="dn-rotulo">Quedan</dt>
                        <dd className="dn-numero">{diasRestantes} {diasRestantes === 1 ? "día" : "días"}</dd>
                      </div>
                    )}
                  </dl>
                )}
                {pctCiclo !== null && (
                  <span className="dn-barra" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pctCiclo} aria-label="Periodo actual consumido">
                    <i style={{ width: `${pctCiclo}%` }} />
                  </span>
                )}
                {seCancela && finPeriodo && (
                  <p className="dn-sub">
                    Cancelaste la renovación. Conservas Premium hasta el {fechaLarga(finPeriodo)}; puedes reactivarla desde el portal.
                  </p>
                )}
                <div className="pf-pie">
                  <span>Facturas, método de pago y cancelación, en el portal seguro de Stripe.</span>
                  <Tecla href="/api/stripe/portal" prefetch={false} color="blanca" tamano="peq" className="pb-tecla-linea">Gestionar suscripción</Tecla>
                </div>
              </div>
            ) : esPremium ? (
              <div className="dn-hoja">
                <h3 className="dn-h2">{esAdmin ? "Administrador" : "Premium"}</h3>
                <p className="dn-sub">{esAdmin ? "Acceso completo a toda la academia, sin suscripción." : "Tienes acceso a todo lo de Premium, sin una suscripción que gestionar aquí."}</p>
              </div>
            ) : (
              <div className="dn-hoja">
                <h3 className="dn-h2">Ahora, plan gratuito</h3>
                <p className="dn-sub">Guías, diccionario, Predicción de Precio y Logros ya son tuyos. Premium suma:</p>
                <ul className="dn-filas pf-suma">
                  <li className="dn-fila"><b>Diario de Trading</b><span>Registra y analiza cada operación</span></li>
                  <li className="dn-fila"><b>Portfolio Adelin</b><span>Sigue las compras de AdelinBTC</span></li>
                  <li className="dn-fila"><b>Cursos</b><span>Por módulos, con examen y certificado</span></li>
                  <li className="dn-fila"><b>Publicar en el foro</b><span>Preguntar y responder</span></li>
                </ul>
                <div className="pf-pie pf-pie--premium">
                  <span className="dn-numero dn-numero--grande">{precioEur(PREMIUM_PRICE_EUR)} <small>al mes</small></span>
                  <BotonPremium href="/premium" />
                </div>
              </div>
            )}
          </section>
        </div>
      </div>

      {/* ── La seguridad, el foro y la cuenta ── */}
      <div className="pb-franja">
        <div className="pb-in">
          <section className="pf-seccion" id="seguridad" aria-labelledby="pf-s3">
            <header>
              <h2 id="pf-s3" className="dn-h2">Seguridad</h2>
              <p>Cómo entras en tu cuenta. Una contraseña sola se puede filtrar; con el segundo paso, no basta con ella.</p>
            </header>
            <div className="dn-hoja pf-lista">
              <Fila2FA activada={con2fa} />
              <FilaPassword email={user.email ?? ""} />
            </div>
          </section>

          <section className="pf-seccion" aria-labelledby="pf-s4">
            <header>
              <h2 id="pf-s4" className="dn-h2">Foro</h2>
              <p>{esPremium ? "Con tu Premium tienes acceso completo: preguntar, responder y recibir avisos." : "Puedes leerlo todo. Para preguntar y responder hace falta Premium."}</p>
            </header>
            <ul className="dn-hoja pf-lista">
              {PERMISOS_FORO.map((p) => {
                const incluido = p.gratis || esPremium;
                return (
                  <li key={p.titulo} className="pf-fila pf-fila--permiso">
                    <span className="pf-fila-texto"><strong>{p.titulo}</strong><span>{p.texto}</span></span>
                    <span className={`dn-chip${incluido ? " dn-chip--sube" : ""}`}>{incluido ? "Incluido" : "Con Premium"}</span>
                  </li>
                );
              })}
            </ul>
          </section>

          <section className="pf-seccion" aria-labelledby="pf-s5">
            <header>
              <h2 id="pf-s5" className="dn-h2">Ayuda y cuenta</h2>
              <p>Si algo no va bien, escríbenos. Aquí también cierras sesión o, si quieres irte, lo borras todo.</p>
            </header>
            <div className="dn-hoja pf-lista">
              <div className="pf-fila">
                <span className="pf-fila-texto"><strong>Soporte</strong><span>Escríbenos por Instagram con tu duda.</span></span>
                <Tecla href={INSTAGRAM_DM_URL} target="_blank" rel="noopener noreferrer" color="blanca" tamano="peq" className="pb-tecla-linea">Escribir</Tecla>
              </div>
              <FilaSesion />
              {!esAdmin && <FilaEliminar esPremium={esPremium} />}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
