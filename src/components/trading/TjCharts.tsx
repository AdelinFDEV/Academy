"use client";

import { formatoES } from "@/lib/formato";
import { useState } from "react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from "recharts";
import { TjSegmented } from "./TjControls";
import { signo } from "./TjDivergingBar";
import { moneyCorto, moneyStr, pctStr, pnlStr, toneOf, type Tone } from "./tjFormat";
import { resultTone, type EquityPoint } from "./tjStats";

/**
 * Las gráficas del Diario: una sola línea, rejilla muy fina y el detalle de cada
 * operación al pasar por encima. El CSS, en diario-analisis.css (prefijo `dja-`).
 */

/** Recharts pinta en SVG y necesita el color literal. Son los de ESTILO-PUBLICO.md y `--azul-o`. */
export const COLOR_GRAFICA = {
  sube: "#137a52",
  baja: "#b8334b",
  neutro: "#8783a3",
  linea: "#2f3cc9",
  rejilla: "#eceaf5",
  base: "#8783a3",
} as const;

export const colorDe = (tone: Tone) => (tone === "win" ? COLOR_GRAFICA.sube : tone === "loss" ? COLOR_GRAFICA.baja : COLOR_GRAFICA.neutro);

/** Las marcas de los ejes. */
export const MARCA_EJE = { fill: "#5d5a75", fontSize: 13, fontWeight: 600 };

/** Lo mínimo que Recharts inyecta en el tooltip: su tipado público es demasiado laxo. */
interface TooltipRenderProps<T> {
  active?: boolean;
  payload?: { name?: string; value?: number | string; payload: T }[];
}

/**
 * Marcas "redondas" (múltiplos de 1/2/5 × 10^n) que abarcan [min, max]: el eje
 * enseña números con los que es fácil ubicar mentalmente cada punto.
 */
function niceTicks(min: number, max: number, count = 5): number[] {
  if (min === max) { min -= 1; max += 1; }
  const rawStep = (max - min) / (count - 1);
  const magnitude = Math.pow(10, Math.floor(Math.log10(rawStep)));
  const residual = rawStep / magnitude;
  const step = (residual > 5 ? 10 : residual > 2 ? 5 : residual > 1 ? 2 : 1) * magnitude;
  const ticks: number[] = [];
  for (let v = Math.floor(min / step) * step; v <= Math.ceil(max / step) * step + step * 0.001; v += step) {
    ticks.push(Math.round(v * 100) / 100);
  }
  return ticks;
}

function EquityTooltip({ active, payload, isDd, usePct }: TooltipRenderProps<EquityPoint> & { isDd: boolean; usePct: boolean }) {
  if (!active || !payload?.length) return null;
  const p = payload[0].payload;
  return (
    <div className="dja-tip">
      <span>{p.trade ? `${p.trade.pair} · ${p.label}` : p.label}</span>
      <strong className={isDd && p.dd < 0 ? "dn-baja" : undefined}>{isDd ? (usePct ? pctStr(p.ddPct!) : pnlStr(p.dd)) : moneyStr(p.equity)}</strong>
      {p.trade && <span><b className={signo(resultTone(p.trade.result)).trim() || undefined}>{pnlStr(p.trade.pnl)}</b> en esta operación</span>}
      {!isDd && p.dd < 0 && <span>Desde el máximo: <b className="dn-baja">{pnlStr(p.dd)}</b></span>}
    </div>
  );
}

type EquityMode = "equity" | "drawdown";

/**
 * La evolución de la cuenta: dónde está ahora y cuánto ha cambiado, su máximo, su
 * mínimo y sus caídas, y la curva, que cambia entre capital y drawdown. Todo sale
 * de `series`: nada se estima.
 */
