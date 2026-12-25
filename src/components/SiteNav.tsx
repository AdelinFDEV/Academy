import Link from "next/link";
import { cache } from "react";
import NavEnlaces from "@/components/NavEnlaces";
import BlogMobileMenu from "@/components/BlogMobileMenu";
import MarcaLogo from "@/components/MarcaLogo";
import NavSaludo, { type PlanUsuario } from "@/components/NavSaludo";
import { foroALaVista } from "@/lib/foro/permisos";
import { createClient } from "@/lib/supabase/server";
import { INSTAGRAM_DM_URL, YOUTUBE_URL } from "@/lib/contacto";
import { PREMIUM_PRICE_EUR, precioEur } from "@/lib/stripe";
import { InstagramIcon } from "@/components/SocialLinks";
import Tecla from "@/components/cuaderno/Tecla";
import InterruptorSonido from "@/components/cuaderno/InterruptorSonido";
import "./site-nav.css";

interface Props {
  user: boolean;
  isPremium?: boolean;
  userName?: string;
  isAdmin?: boolean;
}

// La barra, la MISMA en todas las páginas de la web (24-12-2026, pedido por el
// admin): azul noche, con los enlaces en texto y los controles como iconos. En
// la portada sin sesión va transparente sobre el hero, que es del mismo color
// (hero-inicio.css). Su CSS vive en `site-nav.css`, no en globals.css.
/**
 * El nombre y el plan del usuario, resueltos una sola vez por petición.
 *
 * Existe porque de las ~20 páginas que pintan la barra, NUEVE no le pasaban
 * `userName`: las fichas de herramientas, el glosario, premium, logros… Pedirle
 * a cada página nueva que se acuerde es la misma trampa que ya nos costó cuatro
 * listas de herramientas distintas. Si no llega el dato, la barra lo busca.
 *
 * `cache()` es de React y dura lo que la petición: aunque la página ya haya
 * leído el perfil por su cuenta, esto no añade un segundo viaje por render.
 *
 * El plan sale de aquí y no de `isPremium`/`isAdmin` por lo mismo: hay
 * páginas que no los pasan, y la tarjeta del usuario diría «Plan gratuito» a
 * quien paga.
 */
const perfilDelUsuario = cache(async (): Promise<{ nombre: string; plan: PlanUsuario; avatar: string | null }> => {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { nombre: "", plan: "free", avatar: null };
  // La foto va en su propia consulta, en paralelo: si la columna aún no
  // existe (antes de ejecutar `scripts/create-perfil-publico.sql`), falla
  // sola y la barra sigue con la inicial, en vez de quedarse sin nombre.
  const [{ data }, { data: foto }] = await Promise.all([
    supabase.from("profiles").select("full_name, role").eq("id", user.id).single(),
    supabase.from("profiles").select("avatar").eq("id", user.id).maybeSingle(),
  ]);
  const plan: PlanUsuario = data?.role === "admin" ? "admin" : data?.role === "premium" ? "premium" : "free";
  return {
    nombre: data?.full_name || user.email?.split("@")[0] || "",
    plan,
    avatar: (foto as { avatar?: string | null } | null)?.avatar ?? null,
  };
});

export default async function SiteNav({ user, isPremium, userName, isAdmin }: Props) {
  const perfil = user ? await perfilDelUsuario() : { nombre: "", plan: "free" as const, avatar: null };
  const nombre = userName ?? perfil.nombre;
  // Lo mismo con el plan: si la página no lo pasa, manda el perfil. Sin esto,
  // en esas páginas el menú le ofrecía Premium a quien ya paga y los enlaces de
  // la barra le llevaban a la ficha pública en vez de a su herramienta.
  const premium = isPremium ?? perfil.plan !== "free";
  const admin = isAdmin ?? perfil.plan === "admin";
  // El foro solo sale en los menús para quien puede entrar: todos cuando esté
  // abierto, y solo el admin mientras está cerrado (FORO.md §16).
  const foro = await foroALaVista(user);

  return (
    <nav className="blog-nav" aria-label="Principal">
      <Link href="/" className="blog-brand">
        <MarcaLogo prioridad />
      </Link>
      <NavEnlaces logueado={user} premium={premium} foro={foro} />
      <div className="blog-nav-end">
        {/* Los sonidos vienen encendidos, así que silenciarlos tiene que estar
            siempre a mano (ESTILO.md, «Los sonidos»). En el móvil, el altavoz
            y las redes están en el menú. */}
        <span className="nav-sonido"><InterruptorSonido /></span>
        <span className="nav-redes">
          <a href={INSTAGRAM_DM_URL} target="_blank" rel="noopener noreferrer" className="nav-icono" aria-label="Escríbeme por Instagram" title="Escríbeme por Instagram">
            <InstagramIcon size={20} />
          </a>
          <a href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer" className="nav-icono" aria-label="Mi canal de YouTube" title="Mi canal de YouTube">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
              <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.5 15.5v-7l6.3 3.5-6.3 3.5z" />
            </svg>
          </a>
        </span>

        {user && nombre && <NavSaludo nombre={nombre} plan={perfil.plan} avatar={perfil.avatar} />}

        {/* Sin cuenta, solo «Entrar»: crearla lo hacen la tecla grande del hero
            y el menú. */}
        {!user && <Tecla href="/login" color="blanca" tamano="peq" className="nav-entrar">Entrar</Tecla>}

        <BlogMobileMenu
          user={user}
          isPremium={premium}
          userName={nombre}
          isAdmin={admin}
          foro={foro}
          precio={precioEur(PREMIUM_PRICE_EUR)}
        />
      </div>
    </nav>
  );
}
