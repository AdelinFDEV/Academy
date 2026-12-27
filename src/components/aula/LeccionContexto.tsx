"use client";

import { createContext, useContext, type ReactNode } from "react";

/**
 * Lo que los bloques de una lección necesitan saber de fuera de su JSON: en qué
 * curso y en qué lección están, cómo se llaman las demás lecciones (para
 * nombrar la que repasa un bloque) y lo que el alumno ya tiene escrito en sus
 * cuadernos. Lo pone la página de la lección, en el servidor, y lo leen
 * `Marco` (la etiqueta «Repaso») y `Cuaderno` (la caja para escribir).
 *
 * Fuera de una lección no hay contexto (`null`): los bloques se pintan igual,
 * sin etiqueta de repaso y con la caja de escribir apagada.
 */
export interface DatosLeccion {
  /** El slug del curso. */
  curso: string;
  /** El slug de esta lección. */
  leccion: string;
  /** La primera lección abre con el diagnóstico y la última lo repite. */
  lugar: "primera" | "ultima" | "medio";
  /** El título de cada lección del curso, por su slug. Son públicos: salen en la ficha. */
  titulos: Record<string, string>;
  /** Lo que el alumno ha escrito en los cuadernos del curso, por su clave. */
  apuntes: Record<string, string>;
}

const Contexto = createContext<DatosLeccion | null>(null);

export function LeccionProvider({ datos, children }: { datos: DatosLeccion; children: ReactNode }) {
  return <Contexto.Provider value={datos}>{children}</Contexto.Provider>;
}

export const useLeccion = () => useContext(Contexto);
