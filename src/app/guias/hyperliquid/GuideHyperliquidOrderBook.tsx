"use client";

import { useMemo, useState } from "react";
import Practica from "@/components/guias/Practica";

interface Level {
  price: number;
  size: number; // en BTC
}

// Libro de órdenes de ejemplo para BTC-PERP (didáctico, no datos reales).
const ASKS: Level[] = [
  { price: 48005, size: 0.8 },
  { price: 48012, size: 1.5 },
  { price: 48025, size: 2.2 },
  { price: 48050, size: 3.0 },
  { price: 48090, size: 4.5 },
];
const BIDS: Level[] = [
  { price: 47995, size: 0.9 },
  { price: 47988, size: 1.6 },
  { price: 47975, size: 2.4 },
  { price: 47950, size: 3.2 },
  { price: 47910, size: 4.6 },
];

const MAX_SIZE = ASKS.reduce((s, l) => s + l.size, 0); // liquidez total de venta
const MAX_DEPTH = Math.max(...ASKS.map((l) => l.size), ...BIDS.map((l) => l.size));

const dolares = (n: number) => n.toLocaleString("es-ES", { maximumFractionDigits: 0 }) + " $";
const decimales = (n: number, cifras: number) =>
  n.toLocaleString("es-ES", { minimumFractionDigits: cifras, maximumFractionDigits: cifras });

export default function GuideHyperliquidOrderBook() {
  const [size, setSize] = useState(1.2);

  const fill = useMemo(() => {
    let remaining = size;
    let cost = 0;
    let filled = 0;
    const consumed: number[] = [];
    for (const level of ASKS) {
      if (remaining <= 0.0001) {
        consumed.push(0);
        continue;
      }
      const take = Math.min(remaining, level.size);
      cost += take * level.price;
      filled += take;
      remaining -= take;
      consumed.push(take / level.size);
    }
    const bestAsk = ASKS[0].price;
    const avg = filled > 0 ? cost / filled : bestAsk;
    const slippage = ((avg - bestAsk) / bestAsk) * 100;
    return { consumed, avg, slippage, filled, partial: remaining > 0.0001, cost };
  }, [size]);

  return (
    <Practica titulo="Un libro de órdenes de Bitcoin, con datos de ejemplo" hoja>
      {/* Asks (ventas) — de mayor a menor precio, el mejor ask pegado al centro */}
      <div className="hl-ob-side">
        {ASKS.map((_, i) => i).reverse().map((i) => {
          const l = ASKS[i];
          const eaten = fill.consumed[i];
          return (
            <div key={`a${i}`} className={`hl-ob-row ask${eaten > 0 ? " is-eaten" : ""}`}>
              <span className="hl-ob-depth ask" style={{ width: `${(l.size / MAX_DEPTH) * 100}%` }} />
              {eaten > 0 && <span className="hl-ob-eat" style={{ width: `${(l.size / MAX_DEPTH) * 100 * eaten}%` }} />}
              <span className="hl-ob-price ask">{dolares(l.price)}</span>
              <span className="hl-ob-size">{decimales(l.size, 1)}</span>
            </div>
          );
        })}
      </div>

      {/* Spread / precio medio */}
      <div className="hl-ob-mid">
        <span>Spread</span>
        <strong>{dolares(ASKS[0].price - BIDS[0].price)}</strong>
        <span>{dolares((ASKS[0].price + BIDS[0].price) / 2)}</span>
      </div>

      {/* Bids (compras) */}
      <div className="hl-ob-side">
        {BIDS.map((l, i) => (
          <div key={`b${i}`} className="hl-ob-row bid">
            <span className="hl-ob-depth bid" style={{ width: `${(l.size / MAX_DEPTH) * 100}%` }} />
            <span className="hl-ob-price bid">{dolares(l.price)}</span>
            <span className="hl-ob-size">{decimales(l.size, 1)}</span>
          </div>
        ))}
      </div>

      {/* Control: tamaño de la orden de compra a mercado */}
      <div className="hl-ob-control">
        <label htmlFor="hl-ob-tamano" className="hl-ob-control-lbl">
          Compras a mercado <strong>{decimales(size, 1)} BTC</strong> . Arrastra para ver cuántas ventas agotas
        </label>
        <input
          id="hl-ob-tamano"
          type="range"
          min={0.2}
          max={MAX_SIZE}
          step={0.1}
          value={size}
          onChange={(e) => setSize(parseFloat(e.target.value))}
        />
        <div className="hl-ob-control-scale">
          <span>Orden pequeña</span>
          <span>Orden grande</span>
        </div>
      </div>

      {/* Resultado */}
      <div className="hl-ob-result" aria-live="polite">
        <div className="hl-ob-res-item">
          <span className="hl-ob-res-lbl">Precio medio de ejecución</span>
          <span className="hl-ob-res-val">{dolares(fill.avg)}</span>
        </div>
        <div className="hl-ob-res-item">
          <span className="hl-ob-res-lbl">Slippage</span>
          <span className={`hl-ob-res-val ${fill.slippage > 0.05 ? "bad" : "good"}`}>
            +{decimales(fill.slippage, 3)} %
          </span>
        </div>
      </div>

      <p className="hl-ob-note">
        {fill.partial
          ? "Tu orden agota todas las ventas de la lista. En un mercado real seguirías comprando cada vez más caro."
          : "Cuanto más grande es tu orden, más ventas agota y peor es tu precio medio. Eso es el slippage, y ocurre igual en un exchange centralizado."}
      </p>
    </Practica>
  );
}
