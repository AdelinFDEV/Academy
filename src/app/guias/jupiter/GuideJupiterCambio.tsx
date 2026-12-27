"use client";

import { useState } from "react";
import BotonGuia from "@/components/guias/BotonGuia";

/**
 * Lo que recibes al cambiar USDC en Jupiter. NO hay fórmula: son cotizaciones
 * reales pedidas a su API pública el 27-12-2026 entre las 17:43 y las 17:46
 * (hora de la máquina que las pidió), sin ejecutar ninguna.
 *
 *  · `recibes`: lite-api.jup.ag/ultra/v1/order (modo Ultra, comisión incluida).
 *  · `unSolo`: lite-api.jup.ag/swap/v1/quote con onlyDirectRoutes=true y solo
 *    Orca (Whirlpool), Raydium y Meteora. `null`: la API no encontró ruta.
 *  · `base`: precio en dólares por unidad de una orden de 10 USDC, quitada la
 *    comisión. Es el «precio sin mover nada» con el que se compara.
 *
 * Al revisar la guía se vuelven a pedir las tres monedas a la vez y se cambian
 * también las cifras de los apartados 2 y 3 de page.tsx.
 */
interface Medida { recibes: number; unSolo: number | null }
interface Moneda { id: string; que: string; comision: number; base: number; dec: number; medidas: Record<number, Medida> }

const CANTIDADES = [100, 1_000, 10_000, 100_000];

const MONEDAS: Moneda[] = [
  {
    id: "SOL", que: "Muchísimo mercado", comision: 0.0002, base: 60.67724, dec: 3,
    medidas: {
      100: { recibes: 1.647076, unSolo: 1.647059 },
      1000: { recibes: 16.466949, unSolo: 16.471477 },
      10000: { recibes: 164.716906, unSolo: 164.689806 },
      100000: { recibes: 1647.331075, unSolo: 1645.60639 },
    },
  },
  {
    id: "JUP", que: "Mercado mediano", comision: 0, base: 0.197368, dec: 0,
    medidas: {
      100: { recibes: 506.619706, unSolo: 506.003142 },
      1000: { recibes: 5066.080986, unSolo: 5050.791081 },
      10000: { recibes: 50626.738124, unSolo: 49272.387118 },
      100000: { recibes: 504345.830207, unSolo: 386543.794156 },
    },
  },
  {
    id: "KMNO", que: "Mercado pequeño", comision: 0.001, base: 0.0173431, dec: 0,
    medidas: {
      100: { recibes: 5755.638441, unSolo: 5757.921297 },
      1000: { recibes: 57550.319679, unSolo: 57203.535488 },
      10000: { recibes: 574464.333407, unSolo: 568731.734336 },
      100000: { recibes: 2085422.172387, unSolo: null },
    },
  },
];

const num = (n: number, dec: number) =>
  n.toLocaleString("es-ES", { minimumFractionDigits: dec, maximumFractionDigits: dec, useGrouping: "always" });

const dolares = (n: number) => `${num(n, n >= 1000 ? 0 : 2)} $`;

export default function GuideJupiterCambio() {
  const [id, setId] = useState("JUP");
  const [cantidad, setCantidad] = useState(1_000);
  const [tolerancia, setTolerancia] = useState(1);

  const m = MONEDAS.find((x) => x.id === id) ?? MONEDAS[0];
  const { recibes, unSolo } = m.medidas[cantidad];
  const comision = cantidad * m.comision;
  const coste = Math.max(cantidad - recibes * m.base, 0);
  const mercado = Math.max(coste - comision, 0);
  const porciento = (coste / cantidad) * 100;
  const minimo = recibes * (1 - tolerancia / 100);
  const diferencia = unSolo === null ? 0 : (unSolo / recibes - 1) * 100;

  return (
    <div className="jup-calc">
      <p className="jup-calc-ayuda">Pagas con USDC, un dólar digital. ¿Qué compras?</p>
      <div className="jup-calc-opciones" role="group" aria-label="Moneda que compras">
        {MONEDAS.map((x) => (
          <BotonGuia key={x.id} tipo="opcion" aria-pressed={x.id === id} onClick={() => setId(x.id)}>{x.id}</BotonGuia>
        ))}
      </div>

      <p className="jup-calc-ayuda">¿Cuánto cambias?</p>
      <div className="jup-calc-opciones jup-calc-cantidades" role="group" aria-label="Dólares que cambias">
        {CANTIDADES.map((c) => (
          <BotonGuia key={c} tipo="opcion" aria-pressed={c === cantidad} onClick={() => setCantidad(c)}>{num(c, 0)} $</BotonGuia>
        ))}
      </div>

      <div className="jup-calc-resultados" aria-live="polite">
        <div className="es-principal">
          <span>Recibes</span>
          <strong>{num(recibes, m.dec)} {m.id}</strong>
          <small>{m.que}</small>
        </div>
        <div className={porciento > 1 ? "es-cero" : "es-bien"}>
          <span>Te cuesta</span>
          <strong>{dolares(coste)}</strong>
          <small>{num(porciento, 2)} %: {dolares(comision)} de comisión de Jupiter y {dolares(mercado)} por mercado y precio</small>
        </div>
        <div className="es-solo">
          <span>En un solo fondo</span>
          <strong>{unSolo === null ? "Sin ruta" : `${num(unSolo, m.dec)} ${m.id}`}</strong>
          <small>
            {unSolo === null
              ? "Ninguno admitía una orden así"
              : Math.abs(diferencia) < 0.005
                ? "Casi lo mismo que con Jupiter"
                : `${diferencia > 0 ? "+" : ""}${num(diferencia, 2)} % frente a lo de Jupiter`}
          </small>
        </div>
      </div>

      <label htmlFor="jup-tolerancia" className="jup-campo">
        <span>Deslizamiento que toleras: {num(tolerancia, 1)} %</span>
        <input id="jup-tolerancia" type="range" min={0.1} max={5} step={0.1} value={tolerancia} onChange={(e) => setTolerancia(Number(e.target.value))} />
        <small>
          En el peor caso que aceptas, recibes {num(minimo, m.dec)} {m.id}: unos {dolares((recibes - minimo) * m.base)} menos.
          Por debajo de eso, la operación se cancela.
        </small>
      </label>

      <p className="jup-calc-nota">
        Cotizaciones reales de Jupiter del 27 de diciembre de 2026, en modo Ultra. El coste se compara con el precio de una
        orden de 10 dólares. No incluye la comisión de Solana. Hoy verás otras cifras.
      </p>
    </div>
  );
}
