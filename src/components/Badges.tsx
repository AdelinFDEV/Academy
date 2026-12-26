"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Crown, Star, X } from "lucide-react";
import {
  BADGE_DEFS, DIARIO_BADGE_DEFS, GUIDE_BADGE_DEFS, coleccionDeLogros, diarioLevel, isEarned, logroDeCurso,
  type BadgeDef, type BadgeStats,
} from "@/lib/logros";
import type { UnlockEventDetail } from "@/components/BadgeNotifier";
import Tecla from "@/components/cuaderno/Tecla";
import BotonPremium from "@/components/pub/BotonPremium";
import { bloquearScroll } from "@/lib/bloquearScroll";
import { MILESTONES, VIVIR_MAX_RED, VIVIR_MIN_OPS, VIVIR_MONTHS } from "@/components/trading/tjStats";
import PegatinaLogro, { colorDeLogro } from "@/components/panel/PegatinaLogro";
import RachaSemana from "@/components/panel/RachaSemana";
import { semanaDeRacha } from "@/lib/rachaSemana";
import { todayStr } from "@/lib/streak";
import { sonar } from "@/lib/sonidos";

/** El súper hito: el único hito del diario del grupo «leyenda». */
const SUPER_HITO = MILESTONES.find(m => m.group === "leyenda")?.id ?? "vivir";

/** Logros guardados: id → fecha. null = concedido en esta visita, aún sin fecha leída. */
type Earned = Map<string, string | null>;

type CategoryId = "actividad" | "guias" | "cursos" | "diario";

/** Un curso publicado y, si lo aprobó, cuándo y con qué nota. Lo calcula el servidor. */
export interface LogroCurso {
  slug: string;
  titulo: string;
  logro: string;
  color: string;
  conseguido: { fecha: string; nota: number } | null;
}

const notaTexto = (n: number) => n.toFixed(2).replace(/\.?0+$/, "").replace(".", ",");

const dateStr = (iso: string) =>
  new Date(iso).toLocaleDateString("es-ES", { day: "numeric", month: "short", year: "numeric" });

function progressOf(b: BadgeDef, stats: BadgeStats | null) {
  if (!b.progress || !stats) return null;
  const value = Math.min(stats[b.progress.stat], b.progress.target);
  return { value, target: b.progress.target, unit: b.progress.unit, pct: (value / b.progress.target) * 100 };
}

/** Fecha del nivel más reciente de un hito del diario. */
function diarioDate(earned: Earned, b: BadgeDef): string | null {
  let last: string | null = null;
  for (const [id, date] of earned) {
    if (b.diario && id.startsWith(`${b.id}-`) && date && (!last || date > last)) last = date;
  }
  return last;
}

type DatosLogro = {
  badge: BadgeDef;
  earned: Earned;
  ids: Set<string>;
  stats: BadgeStats | null;
  isPremium: boolean;
  /** Solo en los logros de curso: la nota final con la que se aprobó. */
  notaCurso?: number;
};

/** Un logro en la rejilla: su medalla, su nombre y, si lo tiene, cuándo o qué nivel. Al pulsarlo se abre su ficha. */
function LogroCard({ badge, earned, ids, isPremium, onAbrir }: Pick<DatosLogro, "badge" | "earned" | "ids" | "isPremium"> & { onAbrir: () => void }) {
  const got = isEarned(ids, badge);
  const fecha = earned.get(badge.id);
  let detalle: string | null = null;
  if (got && badge.diario) detalle = `Nivel ${diarioLevel(ids, badge)} de ${badge.diario.levels}`;
  else if (got) detalle = fecha ? dateStr(fecha) : "Recién conseguido";
  // Los del diario y los de los cursos piden Premium: a quien no lo tiene se le dice.
  const dePago = !got && !isPremium && Boolean(badge.diario || badge.cursoSlug);

  return (
    <li>
      <button type="button" className={`lo-logro${got ? " is-conseguido" : ""}`} onClick={onAbrir} aria-haspopup="dialog">
        <PegatinaLogro icono={badge.icon} color={colorDeLogro(badge)} conseguida={got} especial={badge.special} metal={badge.diario ? diarioLevel(ids, badge) : undefined} />
        <span className="lo-logro-nombre">{badge.label}</span>
        {!got && <span className="sr-only">(sin conseguir)</span>}
        {dePago && <span className="lo-logro-detalle lo-logro-premium"><Crown size={12} fill="currentColor" aria-hidden="true" /> Premium</span>}
        {detalle && <span className="lo-logro-detalle">{detalle}</span>}
      </button>
    </li>
  );
}

