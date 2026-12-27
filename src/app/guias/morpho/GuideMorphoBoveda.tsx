"use client";

import { useState } from "react";

/**
 * Lo que queda del rendimiento de una bóveda de Morpho y lo que borra un
 * mercado que falla. Las cuentas son las del texto de la guía:
 *
 *   rendimiento neto al año = depósito × (tipo bruto × (1 − comisión sobre intereses) − comisión de gestión)
 *   pérdida = depósito × parte de la bóveda en el mercado que falla × (1 − lo que se recupera)
 *   años borrados = pérdida / rendimiento neto al año
 *
 * De salida, los datos de «Steakhouse High Yield USDC» en Base (API de Morpho,
 * 27-12-2026): 4,11 % bruto y un 25 % de comisión. El mercado que falla (10 %
 * de la bóveda, sin recuperar nada) es un supuesto, no un dato de esa bóveda.
 * No consulta nada en la red.
 */
const num = (n: number, dec = 0) =>
  n.toLocaleString("es-ES", { minimumFractionDigits: dec, maximumFractionDigits: dec, useGrouping: "always" });

/** «10.000» → 10000: el punto separa miles. */
const leer = (txt: string, max: number) =>
  Math.min(Math.max(Number(txt.replace(/\./g, "").replace(",", ".")) || 0, 0), max);

/** «4,11» o «4.11» → 4,11: en un porcentaje, el punto también es decimal. */
const leerPorcentaje = (txt: string, max: number) =>
  Math.min(Math.max(Number(txt.replace(",", ".")) || 0, 0), max) / 100;

export default function GuideMorphoBoveda() {
  const [deposito, setDeposito] = useState("10.000");
  const [bruto, setBruto] = useState("4,11");
  const [rend, setRend] = useState("25");
  const [gestion, setGestion] = useState("0");
  const [peso, setPeso] = useState(10);
  const [recupera, setRecupera] = useState(0);

  const d = leer(deposito, 100_000_000);
  const g = leerPorcentaje(bruto, 100);
  const cr = leerPorcentaje(rend, 50);
  const cg = leerPorcentaje(gestion, 5);

  const tipoNeto = g * (1 - cr) - cg;
  const neto = d * tipoNeto;
  const comisiones = d * g - neto;
  const perdida = d * (peso / 100) * (1 - recupera / 100);
  const anios = neto > 0 ? perdida / neto : 0;

  return (
    <div className="mor-calc">
      <p className="mor-calc-ayuda">Pon tu depósito, lo que rinde la bóveda y lo que cobra su gestor. Abajo, imagina que un mercado falla.</p>

      <div className="mor-calc-campos">
        <label className="mor-campo" htmlFor="mor-deposito">
          <span>Tu depósito, en euros</span>
          <input id="mor-deposito" inputMode="decimal" autoComplete="off" value={deposito} onChange={(e) => setDeposito(e.target.value)} />
        </label>
        <label className="mor-campo" htmlFor="mor-bruto">
          <span>Rendimiento bruto al año, en %</span>
          <input id="mor-bruto" inputMode="decimal" autoComplete="off" value={bruto} onChange={(e) => setBruto(e.target.value)} />
        </label>
        <label className="mor-campo" htmlFor="mor-rend">
          <span>Comisión sobre los intereses, en %</span>
          <input id="mor-rend" inputMode="decimal" autoComplete="off" value={rend} onChange={(e) => setRend(e.target.value)} />
          <small>El contrato permite hasta el 50 %</small>
        </label>
        <label className="mor-campo" htmlFor="mor-gestion">
          <span>Comisión de gestión al año, en %</span>
          <input id="mor-gestion" inputMode="decimal" autoComplete="off" value={gestion} onChange={(e) => setGestion(e.target.value)} />
          <small>El contrato permite hasta el 5 %</small>
        </label>
        <label className="mor-campo" htmlFor="mor-peso">
          <span>Parte de la bóveda en el mercado que falla: {peso} %</span>
          <input id="mor-peso" type="range" min={0} max={100} step={1} value={peso} onChange={(e) => setPeso(Number(e.target.value))} />
        </label>
        <label className="mor-campo" htmlFor="mor-recupera">
          <span>Lo que se recupera de ese mercado: {recupera} %</span>
          <input id="mor-recupera" type="range" min={0} max={100} step={5} value={recupera} onChange={(e) => setRecupera(Number(e.target.value))} />
        </label>
      </div>

      <div className="mor-calc-resultados" aria-live="polite">
        <div className="es-principal">
          <span>Ganas en un año, si todo va bien</span>
          <strong>{num(neto)} €</strong>
          <small>Un {num(tipoNeto * 100, 2)} % neto. En comisiones se van {num(comisiones)} €</small>
        </div>
        <div className={perdida > 0 ? "es-cero" : undefined}>
          <span>Pierdes si ese mercado falla</span>
          <strong>{num(perdida)} €</strong>
          <small>Te quedarían {num(d - perdida)} € del depósito</small>
        </div>
        <div>
          <span>Años de ganancia que borra</span>
          <strong>{neto > 0 ? num(anios, 1) : "—"}</strong>
          <small>{neto > 0 ? "Al ritmo de la primera casilla" : "Con esos números no ganas nada"}</small>
        </div>
      </div>

      <p className="mor-calc-nota">
        Cuenta de un año, sin reinvertir y con un tipo fijo que en la realidad cambia cada día. No incluye impuestos ni
        comisiones de red. El fallo es un supuesto tuyo, no una previsión.
      </p>
    </div>
  );
}
