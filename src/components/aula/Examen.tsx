"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import confetti from "canvas-confetti";
import { formatoNota } from "@/lib/cursos-progreso";
import { ArrowLeft, ArrowRight, Check, X } from "lucide-react";
import Tecla from "@/components/cuaderno/Tecla";
import { sonar } from "@/lib/sonidos";
import { bloquearScroll } from "@/components/trading/useVentanaMovil";
import { Opcion, letra, useLetras } from "./bloques/comun";

/**
 * El examen, del lado del alumno. **Aquí no hay ninguna respuesta correcta**:
 * las preguntas llegan sin ella y la nota la pone el servidor al entregar.
 *
 * Una pregunta por pantalla, con los números de arriba para saltar a cualquiera.
 * Todas son obligatorias: «Entregar» no se activa hasta tenerlas contestadas.
 * Las respuestas se guardan en el navegador mientras tanto, así que recargar
 * o cerrar la pestaña no las pierde (el intento sigue abierto en el servidor
 * con las mismas preguntas).
 *
 * Se contesta también con el teclado físico (A, B, C, D) y las flechas ← y →
 * pasan de pregunta. Aprobar suena a `logro` y suspender, a `fallo`; el confeti
 * se guarda para el examen final (nunca con «reducir movimiento»). La ventana
 * de «¿Entregar?» suena al abrirse y al cerrarse, y se cierra con Escape.
 */

interface PreguntaVisible {
  id: string;
  enunciado: string;
  opciones: string[];
}

interface Correccion {
  nota: number;
  aciertos: number;
  fallos: number;
  aprobado: boolean;
  notaMinima: number;
  detalle: {
    id: string;
    acertada: boolean;
    elegida: number;
    correcta?: number;
    explicacion?: string | null;
    repasar?: { slug: string; titulo: string } | null;
  }[];
  certificado?: { codigo: string; notaFinal: number };
}

export interface PropsExamen {
  curso: string;
  examen: number | "final";
  titulo: string;
  numPreguntas: number;
  notaMinima: number;
  intentosPrevios: number;
  abierto: { intentoId: string; preguntas: PreguntaVisible[] } | null;
  /** A dónde se sigue tras aprobar: el módulo siguiente, el final o el certificado. */
  siguiente: { href: string; etiqueta: string };
}

// La misma función que usan el certificado y el aula: una sola forma de escribir una nota.
const nota = formatoNota;

