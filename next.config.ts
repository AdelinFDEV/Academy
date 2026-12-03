import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

// 'unsafe-eval' SOLO se necesita en desarrollo (React lo usa para el debugging
// y HMR). En producción ni React ni Next.js lo usan, así que lo retiramos para
// reducir la superficie de un posible XSS.
// Cloudflare Turnstile (captcha anti-bots en login/registro/recuperación) carga
// su script y su iframe desde challenges.cloudflare.com — hay que permitirlo en
// la CSP o el widget quedaría bloqueado.
// Google Analytics 4 carga su etiqueta desde googletagmanager.com. Solo se
// inyecta si el visitante acepta las cookies, pero la CSP se envía en la
// cabecera de todas las páginas, así que el origen tiene que estar permitido
// siempre — si no, quien acepte vería el script bloqueado sin ningún aviso.
const ANALYTICS_SCRIPTS =
  "https://static.cloudflareinsights.com https://www.googletagmanager.com";

const scriptSrc = isDev
  ? `script-src 'self' 'unsafe-inline' 'unsafe-eval' https://challenges.cloudflare.com ${ANALYTICS_SCRIPTS}`
  : `script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com ${ANALYTICS_SCRIPTS}`;

const securityHeaders = [
  // Evita que el sitio sea embebido en iframes (clickjacking)
  { key: "X-Frame-Options", value: "DENY" },
  // Evita que el navegador adivine el tipo de contenido (MIME sniffing)
  { key: "X-Content-Type-Options", value: "nosniff" },
  // Fuerza HTTPS durante 2 años
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  // Bloquea referencias al navegar fuera del sitio
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // Limita acceso a APIs del navegador (cámara, micrófono, etc.)
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  // Content Security Policy: controla qué recursos puede cargar la página
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      scriptSrc,
      // Las fuentes se sirven desde el propio dominio (next/font): ni
      // fonts.googleapis.com ni fonts.gstatic.com hacen falta (08-11-2026).
      "style-src 'self' 'unsafe-inline'",
      "font-src 'self'",
      "img-src 'self' data: https:",
      // GA4 no manda los datos al mismo dominio del que carga el script: la
      // etiqueta viene de googletagmanager.com y las medidas salen hacia
      // google-analytics.com y analytics.google.com. Faltando cualquiera de
      // los tres, GA4 se ve «instalado» pero no registra nada.
      "connect-src 'self' https://*.supabase.co wss://*.supabase.co https://challenges.cloudflare.com https://cloudflareinsights.com https://www.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com",
      // Los vídeos se incrustan con youtube-nocookie.com (más privado / RGPD).
      // Debe listarse explícitamente: la CSP no cubre youtube-nocookie.com por
      // permitir youtube.com. Sin esto, TODOS los embeds de vídeo se bloquean.
      "frame-src https://www.youtube.com https://www.youtube-nocookie.com https://challenges.cloudflare.com",
      "frame-ancestors 'none'",
      "object-src 'none'",
      "base-uri 'self'",
    ].join("; "),
  },
];

const nextConfig: NextConfig = {
  // Solo en desarrollo: cada arranque del servidor le da a sus archivos una
  // dirección nueva (?dpl=…). Safari se quedaba con la hoja de estilos de un
  // arranque anterior aunque se le pidiera no guardarla; con otra dirección
  // no tiene copia que reutilizar. En producción no se toca: lo pone Vercel.
  ...(isDev ? { deploymentId: `dev-${Date.now()}` } : {}),
  // Solo en desarrollo: abrir `npm run dev` desde el móvil, en la misma wifi
  // (http://192.168.1.97:3001). Sin esto, Next bloquea sus scripts a esa
  // dirección y la página carga sin JavaScript ni animaciones. Si el router le
  // da otra IP al ordenador, se cambia aquí. En producción no hace nada.
  allowedDevOrigins: ["192.168.1.97"],
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
      // Solo en desarrollo: Safari se queda con la hoja de estilos vieja al
      // recargar, porque en desarrollo el archivo conserva el nombre aunque
      // cambie por dentro. Con no-store no la guarda y cada recarga trae la
      // de verdad. En producción el nombre lleva la huella del contenido.
      ...(isDev
        ? [{ source: "/_next/static/:path*", headers: [{ key: "Cache-Control", value: "no-store, max-age=0" }] }]
        : []),
      // La ÚNICA excepción a geolocation=(): el diario privado del admin, que
      // guarda dónde se escribió cada nota con «Usar mi ubicación». Va detrás
      // de la regla general porque, con la misma cabecera, Next aplica la
      // última. Cámara y micrófono siguen cerrados también aquí.
      {
        source: "/admin/objetivos/:path*",
        headers: [{ key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(self)" }],
      },
    ];
  },
  // Rutas retiradas que aún pueden recibir tráfico desde Google o enlaces
  // externos. Se redirigen en vez de devolver 404: el visitante aterriza en
  // algo útil y los buscadores traspasan el posicionamiento al destino.
  // permanent: true = HTTP 308 (el cambio es definitivo y Google lo indexa así).
  async redirects() {
    return [
      {
        source: "/guia-iniciacion",
        destination: "/guias",
        permanent: true,
      },
      // 10-10-2026: la web deja de publicar noticias. Las entradas que tenían
      // una guía equivalente le pasan lo ganado; las demás responden 410
      // (src/lib/retiradas.ts). `/articulos` ya no existe: la academia son las guías.
      { source: "/articulos", destination: "/guias", permanent: true },
      { source: "/post/metodo-fifo-criptomonedas", destination: "/guias/fiscalidad-cripto-espana", permanent: true },
      { source: "/post/modelo-721-criptomonedas", destination: "/guias/fiscalidad-cripto-espana", permanent: true },
      { source: "/post/staking-airdrops-impuestos-espana", destination: "/guias/fiscalidad-cripto-espana", permanent: true },
      { source: "/post/actualizacion-xrp-ledger-2026", destination: "/guias/xrp", permanent: true },
      // `/cursos` estuvo aquí redirigiendo a /trading-en-directo desde el
      // 12-08-2026, cuando se retiraron los cursos de entonces. Se quitó el
      // 06-10-2026 porque vuelve a ser una página de verdad (src/app/cursos).
      // No la vuelvas a redirigir: taparía la página sin avisar.
    ];
  },
};

export default nextConfig;
