"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowDown, BookOpen, Check, Clock, ListOrdered, Star, Trophy, X } from "lucide-react";
import { bloquearScroll } from "@/lib/bloquearScroll";
import { sonar } from "@/lib/sonidos";
import "./guia-indice.css";

/**
 * El índice de una guía y el progreso de lectura (30-11-2026, pedido por el
 * admin: «el índice no me convence y el usuario no tiene progreso de lectura»).
 *
 * Tres piezas, todas de este componente:
 *   1. Arriba, el índice como un camino: un nodo numerado por apartado unido
 *      por una línea. Los apartados que el alumno ha CONFIRMADO como leídos
 *      se rellenan con su ✓; el que tiene en pantalla lleva su aro. Los
 *      enlaces están en el HTML desde el servidor: Google los sigue.
 *   2. Al final de cada apartado, la marca «Lo he leído»: una tecla con su
 *      casilla que, al pulsarla, se estampa con un ✓, suena y suelta unas
 *      chispas. Eso colorea su cuadradito del índice y guarda el punto de
 *      lectura. Se puede desmarcar pulsándola otra vez. El quiz no la lleva:
 *      tiene su propio final.
 *   3. Al bajar, una tecla flotante con el anillo de lo leído (apartados
 *      confirmados de los que hay) que abre el índice en una ventana.
 *
 * Lo leído se guarda en este navegador (localStorage, una lista por guía,
 * con la ruta de la página como clave) y, si el alumno tiene cuenta, también
 * en Supabase (tabla guia_lectura, api/guia-lectura): le sigue de un
 * dispositivo a otro. Al entrar se juntan los dos, sin perder nada. Sin
 * cuenta, funciona igual, solo en ese navegador. Al
 * volver, si quedaba algo a medias, un aviso abajo ofrece seguir en el primer
 * apartado sin confirmar.
 *
 * Las marcas se pintan con un portal dentro de cada sección (al final de su
 * `.gbc-gc`): las guías no tienen que añadir nada.
 *
 * Lo usan TODAS las guías (las nuevas también): `<GuiaIndice secciones={…} />`
 * en lugar del índice escrito a mano. Ver /admin/guias-instrucciones.
 */

export interface SeccionGuia {
  id: string;
  label: string;
}

/** Qué parte de la pantalla cuenta como «estoy leyendo aquí»: un tercio desde arriba. */
const LINEA_LECTURA = 0.35;
const CLAVE = (ruta: string) => `guia-leido:${ruta}`;
/** El slug de la guía, sacado de la ruta (/guias/solana → solana). */
const slugDe = (ruta: string) => ruta.split("/").filter(Boolean).pop() ?? "";

/** Guarda en la cuenta la lista entera de apartados leídos. Si falla, queda en el navegador. */
function guardarEnCuenta(secciones: string[]) {
  void fetch("/api/guia-lectura", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ slug: slugDe(window.location.pathname), secciones }),
  }).catch(() => { /* sin red: ya está en el navegador */ });
}

/** Los datos de la guía que enseña el índice arriba. Los pone GuiaIndice (servidor). */
export interface DatosGuia {
  nivel: "básico" | "intermedio" | "avanzado" | null;
  minutos: string | null;
  logro: string | null;
}

const NIVELES = { "básico": 1, "intermedio": 2, "avanzado": 3 } as const;

