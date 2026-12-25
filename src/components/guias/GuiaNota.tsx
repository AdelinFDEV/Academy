import type { ReactNode } from "react";

/**
 * Un aviso dentro de una guía: una nota lateral, un error típico o un dato
 * curioso. Una caja recta del color de lo que dice (guias.css, «El aviso»).
 *
 * Dentro, el título va en `.gbc-nota-titulo` y el texto en `.gbc-nota-cuerpo`.
 * Va justo debajo del párrafo que comenta y a lo ancho del texto.
 *
 * Colores: amarillo para una nota o un dato; coral para un riesgo o un error;
 * menta para lo que está bien.
 */
export default function GuiaNota({
  color = "amarillo",
  className,
  children,
}: {
  color?: "amarillo" | "coral" | "menta";
  className?: string;
  children: ReactNode;
}) {
  return <aside className={`gbc-nota gbc-nota--${color}${className ? ` ${className}` : ""}`}>{children}</aside>;
}
