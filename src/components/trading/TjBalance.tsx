"use client";

import { useState } from "react";
import { Pencil, RotateCcw } from "lucide-react";
import Tecla from "@/components/cuaderno/Tecla";
import { sonar } from "@/lib/sonidos";
import { moneyStr, pctStr, pnlStr } from "./tjFormat";
import type { EquityPoint } from "./tjStats";

const errorMessage = (err: unknown) => (err instanceof Error ? err.message : "Ha ocurrido un error inesperado");

interface Props {
  /** P&L acumulado de todas las operaciones. */
  totalPnl: number;
  capital: number | null;
  series: EquityPoint[];
  /** Controlado desde fuera: un hito bloqueado también puede abrir la edición del capital. */
  editing: boolean;
  onEditingChange: (editing: boolean) => void;
  onCapitalSaved: (value: number) => void;
  onReset: () => void;
  /** Aún no hay capital: el formulario está siempre a la vista y no se puede cerrar. */
  obligatorio?: boolean;
}

/**
 * El balance de la cuenta, para la cabecera del diario: lo primero que se ve al
 * entrar. Capital actual, cuánto ha cambiado frente al inicial (en % y en $) y
 * la forma de la curva. Aquí también se define o cambia el capital y se resetea.
 * Se monta con key={capital}: al guardar un capital nuevo, el campo empieza limpio.
 */
export default function TjBalance({ totalPnl, capital, series, editing, onEditingChange, onCapitalSaved, onReset, obligatorio = false }: Props) {
  const [input, setInput] = useState(capital?.toString() ?? "");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const current = capital != null ? capital + totalPnl : null;
  const returnPct = capital ? (totalPnl / capital) * 100 : null;
  const signo = totalPnl > 0 ? "dn-sube" : totalPnl < 0 ? "dn-baja" : "";

  async function save(e: React.FormEvent) {
    e.preventDefault();
    const value = parseFloat(input);
    if (!Number.isFinite(value) || value <= 0) {
      sonar("error");
      setError("Escribe una cantidad mayor que cero");
      return;
    }
    setSaving(true);
    setError("");
    try {
      const res = await fetch("/api/trading-capital", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ capital: value }),
      });
      if (!res.ok) throw new Error((await res.json()).error ?? "Error al guardar");
      sonar("guardado");
      onCapitalSaved(value);
      onEditingChange(false);
    } catch (err) {
      sonar("error");
      setError(errorMessage(err));
    } finally {
      setSaving(false);
    }
  }

  const cambiar = () => { onEditingChange(!editing); setError(""); };

  if (editing || obligatorio) {
    return (
      <form className="dj-capital" onSubmit={save} noValidate>
        <div className="dn-campo">
          <label htmlFor="tj-capital">{obligatorio ? "¿Con cuánto capital empiezas?" : "Capital inicial"}</label>
          <span className="dj-dinero">
            <input
              id="tj-capital" className="dn-entrada" type="number" step="any" min="0.01" inputMode="decimal" autoFocus required
              value={input} onChange={(e) => setInput(e.target.value)} placeholder="1000"
              aria-invalid={!!error} aria-describedby="tj-capital-ayuda"
            />
            <span aria-hidden="true">$</span>
          </span>
        </div>
        <div className="dn-acciones">
          <Tecla type="submit" color="amarillo" disabled={saving}>
            {saving ? "Guardando…" : obligatorio ? "Empezar mi diario" : "Guardar"}
          </Tecla>
          {!obligatorio && <Tecla color="blanca" onClick={cambiar}>Cancelar</Tecla>}
        </div>
        <p id="tj-capital-ayuda" className={error ? "dn-baja" : "pb-suave"} role={error ? "alert" : undefined}>
          {error || "En dólares. Podrás cambiarlo luego."}
        </p>
      </form>
    );
  }

  return (
    <div className="dj-balance">
      <div className="dj-balance-datos">
        <div className="dj-balance-cab">
          <span className="dn-rotulo">{current != null ? "Balance actual" : "Resultado acumulado"}</span>
          {/* Se usan poco: juntas y discretas, sin competir con el balance. */}
          <span className="dj-balance-mandos" role="group" aria-label="Capital y reinicio">
            <button type="button" className="dn-icono" onClick={cambiar} aria-label={capital == null ? "Definir capital inicial" : "Cambiar capital inicial"} title="Capital inicial">
              <Pencil size={16} strokeWidth={2.2} aria-hidden="true" />
            </button>
            <button type="button" className="dn-icono" onClick={onReset} aria-label="Reiniciar el diario" title="Reiniciar el diario">
              <RotateCcw size={16} strokeWidth={2.2} aria-hidden="true" />
            </button>
          </span>
        </div>
        <strong className={`dn-numero dn-numero--grande${current == null ? ` ${signo}` : ""}`}>
          {current != null ? moneyStr(current) : pnlStr(totalPnl)}
        </strong>
        {current != null ? (
          <p className="dj-balance-pie">
            {returnPct != null && <b className={signo}>{pctStr(returnPct, true, 2)}</b>}
            <span>Empezaste con <b>{moneyStr(capital!)}</b> y llevas <b className={signo}>{pnlStr(totalPnl)}</b></span>
          </p>
        ) : (
          <button type="button" className="dj-definir pb-enlace" onClick={cambiar}>
            Define tu capital inicial para ver tu balance y la rentabilidad en %
          </button>
        )}
      </div>
      {series.length > 1 && <Curva valores={series.map(p => p.equity)} base={capital ?? 0} />}
    </div>
  );
}

/** La forma de la cuenta, operación a operación, con el capital inicial como línea de referencia. */
function Curva({ valores, base }: { valores: number[]; base: number }) {
  const min = Math.min(base, ...valores);
  const span = Math.max(base, ...valores) - min || 1;
  const y = (v: number) => 97 - ((v - min) / span) * 94;
  const ultimo = valores[valores.length - 1];
  return (
    <div className="dj-curva" aria-hidden="true">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none">
        <line x1="0" x2="100" y1={y(base)} y2={y(base)} vectorEffect="non-scaling-stroke" />
        <polyline
          points={valores.map((v, i) => `${((i / (valores.length - 1)) * 100).toFixed(2)},${y(v).toFixed(2)}`).join(" ")}
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <i style={{ top: `${y(ultimo)}%` }} />
    </div>
  );
}
