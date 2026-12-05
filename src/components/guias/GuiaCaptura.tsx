import Image from "next/image";
import type { ReactNode } from "react";
import capturas from "@/lib/capturas.json";

/**
 * Una captura de otra web dentro de una guía: la prueba de lo que el texto
 * cuenta. La imagen y sus datos los deja la skill `capturas-guia`
 * (`.claude/skills/capturas-guia/`), que apunta cada una en
 * `src/lib/capturas.json`: de ahí salen aquí las medidas, el `alt` y el pie
 * con la fuente y la fecha, para que nadie los escriba a mano.
 *
 * La fuente va en texto y no enlazada: en el cuerpo de una guía no hay
 * enlaces externos (AUDITORIA-SEO.md, 9.5).
 */
interface Captura {
  guia: string;
  fuente: string;
  titulo: string;
  capturada: string;
  ancho: number;
  alto: number;
  alt?: string;
}

const REGISTRO: Record<string, Captura> = capturas;

const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];

/** «2026-12-05» → «5 de diciembre de 2026», sin pasar por `Date` ni por zonas horarias. */
function fechaLarga(iso: string): string {
  const [a, m, d] = iso.split("-").map(Number);
  return `${d} de ${MESES[m - 1]} de ${a}`;
}

function dominio(url: string): string {
  return new URL(url).hostname.replace(/^www\./, "");
}

export default function GuiaCaptura({
  archivo,
  children,
  estrecha = false,
}: {
  /** La ruta pública de la imagen, tal como figura en `capturas.json`. */
  archivo: string;
  /** El pie: qué enseña la captura y por qué importa. */
  children: ReactNode;
  /** Para capturas verticales (una publicación de X): no ocupa todo el ancho. */
  estrecha?: boolean;
}) {
  const c = REGISTRO[archivo];
  if (!c) throw new Error(`GuiaCaptura: «${archivo}» no está en src/lib/capturas.json`);

  return (
    <figure className={`gbc-captura${estrecha ? " gbc-captura--estrecha" : ""}`}>
      <div className="gbc-captura-marco">
        <Image
          src={archivo}
          alt={c.alt ?? c.titulo}
          width={c.ancho}
          height={c.alto}
          sizes={estrecha ? "(max-width: 640px) 100vw, 480px" : "(max-width: 1100px) 100vw, 980px"}
        />
      </div>
      <figcaption>
        {children}{" "}
        <span className="gbc-captura-fuente">
          Fuente: {dominio(c.fuente)}, capturado el {fechaLarga(c.capturada)}.
        </span>
      </figcaption>
    </figure>
  );
}
