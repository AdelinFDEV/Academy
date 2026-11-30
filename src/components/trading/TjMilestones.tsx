"use client";

import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { motion, type Variants } from "framer-motion";
import { Trophy, Lock, Check, Minus, ArrowRight, Compass, TrendingUp } from "lucide-react";
import Image from "next/image";
import { SUPERHITO_PEGATINA } from "@/lib/logros";
import Tecla from "@/components/cuaderno/Tecla";
import MedallaBase, { tonoDeNivel } from "@/components/cuaderno/Medalla";
import type { UnlockNotice } from "@/components/BadgeNotifier";
import { DIARIO_ICONS as ICONS } from "@/lib/logros";
import { MONTHS, dateLong, pnlStr } from "./tjFormat";
import {
  VIVIR_MAX_RED, VIVIR_MIN_OPS, VIVIR_MONTHS, milestoneProgress, nextMilestone, parseStoredLevels, vivirWindow,
  type Milestone, type MilestoneGroup, type Trade,
} from "./tjStats";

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
    // El súper hito, con su dibujo y su propio encabezado (23-11-2026).
    if (m.group === "leyenda") {
      notices.push({
        id: `hito-${m.id}-${level}`,
        eyebrow: "¡Súper hito conseguido!",
        label: m.title,
        condition: tierText(m, level),
        reward: "Eres una leyenda de la academia, para siempre",
        bigIcon: <Image src={SUPERHITO_PEGATINA} alt="" width={160} height={170} className="icono-superhito" draggable={false} />,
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

// ─────────────────────────── Las medallas ───────────────────────────

/*
 * Cada hito es una MEDALLA (30-11-2026, pedido por el admin: «iconos de mucha
 * más alta calidad» y una pestaña que dé ganas de completarlos). Es un SVG
 * propio por capas —la cinta, el canto dentado, el disco de metal, el brillo y
 * el icono grabado— y su METAL dice el nivel al que has llegado: bronce, plata,
 * oro, platino y diamante. Sin ningún nivel, o bloqueada, sale en gris con su
 * candado. Sustituye a las pegatinas de colores de antes.
 *
 * 🔴 Solo se mueven las DESBLOQUEADAS (con algún nivel): flotan y les cruza un
 * brillo, por CSS. Las apagadas están quietas. Y la primera vez que se ve la
 * pestaña con un nivel nuevo, esa medalla además salta y gira, una vez (ver
 * `useRecienDesbloqueados`).
 */

const TIER_NAMES = ["Bronce", "Plata", "Oro", "Platino", "Diamante"];

type Phase = "locked" | "sealed" | "active" | "done";

function phaseOf(m: Milestone): Phase {
  if (m.locked) return "locked";
  const { level, next } = milestoneProgress(m);
  if (next == null) return "done";
  return level ? "active" : "sealed";
}

/** Variables CSS en línea. */
const vars = (v: Record<string, string>) => v as CSSProperties;

/**
 * La medalla de un hito: la común de la web (`cuaderno/Medalla`) con el icono
 * del hito y el metal de su nivel (1 bronce … 5 diamante, 0 apagada). `metal`
 * la pinta de un nivel concreto (la escalera, «tu siguiente medalla»); sin él,
 * es la del nivel conseguido, y entonces está viva: flota y brilla.
 */
function Medalla({ m, metal, tam = "normal", recien = false }: {
  m: Milestone;
  metal?: number;
  tam?: "mini" | "normal" | "grande";
  recien?: boolean;
}) {
  const Icon = ICONS[m.id] ?? Trophy;
  const phase = phaseOf(m);
  const nivel = metal ?? (phase === "locked" || phase === "sealed" ? 0 : milestoneProgress(m).level);
  const viva = metal == null && nivel > 0 && tam !== "mini";
  return (
    <MedallaBase
      icono={<Icon aria-hidden="true" />}
      tono={tonoDeNivel(nivel)}
      tam={tam}
      recien={recien}
      className={viva ? "is-viva" : undefined}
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

/** Versión del Resumen: el hito más cercano, con su medalla, su barra y acceso a todos. */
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
    <section className="dj-hoja djh-teaser">
      <header className="djh-teaser-cab">
        <div>
          <span className="dj-etq">Lo que tienes más cerca</span>
          <h3>Próximo hito</h3>
        </div>
        <span className="djh-teaser-cuenta">
          <Trophy size={14} strokeWidth={2.6} aria-hidden="true" />
          <b>{reached}</b> de {total} niveles
        </span>
      </header>

      <div className="djh-teaser-principal">
        <div className="djh-teaser-cuerpo">
          <Medalla m={m} />
          <div className="djh-teaser-texto">
            <span className="dj-etq">Nivel {p.level + 1} de {m.tiers.length}</span>
            <h4>{m.title}</h4>
            <p>{m.desc}</p>
          </div>
          <span className="djh-teaser-pct" aria-hidden="true">{Math.round(p.progress)}<small>%</small></span>
        </div>
        <div className="dj-barra djh-teaser-barra" style={vars({ "--c": "var(--amarillo)" })} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(p.progress)} aria-label={`Progreso hacia el nivel ${p.level + 1}`}>
          <i style={{ width: `${p.progress}%` }} />
        </div>
        <div className="djh-progreso">
          <strong className="dj-cifra">{m.format(m.best)} <span>/ {m.format(p.next!)}</span></strong>
          <span className="dj-nota">te faltan {m.format(Math.max(0, p.next! - m.best))}</span>
        </div>
        {note && <p className="djh-nota">Al llegar: {note.toLowerCase()}.</p>}
      </div>

      {despues.length > 0 && (
        <div className="djh-teaser-mas">
          <span className="dj-etq">Y después</span>
          <ul>
            {despues.map(({ x, q }) => {
              const Icon = ICONS[x.id] ?? Trophy;
              return (
                <li key={x.id}>
                  <span className="djh-teaser-mas-ic" aria-hidden="true"><Icon size={14} strokeWidth={2.6} /></span>
                  <span className="djh-teaser-mas-nombre">{x.title}</span>
                  <span className="djh-teaser-mas-barra" aria-hidden="true"><i style={{ width: `${q.progress}%` }} /></span>
                  <span className="djh-teaser-mas-cifra">{x.format(x.best)} / {x.format(q.next!)}</span>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      <div className="djh-teaser-pie">
        <Tecla color="amarillo" tamano="peq" onClick={onOpen}>
          Ver todos los hitos <ArrowRight size={14} strokeWidth={3} aria-hidden="true" />
        </Tecla>
      </div>
    </section>
  );
}

// ─────────────────────────── Pestaña Hitos ───────────────────────────

/**
 * La tarjeta de un hito: su medalla del metal conseguido, lo que llevas, lo que
 * falta para el siguiente metal y la escalera de niveles con sus cinco medallas.
 */
function MilestoneCard({ m, recien, onDefineCapital }: { m: Milestone; recien: boolean; onDefineCapital: () => void }) {
  const { level, next, progress } = milestoneProgress(m);
  const phase = phaseOf(m);
  const lastDate = level ? m.reachedAt[level - 1] : null;
  const noteNext = m.tierNotes?.[level];
  const estado = phase === "locked" ? "Bloqueado"
    : phase === "sealed" ? "Por estrenar"
    : phase === "done" ? "Completado"
    : TIER_NAMES[level - 1] ?? `Nivel ${level}`;
  const siguienteMetal = TIER_NAMES[level] ?? `Nivel ${level + 1}`;

  return (
    <motion.article className={`djt-hito is-${phase} is-t${phase === "locked" || phase === "sealed" ? 0 : Math.min(level, 5)}${recien ? " is-recien" : ""}`} variants={cardVariants}>
      {phase === "done" && <span className="djt-hito-cinta" aria-hidden="true">Completo</span>}
      {recien && <span className="djt-hito-nuevo">¡Nuevo nivel!</span>}

      <header className="djt-hito-cab">
        <Medalla m={m} tam="grande" recien={recien} />
        <div className="djt-hito-titulo">
          <span className="djt-hito-estado">{estado}</span>
          <h4>{m.title}</h4>
          <p>{m.desc}</p>
        </div>
      </header>

      {m.locked ? (
        <div className="djt-hito-bloqueado">
          <p>{m.locked}.</p>
          <Tecla color="azul" tamano="peq" onClick={onDefineCapital}>Definir capital inicial</Tecla>
        </div>
      ) : (
        <>
          {/* Lo que llevas y lo que falta para el siguiente metal. */}
          <div className="djt-hito-avance">
            <div className="djt-hito-cifras">
              <strong className="dj-cifra">{m.format(m.best)}</strong>
              {next != null
                ? <span>de <b>{m.format(next)}</b> para {siguienteMetal.toLowerCase()}</span>
                : <span>todos los niveles conseguidos</span>}
            </div>
            <div
              className="djt-hito-barra"
              role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(phase === "done" ? 100 : progress)}
              aria-label={next == null ? `${m.title}: completado` : `${m.title}: progreso hacia ${m.format(next)}`}
            >
              <i style={{ width: `${phase === "done" ? 100 : progress}%` }} />
            </div>
          </div>

          {/* La escalera: una medalla pequeña por nivel, con su marca. */}
          <ol className="djt-escalera" aria-label="Niveles">
            {m.tiers.map((tier, i) => {
              const hecho = !!m.reachedAt[i];
              const esSiguiente = !hecho && i === level;
              const nombre = TIER_NAMES[i] ?? `Nivel ${i + 1}`;
              return (
                <li
                  key={tier}
                  className={hecho ? "is-hecho" : esSiguiente ? "is-siguiente" : undefined}
                  title={hecho ? `${nombre}: conseguido el ${dateLong(m.reachedAt[i]!)}` : `${nombre}: ${m.format(tier)}`}
                >
                  <Medalla m={m} metal={hecho ? Math.min(i + 1, 5) : 0} tam="mini" />
                  <b>{m.format(tier)}</b>
                  <small>{nombre}</small>
                </li>
              );
            })}
          </ol>

          <p className="djt-hito-pie">
            {next != null && noteNext ? `Al llegar: ${noteNext.toLowerCase()}. ` : ""}
            {lastDate ? `Último nivel, el ${dateLong(lastDate)}.` : "Aún sin estrenar."}
            {m.current !== m.best && ` Ahora mismo: ${m.format(m.current)}.`}
          </p>
        </>
      )}
    </motion.article>
  );
}

/**
 * El súper hito, la pieza estrella de la pestaña (rehecho el 30-11-2026): un
 * bloque de tinta oscura con brillo dorado, el dibujo del súper hito dentro de
 * un anillo que se llena con los meses conseguidos, las tres reglas como un
 * contrato que se va cumpliendo y el camino de los doce meses, de nodo en nodo,
 * hasta la meta.
 */
function LegendCard({ m, trades, now, recien }: { m: Milestone; trades: Trade[]; now: Date; recien: boolean }) {
  const done = milestoneProgress(m).next == null;
  const win = vivirWindow(trades, now);
  const STATUS: Record<string, string> = {
    ok: "Mes válido en verde",
    red: "Mes válido, pero en rojo",
    few: `Menos de ${VIVIR_MIN_OPS} operaciones`,
    empty: "Sin operaciones",
  };
  const faltan = VIVIR_MONTHS - win.run;
  const cierre = new Date(now.getFullYear(), now.getMonth() + 1, 1);
  const esteMes = trades.filter(t => {
    const d = new Date(t.date);
    return d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth();
  });
  const pnlMes = esteMes.reduce((s, t) => s + t.pnl, 0);
  const faltanOps = Math.max(0, VIVIR_MIN_OPS - esteMes.length);
  const meses = done ? VIVIR_MONTHS : win.run;

  // Las cuatro reglas, como en la página de Logros, pero vivas: cada ficha
  // dice cómo la llevas y se enciende cuando la cumples.
  const rules: { id: string; ok: boolean; cifra: ReactNode; texto: string; nota: string }[] = [
    {
      id: "meses", ok: done,
      cifra: <>{meses}<small>/{VIVIR_MONTHS}</small></>,
      texto: "meses seguidos",
      nota: done ? "conseguido" : faltan === 1 ? "te falta 1" : `te faltan ${faltan}`,
    },
    {
      id: "ops", ok: done || (win.run > 0 && win.months.slice(-win.run).every(x => x.n >= VIVIR_MIN_OPS)),
      cifra: <>{VIVIR_MIN_OPS}+</>,
      texto: "operaciones cada mes",
      nota: faltanOps ? `este mes llevas ${esteMes.length}` : "este mes ya cuenta",
    },
    {
      id: "beneficio", ok: win.sum > 0,
      cifra: <TrendingUp className="djt-super-regla-icono" size={32} strokeWidth={3} aria-hidden="true" />,
      texto: "el año en beneficio",
      nota: `llevas ${pnlStr(win.sum)}`,
    },
    {
      id: "rojos", ok: win.reds <= VIVIR_MAX_RED,
      cifra: <><span className="djt-super-regla-signo" aria-hidden="true">≤</span><span className="sr-only">como mucho </span>{VIVIR_MAX_RED}</>,
      texto: "meses en rojo",
      nota: `llevas ${win.reds}`,
    },
  ];

  return (
    <motion.section className={`djt-super${done ? " is-hecho" : ""}${recien ? " is-recien" : ""}`} variants={cardVariants} aria-labelledby="djt-super-tit">
      {/* El fondo: polvo dorado que sube. Los rayos van detrás de la pegatina. */}
      <span className="djt-super-polvo" aria-hidden="true">
        {Array.from({ length: 14 }, (_, i) => <i key={i} style={vars({ "--i": String(i) })} />)}
      </span>

      <div className="djt-super-emblema">
        <span className="djt-super-rayos" aria-hidden="true" />
        <Image src={SUPERHITO_PEGATINA} alt="" width={640} height={678} className="djt-super-dibujo" draggable={false} />
        {!done && <span className="djt-super-candado" aria-hidden="true"><Lock size={18} strokeWidth={3} /></span>}
      </div>

      <div className="djt-super-texto">
        <span className="djt-super-cinta">{done ? "Leyenda de la academia" : "Solo para leyendas"}</span>
        <span className="djt-super-etiqueta">{done ? "Súper hito conseguido" : "El súper hito · la mayor maestría de la web"}</span>
        <h3 id="djt-super-tit" className="djt-super-titulo">
          Conseguiste <span className="djt-super-oro">vivir del trading</span>
        </h3>
        <p className="djt-super-sub">
          {done
            ? "Un año entero viviendo de tu método. Muy pocos llegan aquí, y es tuyo para siempre."
            : "El reto definitivo del Diario de Trading: un año entero operando con método y en beneficio. Lo que separa a quien prueba de quien vive de esto."}
        </p>
        <ul className="djt-super-reglas">
          {rules.map(r => (
            <li key={r.id} className={r.ok ? "is-ok" : undefined}>
              <span className="djt-super-regla-cifra">{r.cifra}</span>
              <span>{r.texto}</span>
              <small>{r.nota}</small>
              {r.ok && <i className="djt-super-regla-ok" aria-hidden="true"><Check size={12} strokeWidth={4} /></i>}
              <span className="sr-only">{r.ok ? " (cumplida)" : " (pendiente)"}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* El camino: doce meses, de nodo en nodo, hasta la meta. */}
      <div className="djt-super-camino">
        <ol>
          {win.months.map((x, i) => (
            <li
              key={x.key}
              className={`is-${done ? "hecho" : x.status}`}
              title={`${x.label}: ${STATUS[x.status]}${x.n ? ` · ${x.n} op. · ${pnlStr(x.pnl)}` : ""}`}
            >
              <span className="djt-super-nodo" aria-hidden="true">
                {done || x.status === "ok" ? <Check size={13} strokeWidth={3.4} /> : x.status === "red" ? <Minus size={13} strokeWidth={3.4} /> : i + 1}
              </span>
              <small>{x.label}</small>
              <span className="sr-only">: {STATUS[x.status]}</span>
            </li>
          ))}
          <li className={`is-meta${done ? " is-hecho" : ""}`}>
            <span className="djt-super-nodo" aria-hidden="true"><Trophy size={16} strokeWidth={2.6} /></span>
            <small>Meta</small>
          </li>
        </ol>
      </div>

      <p className="djt-super-siguiente">
        {done ? (
          <>Un año entero viviendo de tu método. <b>Es tuyo para siempre.</b></>
        ) : (
          <>
            <b>{MONTHS[now.getMonth()]} cierra el 1 de {MONTHS[cierre.getMonth()]}.</b>{" "}
            {faltanOps
              ? `Te faltan ${faltanOps} ${faltanOps === 1 ? "operación" : "operaciones"} para que el mes cuente`
              : `El mes ya cuenta, con ${esteMes.length} operaciones`}
            {esteMes.length ? `, y va en ${pnlStr(pnlMes)}.` : "."}
          </>
        )}
      </p>
    </motion.section>
  );
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 320, damping: 28 } },
};

const gridVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05, delayChildren: 0.04 } },
};

const GRUPO_ICONO: Record<string, typeof Trophy> = { proceso: Compass, resultado: TrendingUp };

/**
 * La pestaña Hitos, rehecha de cero el 30-11-2026 (pedido por el admin: que
 * impresione y dé ganas de completarlos). De arriba abajo:
 *   1. La vitrina: cuánto llevas (un anillo con los niveles), tus medallas por
 *      metal y la siguiente que tienes a tiro, con lo que le falta.
 *   2. El súper hito, la pieza estrella.
 *   3. Los hitos por grupo, cada uno con su medalla y su escalera de niveles.
 */
export default function TjMilestones({ milestones, trades, now, onDefineCapital }: {
  milestones: Milestone[];
  trades: Trade[];
  now: Date;
  onDefineCapital: () => void;
}) {
  const recien = useRecienDesbloqueados(milestones);
  const reached = milestones.reduce((s, m) => s + milestoneProgress(m).level, 0);
  const total = milestones.reduce((s, m) => s + m.tiers.length, 0);
  const unlocked = milestones.filter(m => milestoneProgress(m).level > 0).length;
  const completed = milestones.filter(m => milestoneProgress(m).next == null).length;
  const legend = milestones.find(m => m.group === "leyenda");
  const pick = nextMilestone(milestones);
  const pct = total ? Math.round((reached / total) * 100) : 0;
  // Cuántas medallas tienes de cada metal: el nivel MÁS ALTO de cada hito.
  const porMetal = TIER_NAMES.map((nombre, i) => ({
    nombre,
    n: milestones.filter(m => m.group !== "leyenda" && Math.min(milestoneProgress(m).level, 5) === i + 1).length,
  }));

  return (
    <motion.div className="djt" variants={gridVariants} initial="hidden" animate="show">
      {/* ── 1 · La vitrina ── */}
      <motion.section className="dj-hoja djt-vitrina" variants={cardVariants}>
        <div className="djt-vitrina-anillo" style={vars({ "--p": String(pct) })} role="img" aria-label={`${reached} de ${total} niveles conseguidos`}>
          <span>
            <strong>{pct}<small>%</small></strong>
            <em>{reached} de {total} niveles</em>
          </span>
        </div>

        <div className="djt-vitrina-texto">
          <span className="dj-etq">Tu vitrina</span>
          <h3>
            {unlocked === 0
              ? <>Tu primera medalla te está <span className="fluor">esperando</span></>
              : <>Llevas <span className="fluor">{unlocked} de {milestones.length}</span> hitos estrenados</>}
          </h3>
          <ul className="djt-vitrina-metales" aria-label="Tus medallas por metal">
            {porMetal.map((x, i) => (
              <li key={x.nombre} className={`is-t${i + 1}${x.n ? "" : " is-cero"}`}>
                <i aria-hidden="true" />
                <b>{x.n}</b>
                <span>{x.nombre}</span>
              </li>
            ))}
            <li className={`is-completos${completed ? "" : " is-cero"}`}>
              <i aria-hidden="true"><Check size={11} strokeWidth={3.6} /></i>
              <b>{completed}</b>
              <span>{completed === 1 ? "Completo" : "Completos"}</span>
            </li>
          </ul>
        </div>

        {/* La siguiente medalla, a tiro. */}
        <div className="djt-vitrina-siguiente">
          <span className="dj-etq">{pick ? "Tu siguiente medalla" : "Para empezar"}</span>
          {pick ? (
            <>
              <div className="djt-siguiente-cab">
                <Medalla m={pick.m} metal={Math.min(pick.p.level + 1, 5)} />
                <div>
                  <b>{pick.m.title}</b>
                  <small>{TIER_NAMES[pick.p.level] ?? `Nivel ${pick.p.level + 1}`} · te faltan {pick.m.format(Math.max(0, pick.p.next! - pick.m.best))}</small>
                </div>
              </div>
              <div className="djt-hito-barra" aria-hidden="true"><i style={{ width: `${pick.p.progress}%` }} /></div>
              <span className="djt-siguiente-pct">{Math.round(pick.p.progress)} % hecho</span>
            </>
          ) : (
            <p>Define tu capital o apunta operaciones para estrenar tu primera medalla.</p>
          )}
        </div>
      </motion.section>

      {/* ── 2 · El súper hito ── */}
      {legend && <LegendCard m={legend} trades={trades} now={now} recien={recien.has(legend.id)} />}

      {/* ── 3 · Los hitos, por grupo ── */}
      {GROUPS.map(g => {
        const delGrupo = milestones.filter(m => m.group === g.id);
        const estrenados = delGrupo.filter(m => milestoneProgress(m).level > 0).length;
        const Icono = GRUPO_ICONO[g.id] ?? Trophy;
        return (
          <section key={g.id} className={`djt-grupo is-${g.id}`}>
            <header className="djt-grupo-cab">
              <span className="djt-grupo-ic" aria-hidden="true"><Icono size={20} strokeWidth={2.5} /></span>
              <div>
                <span className="dj-etq">{g.sub}</span>
                <h3>{g.title}</h3>
              </div>
              <span className="djt-grupo-cuenta"><b>{estrenados}</b> de {delGrupo.length} estrenados</span>
            </header>
            <motion.div className="djt-rejilla" variants={gridVariants}>
              {delGrupo.map(m => (
                <MilestoneCard key={m.id} m={m} recien={recien.has(m.id)} onDefineCapital={onDefineCapital} />
              ))}
            </motion.div>
          </section>
        );
      })}
    </motion.div>
  );
}