export default function GuiaIndiceCliente({ secciones, datos }: { secciones: readonly SeccionGuia[]; datos: DatosGuia }) {
  const [actual, setActual] = useState(-1);
  const [flotante, setFlotante] = useState(false);
  const [abierto, setAbierto] = useState(false);
  const [leidos, setLeidos] = useState<Set<string>>(() => new Set());
  const [recien, setRecien] = useState<string | null>(null);
  const [sitios, setSitios] = useState<{ id: string; el: HTMLElement }[]>([]);
  const [seguir, setSeguir] = useState<SeccionGuia | null>(null);
  const indiceRef = useRef<HTMLElement>(null);
  // Con cuenta, el progreso se guarda también en Supabase (api/guia-lectura).
  const conCuenta = useRef(false);

  // Los apartados que se confirman: todos menos el quiz.
  const marcables = secciones.filter(s => s.id !== "quiz");
  const progreso = marcables.length ? Math.round((marcables.filter(s => leidos.has(s.id)).length / marcables.length) * 100) : 0;

  // Al montar: lee lo guardado, prepara el sitio de cada marca al final de su
  // apartado y, si quedaba algo a medias, ofrece seguir. Todo en la siguiente
  // vuelta, fuera del propio efecto.
  useEffect(() => {
    const creados: HTMLElement[] = [];
    const reloj = window.setTimeout(() => {
      let guardados: string[] = [];
      try { guardados = JSON.parse(window.localStorage.getItem(CLAVE(window.location.pathname)) ?? "[]") as string[]; } catch { /* sin almacenamiento */ }
      const set = new Set(guardados.filter(id => secciones.some(s => s.id === id)));
      setLeidos(set);

      const lista: { id: string; el: HTMLElement }[] = [];
      for (const s of secciones) {
        if (s.id === "quiz") continue;
        const sec = document.getElementById(s.id);
        if (!sec) continue;
        const hueco = document.createElement("div");
        hueco.className = "gix-marca-sitio";
        (sec.querySelector(":scope > .gbc-gc") ?? sec).appendChild(hueco);
        creados.push(hueco);
        lista.push({ id: s.id, el: hueco });
      }
      setSitios(lista);

      // Volver donde lo dejó: solo si ya confirmó algo, no lo ha acabado y
      // entra por arriba (sin un enlace a un apartado concreto).
      const pendiente = secciones.find(s => s.id !== "quiz" && !set.has(s.id));
      if (set.size > 0 && pendiente && !window.location.hash && window.scrollY < 200) setSeguir(pendiente);

      // Con cuenta: se junta lo de este navegador con lo guardado en la
      // cuenta (nada se pierde) y, si el navegador traía algo nuevo, se sube.
      void fetch(`/api/guia-lectura?slug=${encodeURIComponent(slugDe(window.location.pathname))}`)
        .then(r => (r.ok ? r.json() as Promise<{ conCuenta?: boolean; secciones?: string[] }> : null))
        .then(datos => {
          if (!datos?.conCuenta) return;
          conCuenta.current = true;
          const remotos = (datos.secciones ?? []).filter(id => secciones.some(s => s.id === id));
          const juntos = new Set([...set, ...remotos]);
          setLeidos(juntos);
          try { window.localStorage.setItem(CLAVE(window.location.pathname), JSON.stringify([...juntos])); } catch { /* sin almacenamiento */ }
          if (juntos.size !== remotos.length) guardarEnCuenta([...juntos]);
          const sigue = secciones.find(s => s.id !== "quiz" && !juntos.has(s.id));
          if (juntos.size > 0 && sigue && !window.location.hash && window.scrollY < 200) setSeguir(sigue);
        })
        .catch(() => { /* sin red: vale lo del navegador */ });
    }, 0);
    return () => {
      window.clearTimeout(reloj);
      creados.forEach(h => h.remove());
    };
  }, [secciones]);

  // Mide en cada desplazamiento (una vez por fotograma) qué apartado está en pantalla.
  useEffect(() => {
    let fotograma = 0;
    const medir = () => {
      fotograma = 0;
      const linea = window.innerHeight * LINEA_LECTURA;
      let i = -1;
      secciones.forEach((s, k) => {
        const c = document.getElementById(s.id)?.getBoundingClientRect();
        if (c && c.top <= linea) i = k;
      });
      setActual(i);
      const ind = indiceRef.current?.getBoundingClientRect();
      setFlotante(!!ind && ind.bottom < 0);
      if (window.scrollY > 600) setSeguir(null);
    };
    const pedir = () => { if (!fotograma) fotograma = window.requestAnimationFrame(medir); };
    pedir();
    window.addEventListener("scroll", pedir, { passive: true });
    window.addEventListener("resize", pedir);
    return () => {
      window.removeEventListener("scroll", pedir);
      window.removeEventListener("resize", pedir);
      if (fotograma) window.cancelAnimationFrame(fotograma);
    };
  }, [secciones]);

  const cerrar = useCallback(() => { sonar("cerrar"); setAbierto(false); }, []);

  // La ventana: bloquea el scroll de detrás y se cierra con Escape.
  useEffect(() => {
    if (!abierto) return;
    const soltar = bloquearScroll();
    const alTeclear = (e: KeyboardEvent) => { if (e.key === "Escape") cerrar(); };
    document.addEventListener("keydown", alTeclear);
    return () => { soltar(); document.removeEventListener("keydown", alTeclear); };
  }, [abierto, cerrar]);

  /** Marca o desmarca un apartado como leído, y lo guarda. */
  const alternar = (id: string) => {
    const nuevo = new Set(leidos);
    if (nuevo.has(id)) {
      nuevo.delete(id);
      sonar("interruptor");
      setRecien(null);
    } else {
      nuevo.add(id);
      const todos = marcables.every(s => nuevo.has(s.id));
      sonar(todos ? "logro" : "acierto");
      setRecien(id);
    }
    setLeidos(nuevo);
    setSeguir(null);
    try { window.localStorage.setItem(CLAVE(window.location.pathname), JSON.stringify([...nuevo])); } catch { /* sin almacenamiento */ }
    if (conCuenta.current) guardarEnCuenta([...nuevo]);
  };

  /** Baja con suavidad a un apartado y deja su ancla en la dirección. */
  const bajarA = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    history.replaceState(null, "", `#${id}`);
  };

  /** Desde la ventana: la cierra y, ya con el scroll suelto, baja al apartado. */
  const irA = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setAbierto(false);
    window.requestAnimationFrame(() => bajarA(id));
  };

  const estado = (s: SeccionGuia, k: number) =>
    leidos.has(s.id) ? "is-leido" : k === actual ? "is-actual" : "";
  const esQuiz = (s: SeccionGuia) => s.id === "quiz";
  const marca = (s: SeccionGuia, k: number) =>
    leidos.has(s.id) ? <Check size={14} strokeWidth={3.4} aria-hidden="true" />
      : esQuiz(s) ? <Star size={13} strokeWidth={2.8} aria-hidden="true" />
        : String(k + 1).padStart(2, "0");

  return (
    <>
      <nav ref={indiceRef} className="gix" aria-label="Índice de la guía">
        <div className="gix-hoja">
          <div className="gix-cab">
            <span className="gix-titulo">Índice</span>
            {/* Los datos de la guía (30-11-2026: antes iban en una línea a mano
                encima del titular): nivel, tiempo, apartados y su logro. */}
            <ul className="gix-datos" aria-label="Sobre esta guía">
              {datos.nivel && (
                <li className={`gix-dato is-nivel n-${NIVELES[datos.nivel]}`}>
                  <span className="gix-dato-nivel" aria-hidden="true"><i /><i /><i /></span>
                  <span className="gix-dato-txt"><small>Nivel</small> <b>{datos.nivel}</b></span>
                </li>
              )}
              {datos.minutos && (
                <li className="gix-dato is-tiempo">
                  <Clock size={14} strokeWidth={2.6} aria-hidden="true" />
                  <span className="gix-dato-txt"><small>Lectura</small> <b>{datos.minutos}</b></span>
                </li>
              )}
              <li className="gix-dato is-apartados">
                <BookOpen size={14} strokeWidth={2.6} aria-hidden="true" />
                <span className="gix-dato-txt"><small>Apartados</small> <b>{secciones.length}</b></span>
              </li>
              {datos.logro && (
                <li className="gix-dato is-logro">
                  <Trophy size={14} strokeWidth={2.6} aria-hidden="true" />
                  <span className="gix-dato-txt"><small>Logro</small> <b>{datos.logro}</b></span>
                </li>
              )}
            </ul>
            <span className="gix-progreso">
              <span className="gix-barra" aria-hidden="true"><i style={{ width: `${progreso}%` }} /></span>
              <b>{progreso} %</b> leído
            </span>
          </div>
          <ol className="gix-camino">
            {secciones.map((s, k) => (
              <li key={s.id} className={`${estado(s, k)}${esQuiz(s) ? " is-quiz" : ""}`}>
                <a href={`#${s.id}`} aria-current={k === actual ? "location" : undefined}>
                  <span className="gix-nodo">{marca(s, k)}</span>
                  <span className="gix-nombre">{s.label}</span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </nav>

      {/* La tarjeta de cierre de cada apartado (rehecha el 30-11-2026): su
          número grande en una teclita, el nombre, los puntitos de lo que
          llevas leído de la guía y la tecla para confirmarlo. Al pulsarla se
          estampa un sello «¡Leído!» y aparece «Sigue» hacia el siguiente. */}
      {sitios.map(({ id, el }) => {
        const k = secciones.findIndex(s => s.id === id);
        const s = secciones[k];
        const hecho = leidos.has(id);
        const siguiente = secciones[k + 1];
        const n = String(k + 1).padStart(2, "0");
        const hechos = marcables.filter(x => leidos.has(x.id)).length;
        return createPortal(
          <div className={`gix-marca${hecho ? " is-hecha" : ""}${recien === id ? " is-recien" : ""}`}>
            <span className="gix-marca-num" aria-hidden="true">{hecho ? <Check size={22} strokeWidth={3.4} /> : n}</span>
            <div className="gix-marca-info">
              <span className="gix-marca-etq">Apartado {n} de {marcables.length}</span>
              <b className="gix-marca-nombre">{s.label}</b>
              <span className="gix-marca-puntos" aria-label={`${hechos} de ${marcables.length} apartados leídos`}>
                {marcables.map(x => (
                  <i key={x.id} className={`${leidos.has(x.id) ? "is-leido" : ""}${x.id === id ? " is-este" : ""}`} />
                ))}
              </span>
            </div>
            <div className="gix-marca-acciones">
              {hecho && siguiente ? (
                <button type="button" className="gix-marca-sigue" onClick={() => bajarA(siguiente.id)}>
                  <span>Sigue</span>
                  <small>{siguiente.label}</small>
                  <ArrowDown size={16} strokeWidth={3} aria-hidden="true" />
                </button>
              ) : !hecho ? (
                <button type="button" className="gix-marca-tecla" onClick={() => alternar(id)} aria-pressed={false}>
                  <span className="gix-marca-caja" aria-hidden="true">
                    <svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
                  </span>
                  Lo he leído
                </button>
              ) : null}
              {hecho && (
                <button type="button" className="gix-marca-deshacer" onClick={() => alternar(id)} aria-pressed={true}>
                  Desmarcar
                </button>
              )}
            </div>
            {/* El sello, estampado al confirmar. */}
            <span className="gix-sello" aria-hidden="true">¡Leído!</span>
            <span className="gix-marca-chispas" aria-hidden="true">{Array.from({ length: 10 }, (_, i) => <i key={i} style={{ "--i": i } as React.CSSProperties} />)}</span>
          </div>,
          el,
          id,
        );
      })}

      {/* Volver donde lo dejó. */}
      {seguir && (
        <div className="gix-seguir" role="status">
          <span className="gix-seguir-txt">
            <small>Te quedaste en</small>
            <b>{seguir.label}</b>
          </span>
          <button type="button" className="gix-seguir-ir" onClick={() => { sonar("abrir"); setSeguir(null); bajarA(seguir.id); }}>
            Seguir <ArrowDown size={14} strokeWidth={2.8} aria-hidden="true" />
          </button>
          <button type="button" className="gix-seguir-cerrar" onClick={() => setSeguir(null)} aria-label="Cerrar el aviso">
            <X size={15} strokeWidth={2.8} aria-hidden="true" />
          </button>
        </div>
      )}

      {/* La tecla flotante, al bajar del índice. */}
      <button
        type="button"
        className={`gix-tecla ${progreso >= 100 ? "is-hecha" : progreso >= 50 ? "is-mitad" : progreso > 0 ? "is-empezada" : "is-nueva"}${flotante && !abierto ? " is-visible" : ""}`}
        onClick={() => { sonar("abrir"); setAbierto(true); }}
        aria-label={`Índice de la guía: llevas el ${progreso} % leído`}
        aria-haspopup="dialog"
        tabIndex={flotante ? 0 : -1}
      >
        {/* Rediseñada el 30-11-2026 (el admin: «el 100 % no entra en el
            círculo»): el anillo va en tramos, uno por apartado, que se
            rellenan al marcarlo como leído; el número lleva el % debajo, y al
            terminar la tecla pasa a menta con su estrella. */}
        <svg viewBox="0 0 48 48" className="gix-anillo" aria-hidden="true">
          {marcables.map((x, i) => {
            const tramo = 100 / marcables.length;
            const hueco = marcables.length > 1 ? Math.min(4, tramo * 0.3) : 0;
            return (
              <circle
                key={x.id}
                cx="24" cy="24" r="20"
                pathLength={100}
                className={`gix-anillo-tramo${leidos.has(x.id) ? " is-leido" : ""}`}
                strokeDasharray={`${tramo - hueco} ${100 - tramo + hueco}`}
                strokeDashoffset={-(i * tramo + hueco / 2)}
                style={{ transitionDelay: `${i * 40}ms` }}
              />
            );
          })}
        </svg>
        {progreso >= 100 ? (
          <span className="gix-tecla-hecho" aria-hidden="true"><Star size={22} strokeWidth={2.4} /></span>
        ) : (
          <span className="gix-tecla-pct" aria-hidden="true"><b>{progreso}</b><small>%</small></span>
        )}
        <span className="gix-tecla-ic" aria-hidden="true">{progreso >= 100 ? <Check size={14} strokeWidth={3.2} /> : <ListOrdered size={14} strokeWidth={2.6} />}</span>
      </button>

      {abierto && createPortal(
        <div className="gix-velo" onClick={cerrar}>
          <div className="gix-ventana" role="dialog" aria-modal="true" aria-labelledby="gix-ventana-tit" onClick={e => e.stopPropagation()}>
            <header className="gix-ventana-cab">
              <div>
                <span className="gix-ventana-etq">Tu lectura</span>
                <h2 id="gix-ventana-tit">{progreso >= 100 ? "¡Guía leída!" : `Llevas el ${progreso} %`}</h2>
              </div>
              <button type="button" className="gix-cerrar" onClick={cerrar} aria-label="Cerrar el índice" autoFocus>
                <X size={18} strokeWidth={2.8} aria-hidden="true" />
              </button>
            </header>
            <span className="gix-barra gix-barra--grande" aria-hidden="true"><i style={{ width: `${progreso}%` }} /></span>
            <ol className="gix-lista">
              {secciones.map((s, k) => (
                <li key={s.id} className={`${estado(s, k)}${esQuiz(s) ? " is-quiz" : ""}`}>
                  <a href={`#${s.id}`} onClick={irA(s.id)} aria-current={k === actual ? "location" : undefined}>
                    <span className="gix-nodo">{marca(s, k)}</span>
                    <span className="gix-nombre">{s.label}</span>
                    {k === actual && <span className="gix-aqui">estás aquí</span>}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </div>,
        document.body,
      )}
    </>
  );
}
