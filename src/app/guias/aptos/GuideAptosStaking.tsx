"use client";

import { useState } from "react";

/**
 * Calculadora del staking de APT: lo que cobras frente a lo que se mueve el
 * precio y a los APT nuevos que salen a circular.
 *
 *   APT cobrados = APT × TASA × (1 − comisión)
 *
 * Al revisar la guía se vuelven a leer (27-12-2026):
 *  · TASA: rewards_rate de 0x1::staking_config por época de 2 horas.
 *  · PRECIO: CoinGecko, en euros.
 *  · CRECE: lo que crecen al año los APT en circulación, proyectando de octubre a
 *    diciembre de 2026 (de 883,4 a 895,3 millones en 60 días, CoinGecko).
 */
const TASA = 0.026;
const PRECIO = 0.32;
const CRECE = 0.08;

const num = (n: number, dec: number) =>
  n.toLocaleString("es-ES", { minimumFractionDigits: dec, maximumFractionDigits: dec, useGrouping: "always" });

const signo = (n: number, dec: number) => `${n < 0 ? "−" : "+"}${num(Math.abs(n), dec)}`;

function leer(texto: string, tope: number): number {
  const limpio = texto.trim();
  const n = Number(limpio.includes(",") || /^\d{1,3}(\.\d{3})+$/.test(limpio) ? limpio.replace(/\./g, "").replace(",", ".") : limpio);
  return Number.isFinite(n) && n > 0 ? Math.min(n, tope) : 0;
}

export default function GuideAptosStaking() {
  const [cantidad, setCantidad] = useState("1.000");
  const [comision, setComision] = useState("8");
  const [cambio, setCambio] = useState(-20);

  const apt = leer(cantidad, 50_000_000);
  const neto = TASA * (1 - leer(comision, 100) / 100);
  const cobrados = apt * neto;
  const precioFinal = PRECIO * (1 + cambio / 100);
  const euros = cobrados * precioFinal;
  const variacion = apt * (precioFinal - PRECIO);
  const saldo = euros + variacion;
  const parte = ((1 + neto) / (1 + CRECE) - 1) * 100;
  const aguanta = (neto / (1 + neto)) * 100;

  return (
    <div className="apt-calc">
      <p className="apt-calc-ayuda">Escribe tus APT, la comisión del validador y mueve el precio</p>

      <div className="apt-calc-campos">
        <label htmlFor="apt-cantidad" className="apt-campo">
          <span>APT que pones en staking</span>
          <input id="apt-cantidad" inputMode="decimal" autoComplete="off" value={cantidad} onChange={(e) => setCantidad(e.target.value)} />
          <small>Unos {num(apt * PRECIO, 2)} € al precio del 27 de diciembre de 2026</small>
        </label>

        <label htmlFor="apt-comision" className="apt-campo">
          <span>Comisión del validador, en %</span>
          <input id="apt-comision" inputMode="decimal" autoComplete="off" value={comision} onChange={(e) => setComision(e.target.value)} />
          <small>Se cobra sobre tus recompensas, no sobre tus APT</small>
        </label>

        <label htmlFor="apt-cambio" className="apt-campo apt-campo--ancho">
          <span>El precio de APT, dentro de un año: {cambio > 0 ? "+" : cambio < 0 ? "−" : ""}{Math.abs(cambio)} %</span>
          <input id="apt-cambio" type="range" min={-90} max={100} step={1} value={cambio} onChange={(e) => setCambio(Number(e.target.value))} />
          <small>En el último año cayó un 78,5 % en euros</small>
        </label>
      </div>

      {apt < 11 ? (
        <p className="apt-calc-aviso" role="status">Con menos de 11 APT no puedes delegar: no cobrarías nada.</p>
      ) : (
        <div className="apt-calc-resultados" aria-live="polite">
          <div className="es-principal">
            <span>Cobras en un año</span>
            <strong>{num(cobrados, 1)} APT</strong>
            <small>Un {num(neto * 100, 2)} %, que valdría {num(euros, 2)} €</small>
          </div>
          <div className={saldo < 0 ? "es-cero" : undefined}>
            <span>Saldo del año</span>
            <strong>{signo(saldo, 2)} €</strong>
            <small>{signo(variacion, 2)} € por el precio y {signo(euros, 2)} € por el staking</small>
          </div>
          <div>
            <span>Tu parte de los APT que circulan</span>
            <strong>{signo(parte, 1)} %</strong>
            <small>Si siguen saliendo al ritmo actual, un 8 % más al año</small>
          </div>
        </div>
      )}

      <p className="apt-calc-nota">
        Una bajada del {num(aguanta, 1)} % ya se come el rendimiento de todo el año. Cálculo con la tasa leída en la red el
        27 de diciembre de 2026, sin reinvertir y con un validador que no falla. No descuenta impuestos.
      </p>
    </div>
  );
}
