"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { createPortal } from "react-dom";
import { createClient } from "@/lib/supabase/client";
import { X, Eye, EyeOff, Check } from "lucide-react";
import Tecla from "@/components/cuaderno/Tecla";
import { useEnviarALaVista } from "@/components/acceso/EnviarALaVista";
import { bloquearScroll } from "@/components/trading/useVentanaMovil";
import { sonar } from "@/lib/sonidos";
import { passwordChecks, passwordValid } from "@/lib/passwordRules";

interface Props {
  open: boolean;
  onClose: () => void;
}

/**
 * Cambiar la contraseña desde «Mi perfil». Pide lo mismo que el registro y la
 * página de contraseña nueva (`@/lib/passwordRules`, la política de Supabase
 * Auth): la lista se va marcando mientras se escribe, en vez de un error
 * genérico al enviar. Suena `abrir` al abrirse, `cerrar` al cerrarlo la
 * persona, `guardado` al cambiarla y `error` si no se puede. Se pinta en <body>
 * para que nada de la página la recorte; los estilos, en perfil.css.
 */
export default function ChangePasswordModal({ open, onClose }: Props) {
  const supabase = createClient();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  useEnviarALaVista();

  const cerrar = useCallback(() => {
    sonar("cerrar");
    onClose();
  }, [onClose]);

  // Quien lo usa lo monta solo mientras está abierto: cada vez empieza de
  // cero, sin tener que vaciar el estado a mano.
  useEffect(() => {
    if (!open) return;
    const previo = document.activeElement;
    sonar("abrir");
    const t = window.setTimeout(() => inputRef.current?.focus(), 80);
    return () => {
      window.clearTimeout(t);
      // Al cerrarse, el foco vuelve al botón que la abrió.
      if (previo instanceof HTMLElement) previo.focus();
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") cerrar(); };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [open, cerrar]);

  // En <html> y en <body>: con solo <body>, la página de detrás seguía
  // corriendo en el móvil (globals.css pone overflow-x en <html>).
  useEffect(() => {
    if (!open) return;
    return bloquearScroll();
  }, [open]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!passwordValid(password)) { setError("La contraseña no cumple todos los requisitos de la lista."); sonar("error"); return; }
    if (password !== confirm) { setError("Las contraseñas no coinciden."); sonar("error"); return; }

    setLoading(true);
    const { error } = await supabase.auth.updateUser({ password });
    if (error) {
      setLoading(false);
      setError("No se pudo actualizar. Inténtalo de nuevo.");
      sonar("error");
      return;
    }
    await supabase.auth.signOut({ scope: "others" });
    setLoading(false);
    setDone(true);
    sonar("guardado");
    setTimeout(onClose, 2200);
  }

  if (!open) return null;

  return createPortal(
    <div className="dn-velo" onClick={(e) => { if (e.target === e.currentTarget) cerrar(); }}>
      <div className="dn-ventana" role="dialog" aria-modal="true" aria-labelledby="pf-clave-titulo">
        <div className="dn-ventana-cab">
          <h2 id="pf-clave-titulo" className="dn-h2">{done ? "Contraseña actualizada" : "Cambiar contraseña"}</h2>
          <button type="button" className="dn-icono" onClick={cerrar} aria-label="Cerrar"><X size={19} aria-hidden="true" /></button>
        </div>

        {done ? (
          <p className="dn-aviso dn-aviso--bien" role="status">Las demás sesiones han sido cerradas por seguridad.</p>
        ) : (
          <form onSubmit={handleSubmit} className="pf-form">
            <p>Elige una contraseña nueva. Por seguridad, se cerrarán tus otras sesiones abiertas.</p>

            <div className="dn-campo">
              <label htmlFor="cp-password">Nueva contraseña</label>
              <div className="pf-clave">
                <input
                  id="cp-password"
                  className="dn-entrada"
                  ref={inputRef}
                  type={showPw ? "text" : "password"}
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  aria-describedby="cp-requisitos"
                  required
                />
                <button type="button" className="dn-icono" aria-label="Mostrar la contraseña" aria-pressed={showPw} aria-controls="cp-password" onClick={() => { sonar("tecla"); setShowPw((v) => !v); }}>
                  {showPw ? <Eye size={19} aria-hidden="true" /> : <EyeOff size={19} aria-hidden="true" />}
                </button>
              </div>
            </div>

            <ul id="cp-requisitos" className="pf-requisitos" aria-label="Tu contraseña necesita">
              {passwordChecks(password).map((req) => (
                <li key={req.label} className={req.ok ? "is-ok" : undefined}>
                  <span aria-hidden="true">{req.ok && <Check size={12} strokeWidth={3.5} />}</span>
                  {req.label}
                  <span className="sr-only">{req.ok ? ": cumplido" : ": pendiente"}</span>
                </li>
              ))}
            </ul>

            <div className="dn-campo">
              <label htmlFor="cp-confirm">Repite la contraseña</label>
              <div className="pf-clave">
                <input
                  id="cp-confirm"
                  className="dn-entrada"
                  type={showConfirm ? "text" : "password"}
                  autoComplete="new-password"
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  required
                />
                <button type="button" className="dn-icono" aria-label="Mostrar la contraseña repetida" aria-pressed={showConfirm} aria-controls="cp-confirm" onClick={() => { sonar("tecla"); setShowConfirm((v) => !v); }}>
                  {showConfirm ? <Eye size={19} aria-hidden="true" /> : <EyeOff size={19} aria-hidden="true" />}
                </button>
              </div>
            </div>

            {error && <p className="dn-aviso dn-aviso--error" role="alert">{error}</p>}

            <Tecla type="submit" color="amarillo" ancho disabled={loading}>{loading ? "Guardando…" : "Guardar contraseña"}</Tecla>
          </form>
        )}
      </div>
    </div>,
    document.body,
  );
}