export function TjEquityCard({
  series,
  capital,
  drawdown,
}: {
  series: EquityPoint[];
  capital: number | null;
  drawdown: { abs: number; pct: number | null };
}) {
  const [mode, setMode] = useState<EquityMode>("equity");
  const base = capital ?? 0;
  const last = series[series.length - 1];
  const peakPt = series.reduce((a, p) => (p.equity > a.equity ? p : a), series[0]);
  const lowPt = series.reduce((a, p) => (p.equity < a.equity ? p : a), series[0]);
  const ops = series.length - 1;
  const cambio = last.equity - base;
  const cambioPct = capital ? (cambio / capital) * 100 : null;
  const cuando = (p: EquityPoint) => (p.trade ? `el ${p.label}` : "al empezar");
  const fmtV = capital != null ? moneyStr : pnlStr;

  const cifras: { id: string; label: string; value: string; tone?: Tone; nota: string }[] = [
    { id: "max", label: "Máximo", value: (capital != null ? moneyCorto : fmtV)(peakPt.equity), nota: cuando(peakPt) },
    { id: "min", label: "Mínimo", value: (capital != null ? moneyCorto : fmtV)(lowPt.equity), nota: cuando(lowPt) },
  ];
  // Sin capital, «Desde el máximo» y «Mayor caída» dirían lo mismo: queda una.
  if (capital != null) {
    cifras.push({
      id: "dd",
      label: "Desde el máximo",
      value: last.ddPct != null ? pctStr(last.ddPct) : pnlStr(last.dd),
      tone: toneOf(last.dd),
      nota: last.dd >= 0 ? "estás en máximos" : `${pnlStr(last.dd)} por debajo`,
    });
  }
  cifras.push({
    id: "peor",
    label: "Mayor caída",
    value: drawdown.pct != null ? pctStr(drawdown.pct) : pnlStr(drawdown.abs),
    tone: toneOf(drawdown.abs),
    nota: drawdown.abs < 0 ? (drawdown.pct != null ? `${pnlStr(drawdown.abs)} en el peor tramo` : "en el peor tramo") : "sin caídas por ahora",
  });

  return (
    <section className="dn-hoja">
      <header className="dn-hoja-cab">
        <div>
          <h2 className="dn-h2">{capital != null ? "Evolución del capital" : "Curva de P&L"}</h2>
          <p className="dn-sub">{ops} {ops === 1 ? "operación" : "operaciones"}, de la primera a la última</p>
        </div>
        <TjSegmented label="Vista del gráfico" value={mode} onChange={setMode}
          options={[
            { value: "equity", label: "Capital" },
            { value: "drawdown", label: "Drawdown" },
          ]} />
      </header>

      <div className="dja-cuenta">
        <div className="dja-cuenta-ahora">
          <span className="dn-rotulo">{capital != null ? "Tu capital hoy" : "P&L acumulado"}</span>
          <strong className="dn-numero">{fmtV(last.equity)}</strong>
          <span className="dn-detalle">
            <b className={signo(toneOf(cambio)).trim() || undefined}>
              {pnlStr(cambio)}{cambioPct != null && ` (${pctStr(cambioPct, true)})`}
            </b>
            {capital != null && ` desde los ${moneyStr(capital)} del inicio`}
          </span>
        </div>
        <dl className="dn-cifras">
          {cifras.map(f => (
            <div key={f.id}>
              <dt className="dn-rotulo">{f.label}</dt>
              <dd className={`dn-numero${signo(f.tone)}`}>{f.value}</dd>
              <dd className="dn-detalle">{f.nota}</dd>
            </div>
          ))}
        </dl>
      </div>

      <EquityChart series={series} base={base} mode={mode} />
    </section>
  );
}

function EquityChart({ series, base, mode }: { series: EquityPoint[]; base: number; mode: EquityMode }) {
  const isDd = mode === "drawdown";
  const usePct = isDd && series.every(p => p.ddPct != null);
  const key = isDd ? (usePct ? "ddPct" : "dd") : "equity";
  const values = series.map(p => (isDd ? (usePct ? p.ddPct! : p.dd) : p.equity));
  const ticks = niceTicks(Math.min(isDd ? 0 : base, ...values), Math.max(isDd ? 0 : base, ...values));
  // El capital va en el azul del Diario; la caída es pérdida, en coral.
  const color = isDd ? COLOR_GRAFICA.baja : COLOR_GRAFICA.linea;
  const fmt = (v: number) => `${v < 0 ? "−" : ""}${formatoES(Math.abs(v), { maximumFractionDigits: 1 })} ${usePct ? "%" : "$"}`;

  return (
    <div className="dja-grafica">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={series} margin={{ top: 12, right: 8, left: 0, bottom: 4 }}>
          <CartesianGrid stroke={COLOR_GRAFICA.rejilla} vertical={false} />
          <XAxis dataKey="label" axisLine={false} tickLine={false} tick={MARCA_EJE} tickMargin={12} minTickGap={36} />
          <YAxis
            axisLine={false} tickLine={false} width={66}
            domain={[ticks[0], ticks[ticks.length - 1]]} ticks={ticks} tick={MARCA_EJE} tickFormatter={fmt}
          />
          <Tooltip
            content={<EquityTooltip isDd={isDd} usePct={usePct} />}
            cursor={{ stroke: "#1d1b33", strokeOpacity: 0.35, strokeWidth: 1 }}
          />
          <ReferenceLine
            y={isDd ? 0 : base} stroke={COLOR_GRAFICA.base} strokeWidth={1}
            label={isDd ? undefined : { value: "Inicio", position: "insideBottomRight", fill: "#5d5a75", fontSize: 13, fontWeight: 700 }}
          />
          <Area
            type="linear" dataKey={key} stroke={color} strokeWidth={2.25} strokeLinejoin="round"
            baseValue={isDd ? 0 : "dataMin"} fill={color} fillOpacity={isDd ? 0.1 : 0}
            dot={false} activeDot={{ r: 5, fill: color, stroke: "#fff", strokeWidth: 2 }}
            isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
