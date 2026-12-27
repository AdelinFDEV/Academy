import type { Metadata } from "next";
import { Suspense } from "react";
import { createClient } from "@/lib/supabase/server";
import Footer from "@/components/Footer";
import SiteNav from "@/components/SiteNav";
import CursosInicio from "@/components/CursosInicio";
import ForoEnPortada from "@/components/foro/ForoEnPortada";
import HeroInicio from "@/components/HeroInicio";
import HeroSesion from "@/components/HeroSesion";
import GuiasInicio from "@/components/GuiasInicio";
import TarjetaPremium from "@/components/TarjetaPremium";
import { foroALaVista } from "@/lib/foro/permisos";
import YouTubeLatestSection from "@/components/YouTubeLatestSection";
import { resumenPortfolioPublico } from "@/lib/portfolio-publico";
import { certificadosDelAlumno, cursosDelAlumno, cursosPublicados, logrosDeCursos } from "@/lib/cursos";
import { novedadesDelForo } from "@/lib/foro/datos/mio";
import { coleccionDeLogros } from "@/lib/logros";
import { getEffectiveStreak } from "@/lib/streak";
import { guiasVisibles, guiasVisiblesRecientes } from "@/lib/guiasVisibles";
import { GLOSARIO_CON_PAGINA } from "@/lib/glosario";
import "@/components/pub/pub.css";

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

  const profileData = user
    ? (await supabase.from("profiles").select("role, full_name, current_streak, last_seen").eq("id", user.id).single()).data
    : null;
  const isPremium = profileData?.role === "premium" || profileData?.role === "admin";
  const isAdmin = profileData?.role === "admin";
  const foroAbierto = await foroALaVista(!!user);
  const userName = profileData?.full_name || user?.email?.split("@")[0] || "";

  return (
    <div className={`blog-page home-page${user ? " pb" : " home-page--anonimo"}`}>
      {/* ── Nav ── */}
      <SiteNav user={!!user} isPremium={isPremium} userName={userName} isAdmin={isAdmin} />

      {/* El orden de las secciones: hero, guías, cursos, foro, Premium y, la última,
          YouTube. Con sesión cambia el hero, que enseña lo suyo; lo demás es
          igual para todos. El hero lleva siempre el único <h1>. */}
      {user ? (
        <HeroDeQuienHaEntrado
          userId={user.id}
          nombre={userName.split(" ")[0]}
          premium={isPremium}
          admin={isAdmin}
          racha={getEffectiveStreak(profileData?.current_streak, profileData?.last_seen)}
          foro={foroAbierto}
        />
      ) : (
        <HeroInicio
          guias={guias.length}
          terminos={GLOSARIO_CON_PAGINA.length}
          cursos={cursos.length}
          horas={Math.round(cursos.reduce((t, c) => t + c.minutos, 0) / 60)}
          foro={foroAbierto}
        />
      )}
      <GuiasInicio conSesion={!!user} />
      <CursosInicio cursos={cursos} premium={isPremium} />

      {/* ── Lo último del foro ──
          Solo sale si el foro existe para quien mira y hay preguntas. */}
      <ForoEnPortada conSesion={!!user} />

      {/* ── El cierre de Premium: lo que incluye, el precio y el botón ──
          Va tras el foro, que es una de las cuatro piezas que vende, y antes de
          YouTube, que saca de la web (27-12-2026). Solo para quien aún no es Premium. */}
      {!isPremium && (
        <div className="pb-franja pb-franja--lila">
          <div className="pb-in">
            <TarjetaPremium conSesion={!!user} />
          </div>
        </div>
      )}

      {/* ── Los últimos vídeos del canal: la última sección ──
          Va a youtube.com (lento y fuera de nuestro control), así que se
          resuelve en su propio <Suspense>, sin frenar la página. */}
      <Suspense key="yt-latest" fallback={null}>
        <YouTubeLatestSection />
      </Suspense>

      <Footer />
    </div>
  );
}

/** Los datos del hero con sesión: todo a la vez, y solo para quien ha entrado. */
async function HeroDeQuienHaEntrado({ userId, nombre, premium, admin, racha, foro }: {
  userId: string;
  nombre: string;
  premium: boolean;
  admin: boolean;
  racha: number;
  foro: boolean;
}) {
  const supabase = await createClient();
  const [cartera, cursos, guias, novedades, certificados, logrosCursos, { data: insignias }, { data: operaciones }] = await Promise.all([
    resumenPortfolioPublico(),
    premium ? cursosDelAlumno(userId, admin) : [],
    guiasVisiblesRecientes(),
    foro ? novedadesDelForo(userId, 1) : null,
    certificadosDelAlumno(userId),
    logrosDeCursos(userId),
    supabase.from("user_badges").select("badge_id").eq("user_id", userId),
    premium
      ? supabase.from("trades").select("result").eq("user_id", userId).limit(5000)
      : Promise.resolve({ data: [] as { result: string }[] }),
  ]);
  const ganados = new Set<string>([
    ...(insignias ?? []).map((b) => b.badge_id as string),
    ...logrosCursos.filter((c) => c.conseguido).map((c) => `curso-${c.slug}`),
  ]);

  return (
    <HeroSesion
      nombre={nombre}
      premium={premium}
      curso={cursos.find((c) => !c.terminado) ?? null}
      guia={guias.find((g) => !ganados.has(g.badgeId)) ?? guias[0] ?? null}
      diario={{ operaciones: operaciones?.length ?? 0, ganadas: (operaciones ?? []).filter((o) => o.result === "win").length }}
      rentabilidad={cartera?.rentabilidadPct ?? null}
      avisos={novedades?.sinLeer ?? null}
      cuentas={{
        racha,
        guias: guias.filter((g) => ganados.has(g.badgeId)).length,
        logros: coleccionDeLogros(ganados, logrosCursos).conseguidos,
        certificados: certificados.length,
      }}
    />
  );
}
