"use client";

import Link from "next/link";
import type { ComponentPropsWithoutRef, MouseEvent, ReactNode } from "react";
import { sonar, type Sonido } from "@/lib/sonidos";

/**
 * El botón de las guías: el de sus ejercicios, el quiz y sus avisos. Plano y
 * recto, siempre del mismo tamaño; suena al pulsarlo. CSS en guias.css.
 *
 *  · `principal` (por defecto): la acción de la pieza, en amarillo.
 *  · `opcion`: uno entre varios, o una acción menor. Si es una elección, lleva
 *    `aria-pressed`: el elegido se pinta en violeta solo con eso.
 *  · `noche`: la acción sobre un fondo de color claro.
 *  · `linea`: la acción menor sobre un fondo de color.
 */
interface Comunes {
  children: ReactNode;
  tipo?: "principal" | "opcion" | "noche" | "linea";
  /** Solo un icono: cuadrado. Necesita `aria-label`. */
  icono?: boolean;
  sonido?: Sonido;
  className?: string;
}

type ComoEnlace = Comunes & { href: string } & Omit<ComponentPropsWithoutRef<typeof Link>, "href" | "className" | "children">;
type ComoBoton = Comunes & { href?: undefined } & Omit<ComponentPropsWithoutRef<"button">, "className" | "children">;

export default function BotonGuia({ children, tipo = "principal", icono, sonido = "tecla", className, ...resto }: ComoEnlace | ComoBoton) {
  const clase = ["gbc-boton", tipo !== "principal" && `gbc-boton--${tipo}`, icono && "gbc-boton--icono", className].filter(Boolean).join(" ");

  if (resto.href !== undefined) {
    const { onClick, ...enlace } = resto as Omit<ComoEnlace, keyof Comunes>;
    return (
      <Link {...enlace} className={clase} onClick={(e: MouseEvent<HTMLAnchorElement>) => { sonar(sonido); onClick?.(e); }}>
        {children}
      </Link>
    );
  }
  const { onClick, ...boton } = resto as Omit<ComoBoton, keyof Comunes>;
  return (
    <button type="button" {...boton} className={clase} onClick={(e) => { sonar(sonido); onClick?.(e); }}>
      {children}
    </button>
  );
}
