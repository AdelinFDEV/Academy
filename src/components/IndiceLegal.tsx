import type { CSSProperties } from "react";

export interface ApartadoLegal {
  id: string;
  numero: string;
  titulo: string;
}

/**
 * El índice de las páginas legales (LegalShell): el título a un lado y, al
 * otro, los apartados en dos columnas que se leen de arriba abajo, con una
 * línea entre fila y fila. Cada uno lleva a su apartado.
 *
 * Es HTML sin JavaScript: va arriba y no persigue al scroll (el admin rechazó
 * lo anclado), así que ya no hay «apartado actual» que encender. Su CSS vive
 * en legal-shell.css.
 */
export default function IndiceLegal({ apartados }: { apartados: ApartadoLegal[] }) {
  // Las filas que hacen falta para repartirlos en dos columnas: sin decirlo,
  // la rejilla los pondría de lado a lado (1 y 2 arriba, 3 y 4 debajo…).
  const filas = Math.ceil(apartados.length / 2);

  return (
    <nav id="lg-indice" className="lg-indice" aria-labelledby="lg-indice-titulo">
      <div className="lg-indice-cab">
        <h2 id="lg-indice-titulo" className="pb-h2">Índice</h2>
        <p>{apartados.length} {apartados.length === 1 ? "apartado" : "apartados"}</p>
      </div>

      {/* `role`: sin viñetas, Safari deja de anunciarla como lista. El número
          va pintado aparte y callado: el de la lista ya lo dice. */}
      <ol role="list" className="lg-indice-lista" style={{ "--lg-filas": filas } as CSSProperties}>
        {apartados.map((a) => (
          <li key={a.id}>
            <a href={`#${a.id}`}>
              <span className="lg-indice-num" aria-hidden="true">{a.numero}</span>
              <span>{a.titulo}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
