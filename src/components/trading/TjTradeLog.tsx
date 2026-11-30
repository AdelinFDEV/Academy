"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Pencil, Trash2, Download, Check, X, ChevronDown, ChevronLeft, ChevronRight, ArrowRight, ArrowUpRight, ArrowDownRight, ListOrdered } from "lucide-react";
import Tecla from "@/components/cuaderno/Tecla";
import { sonar } from "@/lib/sonidos";
import { useSonidoVentana } from "./useSonidoVentana";
import { Cara } from "./TjDayJournal";
import { TjSelect } from "./TjControls";
import { dateTime, moneyStr, pctStr, pnlStr, rStr, ratioStr, toneOf } from "./tjFormat";
import { RISK_LIMIT_PCT, computeStats, rOf, resultTone, type Trade, type TradeContext, type TradeResult } from "./tjStats";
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

const MONTH_SHORT = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];

/** El taco de calendario: el mes arriba y el día grande, como una hoja arrancable. */
function Taco({ d, hora, grande = false }: { d: Date; hora?: string; grande?: boolean }) {
  return (
    <span className={`djo-taco${grande ? " is-grande" : ""}`} aria-hidden="true">
      <small>{MONTH_SHORT[d.getMonth()]}</small>
      <b>{d.getDate()}</b>
      {hora && <em>{hora}</em>}
    </span>
  );
}

/** Long o short: la dirección, en azul o lila (no es un resultado). */
function Direccion({ t }: { t: Trade }) {
  return (
    <span className={`dj-dir is-${t.direction}`}>
      {t.direction === "long" ? <ArrowUpRight size={12} strokeWidth={3} /> : <ArrowDownRight size={12} strokeWidth={3} />}
      {t.direction === "long" ? "Long" : "Short"}
    </span>
  );
}

const timeOf = (iso: string) => new Date(iso).toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" });

/**
 * La tarjeta «Últimas operaciones» del Resumen. Cada línea es una tecla blanca
 * (como las respuestas del quiz del sistema) que lleva a la lista entera; el
 * pie, con el balance de lo que se ve, se queda abajo aunque haya pocas.
 */
