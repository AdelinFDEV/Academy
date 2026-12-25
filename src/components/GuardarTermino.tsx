"use client";

import { useState } from "react";
import Link from "next/link";
import { Bookmark } from "lucide-react";
import Tecla from "@/components/cuaderno/Tecla";
import { sonar } from "@/lib/sonidos";

/**
 * «Guardar este término», en el hero de la ficha, para quien ya ha entrado.
 *
 * ── Por qué esto y no una banda ────────────────────────────────────────────
 *
 * A quien no tiene cuenta, la ficha le dice cómo conseguirla. A quien ya ha
 * entrado no se le pide nada: **ya convirtió**, y un bloque ahí solo compite
 * con lo que ha venido a leer. Lo que sí le sirve es esto: guardar el término.
 * Es la única acción de esta página que necesita cuenta, y ocupa un botón.
 *
 * ── Cómo guarda ────────────────────────────────────────────────────────────
 *
 * Con `/api/terms`, el mismo del listado del diccionario. Su POST ALTERNA
 * (guarda si no estaba y quita si estaba) y responde `{ saved }`. No tiene
 * DELETE: hasta el 25-12-2026 este botón lo llamaba para quitar, recibía un
 * 405 y volvía atrás, así que un término guardado no se podía quitar desde su
 * ficha. Ahora siempre es POST y manda lo que diga el servidor.
 *
 * La clave es `term`, no el slug: así lo guarda la tabla `saved_terms` desde
 * el principio. Los estilos, en la hoja de la ficha (`.tf-guardar`).
 */
export default function GuardarTermino({
  term,
  definition,
  category,
  guardadoInicial,
}: {
  term: string;
  definition: string;
  category: string;
  guardadoInicial: boolean;
}) {
  const [guardado, setGuardado] = useState(guardadoInicial);
  const [enCurso, setEnCurso] = useState(false);
  const [fallo, setFallo] = useState(false);

  async function alternar() {
    // Mientras responde el servidor, una segunda pulsación no hace nada. No se
    // desactiva la tecla: se pondría gris un instante en cada guardado.
    if (enCurso) return;
    setEnCurso(true);
    setFallo(false);
    // Se pinta el cambio antes de que responda el servidor: es una acción
    // trivial y esperar medio segundo a un tic hace que parezca rota.
    const previo = guardado;
    setGuardado(!previo);
    try {
      const res = await fetch("/api/terms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ term, definition, category }),
      });
      if (!res.ok) throw new Error(String(res.status));
      const { saved } = (await res.json()) as { saved?: boolean };
      // Manda el servidor: si se guardó o se quitó en otra pestaña, se acompasa.
      const ahora = typeof saved === "boolean" ? saved : !previo;
      setGuardado(ahora);
      // Guardar suena a guardado; quitarlo, al interruptor que se apaga.
      sonar(ahora ? "guardado" : "interruptor");
    } catch {
      // Si el servidor dice que no, la tecla vuelve atrás y se explica: el
      // sonido nunca es la única respuesta.
      sonar("error");
      setGuardado(previo);
      setFallo(true);
    } finally {
      setEnCurso(false);
    }
  }

  return (
    <div className="tf-guardar">
      {/* Amarilla mientras es lo que queda por hacer; blanca, con el marcador
          relleno, cuando ya está guardado. */}
      <Tecla
        color={guardado ? "blanca" : "amarillo"}
        onClick={alternar}
        aria-pressed={guardado}
        aria-busy={enCurso}
        className="tf-guardar-tecla"
      >
        <Bookmark size={18} strokeWidth={2.4} fill={guardado ? "currentColor" : "none"} aria-hidden="true" />
        {guardado ? "Guardado" : "Guardar este término"}
      </Tecla>
      <p className="tf-guardar-nota" role="status">
        {fallo ? (
          <span className="tf-guardar-error">No se ha podido guardar. Inténtalo de nuevo.</span>
        ) : guardado ? (
          <>
            Lo tienes en tu panel.{" "}
            <Link href="/dashboard#dh-terminos-titulo" className="pb-enlace">Ver mis términos</Link>
          </>
        ) : (
          "Se queda en tu panel, para repasarlo cuando quieras."
        )}
      </p>
    </div>
  );
}
