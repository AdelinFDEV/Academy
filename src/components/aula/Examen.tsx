"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import confetti from "canvas-confetti";
import { ESPERA_TRAS_SUSPENSO_MS, formatoNota } from "@/lib/cursos-progreso";
import {
  ArrowLeft, ArrowRight, Award, BookOpen, Check, CircleMinus, Hourglass, Infinity as Infinito,
  ListChecks, Lock, Shuffle, Target, Unlock, X,
} from "lucide-react";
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
 * No hay límite de tiempo.
 *
 * **Lo contestado no se pierde** (27-12-2026). Se guarda en el navegador en
 * cada cambio (con la pregunta en la que se iba) y, con una pausa, en el
 * servidor (`/api/cursos/examen/borrador`): recargar, cerrar o seguir desde
 * otro dispositivo devuelve al mismo punto. Entre lo del navegador y lo del
 * servidor manda lo más reciente.
 *
 * **La corrección tampoco**: el examen ya entregado llega del servidor en
 * `entregado` y se pinta igual que recién corregido, sin confeti ni sonido.
 *
 * Mientras hay un intento abierto, el temario está cerrado: lo decide el
 * servidor (`examenEnCurso`), y por eso al empezar y al entregar se le pide a
 * la página que se repinte (`router.refresh()`), para que la barra cambie.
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

/** Lo contestado, con la hora a la que se guardó. */
interface Borrador {
  t: number;
  r: Record<string, number>;
}

interface Intento {
  intentoId: string;
  preguntas: PreguntaVisible[];
  /** Lo que el servidor tenía guardado al abrirlo. */
  borrador: Borrador | null;
}

export interface PropsExamen {
  curso: string;
  examen: number | "final";
  titulo: string;
  numPreguntas: number;
  notaMinima: number;
  intentosPrevios: number;
  abierto: Intento | null;
  /** El examen ya entregado (aprobado, o suspendido y en espera), con su corrección guardada. */
  entregado: { preguntas: PreguntaVisible[]; correccion: Correccion } | null;
  /** Suspendido y en espera: desde cuándo se puede repetir, ya escrito. */
  repetirDesde: string | null;
  /** Lo que convenía repasar del último intento, cuando ya se puede repetir. */
  repasoPrevio: { slug: string; titulo: string }[];
  /** A dónde se sigue tras aprobar: el módulo siguiente, el final o el certificado. */
  siguiente: { href: string; etiqueta: string };
}

// La misma función que usan el certificado y el aula: una sola forma de escribir una nota.
const nota = formatoNota;
const HORAS_ESPERA = Math.round(ESPERA_TRAS_SUSPENSO_MS / 3_600_000);

function soloEnteros(o: Record<string, unknown>): Record<string, number> {
  const limpio: Record<string, number> = {};
  for (const [id, n] of Object.entries(o)) if (typeof n === "number" && Number.isInteger(n) && n >= 0) limpio[id] = n;
  return limpio;
}

/** Lo guardado en este navegador. Entiende también el formato anterior: las respuestas, sin fecha. */
function leerLocal(clave: string): (Borrador & { pos?: number }) | null {
  try {
    const crudo = localStorage.getItem(clave);
    if (!crudo) return null;
    const v: unknown = JSON.parse(crudo);
    if (!v || typeof v !== "object" || Array.isArray(v)) return null;
    const o = v as Record<string, unknown>;
    if (typeof o.t !== "number" || !o.r || typeof o.r !== "object") return { t: 0, r: soloEnteros(o) };
    return { t: o.t, r: soloEnteros(o.r as Record<string, unknown>), pos: typeof o.pos === "number" ? o.pos : undefined };
  } catch {
    return null;
  }
}

