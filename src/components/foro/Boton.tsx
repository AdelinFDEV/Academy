"use client";

import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { sonar } from "@/lib/sonidos";

/**
 * Los botones del foro: planos, con su clic. Con `href` es un enlace; sin él,
 * un <button>. Los colores, en foro.css (`.fo-boton`).
 *   amarillo → la acción principal · linea → la secundaria · texto → discreta
 *   coral → borrar o avisar · verde → elegir la respuesta
 */
export type TonoBoton = "amarillo" | "linea" | "texto" | "coral" | "verde";

type Comunes = { children: ReactNode; tono?: TonoBoton; tamano?: "peq" | "normal" | "grande"; className?: string };
type Enlace = Comunes & { href: string } & Omit<ComponentPropsWithoutRef<typeof Link>, "href" | "className" | "children">;
type Pulsador = Comunes & { href?: undefined } & Omit<ComponentPropsWithoutRef<"button">, "className" | "children">;

export default function Boton({ children, tono = "amarillo", tamano = "normal", className = "", ...resto }: Enlace | Pulsador) {
  const clase = `fo-boton fo-boton--${tono}${tamano === "normal" ? "" : ` fo-boton--${tamano}`}${className ? ` ${className}` : ""}`;
  const clic = () => sonar("tecla");
  if (resto.href !== undefined) {
    return <Link {...(resto as Enlace)} className={clase} onPointerDown={clic}>{children}</Link>;
  }
  const { type, ...boton } = resto as Pulsador;
  return <button type={type ?? "button"} {...boton} className={clase} onPointerDown={clic}>{children}</button>;
}
