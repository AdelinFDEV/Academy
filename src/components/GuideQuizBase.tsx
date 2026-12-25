"use client";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import confetti from "canvas-confetti";
import { Check, RotateCcw, Trophy, X } from "lucide-react";
import { saveGuideBadge } from "@/lib/guideBadge";
import { sonar } from "@/lib/sonidos";
import BotonGuia from "@/components/guias/BotonGuia";
import Medalla from "@/components/cuaderno/Medalla";
import { GUIDE_BADGE_DEFS_TODAS } from "@/lib/logros";

/**
 * El motor del quiz de una guía, común a todas (13-11-2026).
 *
 * Cada guía solo escribe sus preguntas en su propio `Guide…Quiz.tsx` y se las
 * pasa a este componente, que hace lo demás: el recorrido pregunta a pregunta,
 * guardar la nota y, con todas acertadas, dar el logro de la guía.
 *
 *  · cada respuesta es un botón con su letra, y se elige también con el
 *    teclado físico (A, B, C, D; Intro para comprobar y seguir);
 *  · al comprobar, la correcta pasa a verde y la fallada a coral;
 *  · con el quiz entero acertado, confeti (solo entonces: es el momento ganado).
 * Sonidos (ESTILO.md, «Los sonidos»): los botones hacen su clic; al comprobar,
 * `acierto` o `fallo`; con el quiz perfecto, `logro` junto al confeti.
 * El CSS vive en src/app/guias/guias.css (bloque «Quiz»).
 */
export interface PreguntaQuiz {
  q: string;
  opts: string[];
  /** Posición de la opción correcta, empezando en 0. */
  ok: number;
  /** Por qué es esa: se enseña al confirmar, se acierte o no. */
  exp: string;
}

/** Los textos del quiz. Una guía antigua puede conservar los suyos. */
export interface TextosQuiz {
  acierto: string;
  fallo: string;
  perfecto: (badge: string, total: number) => string;
  incompleto: (score: number, total: number) => string;
}

const TEXTOS: TextosQuiz = {
  acierto: "¡Correcto!",
  fallo: "No exactamente",
  perfecto: (badge, total) =>
    `Has conseguido el logro «${badge}» con ${total}/${total} respuestas correctas. Ya está en tu panel de Logros.`,
  incompleto: (score, total) =>
    `Obtuviste ${score}/${total}. Necesitas las ${total} correctas para desbloquear el logro. Puedes repasar la guía e intentarlo de nuevo.`,
};

const LETRAS = ["A", "B", "C", "D", "E", "F"];

/** Los colores del cuaderno: el confeti es de la casa, no dorado. */
const COLORES_CONFETI = ["#2fbff5", "#ff8a1f", "#2fc488", "#ffd23f", "#8f7cff", "#ff6b81"];

function celebrar() {
  const base = { colors: COLORES_CONFETI, zIndex: 20000, disableForReducedMotion: true };
  confetti({ ...base, particleCount: 70, spread: 100, startVelocity: 52, origin: { x: 0.5, y: 0.45 }, scalar: 1.05 });
  confetti({ ...base, particleCount: 40, spread: 120, startVelocity: 45, origin: { x: 0.15, y: 0.6 } });
  confetti({ ...base, particleCount: 40, spread: 120, startVelocity: 45, origin: { x: 0.85, y: 0.6 } });
}

async function saveCompletion(slug: string, score: number, total: number) {
  try {
    await fetch("/api/guide-quiz-completion", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ guide_slug: slug, score, total }),
    });
  } catch {}
}

