"use client";

import { useState } from "react";
import BotonGuia from "@/components/guias/BotonGuia";

/**
 * «Vende en el fondo»: lo que se cobra al vender PEPE de una vez en su mayor
 * fondo de Uniswap (v2, 0xA43f…Ec9f), con la fórmula del producto constante.
 *
 *   entra = PEPE × (1 − 0,3 %)
 *   sale  = entra × ETH del fondo / (PEPE del fondo + entra)
 *
 * Reservas leídas en la cadena el 27-12-2026, bloque 26.722.464; ETH a
 * 1.493,29 € (Bitvavo, a la misma hora). Al revisar la guía se cambian aquí y en
 * la tabla de la página.
 */
const PEPE_FONDO = 3_093_471_125_500;
const ETH_FONDO = 7_370.69;
const ETH_EUR = 1_493.29;
const COMISION = 0.003;
const TOPE = 420_690_000_000_000;

const EJEMPLOS = [
  { millones: 100, rotulo: "100 millones" },
  { millones: 10_000, rotulo: "10.000 millones" },
  { millones: 100_000, rotulo: "100.000 millones" },
  { millones: 16_045_176, rotulo: "16 billones, los de 2023" },
];

const num = (n: number, dec: number) =>
  n.toLocaleString("es-ES", { minimumFractionDigits: dec, maximumFractionDigits: dec, useGrouping: "always" });

/** Millones de PEPE escritos a mano: el punto separa miles y la coma, decimales. */
function leer(texto: string): number {
  const n = Number(texto.trim().replace(/\./g, "").replace(",", "."));
  return Number.isFinite(n) && n > 0 ? Math.min(n * 1e6, TOPE) : 0;
}

export default function GuidePepeVenta() {
  const [millones, setMillones] = useState("100.000");

  const pepe = leer(millones);
  const entra = pepe * (1 - COMISION);
  const sale = (entra * ETH_FONDO) / (PEPE_FONDO + entra);
  const precio = ETH_FONDO / PEPE_FONDO;
  const pantalla = pepe * precio * ETH_EUR;
  const cobras = sale * ETH_EUR;
  const pierdes = pantalla > 0 ? (1 - cobras / pantalla) * 100 : 0;
  const despues = (ETH_FONDO - sale) / (PEPE_FONDO + pepe);
  const cae = (1 - despues / precio) * 100;

  return (
    <div className="pepe-calc">
      <p className="pepe-calc-ayuda">Elige cuántos PEPE vendes de una sola vez</p>

      <div className="pepe-calc-ejemplos" role="group" aria-label="Cantidades de ejemplo">
        {EJEMPLOS.map((e) => (
          <BotonGuia
            key={e.millones}
            tipo="opcion"
            aria-pressed={pepe === e.millones * 1e6}
            onClick={() => setMillones(num(e.millones, 0))}
          >
            {e.rotulo}
          </BotonGuia>
        ))}
      </div>

      <label htmlFor="pepe-cantidad" className="pepe-campo">
        <span>O escribe la cantidad, en millones de PEPE</span>
        <input id="pepe-cantidad" inputMode="decimal" autoComplete="off" value={millones} onChange={(e) => setMillones(e.target.value)} />
        <small>Un millón de PEPE son unos 3,56 euros en este fondo</small>
      </label>

      <div className="pepe-calc-resultados" aria-live="polite">
        <div className="es-pantalla">
          <span>Lo que dice la pantalla</span>
          <strong>{num(pantalla, 0)} €</strong>
          <small>Cantidad por precio, sin vender nada</small>
        </div>
        <div className="es-cobro">
          <span>Lo que cobras de verdad</span>
          <strong>{num(cobras, 0)} €</strong>
          <small>Un {num(pierdes, 1)} % menos, con el 0,3 % de comisión dentro</small>
        </div>
        <div className="es-caida">
          <span>El precio, tras tu venta</span>
          <strong>{cae > 0 ? "−" : ""}{num(cae, 1)} %</strong>
          <small>Para el siguiente que venda en ese fondo</small>
        </div>
      </div>

      <p className="pepe-calc-nota">
        Datos del 27 de diciembre de 2026: 3,09 billones de PEPE y 7.371 ETH, a 1.493 euros cada uno. Solo cuenta este
        fondo. Quien vende mucho reparte la venta entre plataformas y días.
      </p>
    </div>
  );
}
