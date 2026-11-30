"use client";

import { useState } from "react";
import { Check, X } from "lucide-react";
import { sonar } from "@/lib/sonidos";

export interface Sugerencia {
  /** Lo que se lee en la tecla («1 %», «2R»…). */
  label: string;
  valor: number;
  /** Debajo, en pequeño: la cifra en dólares. */
  sub?: string;
}

/**
 * Poner una cifra del plan (lo que arriesgas o lo que buscas) en una
 * ventanita (pedido por el admin el 30-11-2026: al escribirla dentro del paso
 * aparecía el aviso de riesgo y la ventana se desbordaba). Arriba, la cifra en
 * grande mientras se escribe; debajo, atajos de un toque (un % de tu cuenta
 * para el riesgo, o 1R, 2R… para el objetivo) y «Listo».
 *
 * Va dentro de la ventana de la operación, sobre el mismo velo que la del par
 * y la de la fecha; Esc la cierra sin cerrar la operación.
 */
export default function TjImportePop({
  etiqueta,
  titulo,
  pista,
  valor,
  tono,
  sugerencias,
  conSigno = false,
  onElegir,
  onCerrar,
}: {
  etiqueta: string;
  titulo: string;
  pista: string;
  valor: string;
  tono: "riesgo" | "objetivo";
  sugerencias: Sugerencia[];
  /** Para el P&L real: un selector Ganancia / Pérdida en vez del signo, y «Quitar». */
  conSigno?: boolean;
  onElegir: (v: string) => void;
  onCerrar: () => void;
}) {
  const [negativo, setNegativo] = useState(valor.trim().startsWith("-"));
  const [texto, setTexto] = useState(valor.trim().replace(/^-/, ""));
  const n = Number(texto.replace(",", "."));
  const ok = texto.trim() !== "" && Number.isFinite(n) && n >= 0;

  function listo(v = texto) {
    const x = Number(String(v).replace(",", "."));
    if (!Number.isFinite(x) || x < 0 || String(v).trim() === "") return;
    sonar("guardado");
    const r = Math.round(Math.abs(x) * 100) / 100;
    onElegir(String(conSigno && negativo && r !== 0 ? -r : r));
  }

  return (
    <div className="djf-par-velo" onClick={onCerrar}>
      <div
        className={`djf-par-pop djf-importe-pop is-${conSigno ? (negativo ? "riesgo" : "objetivo") : tono}`} role="dialog" aria-modal="true" aria-labelledby="djf-importe-tit"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => { if (e.key === "Escape") { e.stopPropagation(); onCerrar(); } }}
      >
        <header className="djf-par-cab">
          <div>
            <span className="dj-etq">{etiqueta}</span>
            <h3 id="djf-importe-tit">{titulo}</h3>
          </div>
          <button type="button" className="djf-par-cerrar" onClick={onCerrar} aria-label="Cerrar">
            <X size={16} strokeWidth={2.8} aria-hidden="true" />
          </button>
        </header>

        {conSigno && (
          <div className="djf-importe-signo" role="radiogroup" aria-label="Ganancia o pérdida">
            <button type="button" role="radio" aria-checked={!negativo} className={`is-gana${!negativo ? " is-on" : ""}`} onClick={() => { sonar("elegir"); setNegativo(false); }}>Gané</button>
            <button type="button" role="radio" aria-checked={negativo} className={`is-pierde${negativo ? " is-on" : ""}`} onClick={() => { sonar("elegir"); setNegativo(true); }}>Perdí</button>
          </div>
        )}

        <form
          className="djf-importe-campo"
          onSubmit={(e) => { e.preventDefault(); e.stopPropagation(); listo(); }}
        >
          <span aria-hidden="true">{conSigno ? (negativo ? "−" : "+") : ""}$</span>
          <input
            type="number" inputMode="decimal" step="any" min="0" autoFocus
            value={texto} onChange={(e) => setTexto(e.target.value)}
            placeholder="0" aria-label={titulo}
          />
        </form>
        <p className="dj-nota djf-importe-pista">{pista}</p>

        {sugerencias.length > 0 && (
          <div className="djf-importe-atajos">
            <span className="dj-etq">A un toque</span>
            <div>
              {sugerencias.map((s) => (
                <button
                  key={s.label} type="button"
                  className={`djf-importe-atajo${ok && Math.abs(n - s.valor) < 0.005 ? " is-on" : ""}`}
                  onClick={() => { sonar("elegir"); setTexto(String(s.valor)); listo(String(s.valor)); }}
                >
                  <b>{s.label}</b>
                  {s.sub && <small>{s.sub}</small>}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="djf-fecha-pie">
          {conSigno && valor.trim() !== "" ? (
            <button type="button" className="djf-fecha-volver" onClick={() => { sonar("borrar"); onElegir(""); }}>Quitar el P&L real</button>
          ) : (
            <button type="button" className="djf-fecha-volver" onClick={onCerrar}>Cancelar</button>
          )}
          <button type="button" className="djf-par-usar djf-fecha-listo" onClick={() => listo()} disabled={!ok}>
            Listo <Check size={16} strokeWidth={3} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
