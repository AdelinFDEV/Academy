"use client";

import { useState } from "react";
import BotonGuia from "@/components/guias/BotonGuia";

/**
 * Cuánto pesa el último desbloqueo de PYTH (mayo de 2027).
 *
 *   vendidos = 2.125 M × parte que se vende
 *   meses    = vendidos / compras de la reserva al mes
 *   tu parte = tus PYTH / PYTH en circulación, hoy y después
 *
 * Datos del 27-12-2026: circulan 7.874.957.671 (CoinGecko) de 10.000 millones;
 * la reserva compró 19.184.965 en diciembre. Al revisar la guía se cambian aquí.
 */
const CIRCULAN = 7_874_957_671;
const TOTAL = 10_000_000_000;
const SALEN = TOTAL - CIRCULAN;
const COMPRA_DICIEMBRE = 19_184_965;

const VENTAS = [10, 25, 50, 100];
const RITMOS = [
  { id: 1, rotulo: "Como en diciembre" },
  { id: 2, rotulo: "El doble" },
  { id: 5, rotulo: "Cinco veces más" },
];

const num = (n: number, dec = 0) =>
  n.toLocaleString("es-ES", { minimumFractionDigits: dec, maximumFractionDigits: dec, useGrouping: "always" });

function leer(texto: string): number {
  const n = Number(texto.trim().replace(/\./g, "").replace(",", "."));
  return Number.isFinite(n) && n > 0 ? Math.min(n, CIRCULAN) : 0;
}

function duracion(meses: number): string {
  if (meses < 24) return `${num(Math.max(1, Math.round(meses)))} meses`;
  return `${num(meses / 12, 1)} años`;
}

export default function GuidePythDesbloqueo() {
  const [cantidad, setCantidad] = useState("10.000");
  const [venta, setVenta] = useState(10);
  const [ritmo, setRitmo] = useState(1);

  const mios = leer(cantidad);
  const vendidos = (SALEN * venta) / 100;
  const meses = vendidos / (COMPRA_DICIEMBRE * ritmo);
  const hoy = (mios / CIRCULAN) * 1_000_000;
  const despues = (mios / TOTAL) * 1_000_000;

  return (
    <div className="pyt-calc">
      <p className="pyt-calc-ayuda">Elige cuánto se vendería y a qué ritmo compra la reserva</p>

      <div className="pyt-calc-campos">
        <div className="pyt-campo" role="group" aria-label="Parte del desbloqueo que se vende">
          <span>De lo que sale, se vende</span>
          <div className="pyt-opciones">
            {VENTAS.map((v) => (
              <BotonGuia key={v} tipo="opcion" aria-pressed={venta === v} onClick={() => setVenta(v)}>{v} %</BotonGuia>
            ))}
          </div>
        </div>
        <div className="pyt-campo" role="group" aria-label="Ritmo de compra de la reserva">
          <span>La reserva compra</span>
          <div className="pyt-opciones">
            {RITMOS.map((r) => (
              <BotonGuia key={r.id} tipo="opcion" aria-pressed={ritmo === r.id} onClick={() => setRitmo(r.id)}>{r.rotulo}</BotonGuia>
            ))}
          </div>
        </div>
        <label htmlFor="pyt-mios" className="pyt-campo">
          <span>PYTH que tienes</span>
          <input id="pyt-mios" inputMode="decimal" autoComplete="off" value={cantidad} onChange={(e) => setCantidad(e.target.value)} />
        </label>
      </div>

      <div className="pyt-calc-resultados" aria-live="polite">
        <div className="es-venta">
          <span>Se venderían</span>
          <strong>{num(vendidos / 1_000_000, 1)} M de PYTH</strong>
          <small>Es el {num((vendidos / CIRCULAN) * 100, 1)} % de lo que circula hoy</small>
        </div>
        <div className="es-reserva">
          <span>La reserva tardaría en comprarlos</span>
          <strong>{duracion(meses)}</strong>
          <small>A {num((COMPRA_DICIEMBRE * ritmo) / 1_000_000, 1)} M de PYTH al mes</small>
        </div>
        <div>
          <span>Tu parte, por cada millón que circula</span>
          <strong>De {num(hoy, 2)} a {num(despues, 2)}</strong>
          <small>Un 21 % menos, vendan o no</small>
        </div>
      </div>

      <p className="pyt-calc-nota">
        No predice el precio. Supone un ritmo de compra constante en PYTH; en la realidad depende de los ingresos y de a cuánto
        cotice. Nadie ha anunciado qué parte se venderá.
      </p>
    </div>
  );
}
