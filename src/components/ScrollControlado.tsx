"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * El scroll controlado de toda la web en el ordenador (24-12-2026, pedido por
 * el admin: «que bajar por la página esté siempre controlado»). Vive en el
 * layout raíz.
 *
 * La rueda o el trackpad no mueven la página directamente: mueven un destino, y
 * la página va hacia él con frenada suave. El destino nunca se adelanta más de
 * `ADELANTO` pantallas, y eso pone un tope a la velocidad: por fuerte que sea
 * el gesto, la página no sale disparada.
 *
 * - Mueve el scroll DE VERDAD (`scrollTo`), no un `transform` sobre la página:
 *   así el texto sigue nítido y lo fijo (`position: sticky`) sigue funcionando.
 * - No toca el móvil, el teclado, la barra de scroll ni las anclas.
 * - Lo que tiene su propio scroll (ventanas, listas, tablas) sigue con el suyo.
 * - Con «reducir movimiento» en el sistema, el scroll es el del navegador.
 */

/** Lo rápido que se acerca al destino (por segundo). Más alto, más directo. */
const FRENADA = 9;
/** Cuántas pantallas puede adelantarse el destino. El tope es FRENADA × ADELANTO. */
const ADELANTO = 0.45;

const mando = { parar: () => {} };

/** Si lo que hay bajo el ratón tiene scroll vertical propio y le toca moverse a él. */
function tieneScrollPropio(desde: Element | null, sentido: number): boolean {
  for (let n = desde; n && n !== document.body && n !== document.documentElement; n = n.parentElement) {
    if (n.tagName === "DIALOG") return true;
    if (n.scrollHeight <= n.clientHeight + 1) continue;
    const { overflowY, overscrollBehaviorY } = getComputedStyle(n);
    if (overflowY !== "auto" && overflowY !== "scroll") continue;
    if (overscrollBehaviorY !== "auto") return true;
    if (sentido < 0 ? n.scrollTop > 0 : n.scrollTop + n.clientHeight < n.scrollHeight - 1) return true;
  }
  return false;
}

export default function ScrollControlado() {
  const ruta = usePathname();
  // Al cambiar de página, lo que quedaba de movimiento se olvida.
  useEffect(() => mando.parar(), [ruta]);

  useEffect(() => {
    const raiz = document.documentElement;
    const apto = window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)");
    let fotograma = 0;
    let antes = 0;
    let posicion = 0;
    let destino = 0;
    /** Dónde quedó la página tras el último paso. */
    let puesta = 0;

    const parar = () => {
      if (fotograma) window.cancelAnimationFrame(fotograma);
      fotograma = 0;
    };
    mando.parar = parar;

    const limite = () => raiz.scrollHeight - window.innerHeight;

    const paso = (ahora: number) => {
      // Si la página se ha movido por otra causa (una imagen que carga encima),
      // se sigue desde ahí en vez de pelear con ella.
      const ajeno = window.scrollY - puesta;
      if (Math.abs(ajeno) > 1) { posicion += ajeno; destino += ajeno; }

      // Por tiempo y no por fotograma: igual a 60 que a 120 Hz.
      const dt = Math.min(0.05, Math.max(0, (ahora - antes) / 1000));
      antes = ahora;
      posicion += (destino - posicion) * (1 - Math.exp(-FRENADA * dt));
      const fin = Math.abs(destino - posicion) < 0.4;
      if (fin) posicion = destino;
      window.scrollTo({ top: posicion, behavior: "instant" });
      puesta = window.scrollY;
      fotograma = fin ? 0 : window.requestAnimationFrame(paso);
    };

    const girar = (e: WheelEvent) => {
      // Ctrl es el zoom; Mayúsculas y los gestos de lado, el scroll horizontal.
      if (e.defaultPrevented || !e.cancelable || e.ctrlKey || e.shiftKey) return;
      if (!e.deltaY || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      // Con una ventana abierta, la página está bloqueada (lib/bloquearScroll).
      if (getComputedStyle(raiz).overflowY === "hidden") return;
      if (tieneScrollPropio(e.target instanceof Element ? e.target : null, e.deltaY)) return;

      e.preventDefault();
      const unidad = e.deltaMode === 1 ? 34 : e.deltaMode === 2 ? window.innerHeight : 1;
      if (!fotograma) {
        posicion = destino = puesta = window.scrollY;
        antes = performance.now();
        fotograma = window.requestAnimationFrame(paso);
      }
      // Cambiar de sentido responde al momento: no hay que deshacer lo pendiente.
      if ((destino - posicion) * e.deltaY < 0) destino = posicion;
      const tope = window.innerHeight * ADELANTO;
      destino = Math.min(posicion + tope, Math.max(posicion - tope, destino + e.deltaY * unidad));
      destino = Math.min(limite(), Math.max(0, destino));
    };

    const ajustar = () => {
      window.removeEventListener("wheel", girar);
      parar();
      if (apto.matches) window.addEventListener("wheel", girar, { passive: false });
    };
    ajustar();
    apto.addEventListener("change", ajustar);
    // Un clic (también en la barra de scroll) o una tecla mandan sobre lo pendiente.
    window.addEventListener("pointerdown", parar);
    window.addEventListener("keydown", parar);
    return () => {
      apto.removeEventListener("change", ajustar);
      window.removeEventListener("wheel", girar);
      window.removeEventListener("pointerdown", parar);
      window.removeEventListener("keydown", parar);
      parar();
    };
  }, []);

  return null;
}
