"use client";

import { useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { Check, ChevronRight, Minus, Trophy, X } from "lucide-react";
import { DIARIO_ICONS as ICONS } from "@/lib/logros";
import { bloquearScroll } from "@/lib/bloquearScroll";
import Tecla from "@/components/cuaderno/Tecla";
import MedallaBase, { tonoDeNivel } from "@/components/cuaderno/Medalla";
import type { UnlockNotice } from "@/components/BadgeNotifier";
import { MONTHS, dateLong, pnlStr, toneOf } from "./tjFormat";
import { signo } from "./TjDivergingBar";
import { useSonidoVentana } from "./useSonidoVentana";
import {
  VIVIR_MAX_RED, VIVIR_MIN_OPS, VIVIR_MONTHS, milestoneProgress, nextMilestone, parseStoredLevels, vivirWindow,
  type Milestone, type MilestoneGroup, type Trade,
} from "./tjStats";

/**
 * Los hitos del Diario: el aviso de «próximo hito» del Resumen y la pestaña
 * Hitos, con su ventana de detalle. El CSS, en diario-hitos.css (prefijo `djt-`).
 */

const GROUPS: { id: MilestoneGroup; title: string; sub: string }[] = [
  { id: "proceso", title: "Proceso", sub: "Lo que depende de ti en cada operación" },
  { id: "resultado", title: "Resultados", sub: "La consecuencia de hacer bien lo anterior" },
];

/** Lo que un aviso necesita saber de un hito: su definición, no los datos del usuario. */
type MilestoneInfo = Pick<Milestone, "id" | "group" | "title" | "desc" | "tiers" | "tierNotes" | "format">;

/** Qué dice un nivel concreto: la cifra y, si la tiene, su lectura. */
function tierText(m: MilestoneInfo, level: number): string {
  const base = `${m.desc}: ${m.format(m.tiers[level - 1])}.`;
  const note = m.tierNotes?.[level - 1];
  return note ? `${base} ${note}.` : base;
}

/**
 * Avisos para los niveles que el servidor acaba de guardar como logro. Si un
 * hito salta varios niveles de golpe, se anuncia solo el más alto.
 */
export function milestoneNotices(milestones: MilestoneInfo[], unlockedIds: string[]): UnlockNotice[] {
  const unlocked = parseStoredLevels(unlockedIds.map(badge_id => ({ badge_id, unlocked_at: "" })));
  const notices: UnlockNotice[] = [];
  for (const m of milestones) {
    const levels = unlocked.get(m.id);
    if (!levels) continue;
    const level = Math.max(...levels.keys());
    const next = m.tiers[level] ?? null;
    const Icon = ICONS[m.id] ?? Trophy;
    // El súper hito, con su propio encabezado.
    if (m.group === "leyenda") {
      notices.push({
        id: `hito-${m.id}-${level}`,
        eyebrow: "¡Súper hito conseguido!",
        label: m.title,
        condition: tierText(m, level),
        reward: "Eres una leyenda de la academia, para siempre",
        bigIcon: <Trophy size={48} aria-hidden="true" />,
        special: true,
        link: { href: "#hitos", label: "Ver hitos" },
      });
      continue;
    }
    notices.push({
      id: `hito-${m.id}-${level}`,
      eyebrow: "¡Hito conseguido!",
      label: `${m.title} · Nivel ${level}`,
      condition: tierText(m, level),
      reward: next != null ? `Siguiente nivel: ${m.format(next)}` : "Has completado este hito",
      bigIcon: <Icon size={48} aria-hidden="true" />,
      tono: tonoDeNivel(level),
      special: next == null,
      link: { href: "#hitos", label: "Ver hitos" },
    });
  }
  return notices;
}

const TIER_NAMES = ["Bronce", "Plata", "Oro", "Platino", "Diamante"];
/** Lo que falta para el siguiente nivel, sin el signo que llevan los porcentajes. */
const falta = (m: Milestone) => m.format(Math.max(0, (milestoneProgress(m).next ?? m.best) - m.best)).replace(/^\+/, "");
const nombreNivel = (nivel: number) => TIER_NAMES[nivel - 1] ?? `Nivel ${nivel}`;

/**
 * La medalla de un hito: la común de la web con su icono y el metal del nivel
 * conseguido (apagada si aún no hay ninguno). `nivel` la pinta de uno concreto.
 */
function Medalla({ m, nivel, tam = "peq", recien = false }: {
  m: Milestone;
  nivel?: number;
  tam?: "mini" | "peq" | "normal";
  recien?: boolean;
}) {
  const Icon = ICONS[m.id] ?? Trophy;
  return (
    <MedallaBase
      icono={<Icon aria-hidden="true" />}
      tono={tonoDeNivel(nivel ?? (m.locked ? 0 : milestoneProgress(m).level))}
      tam={tam}
      recien={recien}
    />
  );
}

/**
 * Qué hitos acaban de subir de nivel desde la última vez que se vio la pestaña.
 * Guarda en este navegador el nivel visto de cada uno; la primera vez no anima
 * nada (no hay con qué comparar). Es lo ÚNICO que mueve una medalla.
 */
const VISTOS = "tj-hitos-vistos";
function useRecienDesbloqueados(milestones: Milestone[]): Set<string> {
  const [recien, setRecien] = useState<Set<string>>(() => new Set());
  useEffect(() => {
    let vistos: Record<string, number> | null = null;
    try {
      const guardado = window.localStorage.getItem(VISTOS);
      vistos = guardado ? (JSON.parse(guardado) as Record<string, number>) : null;
    } catch {
      // Sin almacenamiento (modo privado): las medallas se quedan quietas.
      return;
    }
    const ahora: Record<string, number> = {};
    const nuevos = new Set<string>();
    for (const m of milestones) {
      const nivel = milestoneProgress(m).level;
      ahora[m.id] = nivel;
      if (vistos && nivel > (vistos[m.id] ?? 0)) nuevos.add(m.id);
    }
    // Se aplica en la siguiente vuelta, no dentro del efecto: así React no
    // pinta dos veces seguidas, y si el efecto se repite (modo estricto) el
    // primero se cancela antes de guardar y el segundo aún ve lo nuevo.
    const reloj = window.setTimeout(() => {
      try { window.localStorage.setItem(VISTOS, JSON.stringify(ahora)); } catch { /* sin almacenamiento */ }
      if (nuevos.size) setRecien(nuevos);
    }, 0);
    return () => window.clearTimeout(reloj);
  }, [milestones]);
  return recien;
}

function Barra({ valor, etiqueta }: { valor: number; etiqueta?: string }) {
  const accesible = etiqueta
    ? { role: "progressbar", "aria-valuemin": 0, "aria-valuemax": 100, "aria-valuenow": Math.round(valor), "aria-label": etiqueta }
    : { "aria-hidden": true };
  return <span className="dn-barra" {...accesible}><i style={{ width: `${valor}%` }} /></span>;
}

/** En el Resumen: el hito más cercano, los tres siguientes y el acceso a todos. */
export function TjMilestoneTeaser({ milestones, onOpen }: { milestones: Milestone[]; onOpen: () => void }) {
  const pick = nextMilestone(milestones);
  const reached = milestones.reduce((s, m) => s + m.reachedAt.filter(Boolean).length, 0);
  const total = milestones.reduce((s, m) => s + m.tiers.length, 0);
  if (!pick) return null;
  const { m, p } = pick;
  const note = m.tierNotes?.[p.level];
  // Los tres siguientes más cerca de su próximo nivel (sin el principal).
  const despues = milestones
    .filter(x => !x.locked && x.id !== m.id)
    .map(x => ({ x, q: milestoneProgress(x) }))
    .filter(({ q }) => q.next != null)
    .sort((a, b) => b.q.progress - a.q.progress)
    .slice(0, 3);

  return (
    <section className="dn-hoja djt-aviso">
      <header className="dn-hoja-cab">
        <h2 className="dn-h2">Próximo hito</h2>
        <span className="dn-rotulo">{reached} de {total} niveles</span>
      </header>

      <div className="djt-aviso-hito">
        <Medalla m={m} nivel={p.level + 1} />
        <div>
          <h3 className="dn-h3">{m.title}</h3>
          <p className="dn-detalle">{m.desc}</p>
        </div>
      </div>
      <p className="djt-aviso-avance">
        <strong className="dn-numero">{m.format(m.best)} <small>de {m.format(p.next!)}</small></strong>
        <span className="dn-detalle">te faltan {falta(m)} para {nombreNivel(p.level + 1).toLowerCase()}</span>
      </p>
      <Barra valor={p.progress} etiqueta={`Progreso hacia el nivel ${p.level + 1}`} />
      {note && <p className="dn-detalle djt-aviso-nota">Al llegar: {note.charAt(0).toLowerCase() + note.slice(1)}.</p>}

      {despues.length > 0 && (
        <ul className="dn-filas djt-aviso-mas" aria-label="Y después">
          {despues.map(({ x, q }) => (
            <li key={x.id} className="dn-fila">
              <b className="dn-crece">{x.title}</b>
              <Barra valor={q.progress} />
              <span className="djt-aviso-cifra">{x.format(x.best)} de {x.format(q.next!)}</span>
            </li>
          ))}
        </ul>
      )}

      <div className="djt-aviso-pie">
        <Tecla color="blanca" tamano="peq" className="pb-tecla-linea" onClick={onOpen}>Ver todos los hitos</Tecla>
      </div>
    </section>
  );
}

// ─────────────────────────── La ventana de un hito ───────────────────────────

/** Todo lo de un hito: su avance, sus niveles con la fecha en que cayeron y la mejor marca. */
function VentanaHito({ m, onClose, onDefineCapital }: { m: Milestone; onClose: () => void; onDefineCapital: () => void }) {
  const { level, next, progress } = milestoneProgress(m);
  const caja = useRef<HTMLDivElement>(null);
  const titulo = useId();

  // La página de detrás no se mueve, y al cerrar el foco vuelve a su fila.
  useEffect(() => {
    const antes = document.activeElement;
    const soltar = bloquearScroll();
    caja.current?.focus();
    return () => {
      soltar();
      if (antes instanceof HTMLElement) antes.focus({ preventScroll: true });
    };
  }, []);

  function teclas(e: KeyboardEvent<HTMLDivElement>) {
    if (e.key === "Escape") { e.stopPropagation(); onClose(); return; }
    if (e.key !== "Tab" || !caja.current) return;
    const focos = caja.current.querySelectorAll<HTMLElement>("button, a[href]");
    const primero = focos[0];
    const ultimo = focos[focos.length - 1];
    if (e.shiftKey && (document.activeElement === primero || document.activeElement === caja.current)) { e.preventDefault(); ultimo.focus(); }
    else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primero.focus(); }
  }

  return createPortal(
    <div className="dn-velo" onClick={onClose}>
      <div
        className="dn-ventana djt-ventana" style={{ "--dn-c": "var(--azul-o)" } as CSSProperties}
        ref={caja} role="dialog" aria-modal="true" aria-labelledby={titulo} tabIndex={-1}
        onClick={e => e.stopPropagation()} onKeyDown={teclas}
      >
        <header className="djt-ventana-cab">
          <Medalla m={m} tam="normal" />
          <div>
            <h2 className="dn-h2" id={titulo}>{m.title}</h2>
            <p className="dn-sub">{m.desc}</p>
          </div>
          <button type="button" className="dn-icono" aria-label="Cerrar" onClick={onClose}><X size={20} strokeWidth={2.6} aria-hidden="true" /></button>
        </header>

        {m.locked ? (
          <div className="dn-aviso">
            <span>{m.locked}.</span>
            <Tecla color="amarillo" tamano="peq" onClick={() => { onClose(); onDefineCapital(); }}>Definir capital inicial</Tecla>
          </div>
        ) : (
          <div className="djt-ventana-avance">
            <strong className="dn-numero">{m.format(m.best)}{next != null && <small> de {m.format(next)}</small>}</strong>
            <Barra valor={progress} etiqueta={next == null ? `${m.title}: completado` : `${m.title}: progreso hacia ${m.format(next)}`} />
            <span className="dn-detalle">
              {next != null
                ? `Te faltan ${falta(m)} para ${nombreNivel(level + 1).toLowerCase()}.`
                : "Todos los niveles conseguidos."}
              {m.current !== m.best && ` Ahora mismo: ${m.format(m.current).replace(" ", "\u00a0")}.`}
            </span>
          </div>
        )}

        <ol className="dn-filas" aria-label="Niveles">
          {m.tiers.map((tier, i) => {
            const fecha = m.reachedAt[i];
            return (
              <li key={tier} className={`dn-fila djt-nivel${fecha ? "" : " is-pendiente"}`}>
                <Medalla m={m} nivel={fecha ? i + 1 : 0} tam="mini" />
                <span className="dn-crece">
                  <b>{nombreNivel(i + 1)}</b>
                  {m.tierNotes?.[i] && <span className="dn-detalle">{m.tierNotes[i]}</span>}
                </span>
                <span className="djt-nivel-dato">
                  <b>{m.format(tier)}</b>
                  <span className="dn-detalle">{fecha ? dateLong(fecha) : i === level && !m.locked ? "siguiente" : "pendiente"}</span>
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </div>,
    document.body,
  );
}

// ─────────────────────────── La pestaña ───────────────────────────

/** La fila de un hito: su medalla, su avance y el nivel. Al pulsarla se abre su ventana. */
function FilaHito({ m, recien, onOpen }: { m: Milestone; recien: boolean; onOpen: () => void }) {
  const { level, next, progress } = milestoneProgress(m);
  return (
    <li>
      <button type="button" className="djt-hito" aria-haspopup="dialog" onClick={onOpen}>
        <Medalla m={m} recien={recien} />
        <span className="djt-hito-texto">
          <b className="dn-h3">{m.title}</b>
          <span className="dn-detalle">{m.desc}</span>
        </span>
        <span className="djt-hito-avance">
          {m.locked ? <span className="dn-detalle">{m.locked}</span> : (
            <>
              <span className="djt-hito-cifras">
                <b>{m.format(m.best)}{next != null && ` de ${m.format(next)}`}</b>
                <span>{next != null ? `faltan ${falta(m)}` : "completo"}</span>
              </span>
              <Barra valor={progress} />
            </>
          )}
        </span>
        <span className="djt-hito-nivel">
          <b>{m.locked ? "Bloqueado" : level ? nombreNivel(level) : "Sin estrenar"}</b>
          {recien
            ? <span className="pb-etiqueta pb-etiqueta--amarilla">Nuevo nivel</span>
            : <span className="dn-detalle">{level} de {m.tiers.length} niveles</span>}
        </span>
        <ChevronRight className="djt-hito-ir" size={20} strokeWidth={2.4} aria-hidden="true" />
      </button>
    </li>
  );
}

const ESTADO_MES: Record<string, string> = {
  ok: "Mes válido en verde",
  red: "Mes válido, pero en rojo",
  few: `Menos de ${VIVIR_MIN_OPS} operaciones`,
  empty: "Sin operaciones",
};

/** El súper hito, en tinta: qué es, cómo llevas sus cuatro reglas y los últimos doce meses cerrados. */
function SuperHito({ m, trades, now, recien }: { m: Milestone; trades: Trade[]; now: Date; recien: boolean }) {
  const done = milestoneProgress(m).next == null;
  const win = vivirWindow(trades, now);
  const faltan = VIVIR_MONTHS - win.run;
  const cierre = new Date(now.getFullYear(), now.getMonth() + 1, 1);
  const esteMes = trades.filter(t => {
    const d = new Date(t.date);
    return d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth();
  });
  const pnlMes = esteMes.reduce((s, t) => s + t.pnl, 0);
  const faltanOps = Math.max(0, VIVIR_MIN_OPS - esteMes.length);
  const mes = MONTHS[now.getMonth()];

  const rules: { id: string; ok: boolean; cifra: ReactNode; texto: string; nota: string }[] = [
    {
      id: "meses", ok: done,
      cifra: `${done ? VIVIR_MONTHS : win.run} de ${VIVIR_MONTHS}`,
      texto: "meses seguidos",
      nota: done ? "conseguido" : faltan === 1 ? "te falta 1" : `te faltan ${faltan}`,
    },
    {
      id: "ops", ok: done || (win.run > 0 && win.months.slice(-win.run).every(x => x.n >= VIVIR_MIN_OPS)),
      cifra: `${VIVIR_MIN_OPS} o más`,
      texto: "operaciones cada mes",
      nota: faltanOps ? `este mes llevas ${esteMes.length}` : "este mes ya cuenta",
    },
    {
      id: "beneficio", ok: win.sum > 0,
      cifra: "> 0 $",
      texto: "de beneficio en el año",
      nota: `llevas ${pnlStr(win.sum).replace(" ", "\u00a0")}`,
    },
    {
      id: "rojos", ok: win.reds <= VIVIR_MAX_RED,
      cifra: <><span aria-hidden="true">≤ </span><span className="sr-only">como mucho </span>{VIVIR_MAX_RED}</>,
      texto: "meses en rojo",
      nota: `llevas ${win.reds}`,
    },
  ];

  return (
    <section className="djt-super" aria-labelledby="djt-super-tit">
      <header className="djt-super-cab">
        <div>
          <p className="djt-super-sobre">{done ? "Súper hito conseguido" : "El súper hito"}</p>
          <h2 id="djt-super-tit">Conseguiste <span>vivir del trading</span></h2>
        </div>
        <p className="djt-super-sub">
          {recien && <span className="pb-etiqueta pb-etiqueta--amarilla">Nuevo</span>}
          {done
            ? "Un año entero viviendo de tu método. Muy pocos llegan aquí, y es tuyo para siempre."
            : "El reto definitivo del Diario: un año entero operando con método y en beneficio."}
        </p>
      </header>

      <ul className="djt-super-reglas">
        {rules.map(r => (
          <li key={r.id}>
            <strong>{r.cifra}</strong>
            <span>{r.texto}</span>
            <small>{r.ok && <Check size={16} strokeWidth={3.2} aria-hidden="true" />}{r.nota}<span className="sr-only">{r.ok ? " (cumplida)" : " (pendiente)"}</span></small>
          </li>
        ))}
      </ul>

      <ol className="djt-super-meses" aria-label="Los últimos doce meses cerrados">
        {win.months.map(x => (
          <li
            key={x.key}
            className={`is-${done ? "ok" : x.status}`}
            title={`${x.label}: ${ESTADO_MES[x.status]}${x.n ? ` · ${x.n} op. · ${pnlStr(x.pnl)}` : ""}`}
          >
            <i aria-hidden="true">
              {done || x.status === "ok" ? <Check size={18} strokeWidth={3.2} /> : x.status === "red" ? <Minus size={18} strokeWidth={3.2} /> : null}
            </i>
            <span>{x.label}</span>
            <span className="sr-only">: {ESTADO_MES[x.status]}</span>
          </li>
        ))}
      </ol>

      {!done && (
        <p className="djt-super-pie">
          <b>{mes.charAt(0).toUpperCase() + mes.slice(1)} cierra el 1 de {MONTHS[cierre.getMonth()]}.</b>{" "}
          {faltanOps
            ? `Te ${faltanOps === 1 ? "falta 1 operación" : `faltan ${faltanOps} operaciones`} para que el mes cuente`
            : `El mes ya cuenta, con ${esteMes.length} operaciones`}
          {esteMes.length ? <>, y va en <b className={signo(toneOf(pnlMes)).trim() || undefined}>{pnlStr(pnlMes)}</b>.</> : "."}
        </p>
      )}
    </section>
  );
}

/**
 * La pestaña Hitos: cuánto llevas y tu siguiente medalla, el súper hito y los
 * hitos por familia, cada uno en su fila.
 */
export default function TjMilestones({ milestones, trades, now, onDefineCapital }: {
  milestones: Milestone[];
  trades: Trade[];
  now: Date;
  onDefineCapital: () => void;
}) {
  const recien = useRecienDesbloqueados(milestones);
  const [abierto, setAbierto] = useState<string | null>(null);
  useSonidoVentana(abierto != null);
  const reached = milestones.reduce((s, m) => s + milestoneProgress(m).level, 0);
  const total = milestones.reduce((s, m) => s + m.tiers.length, 0);
  const unlocked = milestones.filter(m => milestoneProgress(m).level > 0).length;
  const completed = milestones.filter(m => milestoneProgress(m).next == null).length;
  const legend = milestones.find(m => m.group === "leyenda");
  const pick = nextMilestone(milestones);
  const elegido = milestones.find(m => m.id === abierto);
  // Cuántas medallas tienes de cada metal: el nivel MÁS ALTO de cada hito.
  const porMetal = TIER_NAMES.map((nombre, i) => ({
    nombre,
    n: milestones.filter(m => m.group !== "leyenda" && Math.min(milestoneProgress(m).level, 5) === i + 1).length,
  }));

  return (
    <div className="dn-pila">
      <section className="dn-hoja">
        <div className="djt-resumen">
          <div>
            <h2 className="dn-h2">{unlocked === 0 ? "Tu primera medalla te está esperando" : `${unlocked} de ${milestones.length} hitos estrenados`}</h2>
            <p className="dn-sub">{reached} de {total} niveles conseguidos</p>
            <Barra valor={total ? (reached / total) * 100 : 0} etiqueta="Niveles conseguidos" />
          </div>
          <div className="djt-resumen-siguiente">
            {pick ? (
              <>
                <span className="dn-rotulo">Tu siguiente medalla</span>
                <div className="djt-aviso-hito">
                  <Medalla m={pick.m} nivel={pick.p.level + 1} />
                  <div>
                    <b className="dn-h3">{pick.m.title}</b>
                    <p className="dn-detalle">{nombreNivel(pick.p.level + 1)}: te faltan {falta(pick.m)}</p>
                  </div>
                </div>
              </>
            ) : (
              <p className="dn-sub">Define tu capital o apunta operaciones para estrenar tu primera medalla.</p>
            )}
          </div>
        </div>
        <ul className="djt-metales" aria-label="Tus medallas por metal">
          {porMetal.map(x => (
            <li key={x.nombre}><b className="dn-numero">{x.n}</b><span className="dn-rotulo">{x.nombre}</span></li>
          ))}
          <li><b className="dn-numero">{completed}</b><span className="dn-rotulo">{completed === 1 ? "Completo" : "Completos"}</span></li>
        </ul>
      </section>

      {legend && <SuperHito m={legend} trades={trades} now={now} recien={recien.has(legend.id)} />}

      {GROUPS.map(g => {
        const delGrupo = milestones.filter(m => m.group === g.id);
        const estrenados = delGrupo.filter(m => milestoneProgress(m).level > 0).length;
        return (
          <section key={g.id} className="dn-hoja">
            <header className="dn-hoja-cab">
              <div>
                <h2 className="dn-h2">{g.title}</h2>
                <p className="dn-sub">{g.sub}</p>
              </div>
              <span className="dn-rotulo">{estrenados} de {delGrupo.length} estrenados</span>
            </header>
            <ul className="dn-filas djt-lista">
              {delGrupo.map(m => <FilaHito key={m.id} m={m} recien={recien.has(m.id)} onOpen={() => setAbierto(m.id)} />)}
            </ul>
          </section>
        );
      })}

      {elegido && <VentanaHito m={elegido} onClose={() => setAbierto(null)} onDefineCapital={onDefineCapital} />}
    </div>
  );
}
