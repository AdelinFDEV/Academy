"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Check, X } from "lucide-react";
import { bloquearScroll } from "@/lib/bloquearScroll";
import { sonar } from "@/lib/sonidos";
import "./guia-indice.css";

/**
 * El índice de una guía y el progreso de lectura. Tres piezas:
 *   1. El índice, en una franja bajo la cabecera: un nodo numerado por
 *      apartado. Los confirmados como leídos llevan su ✓ y el que está en
 *      pantalla va en blanco. Los enlaces están en el HTML desde el servidor:
 *      Google los sigue.
 *   2. Al final de cada apartado, el botón «Lo he leído». Se puede desmarcar.
 *      El quiz no lo lleva: tiene su propio final.
 *   3. Al bajar, un botón flotante con lo leído que abre el índice en una
 *      ventana.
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
 * justo después de la cabecera. Ver /admin/guias-instrucciones.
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

export default function GuiaIndiceCliente({ secciones, datos }: { secciones: readonly SeccionGuia[]; datos: DatosGuia }) {
  const [actual, setActual] = useState(-1);
  const [flotante, setFlotante] = useState(false);
  const [abierto, setAbierto] = useState(false);
  const [leidos, setLeidos] = useState<Set<string>>(() => new Set());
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

  // Qué apartado está en pantalla. Sin medir en cada fotograma: el navegador
  // avisa solo cuando un apartado cruza la línea de lectura. El margen de
  // arriba, enorme, hace que los ya pasados sigan contando como dentro.
  useEffect(() => {
    const pasados = new Set<number>();
    const orden = new Map<Element, number>();
    const linea = new IntersectionObserver(
      entradas => {
        for (const e of entradas) {
          const k = orden.get(e.target);
          if (k === undefined) continue;
          if (e.isIntersecting) pasados.add(k);
          else pasados.delete(k);
        }
        setActual(Math.max(-1, ...pasados));
      },
      { rootMargin: `1000000px 0px -${Math.round((1 - LINEA_LECTURA) * 100)}% 0px` },
    );
    secciones.forEach((s, k) => {
      const el = document.getElementById(s.id);
      if (!el) return;
      orden.set(el, k);
      linea.observe(el);
    });
    // El botón flotante sale cuando el índice queda por encima de la pantalla.
    const arriba = new IntersectionObserver(([e]) => {
      if (e) setFlotante(!e.isIntersecting && e.boundingClientRect.bottom <= 0);
    });
    if (indiceRef.current) arriba.observe(indiceRef.current);
    return () => { linea.disconnect(); arriba.disconnect(); };
  }, [secciones]);

  // «Seguir donde lo dejaste» se retira al empezar a leer.
  useEffect(() => {
    if (!seguir) return;
    const mirar = () => { if (window.scrollY > 600) setSeguir(null); };
    window.addEventListener("scroll", mirar, { passive: true });
    return () => window.removeEventListener("scroll", mirar);
  }, [seguir]);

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
    } else {
      nuevo.add(id);
      const todos = marcables.every(s => nuevo.has(s.id));
      sonar(todos ? "logro" : "acierto");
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
    leidos.has(s.id) ? "is-leido" : k === actual ? "is-actual" : undefined;
  const marca = (s: SeccionGuia, k: number) =>
    leidos.has(s.id) ? <Check size={17} strokeWidth={3.4} aria-hidden="true" /> : k + 1;

  return (
    <>
      <nav ref={indiceRef} className="gix" aria-label="Índice de la guía">
        <div className="gix-cab">
          <span className="gix-titulo">Índice</span>
          <ul className="gix-datos" aria-label="Sobre esta guía">
            {datos.nivel && <li>Nivel {datos.nivel}</li>}
            {datos.minutos && <li>{datos.minutos} de lectura</li>}
            {datos.logro && <li>Logro {datos.logro}</li>}
          </ul>
          <span className="gix-progreso">{progreso} % leído</span>
        </div>
        <ol className="gix-camino">
          {secciones.map((s, k) => (
            <li key={s.id} className={estado(s, k)}>
              <a href={`#${s.id}`} aria-current={k === actual ? "location" : undefined}>
                <span className="gix-nodo">{marca(s, k)}</span>
                <span className="gix-nombre">{s.label}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>

      {/* El cierre de cada apartado: confirmar que se ha leído y seguir. */}
      {sitios.map(({ id, el }) => {
        const k = secciones.findIndex(s => s.id === id);
        const hecho = leidos.has(id);
        const siguiente = secciones[k + 1];
        const hechos = marcables.filter(x => leidos.has(x.id)).length;
        return createPortal(
          <div className="gix-marca">
            <p>{hecho ? `Llevas ${hechos} de ${marcables.length} apartados.` : "¿Has terminado este apartado?"}</p>
            <div className="gix-marca-acciones">
              {/* Apagado mientras queda por leer; en verde al marcarlo. Se desmarca igual. */}
              <button type="button" className="gix-boton gix-boton--leido" onClick={() => alternar(id)} aria-pressed={hecho}>
                <Check size={18} strokeWidth={3} aria-hidden="true" /> Lo he leído
              </button>
              {hecho && siguiente && (
                <button type="button" className="gix-boton" onClick={() => bajarA(siguiente.id)}>
                  Seguir: {siguiente.label}
                </button>
              )}
            </div>
          </div>,
          el,
          id,
        );
      })}

      {/* Volver donde lo dejó. */}
      {seguir && (
        <div className="gix-seguir" role="status">
          <p>Te quedaste en <b>{seguir.label}</b></p>
          <button type="button" className="gix-boton" onClick={() => { sonar("abrir"); setSeguir(null); bajarA(seguir.id); }}>
            Seguir
          </button>
          <button type="button" className="gix-cerrar" onClick={() => setSeguir(null)} aria-label="Cerrar el aviso">
            <X size={18} strokeWidth={2.6} aria-hidden="true" />
          </button>
        </div>
      )}

      {/* El botón flotante, al bajar del índice. */}
      <button
        type="button"
        className={`gix-tecla${flotante && !abierto ? " is-visible" : ""}`}
        onClick={() => { sonar("abrir"); setAbierto(true); }}
        aria-label={`Índice de la guía: llevas el ${progreso} % leído`}
        aria-haspopup="dialog"
        tabIndex={flotante ? 0 : -1}
      >
        <svg viewBox="0 0 48 48" className="gix-anillo" aria-hidden="true">
          {marcables.map((x, i) => {
            const tramo = 100 / marcables.length;
            const hueco = marcables.length > 1 ? Math.min(4, tramo * 0.3) : 0;
            return (
              <circle
                key={x.id}
                cx="24" cy="24" r="21"
                pathLength={100}
                className={leidos.has(x.id) ? "is-leido" : undefined}
                strokeDasharray={`${tramo - hueco} ${100 - tramo + hueco}`}
                strokeDashoffset={-(i * tramo + hueco / 2)}
              />
            );
          })}
        </svg>
        {progreso >= 100 ? <Check size={26} strokeWidth={3} aria-hidden="true" /> : <span aria-hidden="true">{progreso} %</span>}
      </button>

      {abierto && createPortal(
        <div className="gix-velo" onClick={cerrar}>
          <div className="gix-ventana" role="dialog" aria-modal="true" aria-labelledby="gix-ventana-tit" onClick={e => e.stopPropagation()}>
            <header className="gix-ventana-cab">
              <h2 id="gix-ventana-tit">{progreso >= 100 ? "Guía leída" : `Llevas el ${progreso} %`}</h2>
              <button type="button" className="gix-cerrar" onClick={cerrar} aria-label="Cerrar el índice" autoFocus>
                <X size={20} strokeWidth={2.6} aria-hidden="true" />
              </button>
            </header>
            <span className="gix-barra" aria-hidden="true"><i style={{ width: `${progreso}%` }} /></span>
            <ol className="gix-lista">
              {secciones.map((s, k) => (
                <li key={s.id} className={estado(s, k)}>
                  <a href={`#${s.id}`} onClick={irA(s.id)} aria-current={k === actual ? "location" : undefined}>
                    <span className="gix-nodo">{marca(s, k)}</span>
                    <span className="gix-nombre">{s.label}</span>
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
