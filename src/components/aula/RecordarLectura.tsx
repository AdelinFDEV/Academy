"use client";

import { useEffect } from "react";

/**
 * Devuelve al alumno al punto de la lección donde lo dejó (27-12-2026). Una
 * lección dura de diez a quince minutos de lectura y, hasta entonces, salir a
 * mitad obligaba a buscar a ojo por dónde se iba.
 *
 * Guarda en el navegador, por lección, qué parte del texto lleva leída (una
 * proporción del alto del cuerpo, no píxeles: aguanta que cambie el ancho de
 * la ventana). Al volver a entrar, baja hasta ahí. No hace nada si la lección
 * ya está completada (entonces se relee desde arriba) ni si apenas se había
 * empezado, y lo olvida al llegar al final.
 *
 * No pinta nada: nada se queda anclado ni flotando (CURSOS.md § 14).
 */
export default function RecordarLectura({ clave, hecha }: { clave: string; hecha: boolean }) {
  useEffect(() => {
    const cuerpo = document.querySelector<HTMLElement>(".au-cuerpo");
    if (!cuerpo) return;
    const nombre = `aula-lectura-${clave}`;

    const leer = (): number | null => {
      try {
        const v = Number(localStorage.getItem(nombre));
        return Number.isFinite(v) && v > 0 && v < 1 ? v : null;
      } catch {
        return null;
      }
    };
    const olvidar = () => {
      try {
        localStorage.removeItem(nombre);
      } catch {
        /* sin almacenamiento: no hay nada que olvidar */
      }
    };

    if (hecha) {
      olvidar();
      return;
    }

    // Solo si se llega arriba del todo: al volver con «atrás», el navegador ya
    // recoloca la página él solo y no hay que pelearse con él.
    const guardado = leer();
    let cuadro = 0;
    if (guardado !== null && window.scrollY < 40) {
      cuadro = requestAnimationFrame(() => {
        const caja = cuerpo.getBoundingClientRect();
        const destino = window.scrollY + caja.top + guardado * caja.height - window.innerHeight * 0.25;
        if (destino > 400) window.scrollTo({ top: destino, behavior: "instant" });
      });
    }

    let pendiente = 0;
    const apuntar = () => {
      pendiente = 0;
      const caja = cuerpo.getBoundingClientRect();
      if (caja.height <= 0) return;
      // El punto que se está leyendo: un cuarto de pantalla por debajo del borde de arriba.
      const leido = (window.innerHeight * 0.25 - caja.top) / caja.height;
      if (leido >= 0.97) return olvidar();
      if (leido < 0.06) return;
      try {
        localStorage.setItem(nombre, leido.toFixed(4));
      } catch {
        /* sin almacenamiento: no se recuerda, y ya está */
      }
    };
    const onScroll = () => {
      if (!pendiente) pendiente = window.setTimeout(apuntar, 400);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(cuadro);
      window.removeEventListener("scroll", onScroll);
      if (pendiente) window.clearTimeout(pendiente);
    };
  }, [clave, hecha]);

  return null;
}
