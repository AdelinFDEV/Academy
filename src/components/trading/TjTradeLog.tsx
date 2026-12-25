"use client";

import { useMemo, useState } from "react";
import { Pencil, Trash2, Download, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import Tecla from "@/components/cuaderno/Tecla";
import { sonar } from "@/lib/sonidos";
import { useSonidoVentana } from "./useSonidoVentana";
import { TjSelect } from "./TjControls";
import { dateTime, moneyStr, pctStr, pnlStr, rStr, ratioStr } from "./tjFormat";
import { RISK_LIMIT_PCT, computeStats, rOf, type Trade, type TradeContext, type TradeResult } from "./tjStats";
import { animoInfo, fechaKey, type DiasMap } from "./tjDias";
import { TjCapturasVista } from "./TjCapturas";

/** Operaciones por página (30-11-2026, pedido por el admin). */
const PAGE = 5;

type SortId = "recent" | "oldest" | "pnl-desc" | "pnl-asc" | "r-desc";

const SORTS: { value: SortId; label: string }[] = [
  { value: "recent", label: "Más recientes" },
  { value: "oldest", label: "Más antiguas" },
  { value: "pnl-desc", label: "Mayor P&L" },
  { value: "pnl-asc", label: "Menor P&L" },
  { value: "r-desc", label: "Mayor R" },
];

const RESULT_LABEL = { win: "Ganada", loss: "Perdida", breakeven: "Breakeven" } as const;

function sortTrades(trades: Trade[], sort: SortId): Trade[] {
  const list = [...trades];
  if (sort === "recent") return list.reverse();
  if (sort === "pnl-desc") return list.sort((a, b) => b.pnl - a.pnl);
  if (sort === "pnl-asc") return list.sort((a, b) => a.pnl - b.pnl);
  if (sort === "r-desc") return list.sort((a, b) => (rOf(b) ?? -Infinity) - (rOf(a) ?? -Infinity));
  return list;
}

/** Lo que el plan daba para ese resultado: el objetivo si gana, −riesgo si pierde. */
const plannedPnl = (t: Trade) => (t.result === "win" ? t.expected_gain : t.result === "loss" ? -t.risk_amount : 0);

/** Cómo se ejecutó frente al plan. Solo tiene sentido si hay P&L real apuntado. */
function executionText(t: Trade): string | null {
  if (t.real_pnl == null) return null;
  if (t.pnl > 0 && t.expected_gain > 0) return `${Math.round((t.pnl / t.expected_gain) * 100)} % del objetivo`;
  if (t.pnl < 0 && t.risk_amount > 0) return `${(-t.pnl / t.risk_amount).toFixed(2).replace(".", ",")} × el riesgo`;
  return "cerrada en breakeven";
}

/** Excel ejecuta como fórmula cualquier celda que empiece por = + - @. */
const safeText = (s: string) => (/^[=+\-@]/.test(s) ? `'${s}` : s);

/**
 * Descarga las operaciones en CSV. La columna «Notas» es la nota del DÍA (la
 * de «Tu cabeza», 30-11-2026); si no hay, la que se apuntaba antes en cada
 * operación.
 */
function exportCsv(trades: Trade[], ctx: Map<string, TradeContext>, dias: DiasMap) {
  const n = (v: number | null | undefined) => (v == null ? "" : v.toFixed(2).replace(".", ","));
  const pad = (v: number) => String(v).padStart(2, "0");
  const localDate = (iso: string) => {
    const d = new Date(iso);
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  };
  const rows = [
    ["Fecha", "Par", "Dirección", "Riesgo", "Objetivo", "P&L", "P&L real", "Resultado", "R", "Riesgo % cuenta", "Estrategia", "Notas"],
    ...trades.map(t => [
      localDate(t.date), safeText(t.pair), t.direction, n(t.risk_amount), n(t.expected_gain), n(t.pnl), n(t.real_pnl),
      RESULT_LABEL[t.result], n(rOf(t)), n(ctx.get(t.id)?.riskPct), safeText(t.strategy ?? ""), safeText(dias[fechaKey(new Date(t.date))]?.nota ?? t.notes ?? ""),
    ]),
  ];
  // Punto y coma y coma decimal: es lo que Excel en español abre en columnas sin preguntar.
  const csv = "﻿" + rows.map(r => r.map(c => (/[";\r\n]/.test(c) ? `"${c.replace(/"/g, '""')}"` : c)).join(";")).join("\r\n");
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = `diario-trading-${localDate(new Date().toISOString()).slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

const RECENT = 5;

const signo = (n: number | null) => (n == null || n === 0 ? "" : n > 0 ? "dn-sube" : "dn-baja");
const diaDe = (iso: string) => new Date(iso).toLocaleDateString("es-ES", { day: "numeric", month: "short" });
const horaDe = (iso: string) => new Date(iso).toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" });
const direccionDe = (t: Trade) => (t.direction === "long" ? "Long" : "Short");

/** «Últimas operaciones» del Resumen: cada fila lleva a la lista entera; al pie, su balance. */
export function TjRecentTrades({ trades, onSeeAll }: { trades: Trade[]; onSeeAll: () => void }) {
  const recent = trades.slice(-RECENT).reverse();
  const recentPnl = recent.reduce((s, t) => s + t.pnl, 0);
  const recentWins = recent.filter(t => t.result === "win").length;
  return (
    <section className="dn-hoja djo-ultimas">
      <header className="dn-hoja-cab">
        <h3 className="dn-h2">Últimas operaciones</h3>
        <button type="button" className="pb-enlace djo-enlace" onClick={() => { sonar("pestana"); onSeeAll(); }}>
          {trades.length > 1 ? `Ver las ${trades.length}` : "Ver la lista"}
        </button>
      </header>
      <ul className="dn-filas">
        {recent.map(t => {
          const r = rOf(t);
          return (
            <li key={t.id}>
              <button type="button" className="dn-fila djo-ultima" onClick={() => { sonar("pestana"); onSeeAll(); }}>
                <span className="dn-crece">
                  <b>{t.pair}</b> <span className="djo-dir">{direccionDe(t)}</span>
                  <span className="dn-detalle">{diaDe(t.date)}, {horaDe(t.date)}</span>
                </span>
                <span className="djo-cifras">
                  <b className={signo(t.pnl)}>{pnlStr(t.pnl)}</b>
                  <span className="dn-detalle">{r != null ? rStr(r) : "—"}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <footer className="djo-ultimas-pie">
        <span>{recentWins} de {recent.length} {recent.length === 1 ? "ganada" : "ganadas"}</span>
        <strong className={signo(recentPnl)}>{pnlStr(recentPnl)}</strong>
      </footer>
    </section>
  );
}

type ResultFilter = "all" | TradeResult;

const RESULT_FILTERS: { value: ResultFilter; label: string }[] = [
  { value: "all", label: "Todas" },
  { value: "win", label: "Ganadas" },
  { value: "loss", label: "Perdidas" },
  { value: "breakeven", label: "Breakeven" },
];

interface Props {
  trades: Trade[];
  ctx: Map<string, TradeContext>;
  /** Ánimo de cada día: su emoji va en la cabecera de cada día de la lista. */
  dias: DiasMap;
  onEdit: (t: Trade) => void;
  onDelete: (id: string) => Promise<void>;
  /** La barra de filtros: va dentro de la sección, arriba (30-11-2026). */
  filtros?: React.ReactNode;
}

/**
 * El registro completo: el balance de lo que se ve, los filtros, el resultado,
 * ordenar y exportar, y la lista de 5 en 5 (pedido por el admin el 30-11-2026:
 * sin buscador, que ya se filtra por par y estrategia, y sin agrupar por días).
 * Cada fila se despliega con el plan, la ejecución, el capital de antes, la nota
 * del día y las capturas. En el móvil, editar y borrar van en ese detalle.
 */
export default function TjTradeLog({ trades, ctx, dias, onEdit, onDelete, filtros }: Props) {
  const [sort, setSort] = useState<SortId>("recent");
  const [result, setResult] = useState<ResultFilter>("all");
  const [paginaElegida, setPagina] = useState(1);
  const [open, setOpen] = useState<string | null>(null);
  const [confirming, setConfirming] = useState<string | null>(null);
  const [deleting, setDeleting] = useState<string | null>(null);
  const [error, setError] = useState("");
  useSonidoVentana(open != null);

  const list = useMemo(() => sortTrades(trades.filter(t => result === "all" || t.result === result), sort), [trades, sort, result]);

  const stats = useMemo(() => computeStats(list), [list]);
  // De 5 en 5 con paginación (30-11-2026). Si al filtrar hay menos páginas,
  // se queda en la última que exista.
  const paginas = Math.max(1, Math.ceil(list.length / PAGE));
  const pagina = Math.min(paginaElegida, paginas);
  const shown = list.slice((pagina - 1) * PAGE, pagina * PAGE);

  async function remove(id: string) {
    setDeleting(id);
    setError("");
    try {
      await onDelete(id);
      sonar("borrar");
    } catch (err) {
      sonar("error");
      setError(err instanceof Error ? err.message : "No se pudo borrar la operación");
    } finally {
      setDeleting(null);
      setConfirming(null);
    }
  }

  const elegirResultado = (v: ResultFilter) => { setResult(v); setPagina(1); };

  const abrir = (id: string) => { setOpen(open === id ? null : id); setConfirming(null); };

  return (
    <section className="dn-hoja djo">
      <header className="dn-hoja-cab">
        <h2 className="dn-h2">Tus operaciones</h2>
      </header>

      {filtros && <div className="djo-filtros">{filtros}</div>}

      <ul className="dn-cifras djo-balance">
        <li><span className="dn-rotulo">P&L</span><strong className={`dn-numero ${signo(stats.totalPnl)}`}>{pnlStr(stats.totalPnl)}</strong></li>
        <li><span className="dn-rotulo">Operaciones</span><strong className="dn-numero">{stats.count}</strong></li>
        <li><span className="dn-rotulo">Acierto</span><strong className="dn-numero">{stats.count ? `${Math.round(stats.winRate)} %` : "—"}</strong></li>
        <li><span className="dn-rotulo">R acumulada</span><strong className={`dn-numero ${signo(stats.totalR)}`}>{stats.count ? rStr(stats.totalR) : "—"}</strong></li>
      </ul>

      <div className="djo-barra">
        <div className="djo-resultados" role="radiogroup" aria-label="Filtrar por resultado">
          {RESULT_FILTERS.map(f => (
            <button
              key={f.value} type="button" role="radio" aria-checked={result === f.value}
              onClick={() => { sonar("pestana"); elegirResultado(f.value); }}
            >
              {f.label} <span>{f.value === "all" ? trades.length : trades.filter(t => t.result === f.value).length}</span>
            </button>
          ))}
        </div>
        <div className="djo-utiles">
          <TjSelect compact value={sort} onChange={v => { setSort(v as SortId); setPagina(1); }} options={SORTS} />
          <button type="button" className="djo-boton" onClick={() => { sonar("guardado"); exportCsv(list, ctx, dias); }} disabled={!list.length} title="Descargar lo que ves en CSV (Excel)">
            <Download size={18} aria-hidden="true" /> CSV
          </button>
        </div>
      </div>

      {error && <p className="dn-aviso dn-aviso--error djo-error" role="alert"><span><b>No se pudo borrar.</b> {error}</span></p>}

      {list.length === 0 ? (
        <div className="dn-vacio djo-vacio">
          <h3 className="dn-h3">Ninguna operación con estos filtros</h3>
          <p>Prueba con otro resultado, otro par u otro periodo.</p>
          {result !== "all" && <Tecla color="blanca" className="pb-tecla-linea" onClick={() => elegirResultado("all")}>Ver todos los resultados</Tecla>}
        </div>
      ) : (
        <>
          <div className="djo-columnas" aria-hidden="true">
            <span>Fecha</span><span>Operación</span><span>Riesgo</span><span>R</span><span>P&L</span>
          </div>
          <ol className="dn-filas">
            {shown.map(t => {
              const r = rOf(t);
              const c = ctx.get(t.id);
              const isOpen = open === t.id;
              const exceso = c?.riskPct != null && c.riskPct > RISK_LIMIT_PCT;
              const ejecucion = executionText(t);
              const dia = dias[fechaKey(new Date(t.date))];
              const nota = dia?.nota ?? t.notes;
              return (
                <li key={t.id}>
                  <div className="djo-linea" onClick={() => abrir(t.id)}>
                    <span className="djo-fecha">{diaDe(t.date)} <small>{horaDe(t.date)}</small></span>
                    <span className="djo-que"><b>{t.pair}</b> <span className="djo-dir">{direccionDe(t)}</span><small>{t.strategy ?? "Sin estrategia"}</small></span>
                    <span className="djo-riesgo">{moneyStr(t.risk_amount)}{c?.riskPct != null && <small className={exceso ? "dn-baja" : undefined}>{pctStr(c.riskPct, false, 1)}</small>}</span>
                    <span className="djo-r">{r != null ? rStr(r) : "—"}</span>
                    <span className="djo-pnl"><b className={signo(t.pnl)}>{pnlStr(t.pnl)}</b><small>{RESULT_LABEL[t.result]}</small></span>
                    <span className="djo-acciones" onClick={e => e.stopPropagation()}>
                      <button type="button" className="dn-icono djo-solo-pc" onClick={() => onEdit(t)} aria-label={`Editar ${t.pair}`} title="Editar"><Pencil size={18} aria-hidden="true" /></button>
                      <button type="button" className="dn-icono djo-solo-pc" onClick={() => setConfirming(t.id)} aria-label={`Borrar ${t.pair}`} title="Borrar"><Trash2 size={18} aria-hidden="true" /></button>
                      <button type="button" className="dn-icono djo-abrir" onClick={() => abrir(t.id)} aria-expanded={isOpen} aria-label={`${isOpen ? "Ocultar" : "Ver"} el detalle de ${t.pair}`}>
                        <ChevronDown size={20} aria-hidden="true" />
                      </button>
                    </span>
                  </div>

                  {isOpen && (
                    <div className="djo-detalle">
                      <dl>
                        <div>
                          <dt>Plan</dt>
                          <dd>{moneyStr(t.risk_amount)} de riesgo, {moneyStr(t.expected_gain)} de objetivo{t.risk_amount > 0 && ` (${ratioStr(t.expected_gain / t.risk_amount)})`}</dd>
                        </div>
                        <div>
                          <dt>Ejecución</dt>
                          <dd>
                            {t.real_pnl != null ? <><b className={signo(t.real_pnl)}>{pnlStr(t.real_pnl)}</b>{ejecucion && `, ${ejecucion}`}</> : "Según el plan"}
                            {t.real_pnl != null && t.pnl !== plannedPnl(t) && ` (el plan era ${pnlStr(plannedPnl(t))})`}
                          </dd>
                        </div>
                        <div>
                          <dt>Capital antes</dt>
                          <dd>{c?.equityBefore != null ? moneyStr(c.equityBefore) : "—"}{c?.riskPct != null && <>, arriesgó el <span className={exceso ? "dn-baja" : undefined}>{pctStr(c.riskPct, false, 2)}</span></>}</dd>
                        </div>
                        <div><dt>Estrategia</dt><dd>{t.strategy ?? "Sin estrategia"}</dd></div>
                        <div><dt>Fecha</dt><dd>{dateTime(t.date)}</dd></div>
                        <div><dt>Ánimo de ese día</dt><dd>{dia?.animo ? `${animoInfo(dia.animo).emoji} ${animoInfo(dia.animo).label}` : "Sin apuntar"}</dd></div>
                        {/* La nota del día, la misma del calendario; si no hay, la que se apuntaba antes en la operación. */}
                        <div className="is-larga"><dt>Nota del día</dt><dd>{nota ?? "Sin nota ese día."}</dd></div>
                      </dl>
                      <TjCapturasVista trade={t} />
                      <div className="djo-detalle-pie">
                        <button type="button" className="djo-boton" onClick={() => onEdit(t)}><Pencil size={18} aria-hidden="true" /> Editar</button>
                        <button type="button" className="djo-boton" onClick={() => setConfirming(t.id)}><Trash2 size={18} aria-hidden="true" /> Borrar</button>
                      </div>
                    </div>
                  )}

                  {confirming === t.id && (
                    <div
                      className="dn-aviso dn-aviso--error djo-confirma" role="alertdialog" aria-label={`Borrar ${t.pair}`}
                      onKeyDown={e => { if (e.key === "Escape") setConfirming(null); }}
                    >
                      <span><b>¿Borrar {t.pair}?</b> Se borra del diario y no se puede deshacer.</span>
                      <span className="djo-confirma-botones">
                        <button type="button" className="djo-boton" autoFocus onClick={() => setConfirming(null)}>Cancelar</button>
                        <button type="button" className="djo-boton is-borrar" onClick={() => remove(t.id)} disabled={deleting === t.id}>{deleting === t.id ? "Borrando…" : "Borrar"}</button>
                      </span>
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
        </>
      )}

      {paginas > 1 && (
        <nav className="djo-paginas" aria-label="Páginas de operaciones">
          <button type="button" className="dn-icono" onClick={() => { sonar("pestana"); setPagina(Math.max(1, pagina - 1)); }} disabled={pagina === 1} aria-label="Página anterior"><ChevronLeft size={20} aria-hidden="true" /></button>
          <span>{(pagina - 1) * PAGE + 1}–{Math.min(pagina * PAGE, list.length)} de {list.length}</span>
          <button type="button" className="dn-icono" onClick={() => { sonar("pestana"); setPagina(Math.min(paginas, pagina + 1)); }} disabled={pagina === paginas} aria-label="Página siguiente"><ChevronRight size={20} aria-hidden="true" /></button>
        </nav>
      )}
    </section>
  );
}