/**
 * La ficha de un logro, en una ventana: su medalla, si lo tiene (con la fecha y,
 * en un curso, la nota) o cómo va, lo que pide, su recompensa y a dónde ir para
 * conseguirlo. Al cerrarla, el foco vuelve al logro que la abrió.
 */
function FichaLogro({ badge, earned, ids, stats, isPremium, notaCurso, onCerrar }: DatosLogro & { onCerrar: () => void }) {
  const got = isEarned(ids, badge);
  const level = diarioLevel(ids, badge);
  const date = badge.diario ? diarioDate(earned, badge) : earned.get(badge.id) ?? null;
  const prog = !got ? progressOf(badge, stats) : null;
  const cerrar = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const antes = document.activeElement;
    const soltar = bloquearScroll();
    cerrar.current?.focus({ preventScroll: true });
    const alTeclear = (e: KeyboardEvent) => { if (e.key === "Escape") onCerrar(); };
    document.addEventListener("keydown", alTeclear);
    return () => {
      soltar();
      document.removeEventListener("keydown", alTeclear);
      if (antes instanceof HTMLElement) antes.focus({ preventScroll: true });
    };
  }, [onCerrar]);

  let estado: string;
  let pct: number | null = null;
  if (badge.diario) {
    estado = level ? `Nivel ${level} de ${badge.diario.levels}${date ? ` · ${dateStr(date)}` : ""}` : isPremium ? "Aún sin niveles" : "Bloqueado: es un hito del Diario de Trading, que entra en Premium";
    pct = (level / badge.diario.levels) * 100;
  } else if (got) {
    estado = `Conseguido${date ? ` el ${dateStr(date)}` : " ahora"}${notaCurso !== undefined ? ` · nota ${notaTexto(notaCurso)}` : ""}`;
  } else if (prog) {
    // Cuenta el récord, no la racha de hoy: por eso se dice.
    estado = `Tu récord: ${prog.value} de ${prog.target} ${prog.unit}`;
    pct = prog.pct;
  } else {
    estado = "Sin conseguir";
  }

  let accion: React.ReactNode = null;
  if (badge.guideSlug) {
    accion = <Tecla href={`/guias/${badge.guideSlug}`} color="amarillo">{got ? "Volver a la guía" : "Hacer el quiz de la guía"}</Tecla>;
  } else if (badge.cursoSlug) {
    accion = <Tecla href={`/cursos/${badge.cursoSlug}`} color="amarillo">{!got && isPremium ? "Hacer el curso" : "Ver el curso"}</Tecla>;
  } else if (badge.diario) {
    accion = isPremium ? <Tecla href="/dashboard/trading#hitos" color="amarillo">Abrir mi diario</Tecla> : <BotonPremium href="/premium" />;
  } else if (badge.id === "first-premium" && !isPremium) {
    accion = <BotonPremium href="/premium" />;
  }

  return createPortal(
    <div className="dn-velo" onClick={onCerrar}>
      <div className="dn-ventana" role="dialog" aria-modal="true" aria-labelledby="lo-ficha-nombre" onClick={(e) => e.stopPropagation()}>
        <div className="dn-ventana-cab">
          <PegatinaLogro icono={badge.bigIcon} color={colorDeLogro(badge)} conseguida={got} tamano="grande" especial={badge.special} metal={badge.diario ? level : undefined} />
          <button ref={cerrar} type="button" className="dn-icono" aria-label="Cerrar" onClick={onCerrar}>
            <X size={20} strokeWidth={2.4} aria-hidden="true" />
          </button>
        </div>
        <h2 id="lo-ficha-nombre" className="dn-h2">{badge.label}</h2>
        <p className={`lo-ficha-estado${got ? " dn-sube" : ""}`}>{estado}</p>
        {pct !== null && <span className="dn-barra" aria-hidden="true"><i style={{ width: `${pct}%` }} /></span>}
        <p className="lo-ficha-texto">{badge.condition}</p>
        {badge.reward && <p className="lo-ficha-texto"><b>Recompensa:</b> {badge.reward}</p>}
        {accion && <div className="dn-ventana-pie">{accion}</div>}
      </div>
    </div>,
    document.body,
  );
}