/** La nota: un anillo que se llena. */
function ScoreRing({ score, total, quieto }: { score: number; total: number; quieto: boolean }) {
  const [display, setDisplay] = useState(quieto ? score : 0);
  const pct = score / total;
  const r = 54;
  const circ = 2 * Math.PI * r;

  useEffect(() => {
    if (quieto) return;
    const duration = 1200;
    const start = performance.now();
    let raf: number;
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      setDisplay(Math.round((1 - Math.pow(1 - p, 3)) * score));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [score, quieto]);

  return (
    <svg className="qz-anillo" width="140" height="140" viewBox="0 0 140 140" aria-hidden="true">
      <circle cx="70" cy="70" r={r} fill="none" stroke="rgba(255, 255, 255, 0.25)" strokeWidth="14" />
      <motion.circle
        cx="70" cy="70" r={r} fill="none" stroke="var(--amarillo)" strokeWidth="14" strokeLinecap="round"
        strokeDasharray={circ}
        style={{ transform: "rotate(-90deg)", transformOrigin: "70px 70px" }}
        initial={{ strokeDashoffset: quieto ? circ - pct * circ : circ }}
        animate={{ strokeDashoffset: circ - pct * circ }}
        transition={{ duration: quieto ? 0 : 1.2, ease: [0.3, 1.3, 0.5, 1] }}
      />
      <text x="70" y="72" textAnchor="middle" className="qz-anillo-n">{display}</text>
      <text x="70" y="94" textAnchor="middle" className="qz-anillo-de">de {total}</text>
    </svg>
  );
}

export default function GuideQuizBase({ slug, badgeId, badgeName, preguntas, textos }: {
  slug: string;
  badgeId: string;
  /** El nombre del logro, tal como está en `guides.ts`. */
  badgeName: string;
  preguntas: PreguntaQuiz[];
  /** Solo para conservar los textos de una guía antigua. */
  textos?: Partial<TextosQuiz>;
}) {
  const T = { ...TEXTOS, ...textos };
  const QUESTIONS = preguntas;
  const TOTAL = QUESTIONS.length;
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [confirmed, setConfirmed] = useState(false);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [done, setDone] = useState(false);
  /*
   * ¿Ya tenía el logro? (30-11-2026, pedido por el admin: quien ya hizo el
   * quiz tiene que verlo siempre completado, no empezar de cero). Se pregunta
   * al cargar; mientras llega la respuesta, el hueco vacío.
   * `null` = aún no se sabe. «Repetir» lo vuelve a abrir sin quitarle nada.
   */
  const [yaHecho, setYaHecho] = useState<{ desde: string | null } | false | null>(null);
  const [repitiendo, setRepitiendo] = useState(false);
  useEffect(() => {
    let vivo = true;
    fetch(`/api/guide-badge?badge_id=${encodeURIComponent(badgeId)}`)
      .then((r) => (r.ok ? (r.json() as Promise<{ tiene?: boolean; desde?: string | null }>) : null))
      .then((d) => { if (vivo) setYaHecho(d?.tiene ? { desde: d.desde ?? null } : false); })
      .catch(() => { if (vivo) setYaHecho(false); });
    return () => { vivo = false; };
  }, [badgeId]);
  const raiz = useRef<HTMLDivElement>(null);
  const quieto = useReducedMotion() ?? false;
  // El logro real de la guía, el mismo que sale en la pestaña Logros: su
  // medalla en cielo (el color de las guías) con su icono propio.
  const logro = GUIDE_BADGE_DEFS_TODAS.find((b) => b.id === badgeId);
  const iconoLogro = logro?.bigIcon ?? <Trophy size={48} aria-hidden="true" />;

  const q = QUESTIONS[current];
  const score = answers.filter(Boolean).length;

  const confirm = () => {
    if (selected === null || confirmed) return;
    setConfirmed(true);
    setAnswers((prev) => [...prev, selected === q.ok]);
    sonar(selected === q.ok ? "acierto" : "fallo");
  };

  const next = () => {
    if (!confirmed) return;
    if (current + 1 >= TOTAL) {
      const finalScore = answers.filter(Boolean).length;
      setDone(true);
      saveCompletion(slug, finalScore, TOTAL);
      if (finalScore === TOTAL) {
        saveGuideBadge(badgeId);
        // El momento ganado: la fanfarria del logro, junto al confeti.
        window.setTimeout(() => {
          sonar("logro");
          celebrar();
        }, 350);
      }
    } else {
      setCurrent((c) => c + 1);
      setSelected(null);
      setConfirmed(false);
    }
  };

  const reset = () => {
    setCurrent(0);
    setSelected(null);
    setConfirmed(false);
    setAnswers([]);
    setDone(false);
  };

  // El teclado físico: A-D eligen, Intro comprueba y pasa a la siguiente.
  // Solo cuando el quiz está a la vista y nadie escribe en un campo. Se vuelve
  // a enganchar en cada render para leer siempre el estado del momento.
  useEffect(() => {
    if (done) return;
    const alPulsar = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
      const el = raiz.current;
      if (!el) return;
      const caja = el.getBoundingClientRect();
      if (caja.bottom < 0 || caja.top > window.innerHeight) return;

      const i = LETRAS.indexOf(e.key.toUpperCase());
      if (i >= 0 && i < q.opts.length) {
        if (confirmed) return;
        e.preventDefault();
        setSelected(i);
        sonar("tecla");
        return;
      }
      if (e.key === "Enter" && t?.tagName !== "BUTTON" && t?.tagName !== "A") {
        if (!confirmed && selected !== null) {
          e.preventDefault();
          sonar("tecla");
          confirm();
        } else if (confirmed) {
          e.preventDefault();
          sonar("tecla");
          next();
        }
      }
    };
    window.addEventListener("keydown", alPulsar);
    return () => window.removeEventListener("keydown", alPulsar);
  });

  // Mientras se pregunta si ya lo tenía: el hueco, vacío.
  if (yaHecho === null && !done) {
    return <div className="qz qz-cargando" aria-busy="true" aria-label="Cargando el quiz" />;
  }

  // El logro ganado: lo usan el quiz recién hecho y el que ya lo estaba.
  const tarjetaLogro = (rotulo: string, texto: string, fecha: string | null, animar: boolean) => (
    <div className="qz-final">
      <Medalla icono={iconoLogro} tono="cielo" especial tam="grande" recien={animar && !quieto} />
      <div>
        <p className="qz-ey">{rotulo}</p>
        <p className="qz-nombre">{badgeName}</p>
        <p className="qz-texto">
          {texto} {TOTAL} de {TOTAL} correctas{fecha ? `, ganado el ${fecha}` : ""}.
        </p>
        <div className="qz-acciones">
          <BotonGuia href="/dashboard/logros">Ver mis logros</BotonGuia>
          <BotonGuia tipo="linea" onClick={() => { reset(); setRepitiendo(true); }}>
            <RotateCcw size={16} strokeWidth={2.6} aria-hidden="true" /> Repetir el quiz
          </BotonGuia>
        </div>
      </div>
    </div>
  );

  // Ya lo tenía: el quiz completado, con su medalla y la fecha.
  if (yaHecho && !done && !repitiendo) {
    const fecha = yaHecho.desde
      ? new Date(yaHecho.desde).toLocaleDateString("es-ES", { day: "numeric", month: "short", year: "numeric" })
      : null;
    return tarjetaLogro("Quiz completado", "Este logro ya es tuyo, y lo será siempre.", fecha, false);
  }

  if (done) {
    const perfect = score === TOTAL;
    if (perfect) {
      const hoy = new Date().toLocaleDateString("es-ES", { day: "numeric", month: "short", year: "numeric" });
      return tarjetaLogro("¡Logro desbloqueado!", "¡Lo has clavado! Ya está en tu pestaña de Logros.", hoy, true);
    }
    // Sin el pleno: el anillo con la nota y el botón para volver a intentarlo.
    return (
      <div className="qz-final">
        <ScoreRing score={score} total={TOTAL} quieto={quieto} />
        <div>
          <p className="qz-ey">Casi lo tienes</p>
          <p className="qz-nombre">{score} de {TOTAL} correctas</p>
          <p className="qz-texto">{T.incompleto(score, TOTAL)}</p>
          <div className="qz-acciones">
            <BotonGuia onClick={reset}>Intentarlo de nuevo</BotonGuia>
          </div>
        </div>
      </div>
    );
  }

  const acerto = selected === q.ok;

  return (
    <div className="qz" ref={raiz}>
      {/* El logro que se juega. */}
      <div className="qz-premio">
        <Medalla icono={iconoLogro} tono="cielo" especial tam="grande" />
        <div>
          <p className="qz-ey">El logro de esta guía</p>
          <p className="qz-nombre">{badgeName}</p>
          <p className="qz-texto">Acierta las {TOTAL} preguntas y es tuyo para siempre.</p>
        </div>
      </div>

      <div className="qz-hoja">
        <div className="qz-cabeza">
          <span className="qz-cuenta">Pregunta {current + 1} de {TOTAL}</span>
          <span className="qz-casillas" role="img" aria-label={`${score} acertadas de ${TOTAL}`}>
            {QUESTIONS.map((_, i) => (
              <i key={i} className={i < answers.length ? (answers[i] ? "is-bien" : "is-mal") : i === current ? "is-actual" : ""}>
                {i < answers.length ? (answers[i] ? <Check size={16} strokeWidth={3.2} /> : <X size={16} strokeWidth={3.2} />) : i + 1}
              </i>
            ))}
          </span>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={current}
            className="qz-cuerpo"
            initial={quieto ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
          >
            <p className="qz-pregunta" id={`qz-p-${slug}-${current}`}>{q.q}</p>

            <div className="qz-opciones" role="group" aria-labelledby={`qz-p-${slug}-${current}`}>
              {q.opts.map((o, i) => {
                let estado = "";
                if (confirmed) {
                  if (i === q.ok) estado = " is-ok";
                  else if (i === selected) estado = " is-mal";
                  else estado = " is-apagada";
                } else if (i === selected) {
                  estado = " is-sel";
                }
                return (
                  <button
                    key={i}
                    type="button"
                    className={`qz-opcion${estado}`}
                    aria-pressed={i === selected}
                    aria-disabled={confirmed || undefined}
                    tabIndex={confirmed ? -1 : undefined}
                    onClick={() => { if (!confirmed) { sonar("tecla"); setSelected(i); } }}
                  >
                    <span className="qz-letra" aria-hidden="true">{LETRAS[i]}</span>
                    <span className="qz-opcion-texto">{o}</span>
                    {confirmed && i === q.ok && <Check className="qz-marca" size={20} strokeWidth={3} aria-hidden="true" />}
                    {confirmed && i === selected && i !== q.ok && <X className="qz-marca" size={20} strokeWidth={3} aria-hidden="true" />}
                  </button>
                );
              })}
            </div>

            {confirmed && (
              <motion.div
                initial={quieto ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className={`qz-explica${acerto ? "" : " qz-explica--mal"}`}
                role="status"
              >
                <b>{acerto ? T.acierto : T.fallo}</b>
                {q.exp}
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>

        <div className="qz-accion">
          {!confirmed ? (
            <BotonGuia tipo="noche" onClick={confirm} disabled={selected === null}>Confirmar respuesta</BotonGuia>
          ) : (
            <BotonGuia tipo="noche" onClick={next}>
              {current + 1 >= TOTAL ? "Ver resultado" : "Siguiente pregunta"}
            </BotonGuia>
          )}
        </div>
      </div>
    </div>
  );
}
