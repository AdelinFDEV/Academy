import HerramientasPagoHome from "@/components/HerramientasPagoHome";
import type { Metadata } from "next";
import { Suspense } from "react";
import { createClient } from "@/lib/supabase/server";
import Footer from "@/components/Footer";
import SiteNav from "@/components/SiteNav";
import GuidesHomeSection from "@/components/GuidesHomeSection";
import CursosHome from "@/components/CursosHome";
import CursosInicio from "@/components/CursosInicio";
import ForoEnPortada from "@/components/foro/ForoEnPortada";
import type { ResumenHero } from "@/lib/portfolio-publico";
import HeroCuaderno from "@/components/HeroCuaderno";
import HeroInicio from "@/components/HeroInicio";
import GuiasInicio from "@/components/GuiasInicio";
import { foroALaVista } from "@/lib/foro/permisos";
import YouTubeLatestSection from "@/components/YouTubeLatestSection";
import { resumenPortfolioPublico } from "@/lib/portfolio-publico";
import { cursosPublicados, preguntasDeCursos } from "@/lib/cursos";
import { guiasVisibles } from "@/lib/guiasVisibles";
import { GLOSARIO_CON_PAGINA } from "@/lib/glosario";
import "./home.css";

/**
 * La portada hereda del layout raíz el título, la descripción y el OpenGraph;
 * aquí solo se declara la canónica.
 *
 * Va en la página y no en el layout raíz a propósito: en Next.js los metadatos
 * del layout los heredan todas las rutas hijas, así que una canónica ahí le
 * pondría "/" a media web.
 */
export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default async function HomePage() {
  const supabase = await createClient();

  // YouTube no se pide aquí: va a youtube.com (lento y poco fiable) y se
  // resuelve en su propio <Suspense> más abajo, sin frenar la página.
  //
  // La cartera pública no depende de quién mire: se pide A LA VEZ que la
  // sesión, no después (antes eran tres esperas en fila: sesión, perfil y
  // cartera). La cartera tiene su propia caché; aquí solo se deja de esperar.
  const [{ data: { user } }, resumenCompleto, cursos, guias, preguntasCursos] = await Promise.all([
    supabase.auth.getUser(),
    resumenPortfolioPublico(),
    cursosPublicados(),
    // Solo para contarlas en el índice del hero; la sección de guías las
    // vuelve a pedir, y la consulta de las publicadas va con `cache`.
    guiasVisibles(),
    // Para la tarjeta de resumen de los cursos (solo un recuento).
    preguntasDeCursos(),
  ]);

  const profileRes = user
    ? await supabase.from("profiles").select("role, full_name").eq("id", user.id).single()
    : null;
  const profileData = profileRes?.data ?? null;
  const isPremium = profileData?.role === "premium" || profileData?.role === "admin";
  const isAdmin = profileData?.role === "admin";
  // Solo para el hero de quien entra sin sesión: si el foro está abierto, es
  // una de sus cuatro piezas.
  const foroAbierto = user ? false : await foroALaVista(false);
  const userName = profileData?.full_name || user?.email?.split("@")[0] || "";

  // Cifras reales de la cartera para el bloque de Premium. Si falla, el
  // bloque enseña su texto en lugar de la cifra y nadie se entera.
  //
  // Recortadas a lo que se enseña: lo que llega a un componente de cliente
  // viaja en el HTML. Pasarle el resumen entero publicaba los importes
  // invertidos aunque `MOSTRAR_IMPORTES` diga que no (arreglado el 04-11-2026).
  const resumenPortfolio: ResumenHero = resumenCompleto && {
    posiciones: resumenCompleto.posiciones,
    rentabilidadPct: resumenCompleto.rentabilidadPct,
    desdeAnio: resumenCompleto.desdeAnio,
    dca: resumenCompleto.dca && {
      rentabilidadPct: resumenCompleto.dca.rentabilidadPct,
      compras: resumenCompleto.dca.compras,
    },
  };

  return (
    <div className={`blog-page home-page${user ? "" : " home-page--anonimo"}`}>
      {/* ── Nav ── */}
      <SiteNav user={!!user} isPremium={isPremium} userName={userName} isAdmin={isAdmin} sobria={!user} />

      {/* El orden de las secciones (03-12-2026, pedido por el admin): hero,
          guías, cursos, el Diario y el Portfolio (solo sin sesión), foro,
          y, la última, YouTube. La del diccionario y la calculadora y la de
          preguntas frecuentes se quitaron el 24-12-2026 (pedido por el
          admin). Cada sección lleva dentro sus garabatos y pegatinas: se
          mueven con ella. */}

      {/* ── Hero: estilo «Cuaderno de estudio». Lleva el único <h1>. ── */}
      <HeroCuaderno
        guias={guias.length}
        terminos={GLOSARIO_CON_PAGINA.length}
        cursos={cursos.length}
        sesion={user ? { nombre: userName.split(" ")[0], premium: isPremium } : null}
        portfolio={user && resumenPortfolio ? { rentabilidadPct: resumenPortfolio.rentabilidadPct, desdeAnio: resumenPortfolio.desdeAnio } : null}
      />

      {/* ── El hero nuevo de quien entra sin sesión (24-12-2026): de momento
          solo se ve en el ordenador, donde tapa al del cuaderno
          (hero-inicio.css). ── */}
      {!user && (
        <HeroInicio
          guias={guias.length}
          terminos={GLOSARIO_CON_PAGINA.length}
          cursos={cursos.length}
          foro={foroAbierto}
        />
      )}

      {/* ── Las guías, justo tras el hero ─────────────────────────────────
          Desde el 10-10-2026 la academia son las guías. */}
      {/* Sin sesión y en el ordenador, la versión nueva (guias-inicio.css). */}
      {!user && <GuiasInicio />}
      <GuidesHomeSection />

      {/* ── Los cursos: el camino de un curso real y la lista de los publicados.
          Sin cursos publicados, no sale. ── */}
      {/* Sin sesión y en el ordenador, la versión nueva (cursos-inicio.css). */}
      {!user && <CursosInicio cursos={cursos} />}
      <CursosHome cursos={cursos} preguntas={preguntasCursos} />

      {/* ── Las dos herramientas de pago, el Diario y el Portfolio, justo tras
          los cursos: solo sin sesión (quien ha entrado las tiene en el hero). ── */}
      {!user && <HerramientasPagoHome portfolio={resumenPortfolio} />}

      {/* ── Lo último del foro ──
          Solo sale si el foro existe para quien mira y hay preguntas. */}
      <ForoEnPortada conSesion={!!user} />

      {/* ── Los últimos vídeos del canal: la última sección ──
          Va a youtube.com (lento y fuera de nuestro control), así que se
          resuelve en su propio <Suspense>, sin frenar la página. */}
      <Suspense key="yt-latest" fallback={null}>
        <YouTubeLatestSection conSesion={!!user} />
      </Suspense>

      <Footer />
    </div>
  );
}
