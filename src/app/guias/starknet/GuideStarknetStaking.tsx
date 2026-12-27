"use client";

import { useState } from "react";
import BotonGuia from "@/components/guias/BotonGuia";

/**
 * «¿Te compensa el staking de STRK?»: lo que cobras frente a los STRK nuevos
 * que salen a circular y frente al precio.
 *
 * Datos leídos en los contratos el 27-12-2026 (hoja de datos, apartados 8 y 9):
 *   rendimiento bruto = 0,75 × emisión anual / STRK en staking
 *   circulación nueva = emisión × meses / 12 + 127 M por cada liberación pendiente
 * Quedan tres liberaciones: 15 de enero, febrero y marzo de 2027. Al revisar la
 * guía se cambian las cinco constantes; desde el 15-3-2027, PENDIENTES es 0.
 */
const EN_STAKING = 1_765.37;
const EMISION = 169.83;
const CIRCULA = 8_075.7;
const LIBERACION = 127;
const PENDIENTES = 3;
const PRECIO = 0.0565;
const BRUTO = (0.75 * EMISION) / EN_STAKING;

const PLAZOS = [
  { meses: 3, rotulo: "3 meses" },
  { meses: 6, rotulo: "6 meses" },
  { meses: 12, rotulo: "1 año" },
];

const num = (n: number, dec: number) =>
  n.toLocaleString("es-ES", { minimumFractionDigits: dec, maximumFractionDigits: dec, useGrouping: "always" });
const signo = (n: number, dec: number) => {
  const t = num(Math.abs(n), dec);
  return Number(Math.abs(n).toFixed(dec)) === 0 ? t : `${n > 0 ? "+" : "−"}${t}`;
};

/** El punto separa miles y la coma, decimales. */
function leer(texto: string): number {
  const n = Number(texto.trim().replace(/\./g, "").replace(",", "."));
  return Number.isFinite(n) && n > 0 ? Math.min(n, 100_000_000) : 0;
}

export default function GuideStarknetStaking() {
  const [cantidad, setCantidad] = useState("10.000");
  const [meses, setMeses] = useState(12);
  const [comision, setComision] = useState(10);
  const [cambio, setCambio] = useState(-20);

  const strk = leer(cantidad);
  const tasa = BRUTO * (1 - comision / 100) * (meses / 12);
  const cobras = strk * tasa;
  const hoy = strk * PRECIO;
  const final = (strk + cobras) * PRECIO * (1 + cambio / 100);
  const crece = ((EMISION * meses) / 12 + LIBERACION * Math.min(PENDIENTES, meses)) / CIRCULA;
  const parte = ((1 + tasa) / (1 + crece) - 1) * 100;
  const sinStaking = (1 / (1 + crece) - 1) * 100;
  const aguanta = (1 - 1 / (1 + tasa)) * 100;

  return (
    <div className="stk-calc">
      <p className="stk-calc-ayuda">Elige cuánto tiempo delegas</p>
      <div className="stk-calc-plazos" role="group" aria-label="Tiempo en staking">
        {PLAZOS.map((p) => (
          <BotonGuia key={p.meses} tipo="opcion" aria-pressed={meses === p.meses} onClick={() => setMeses(p.meses)}>
            {p.rotulo}
          </BotonGuia>
        ))}
      </div>

      <div className="stk-calc-campos">
        <label htmlFor="stk-cantidad" className="stk-campo">
          <span>STRK que delegas</span>
          <input id="stk-cantidad" inputMode="decimal" autoComplete="off" value={cantidad} onChange={(e) => setCantidad(e.target.value)} />
          <small>Hoy valen {num(hoy, 2)} €, a 0,0565 € cada uno</small>
        </label>
        <label htmlFor="stk-comision" className="stk-campo">
          <span>Comisión del validador: {comision} %</span>
          <input id="stk-comision" type="range" min={0} max={30} step={1} value={comision} onChange={(e) => setComision(Number(e.target.value))} />
          <small>Se resta de lo que cobras, no de lo que delegas</small>
        </label>
        <label htmlFor="stk-cambio" className="stk-campo stk-campo--ancho">
          <span>Qué hace el precio mientras tanto: {signo(cambio, 0)} %</span>
          <input id="stk-cambio" type="range" min={-90} max={100} step={5} value={cambio} onChange={(e) => setCambio(Number(e.target.value))} />
          <small>Nadie lo sabe: muévelo para ver cuánto pesa</small>
        </label>
      </div>

      <div className="stk-calc-resultados" aria-live="polite">
        <div className="es-principal">
          <span>Cobras</span>
          <strong>{num(cobras, 0)} STRK</strong>
          <small>Un {num(tasa * 100, 1)} % en ese plazo</small>
        </div>
        <div>
          <span>Tu parte de lo que circula</span>
          <strong>{signo(parte, 1)} %</strong>
          <small>Sin staking sería un {signo(sinStaking, 1)} %</small>
        </div>
        <div className={final < hoy ? "es-cero" : undefined}>
          <span>Todo junto, en euros</span>
          <strong>{num(final, 2)} €</strong>
          <small>{signo(final - hoy, 2)} € frente a hoy</small>
        </div>
      </div>

      <p className="stk-calc-nota">
        Con estos datos, una bajada del precio de más del {num(aguanta, 1)} % ya se come todo lo cobrado. Es una
        estimación con las cifras del 27 de diciembre de 2026, sin reinvertir y sin impuestos. El rendimiento cambia
        cada hora, y la fundación puede poner en circulación más STRK de los que contamos aquí.
      </p>
    </div>
  );
}
