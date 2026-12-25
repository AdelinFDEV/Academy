"use client";

import { TjInfo } from "./TjControls";
import { factorStr, pctStr, pnlStr, rStr, toneOf, type Tone } from "./tjFormat";
import type { Stats, Trade } from "./tjStats";

interface Props {
  stats: Stats;
  drawdown: { abs: number; pct: number | null };
  /** Para la tira de las últimas operaciones. */
  trades: Trade[];
}

/** Dónde cae un valor en su escala, de 0 a 100, sin salirse. */
const enEscala = (v: number, min: number, max: number) => Math.max(0, Math.min(100, ((v - min) / (max - min)) * 100));

interface Metrica {
  id: string;
  label: string;
  hint: string;
  value: string;
  sub: string;
  tone: Tone;
  conSigno?: boolean;
  /** La lectura en una o dos palabras, sacada de los números, y su color
   *  (no siempre el de la cifra: una caída «controlada» es buena nota). */
  sello: string | null;
  selloTono?: Tone;
  /** Posición en la escala (0-100) y sus dos extremos rotulados. */
  marca: number | null;
  extremos: [string, string];
}

const SIGNO: Record<Tone, string> = { win: "dn-sube", loss: "dn-baja", be: "" };
const CHIP: Record<Tone, string> = { win: " dn-chip--sube", loss: " dn-chip--baja", be: "" };

/**
 * Bajo el calendario, en dos columnas: tus operaciones (acierto, recuento, las
 * últimas y los récords) y la calidad de tu sistema (cuatro métricas con su
 * escala y su lectura). Todo sale de `stats` y del drawdown.
 */
