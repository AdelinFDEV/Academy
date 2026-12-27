"use client";

import { useState } from "react";

/**
 * Conversor de MKR a SKY con la penalización por retraso.
 *
 *   SKY = MKR × 24.000 × (1 − penalización)
 *
 * El cambio (`rate`, 24.000) y la penalización (`fee`, 6 %) se leyeron en el
 * contrato 0xA1Ea1bA18E88C381C724a75F23a130420C403f9a el 27-12-2026. Los pasos
 * siguientes suponen que se mantiene un punto cada tres meses: cada subida se
 * vota, y no hay fecha fija. Al revisar la guía se cambian ESCALONES y el precio.
 */
const SKY_POR_MKR = 24_000;

const ESCALONES = [
  { id: "hoy", rotulo: "Hoy (diciembre de 2026)", pena: 6 },
  { id: "mar27", rotulo: "Marzo de 2027", pena: 7 },
  { id: "jun27", rotulo: "Junio de 2027", pena: 8 },
  { id: "dic27", rotulo: "Diciembre de 2027", pena: 10 },
  { id: "dic28", rotulo: "Diciembre de 2028", pena: 14 },
  { id: "dic31", rotulo: "Diciembre de 2031", pena: 26 },
];

const num = (n: number, dec: number) =>
  n.toLocaleString("es-ES", { minimumFractionDigits: dec, maximumFractionDigits: dec, useGrouping: "always" });

function leer(texto: string): number {
  const limpio = texto.trim();
  const n = Number(limpio.includes(",") ? limpio.replace(/\./g, "").replace(",", ".") : limpio);
  return Number.isFinite(n) && n > 0 ? Math.min(n, 1_000_000) : 0;
}

export default function GuideSkyConversor() {
  const [cantidad, setCantidad] = useState("2");
  const [fecha, setFecha] = useState("hoy");
  const [precio, setPrecio] = useState("0,0413");

  const mkr = leer(cantidad);
  const euros = leer(precio);
  const escalon = ESCALONES.find((e) => e.id === fecha) ?? ESCALONES[0];
  const bruto = mkr * SKY_POR_MKR;
  const retenido = (bruto * escalon.pena) / 100;
  const recibido = bruto - retenido;
  const esperar = (bruto * (escalon.pena - ESCALONES[0].pena)) / 100;

  return (
    <div className="sky-calc">
      <p className="sky-calc-ayuda">Pon tus MKR y elige cuándo los cambiarías</p>

      <div className="sky-calc-campos">
        <label htmlFor="sky-mkr" className="sky-campo">
          <span>MKR que tienes</span>
          <input id="sky-mkr" inputMode="decimal" autoComplete="off" value={cantidad} onChange={(e) => setCantidad(e.target.value)} />
          <small>Acepta decimales: 0,5</small>
        </label>
        <label htmlFor="sky-fecha" className="sky-campo">
          <span>Cuándo los cambias</span>
          <select id="sky-fecha" value={fecha} onChange={(e) => setFecha(e.target.value)}>
            {ESCALONES.map((e) => (
              <option key={e.id} value={e.id}>{e.rotulo}: {e.pena} %</option>
            ))}
          </select>
          <small>{fecha === "hoy" ? "Leída en el contrato" : "Si se mantiene el ritmo actual"}</small>
        </label>
        <label htmlFor="sky-precio" className="sky-campo">
          <span>Precio de SKY, en euros</span>
          <input id="sky-precio" inputMode="decimal" autoComplete="off" value={precio} onChange={(e) => setPrecio(e.target.value)} />
          <small>0,0413 € el 27 de diciembre de 2026</small>
        </label>
      </div>

      <div className="sky-calc-resultados" aria-live="polite">
        <div className="es-principal">
          <span>Recibes</span>
          <strong>{num(recibido, 0)} SKY</strong>
          <small>Unos {num(recibido * euros, 2)} €</small>
        </div>
        <div className="es-cero">
          <span>Pierdes por la penalización</span>
          <strong>{num(retenido, 0)} SKY</strong>
          <small>Unos {num(retenido * euros, 2)} €</small>
        </div>
        <div>
          <span>Te cuesta haber esperado</span>
          <strong>{num(esperar * euros, 2)} €</strong>
          <small>{esperar > 0 ? `${num(esperar, 0)} SKY menos que cambiando hoy` : "Nada: estás cambiando hoy"}</small>
        </div>
      </div>

      <p className="sky-calc-nota">
        Cuenta: MKR × 24.000, menos la penalización. Las fechas futuras son una estimación: suponen un punto más cada tres
        meses, y cada subida la aprueba una votación. No incluye la comisión de la red de Ethereum. El precio de SKY cambiará,
        y puede pesar más que la penalización.
      </p>
    </div>
  );
}
