import type { ReactNode } from "react";

/**
 * El marco de un EJERCICIO PRÁCTICO dentro de una guía: una calculadora, un
 * simulador, algo que el lector toca. Un bloque azul noche, para que nunca se
 * confunda con el texto, con las piezas de dentro en blanco.
 *
 * Toda pieza interactiva de una guía va dentro de un `<Practica>`; su CSS
 * propio (prefijo de la guía) solo coloca lo de dentro. Lo que vaya suelto,
 * sin su caja blanca, se escribe en claro. Con `hoja`, todo el contenido va
 * sobre una sola hoja blanca. Estilos en guias.css.
 */
export default function Practica({ titulo, hoja = false, children }: { titulo: string; hoja?: boolean; children: ReactNode }) {
  return (
    <section className="gbc-practica" aria-label={`Ejercicio práctico: ${titulo}`}>
      <header className="gbc-practica-cab">
        <small>Ejercicio práctico</small>
        <b>{titulo}</b>
      </header>
      <div className={`gbc-practica-cuerpo${hoja ? " gbc-practica-cuerpo--hoja" : ""}`}>{children}</div>
    </section>
  );
}