export default function TjSummary({ stats, drawdown, trades }: Props) {
  // Las últimas 8 (como mucho), de la más antigua a la más reciente (la de la derecha es
  // la última). Por fecha y, el mismo día, por cuándo se apuntó.
  const ultimas = [...trades]
    .sort((a, b) => (a.date === b.date ? a.created_at.localeCompare(b.created_at) : a.date.localeCompare(b.date)))
    .slice(-8);
  const pf = stats.profitFactor;
  const ex = stats.expectancyR;
  const pay = stats.payoff;

  const metrics: Metrica[] = [
    {
      id: "pf",
      label: "Profit factor",
      hint: "Lo que ganan tus operaciones buenas dividido entre lo que pierden las malas. Por encima de 1,5 es un sistema sólido.",
      // Sin pérdidas el factor es infinito: se dice con palabras, no con «∞».
      value: pf === Infinity ? "Sin pérdidas" : factorStr(pf),
      sub: pf == null ? "Aún sin resultados" : pf === Infinity ? "Ninguna perdedora aún" : pf >= 1.5 ? "Ganas bastante más de lo que pierdes" : pf >= 1 ? "Ganas algo más de lo que pierdes" : "Pierdes más de lo que ganas",
      tone: pf == null ? "be" : pf >= 1.5 ? "win" : pf >= 1 ? "be" : "loss",
      sello: pf == null ? null : pf >= 1.5 ? "Sólido" : pf >= 1 ? "Justo" : "Flojo",
      marca: pf == null ? null : pf === Infinity ? 100 : enEscala(pf, 0, 3),
      extremos: ["0", "3+"],
    },
    {
      id: "esperanza",
      label: "Esperanza",
      hint: "Lo que deja de media cada operación, medido en R (unidades de riesgo). Es la cifra que dice si tu método tiene ventaja.",
      value: ex != null ? rStr(ex) : "—",
      sub: `${pnlStr(stats.avgPnl)} de media por operación`,
      tone: toneOf(ex ?? 0),
      conSigno: true,
      sello: ex == null ? null : ex > 0 ? "Con ventaja" : ex < 0 ? "Sin ventaja" : "Neutra",
      marca: ex == null ? null : enEscala(ex, -1, 1),
      extremos: ["−1R", "+1R"],
    },
    {
      id: "drawdown",
      label: "Drawdown máx.",
      hint: "La mayor caída desde un máximo de capital hasta el mínimo siguiente. Mide cuánto dolor aguanta tu cuenta.",
      value: drawdown.abs === 0 ? "0 %" : drawdown.pct != null ? pctStr(drawdown.pct) : pnlStr(drawdown.abs),
      sub: drawdown.abs === 0 ? "Sin caídas por ahora" : drawdown.pct != null ? `${pnlStr(drawdown.abs)} desde el máximo` : "Desde el máximo",
      tone: drawdown.abs < 0 ? "loss" : "be",
      conSigno: true,
      sello: drawdown.abs === 0 ? "Intacta"
        : drawdown.pct == null ? null
        : drawdown.pct > -10 ? "Controlado" : drawdown.pct > -25 ? "Cuidado" : "Profundo",
      selloTono: drawdown.abs === 0 || (drawdown.pct != null && drawdown.pct > -10) ? "win" : drawdown.pct != null && drawdown.pct > -25 ? "be" : "loss",
      // Aquí lo bueno es poca caída: el termómetro mide cuánto has caído, de 0 a 30 %.
      marca: drawdown.abs === 0 ? 0 : drawdown.pct != null ? enEscala(-drawdown.pct, 0, 30) : null,
      extremos: ["0 %", "−30 %"],
    },
    {
      id: "payoff",
      label: "Ganancia / pérdida",
      hint: "Cuántas veces cabe tu pérdida media en tu ganancia media. Con un ratio alto puedes acertar menos de la mitad y ganar.",
      value: pay != null ? `${pay.toFixed(2).replace(".", ",")}×` : "—",
      sub: pay != null
        ? `${pnlStr(stats.avgWin)} de media al ganar, ${pnlStr(stats.avgLoss)} al perder`
        : !stats.losses ? "Aún sin perdidas" : "Aún sin ganadas",
      tone: pay == null ? "be" : pay >= 1 ? "win" : "loss",
      sello: pay == null ? null : pay >= 2 ? "Excelente" : pay >= 1 ? "Bueno" : "Bajo",
      marca: pay == null ? null : enEscala(pay, 0, 4),
      extremos: ["0×", "4×"],
    },
  ];

  const racha = stats.currentStreak;
  const cuentas = [
    { tone: "win", label: stats.wins === 1 ? "Ganada" : "Ganadas", n: stats.wins },
    { tone: "be", label: "Breakeven", n: stats.bes },
    { tone: "loss", label: stats.losses === 1 ? "Perdida" : "Perdidas", n: stats.losses },
  ] as const;
  const records: { rotulo: string; valor: string; tono: Tone }[] = [
    { rotulo: "Mejor operación", valor: stats.best != null && stats.best > 0 ? pnlStr(stats.best) : "—", tono: stats.best != null && stats.best > 0 ? "win" : "be" },
    { rotulo: "Peor operación", valor: stats.worst != null && stats.worst < 0 ? pnlStr(stats.worst) : "—", tono: stats.worst != null && stats.worst < 0 ? "loss" : "be" },
    { rotulo: "Mejor racha", valor: stats.bestWinStreak > 0 ? `${stats.bestWinStreak} ${stats.bestWinStreak === 1 ? "ganada" : "ganadas"}` : "—", tono: "be" },
  ];
  if (racha.tone && racha.count >= 2) {
    records.push({ rotulo: "Racha de ahora", valor: `${racha.count} ${racha.tone === "win" ? "ganadas" : "perdidas"} seguidas`, tono: racha.tone });
  }

  return (
    <section className="djs" aria-label="Tu cuenta">
      <div>
        <h2 className="dn-h2">Tus operaciones</h2>
        <p className="djs-acierto">
          {stats.count ? (
            <>
              <strong className="dn-numero dn-numero--grande">{Math.round(stats.winRate)} %</strong>
              <span className="pb-suave">de acierto en {stats.count} {stats.count === 1 ? "operación" : "operaciones"}</span>
            </>
          ) : <span className="pb-suave">Aquí verás tu acierto en cuanto apuntes la primera.</span>}
        </p>
        <span className="djs-reparto" aria-hidden="true">
          {cuentas.map(c => (c.n ? <i key={c.tone} className={`is-${c.tone}`} style={{ flexGrow: c.n }} /> : null))}
        </span>
        <ul className="djs-cuentas">
          {cuentas.map(c => <li key={c.tone}><i className={`is-${c.tone}`} aria-hidden="true" /><b>{c.n}</b> {c.label.toLowerCase()}</li>)}
        </ul>

        <dl className="dn-filas djs-records">
          {ultimas.length > 1 && (
            <div className="dn-fila">
              <dt className="dn-crece">Tus últimas {ultimas.length}</dt>
              <dd>
                {/* La de la derecha es la última. */}
                <ol className="djs-ultimas" aria-label={`Resultado de tus últimas ${ultimas.length} operaciones`}>
                  {ultimas.map(t => (
                    <li key={t.id} className={`is-${toneOf(t.pnl)}`} title={`${t.pair}: ${pnlStr(t.pnl)}`}>
                      <span className="sr-only">{t.pair}: {pnlStr(t.pnl)}</span>
                    </li>
                  ))}
                </ol>
              </dd>
            </div>
          )}
          {records.map(r => (
            <div key={r.rotulo} className="dn-fila">
              <dt className="dn-crece">{r.rotulo}</dt>
              <dd className={SIGNO[r.tono]}><b>{r.valor}</b></dd>
            </div>
          ))}
        </dl>
      </div>

      <div>
        <h2 className="dn-h2">Calidad de tu sistema</h2>
        <dl className="dn-filas djs-metricas">
          {metrics.map(m => (
            <div key={m.id} className="djs-metrica">
              <dt>{m.label} <TjInfo label={m.label}>{m.hint}</TjInfo></dt>
              {/* Verde y coral solo en cifras con signo (esperanza y caída); la
                  lectura del profit factor y del ratio va en su etiqueta. */}
              <dd className={`dn-numero${m.conSigno ? ` ${SIGNO[m.tone]}` : ""}`}>{m.value}</dd>
              <dd className="djs-lectura">
                <span>{m.sub}</span>
                {m.sello && <span className={`dn-chip${CHIP[m.selloTono ?? m.tone]}`}>{m.sello}</span>}
              </dd>
              {m.marca != null && (
                <dd className="djs-escala" aria-hidden="true">
                  <small>{m.extremos[0]}</small>
                  <span><i style={{ left: `${m.marca}%` }} /></span>
                  <small>{m.extremos[1]}</small>
                </dd>
              )}
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
