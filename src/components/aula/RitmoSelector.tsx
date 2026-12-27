"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Check, Coffee, Flame, Footprints, Zap } from "lucide-react";
import Tecla from "@/components/cuaderno/Tecla";
import { sonar } from "@/lib/sonidos";

/**
 * Elegir el ritmo: cuántas horas a la semana. De aquí sale el cronograma.
 * Cada opción enseña la fecha en que terminaría, para que el alumno elija
 * sabiendo qué compromete y no un número abstracto. Cada una lleva su color y
 * su icono (del más pausado al más intenso); la elegida, en tinta y con su
 * marca.
 */

const OPCIONES = [
  { minutos: 60, nombre: "Tranquilo", detalle: "1 h a la semana", tono: "menta", Icono: Coffee },
  { minutos: 120, nombre: "Constante", detalle: "2 h a la semana", tono: "cielo", Icono: Footprints },
  { minutos: 180, nombre: "Decidido", detalle: "3 h a la semana", tono: "amarillo", Icono: Flame },
  { minutos: 300, nombre: "Intensivo", detalle: "5 h a la semana", tono: "coral", Icono: Zap },
];

const DIA_MS = 24 * 60 * 60 * 1000;

export default function RitmoSelector({
  curso,
  minutosTotales,
  actual,
  textoBoton = "Empezar el curso",
}: {
  curso: string;
  minutosTotales: number;
  /** El ritmo que ya tiene, si está cambiándolo. */
  actual?: number;
  textoBoton?: string;
}) {
  const router = useRouter();
  const [elegido, setElegido] = useState(actual ?? 120);
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fin = (minutos: number) =>
    new Intl.DateTimeFormat("es-ES", { day: "numeric", month: "long", timeZone: "Europe/Madrid" }).format(
      new Date(Date.now() + (minutosTotales / (minutos / 7)) * DIA_MS),
    );

  async function guardar() {
    setEnviando(true);
    setError(null);
    try {
      const r = await fetch("/api/cursos/inscripcion", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ curso, minutosSemana: elegido }),
      });
      const d: { error?: string } = await r.json();
      if (!r.ok) throw new Error(d.error ?? "No se pudo guardar.");
      sonar("guardado");
      router.refresh();
    } catch (e) {
      sonar("error");
      setError(e instanceof Error ? e.message : "No se pudo guardar.");
      setEnviando(false);
    }
  }

  return (
    <div>
      <div className="au-ritmo" role="radiogroup" aria-label="Horas a la semana">
        {OPCIONES.map((o) => (
          <button
            key={o.minutos}
            type="button"
            role="radio"
            aria-checked={elegido === o.minutos}
            className={`au-ritmo-opcion au-ritmo-opcion--${o.tono}`}
            onClick={() => setElegido(o.minutos)}
          >
            <span className="au-ritmo-icono" aria-hidden="true"><o.Icono size={22} strokeWidth={2.4} /></span>
            <span className="au-ritmo-marca" aria-hidden="true"><Check size={15} strokeWidth={3.4} /></span>
            <span className="au-ritmo-nombre">{o.nombre}</span>
            <strong className="au-ritmo-horas">{o.detalle}</strong>
            <span className="au-ritmo-fin">Terminarías el {fin(o.minutos)}</span>
          </button>
        ))}
      </div>
      {error && <p className="au-error" role="alert">{error}</p>}
      <div className="au-ritmo-accion">
        <Tecla color="amarillo" onClick={guardar} disabled={enviando || elegido === actual}>
          {enviando ? "Guardando…" : textoBoton}
          {!enviando && <ArrowRight size={20} strokeWidth={2.6} aria-hidden="true" />}
        </Tecla>
        <p>Puedes cambiarlo cuando quieras. Lo que lleves hecho no se pierde.</p>
      </div>
    </div>
  );
}
