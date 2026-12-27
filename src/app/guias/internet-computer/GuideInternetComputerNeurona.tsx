"use client";

import { useState } from "react";

/**
 * Calculadora de una neurona de ICP: cuánto cobra en un año según el plazo,
 * qué parte se come la conversión, si gana a la emisión y qué hace el precio.
 *
 *   tasa(plazo) = BASE × (1 + 2 × (plazo en años / 2)²)
 *
 * BASE es lo que cobra una unidad de poder de voto sin bonos: el bote diario
 * (52.797 ICP) × 365,25 entre el poder de voto total (872,84 millones). La
 * fórmula del bono es la de la documentación oficial desde abril de 2026.
 * Comprobado con el panel oficial del 26-12-2026: 2,21 % a dos semanas,
 * 2,49 % a 6 meses, 3,31 % a 1 año, 4,69 % a 18 meses y 6,63 % a 2 años.
 *
 * EMISION es lo que creció la oferta en 12 meses, ya descontada la quema:
 * de 545.931.679 a 560.077.051 ICP (27-12-2025 a 27-12-2026).
 * Al revisar la guía se vuelven a leer BASE, EMISION, el ajuste y el precio.
 */
const BASE = 0.02209;
const EMISION = 0.0259;

const PLAZOS = [
  { anios: 14 / 365.25, rotulo: "2 semanas (el mínimo)" },
  { anios: 0.5, rotulo: "6 meses" },
  { anios: 1, rotulo: "1 año" },
  { anios: 1.5, rotulo: "18 meses" },
  { anios: 2, rotulo: "2 años (el máximo)" },
];

const num = (n: number, dec: number) =>
  n.toLocaleString("es-ES", { minimumFractionDigits: dec, maximumFractionDigits: dec });

const conSigno = (n: number, dec: number) => `${n > 0 ? "+" : n < 0 ? "−" : ""}${num(Math.abs(n), dec)}`;

function leer(texto: string): number {
  const limpio = texto.trim();
  const n = Number(limpio.includes(",") ? limpio.replace(/\./g, "").replace(",", ".") : limpio);
  return Number.isFinite(n) && n > 0 ? Math.min(n, 10_000_000) : 0;
}

export default function GuideInternetComputerNeurona() {
  const [cantidad, setCantidad] = useState("1000");
  const [plazo, setPlazo] = useState(4);
  const [ajuste, setAjuste] = useState(-10);
  const [cambio, setCambio] = useState(0);
  const [precio, setPrecio] = useState("1,33");

  const icp = leer(cantidad);
  const euros = leer(precio);
  const tasa = BASE * (1 + 2 * Math.pow(PLAZOS[plazo].anios / 2, 2));
  const tasaNeta = tasa * (1 + ajuste / 100);
  const cobrado = icp * tasaNeta;
  const trozo = (1 + tasaNeta) / (1 + EMISION) - 1;
  const valorHoy = icp * euros;
  const valorFinal = (icp + cobrado) * euros * (1 + cambio / 100);
  const diferencia = valorFinal - valorHoy;

  return (
    <div className="icp-calc">
      <p className="icp-calc-ayuda">Elige cuánto bloqueas, a qué plazo y qué hace el precio en un año</p>

      <div className="icp-calc-campos">
        <label htmlFor="icp-cantidad" className="icp-campo">
          <span>ICP que bloqueas</span>
          <input id="icp-cantidad" inputMode="decimal" autoComplete="off" value={cantidad} onChange={(e) => setCantidad(e.target.value)} />
          <small>Mínimo: 1 ICP</small>
        </label>

        <label htmlFor="icp-plazo" className="icp-campo">
          <span>Plazo de la neurona</span>
          <select id="icp-plazo" value={plazo} onChange={(e) => setPlazo(Number(e.target.value))}>
            {PLAZOS.map((p, i) => (
              <option key={p.rotulo} value={i}>{p.rotulo}</option>
            ))}
          </select>
          <small>Es lo que tardarás en recuperarlo desde que lo pidas</small>
        </label>

        <label htmlFor="icp-ajuste" className="icp-campo">
          <span>Ajuste al convertir: {conSigno(ajuste, 0)} %</span>
          <input id="icp-ajuste" type="range" min={-10} max={2} step={1} value={ajuste} onChange={(e) => setAjuste(Number(e.target.value))} />
          <small>El 27 de diciembre de 2026 estaba en −10 %, su peor valor</small>
        </label>

        <label htmlFor="icp-cambio" className="icp-campo">
          <span>El precio en un año: {conSigno(cambio, 0)} %</span>
          <input id="icp-cambio" type="range" min={-90} max={100} step={5} value={cambio} onChange={(e) => setCambio(Number(e.target.value))} />
          <small>En los doce últimos meses: −49,1 %</small>
        </label>

        <label htmlFor="icp-precio" className="icp-campo">
          <span>Precio de ICP hoy, en euros</span>
          <input id="icp-precio" inputMode="decimal" autoComplete="off" value={precio} onChange={(e) => setPrecio(e.target.value)} />
          <small>1,33 € el 27 de diciembre de 2026</small>
        </label>
      </div>

      {icp < 1 ? (
        <p className="icp-calc-nota" role="status">Con menos de 1 ICP no se puede crear una neurona.</p>
      ) : (
        <div className="icp-calc-resultados" aria-live="polite">
          <div className="es-principal">
            <span>Cobras en un año</span>
            <strong>{num(cobrado, 1)} ICP</strong>
            <small>{num(tasa * 100, 2)} % anunciado, {num(tasaNeta * 100, 2)} % tras el ajuste</small>
          </div>
          <div className={trozo < 0 ? "es-cero" : undefined}>
            <span>Tu trozo de la red</span>
            <strong>{conSigno(trozo * 100, 2)} %</strong>
            <small>{trozo < 0 ? "Cobras menos de lo que crece la oferta" : "Lo que ganas a la emisión de ICP nuevos"}</small>
          </div>
          <div className={diferencia < 0 ? "es-cero" : undefined}>
            <span>En euros, al cabo del año</span>
            <strong>{num(valorFinal, 0)} €</strong>
            <small>{conSigno(diferencia, 0)} € frente a los {num(valorHoy, 0)} € de hoy</small>
          </div>
        </div>
      )}

      <p className="icp-calc-nota">
        Usa la fórmula oficial y el reparto del 26 de diciembre de 2026, sin el premio por antigüedad y votando siempre.
        Supone que la oferta crece otro 2,59 %, como en el último año. Es una estimación: el reparto cambia cada día. No
        descuenta impuestos.
      </p>
    </div>
  );
}
