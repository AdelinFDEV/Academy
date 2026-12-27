"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import Tecla from "@/components/cuaderno/Tecla";
import { sonar } from "@/lib/sonidos";

/**
 * «Completar y seguir» al final de una lección: la marca como hecha y lleva
 * a lo siguiente (otra lección o el examen del módulo). Si ya estaba hecha,
 * solo navega.
 *
 * Las dos frases del botón llegan escritas (`etiqueta` con la lección hecha,
 * `completar` sin hacer): hasta el 27-12-2026 la segunda se montaba aquí, y
 * salía «Completar y ir al examen».
 *
 * Completarla suena a `avance` (un paso más en el camino); si no se guarda,
 * a `error`, con el aviso a la vista.
 */
export default function BotonCompletar({
  curso,
  leccion,
  hecha,
  destino,
  etiqueta,
  completar: textoCompletar,
}: {
  curso: string;
  leccion: string;
  hecha: boolean;
  destino: string;
  /** El botón con la lección ya hecha: «Seguir», «Ir al examen». */
  etiqueta: string;
  /** El botón con la lección sin hacer: «Completar y seguir», «Completar e ir al examen». */
  completar: string;
}) {
  const router = useRouter();
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function completar() {
    if (hecha) {
      router.push(destino);
      return;
    }
    setEnviando(true);
    setError(null);
    try {
      const r = await fetch("/api/cursos/leccion", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ curso, leccion }),
      });
      const d: { error?: string } = await r.json();
      if (!r.ok) throw new Error(d.error ?? "No se pudo guardar el progreso.");
      sonar("avance");
      try {
        localStorage.removeItem(`aula-lectura-${curso}-${leccion}`);
      } catch {
        /* sin almacenamiento: nada que olvidar */
      }
      router.push(destino);
      router.refresh();
    } catch (e) {
      sonar("error");
      setError(e instanceof Error ? e.message : "No se pudo guardar el progreso.");
      setEnviando(false);
    }
  }

  return (
    <div>
      <Tecla color="amarillo" tamano="grande" onClick={completar} disabled={enviando}>
        {!hecha && <Check size={20} strokeWidth={3} aria-hidden="true" />}
        {enviando ? "Guardando…" : hecha ? etiqueta : textoCompletar}
        {!enviando && <ArrowRight size={20} strokeWidth={2.6} aria-hidden="true" />}
      </Tecla>
      {error && <p className="au-error" role="alert">{error}</p>}
    </div>
  );
}