export default function Examen(props: PropsExamen) {
  const [intento, setIntento] = useState(props.abierto);
  const [respuestas, setRespuestas] = useState<Record<string, number>>({});
  const [actual, setActual] = useState(0);
  const [confirmar, setConfirmar] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [correccion, setCorreccion] = useState<Correccion | null>(null);

  const clave = intento ? `aula-examen-${intento.intentoId}` : null;

  // Recupera lo contestado si se recargó a mitad.
  useEffect(() => {
    if (!clave) return;
    try {
      const guardado = localStorage.getItem(clave);
      if (guardado) setRespuestas(JSON.parse(guardado) as Record<string, number>);
    } catch {
      /* sin almacenamiento: se empieza en blanco */
    }
  }, [clave]);

  useEffect(() => {
    if (!clave || correccion) return;
    try {
      localStorage.setItem(clave, JSON.stringify(respuestas));
    } catch {
      /* sin almacenamiento: no pasa nada */
    }
  }, [clave, respuestas, correccion]);

  const preguntas = intento?.preguntas ?? [];
  const contestadas = preguntas.filter((p) => respuestas[p.id] !== undefined).length;
  const completo = preguntas.length > 0 && contestadas === preguntas.length;

  async function empezar() {
    setEnviando(true);
    setError(null);
    try {
      const r = await fetch("/api/cursos/examen", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ curso: props.curso, examen: props.examen }),
      });
      const d: { error?: string; intentoId?: string; preguntas?: PreguntaVisible[] } = await r.json();
      if (!r.ok || !d.intentoId || !d.preguntas) throw new Error(d.error ?? "No se pudo abrir el examen.");
      setIntento({ intentoId: d.intentoId, preguntas: d.preguntas });
      setActual(0);
    } catch (e) {
      sonar("error");
      setError(e instanceof Error ? e.message : "No se pudo abrir el examen.");
    } finally {
      setEnviando(false);
    }
  }

  async function entregar() {
    if (!intento) return;
    setEnviando(true);
    setError(null);
    try {
      const r = await fetch("/api/cursos/examen/entregar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ curso: props.curso, intentoId: intento.intentoId, respuestas }),
      });
      const d: Correccion & { error?: string } = await r.json();
      if (!r.ok) throw new Error(d.error ?? "No se pudo entregar.");
      setCorreccion(d);
      setConfirmar(false);
      // El resultado llega por la entrega de la persona: es el momento de sonar.
      sonar(d.aprobado ? "logro" : "fallo");
      try {
        if (clave) localStorage.removeItem(clave);
      } catch {
        /* nada */
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
      // Sin router.refresh(): repintaría la página en el servidor, que ya ve el
      // examen entregado, y el resultado desaparecería de la pantalla. El
      // temario se pone al día en la siguiente navegación.
    } catch (e) {
      sonar("error");
      setError(e instanceof Error ? e.message : "No se pudo entregar.");
      setConfirmar(false);
    } finally {
      setEnviando(false);
    }
  }

  // ── Resultado ──
  if (correccion && intento) {
    return <Resultado correccion={correccion} preguntas={intento.preguntas} props={props} />;
  }

  // ── Portada, antes de empezar ──
  if (!intento) {
    return (
      <>
        <section className="pb-franja pb-franja--tinta">
          <div className="pb-in">
            <h1 className="dn-h1">{props.titulo}</h1>
            <ul className="dn-cifras au-ex-cifras">
              <li><strong className="dn-numero">{props.numPreguntas}</strong><span className="dn-detalle">preguntas, todas obligatorias</span></li>
              <li><strong className="dn-numero">{nota(props.notaMinima)}</strong><span className="dn-detalle">sobre 10 para aprobar</span></li>
              <li><strong className="dn-numero">24 h</strong><span className="dn-detalle">de espera si suspendes</span></li>
            </ul>
            <div className="au-ex-empezar">
              <Tecla color="amarillo" onClick={empezar} disabled={enviando}>
                {enviando ? "Preparando el examen…" : "Empezar el examen"}
                {!enviando && <ArrowRight size={20} strokeWidth={2.6} aria-hidden="true" />}
              </Tecla>
              {props.intentosPrevios > 0 && <span>Este será tu intento número {props.intentosPrevios + 1}.</span>}
            </div>
            {error && <p className="au-error" role="alert">{error}</p>}
          </div>
        </section>
        <section className="pb-franja">
          <div className="pb-in">
            <h2 className="dn-h2">Antes de empezar</h2>
            <ul className="au-reglas">
              <li>Las preguntas salen <strong>al azar de un banco más grande</strong>: cada intento es distinto.</li>
              <li><strong>Las respuestas incorrectas restan</strong>: cada fallo quita una parte de un acierto, así que contestar al azar no sale a cuenta.</li>
              <li>Al aprobar{props.examen === "final" ? " ganas el certificado y el logro del curso." : " se abre el módulo siguiente."}</li>
              <li>Puedes cerrar y volver: el examen sigue abierto y tus respuestas se guardan.</li>
            </ul>
          </div>
        </section>
      </>
    );
  }

  // ── Haciendo el examen ──
  return (
    <Haciendo
      props={props}
      preguntas={preguntas}
      respuestas={respuestas}
      elegir={(id, i) => setRespuestas((r) => ({ ...r, [id]: i }))}
      actual={actual}
      setActual={setActual}
      contestadas={contestadas}
      completo={completo}
      confirmar={confirmar}
      setConfirmar={setConfirmar}
      enviando={enviando}
      error={error}
      entregar={entregar}
    />
  );
}

