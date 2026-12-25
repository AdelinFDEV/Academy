"use client";

import { useEffect, useRef, useState } from "react";

// Site key PÚBLICA de Cloudflare Turnstile (puede ir en el cliente sin riesgo).
// Se puede sobreescribir con NEXT_PUBLIC_TURNSTILE_SITE_KEY sin tocar código.
const SITE_KEY =
  process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "0x4AAAAAAD0Qf2ylbdL4y6yp";
const SCRIPT_SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js";

type TurnstileApi = {
  render: (el: HTMLElement, opts: Record<string, unknown>) => string;
  remove: (id: string) => void;
};

function getTurnstile(): TurnstileApi | undefined {
  return (window as unknown as { turnstile?: TurnstileApi }).turnstile;
}

/**
 * Widget de Turnstile. Llama a `onVerify(token)` cuando el usuario pasa el reto.
 * El token es de un solo uso: si un intento de login falla, sube `resetKey`
 * (p. ej. resetKey+1) para regenerar el widget y obtener un token nuevo.
 *
 * Comprueba siempre, pero solo se deja ver (`data-visible`) si
 * Cloudflare necesita que la persona haga algo (24-12-2026). Como entonces un
 * fallo no se vería, y sin token la tecla de enviar no se activa, se avisa.
 */
export default function Turnstile({
  onVerify,
  onExpire,
  resetKey = 0,
}: {
  onVerify: (token: string) => void;
  onExpire?: () => void;
  resetKey?: number;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | null>(null);
  const [fallo, setFallo] = useState(false);
  // Guardamos los callbacks en refs para no re-ejecutar el efecto al cambiar su
  // identidad en cada render del padre.
  const onVerifyRef = useRef(onVerify);
  const onExpireRef = useRef(onExpire);
  useEffect(() => {
    onVerifyRef.current = onVerify;
    onExpireRef.current = onExpire;
  }, [onVerify, onExpire]);

  useEffect(() => {
    let cancelled = false;
    containerRef.current?.removeAttribute("data-visible");
    const fallar = () => { if (!cancelled) { setFallo(true); onExpireRef.current?.(); } };

    function render() {
      const api = getTurnstile();
      if (cancelled || !containerRef.current || !api || widgetId.current !== null) return;
      widgetId.current = api.render(containerRef.current, {
        sitekey: SITE_KEY,
        // El de la página, azul noche, no el del sistema (`auto`).
        theme: "dark",
        appearance: "interaction-only",
        // Ya no se recoge hasta el siguiente intento: que al marcarla no salte
        // el formulario ni quede la casilla encima del botón.
        "before-interactive-callback": () => containerRef.current?.setAttribute("data-visible", ""),
        // El widget normal mide 300 px de ancho: en un móvil de 320 px la hoja
        // deja 280 y se saldría por el borde. Ahí va el compacto (150 px).
        size: containerRef.current.offsetWidth < 300 ? "compact" : "normal",
        callback: (token: string) => { setFallo(false); onVerifyRef.current(token); },
        "expired-callback": () => onExpireRef.current?.(),
        "error-callback": fallar,
      });
    }

    if (getTurnstile()) {
      render();
    } else {
      let script = document.querySelector<HTMLScriptElement>(`script[src="${SCRIPT_SRC}"]`);
      if (!script) {
        script = document.createElement("script");
        script.src = SCRIPT_SRC;
        script.async = true;
        script.defer = true;
        document.head.appendChild(script);
      }
      script.addEventListener("load", render);
      script.addEventListener("error", fallar);
    }

    return () => {
      cancelled = true;
      const api = getTurnstile();
      if (widgetId.current !== null && api) {
        try { api.remove(widgetId.current); } catch {}
      }
      widgetId.current = null;
    };
  }, [resetKey]);

  return (
    <>
      <div ref={containerRef} className="turnstile-widget" />
      {fallo && (
        <p className="turnstile-fallo" role="alert">
          No hemos podido comprobar que eres una persona. Recarga la página o desactiva el bloqueador de anuncios.
        </p>
      )}
    </>
  );
}
