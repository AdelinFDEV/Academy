import type { ReactNode } from "react";

/**
 * El panel de color de las guías: una lista de datos, unas fichas o una línea
 * de tiempo que, sueltas en tarjetas blancas, se camuflarían con la tarjeta
 * del apartado. Fondo suave de su color, el rótulo, el dato resumen y dentro
 * las piezas de cada guía. Estilos en guias.css (`.gbc-panel`).
 *
 * El color dice algo: coral, lo que sale mal; menta, lo que está bien; cielo,
 * un dato de la guía.
 */
export default function PanelDatos({
  color = "cielo",
  rotulo,
  titulo,
  children,
  className,
}: {
  color?: "cielo" | "coral" | "menta" | "amarillo" | "lila";
  /** De qué es el panel. */
  rotulo: string;
  /** El dato resumen, en grande. */
  titulo: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`gbc-panel gbc-panel--${color}${className ? ` ${className}` : ""}`}>
      <div className="gbc-panel-cab">
        <small>{rotulo}</small>
        <b>{titulo}</b>
      </div>
      {children}
    </div>
  );
}
