"use client";

import { useState } from "react";
import Tecla from "@/components/cuaderno/Tecla";
import { sonar } from "@/lib/sonidos";
import TjVentanita from "./TjVentanita";

export interface Sugerencia {
  /** Lo que se lee en el atajo («1 %», «2R»…). */
  label: string;
  valor: number;
  /** Debajo, en pequeño: la cifra en dólares. */
  sub?: string;
}

/**
 * Poner un importe de la operación: el riesgo, el objetivo o el P&L real. La
 * cifra en grande mientras se escribe y, debajo, atajos de un toque (un % de la
 * cuenta para el riesgo; 1R, 2R… para el objetivo).
 */
export default function TjImportePop({
  titulo, pista, valor, sugerencias, conSigno = false, onElegir, onCerrar,
}: {
  titulo: string;
  pista: string;
  valor: string;
  sugerencias: Sugerencia[];
  /** Para el P&L real: un selector Gané / Perdí en vez del signo, y «Quitar». */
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
    <TjVentanita
      titulo={titulo} pista={pista} onCerrar={onCerrar}
      pie={
        <>
          {conSigno && valor.trim() !== ""
            ? <Tecla color="blanca" className="pb-tecla-linea" sonido="borrar" onClick={() => onElegir("")}>Quitar</Tecla>
            : <Tecla color="blanca" className="pb-tecla-linea" onClick={onCerrar}>Cancelar</Tecla>}
          <Tecla color="amarillo" muda onClick={() => listo()} disabled={!ok}>Listo</Tecla>
        </>
      }
    >
      {conSigno && (
        <div className="djf-signo" role="radiogroup" aria-label="Ganancia o pérdida">
          <button type="button" role="radio" aria-checked={!negativo} className="is-win" onClick={() => { sonar("elegir"); setNegativo(false); }}>Gané</button>
          <button type="button" role="radio" aria-checked={negativo} className="is-loss" onClick={() => { sonar("elegir"); setNegativo(true); }}>Perdí</button>
        </div>
      )}

      <form className="djf-cifra" onSubmit={(e) => { e.preventDefault(); e.stopPropagation(); listo(); }}>
        {conSigno && <span aria-hidden="true">{negativo ? "−" : "+"}</span>}
        <input
          type="number" inputMode="decimal" step="any" min="0" autoFocus
          value={texto} onChange={(e) => setTexto(e.target.value)}
          placeholder="0" aria-label={`${titulo} En dólares`}
        />
        <span aria-hidden="true">$</span>
      </form>

      {sugerencias.length > 0 && (
        <div className="djf-atajos" role="group" aria-label="Importes rápidos">
          {sugerencias.map((s) => (
            <button
              key={s.label} type="button" className="djf-atajo" aria-pressed={ok && Math.abs(n - s.valor) < 0.005}
              onClick={() => { setTexto(String(s.valor)); listo(String(s.valor)); }}
            >
              <b>{s.label}</b>
              {s.sub && <small>{s.sub}</small>}
            </button>
          ))}
        </div>
      )}
    </TjVentanita>
  );
}
