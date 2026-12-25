import type { CSSProperties } from "react";
import Link from "next/link";
import { Crown } from "lucide-react";
import { detalleDe, herramienta } from "@/lib/herramientas";

/**
 * «Adónde ir» en la página 404 (not-found.tsx) y en la de error (error.tsx):
 * las piezas principales de la web, cada una en su fila y entera un enlace.
 * Los estilos, en pagina-estado.css.
 *
 * No lleva «use client» ni lee nada del servidor a propósito: lo pintan las
 * dos, y error.tsx es de cliente. Por eso las cifras le llegan de fuera (la
 * 404 las cuenta en el servidor; la de error no puede y va sin ellas) y no se
 * importa aquí el diccionario entero para contar sus términos.
 */
export interface Destino {
  href: string;
  nombre: string;
  texto: string;
  /** Lo que dice la etiqueta. */
  acceso: "gratis" | "premium";
  /** La etiqueta, si no basta con «Gratis» o «Premium». */
  etiqueta?: string;
  /** El color de la pieza, el mismo en toda la web (ESTILO-PUBLICO.md). */
  color: string;
  /** Lo que pasa al pulsar. */
  ir: string;
}

/**
 * Las piezas, en el orden en que se ofrecen. Los nombres, las rutas y los
 * textos de los cursos y de la calculadora salen del catálogo
 * (`@/lib/herramientas`, fuente única). Las guías y los términos, con su
 * cifra si llega; sin ella (o a cero, si falló la lectura), la frase se queda
 * sin número: nunca uno a mano. Con una sola tampoco se dice: «1 guías» no es
 * una frase.
 */
export function destinos({ guias = 0, terminos = 0, foro = false }: {
  guias?: number;
  terminos?: number;
  /** El foro solo se ofrece a quien puede entrar (lo decide `foroALaVista`). */
  foro?: boolean;
} = {}): Destino[] {
  const losCursos = herramienta("cursos");
  const calculadora = herramienta("prediccion");

  const lista: (Destino | false)[] = [
    {
      href: "/guias",
      nombre: "Guías",
      texto: `${guias > 1 ? `${guias} guías` : "Guías"} de criptomonedas: cómo funciona cada una, para qué sirve y qué puede salir mal.`,
      acceso: "gratis",
      color: "var(--cielo-o)",
      ir: "Ver las guías",
    },
    {
      href: "/glosario",
      nombre: "Diccionario",
      texto: `${terminos > 1 ? `${terminos} términos` : "Los términos"} de criptomonedas y trading, explicados sin tecnicismos.`,
      acceso: "gratis",
      color: "var(--naranja-o)",
      ir: "Abrir el diccionario",
    },
    {
      href: detalleDe(losCursos),
      nombre: losCursos.label,
      texto: losCursos.desc,
      acceso: "premium",
      color: "var(--lila-o)",
      ir: "Ver los cursos",
    },
    foro && {
      href: "/foro",
      nombre: "Foro",
      texto: "Las dudas de cripto, resueltas entre todos. Leer es libre; participar es parte de Premium.",
      acceso: "gratis",
      etiqueta: "Leerlo es gratis",
      color: "#b8334b",
      ir: "Entrar al foro",
    },
    {
      href: detalleDe(calculadora),
      nombre: "Calculadora",
      texto: calculadora.desc,
      acceso: "gratis",
      color: "var(--cielo-o)",
      ir: "Abrir la calculadora",
    },
  ];
  return lista.filter((d): d is Destino => d !== false);
}

export default function DestinosEstado({ lista }: { lista: Destino[] }) {
  return (
    <ul className="pe-destinos">
      {lista.map((d) => (
        <li key={d.href} className="pe-destino" style={{ "--pe-c": d.color } as CSSProperties}>
          <div className="pe-destino-nombre">
            <h3 className="pb-h3"><Link href={d.href}>{d.nombre}</Link></h3>
            {d.acceso === "premium" ? (
              <span className="pb-etiqueta pb-etiqueta--premium">
                <Crown size={13} strokeWidth={2.4} fill="currentColor" aria-hidden="true" /> {d.etiqueta ?? "Premium"}
              </span>
            ) : (
              <span className="pb-etiqueta pb-etiqueta--gratis">{d.etiqueta ?? "Gratis"}</span>
            )}
          </div>
          <p>{d.texto}</p>
          {/* Va pintado: el enlace del nombre cubre la fila entera. */}
          <span className="pe-destino-ir" aria-hidden="true">{d.ir}</span>
        </li>
      ))}
    </ul>
  );
}
