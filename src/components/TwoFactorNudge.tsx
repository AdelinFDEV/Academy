"use client";

import { useState, useEffect } from "react";
import Tecla from "@/components/cuaderno/Tecla";
import { sonar } from "@/lib/sonidos";
import { createClient } from "@/lib/supabase/client";
import { X } from "lucide-react";

const DISMISS_KEY = "2fa_nudge_dismissed_at";
const SNOOZE_DAYS = 14;

/** El aviso del panel a quien no tiene la verificación en dos pasos. Al cerrarlo, calla 14 días. */
export default function TwoFactorNudge() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function check() {
      try {
        const dismissedAt = localStorage.getItem(DISMISS_KEY);
        if (dismissedAt) {
          const elapsedDays = (Date.now() - Number(dismissedAt)) / (1000 * 60 * 60 * 24);
          if (elapsedDays < SNOOZE_DAYS) return;
        }
      } catch {
        // localStorage unavailable — sigue con la comprobación igualmente
      }

      const supabase = createClient();
      const { data, error } = await supabase.auth.mfa.listFactors();
      if (cancelled || error || !data) return;
      if (data.totp.length === 0) setVisible(true);
    }

    check();
    return () => { cancelled = true; };
  }, []);

  function dismiss() {
    sonar("tecla");
    try { localStorage.setItem(DISMISS_KEY, String(Date.now())); } catch { /* noop */ }
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className="dn-aviso" role="status">
      <p className="pl-2fa"><b>Protege tu cuenta.</b> No tienes la verificación en dos pasos: actívala para que no baste con tu contraseña.</p>
      <span className="dn-acciones">
        <Tecla href="/dashboard/perfil#seguridad" color="tinta" tamano="peq">Activar</Tecla>
        <button type="button" className="dn-icono" onClick={dismiss} aria-label="Recordar más tarde" title="Recordar más tarde">
          <X size={17} strokeWidth={2.4} aria-hidden="true" />
        </button>
      </span>
    </div>
  );
}
