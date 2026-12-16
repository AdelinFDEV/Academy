"use client";

import { useState } from "react";
import { Clock, Coins } from "lucide-react";
import Tecla from "@/components/cuaderno/Tecla";

/**
 * Cuánto se espera y cuánto cuesta un pago en Litecoin y en Bitcoin, con las
 * confirmaciones que pide de verdad cada plataforma o con las que elija el
 * lector. Va dentro de <Practica> (page.tsx), que pone la mesa y el título.
 *
 * El tiempo entre bloques es aleatorio (un proceso de Poisson): el tiempo hasta
 * N bloques sigue una distribución de Erlang. La media es N × intervalo, y el
 * percentil 90 se saca resolviendo su función de distribución por bisección.
 *
 * CADUCAN (leído el 16-12-2026): las confirmaciones (API de Coinbase y de
 * Bitvavo, ayuda de Kraken) y las comisiones, que son la tarifa para entrar en
 * el siguiente bloque (6 sat/vB en mempool.space, 1 litoshi/vB en
 * litecoinspace.org) por 141 vB, al precio de CoinGecko (41.011 € y 38,35 €).
 * Al revisar la guía se cambian aquí y en la sección «pago».
 */
const REDES = [
  { id: "ltc", nombre: "Litecoin", minutos: 2.5, comisionEur: 0.000054 },
  { id: "btc", nombre: "Bitcoin", minutos: 10, comisionEur: 0.35 },
] as const;

const SITIOS = [
  { id: "coinbase", nombre: "Coinbase", ltc: 6, btc: 2 },
  { id: "bitvavo", nombre: "Bitvavo", ltc: 10, btc: 2 },
  { id: "kraken", nombre: "Kraken", ltc: 12, btc: 3 },
] as const;

/** Probabilidad de que N bloques hayan llegado antes de t minutos (Erlang). */
function probAntesDe(t: number, n: number, intervalo: number): number {
  const x = t / intervalo;
  let termino = Math.exp(-x);
  let suma = termino;
  for (let k = 1; k < n; k++) {
    termino *= x / k;
    suma += termino;
  }
  return 1 - suma;
}

/** Minutos dentro de los que llegan N bloques en 9 de cada 10 casos. */
function percentil90(n: number, intervalo: number): number {
  let lo = 0;
  let hi = intervalo * n * 6 + intervalo * 10;
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2;
    if (probAntesDe(mid, n, intervalo) < 0.9) lo = mid;
    else hi = mid;
  }
  return hi;
}

function minutos(m: number): string {
  if (m < 59.5) return `${m.toLocaleString("es-ES", { maximumFractionDigits: m < 10 ? 1 : 0 })} min`;
  // Se redondea el total antes de partirlo: así nunca sale «1 h 60 min».
  const total = Math.round(m);
  const h = Math.floor(total / 60);
  const r = total - h * 60;
  return r ? `${h} h ${r} min` : `${h} h`;
}

export default function GuideLitecoinPago() {
  const [sitio, setSitio] = useState<string>("coinbase");
  const [propias, setPropias] = useState(6);

  const elegido = SITIOS.find((s) => s.id === sitio);
  const bloques = { ltc: elegido?.ltc ?? propias, btc: elegido?.btc ?? propias };

  return (
    <div className="ltc-calc">
      <p className="ltc-calc-ayuda">¿Dónde te pagan? Elige y compara la espera.</p>

      <div className="ltc-calc-sitios" role="group" aria-label="Elige quién cobra">
        {SITIOS.map((s) => (
          <Tecla key={s.id} tamano="peq" color={sitio === s.id ? "cielo" : "blanca"} aria-pressed={sitio === s.id} sonido="elegir" onClick={() => setSitio(s.id)}>{s.nombre}</Tecla>
        ))}
        <Tecla tamano="peq" color={!elegido ? "cielo" : "blanca"} aria-pressed={!elegido} sonido="elegir" onClick={() => setSitio("propio")}>Lo elijo yo</Tecla>
      </div>

      {!elegido ? (
        <label className="ltc-calc-conf" htmlFor="ltc-conf">
          <span>Confirmaciones, las mismas en las dos redes <strong>{propias}</strong></span>
          <input id="ltc-conf" type="range" min={1} max={12} step={1} value={propias} onChange={(e) => setPropias(Number(e.target.value))} />
        </label>
      ) : null}

      <div className="ltc-calc-redes" aria-live="polite">
        {REDES.map((r) => {
          const n = bloques[r.id];
          return (
            <div key={r.id} className={`ltc-calc-red ltc-calc-red--${r.id}`}>
              <p className="ltc-calc-red-nombre">{r.nombre} · {n} {n === 1 ? "bloque" : "bloques"}</p>
              <div className="ltc-calc-dato">
                <Clock size={18} aria-hidden="true" />
                <div>
                  <span>Espera media</span>
                  <strong>{minutos(n * r.minutos)}</strong>
                  <small>9 de cada 10 veces, antes de {minutos(percentil90(n, r.minutos))}</small>
                </div>
              </div>
              <div className="ltc-calc-dato">
                <Coins size={18} aria-hidden="true" />
                <div>
                  <span>Comisión de la red</span>
                  <strong>{r.comisionEur < 0.01 ? "Casi 0 €" : `${r.comisionEur.toLocaleString("es-ES", { minimumFractionDigits: 2 })} €`}</strong>
                  <small>{r.comisionEur < 0.01 ? "Menos de una centésima de céntimo" : "Para entrar en el siguiente bloque"}</small>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <p className="ltc-calc-nota">
        Datos del 16 de diciembre de 2026. Los tiempos usan el intervalo medio de cada red y suponen que el pago entra en
        el primer bloque. No incluyen lo que tarde la plataforma en revisar tu ingreso ni lo que cobre por retirar.
      </p>
    </div>
  );
}
