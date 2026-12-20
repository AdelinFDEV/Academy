import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { PAGINA_PAIS_BLOQUEADO, paisBloqueado } from "@/lib/paises-bloqueados";
import { esPrefetchDe, ipDe, registrar, tramoDe } from "@/lib/rate-limit";
import { PAGINA_RETIRADA, estaRetirada } from "@/lib/retiradas";

// Routes that require an authenticated session.
// `/aula`: el aula de los cursos. La ficha pública de cada curso vive en
// `/cursos/<slug>` precisamente para que este prefijo no la tape.
const protectedRoutes = ["/dashboard", "/cuenta", "/logros", "/portfolio", "/aula"];
// Routes that require admin role.
const adminRoutes = ["/admin"];
// Routes that logged-in users should not visit (they're already in).
// /auth/* is intentionally excluded: /auth/reset-password must stay accessible
// mid-recovery-flow even when the user has a temporary recovery session.
const authOnlyRoutes = ["/login", "/register"];

// El limitador por IP vive en `@/lib/rate-limit`. Nota heredada que sigue
// siendo cierta: el login y el registro los hace Supabase JS directamente
// desde el navegador, así que limitar esas rutas aquí no serviría de nada —
// la fuerza bruta contra el login la corta el propio Supabase.

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Países bloqueados (src/lib/paises-bloqueados.ts): lo primero de todo, ni
  // siquiera cuentan para el limitador. Las rutas exentas pasan siempre.
  if (paisBloqueado(request.headers, pathname)) {
    return new NextResponse(PAGINA_PAIS_BLOQUEADO, {
      status: 403,
      headers: { "Content-Type": "text/plain; charset=utf-8", "X-Robots-Tag": "noindex" },
    });
  }

  // Límite por IP para TODA la web —páginas incluidas—, con un tramo distinto
  // según lo que cueste cada ruta. Va lo PRIMERO de todo, antes de crear el
  // cliente de Supabase: a quien se pasa del cupo no le montamos una sesión.
  // En desarrollo no se limita nada. Aquí NO hay `x-forwarded-for`, así que
  // `ipDe()` devuelve "desconocida" para TODO el tráfico: el navegador, cada
  // pestaña, cada recarga y cada hot reload comparten un mismo cubo. Con el
  // tramo `externo` en 40/60s, veinte recargas de la portada dejaban las
  // APIs de mercado en 429 (pasó con el antiguo Radar, retirado) y salían
  // «Sin datos» en local mientras en producción iba perfecto —allí cada
  // visitante trae su IP de verdad—.
  // Limitar tu propia máquina no protege ninguna cuota ni ninguna factura:
  // solo hace perder una tarde buscando un fallo que no existe.
  const tramo =
    process.env.NODE_ENV === "production"
      ? tramoDe(pathname, esPrefetchDe(request.headers))
      : null;
  if (tramo) {
    const { limitado, reintentarEn } = registrar(ipDe(request.headers), tramo);

    if (limitado) {
      const esApi = pathname.startsWith("/api");
      const cabeceras = {
        "Retry-After": String(reintentarEn),
        "Content-Type": esApi ? "application/json" : "text/plain; charset=utf-8",
      };

      return new NextResponse(
        esApi
          ? JSON.stringify({ error: "Demasiadas peticiones. Espera un momento." })
          : "Demasiadas peticiones. Espera un momento y vuelve a intentarlo.",
        { status: 429, headers: cabeceras }
      );
    }
  }

  // URLs retiradas para siempre (src/lib/retiradas.ts): 410 Gone para que
  // Google las quite del índice. Antes de la sesión: no hace falta para nada.
  if (estaRetirada(pathname)) {
    return new NextResponse(PAGINA_RETIRADA, {
      status: 410,
      headers: { "Content-Type": "text/html; charset=utf-8", "X-Robots-Tag": "noindex" },
    });
  }

  let supabaseResponse = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          );
          supabaseResponse = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  // getUser() also refreshes the access token when it has expired.
  const { data: { user } } = await supabase.auth.getUser();

  // Protected routes: redirect to /login and preserve the intended destination
  // via ?next= so the login page can bounce the user back after authentication.
  if (!user && protectedRoutes.some((r) => pathname.startsWith(r))) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("next", pathname);
    return NextResponse.redirect(loginUrl);
  }

  // 2FA: si el usuario tiene un factor TOTP verificado pero la sesión actual
  // todavía está en aal1 (no ha completado el reto de este login), lo mandamos
  // a completarlo antes de dejarle entrar a rutas protegidas o de admin. Sin
  // esto, el 2FA solo se mostraría en /cuenta pero no bloquearía nada de verdad.
  const needsMfaGate =
    protectedRoutes.some((r) => pathname.startsWith(r)) ||
    adminRoutes.some((r) => pathname.startsWith(r));

  if (user && needsMfaGate && pathname !== "/mfa-challenge") {
    const { data: aal } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
    const mfaPending = aal?.nextLevel === "aal2" && aal.currentLevel !== "aal2";
    if (mfaPending) {
      const mfaUrl = new URL("/mfa-challenge", request.url);
      mfaUrl.searchParams.set("next", pathname);
      return NextResponse.redirect(mfaUrl);
    }
  }

  // Admin routes: require an authenticated session with role = admin.
  if (adminRoutes.some((r) => pathname.startsWith(r))) {
    if (!user) {
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("next", pathname);
      return NextResponse.redirect(loginUrl);
    }

    const { data: profile } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .single();

    if (profile?.role !== "admin") {
      return NextResponse.redirect(new URL("/dashboard", request.url));
    }
  }

  // Auth-only routes: redirect logged-in users straight to their dashboard.
  if (user && authOnlyRoutes.some((r) => pathname.startsWith(r))) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return supabaseResponse;
}

export const config = {
  matcher: [
    // Se excluyen los estáticos: no necesitan sesión y hacerlos pasar por aquí
    // solo gasta invocaciones. Ojo al vídeo (mp4/webm): el navegador lo pide
    // POR TROZOS con peticiones de rango, así que la portada sola generaba un
    // puñado de pasadas por el middleware por cada reproducción. Las fuentes de
    // next/font salen bajo _next/static, ya cubierto.
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|avif|ico|mp4|webm|mov|mp3|woff|woff2|ttf)$).*)",
  ],
};
