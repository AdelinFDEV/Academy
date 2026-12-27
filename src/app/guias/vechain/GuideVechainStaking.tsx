"use client";

import { useState } from "react";

/**
 * Calculadora del staking de VET en StarGate.
 *
 *   VTHO al año = VET del nivel × multiplicador × VTHO_POR_VET
 *
 * VTHO_POR_VET (27-12-2026): el 70 % del VTHO que emite la red (contrato de
 * staking, 2.916,53 por bloque) entre el VET delegado, ponderado por nivel.
 * Es la media de la red; lo acumulado por 98 NFT reales da 0,253. Baja si entra
 * más VET en staking. Al revisar la guía se vuelven a leer esta cifra, los dos
 * precios y qué niveles tienen plazas libres (StargateNFT.getLevelSupply).
 *
 * Cada nivel es múltiplo exacto del anterior y rinde más, así que llenar primero
 * los grandes da el mejor reparto posible.
 */
const VTHO_POR_VET = 0.2574;
const PRECIO_VET = 0.00399397;

const NIVELES = [
  { nombre: "Strength", vet: 1_000_000, mult: 1.5 },
  { nombre: "Flash", vet: 200_000, mult: 1.3 },
  { nombre: "Lightning", vet: 50_000, mult: 1.15 },
  { nombre: "Dawn", vet: 10_000, mult: 1 },
];

const num = (n: number, dec: number) =>
  n.toLocaleString("es-ES", { minimumFractionDigits: dec, maximumFractionDigits: dec, useGrouping: "always" });

function leer(texto: string, tope: number): number {
  const limpio = texto.trim();
  const n = Number(limpio.includes(",") || /^\d{1,3}(\.\d{3})+$/.test(limpio) ? limpio.replace(/\./g, "").replace(",", ".") : limpio);
  return Number.isFinite(n) && n > 0 ? Math.min(n, tope) : 0;
}

export default function GuideVechainStaking() {
  const [cantidad, setCantidad] = useState("75.000");
  const [precioVtho, setPrecioVtho] = useState("0,000355");
  const [cambio, setCambio] = useState(-59);

  const vet = leer(cantidad, 4_900_000);
  const reparto: { nombre: string; veces: number }[] = [];
  let resto = vet;
  let vtho = 0;
  for (const n of NIVELES) {
    const veces = Math.floor(resto / n.vet);
    if (veces === 0) continue;
    reparto.push({ nombre: n.nombre, veces });
    resto -= veces * n.vet;
    vtho += veces * n.vet * n.mult * VTHO_POR_VET;
  }

  const euros = vtho * leer(precioVtho, 1);
  const valor = vet * PRECIO_VET;
  const variacion = (valor * cambio) / 100;
  const saldo = euros + variacion;
  const signo = (n: number) => `${n < 0 ? "−" : "+"}${num(Math.abs(n), 2)} €`;

  return (
    <div className="vet-calc">
      <p className="vet-calc-ayuda">Escribe tus VET y mueve el precio</p>

      <div className="vet-calc-campos">
        <label htmlFor="vet-cantidad" className="vet-campo">
          <span>VET que tienes</span>
          <input id="vet-cantidad" inputMode="decimal" autoComplete="off" value={cantidad} onChange={(e) => setCantidad(e.target.value)} />
          <small>Unos {num(valor, 2)} € al precio del 27 de diciembre de 2026</small>
        </label>

        <label htmlFor="vet-vtho" className="vet-campo">
          <span>Precio de VTHO, en euros</span>
          <input id="vet-vtho" inputMode="decimal" autoComplete="off" value={precioVtho} onChange={(e) => setPrecioVtho(e.target.value)} />
          <small>0,000355 € el 27 de diciembre de 2026</small>
        </label>

        <label htmlFor="vet-cambio" className="vet-campo vet-campo--ancho">
          <span>El precio de VET, dentro de un año: {cambio > 0 ? "+" : cambio < 0 ? "−" : ""}{Math.abs(cambio)} %</span>
          <input id="vet-cambio" type="range" min={-90} max={100} step={1} value={cambio} onChange={(e) => setCambio(Number(e.target.value))} />
          <small>En el último año cayó un 59 %</small>
        </label>
      </div>

      {vet < 10_000 ? (
        <p className="vet-calc-aviso" role="status">Con menos de 10.000 VET no puedes entrar en StarGate: no cobrarías nada.</p>
      ) : (
        <div className="vet-calc-resultados" aria-live="polite">
          <div className="es-principal">
            <span>Cobras en un año</span>
            <strong>{num(euros, 2)} €</strong>
            <small>{num(vtho, 0)} VTHO, un {num((euros / valor) * 100, 1)} % de lo que tienes</small>
          </div>
          <div>
            <span>Tus niveles</span>
            <strong>{reparto.map((r) => `${r.veces} ${r.nombre}`).join(" + ")}</strong>
            <small>{resto > 0 ? `${num(resto, 0)} VET se quedan fuera, sin rendir` : "Todo tu VET cabe y rinde"}</small>
          </div>
          <div className={saldo < 0 ? "es-cero" : undefined}>
            <span>Saldo del año</span>
            <strong>{signo(saldo)}</strong>
            <small>{signo(variacion)} por el precio y {signo(euros)} por el staking</small>
          </div>
        </div>
      )}

      <p className="vet-calc-nota">
        Usa la media de la red el 27 de diciembre de 2026: 0,2574 VTHO al año por cada VET, multiplicados por tu nivel. Tu
        validador puede dar más o menos, y la cifra baja si entra más VET en staking. No descuenta los días de espera, las
        comisiones ni los impuestos.
      </p>
    </div>
  );
}
