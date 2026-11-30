"use client";

import { motion } from "framer-motion";
import { Divide, Flame, Scale, Sigma, ThumbsDown, Trophy, TrendingDown, Zap, type LucideIcon } from "lucide-react";
import { TjInfo } from "./TjControls";
import { factorStr, pctStr, pnlStr, rStr, toneOf, type Tone } from "./tjFormat";
import type { Stats, Trade } from "./tjStats";

interface Props {
  stats: Stats;
  drawdown: { abs: number; pct: number | null };
  /** Para la tira de las últimas operaciones. */
  trades: Trade[];
}

/** Anillo de acierto: la parte ganadora en verde, la perdedora en rojo y el BE en cielo. */
function WinRing({ stats }: { stats: Stats }) {
  const R = 52;
  const C = 2 * Math.PI * R;
  const total = stats.count || 1;
  const parts: { tone: Tone; n: number }[] = [
    { tone: "win", n: stats.wins },
    { tone: "loss", n: stats.losses },
    { tone: "be", n: stats.bes },
  ];
  let offset = 0;
  return (
    <div className="djs-anillo">
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <circle cx="60" cy="60" r={R} className="djs-anillo-pista" />
        {parts.map((p, i) => {
          const len = (p.n / total) * C;
          // Un hueco de 3 entre tramos; con un solo tramo, el anillo se cierra entero.
          const dash = p.n === stats.count ? C : Math.max(len - 3, 0.5);
          const el = p.n ? (
            <motion.circle
              key={p.tone} cx="60" cy="60" r={R}
              className={`djs-anillo-arco tone-${p.tone}`}
              strokeDashoffset={-offset}
              initial={{ strokeDasharray: `0 ${C}` }}
              animate={{ strokeDasharray: `${dash} ${C}` }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.15 + i * 0.12 }}
            />
          ) : null;
          offset += len;
          return el;
        })}
      </svg>
      <span className="djs-anillo-valor">
        <strong className="dj-cifra">{Math.round(stats.winRate)}<span> %</span></strong>
        <small className="dj-nota">de acierto</small>
      </span>
    </div>
  );
}


/** Dónde cae un valor en su escala, de 0 a 100, sin salirse. */
const enEscala = (v: number, min: number, max: number) => Math.max(0, Math.min(100, ((v - min) / (max - min)) * 100));

interface Metrica {
  id: string;
  label: string;
  icon: LucideIcon;
  hint: string;
  value: string;
  sub: string;
  tone: Tone;
  conSigno?: boolean;
  /** El sello de nota, en una o dos palabras, sacado de los números, y su
   *  color (no siempre el de la cifra: una caída «controlada» es buena nota). */
  sello: string | null;
  selloTono?: Tone;
  /** Posición en el termómetro (0-100) y sus dos extremos rotulados. */
  marca: number | null;
  extremos: [string, string];
}