interface Props {
  initialStreak: number;
  initialMax: number;
  initialFeatured: boolean;
  initialEarned: { badge_id: string; unlocked_at: string }[];
  /** Premium: puede ganar los hitos del diario. Sin él los ve bloqueados. */
  showDiario: boolean;
  /** Un logro por curso publicado. Vacío si no hay cursos: la categoría no sale. */
  cursos?: LogroCurso[];
}

export default function Badges({ initialStreak, initialMax, initialFeatured, initialEarned, showDiario, cursos = [] }: Props) {
  const [streak, setStreak] = useState(initialStreak);
  const [maxStreak, setMaxStreak] = useState(initialMax);
  const [featured, setFeatured] = useState(initialFeatured);
  // Los logros de curso entran en el mismo mapa con el id `curso-<slug>`. No
  // vienen de `user_badges` sino del certificado, que solo emite el servidor.
  const [earned, setEarned] = useState<Earned>(() => new Map([
    ...initialEarned.map((b): [string, string] => [b.badge_id, b.unlocked_at]),
    ...cursos.filter(c => c.conseguido).map((c): [string, string] => [`curso-${c.slug}`, c.conseguido!.fecha]),
  ]));
  const cursoDefs = useMemo<BadgeDef[]>(() => cursos.map(logroDeCurso), [cursos]);
  const notaPorCurso = useMemo(
    () => new Map(cursos.filter(c => c.conseguido).map(c => [c.slug, c.conseguido!.nota])),
    [cursos],
  );
  const [stats, setStats] = useState<BadgeStats | null>(null);
  // El logro cuya ficha está abierta (su id), o null.
  const [abierto, setAbierto] = useState<string | null>(null);
  const abrir = (id: string) => { sonar("abrir"); setAbierto(id); };
  const cerrarFicha = useCallback(() => { sonar("cerrar"); setAbierto(null); }, []);
  // El día de hoy (zona de la academia) para pintar la semana de la racha. Se
  // fija al responder /api/streak, que acaba de apuntar la visita de hoy: así
  // la racha termina hoy y el HTML del servidor no depende de la hora.
  const [hoy, setHoy] = useState<string | null>(null);

  useEffect(() => {
    // Primero la racha de hoy; después los logros, que dependen de ella.
    fetch("/api/streak", { method: "POST" })
      .then(r => r.json())
      .then(s => {
        if (s.current_streak !== undefined) {
          // La racha se acaba de encender (o de sumar el día de hoy): su chispa.
          if (s.current_streak > initialStreak) sonar("racha");
          setStreak(s.current_streak);
          setMaxStreak(s.max_streak);
          setFeatured(s.is_featured);
          setHoy(todayStr());
        }
        return fetch("/api/badges", { method: "POST" });
      })
      .then(r => r.json())
      .then((data: { earned?: string[]; newlyUnlocked?: string[]; stats?: BadgeStats }) => {
        if (!data.earned) return;
        setEarned(prev => {
          const next = new Map(prev);
          for (const id of data.earned!) if (!next.has(id)) next.set(id, null);
          return next;
        });
        if (data.stats) setStats(data.stats);
        // El aviso es el global (BadgeNotifier), el mismo que en el resto de la web.
        if (data.newlyUnlocked?.length) {
          window.dispatchEvent(new CustomEvent<UnlockEventDetail>("badge-unlocked", { detail: { ids: data.newlyUnlocked } }));
        }
      })
      .catch(() => {});
    // Solo al entrar: la racha con la que se pintó la página es la de partida.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const ids = useMemo(() => new Set(earned.keys()), [earned]);
  // Se enseñan todos (26-12-2026): sin Premium, los del diario salen bloqueados.
  const diarioDefs = DIARIO_BADGE_DEFS;

  const categories: { id: CategoryId; title: string; sub: string; defs: BadgeDef[] }[] = [
    { id: "actividad", title: "Actividad", sub: "Entra en la academia varios días seguidos y mantén tu racha.", defs: BADGE_DEFS },
    { id: "guias", title: "Guías", sub: "Completa el quiz de cada guía sin un solo fallo y gana su insignia.", defs: GUIDE_BADGE_DEFS },
    { id: "cursos", title: "Cursos", sub: "Aprueba el examen final de un curso y gana el suyo, con la nota que sacaste.", defs: cursoDefs },
    { id: "diario", title: "Diario de Trading", sub: showDiario ? "Hitos que premian la disciplina al operar. Cada uno tiene varios niveles." : "Hitos que premian la disciplina al operar. Se ganan apuntando operaciones en el Diario de Trading, que entra en Premium.", defs: diarioDefs },
  ];
  const visible = categories.filter(c => c.defs.length > 0).map(c => ({ ...c, done: c.defs.filter(b => isEarned(ids, b)).length }));
  // El total sale de la cuenta única de la web (`coleccionDeLogros`): la misma del dashboard.
  const { total, conseguidos: done } = coleccionDeLogros(ids, cursos);

  // El siguiente logro de racha, medido con la racha de hoy.
  const streakGoal = BADGE_DEFS
    .filter(b => b.progress?.stat === "maxStreak" && !ids.has(b.id))
    .sort((a, b) => a.progress!.target - b.progress!.target)[0];
  const daysLeft = streakGoal ? Math.max(0, streakGoal.progress!.target - streak) : 0;

  const semana = hoy ? semanaDeRacha(streak, hoy, hoy) : null;
  const pctTotal = total ? Math.round((done / total) * 100) : 0;
  // El súper hito: el hito «leyenda» del diario. Cuenta en su categoría, pero
  // tiene su propio bloque, así que no se repite en la rejilla.
  const superHito = DIARIO_BADGE_DEFS.find(b => b.id === `diario-${SUPER_HITO}`) ?? null;
  const superHecho = superHito ? isEarned(ids, superHito) : false;
  const superFecha = superHito ? diarioDate(earned, superHito) : null;
  const fichaAbierta = abierto ? visible.flatMap(c => c.defs).find(b => b.id === abierto) ?? null : null;

  return (
    <>
      <section className="pb-franja pb-franja--tinta pb-franja--hero" aria-labelledby="lo-titulo">
        <div className="pb-in">
          <h1 id="lo-titulo" className="dn-h1">Mis logros</h1>

          <div className="lo-resumen">
            <div className="lo-bloque">
              <span className="dn-rotulo">Conseguidos</span>
              <strong className="dn-numero dn-numero--grande">{done} <small>de {total}</small></strong>
              <span className="dn-barra" aria-hidden="true"><i style={{ width: `${pctTotal}%` }} /></span>
              <p className="dn-detalle">
                {done === total
                  ? "Los tienes todos: no queda ninguno por desbloquear."
                  : `Llevas el ${pctTotal}\u00a0% de tu colección. Te ${total - done === 1 ? "falta" : "faltan"} ${total - done}.`}
              </p>
            </div>

            {/* La racha, medida siempre con la de HOY: con el récord salían dos cifras distintas. */}
            <div className="lo-bloque">
              <span className="dn-rotulo">Tu racha</span>
              <div className="lo-racha">
                <strong className="dn-numero dn-numero--grande">{streak} <small>{streak === 1 ? "día seguido" : "días seguidos"}</small></strong>
                {semana ? (
                  <RachaSemana dias={semana} etiqueta="Tu racha en los últimos siete días" />
                ) : (
                  <ol className="rs is-cargando" aria-hidden="true">
                    {Array.from({ length: 7 }, (_, i) => <li key={i} className="rs-dia" />)}
                  </ol>
                )}
              </div>
              <p className="dn-detalle">
                Récord: {maxStreak} {maxStreak === 1 ? "día" : "días"}
                {featured && <span className="lo-destacado"> · <Star size={14} fill="currentColor" aria-hidden="true" /> Perfil destacado</span>}
              </p>
              <p className="dn-detalle">
                {streakGoal
                  ? <>Siguiente logro: <b>{streakGoal.label}</b>. Te {daysLeft === 1 ? "falta" : "faltan"} {daysLeft} {daysLeft === 1 ? "día" : "días"}.</>
                  : "Tienes todos los logros de racha. Mantenerla sigue sumando días a tu récord."}
              </p>
            </div>
          </div>

          <ul className="dn-cifras lo-indice" aria-label="Categorías">
            {visible.map(c => (
              <li key={c.id}>
                <a href={`#logros-${c.id}`}>
                  <span className="dn-rotulo">{c.title}</span>
                  <span className="dn-numero">{c.done} <small>de {c.defs.length}</small></span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="pb-franja pb-franja--lila" aria-label="Todos los logros">
        <div className="pb-in dn-pila">
          {visible.map(c => {
            // El súper hito cuenta aquí, pero tiene su propia franja: no se repite.
            const defs = c.defs.filter(b => b.id !== superHito?.id);
            // Primero los conseguidos; dentro de cada grupo, el orden de siempre.
            const orden = [...defs.filter(b => isEarned(ids, b)), ...defs.filter(b => !isEarned(ids, b))];
            return (
              <section key={c.id} id={`logros-${c.id}`} className="dn-hoja" aria-labelledby={`logros-${c.id}-titulo`}>
                <div className="lo-categoria">
                  <header>
                    <h2 id={`logros-${c.id}-titulo`} className="dn-h2">{c.title}</h2>
                    <p className="lo-cuenta"><b>{c.done}</b> de {c.defs.length}</p>
                    <span className="dn-barra" aria-hidden="true"><i style={{ width: `${(c.done / c.defs.length) * 100}%` }} /></span>
                    <p className="dn-sub">{c.sub}</p>
                  </header>
                  <ul className="lo-rejilla">
                    {orden.map(b => (
                      <LogroCard key={b.id} badge={b} earned={earned} ids={ids} isPremium={showDiario} onAbrir={() => abrir(b.id)} />
                    ))}
                  </ul>
                </div>
              </section>
            );
          })}
        </div>
      </section>

      {/* ── El súper hito del Diario, con su espacio propio. ── */}
      {superHito && (
        <section className="pb-franja pb-franja--tinta" aria-labelledby="lo-super-titulo">
          <div className="pb-in lo-super">
            <div>
              <p className="dn-rotulo">{superHecho ? `Súper hito conseguido${superFecha ? ` el ${dateStr(superFecha)}` : ""}` : "El súper hito del Diario de Trading"}</p>
              <h2 id="lo-super-titulo" className="pb-h2">Conseguiste <span className="pb-color">vivir del trading</span></h2>
              <p className="dn-sub">
                {superHecho
                  ? "Un año entero viviendo de tu método. Muy pocos llegan aquí, y es tuyo para siempre."
                  : "El reto definitivo: un año entero operando con método y en beneficio. Lo que separa a quien prueba de quien vive de esto."}
              </p>
              {!superHecho && (
                <div className="lo-super-accion">
                  {showDiario ? <Tecla href="/dashboard/trading#hitos" color="amarillo">Empezar mi camino</Tecla> : <BotonPremium href="/premium" />}
                </div>
              )}
            </div>
            <ul className="lo-reglas" aria-label="Lo que pide">
              <li><b>{VIVIR_MONTHS}</b> meses seguidos, con el año en beneficio</li>
              <li><b>{VIVIR_MIN_OPS}</b> operaciones o más cada mes</li>
              <li><b>{VIVIR_MAX_RED}</b> meses en rojo, como mucho</li>
            </ul>
          </div>
        </section>
      )}

      {fichaAbierta && (
        <FichaLogro
          badge={fichaAbierta} earned={earned} ids={ids} stats={stats} isPremium={showDiario}
          notaCurso={fichaAbierta.cursoSlug ? notaPorCurso.get(fichaAbierta.cursoSlug) : undefined}
          onCerrar={cerrarFicha}
        />
      )}
    </>
  );
}
