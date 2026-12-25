"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { X } from "lucide-react";
import Tecla from "@/components/cuaderno/Tecla";
import { useEnviarALaVista } from "@/components/acceso/EnviarALaVista";
import { bloquearScroll } from "@/components/trading/useVentanaMovil";
import { sonar } from "@/lib/sonidos";

interface Props {
  open: boolean;
  onClose: () => void;
  isPremium: boolean;
}

const CONFIRM_WORD = "ELIMINAR";

/**
 * Eliminar la cuenta, desde «Mi perfil»: hay que escribir la palabra entera para
 * poder pulsar. Se pinta en <body>; los estilos, en perfil.css.
 */
export default function DeleteAccountModal({ open, onClose, isPremium }: Props) {
  const router = useRouter();
  const [confirmText, setConfirmText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  useEnviarALaVista();

  // Suena `abrir` al abrirse y `cerrar` cuando la persona lo cierra.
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
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape" && !loading) cerrar(); };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [open, cerrar, loading]);

  // En <html> y en <body>: con solo <body>, la página de detrás seguía
  // corriendo en el móvil (globals.css pone overflow-x en <html>).
  useEffect(() => {
    if (!open) return;
    return bloquearScroll();
  }, [open]);

  async function handleDelete() {
    if (confirmText !== CONFIRM_WORD || loading) return;
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/account/delete", { method: "POST" });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setError(data.error || "No se pudo eliminar la cuenta. Inténtalo de nuevo.");
        sonar("error");
        setLoading(false);
        return;
      }

      // Cierre defensivo también en el cliente, por si la cookie tarda en
      // invalidarse tras el signOut del servidor.
      const supabase = createClient();
      await supabase.auth.signOut().catch(() => {});

      router.push("/");
      router.refresh();
    } catch {
      setError("No se pudo conectar con el servidor. Inténtalo de nuevo.");
      sonar("error");
      setLoading(false);
    }
  }

  if (!open) return null;

  return createPortal(
    <div className="dn-velo" onClick={(e) => { if (e.target === e.currentTarget && !loading) cerrar(); }}>
      <div className="dn-ventana" role="dialog" aria-modal="true" aria-labelledby="pf-borrar-titulo">
        <div className="dn-ventana-cab">
          <h2 id="pf-borrar-titulo" className="dn-h2">Eliminar la cuenta</h2>
          <button type="button" className="dn-icono" onClick={cerrar} disabled={loading} aria-label="Cerrar"><X size={19} aria-hidden="true" /></button>
        </div>

        <div className="pf-form">
          <p>Esta acción es <strong className="dn-baja">irreversible</strong>. Se eliminarán para siempre:</p>
          <ul className="dn-filas pf-borra">
            <li>Tu perfil, progreso, insignias y racha</li>
            <li>Diario de trading</li>
            <li>Me gustas y términos guardados</li>
            {isPremium && <li><strong>Tu suscripción Premium, cancelada al instante</strong></li>}
          </ul>

          <div className="dn-campo">
            <label htmlFor="delete-confirm">Escribe {CONFIRM_WORD} para confirmar</label>
            <input
              id="delete-confirm"
              className="dn-entrada"
              ref={inputRef}
              type="text"
              value={confirmText}
              onChange={(e) => setConfirmText(e.target.value)}
              placeholder={CONFIRM_WORD}
              autoComplete="off"
              autoCapitalize="characters"
              autoCorrect="off"
              spellCheck={false}
              enterKeyHint="done"
              disabled={loading}
            />
          </div>

          {error && <p className="dn-aviso dn-aviso--error" role="alert">{error}</p>}
        </div>

        <div className="dn-ventana-pie">
          <Tecla color="blanca" className="pb-tecla-linea" onClick={cerrar} disabled={loading}>Cancelar</Tecla>
          <Tecla color="coral" className="pf-tecla-borrar" data-enviar onClick={handleDelete} disabled={confirmText !== CONFIRM_WORD || loading}>
            {loading ? "Eliminando…" : "Eliminar mi cuenta"}
          </Tecla>
        </div>
      </div>
    </div>,
    document.body,
  );
}
