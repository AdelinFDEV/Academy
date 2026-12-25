"use client";

import { useMemo, useState } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, ReferenceLine, CartesianGrid } from "recharts";
import { TjSegmented } from "./TjControls";
import DivergingBar, { signo } from "./TjDivergingBar";
import { COLOR_GRAFICA, MARCA_EJE, colorDe } from "./TjCharts";
import { factorStr, pctStr, pnlStr, toneOf } from "./tjFormat";
import { groupStats, periodKey, type Granularity, type GroupStats, type Trade, type TradeContext } from "./tjStats";

const OPTIONS: { value: Granularity; label: string }[] = [
  { value: "month", label: "Mensual" },
  { value: "quarter", label: "Trimestral" },
  { value: "year", label: "Anual" },
];

/** Cuántos periodos caben en el gráfico sin que las barras se vuelvan hilos. */
const VISIBLE: Record<Granularity, number> = { month: 12, quarter: 8, year: 10 };

interface Row extends GroupStats {
  returnPct: number | null;
}

interface BarTooltipProps {
  active?: boolean;
  payload?: { payload: Row }[];
}

function PeriodTooltip({ active, payload }: BarTooltipProps) {
  if (!active || !payload?.length) return null;
  const p = payload[0].payload;
  return (
    <div className="dja-tip">
      <span className="dja-cap">{p.label}</span>
      <strong className={signo(toneOf(p.pnl)).trim() || undefined}>{pnlStr(p.pnl)}</strong>
      <span>{p.count} op. · {Math.round(p.winRate)} % acierto</span>
    </div>
  );
}

/**
 * El rendimiento por meses, trimestres o años: el resumen en cifras, una barra por
 * periodo y su tabla (la misma `.dja-tabla` del desglose).
 */
export default function TjPeriodSummary({ trades, ctx }: { trades: Trade[]; ctx: Map<string, TradeContext> }) {
  const [granularity, setGranularity] = useState<Granularity>("month");

  const rows: Row[] = useMemo(() =>
    groupStats(trades, periodKey(granularity))
      .sort((a, b) => a.sort - b.sort)
      .map(g => {
        const start = ctx.get(g.trades[0].id)?.equityBefore;
        return { ...g, returnPct: start && start > 0 ? (g.pnl / start) * 100 : null };
      }),
  [trades, ctx, granularity]);

  const chart = rows.slice(-VISIBLE[granularity]);
  const green = rows.filter(r => r.pnl > 0).length;
  const best = rows.reduce<Row | null>((b, r) => (!b || r.pnl > b.pnl ? r : b), null);
  const worst = rows.reduce<Row | null>((w, r) => (!w || r.pnl < w.pnl ? r : w), null);
  const maxAbs = Math.max(...rows.map(r => Math.abs(r.pnl)), 1);
  const sinPerdidas = rows.every(r => r.pnl >= 0);
  const unit = granularity === "month" ? "meses" : granularity === "quarter" ? "trimestres" : "años";
  const total = rows.reduce((s, r) => s + r.pnl, 0);

  return (
    <section className="dn-hoja">
      <header className="dn-hoja-cab">
        <div>
          <h2 className="dn-h2">Rendimiento por periodo</h2>
          <p className="dn-sub">Cómo se reparte tu resultado en el tiempo</p>
        </div>
        <TjSegmented label="Periodo" value={granularity} onChange={setGranularity} options={OPTIONS} />
      </header>

      <dl className="dn-cifras dja-resumen">
        <div>
          <dt className="dn-rotulo dja-cap">{unit} en verde</dt>
          <dd className="dn-numero">{green} de {rows.length}</dd>
          <dd className="dn-detalle">{rows.length ? Math.round((green / rows.length) * 100) : 0} % de los {unit}</dd>
        </div>
        {best && best.pnl > 0 && (
          <div>
            <dt className="dn-rotulo">Mejor periodo</dt>
            <dd className="dn-numero dn-sube">{pnlStr(best.pnl)}</dd>
            <dd className="dn-detalle dja-cap">{best.label}</dd>
          </div>
        )}
        {worst && worst.pnl < 0 && (
          <div>
            <dt className="dn-rotulo">Peor periodo</dt>
            <dd className="dn-numero dn-baja">{pnlStr(worst.pnl)}</dd>
            <dd className="dn-detalle dja-cap">{worst.label}</dd>
          </div>
        )}
        <div>
          <dt className="dn-rotulo">Media por periodo</dt>
          <dd className={`dn-numero${signo(toneOf(total))}`}>{pnlStr(rows.length ? total / rows.length : 0)}</dd>
        </div>
      </dl>

      <div className="dja-grafica dja-grafica--barras">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chart} margin={{ top: 10, right: 6, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={COLOR_GRAFICA.rejilla} vertical={false} />
            <XAxis
              dataKey="label" axisLine={false} tickLine={false} interval={0} tickMargin={8}
              tick={MARCA_EJE}
              tickFormatter={(l: string) => (granularity === "month" ? l.slice(0, 3) : l)}
            />
            <YAxis axisLine={false} tickLine={false} width={62} tick={MARCA_EJE} tickFormatter={(v: number) => `${v < 0 ? "−" : ""}${Math.abs(Math.round(v))} $`} />
            <Tooltip content={<PeriodTooltip />} cursor={{ fill: COLOR_GRAFICA.rejilla, fillOpacity: 0.55 }} />
            <ReferenceLine y={0} stroke={COLOR_GRAFICA.base} />
            <Bar dataKey="pnl" isAnimationActive={false} radius={3} maxBarSize={40}>
              {chart.map(r => <Cell key={r.key} fill={colorDe(toneOf(r.pnl))} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <table className="dn-tabla dja-tabla">
        <thead>
          <tr>
            <th scope="col">Periodo</th>
            <th scope="col">Ops.</th>
            <th scope="col">Acierto</th>
            <th scope="col">P. factor</th>
            <th scope="col">Retorno</th>
            <th scope="col" className="dja-tabla-pnl">P&L</th>
          </tr>
        </thead>
        <tbody>
          {[...rows].reverse().map(r => (
            <tr key={r.key}>
              <th scope="row" className="dja-cap">{r.label}</th>
              <td data-et="Ops.">{r.count}</td>
              <td data-et="Acierto">{Math.round(r.winRate)} %</td>
              <td data-et="P. factor">{factorStr(r.profitFactor)}</td>
              <td className={signo(toneOf(r.returnPct ?? 0)).trim() || undefined} data-et="Retorno">{r.returnPct != null ? pctStr(r.returnPct) : "—"}</td>
              <td className="dja-tabla-pnl">
                <DivergingBar value={r.pnl} max={maxAbs} desdeCero={sinPerdidas} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