export function TjRecentTrades({ trades, onSeeAll }: { trades: Trade[]; onSeeAll: () => void }) {
  const recent = trades.slice(-RECENT).reverse();
  const recentPnl = recent.reduce((s, t) => s + t.pnl, 0);
  const recentWins = recent.filter(t => t.result === "win").length;
  return (
    <section className="dj-hoja djo-ultimas">
      {/* Rehecha el 30-11-2026: rótulo encima del título, cada operación en el
          pastel de su resultado y, en el pie, una mini tira con las cinco. */}
      <header className="djo-ultimas-cab">
        <div>
          <span className="dj-etq">Lo último que apuntaste</span>
          <h3>Últimas operaciones</h3>
        </div>
        <Tecla color="blanca" tamano="peq" className="djo-ver-todas" onClick={onSeeAll}>
          Ver las {trades.length} <ArrowRight size={14} strokeWidth={3} aria-hidden="true" />
        </Tecla>
      </header>
      <ul className="djo-ultimas-lista">
        {recent.map(t => {
          const r = rOf(t);
          const d = new Date(t.date);
          return (
            <li key={t.id}>
              <Tecla color="blanca" ancho className={`djo-ultima dj-llana tone-${toneOf(t.pnl)}`} onClick={onSeeAll}>
                <Taco d={d} />
                <span className="djo-ultima-que">
                  <span className="djo-par">{t.pair} <Direccion t={t} /></span>
                  <span className="djo-sub">
                    {timeOf(t.date)}
                    {t.strategy && ` · ${t.strategy}`}
                  </span>
                </span>
                <span className="djo-ultima-cifras">
                  <strong className={`dj-cifra tone-${toneOf(t.pnl)}`}>{pnlStr(t.pnl)}</strong>
                  <span className={`djo-r tone-${toneOf(r ?? 0)}`}>{r != null ? rStr(r) : "—"}</span>
                </span>
              </Tecla>
            </li>
          );
        })}
      </ul>
      {/* El balance de lo que se ve: el pie se queda abajo aunque haya pocas operaciones. */}
      <footer className="djo-ultimas-pie">
        <span className="djo-ultimas-resumen">
          <span className="dj-nota">{recent.length === 1 ? "Tu última operación" : `Tus últimas ${recent.length}`}</span>
          <span className="djo-ultimas-tira" aria-hidden="true">
            {[...recent].reverse().map(t => <i key={t.id} className={`tone-${toneOf(t.pnl)}`} />)}
          </span>
        </span>
        <span className="djo-ultimas-balance">
          <span className="dj-chip">{recentWins} de {recent.length} ganadas</span>
          <strong className={`dj-cifra tone-${toneOf(recentPnl)}`}>{pnlStr(recentPnl)}</strong>
        </span>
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
 * El registro completo, como las páginas de un cuaderno. Arriba, la franja con
 * el balance de lo que se ve; luego buscar, filtrar por resultado, ordenar y
 * exportar. Por fecha, la lista va agrupada por días (cada día con su taco de
 * calendario y su ánimo); por P&L o R, en una sola lista y cada operación con
 * su propio taco. Cada línea se despliega con el plan, la ejecución, el capital
 * de antes, las notas y las capturas.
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

  /*
   * Rehecha el 30-11-2026 (pedido por el admin: «mejora y simplifica»). Una
   * sola sección: la cabecera con el balance de lo que se ve (cuatro cifras),
   * los filtros, una barra con el resultado a la izquierda y ordenar y CSV a
   * la derecha, y la lista de 5 en 5 con paginación. Sin buscador (ya se
   * filtra por par y estrategia) y sin agrupar por días.
   */
  return (
    <section className="dj-hoja djo djo2">
      <header className="djv-cab">
        <span className="djv-cab-ic djo2-cab-ic" aria-hidden="true"><ListOrdered size={22} strokeWidth={2.4} /></span>
        <div className="djv-cab-txt">
          <span className="dj-etq">Tu registro</span>
          <h3>Tus operaciones</h3>
          <span className="dj-nota">{list.length === 1 ? "1 operación" : `${list.length} operaciones`} con estos filtros</span>
        </div>
      </header>

      {/* El balance de lo que se ve. */}
      <dl className="djo2-balance">
        <div className="is-pnl">
          <dt className="dj-etq">P&L</dt>
          <dd className={`dj-cifra tone-${toneOf(stats.totalPnl)}`}>{pnlStr(stats.totalPnl)}</dd>
        </div>
        <div>
          <dt className="dj-etq">Operaciones</dt>
          <dd className="dj-cifra">{stats.count}</dd>
        </div>
        <div>
          <dt className="dj-etq">Acierto</dt>
          <dd className="dj-cifra">{stats.count ? `${Math.round(stats.winRate)} %` : "—"}</dd>
        </div>
        <div>
          <dt className="dj-etq">R acumulada</dt>
          <dd className={`dj-cifra tone-${toneOf(stats.totalR)}`}>{stats.count ? rStr(stats.totalR) : "—"}</dd>
        </div>
      </dl>

      {filtros && <div className="dji-filtros djo2-filtros">{filtros}</div>}

      {/* El resultado a la izquierda; ordenar y exportar a la derecha. */}
      <div className="djo2-barra">
        <div className="djo2-resultados" role="radiogroup" aria-label="Filtrar por resultado">
          {RESULT_FILTERS.map(f => {
            const n = f.value === "all" ? trades.length : trades.filter(t => t.result === f.value).length;
            const on = result === f.value;
            return (
              <button
                key={f.value} type="button" role="radio" aria-checked={on}
                className={`djo2-resultado${on ? " is-on" : ""}`}
                onClick={() => { sonar("pestana"); elegirResultado(f.value); }}
              >
                {f.value !== "all" && <i className={`djo-punto tone-${resultTone(f.value as TradeResult)}`} aria-hidden="true" />}
                {f.label}
                <span className="djo2-cuenta">{n}</span>
              </button>
            );
          })}
        </div>
        <div className="djo2-utiles">
          <TjSelect compact value={sort} onChange={v => { setSort(v as SortId); setPagina(1); }} options={SORTS} />
          <button type="button" className="djo2-csv" onClick={() => { sonar("guardado"); exportCsv(list, ctx, dias); }} disabled={!list.length} title="Descargar lo que ves en CSV (Excel)">
            <Download size={15} strokeWidth={2.6} aria-hidden="true" /> CSV
          </button>
        </div>
      </div>

      {error && (
        <div className="dj-aviso dj-aviso--error dj-aviso--peq djo-error" role="alert">
          <span className="ic" aria-hidden="true">×</span>
          <span><b>No se pudo borrar</b>{error}</span>
        </div>
      )}

      {list.length === 0 ? (
        <div className="dj-vacio djo2-vacio">
          <h3>Nada por aquí</h3>
          <p>Ninguna operación con este resultado y estos filtros.</p>
          {result !== "all" && <Tecla color="blanca" tamano="peq" onClick={() => elegirResultado("all")}><X size={14} strokeWidth={3} aria-hidden="true" /> Ver todas</Tecla>}
        </div>
      ) : (
        <ol className="djo2-lista">
          {shown.map(t => {
            const tone = resultTone(t.result);
            const r = rOf(t);
            const c = ctx.get(t.id);
            const isOpen = open === t.id;
            const exceso = c?.riskPct != null && c.riskPct > RISK_LIMIT_PCT;
            const ejecucion = executionText(t);
            const delObjetivo = t.real_pnl != null && t.pnl > 0 && t.expected_gain > 0 ? (t.pnl / t.expected_gain) * 100 : null;
            const dia = dias[fechaKey(new Date(t.date))];
            return (
              <li key={t.id} className={`djo-op djo2-op tone-${tone}${isOpen ? " is-abierta" : ""}`}>
                <div className="djo2-linea" onClick={() => setOpen(isOpen ? null : t.id)}>
                  <Taco d={new Date(t.date)} hora={timeOf(t.date)} />
                  <span className="djo2-que">
                    <span className="djo-par">{t.pair} <Direccion t={t} /></span>
                    <span className="djo-sub">
                      {dia?.animo && <span className={`djo2-cara mood-${dia.animo}`} title={`Ese día: ${animoInfo(dia.animo).label.toLowerCase()}`}><Cara valor={dia.animo} peq /></span>}
                      {t.strategy ?? "Sin estrategia"}
                    </span>
                  </span>
                  <span className="djo2-dato">
                    <span className="djo-rot">Riesgo</span>
                    <b>{moneyStr(t.risk_amount)}</b>
                    {c?.riskPct != null && <small className={exceso ? "is-exceso" : undefined}>{pctStr(c.riskPct, false, 1)}</small>}
                  </span>
                  <span className={`djo2-dato tone-${toneOf(r ?? 0)}`}>
                    <span className="djo-rot">R</span>
                    <b>{r != null ? rStr(r) : "—"}</b>
                  </span>
                  <span className="djo2-pnl">
                    <strong className={`dj-cifra tone-${toneOf(t.pnl)}`}>{pnlStr(t.pnl)}</strong>
                    <span className={`djo2-res is-${tone}`}>{RESULT_LABEL[t.result]}</span>
                  </span>
                  <span className="djo2-acc" onClick={e => e.stopPropagation()}>
                    {confirming === t.id ? (
                      <>
                        <button type="button" className="djo2-btn is-borrar-ya" onClick={() => remove(t.id)} disabled={deleting === t.id}>
                          <Check size={14} strokeWidth={3} aria-hidden="true" /> {deleting === t.id ? "Borrando…" : "Borrar"}
                        </button>
                        <button type="button" className="djo2-btn" onClick={() => setConfirming(null)} aria-label="Cancelar borrado" title="Cancelar">
                          <X size={15} strokeWidth={3} />
                        </button>
                      </>
                    ) : (
                      <>
                        <button type="button" className="djo2-btn" onClick={() => onEdit(t)} aria-label={`Editar ${t.pair}`} title="Editar">
                          <Pencil size={14} strokeWidth={2.6} />
                        </button>
                        <button type="button" className="djo2-btn is-quitar" onClick={() => setConfirming(t.id)} aria-label={`Eliminar ${t.pair}`} title="Eliminar">
                          <Trash2 size={14} strokeWidth={2.6} />
                        </button>
                      </>
                    )}
                    <button
                      type="button" className={`djo2-btn is-abrir${isOpen ? " is-on" : ""}`}
                      aria-expanded={isOpen} aria-label={isOpen ? "Ocultar detalle" : "Ver detalle"} title={isOpen ? "Ocultar detalle" : "Ver detalle"}
                      onClick={() => setOpen(isOpen ? null : t.id)}
                    >
                      <ChevronDown size={16} strokeWidth={3} />
                    </button>
                  </span>
                </div>

                {confirming === t.id && (
                  <p className="dj-aviso dj-aviso--error dj-aviso--peq djo-confirma" role="alert">
                    <span className="ic" aria-hidden="true">×</span>
                    <span><b>¿Borrar {t.pair}?</b>Se borra del diario y no se puede deshacer.</span>
                  </p>
                )}

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      className="djo-detalle"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="djo-detalle-dentro">
                        <dl className="djo-fichas">
                          <div className="dj-ficha">
                            <dt className="dj-etq">Plan</dt>
                            <dd className="djo-ficha-valor">{moneyStr(t.risk_amount)} → {moneyStr(t.expected_gain)}</dd>
                            {t.risk_amount > 0 && <dd className="djo-ficha-sub">R:R {ratioStr(t.expected_gain / t.risk_amount)}</dd>}
                          </div>
                          <div className="dj-ficha">
                            <dt className="dj-etq">Ejecución</dt>
                            <dd className={`djo-ficha-valor${t.real_pnl != null ? ` tone-${toneOf(t.real_pnl)}` : ""}`}>
                              {t.real_pnl != null ? pnlStr(t.real_pnl) : "Según el plan"}
                            </dd>
                            {ejecucion && <dd className="djo-ficha-sub">{ejecucion}</dd>}
                            {delObjetivo != null && (
                              <dd className="dj-barra dj-barra--fina djo-ficha-barra" aria-hidden="true">
                                <i style={{ width: `${Math.min(100, delObjetivo)}%` }} />
                              </dd>
                            )}
                            {t.real_pnl != null && t.pnl !== plannedPnl(t) && <dd className="djo-ficha-sub">el plan era {pnlStr(plannedPnl(t))}</dd>}
                          </div>
                          <div className="dj-ficha">
                            <dt className="dj-etq">Capital antes</dt>
                            <dd className="djo-ficha-valor">{c?.equityBefore != null ? moneyStr(c.equityBefore) : "—"}</dd>
                            {c?.riskPct != null && <dd className="djo-ficha-sub">arriesgó el {pctStr(c.riskPct, false, 2)}</dd>}
                          </div>
                          <div className="dj-ficha">
                            <dt className="dj-etq">Fecha</dt>
                            <dd className="djo-ficha-valor">{dateTime(t.date)}</dd>
                          </div>
                        </dl>
                        {/* La nota del día (la de «Tu cabeza»), la misma del calendario y
                            de Emociones; si no hay, la que se apuntaba antes en la operación. */}
                        <div className={`djo-notas${dia?.nota ?? t.notes ? "" : " is-vacia"}`}>
                          <span className="dj-etq">Nota del día</span>
                          <p>{dia?.nota ?? t.notes ?? "Sin nota ese día."}</p>
                        </div>
                        <TjCapturasVista trade={t} />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ol>
      )}

      {paginas > 1 && (
        <nav className="djn-pag djo2-pag" aria-label="Páginas de operaciones">
          <Tecla color="blanca" tamano="peq" icono onClick={() => setPagina(Math.max(1, pagina - 1))} disabled={pagina === 1} aria-label="Página anterior">
            <ChevronLeft size={18} strokeWidth={2.8} aria-hidden="true" />
          </Tecla>
          <span>{(pagina - 1) * PAGE + 1}–{Math.min(pagina * PAGE, list.length)} de {list.length}</span>
          <Tecla color="blanca" tamano="peq" icono onClick={() => setPagina(Math.min(paginas, pagina + 1))} disabled={pagina === paginas} aria-label="Página siguiente">
            <ChevronRight size={18} strokeWidth={2.8} aria-hidden="true" />
          </Tecla>
        </nav>
      )}
    </section>
  );
}
