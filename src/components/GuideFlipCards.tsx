"use client";

import type { CSSProperties, ReactNode } from "react";
import { useGiro } from "@/components/cuaderno/useGiro";

/**
 * Una tarjeta de estudio que gira. Los textos van cortos (30-11-2026, el
 * admin: «simplifica las explicaciones, que no sean tan extensas»):
 *
 *   · `titulo`: el concepto.
 *   · `frente`: la pregunta o el gancho de delante, en una línea.
 *   · `idea`: detrás, la respuesta en una frase (8-12 palabras).
 *   · `puntos`: dos matices, de 15 palabras como mucho cada uno.
 *
 * Entre dobles asteriscos, lo que se resalta: `"una **clave** así"`.
 */
export interface TarjetaGiro {
  titulo: string;
  frente: string;
  idea: string;
  puntos: string[];
}

/** concepto: glosario; riesgo: errores y riesgos, siempre en coral; paso: un proceso en orden. */
export type TipoTarjetas = "concepto" | "riesgo" | "paso";

/** Los colores fuertes de las guías, los mismos de las cabeceras de los apartados. */
const COLORES = ["#0f7490", "#137a52", "#5642d6", "#b04a08", "#b8334b"];
const RIESGO = "#b8334b";

/** «una **clave** así» → texto con la clave resaltada. */
function rico(texto: string): ReactNode[] {
  return texto.split(/\*\*(.+?)\*\*/g).map((trozo, i) =>
    i % 2 === 1 ? <b key={i} className="gfc-resalta">{trozo}</b> : trozo,
  );
}

/**
 * La tarjeta: por delante, su color con el concepto y el gancho; por detrás,
 * la idea en grande y dos matices. El giro, su sonido y su vibración son los
 * de todas las tarjetas de la web (useGiro.ts y giro.css).
 *
 * Las dos caras están en el HTML desde el principio: Google y los lectores de
 * pantalla las leen aunque nadie la gire. Comparten celda de la rejilla, así
 * que la tarjeta mide lo que la cara más larga. CSS en guias.css.
 */
function Tarjeta({ t, i, tipo }: { t: TarjetaGiro; i: number; tipo: TipoTarjetas }) {
  const { girada, alternar, claseGiro } = useGiro();
  const color = tipo === "riesgo" ? RIESGO : COLORES[i % COLORES.length];

  return (
    <button
      type="button"
      className="gfc giro-zona"
      aria-pressed={girada}
      onClick={alternar}
      style={{ "--gc": color } as CSSProperties}
    >
      <span className={`gfc-giro ${claseGiro}`}>
        <span className="gfc-cara gfc-frente">
          <span className="gfc-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
          <span className="gfc-titulo">{t.titulo}</span>
          <span className="gfc-gancho">{t.frente}</span>
          <span className="gfc-gira" aria-hidden="true">Pulsa para girar</span>
        </span>

        <span className="gfc-cara gfc-dorso">
          <span className="gfc-dorso-tit">{t.titulo}</span>
          <span className="gfc-idea">{rico(t.idea)}</span>
          <span className="gfc-puntos">
            {t.puntos.map((p, k) => (
              <span key={k} className="gfc-punto">{rico(p)}</span>
            ))}
          </span>
        </span>
      </span>
    </button>
  );
}

export default function GuideFlipCards({ cards, tipo = "concepto" }: { cards: TarjetaGiro[]; tipo?: TipoTarjetas }) {
  return (
    <div className="gfc-mesa" data-n={cards.length}>
      {cards.map((t, i) => (
        <Tarjeta key={t.titulo} t={t} i={i} tipo={tipo} />
      ))}
    </div>
  );
}
