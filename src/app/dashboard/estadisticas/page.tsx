import type { Metadata } from "next";
import { formatoES } from "@/lib/formato";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import Tecla from "@/components/cuaderno/Tecla";
import "./estadisticas.css";

export const metadata: Metadata = {
  title: "Mis Estadísticas",
  description: "Analiza tu rendimiento como trader con datos reales de tu diario.",
};

type TradeResult = "win" | "loss" | "breakeven";

interface Trade {
  id: string;
  pair: string;
  direction: "long" | "short";
  pnl: number;
  result: TradeResult;
  date: string;
}

function pct(n: number, total: number) {
  return total === 0 ? 0 : Math.round((n / total) * 100);
}

/** Las estadísticas del Diario del admin: solo él entra (a los demás los manda al panel). */
export default async function EstadisticasPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  const role = profile?.role ?? "free";
  if (role !== "admin") redirect("/dashboard");

  const { data: trades } = await supabase
    .from("trades")
    .select("id, pair, direction, pnl, result, date")
    .eq("user_id", user.id)
    .order("date", { ascending: true })
    .order("created_at", { ascending: true });

  const all: Trade[] = trades ?? [];
  const total = all.length;
  const wins = all.filter((t) => t.result === "win").length;
  const losses = all.filter((t) => t.result === "loss").length;
  const breakevens = all.filter((t) => t.result === "breakeven").length;
  const winRate = pct(wins, total);
  const totalPnl = all.reduce((sum, t) => sum + (t.pnl ?? 0), 0);
  const bestTrade = total > 0 ? all.reduce((best, t) => t.pnl > best.pnl ? t : best, all[0]) : null;
  const worstTrade = total > 0 ? all.reduce((worst, t) => t.pnl < worst.pnl ? t : worst, all[0]) : null;
  const avgPnl = total > 0 ? totalPnl / total : 0;

  // La racha de wins más larga
  let maxStreak = 0, curStreak = 0;
  for (const t of all) {
    if (t.result === "win") { curStreak++; maxStreak = Math.max(maxStreak, curStreak); }
    else curStreak = 0;
  }

  // Desglose por par
  const pairMap: Record<string, { count: number; pnl: number }> = {};
  for (const t of all) {
    if (!pairMap[t.pair]) pairMap[t.pair] = { count: 0, pnl: 0 };
    pairMap[t.pair].count++;
    pairMap[t.pair].pnl += t.pnl ?? 0;
  }
  const pairStats = Object.entries(pairMap)
    .sort((a, b) => b[1].count - a[1].count)
    .slice(0, 8);

  // Long vs Short
  const longs = all.filter((t) => t.direction === "long").length;
  const shorts = all.filter((t) => t.direction === "short").length;

  const fmtPnl = (n: number) =>
    `${n >= 0 ? "+" : ""}${formatoES(n, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

  const signo = (n: number) => (n > 0 ? "dn-sube" : n < 0 ? "dn-baja" : "");

  const repartos = [
    { titulo: "Resultado", partes: [
      { nombre: "Ganadas", n: wins, tono: "es-gana" },
      { nombre: "Perdidas", n: losses, tono: "es-pierde" },
      { nombre: "Break even", n: breakevens, tono: "es-neutro" },
    ] },
    { titulo: "Dirección", partes: [
      { nombre: "Long", n: longs, tono: "es-long" },
      { nombre: "Short", n: shorts, tono: "es-short" },
    ] },
  ];

  return (
    <main className="pb-main dn" style={{ "--dn-c": "#5642d6" } as React.CSSProperties}>
      <section className="pb-franja pb-franja--tinta pb-franja--hero">
        <div className="pb-in">
          <ol className="pb-migas">
            <li><Link href="/dashboard">Mi panel</Link></li>
            <li aria-current="page">Mis estadísticas</li>
          </ol>
          <header className="dn-cab">
            <div>
              <h1 className="dn-h1">Mis <span className="pb-color">estadísticas</span></h1>
              <p className="dn-sub">
                {total === 0
                  ? "Aún no tienes operaciones registradas."
                  : `${total === 1 ? "Basado en la única operación" : `Basado en las ${total} operaciones`} de tu Diario de Trading.`}
              </p>
            </div>
            <Tecla href="/dashboard/trading" color="amarillo">Abrir el Diario</Tecla>
          </header>
          {total > 0 && (
            <dl className="dn-cifras es-cifras">
              <div><dt className="dn-rotulo">PnL total</dt><dd className={`dn-numero ${signo(totalPnl)}`}>{fmtPnl(totalPnl)}</dd></div>
              <div><dt className="dn-rotulo">Operaciones</dt><dd className="dn-numero">{total}</dd></div>
              <div><dt className="dn-rotulo">Acierto</dt><dd className="dn-numero">{winRate} %</dd></div>
              <div><dt className="dn-rotulo">Mejor racha ganadora</dt><dd className="dn-numero">{maxStreak}</dd></div>
            </dl>
          )}
        </div>
      </section>

      {total > 0 && (
        <section className="pb-franja pb-franja--lila">
          <div className="pb-in dn-rejilla es-rejilla">
            <div className="dn-hoja">
              {repartos.map((r) => (
                <div key={r.titulo} className="es-bloque">
                  <h2 className="dn-h3">{r.titulo}</h2>
                  <div className="es-reparto" role="img" aria-label={r.partes.map((p) => `${p.nombre}: ${p.n}`).join(", ")}>
                    {r.partes.map((p) => <i key={p.nombre} className={p.tono} style={{ width: `${pct(p.n, total)}%` }} />)}
                  </div>
                  <p className="es-leyenda">
                    {r.partes.map((p) => <span key={p.nombre}><i className={p.tono} />{p.nombre} <b>{p.n}</b></span>)}
                  </p>
                </div>
              ))}
              <ul className="dn-filas">
                {bestTrade && <li className="dn-fila"><b className="dn-crece">Mejor operación</b><span>{bestTrade.pair}</span><b className={signo(bestTrade.pnl)}>{fmtPnl(bestTrade.pnl)}</b></li>}
                {worstTrade && <li className="dn-fila"><b className="dn-crece">Peor operación</b><span>{worstTrade.pair}</span><b className={signo(worstTrade.pnl)}>{fmtPnl(worstTrade.pnl)}</b></li>}
                <li className="dn-fila"><b className="dn-crece">PnL medio por operación</b><b className={signo(avgPnl)}>{fmtPnl(avgPnl)}</b></li>
              </ul>
            </div>

            <div className="dn-hoja">
              <h2 className="dn-h3 es-titulo">Por par</h2>
              <ul className="dn-filas">
                {pairStats.map(([pair, st]) => (
                  <li key={pair} className="dn-fila">
                    <b className="dn-crece">{pair}</b>
                    <span className="pb-suave">{st.count} op.</span>
                    <b className={`es-pnl ${signo(st.pnl)}`}>{fmtPnl(st.pnl)}</b>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
