"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { Bitcoin, Coins } from "lucide-react";
import { PORTFOLIOS, type PortfolioId } from "@/lib/portfolios";
import Tecla from "@/components/cuaderno/Tecla";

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
 * Desde el 30-11-2026 (pedido por el admin) el selector ya no va suelto encima
 * de la cartera: vive DENTRO del cuadro de resumen de cada una, en una bandeja
 * conjunta con las dos teclas, junto al estado en vivo y las cifras. Por eso
 * el estado se reparte por contexto y cada cartera pinta su `SelectorCarteras`.
 * Como hay uno por cartera (el de la oculta no se ve), no son pestañas ARIA
 * con id único sino dos botones con `aria-pressed`.
 */

const ICONO: Record<PortfolioId, ReactNode> = {
  spot: <Coins size={18} strokeWidth={2.4} aria-hidden="true" />,
  dca: <Bitcoin size={18} strokeWidth={2.4} aria-hidden="true" />,
};

/** Lo que hay dentro de cada cartera, en dos palabras, bajo su nombre. */
const SUBTITULO: Record<PortfolioId, string> = {
  spot: "Altcoins",
  dca: "Acumulando BTC",
};

/**
 * La línea que explica la cartera abierta, junto al selector. Es propia del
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

/**
 * La bandeja con las dos carteras y la línea que explica la abierta. La pinta
 * cada cartera en la cabecera de su cuadro de resumen.
 */
export function SelectorCarteras({ en }: { en: PortfolioId }) {
  const ctx = useContext(CarteraActiva);
  if (!ctx) return null;
  const { activa, elegir } = ctx;

  function cambiar(id: PortfolioId) {
    if (id === activa) return;
    elegir(id);
    // El selector de la cartera que se abre es otro botón: el foco se va con él.
    requestAnimationFrame(() => document.getElementById(`pv-sel-${id}-${id}`)?.focus());
  }

  return (
    <div className="pv-selector-bloque">
      <div className="pv-selector" role="group" aria-label="Carteras">
        {PORTFOLIOS.map((p) => {
          const es = p.id === activa;
          return (
            <Tecla
              key={p.id}
              id={`pv-sel-${en}-${p.id}`}
              aria-pressed={es}
              aria-controls={`pv-panel-${p.id}`}
              color={es ? (p.id === "dca" ? "naranja" : "menta") : "blanca"}
              className={`pv-selector-tecla pv-selector-tecla--${p.id}${es ? " is-activa" : ""}`}
              onClick={() => cambiar(p.id)}
            >
              <span className="pv-selector-ic">{ICONO[p.id]}</span>
              <span className="pv-selector-txt">
                <span className="pv-selector-nombre">{p.label}</span>
                <span className="pv-selector-sub">{SUBTITULO[p.id]}</span>
              </span>
            </Tecla>
          );
        })}
      </div>
      <p className="pv-selector-desc">{EXPLICA[activa]}</p>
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
      <div className="pv-panel" role="region" id="pv-panel-spot" aria-label="Cartera spot" hidden={activa !== "spot"}>
        {spot}
      </div>
      <div className="pv-panel" role="region" id="pv-panel-dca" aria-label="DCA de Bitcoin" hidden={activa !== "dca"}>
        {dca}
      </div>
    </CarteraActiva.Provider>
  );
}
