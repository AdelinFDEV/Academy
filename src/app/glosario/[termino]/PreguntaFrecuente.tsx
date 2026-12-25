import type { ReactNode } from "react";

/**
 * Una pregunta frecuente de la ficha: un `<details>` de siempre, con su texto
 * en el HTML desde el principio (lo lee Google aunque esté plegada). Va dentro
 * de `.pb-faq` (pub.css), que le da el aspecto: aquí no hay clases.
 *
 * La animación y el sonido de abrir y cerrar los pone `AcordeonesSuaves`
 * (layout raíz) para todos los `<details>` de la web: aquí no se añade nada,
 * o sonaría dos veces.
 */
export default function PreguntaFrecuente({ pregunta, respuesta }: { pregunta: string; respuesta: string }) {
  return (
    <details>
      <summary>{pregunta}</summary>
      <p>{conEnlaces(respuesta)}</p>
    </details>
  );
}

/**
 * Las respuestas son texto, pero alguna trae un enlace a otra ficha escrito
 * en HTML (`<a href="/glosario/…">…</a>`). Pintada tal cual, el visitante leía
 * las etiquetas (pasaba en «riesgo de contraparte»). Aquí ese enlace se
 * convierte en un enlace de verdad; el resto sigue siendo texto, sin pasar
 * por `dangerouslySetInnerHTML`. Solo enlaces internos: empiezan por «/».
 */
function conEnlaces(texto: string): ReactNode {
  // Con los dos grupos, `split` devuelve [texto, href, rótulo, texto, href, rótulo…].
  const trozos = texto.split(/<a href="(\/[^"]*)">([^<]*)<\/a>/);
  if (trozos.length === 1) return texto;
  const nodos: ReactNode[] = [];
  for (let i = 0; i < trozos.length; i += 3) {
    if (trozos[i]) nodos.push(trozos[i]);
    if (i + 2 < trozos.length) nodos.push(<a key={i} href={trozos[i + 1]}>{trozos[i + 2]}</a>);
  }
  return nodos;
}
