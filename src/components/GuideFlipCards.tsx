"use client";

import type { CSSProperties, ReactNode } from "react";
import { AlertTriangle, Lightbulb, RotateCw } from "lucide-react";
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
 * Entre dobles asteriscos, lo que se resalta a rotulador: `"una **clave** así"`.
 */
export interface TarjetaGiro {
  titulo: string;
  frente: string;
  idea: string;
  puntos: string[];
}

/** concepto: glosario (número y bombilla); riesgo: errores y riesgos (aviso, en coral y naranja); paso: un proceso en orden. */
export type TipoTarjetas = "concepto" | "riesgo" | "paso";

const COLORES: Record<TipoTarjetas, string[]> = {
  concepto: ["cielo", "menta", "lila", "naranja", "amarillo", "coral"],
  riesgo: ["coral", "naranja", "amarillo", "coral", "naranja", "amarillo"],
  paso: ["cielo", "menta", "lila", "naranja", "amarillo", "coral"],
};

/** «una **clave** así» → texto con la clave resaltada a rotulador. */
function rico(texto: string): ReactNode[] {
  return texto.split(/\*\*(.+?)\*\*/g).map((trozo, i) =>
    i % 2 === 1 ? <b key={i} className="gfc-resalta">{trozo}</b> : trozo,
  );
}

/**
 * La tarjeta (estilo «Cuaderno de estudio»), rehecha el 30-11-2026: por
 * delante, una ficha de color con su número (o su aviso), el concepto y el
 * gancho a mano, y la esquina doblada que invita a girarla, sin texto de
 * pista; por detrás, papel de cuadrícula con la idea en grande y dos matices.
 * El giro, su sonido, su vibración y el golpe contra el cuaderno son los de
 * todas las tarjetas de la web (useGiro.ts y giro.css).
 *
 * Las dos caras están en el HTML desde el principio: Google y los lectores de
 * pantalla las leen aunque nadie la gire. Comparten celda de la rejilla, así
 * que la tarjeta mide lo que la cara más larga. CSS en guias.css («Tarjetas
 * que giran»).
 */
function Tarjeta({ t, i, tipo }: { t: TarjetaGiro; i: number; tipo: TipoTarjetas }) {
  const { girada, alternar, claseGiro } = useGiro();
  const color = COLORES[tipo][i % COLORES[tipo].length];
  const sello = tipo === "riesgo"
    ? <AlertTriangle size={20} strokeWidth={2.6} />
    : <span>{String(i + 1).padStart(2, "0")}</span>;

  return (
    <button
      type="button"
      className={`gfc gfc--${tipo} giro-zona`}
      aria-pressed={girada}
      onClick={alternar}
      style={{
        "--retraso": `${i * 80}ms`,
        "--gc": `var(--${color})`,
        "--gc-o": `var(--${color}-o)`,
        "--giro-impacto": `var(--${color})`,
      } as CSSProperties}
    >
      <span className={`gfc-giro ${claseGiro}`}>
        <span className="gfc-cara gfc-frente" data-marca={tipo === "riesgo" ? "!" : String(i + 1)}>
          <span className="gfc-sello" aria-hidden="true">{sello}</span>
          <span className="gfc-titulo">{t.titulo}</span>
          <span className="gfc-gancho">{t.frente}</span>
          <span className="gfc-esquina" aria-hidden="true"><RotateCw size={19} strokeWidth={2.8} /></span>
        </span>

        <span className="gfc-cara gfc-dorso">
          <span className="gfc-dorso-cab">
            <span className="gfc-dorso-ic" aria-hidden="true">
              {tipo === "riesgo" ? <AlertTriangle size={14} strokeWidth={2.8} /> : <Lightbulb size={14} strokeWidth={2.8} />}
            </span>
            <span className="gfc-dorso-tit">{t.titulo}</span>
          </span>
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
