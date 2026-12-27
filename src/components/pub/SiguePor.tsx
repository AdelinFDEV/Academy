import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Crown } from "lucide-react";

/**
 * «Ahora, a fondo»: por dónde seguir al acabar en el diccionario (su índice y
 * cada ficha). Tres tarjetas de color, cada una con su dibujo, como las piezas
 * del hero de la portada (27-12-2026).
 *
 * Antes eran tres columnas con una etiqueta, un nombre y un párrafo sobre
 * líneas finas: el mismo dibujo que una fila del diccionario, y se leían como
 * tres términos más. Ahora no se parecen a nada de lo que hay encima.
 *
 * Toda la tarjeta lleva a su página: el enlace del nombre se estira por encima.
 * Estilos en pub.css (`.pb-sigue`).
 */
export default function SiguePor({ guias, cursos, calculadora = "/calculadora" }: {
  /** Guías publicadas. Con 0, la frase va sin número. */
  guias: number;
  /** Cursos publicados. Con 0, la frase va sin número. */
  cursos: number;
  /** Dónde está la calculadora (del catálogo de herramientas). */
  calculadora?: string;
}) {
  const piezas = [
    {
      id: "guias",
      href: "/guias",
      nombre: "Guías",
      linea: guias > 0 ? `${guias} guías: cada criptomoneda, a fondo` : "Cada criptomoneda, a fondo",
      ir: "Ver las guías",
      dibujo: "/cuaderno/lupa-pegatina.webp",
      premium: false,
    },
    {
      id: "calculadora",
      href: calculadora,
      nombre: "Calculadora",
      linea: "¿Puede llegar a ese precio? Compruébalo",
      ir: "Abrir la calculadora",
      dibujo: "/iconos/calculadora.svg",
      premium: false,
    },
    {
      id: "cursos",
      href: "/cursos",
      nombre: "Cursos",
      linea: cursos > 0 ? `${cursos} cursos, con examen y certificado` : "Con examen y certificado",
      ir: "Ver los cursos",
      dibujo: "/cuaderno/cursos-pegatina.webp",
      premium: true,
    },
  ];

  return (
    <ul className="pb-sigue">
      {piezas.map((p) => (
        <li key={p.id} className={`pb-sigue-pieza pb-sigue-pieza--${p.id}`}>
          <Image src={p.dibujo} alt="" width={200} height={200} className="pb-sigue-dibujo" unoptimized={p.dibujo.endsWith(".svg")} draggable={false} />
          {p.premium ? (
            <span className="pb-sigue-etiqueta pb-sigue-etiqueta--premium">
              <Crown size={13} strokeWidth={2.4} fill="currentColor" aria-hidden="true" /> Premium
            </span>
          ) : (
            <span className="pb-sigue-etiqueta">Gratis</span>
          )}
          <h3 className="pb-sigue-nombre"><Link href={p.href}>{p.nombre}</Link></h3>
          <p className="pb-sigue-linea">{p.linea}</p>
          <span className="pb-sigue-ir" aria-hidden="true">{p.ir} <ArrowRight size={18} strokeWidth={2.8} /></span>
        </li>
      ))}
    </ul>
  );
}
