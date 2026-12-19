"use client";

import { useState } from "react";

/**
 * Cuánto BNB se quema en un trimestre según el precio, y cuánto falta para los
 * 100 millones si el precio se quedara ahí. Aplica la fórmula oficial de la
 * quema trimestral (bnbburn.info y avisos de BNB Chain):
 *
 *   B = N × 1000 / (P + K)
 *
 * N son los bloques del trimestre en la base antigua de 3 segundos. A 0,45 s
 * por bloque, N = bloques × 3/20; un trimestre medio (91,25 días) tiene
 * 17.520.000 bloques, así que N = 2.628.000. P es el precio mediano del
 * trimestre en dólares y K vale 1000. Con P ≈ 610 sale 1,63 millones, en línea
 * con la 37.ª quema (1,65 millones).
 *
 * `QUEDAN`: BNB que existían el 19-12-2026 según CoinGecko. Al revisar la guía
 * se cambia, igual que el precio de partida (`PRECIO_HOY`).
 */
const QUEDAN = 131_508_219;
const OBJETIVO = 100_000_000;
const N = 2_628_000;
const K = 1000;
const PRECIO_HOY = 455;
const num = (n: number, dec = 0) => n.toLocaleString("es-ES", { minimumFractionDigits: dec, maximumFractionDigits: dec });

export default function GuideBnbQuema() {
  const [precio, setPrecio] = useState(PRECIO_HOY);

  const porTrimestre = (N * 1000) / (precio + K);
  const sobran = QUEDAN - OBJETIVO;
  const trimestres = Math.ceil(sobran / porTrimestre);
  const anos = trimestres / 4;
  const dolares = porTrimestre * precio;
  const hecho = ((200_000_000 - QUEDAN) / (200_000_000 - OBJETIVO)) * 100;

  return (
    <div className="bnb-quema">
      <p className="bnb-quema-ayuda">Mueve el precio y mira cuánto se quemaría</p>

      <div className="bnb-quema-barra" role="img" aria-label={`Recorrido el ${num(hecho)} % del camino entre 200 y 100 millones`}>
        <span style={{ width: `${hecho}%` }} />
      </div>
      <div className="bnb-quema-escala">
        <span>200 M en 2017</span>
        <span>Hoy: {num(QUEDAN / 1_000_000, 2)} M</span>
        <span>Objetivo: 100 M</span>
      </div>

      <label htmlFor="bnb-precio" className="bnb-quema-campo">
        <span>Precio mediano de BNB en el trimestre <strong>{num(precio)} $</strong></span>
        <input id="bnb-precio" type="range" min={150} max={1500} step={5} value={precio} onChange={(e) => setPrecio(Number(e.target.value))} />
      </label>

      <div className="bnb-quema-resultados" aria-live="polite">
        <div className="es-principal">
          <span>Se quemarían en un trimestre</span>
          <strong>{num(porTrimestre / 1_000_000, 2)} M de BNB</strong>
          <small>unos {num(dolares / 1_000_000)} millones de dólares</small>
        </div>
        <div>
          <span>A ese ritmo, los 100 M llegan en</span>
          <strong>{num(anos, anos % 1 === 0 ? 0 : 1)} años</strong>
        </div>
        <div>
          <span>Quemas que faltarían</span>
          <strong>{num(trimestres)}</strong>
        </div>
      </div>
      <p className="bnb-quema-nota">
        Fórmula oficial: bloques del trimestre × 1000 ÷ (precio + 1000). Cuanto más barato está BNB, más monedas
        se queman, pero menos dólares valen. No es una previsión: el precio de cada trimestre será otro.
      </p>
    </div>
  );
}
