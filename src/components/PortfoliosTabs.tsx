"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { PORTFOLIOS, type PortfolioId } from "@/lib/portfolios";
import { sonar } from "@/lib/sonidos";

/**
 * El conmutador entre carteras.
 *
 * Vive aparte de las dos carteras porque cada una es un componente pesado con
 * su propio estado, y meter el conmutador dentro de cualquiera de ellas dejaría
 * a la otra colgando de su hermana.
 *
 * El estado NO va en la URL a propósito: `/portfolio` es una ruta de pago que
 * ni siquiera está en el sitemap, así que no hay nada que indexar por cartera,
 * y un `?tab=` añadiría una URL más que mantener a cambio de nada.
 *
 * Las pestañas van DENTRO de la franja de tinta de cada cartera (pedido por el
 * admin el 30-11-2026: el selector no va suelto encima), junto al estado en
 * vivo. Por eso el estado se reparte por contexto y cada cartera pinta su
 * `SelectorCarteras`. Como hay uno por cartera (el de la oculta no se ve), no
 * son pestañas ARIA con id único sino dos botones con `aria-pressed`.
 */

/**
 * La línea que explica cada cartera, junto a su resultado. Es propia del
 * panel privado: la `desc` de `portfolios.ts` sigue siendo la de la ficha
 * pública. Lo clave, en negrita, para leerla de un vistazo (30-11-2026).
 * Solo dice lo que el panel hace: el spot refresca los precios cada 30 s
 * (PortfolioClient) y el DCA guarda cada compra con su fecha y su precio.
 */
const EXPLICA: Record<PortfolioId, ReactNode> = {
  spot: (
    <>
      Las <strong>altcoins que tengo ahora mismo</strong>: a qué precio entré en cada una,
      cuánto pesa en la cartera y <strong>cómo va desde la compra</strong>, con los precios
      al día.
    </>
  ),
  dca: (
    <>
      Mi <strong>Bitcoin comprado poco a poco</strong>, suba o baje el mercado: cada
      aportación con su fecha y su precio, y <strong>el precio medio</strong> que me ha
      quedado.
    </>
  ),
};

const CarteraActiva = createContext<{
  activa: PortfolioId;
  elegir: (id: PortfolioId) => void;
} | null>(null);

/** Qué es esta cartera, en una frase. La pinta cada una bajo su rentabilidad. */
export function ExplicaCartera({ de }: { de: PortfolioId }) {
  return <p className="pv-explica">{EXPLICA[de]}</p>;
}

/** Las dos carteras como pestañas y, a su derecha, el estado de los precios. */
export function SelectorCarteras({ en, children }: { en: PortfolioId; children?: ReactNode }) {
  const ctx = useContext(CarteraActiva);
  if (!ctx) return null;
  const { activa, elegir } = ctx;

  function cambiar(id: PortfolioId) {
    if (id === activa) return;
    sonar("pestana");
    elegir(id);
    // El selector de la cartera que se abre es otro botón: el foco se va con él.
    requestAnimationFrame(() => document.getElementById(`pv-sel-${id}-${id}`)?.focus());
  }

  return (
    <div className="pv-barra">
      <div className="dn-pestanas" role="group" aria-label="Carteras">
        {PORTFOLIOS.map((p) => (
          <button
            key={p.id}
            type="button"
            id={`pv-sel-${en}-${p.id}`}
            className={`dn-pestana${p.id === activa ? " is-on" : ""}`}
            aria-pressed={p.id === activa}
            aria-controls={`pv-panel-${p.id}`}
            onClick={() => cambiar(p.id)}
          >
            {p.label}
          </button>
        ))}
      </div>
      {children}
    </div>
  );
}

export default function PortfoliosTabs({
  spot,
  dca,
}: {
  spot: ReactNode;
  dca: ReactNode;
}) {
  const [activa, setActiva] = useState<PortfolioId>("spot");

  return (
    <CarteraActiva.Provider value={{ activa, elegir: setActiva }}>
      {/* Las dos se montan siempre y se oculta la que no toca: cambiar de
          cartera no debe volver a pedir precios a CoinGecko ni perder lo que
          hubiera a medio escribir en el formulario de admin. */}
      <div role="region" id="pv-panel-spot" aria-label="Cartera spot" hidden={activa !== "spot"}>
        {spot}
      </div>
      <div role="region" id="pv-panel-dca" aria-label="DCA de Bitcoin" hidden={activa !== "dca"}>
        {dca}
      </div>
    </CarteraActiva.Provider>
  );
}
