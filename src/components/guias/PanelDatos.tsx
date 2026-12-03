import type { ReactNode } from "react";

/**
 * El panel de color de las guías: una lista de datos, unas fichas o una línea
 * de tiempo que, sueltas en tarjetas blancas, se camuflarían con la hoja blanca
 * («nada blanco sobre blanco», 30-11-2026).
 *
 * Fondo suave de su color, cabecera con teclita, rótulo a mano y el dato
 * resumen, y dentro las tarjetas blancas de cada guía. Nació en la guía de
 * Solana (el registro de paradas) y se sacó a común el 03-12-2026 para no
 * copiarlo en cada guía. Estilos en src/app/guias/guias.css (`.gbc-panel`).
 *
 * El color dice algo: coral, lo que sale mal; menta, lo que está bien; cielo,
 * un dato de la guía.
 */
export default function PanelDatos({
  color = "cielo",
  icono,
  rotulo,
  titulo,
  children,
  className,
}: {
  color?: "cielo" | "coral" | "menta" | "amarillo" | "lila";
  /** Un icono de lucide, a 20 px. */
  icono: ReactNode;
  /** La línea a mano, encima: de qué es el panel. */
  rotulo: string;
  /** El dato resumen, en grande. */
  titulo: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`gbc-panel gbc-panel--${color}${className ? ` ${className}` : ""}`}>
      <div className="gbc-panel-cab">
        <span className="gbc-panel-ic" aria-hidden="true">{icono}</span>
        <div>
          <small>{rotulo}</small>
          <b>{titulo}</b>
        </div>
      </div>
      {children}
    </div>
  );
}
