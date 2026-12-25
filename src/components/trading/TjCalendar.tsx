"use client";

import { formatoES } from "@/lib/formato";
import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import { useSonidoVentana } from "./useSonidoVentana";
import { bloquearScroll } from "./useVentanaMovil";
import { createPortal } from "react-dom";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, NotebookPen, Pencil, Plus, Star, X } from "lucide-react";
import Tecla from "@/components/cuaderno/Tecla";
import { sonar } from "@/lib/sonidos";
import { WEEKDAYS, WEEKDAY_NAMES, MONTHS, pnlStr, rStr, toneOf, type Tone } from "./tjFormat";
import { rOf, resultTone, type Trade } from "./tjStats";
import { animoDeMedia, animoInfo, fechaKey, type DiaDiario, type DiasMap } from "./tjDias";

/*
 * El calendario del Diario: el resumen del mes (o del año) en una fila de cifras
 * y, debajo, una rejilla de líneas finas. El fondo de cada día dice si ganó o
 * perdió; un día con operaciones abre su detalle y uno pasado sin ellas, el
 * formulario con esa fecha. CSS: diario-calendario.css (prefijo djc-).
 */

interface DayInfo {
  pnl: number;
  /** Suma de R de las operaciones con riesgo apuntado. */
  r: number;
  wins: number;
  losses: number;
  bes: number;
  trades: Trade[];
}

type Mode = "month" | "year";
type Unit = "usd" | "r";

/** Puntos de un día: uno por operación, hasta este tope; el resto va como «+n». */
const MAX_DOTS = 4;

function dayKey(d: Date): string {
  return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
}

function buildDayMap(trades: Trade[]): Map<string, DayInfo> {
  const map = new Map<string, DayInfo>();
  for (const t of trades) {
    const d = new Date(t.date);
    if (isNaN(d.getTime())) continue;
    const info = map.get(dayKey(d)) ?? { pnl: 0, r: 0, wins: 0, losses: 0, bes: 0, trades: [] };
    info.pnl += t.pnl;
    info.r += rOf(t) ?? 0;
    if (t.result === "win") info.wins++;
    else if (t.result === "loss") info.losses++;
    else info.bes++;
    info.trades.push(t);
    map.set(dayKey(d), info);
  }
  return map;
}

/** Suma de varios días: lo que necesitan la semana, el mes y el año. */
function sumInfos(infos: DayInfo[]) {
  return {
    pnl: infos.reduce((s, i) => s + i.pnl, 0),
    r: infos.reduce((s, i) => s + i.r, 0),
    wins: infos.reduce((s, i) => s + i.wins, 0),
    count: infos.reduce((s, i) => s + i.trades.length, 0),
    days: infos.length,
    green: infos.filter(i => i.pnl > 0).length,
  };
}

/** Semana ISO (de lunes a domingo): la numeración que usan los calendarios de trading. */
function isoWeek(d: Date): number {
  const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  t.setUTCDate(t.getUTCDate() + 4 - (t.getUTCDay() || 7));
  return Math.ceil(((t.getTime() - Date.UTC(t.getUTCFullYear(), 0, 1)) / 864e5 + 1) / 7);
}

/** Celdas de un mes empezando en lunes, con huecos (null) para completar semanas. */
function monthCells(year: number, month: number): (number | null)[] {
  const startOffset = (new Date(year, month, 1).getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells: (number | null)[] = [
    ...Array(startOffset).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];
  while (cells.length % 7) cells.push(null);
  return cells;
}

const timeOf = (iso: string) =>
  new Date(iso).toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" });

const isTyping = (el: EventTarget | null) =>
  el instanceof HTMLElement && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName));

/** El fondo de un día o de un mes, y el color de una cifra con signo. */
const FONDO: Record<Tone, string> = { win: "is-gana", loss: "is-pierde", be: "is-cero" };
const SIGNO: Record<Tone, string> = { win: "dn-sube", loss: "dn-baja", be: "" };

/** El resultado sin decimales ni moneda, para las casillas estrechas: +123, −1,2k. */
function corto(n: number, enR: boolean): string {
  const abs = Math.abs(n);
  const num = (x: number, d: number) => formatoES(x, { maximumFractionDigits: d });
  const texto = enR ? num(abs, 1) : abs >= 1000 ? `${num(abs / 1000, abs >= 10000 ? 0 : 1)}k` : num(abs, 0);
  return `${n > 0 ? "+" : n < 0 ? "−" : ""}${texto}`;
}