function Haciendo({
  props,
  preguntas,
  respuestas,
  elegir,
  actual,
  setActual,
  contestadas,
  completo,
  confirmar,
  setConfirmar,
  enviando,
  error,
  entregar,
}: {
  props: PropsExamen;
  preguntas: PreguntaVisible[];
  respuestas: Record<string, number>;
  elegir: (id: string, i: number) => void;
  actual: number;
  setActual: React.Dispatch<React.SetStateAction<number>>;
  contestadas: number;
  completo: boolean;
  confirmar: boolean;
  setConfirmar: (v: boolean) => void;
  enviando: boolean;
  error: string | null;
  entregar: () => void;
}) {
  const p = preguntas[actual];
  const caja = useRef<HTMLDivElement>(null);
  const ventana = useRef<HTMLDivElement>(null);

  const abrirConfirmar = () => {
    sonar("abrir");
    setConfirmar(true);
  };
  const cerrarConfirmar = () => {
    sonar("cerrar");
    setConfirmar(false);
  };

  // La ventana de entregar: el foco entra en ella («Revisar antes»), Escape la
  // cierra y, mientras está abierta, la página de detrás no hace scroll.
  useEffect(() => {
    if (!confirmar) return;
    ventana.current?.querySelector<HTMLElement>("button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || enviando) return;
      sonar("cerrar");
      setConfirmar(false);
    };
    window.addEventListener("keydown", onKey);
    const soltar = bloquearScroll();
    return () => {
      window.removeEventListener("keydown", onKey);
      soltar();
    };
  }, [confirmar, enviando, setConfirmar]);
  const pulsada = useLetras(caja, p.opciones.map((_, i) => letra(i)), (i) => elegir(p.id, i), !confirmar);
  const total = preguntas.length;

  // Las flechas del teclado pasan de pregunta (no con una ventana abierta encima).
  useEffect(() => {
    if (confirmar) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
      if (document.querySelector('[aria-modal="true"]')) return;
      if (e.key === "ArrowRight") setActual((a) => Math.min(total - 1, a + 1));
      if (e.key === "ArrowLeft") setActual((a) => Math.max(0, a - 1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [confirmar, total, setActual]);

  return (
    <>
      <section className="pb-franja pb-franja--tinta au-ex-cab">
        <div className="pb-in pb-in--estrecho">
          {/* El único título de la pantalla mientras se hace el examen. */}
          <div className="au-ex-titulo">
            <h1 className="dn-h3">{props.titulo}</h1>
            <span>{contestadas} de {total} contestadas</span>
          </div>
          <span className="dn-barra" aria-hidden="true"><i style={{ width: `${total ? (contestadas / total) * 100 : 0}%` }} /></span>
          <nav className="au-ex-numeros" aria-label="Preguntas">
            {preguntas.map((q, i) => (
              <button
                key={q.id}
                type="button"
                className={respuestas[q.id] !== undefined ? "is-hecha" : undefined}
                onClick={() => {
                  sonar("tecla");
                  setActual(i);
                }}
                aria-label={`Pregunta ${i + 1}${respuestas[q.id] !== undefined ? ", contestada" : ""}`}
                aria-current={i === actual || undefined}
              >
                {i + 1}
              </button>
            ))}
          </nav>
        </div>
      </section>

      <section className="pb-franja">
        <div className="pb-in pb-in--estrecho">
          <div key={p.id} ref={caja}>
            <p className="au-ex-num">Pregunta {actual + 1} de {total}</p>
            <h2 className="au-ex-enunciado">{p.enunciado}</h2>
            <div className="au-opciones" role="radiogroup" aria-label={p.enunciado}>
              {p.opciones.map((o, i) => (
                <Opcion
                  key={i}
                  marca={letra(i)}
                  role="radio"
                  aria-checked={respuestas[p.id] === i}
                  estado={respuestas[p.id] === i ? "elegida" : undefined}
                  pulsada={pulsada === i}
                  onClick={() => elegir(p.id, i)}
                >
                  {o}
                </Opcion>
              ))}
            </div>
          </div>

          <div className="au-ex-nav">
            <Tecla color="blanca" className="pb-tecla-linea" onClick={() => setActual((a) => a - 1)} disabled={actual === 0}>
              <ArrowLeft size={18} strokeWidth={2.6} aria-hidden="true" /> Anterior
            </Tecla>
            {actual < total - 1 ? (
              <Tecla color="tinta" onClick={() => setActual((a) => a + 1)}>
                Siguiente <ArrowRight size={18} strokeWidth={2.6} aria-hidden="true" />
              </Tecla>
            ) : (
              <Tecla color="amarillo" onClick={abrirConfirmar} disabled={!completo}>Entregar el examen</Tecla>
            )}
          </div>

          {!completo && actual === total - 1 && (
            <p className="dn-aviso au-ex-aviso">
              {total - contestadas === 1 ? "Te falta 1 pregunta por contestar." : `Te faltan ${total - contestadas} preguntas por contestar.`} Pulsa los números de arriba para ir a ellas.
            </p>
          )}
          {error && <p className="au-error" role="alert">{error}</p>}
          <p className="au-ex-pista" aria-hidden="true">
            Con el teclado: {letra(0)}–{letra(p.opciones.length - 1)} para contestar y ← → para cambiar de pregunta.
          </p>
        </div>
      </section>

      {confirmar && (
        // Tocar fuera de la ventana la cierra, como Escape (no mientras corrige).
        <div className="dn-velo" onClick={() => !enviando && cerrarConfirmar()}>
          <div
            ref={ventana}
            onClick={(e) => e.stopPropagation()}
            className="dn-ventana"
            role="dialog"
            aria-modal="true"
            aria-labelledby="au-entregar"
          >
            <h2 id="au-entregar" className="dn-h2">¿Entregar el examen?</h2>
            <p className="dn-sub">Una vez entregado no se puede cambiar ninguna respuesta. Si suspendes, podrás repetirlo dentro de 24 horas.</p>
            <div className="dn-ventana-pie">
              <Tecla color="blanca" className="pb-tecla-linea" onClick={cerrarConfirmar} disabled={enviando}>Revisar antes</Tecla>
              <Tecla color="amarillo" onClick={entregar} disabled={enviando}>{enviando ? "Corrigiendo…" : "Sí, entregar"}</Tecla>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

/** La celebración de terminar el curso, en los colores de la web. */
function celebrar() {
  void confetti({
    colors: ["#5642d6", "#ffd23f", "#d9d5f3"], zIndex: 20000, disableForReducedMotion: true,
    particleCount: 80, spread: 100, startVelocity: 45, origin: { x: 0.5, y: 0.35 },
  });
}

function Resultado({ correccion: c, preguntas, props }: { correccion: Correccion; preguntas: PreguntaVisible[]; props: PropsExamen }) {
  const porId = useMemo(() => new Map(preguntas.map((p) => [p.id, p])), [preguntas]);
  const repasar = useMemo(() => {
    const vistas = new Map<string, string>();
    for (const d of c.detalle) if (d.repasar) vistas.set(d.repasar.slug, d.repasar.titulo);
    return [...vistas];
  }, [c.detalle]);

  useEffect(() => {
    if (c.aprobado && props.examen === "final") celebrar();
  }, [c.aprobado, props.examen]);

  return (
    <>
      <section className="pb-franja pb-franja--tinta">
        <div className="pb-in au-res">
          <div>
            <p className="au-estado-sobre">
              {c.aprobado ? <Check size={20} strokeWidth={3} aria-hidden="true" /> : <X size={20} strokeWidth={3} aria-hidden="true" />}
              {c.aprobado ? "Aprobado" : "Suspendido"}
            </p>
            <h1 className="dn-h1">
              {c.aprobado
                ? props.examen === "final" ? "Has terminado el curso" : "Módulo superado"
                : `Te faltó llegar al ${nota(c.notaMinima)}`}
            </h1>
            <p className="pb-lead pb-suave">
              {c.certificado
                ? <>Nota final del curso: <strong>{nota(c.certificado.notaFinal)}</strong>. Tu certificado y tu logro ya están listos.</>
                : c.aprobado ? "Ya puedes seguir con lo siguiente." : "Podrás repetirlo dentro de 24 horas, con otras preguntas del banco."}
            </p>
            <div className="au-estado-accion">
              {c.aprobado ? (
                <Tecla href={props.siguiente.href} color="amarillo">
                  {props.siguiente.etiqueta} <ArrowRight size={20} strokeWidth={2.6} aria-hidden="true" />
                </Tecla>
              ) : (
                <Tecla href={`/aula/${props.curso}`} color="amarillo">Volver al curso y repasar</Tecla>
              )}
            </div>
          </div>
          <div className="au-hero-avance">
            <span className="dn-rotulo">Tu nota</span>
            <strong className="dn-numero dn-numero--grande">{nota(c.nota)} <small>sobre 10</small></strong>
            <span className="dn-barra" aria-hidden="true"><i style={{ width: `${c.nota * 10}%` }} /></span>
            <span className="dn-detalle">
              {c.aciertos} {c.aciertos === 1 ? "acierto" : "aciertos"} · {c.fallos} {c.fallos === 1 ? "fallo" : "fallos"}
              {c.fallos > 0 && " (cada fallo resta)"}
            </span>
          </div>
        </div>
      </section>

      {!c.aprobado && repasar.length > 0 && (
        <section className="pb-franja pb-franja--lila">
          <div className="pb-in">
            <h2 className="dn-h2">Lo que conviene repasar</h2>
            <ul className="au-repaso">
              {repasar.map(([slug, titulo]) => (
                <li key={slug}><Link href={`/aula/${props.curso}/${slug}`} className="pb-enlace">{titulo}</Link></li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="pb-franja">
        <div className="pb-in">
          <h2 className="dn-h2">{c.aprobado ? "La corrección, pregunta a pregunta" : "Qué acertaste y qué no"}</h2>
          {!c.aprobado && (
            <p className="dn-sub">Con un suspenso no se enseña la respuesta buena: verías el examen, no la materia. Al aprobar sí sale entera, con su explicación.</p>
          )}
          <ol className="au-revision">
            {c.detalle.map((d, i) => {
              const p = porId.get(d.id);
              if (!p) return null;
              return (
                <li key={d.id} className={d.acertada ? "is-buena" : "is-mala"}>
                  <span className="au-revision-marca" role="img" aria-label={d.acertada ? "Acertada" : "Fallada"}>
                    {d.acertada ? <Check size={16} strokeWidth={3.2} /> : <X size={16} strokeWidth={3.2} />}
                  </span>
                  <div>
                    <h3>{i + 1}. {p.enunciado}</h3>
                    <p>Contestaste: <strong>{p.opciones[d.elegida]}</strong></p>
                    {d.correcta !== undefined && !d.acertada && <p>La correcta: <strong>{p.opciones[d.correcta]}</strong></p>}
                    {d.explicacion && <p className="au-suave">{d.explicacion}</p>}
                    {d.repasar && !c.aprobado && (
                      <p>Repasar: <Link href={`/aula/${props.curso}/${d.repasar.slug}`} className="pb-enlace">{d.repasar.titulo}</Link></p>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>
    </>
  );
}
