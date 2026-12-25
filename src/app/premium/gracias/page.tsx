"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check, Clock, Loader2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import MarcaLogo from "@/components/MarcaLogo";
import Tecla from "@/components/cuaderno/Tecla";
import { INSTAGRAM_DM_URL } from "@/lib/contacto";
import { herramienta } from "@/lib/herramientas";
import "@/components/pub/pub.css";
import "./gracias.css";

/**
 * Pantalla posterior al pago.
 *
 * Confirma el cobro, dice qué pasa ahora y lleva a lo que se acaba de pagar.
 * No salta sola al panel: quien acaba de pagar quiere saber por dónde empezar,
 * y una página que se va sola no se lee.
 *
 * Rehecha el 25-12-2026 en el estilo de las páginas públicas
 * (ESTILO-PUBLICO.md), sobria: una sola franja en tinta, a toda la pantalla,
 * con la marca arriba (no lleva la barra de la web: es el final del pago, sin
 * nada que distraiga). Mientras se confirma el pago, el titular y la espera;
 * ya confirmado, a un lado lo que pasa ahora y, al otro, las tres piezas, cada
 * una en su color y con su primer paso.
 *
 * La lógica no ha cambiado: comprueba la sesión (sin ella, al acceso y de
 * vuelta aquí) y sondea el perfil cada dos segundos, hasta diez veces, a que
 * el webhook de Stripe lo pase a Premium.
 *
 * Hasta el 05-11-2026 explicaba cómo vincular Telegram y entrar en el canal
 * privado; Telegram se retiró de la web ese día.
 */

// Los nombres y las rutas, del catálogo (fuente única).
const DIARIO = herramienta("diario");
const PORTFOLIO = herramienta("portfolio");
const CURSOS = herramienta("cursos");

/** Por dónde empezar: cada pieza, con su primer paso. */
const PIEZAS = [
  {
    tono: "diario",
    nombre: DIARIO.label,
    titulo: "Apunta tu primera operación",
    texto: "Con su riesgo y por qué la tomas. Desde ahí el diario empieza a calcular tus estadísticas.",
    href: DIARIO.premiumHref ?? "/dashboard/trading",
  },
  {
    tono: "portfolio",
    nombre: PORTFOLIO.label,
    titulo: "Mira mi cartera",
    texto: "Mis posiciones reales, con su precio de entrada y la rentabilidad de cada una.",
    href: PORTFOLIO.premiumHref ?? "/portfolio",
  },
  {
    tono: "cursos",
    nombre: CURSOS.label,
    titulo: "Elige tu primer curso",
    texto: "Por módulos y a tu ritmo, con examen en cada módulo y certificado al aprobar el final.",
    href: CURSOS.premiumHref ?? "/cursos",
  },
];

export default function GraciasPage() {
  const router = useRouter();
  const [active, setActive] = useState(false);
  const [waited, setWaited] = useState(false);

  useEffect(() => {
    const supabase = createClient();
    let cancelled = false;
    let tries = 0;

    async function check() {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        router.replace("/login?next=/premium/gracias");
        return;
      }
      const { data } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .single();

      if (cancelled) return;

      if (data?.role === "premium" || data?.role === "admin") {
        setActive(true);
        return;
      }

      tries += 1;
      if (tries >= 10) {
        setWaited(true); // ~20s sin confirmación
        return;
      }
      setTimeout(check, 2000);
    }

    check();
    return () => { cancelled = true; };
  }, [router]);

  return (
    <div className="blog-page pb gr">
      <header className="gr-cabeza">
        <Link href="/" className="gr-marca" aria-label="AdelinBTC Academy: ir a la portada">
          <MarcaLogo prioridad />
        </Link>
      </header>

      <main className="pb-main gr-main">
        <section className="pb-franja pb-franja--tinta gr-franja" aria-labelledby="gr-titulo">
          <div className="pb-in">
            <div className={`gr-rejilla${active ? " gr-rejilla--activa" : ""}`}>
              <div className="gr-texto">
                {/* Pasados los diez intentos la página deja de preguntar: el
                    sello ya no gira, para no dar a entender que sigue en ello. */}
                <p className={`gr-sello${active ? " gr-sello--hecho" : ""}`}>
                  {active
                    ? <><Check size={15} strokeWidth={3.4} aria-hidden="true" /> Pago confirmado</>
                    : waited
                      ? <><Clock size={15} strokeWidth={3} aria-hidden="true" /> Pendiente de confirmar</>
                      : <><Loader2 size={15} strokeWidth={3} className="gr-girando" aria-hidden="true" /> Confirmando el pago</>}
                </p>
                <h1 id="gr-titulo" className="pb-h1">
                  {active
                    ? <>¡Bienvenido a <span className="pb-color">Premium</span>!</>
                    : <>Activando tu <span className="pb-color">suscripción…</span></>}
                </h1>
                <p className="pb-lead" aria-live="polite">
                  {active
                    ? "Tu cuenta ya tiene acceso completo. Por aquí puedes empezar."
                    : waited
                      ? "El pago se está confirmando. Puede tardar un momento; tu acceso se activará en cuanto Stripe nos lo confirme."
                      : "Gracias por tu pago. Estamos confirmando la suscripción con Stripe."}
                </p>

                {/* Qué pasa ahora. Lo del logro lo hace el webhook de Stripe
                    con el primer pago (`first-premium`, logros.tsx); la
                    suscripción se lleva desde «Mi perfil», en su portal. */}
                {active && (
                  <ul className="gr-ahora">
                    <li>
                      <b>Ya tienes acceso</b> al {DIARIO.label}, al {PORTFOLIO.label} y a todos los cursos.
                    </li>
                    <li>
                      <b>Tu suscripción, en <Link href="/dashboard/perfil#suscripcion">«Mi perfil»</Link>:</b> las
                      facturas, el método de pago y la baja, en el portal seguro de Stripe.
                    </li>
                    <li>
                      <b>Logro «Miembro Fundador»:</b> se desbloquea con tu primer pago y se queda en tu perfil.
                    </li>
                  </ul>
                )}

                <div className="gr-acciones">
                  {active && (
                    <Tecla href={DIARIO.premiumHref ?? "/dashboard/trading"} color="amarillo" tamano="grande">Empezar mi diario</Tecla>
                  )}
                  <Tecla href="/dashboard" color="blanca" tamano={active ? "grande" : "normal"}>Ir a mi panel</Tecla>
                </div>

                {/* El contacto, cuando hace falta: con el alta hecha y, sobre
                    todo, si la confirmación tarda (quien ha pagado y no ve
                    nada necesita saber a quién escribir). */}
                {(active || waited) && (
                  <p className="gr-ayuda">
                    {active ? "¿Alguna duda?" : "¿Sigue sin activarse?"}{" "}
                    <a href={INSTAGRAM_DM_URL} target="_blank" rel="noopener noreferrer">Escríbeme por Instagram</a>{" "}
                    y te ayudo.
                  </p>
                )}
              </div>

              {active && (
                <nav className="gr-piezas" aria-labelledby="gr-piezas-cab">
                  <h2 id="gr-piezas-cab" className="gr-piezas-cab">Por dónde empezar</h2>
                  <ul>
                    {PIEZAS.map((p) => (
                      <li key={p.tono}>
                        <Link href={p.href} className={`gr-pieza gr-pieza--${p.tono}`}>
                          <span className="gr-pieza-nombre">{p.nombre}</span>
                          <b>{p.titulo}</b>
                          <span>{p.texto}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
              )}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
