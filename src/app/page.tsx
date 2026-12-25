import type { Metadata } from "next";
import { Suspense } from "react";
import { createClient } from "@/lib/supabase/server";
import Footer from "@/components/Footer";
import SiteNav from "@/components/SiteNav";
import GuidesHomeSection from "@/components/GuidesHomeSection";
import CursosHome from "@/components/CursosHome";
import CursosInicio from "@/components/CursosInicio";
import ForoEnPortada from "@/components/foro/ForoEnPortada";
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
  // Lo que no depende de quién mire se pide A LA VEZ que la sesión.
  const [{ data: { user } }, cursos, guias] = await Promise.all([
    supabase.auth.getUser(),
    cursosPublicados(),
    // Solo para contarlas en el hero; la sección de guías las vuelve a pedir, y
    // la consulta de las publicadas va con `cache`.
    guiasVisibles(),
  ]);

  // Y lo que solo enseña la portada con sesión, solo con ella: el perfil, la
  // rentabilidad de la cartera y el recuento de preguntas de los cursos.
  const [profileData, cartera, preguntasCursos] = user
    ? await Promise.all([
        supabase.from("profiles").select("role, full_name").eq("id", user.id).single().then((r) => r.data),
        resumenPortfolioPublico(),
        preguntasDeCursos(),
      ])
    : [null, null, null];
  const isPremium = profileData?.role === "premium" || profileData?.role === "admin";
  const isAdmin = profileData?.role === "admin";
  // Solo para el hero de quien entra sin sesión: si el foro está abierto, es
  // una de sus cuatro piezas.
  const foroAbierto = user ? false : await foroALaVista(false);
  const userName = profileData?.full_name || user?.email?.split("@")[0] || "";

  return (
    <div className={`blog-page home-page${user ? "" : " home-page--anonimo"}`}>
      {/* ── Nav ── */}
      <SiteNav user={!!user} isPremium={isPremium} userName={userName} isAdmin={isAdmin} />

      {/* El orden de las secciones: hero, guías, cursos, foro y, la última,
          YouTube. Para quien entra sin sesión, cada una tiene su versión nueva
          (24-12-2026, rama rediseno-conversion); con sesión siguen las del
          cuaderno. El hero lleva siempre el único <h1>. */}
      {user ? (
        <>
          <HeroCuaderno
            sesion={{ nombre: userName.split(" ")[0], premium: isPremium }}
            portfolio={cartera && { rentabilidadPct: cartera.rentabilidadPct, desdeAnio: cartera.desdeAnio }}
          />
          <GuidesHomeSection />
          <CursosHome cursos={cursos} preguntas={preguntasCursos} />
        </>
      ) : (
        <>
          <HeroInicio
            guias={guias.length}
            terminos={GLOSARIO_CON_PAGINA.length}
            cursos={cursos.length}
            foro={foroAbierto}
          />
          <GuiasInicio />
          <CursosInicio cursos={cursos} />
        </>
      )}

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