function DayDots({ trades }: { trades: Trade[] }) {
  return (
    <span className="djc-puntos" aria-hidden="true">
      {trades.slice(0, MAX_DOTS).map(t => <b key={t.id} className={`is-${resultTone(t.result)}`} />)}
      {trades.length > MAX_DOTS && <em>+{trades.length - MAX_DOTS}</em>}
    </span>
  );
}

const plural = (n: number, uno: string, varios: string) => `${n} ${n === 1 ? uno : varios}`;

interface Props {
  trades: Trade[];
  /** Abre el formulario para editar una operación. */
  onEdit: (t: Trade) => void;
  /** Abre el formulario de operación nueva con esa fecha. */
  onAdd: (date: Date) => void;
  /** Ánimo y nota de cada día, para marcarlos en su casilla. Se apuntan desde el formulario de operación. */
  dias: DiasMap;
}

export default function TjCalendar({ trades, onEdit, onAdd, dias }: Props) {
  const [now] = useState(() => new Date());
  const [year, setYear] = useState(now.getFullYear());
  const [month, setMonth] = useState(now.getMonth());
  const [mode, setMode] = useState<Mode>("month");
  const [unit, setUnit] = useState<Unit>("usd");
  const [direction, setDirection] = useState(1);
  // Día abierto: solo los días con operaciones tienen panel (sus operaciones, para verlas o editarlas).
  const [selected, setSelected] = useState<number | null>(null);
  /** La casilla que abrió el detalle: al cerrarlo, el foco vuelve a ella. */
  const casilla = useRef<HTMLButtonElement | null>(null);

  const dayMap = useMemo(() => buildDayMap(trades), [trades]);
  const today = dayKey(now);
  const infoOf = (y: number, m: number, d: number) => dayMap.get(dayKey(new Date(y, m, d)));
  const enR = unit === "r";
  const valueOf = (x: { pnl: number; r: number }) => (unit === "r" ? x.r : x.pnl);
  const fmt = (x: { pnl: number; r: number }) => (unit === "r" ? rStr(x.r) : pnlStr(x.pnl));
  const isFuture = (y: number, m: number, d: number) => new Date(y, m, d).getTime() > now.getTime();
  const diaOf = (y: number, m: number, d: number): DiaDiario | undefined => dias[fechaKey(new Date(y, m, d))];

  function shift(delta: number) {
    setDirection(delta);
    setSelected(null);
    if (mode === "year") {
      setYear(y => y + delta);
      return;
    }
    const d = new Date(year, month + delta, 1);
    setMonth(d.getMonth());
    setYear(d.getFullYear());
  }

  function goToday() {
    setDirection(0);
    setSelected(null);
    setYear(now.getFullYear());
    setMonth(now.getMonth());
  }

  function cerrarDia() {
    setSelected(null);
    casilla.current?.focus({ preventScroll: true });
  }

  /** Desde la vista Año: abre ese mes en el calendario. */
  function openMonth(m: number) {
    setDirection(0);
    setMonth(m);
    setMode("month");
  }

  // Flechas del teclado: mes (o año) anterior y siguiente; Escape cierra el detalle.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.ctrlKey || e.metaKey || e.altKey || isTyping(e.target)) return;
      if (e.key === "Escape") { if (selected != null) cerrarDia(); }
      // Con una ventana abierta, las flechas no cambian de mes por detrás.
      else if (selected != null) return;
      else if (e.key === "ArrowLeft") shift(-1);
      else if (e.key === "ArrowRight") shift(1);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  // Con el detalle de un día abierto, la página de detrás no se desplaza.
  const hayVentana = selected != null;
  useSonidoVentana(selected != null);
  useEffect(() => {
    if (!hayVentana) return;
    return bloquearScroll();
  }, [hayVentana]);

  const isCurrent = mode === "year" ? year === now.getFullYear() : year === now.getFullYear() && month === now.getMonth();
  const totalDias = new Date(year, month + 1, 0).getDate();

  return (
    <MotionConfig reducedMotion="user">
      <section className="dn-hoja djc" aria-label="Calendario de operaciones">
        <header className="djc-cab">
          <div>
            <h2 className="dn-h2 djc-mes" aria-live="polite">{mode === "month" ? <><span>{MONTHS[month]}</span> {year}</> : year}</h2>
            {isCurrent && <p className="dn-sub">{mode === "month" ? `Día ${now.getDate()} de ${totalDias}` : "Lo que va de año"}</p>}
          </div>
          <div className="djc-mandos">
            <div className="dn-conmutador" role="group" aria-label="Unidad">
              <button type="button" aria-pressed={!enR} aria-label="En dólares" onClick={() => conmutar(() => setUnit("usd"), enR)}>$</button>
              <button type="button" aria-pressed={enR} aria-label="En múltiplos de riesgo (R)" onClick={() => conmutar(() => setUnit("r"), !enR)}>R</button>
            </div>
            <div className="dn-conmutador" role="group" aria-label="Vista del calendario">
              <button type="button" aria-pressed={mode === "month"} onClick={() => conmutar(() => setMode("month"), mode !== "month")}>Mes</button>
              <button type="button" aria-pressed={mode === "year"} onClick={() => conmutar(() => setMode("year"), mode !== "year")}>Año</button>
            </div>
            <button type="button" className="dn-icono djc-hoy" onClick={() => { sonar("pestana"); goToday(); }} disabled={isCurrent}>Hoy</button>
            <div className="djc-nav">
              <button type="button" className="dn-icono" onClick={() => pasar(-1)} aria-label={mode === "year" ? "Año anterior" : "Mes anterior"} title="Flecha izquierda">
                <ChevronLeft size={20} strokeWidth={2.4} aria-hidden="true" />
              </button>
              <button type="button" className="dn-icono" onClick={() => pasar(1)} aria-label={mode === "year" ? "Año siguiente" : "Mes siguiente"} title="Flecha derecha">
                <ChevronRight size={20} strokeWidth={2.4} aria-hidden="true" />
              </button>
            </div>
          </div>
        </header>

        {mode === "month" ? renderMonth() : renderYear()}
      </section>
    </MotionConfig>
  );

  function conmutar(cambio: () => void, cambia: boolean) {
    if (!cambia) return;
    sonar("pestana");
    setSelected(null);
    cambio();
  }

  function pasar(delta: number) {
    sonar("pestana");
    shift(delta);
  }

  // Vistas como funciones de render, no como componentes: un componente definido
  // aquí dentro sería otro en cada render y React lo remontaría (adiós animaciones).

  // ─────────────────────────── Mes ───────────────────────────

  function renderMonth() {
    const cells = monthCells(year, month);
    const weeks = Array.from({ length: cells.length / 7 }, (_, w) => cells.slice(w * 7, w * 7 + 7));
    const days = cells.filter((d): d is number => d != null);
    const active = days.map(d => ({ day: d, info: infoOf(year, month, d) })).filter((d): d is { day: number; info: DayInfo } => !!d.info);
    const sum = sumInfos(active.map(d => d.info));
    const prevDate = new Date(year, month - 1, 1);
    const prevDays = monthCells(prevDate.getFullYear(), prevDate.getMonth()).filter((d): d is number => d != null);
    const prev = sumInfos(prevDays.map(d => infoOf(prevDate.getFullYear(), prevDate.getMonth(), d)).filter((i): i is DayInfo => !!i));
    const diff = { pnl: sum.pnl - prev.pnl, r: sum.r - prev.r };
    // Mejor día del mes: el de mayor resultado, solo si fue positivo.
    const best = active.reduce<{ day: number; info: DayInfo } | null>(
      (b, d) => (valueOf(d.info) > (b ? valueOf(b.info) : 0) ? d : b),
      null,
    );
    // Ánimo del mes: la media de los días con ánimo apuntado.
    const moods = days.map(d => diaOf(year, month, d)?.animo).filter((a): a is NonNullable<typeof a> => a != null);
    const moodAvg = moods.length ? animoInfo(animoDeMedia(moods.reduce((s, a) => s + a, 0) / moods.length)) : null;

    return (
      <>
        <dl className="dn-cifras dj-cifras djc-resumen" aria-label={`Resumen de ${MONTHS[month]}`}>
          <div className="djc-total">
            <dt className="dn-rotulo">Resultado del mes</dt>
            <dd className={`dn-numero ${SIGNO[toneOf(valueOf(sum))]}`}>{sum.count ? fmt(sum) : "—"}</dd>
            {prev.count > 0 && (
              <dd className="dn-detalle"><b className={SIGNO[toneOf(valueOf(diff))]}>{fmt(diff)}</b> frente a {MONTHS[prevDate.getMonth()]}</dd>
            )}
          </div>
          <div>
            <dt className="dn-rotulo">Operaciones</dt>
            <dd className="dn-numero">{sum.count}</dd>
            {sum.days > 0 && <dd className="dn-detalle">en {plural(sum.days, "día", "días")}</dd>}
          </div>
          <div>
            <dt className="dn-rotulo">Acierto</dt>
            <dd className="dn-numero">{sum.count ? `${Math.round((sum.wins / sum.count) * 100)} %` : "—"}</dd>
            {sum.count > 0 && <dd className="dn-detalle">{sum.wins} de {sum.count} ganadas</dd>}
          </div>
          <div>
            <dt className="dn-rotulo">Días en verde</dt>
            <dd className="dn-numero">{sum.days ? sum.green : "—"}</dd>
            {sum.days > 0 && <dd className="dn-detalle">de {plural(sum.days, "día operado", "días operados")}</dd>}
          </div>
          <div>
            <dt className="dn-rotulo">Mejor día</dt>
            <dd className="dn-numero">{best ? `${best.day} ${MONTHS[month].slice(0, 3)}` : "—"}</dd>
            {best && <dd className="dn-detalle"><b className="dn-sube">{fmt(best.info)}</b></dd>}
          </div>
          <div>
            <dt className="dn-rotulo">Ánimo del mes</dt>
            <dd className="dn-numero djc-animo">{moodAvg ? <><span aria-hidden="true">{moodAvg.emoji}</span> {moodAvg.label}</> : "—"}</dd>
            {moods.length > 0 && <dd className="dn-detalle">en {plural(moods.length, "día apuntado", "días apuntados")}</dd>}
          </div>
        </dl>

        <div className="djc-hoja">
          <div className="djc-cols djc-dias-sem" aria-hidden="true">
            {WEEKDAYS.map((w, i) => <span key={w} title={WEEKDAY_NAMES[i]}>{w}</span>)}
            <span className="djc-dias-sem-tot">Semana</span>
          </div>

          <div className="djc-ventanilla">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={`${year}-${month}`}
                className="djc-cols djc-rejilla"
                initial={{ opacity: 0, x: direction * 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -direction * 24 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
              >
                {weeks.map((week, w) => {
                  const wk = sumInfos(week.map(d => (d ? infoOf(year, month, d) : undefined)).filter((i): i is DayInfo => !!i));
                  const firstDay = week.find((d): d is number => d != null)!;
                  return (
                    <Fragment key={w}>
                      {week.map((day, i) => {
                        if (day == null) return <div key={i} className="djc-hueco" aria-hidden="true" />;
                        const info = infoOf(year, month, day);
                        const isToday = dayKey(new Date(year, month, day)) === today;
                        const future = isFuture(year, month, day);
                        const dia = diaOf(year, month, day);
                        const mood = dia?.animo ? animoInfo(dia.animo) : null;
                        const isBest = best?.day === day;
                        const cls = [
                          "djc-dia",
                          info ? FONDO[toneOf(valueOf(info))] : "is-vacio",
                          isToday && "is-hoy",
                        ].filter(Boolean).join(" ");
                        const label = [
                          `${day} de ${MONTHS[month]}`,
                          info ? `${fmt(info)} en ${info.trades.length} ${info.trades.length === 1 ? "operación" : "operaciones"}` : "sin operaciones",
                          isBest && "mejor día del mes",
                          mood && `ánimo: ${mood.label.toLowerCase()}`,
                          dia?.nota && "con nota",
                        ].filter(Boolean).join(", ");

                        if (future) {
                          return (
                            <div key={i} className="djc-dia is-futuro">
                              <span className="djc-num">{day}</span>
                            </div>
                          );
                        }
                        // Día con operaciones: abre su panel. Día pasado sin operaciones: el «+»
                        // abre el formulario de operación nueva en esa fecha, que ya trae sus sensaciones.
                        const addOn = () => onAdd(isToday ? now : new Date(year, month, day, now.getHours(), now.getMinutes()));
                        return (
                          <button
                            key={i}
                            type="button"
                            className={cls}
                            onClick={info ? e => { casilla.current = e.currentTarget; setSelected(day); } : addOn}
                            aria-haspopup="dialog"
                            aria-label={info ? label : `${label}. Apuntar una operación este día`}
                          >
                            <span className="djc-num">{day}</span>
                            {isBest && <Star className="djc-mejor" size={14} aria-hidden="true" />}
                            {mood && <span className="djc-emoji" title={mood.label} aria-hidden="true">{mood.emoji}</span>}
                            {info ? (
                              <>
                                <strong className={`djc-pnl ${SIGNO[toneOf(valueOf(info))]}`}>
                                  <span className="djc-largo">{fmt(info)}</span>
                                  <span className="djc-corto">{corto(valueOf(info), enR)}</span>
                                </strong>
                                <DayDots trades={info.trades} />
                              </>
                            ) : (
                              <Plus className="djc-mas" size={18} strokeWidth={2.4} aria-hidden="true" />
                            )}
                            {dia?.nota && <NotebookPen className="djc-con-nota" size={14} aria-hidden="true" />}
                          </button>
                        );
                      })}
                      {/* La semana: una columna en ordenador, una línea bajo sus días en el móvil. */}
                      <div className="djc-semana">
                        <span className="djc-semana-n">S{isoWeek(new Date(year, month, firstDay))}</span>
                        {wk.count ? (
                          <>
                            <strong className={SIGNO[toneOf(valueOf(wk))]}>{fmt(wk)}</strong>
                            <small>{wk.count} op., {Math.round((wk.wins / wk.count) * 100)} %</small>
                          </>
                        ) : <small>Sin operar</small>}
                      </div>
                    </Fragment>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <ul className="djc-leyenda" aria-label="Qué significa cada marca">
          <li><i className="is-gana" /> Ganancia</li>
          <li><i className="is-pierde" /> Pérdida</li>
          <li><i className="is-cero" /> Breakeven</li>
          <li><Star className="djc-mejor" size={14} aria-hidden="true" /> Mejor día</li>
          <li className="djc-leyenda-puntos"><span className="djc-puntos"><b className="is-win" /><b className="is-loss" /></span> Una por operación</li>
          <li><NotebookPen size={14} aria-hidden="true" /> Con nota</li>
          <li><Plus size={14} strokeWidth={2.6} aria-hidden="true" /> Pulsa para apuntar</li>
        </ul>

        {/* Las operaciones del día pulsado: una ventana en el centro de la pantalla
            (pedido por el admin el 13-11-2026). */}
        {selected != null && infoOf(year, month, selected) && createPortal(
          <div className="dn-velo" onClick={cerrarDia}>
            <div
              className="dn-ventana djc-ventana"
              role="dialog" aria-modal="true" aria-labelledby="djc-dia-titulo"
              onClick={e => e.stopPropagation()}
            >
              {renderDayDetail(selected, infoOf(year, month, selected)!, best?.day === selected)}
            </div>
          </div>,
          document.body,
        )}
      </>
    );
  }

  /** Panel de un día con operaciones: la lista para verlas o editarlas, y añadir otra. */
  function renderDayDetail(day: number, info: DayInfo, esMejor: boolean) {
    const date = new Date(year, month, day);
    const weekday = WEEKDAY_NAMES[(date.getDay() + 6) % 7];
    const isToday = dayKey(date) === today;
    const dia = diaOf(year, month, day);
    const mood = dia?.animo ? animoInfo(dia.animo) : null;
    const celdas = monthCells(year, month);
    const desde = celdas.indexOf(day) - (celdas.indexOf(day) % 7);
    const semana = sumInfos(celdas.slice(desde, desde + 7).map(d => (d ? infoOf(year, month, d) : undefined)).filter((i): i is DayInfo => !!i));
    const recuento = [
      plural(info.trades.length, "operación", "operaciones"),
      info.wins > 0 && plural(info.wins, "ganada", "ganadas"),
      info.losses > 0 && plural(info.losses, "perdida", "perdidas"),
      info.bes > 0 && `${info.bes} breakeven`,
    ].filter(Boolean).join(", ");
    return (
      <>
        <header className="dn-ventana-cab">
          <div>
            <h3 id="djc-dia-titulo" className="dn-h2 djc-v-fecha">{weekday} {day} de {MONTHS[month]}</h3>
            <p className="dn-sub">{isToday && "Hoy. "}{recuento}{esMejor && `. Tu mejor día de ${MONTHS[month]}`}</p>
          </div>
          <button type="button" className="dn-icono" onClick={cerrarDia} aria-label="Cerrar el detalle del día" title="Cerrar (Esc)" autoFocus>
            <X size={20} strokeWidth={2.4} aria-hidden="true" />
          </button>
        </header>

        <dl className="dn-cifras dj-cifras djc-v-cifras">
          <div>
            <dt className="dn-rotulo">Resultado</dt>
            <dd className={`dn-numero ${SIGNO[toneOf(info.pnl)]}`}>{pnlStr(info.pnl)}</dd>
            <dd className="dn-detalle">{rStr(info.r)}</dd>
          </div>
          <div>
            <dt className="dn-rotulo">Su semana (S{isoWeek(date)})</dt>
            <dd className={`dn-numero ${SIGNO[toneOf(valueOf(semana))]}`}>{fmt(semana)}</dd>
            <dd className="dn-detalle">{semana.count} op., {Math.round((semana.wins / semana.count) * 100)} % de acierto</dd>
          </div>
        </dl>

        {(mood || dia?.nota) && (
          <div className="djc-v-animo">
            {mood && <p><span aria-hidden="true">{mood.emoji}</span> <b>{mood.label}</b></p>}
            {dia?.nota && <p className="djc-v-nota">{dia.nota}</p>}
          </div>
        )}

        <ul className="dn-filas">
          {info.trades.map(t => {
            const r = rOf(t);
            return (
              <li key={t.id} className="dn-fila">
                <span className="dn-crece">
                  <b>{t.pair}</b> <span className={`dn-chip dn-chip--${t.direction === "long" ? "sube" : "baja"}`}>{t.direction === "long" ? "Long" : "Short"}</span>
                  <span className="dn-detalle">{timeOf(t.date)}{t.strategy && `, ${t.strategy}`}</span>
                </span>
                <span className="djc-v-pnl">
                  <b className={SIGNO[toneOf(t.pnl)]}>{pnlStr(t.pnl)}</b>
                  <span className="dn-detalle">{r != null ? rStr(r) : "—"}</span>
                </span>
                <button
                  type="button" className="dn-icono"
                  onClick={() => { setSelected(null); onEdit(t); }}
                  aria-label={`Editar ${t.pair} de las ${timeOf(t.date)}`} title="Editar"
                >
                  <Pencil size={16} strokeWidth={2.2} aria-hidden="true" />
                </button>
              </li>
            );
          })}
        </ul>

        <div className="dn-ventana-pie">
          <Tecla
            color="amarillo"
            onClick={() => { setSelected(null); onAdd(isToday ? now : new Date(year, month, day, now.getHours(), now.getMinutes())); }}
          >
            <Plus size={18} strokeWidth={3} aria-hidden="true" /> Añadir otra operación
          </Tecla>
        </div>
      </>
    );
  }

  // ─────────────────────────── Año ───────────────────────────

  /*
   * La vista Año (30-11-2026, pedido por el admin): el resumen arriba, como el
   * del mes, y debajo SOLO los doce meses, con un cuadradito por día y lo que
   * ganó o perdió cada uno. Pulsar un mes lo abre en el calendario.
   */
  function renderYear() {
    const months = Array.from({ length: 12 }, (_, m) => {
      const cells = monthCells(year, m);
      const infos = cells.map(d => (d ? infoOf(year, m, d) : undefined));
      return { m, cells, infos, sum: sumInfos(infos.filter((i): i is DayInfo => !!i)) };
    });
    const total = sumInfos(months.flatMap(x => x.infos.filter((i): i is DayInfo => !!i)));
    const traded = months.filter(x => x.sum.count);
    const greenMonths = traded.filter(x => x.sum.pnl > 0).length;
    // Mejor mes: el de mayor resultado, solo si acabó en positivo.
    const best = traded.reduce<(typeof months)[number] | null>((b, x) => (valueOf(x.sum) > (b ? valueOf(b.sum) : 0) ? x : b), null);
    const mediaMes = traded.length ? { pnl: total.pnl / traded.length, r: total.r / traded.length } : null;
    const maxAbs = Math.max(...months.flatMap(x => x.infos.map(i => (i ? Math.abs(valueOf(i)) : 0))), 1e-9);
    const yearMoods = Object.values(dias)
      .filter(d => d.animo != null && d.fecha.startsWith(`${year}-`))
      .map(d => d.animo!);
    const yearMood = yearMoods.length ? animoInfo(animoDeMedia(yearMoods.reduce((s, a) => s + a, 0) / yearMoods.length)) : null;

    return (
      <>
        <dl className="dn-cifras dj-cifras djc-resumen" aria-label={`Resumen de ${year}`}>
          <div className="djc-total">
            <dt className="dn-rotulo">Resultado del año</dt>
            <dd className={`dn-numero ${SIGNO[toneOf(valueOf(total))]}`}>{total.count ? fmt(total) : "—"}</dd>
            {mediaMes && <dd className="dn-detalle"><b className={SIGNO[toneOf(valueOf(mediaMes))]}>{fmt(mediaMes)}</b> de media al mes</dd>}
          </div>
          <div>
            <dt className="dn-rotulo">Operaciones</dt>
            <dd className="dn-numero">{total.count}</dd>
            {total.days > 0 && <dd className="dn-detalle">en {plural(total.days, "día", "días")}</dd>}
          </div>
          <div>
            <dt className="dn-rotulo">Acierto</dt>
            <dd className="dn-numero">{total.count ? `${Math.round((total.wins / total.count) * 100)} %` : "—"}</dd>
            {total.count > 0 && <dd className="dn-detalle">{total.wins} de {total.count} ganadas</dd>}
          </div>
          <div>
            <dt className="dn-rotulo">Meses en verde</dt>
            <dd className="dn-numero">{traded.length ? greenMonths : "—"}</dd>
            {traded.length > 0 && <dd className="dn-detalle">de {plural(traded.length, "mes operado", "meses operados")}</dd>}
          </div>
          <div>
            <dt className="dn-rotulo">Mejor mes</dt>
            <dd className="dn-numero djc-mayus">{best ? MONTHS[best.m] : "—"}</dd>
            {best && <dd className="dn-detalle"><b className="dn-sube">{fmt(best.sum)}</b></dd>}
          </div>
          <div>
            <dt className="dn-rotulo">Ánimo del año</dt>
            <dd className="dn-numero djc-animo">{yearMood ? <><span aria-hidden="true">{yearMood.emoji}</span> {yearMood.label}</> : "—"}</dd>
            {yearMoods.length > 0 && <dd className="dn-detalle">en {plural(yearMoods.length, "día apuntado", "días apuntados")}</dd>}
          </div>
        </dl>

        <div className="djc-hoja">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={year}
              className="djc-meses"
              initial={{ opacity: 0, x: direction * 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -direction * 24 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
            >
              {months.map(({ m, cells, infos, sum }) => {
                const isNow = year === now.getFullYear() && m === now.getMonth();
                const esMejor = best?.m === m;
                return (
                  <button
                    key={m}
                    type="button"
                    className={`djc-mini${sum.count ? "" : " is-quieto"}`}
                    onClick={() => { sonar("pestana"); openMonth(m); }}
                    aria-label={`${MONTHS[m]} de ${year}: ${sum.count ? `${fmt(sum)} en ${plural(sum.count, "operación", "operaciones")}` : "sin operaciones"}${esMejor ? ". El mejor mes del año" : ""}`}
                  >
                    <span className="djc-mini-cab">
                      <b className="djc-mayus">{MONTHS[m]}</b>
                      {esMejor && <Star className="djc-mejor" size={15} aria-hidden="true" />}
                      {isNow && <small>En curso</small>}
                    </span>
                    <span className="djc-mini-dias" aria-hidden="true">
                      {cells.map((d, i) => {
                        const info = infos[i];
                        if (d == null) return <i key={i} className="is-hueco" />;
                        return (
                          <i
                            key={i}
                            className={info ? FONDO[toneOf(valueOf(info))] : undefined}
                            style={info ? ({ "--fuerza": `${Math.round(35 + 65 * (Math.abs(valueOf(info)) / maxAbs))}%` } as React.CSSProperties) : undefined}
                          />
                        );
                      })}
                    </span>
                    <strong className={`djc-mini-pnl ${sum.count ? SIGNO[toneOf(valueOf(sum))] : ""}`}>{sum.count ? fmt(sum) : "—"}</strong>
                    <small>{sum.count ? `${sum.count} op.` : "Sin operar"}</small>
                  </button>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </>
    );
  }
}
