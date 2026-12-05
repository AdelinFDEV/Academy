import Image from "next/image";
import type { ReactNode } from "react";
import personajes from "@/lib/personajes.json";

/**
 * Lo que ha dicho una persona real, con su retrato, su nombre y su cargo.
 *
 * La persona sale de la carpeta de personajes (`src/lib/personajes.json` y
 * `public/personajes/`), que mantiene la skill `capturas-guia`: se da de alta
 * una vez y se reutiliza en cualquier guía. Quien no tiene una foto con
 * licencia libre se pinta con sus iniciales.
 *
 * Reglas de la cita (están en la skill): las palabras son las suyas, leídas en
 * la fuente; si se han traducido, se dice; y lo que es un resumen va con
 * `parafrasis`, sin comillas.
 */
interface Personaje {
  nombre: string;
  cargo: string;
  foto?: string;
  fotoAutor?: string;
  fotoLicencia?: string;
}

const REGISTRO: Record<string, Personaje> = personajes;

function iniciales(nombre: string): string {
  return nombre.split(/\s+/).map((p) => p[0]).slice(0, 2).join("").toUpperCase();
}

export default function GuiaCita({
  persona,
  fuente,
  children,
  parafrasis = false,
  traducida = false,
}: {
  /** El `slug` de la persona en `personajes.json`. */
  persona: string;
  /** Dónde y cuándo lo dijo, en texto: «en X, 3 de diciembre de 2026». */
  fuente: string;
  children: ReactNode;
  /** No son sus palabras literales, sino un resumen de su postura: sin comillas. */
  parafrasis?: boolean;
  /** La original estaba en otro idioma y la traducción es nuestra. */
  traducida?: boolean;
}) {
  const p = REGISTRO[persona];
  if (!p) throw new Error(`GuiaCita: «${persona}» no está en src/lib/personajes.json`);

  return (
    <figure className="gbc-cita">
      {p.foto ? (
        <Image className="gbc-cita-foto" src={p.foto} alt={`Retrato de ${p.nombre}`} width={400} height={400} sizes="72px" />
      ) : (
        <span className="gbc-cita-foto gbc-cita-foto--iniciales" aria-hidden="true">{iniciales(p.nombre)}</span>
      )}
      <div className="gbc-cita-cuerpo">
        <blockquote className={parafrasis ? "gbc-cita-texto" : "gbc-cita-texto gbc-cita-texto--literal"}>
          {children}
        </blockquote>
        <figcaption>
          <strong>{p.nombre}</strong>
          <span>{p.cargo}</span>
          <small>
            {parafrasis ? "Su postura, resumida" : "Dicho"} {fuente}
            {traducida ? " · traducción propia" : ""}
            {p.foto && p.fotoAutor ? ` · Foto: ${p.fotoAutor}, ${p.fotoLicencia} (Wikimedia Commons)` : ""}
          </small>
        </figcaption>
      </div>
    </figure>
  );
}