export default function Examen(props: PropsExamen) {
  const router = useRouter();
  const [intento, setIntento] = useState<Intento | null>(props.abierto);
  const [respuestas, setRespuestas] = useState<Record<string, number>>({});
  const [actual, setActual] = useState(0);
  const [confirmar, setConfirmar] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState<string | null>(null);
  /** La corrección recién llegada, en esta visita. La de otra visita viene en `props.entregado`. */
  const [correccion, setCorreccion] = useState<Correccion | null>(null);
  /** El intento cuyo guardado ya se ha leído: hasta entonces no se escribe encima. */
  const [cargado, setCargado] = useState<string | null>(null);

  const intentoId = intento?.intentoId ?? null;
  const clave = intentoId ? `aula-examen-${intentoId}` : null;
  /** Cuándo se contestó por última vez: decide entre el navegador y el servidor. */
  const marca = useRef(0);
  const envio = useRef<{ reloj: ReturnType<typeof setTimeout> | null; datos: Record<string, number> | null }>({ reloj: null, datos: null });

  // Al abrir (o retomar) un intento: lo más reciente entre este navegador y el
  // servidor, solo de las preguntas de ESTE intento, y la pregunta en la que se iba.
  useEffect(() => {
    if (!intento || !clave) return;
    const local = leerLocal(clave);
    const servidor = intento.borrador;
    const gana = local && (!servidor || local.t >= servidor.t) ? local : servidor ?? local;
    const validas: Record<string, number> = {};
    for (const p of intento.preguntas) {
      const n = gana?.r[p.id];
      if (n !== undefined && n < p.opciones.length) validas[p.id] = n;
    }
    const ultima = Math.max(0, intento.preguntas.length - 1);
    const primeraSinContestar = intento.preguntas.findIndex((p) => validas[p.id] === undefined);
    const pos = local?.pos ?? (primeraSinContestar === -1 ? ultima : primeraSinContestar);
    marca.current = gana?.t ?? 0;
    setRespuestas(validas);
    setActual(Math.min(Math.max(0, Math.trunc(pos)), ultima));
    setCargado(clave);
  }, [intento, clave]);

  useEffect(() => {
    if (!clave || cargado !== clave || correccion) return;
    try {
      localStorage.setItem(clave, JSON.stringify({ t: marca.current, r: respuestas, pos: actual }));
    } catch {
      /* sin almacenamiento: queda lo del servidor */
    }
  }, [clave, cargado, respuestas, actual, correccion]);

  /** Manda al servidor lo último contestado. `alSalir`: la petición sobrevive a cerrar la pestaña. */
  const enviarBorrador = useCallback((alSalir = false) => {
    const e = envio.current;
    if (e.reloj) clearTimeout(e.reloj);
    e.reloj = null;
    if (!e.datos || !intentoId) return;
    const datos = e.datos;
    e.datos = null;
    // Si falla (sin conexión), lo contestado sigue en el navegador y viaja con la siguiente respuesta.
    void fetch("/api/cursos/examen/borrador", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ intentoId, respuestas: datos }),
      keepalive: alSalir,
    }).catch(() => undefined);
  }, [intentoId]);

  useEffect(() => {
    const alSalir = () => enviarBorrador(true);
    const alOcultar = () => {
      if (document.visibilityState === "hidden") enviarBorrador(true);
    };
    window.addEventListener("pagehide", alSalir);
    document.addEventListener("visibilitychange", alOcultar);
    return () => {
      window.removeEventListener("pagehide", alSalir);
      document.removeEventListener("visibilitychange", alOcultar);
      enviarBorrador(true);
    };
  }, [enviarBorrador]);

  function elegir(id: string, i: number) {
    const nuevas = { ...respuestas, [id]: i };
    marca.current = Date.now();
    setRespuestas(nuevas);
    const e = envio.current;
    e.datos = nuevas;
    if (e.reloj) clearTimeout(e.reloj);
    e.reloj = setTimeout(() => enviarBorrador(), 900);
  }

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
      const d: { error?: string; intentoId?: string; preguntas?: PreguntaVisible[]; borrador?: Borrador | null } = await r.json();
      if (!r.ok || !d.intentoId || !d.preguntas) throw new Error(d.error ?? "No se pudo abrir el examen.");
      setIntento({ intentoId: d.intentoId, preguntas: d.preguntas, borrador: d.borrador ?? null });
      sonar("abrir");
      window.scrollTo({ top: 0, behavior: "instant" });
      // El servidor ya ve el examen abierto: la barra cierra el temario.
      router.refresh();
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
    // Lo pendiente de guardar ya no hace falta: va entero en la entrega.
    if (envio.current.reloj) clearTimeout(envio.current.reloj);
    envio.current = { reloj: null, datos: null };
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
      // La barra se pone al día (el temario se abre, el porcentaje sube). El
      // resultado no se pierde: está en `correccion` y, además, la página lo
      // trae ya del servidor.
      router.refresh();
    } catch (e) {
      sonar("error");
      setError(e instanceof Error ? e.message : "No se pudo entregar.");
      setConfirmar(false);
    } finally {
      setEnviando(false);
    }
  }

  // ── Resultado: el de ahora o el guardado ──
  if (correccion && intento) {
    return <Resultado correccion={correccion} preguntas={intento.preguntas} props={props} reciente />;
  }
  if (!intento && props.entregado) {
    return <Resultado correccion={props.entregado.correccion} preguntas={props.entregado.preguntas} props={props} reciente={false} />;
  }

  // ── Portada, antes de empezar ──
  if (!intento) {
    return (
      <>
        <section className="pb-franja pb-franja--tinta">
          <div className="pb-in">
            <p className="au-etiqueta">{props.examen === "final" ? "Examen final" : `Examen · Módulo ${props.examen}`}</p>
            <h1 className="dn-h1">{props.titulo}</h1>
            <ul className="au-fichas">
              <li>
                <span className="au-ficha-icono" aria-hidden="true"><ListChecks size={20} strokeWidth={2.4} /></span>
                <strong className="dn-numero">{props.numPreguntas}</strong>
                <span className="dn-detalle">preguntas, todas obligatorias</span>
              </li>
              <li>
                <span className="au-ficha-icono" aria-hidden="true"><Target size={20} strokeWidth={2.4} /></span>
                <strong className="dn-numero">{nota(props.notaMinima)}</strong>
                <span className="dn-detalle">sobre 10 para aprobar</span>
              </li>
              <li>
                <span className="au-ficha-icono" aria-hidden="true"><Hourglass size={20} strokeWidth={2.4} /></span>
                <strong className="dn-numero">{HORAS_ESPERA} h</strong>
                <span className="dn-detalle">de espera si suspendes</span>
              </li>
              <li>
                <span className="au-ficha-icono" aria-hidden="true"><Infinito size={20} strokeWidth={2.4} /></span>
                <strong className="dn-numero">Sin límite</strong>
                <span className="dn-detalle">de tiempo: piensa lo que necesites</span>
              </li>
            </ul>
            <div className="au-ex-empezar">
              <Tecla color="amarillo" tamano="grande" onClick={empezar} disabled={enviando}>
                {enviando ? "Preparando el examen…" : "Empezar el examen"}
                {!enviando && <ArrowRight size={20} strokeWidth={2.6} aria-hidden="true" />}
              </Tecla>
              {props.intentosPrevios > 0 && <span>Este será tu intento número {props.intentosPrevios + 1}.</span>}
            </div>
            {error && <p className="au-error" role="alert">{error}</p>}
          </div>
        </section>

        {props.repasoPrevio.length > 0 && (
          <section className="pb-franja au-franja">
            <div className="pb-in">
              <h2 className="dn-h2">De tu último intento: lo que conviene repasar</h2>
              <Repaso curso={props.curso} lecciones={props.repasoPrevio} />
            </div>
          </section>
        )}

        <section className="pb-franja">
          <div className="pb-in">
            <h2 className="dn-h2">Antes de empezar</h2>
            <ul className="au-reglas">
              <li className="au-regla--aviso">
                <span className="au-regla-icono" aria-hidden="true"><Lock size={20} strokeWidth={2.4} /></span>
                <p><strong>Al empezar, el temario se cierra.</strong> No se puede abrir ninguna lección hasta que entregues el examen.</p>
              </li>
              <li>
                <span className="au-regla-icono" aria-hidden="true"><Infinito size={20} strokeWidth={2.4} /></span>
                <p><strong>No hay límite de tiempo.</strong> Puedes cerrar y volver, también desde otro dispositivo: el examen sigue abierto y tus respuestas se guardan.</p>
              </li>
              <li>
                <span className="au-regla-icono" aria-hidden="true"><Shuffle size={20} strokeWidth={2.4} /></span>
                <p>Las preguntas salen <strong>al azar de un banco más grande</strong>: cada intento es distinto.</p>
              </li>
              <li>
                <span className="au-regla-icono" aria-hidden="true"><CircleMinus size={20} strokeWidth={2.4} /></span>
                <p><strong>Las respuestas incorrectas restan</strong>: cada fallo quita una parte de un acierto, así que contestar al azar no sale a cuenta.</p>
              </li>
              <li>
                <span className="au-regla-icono" aria-hidden="true">
                  {props.examen === "final" ? <Award size={20} strokeWidth={2.4} /> : <Unlock size={20} strokeWidth={2.4} />}
                </span>
                <p>Al aprobar{props.examen === "final" ? <> ganas <strong>el certificado y el logro</strong> del curso.</> : <> se abre <strong>el módulo siguiente</strong>.</>}</p>
              </li>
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
      elegir={elegir}
      actual={Math.min(actual, Math.max(0, preguntas.length - 1))}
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
          {/* El aviso de que el temario está cerrado: se ve al empezar y al volver. */}
          <p className="au-ex-modo">
            <span className="au-ex-candado" aria-hidden="true"><Lock size={15} strokeWidth={2.8} /></span>
            Temario cerrado hasta que entregues · Sin límite de tiempo
          </p>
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

      <section className="pb-franja au-franja">
        <div className="pb-in pb-in--estrecho">
          <div key={p.id} ref={caja} className="au-ex-pregunta">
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
            <p className="dn-sub">Una vez entregado no se puede cambiar ninguna respuesta. Si suspendes, podrás repetirlo dentro de {HORAS_ESPERA} horas.</p>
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

/** Las lecciones que conviene repasar: una tarjeta por lección, con su flecha. */
function Repaso({ curso, lecciones }: { curso: string; lecciones: { slug: string; titulo: string }[] }) {
  return (
    <ul className="au-repaso">
      {lecciones.map((l) => (
        <li key={l.slug}>
          <Link href={`/aula/${curso}/${l.slug}`} className="au-repaso-leccion">
            <span className="au-repaso-icono" aria-hidden="true"><BookOpen size={19} strokeWidth={2.4} /></span>
            <span>{l.titulo}</span>
            <ArrowRight size={19} strokeWidth={2.6} aria-hidden="true" />
          </Link>
        </li>
      ))}
    </ul>
  );
}

function Resultado({ correccion: c, preguntas, props, reciente }: {
  correccion: Correccion;
  preguntas: PreguntaVisible[];
  props: PropsExamen;
  /** Recién corregido en esta visita: es cuando se celebra. */
  reciente: boolean;
}) {
  const porId = useMemo(() => new Map(preguntas.map((p) => [p.id, p])), [preguntas]);
  const repasar = useMemo(() => {
    const vistas = new Map<string, string>();
    for (const d of c.detalle) if (d.repasar) vistas.set(d.repasar.slug, d.repasar.titulo);
    return [...vistas].map(([slug, titulo]) => ({ slug, titulo }));
  }, [c.detalle]);

  useEffect(() => {
    if (reciente && c.aprobado && props.examen === "final") celebrar();
  }, [reciente, c.aprobado, props.examen]);

  return (
    <>
      <section className={`pb-franja pb-franja--tinta au-res-cab ${c.aprobado ? "is-aprobado" : "is-suspendido"}`}>
        <div className="pb-in au-res">
          <div>
            <p className={`au-res-veredicto${reciente ? " is-reciente" : ""}`}>
              <span aria-hidden="true">{c.aprobado ? <Check size={18} strokeWidth={3.4} /> : <X size={18} strokeWidth={3.4} />}</span>
              {c.aprobado ? "Aprobado" : "Suspendido"}
            </p>
            <h1 className="dn-h1">
              {c.aprobado
                ? props.examen === "final" ? "Has terminado el curso" : "Módulo superado"
                : `Te faltó llegar al ${nota(c.notaMinima)}`}
            </h1>
            <p className="pb-lead pb-suave">
              {c.certificado ? (
                <>Nota final del curso: <strong>{nota(c.certificado.notaFinal)}</strong>. Tu certificado y tu logro ya están listos.</>
              ) : c.aprobado ? (
                reciente ? "Ya puedes seguir con lo siguiente." : "Aquí tienes la corrección entera, para volver a ella cuando quieras."
              ) : props.repetirDesde && !reciente ? (
                <>Podrás repetirlo a partir del <strong>{props.repetirDesde}</strong> (hora peninsular española), con otras preguntas del banco.</>
              ) : (
                `Podrás repetirlo dentro de ${HORAS_ESPERA} horas, con otras preguntas del banco.`
              )}
            </p>
            <div className="au-estado-accion">
              {c.aprobado ? (
                <Tecla href={props.siguiente.href} color="amarillo">
                  {props.siguiente.etiqueta} <ArrowRight size={20} strokeWidth={2.6} aria-hidden="true" />
                </Tecla>
              ) : repasar.length > 0 ? (
                <>
                  <Tecla href={`/aula/${props.curso}/${repasar[0].slug}`} color="amarillo">
                    Empezar a repasar <ArrowRight size={20} strokeWidth={2.6} aria-hidden="true" />
                  </Tecla>
                  <Link href={`/aula/${props.curso}`} className="pb-enlace">Volver al curso</Link>
                </>
              ) : (
                <Tecla href={`/aula/${props.curso}`} color="amarillo">Volver al curso</Tecla>
              )}
            </div>
          </div>
          <div className="au-tarjeta-nota">
            <span className="dn-rotulo">Tu nota</span>
            <strong className="dn-numero dn-numero--grande">{nota(c.nota)} <small>sobre 10</small></strong>
            <span className="dn-barra" aria-hidden="true"><i style={{ width: `${c.nota * 10}%` }} /></span>
            {c.detalle.length > 0 && (
              <span className="dn-detalle">
                {c.aciertos} {c.aciertos === 1 ? "acierto" : "aciertos"} · {c.fallos} {c.fallos === 1 ? "fallo" : "fallos"}
                {c.fallos > 0 && " (cada fallo resta)"}
              </span>
            )}
          </div>
        </div>
      </section>

      {!c.aprobado && repasar.length > 0 && (
        <section className="pb-franja au-franja">
          <div className="pb-in">
            <h2 className="dn-h2">Lo que conviene repasar</h2>
            <p className="dn-sub">Son las lecciones de las preguntas que fallaste. Esta lista se queda aquí hasta que repitas el examen.</p>
            <Repaso curso={props.curso} lecciones={repasar} />
          </div>
        </section>
      )}

      {c.detalle.length > 0 && (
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
      )}
    </>
  );
}