/**
 * Tarjeta bajo el calendario: tus operaciones (anillo de acierto y recuento),
 * y la calidad de tu sistema (cuatro métricas con termómetro y sello).
 * El balance vive en la cabecera.
 *
 * Rehecha de cero el 30-11-2026 (pedido por el admin: «mucha más
 * personalidad»). Todo sale de `stats` y del drawdown: los sellos y los
 * termómetros son lecturas de esos números, no datos nuevos.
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
      icon: Scale,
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
      icon: Sigma,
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
      icon: TrendingDown,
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
      icon: Divide,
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

  const streak = stats.currentStreak;
  const counts = [
    { tone: "win", label: "Ganadas", n: stats.wins },
    { tone: "loss", label: "Perdidas", n: stats.losses },
    { tone: "be", label: "Breakeven", n: stats.bes },
  ] as const;

  return (
    <section className="dj-hoja djs" aria-label="Tu cuenta">
      <div className="djs-zona djs-ops">
        <header className="djs-cab">
          <div>
            <span className="dj-etq">{stats.count} {stats.count === 1 ? "operación" : "operaciones"} en total</span>
            <h3>Tus operaciones</h3>
          </div>
          {streak.tone && streak.count >= 2 && (
            <span
              className={`djs-racha tone-${streak.tone}`}
              title={`Racha de ${streak.count} ${streak.tone === "win" ? "ganadas" : "perdidas"} seguidas`}
            >
              <Flame size={16} strokeWidth={2.6} aria-hidden="true" />
              <b>{streak.count}</b>
              <small>{streak.tone === "win" ? "ganadas seguidas" : "perdidas seguidas"}</small>
            </span>
          )}
        </header>
        <div className="djs-ops-cuerpo">
          {/* El anillo con sus récords al lado (30-11-2026: «se ve vacío»):
              la mejor y la peor operación, y la mejor racha. */}
          <div className="djs-ops-centro">
            <WinRing stats={stats} />
            <ul className="djs-records">
              <li className="djs-record djs-record--mejor">
                <span className="djs-record-ic" aria-hidden="true"><Trophy size={14} strokeWidth={2.6} /></span>
                <span className="djs-record-txt">
                  <small>Mejor operación</small>
                  <b className="tone-win">{stats.best != null && stats.best > 0 ? pnlStr(stats.best) : "—"}</b>
                </span>
              </li>
              <li className="djs-record djs-record--peor">
                <span className="djs-record-ic" aria-hidden="true"><ThumbsDown size={14} strokeWidth={2.6} /></span>
                <span className="djs-record-txt">
                  <small>Peor operación</small>
                  <b className="tone-loss">{stats.worst != null && stats.worst < 0 ? pnlStr(stats.worst) : "—"}</b>
                </span>
              </li>
              <li className="djs-record djs-record--racha">
                <span className="djs-record-ic" aria-hidden="true"><Zap size={14} strokeWidth={2.6} /></span>
                <span className="djs-record-txt">
                  <small>Mejor racha</small>
                  <b>{stats.bestWinStreak > 0 ? `${stats.bestWinStreak} ${stats.bestWinStreak === 1 ? "ganada" : "ganadas"}` : "—"}</b>
                </span>
              </li>
            </ul>
          </div>

          {/* Las últimas operaciones, en fila: la de la derecha es la última. */}
          {ultimas.length > 1 && (
            <div className="djs-ultimas">
              <span className="djs-ultimas-cab">
                <span className="dj-etq">Tus últimas {ultimas.length}</span>
              </span>
              <ol className="djs-ultimas-tira" aria-label={`Resultado de tus últimas ${ultimas.length} operaciones`}>
                {ultimas.map((t, i) => (
                  <li
                    key={t.id}
                    className={`djs-ultima tone-${toneOf(t.pnl)}${i === ultimas.length - 1 ? " is-ultima" : ""}`}
                    title={`${t.pair} · ${pnlStr(t.pnl)}`}
                  >
                    <span className="sr-only">{t.pair}: {pnlStr(t.pnl)}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          <ul className="djs-cuentas">
            {counts.map(c => (
              <li key={c.tone} className={`djs-cuenta tone-${c.tone}`}>
                <span className="djs-cuenta-cab">
                  <strong className="dj-cifra">{c.n}</strong>
                  <span>{c.label}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="djs-zona djs-calidad">
        <header className="djs-cab">
          <div>
            <span className="dj-etq">Las cuatro cifras que importan</span>
            <h3>Calidad de tu sistema</h3>
          </div>
          <span className="dj-nota">lo que dicen tus números</span>
        </header>
        <dl className="djs-metricas">
          {metrics.map(m => (
            <div key={m.id} className={`djs-metrica djs-metrica--${m.id}`}>
              {m.sello && <span className={`djs-sello is-${m.selloTono ?? m.tone}`} aria-hidden="true">{m.sello}</span>}
              <dt>
                <span className="djs-metrica-ic" aria-hidden="true"><m.icon size={15} strokeWidth={2.5} /></span>
                <span className="djs-metrica-nombre">{m.label}</span> <TjInfo label={m.label}>{m.hint}</TjInfo>
              </dt>
              {/* Verde y rojo solo en cifras con signo (esperanza y caída); el profit
                  factor y el ratio no lo tienen: su lectura va en el sello y abajo. */}
              <dd className={`dj-cifra djs-metrica-valor${m.conSigno ? ` tone-${m.tone}` : ""}`}>{m.value}</dd>
              {m.marca != null && (
                <dd className="djs-termo" aria-hidden="true">
                  <span className="djs-termo-pista"><i style={{ left: `${m.marca}%` }} /></span>
                  <span className="djs-termo-extremos"><small>{m.extremos[0]}</small><small>{m.extremos[1]}</small></span>
                </dd>
              )}
              <dd className="djs-metrica-sub">{m.sub}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
