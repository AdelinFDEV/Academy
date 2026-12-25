"use client";

import { useMemo, useState } from "react";
import { TjSegmented } from "./TjControls";
import DivergingBar, { signo } from "./TjDivergingBar";
import { factorStr, rStr, toneOf } from "./tjFormat";
import { BREAKDOWNS, groupStats, type BreakdownId, type Trade } from "./tjStats";

const OPTIONS = (Object.keys(BREAKDOWNS) as BreakdownId[]).map(id => ({ value: id, label: BREAKDOWNS[id].label }));

/** Días y franjas se leen en su orden natural; el resto, del que más aporta al que más resta. */
const NATURAL_ORDER: BreakdownId[] = ["weekday", "hour"];

/**
 * El desglose por par, estrategia, dirección, día y hora: una tabla con la barra
 * del resultado. En el móvil, cada grupo pasa a ser un bloque con sus datos
 * rotulados (diario-analisis.css, `.dja-tabla`): no se esconde ninguna columna.
 */
export default function TjBreakdown({ trades }: { trades: Trade[] }) {
  const [by, setBy] = useState<BreakdownId>("pair");

  const rows = useMemo(() => {
    const groups = groupStats(trades, BREAKDOWNS[by].keyOf);
    return NATURAL_ORDER.includes(by) ? groups.sort((a, b) => a.sort - b.sort) : groups.sort((a, b) => b.pnl - a.pnl);
  }, [trades, by]);

  const maxAbs = Math.max(...rows.map(r => Math.abs(r.pnl)), 1);
  const sinPerdidas = rows.every(r => r.pnl >= 0);

  return (
    <section className="dn-hoja">
      <header className="dn-hoja-cab">
        <div>
          <h2 className="dn-h2">¿Dónde ganas y dónde pierdes?</h2>
          <p className="dn-sub">
            {by === "hour" ? "Franjas de cuatro horas en tu hora local" : `Tu resultado repartido por ${BREAKDOWNS[by].label.toLowerCase()}`}
          </p>
        </div>
        <TjSegmented label="Agrupar por" value={by} onChange={setBy} options={OPTIONS} />
      </header>

      <table className="dn-tabla dja-tabla">
        <thead>
          <tr>
            <th scope="col">{BREAKDOWNS[by].label}</th>
            <th scope="col">Ops.</th>
            <th scope="col">Acierto</th>
            <th scope="col">P. factor</th>
            <th scope="col">Esperanza</th>
            <th scope="col" className="dja-tabla-pnl">P&L</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(r => (
            <tr key={r.key}>
              <th scope="row" className="dja-cap">{r.label}</th>
              <td data-et="Ops.">{r.count}</td>
              <td data-et="Acierto">{Math.round(r.winRate)} %</td>
              <td data-et="P. factor">{factorStr(r.profitFactor)}</td>
              <td className={signo(toneOf(r.expectancyR ?? 0)).trim() || undefined} data-et="Esperanza">
                {r.expectancyR != null ? rStr(r.expectancyR) : "—"}
              </td>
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
