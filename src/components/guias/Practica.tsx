import type { ReactNode } from "react";
import { PencilRuler } from "lucide-react";

/**
 * El marco de un EJERCICIO PRÁCTICO dentro de una guía: una calculadora, un
 * simulador, algo que el lector toca (30-11-2026, pedido por el admin: «que
 * tenga un estilo único y que no se camufle con el fondo»).
 *
 * Es una mesa de trabajo: papel cuadriculado lila, con su borde y su canto,
 * una pestaña arriba con «Ejercicio práctico» y el nombre, y dentro las
 * piezas en blanco para que resalten sobre la cuadrícula. Así nunca se
 * confunde con el texto ni con la hoja blanca de la guía.
 *
 * Toda pieza interactiva de una guía va dentro de un `<Practica>`; su CSS
 * propio (prefijo de la guía) solo coloca lo de dentro. Estilos en
 * src/app/guias/guias.css (`.gbc-practica`).
 */
export default function Practica({
  titulo,
  icono,
  children,
}: {
  titulo: string;
  /** Un icono de lucide para la pestaña. Por defecto, la regla y el lápiz. */
  icono?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="gbc-practica" aria-label={`Ejercicio práctico: ${titulo}`}>
      <header className="gbc-practica-cab">
        <span className="gbc-practica-ic" aria-hidden="true">{icono ?? <PencilRuler size={18} strokeWidth={2.4} />}</span>
        <span className="gbc-practica-tit">
          <small>Ejercicio práctico</small>
          <b>{titulo}</b>
        </span>
      </header>
      <div className="gbc-practica-cuerpo">{children}</div>
    </section>
  );
}
