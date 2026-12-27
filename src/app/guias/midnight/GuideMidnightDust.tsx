"use client";

import { useState } from "react";

/**
 * Cuánto DUST generan tus NIGHT y cuántas operaciones pagan.
 *
 *   tope       = NIGHT × 5
 *   DUST / día = NIGHT × 8.267 specks por star y segundo × 86.400 s
 *              = NIGHT × 0,714269
 *   operaciones = DUST ÷ comisión
 *
 * Los dos parámetros salen de la documentación oficial («DUST architecture»).
 * 1 NIGHT = 10^6 stars y 1 DUST = 10^15 specks: 8.267 × 10^6 ÷ 10^15 × 86.400.
 * Las comisiones son las que mostraba el explorador 1AM el 27-12-2026: la
 * habitual (mediana), y el rango de una llamada a contrato. Suben y bajan con
 * el uso de la red. El precio, de CoinGecko, el mismo día. Al revisar la guía
 * se cambian COMISIONES y PRECIO.
 */
const TOPE_POR_NIGHT = 5;
const DUST_DIA_POR_NIGHT = 8_267e-9 * 86_400;
const PRECIO = 0.0367;

const COMISIONES = [
  { id: "habitual", rotulo: "Habitual", dust: 0.125, texto: "0,125" },
  { id: "contrato", rotulo: "Contrato ligero", dust: 0.2, texto: "0,20" },
  { id: "contrato-caro", rotulo: "Contrato pesado", dust: 0.41, texto: "0,41" },
];

const num = (n: number, dec: number) =>
  n.toLocaleString("es-ES", { minimumFractionDigits: 0, maximumFractionDigits: dec, useGrouping: "always" });

const euros = (n: number) =>
  n > 0 && n < 0.01
    ? "menos de 0,01"
    : n.toLocaleString("es-ES", { minimumFractionDigits: 2, maximumFractionDigits: 2, useGrouping: "always" });

function leer(texto: string): number {
  const limpio = texto.trim();
  // «1.000» es mil en España; un punto suelto con otro número de cifras detrás es un decimal.
  const conMiles = /^\d{1,3}(\.\d{3})+$/.test(limpio);
  const n = Number(limpio.includes(",") || conMiles ? limpio.replace(/\./g, "").replace(",", ".") : limpio);
  return Number.isFinite(n) && n > 0 ? Math.min(n, 1_000_000_000) : 0;
}

/** Operaciones enteras; el margen evita que 500 ÷ 0,125 se quede en 3.999 por la coma flotante. */
const operaciones = (dust: number, comision: number) => Math.floor(dust / comision + 1e-9);

export default function GuideMidnightDust() {
  const [cantidad, setCantidad] = useState("100");
  const [tipo, setTipo] = useState("habitual");
  const [quiero, setQuiero] = useState("10");

  const night = leer(cantidad);
  const comision = COMISIONES.find((c) => c.id === tipo) ?? COMISIONES[0];
  const alDia = night * DUST_DIA_POR_NIGHT;
  const tope = night * TOPE_POR_NIGHT;
  const deseadas = leer(quiero);
  const hacenFalta = (deseadas * comision.dust) / DUST_DIA_POR_NIGHT;

  return (
    <div className="mid-calc">
      <p className="mid-calc-ayuda">Pon tus NIGHT y elige qué tipo de operación harías</p>

      <div className="mid-calc-campos">
        <label htmlFor="mid-night" className="mid-campo">
          <span>NIGHT que tienes</span>
          <input id="mid-night" inputMode="decimal" autoComplete="off" value={cantidad} onChange={(e) => setCantidad(e.target.value)} />
          <small>Unos {euros(night * PRECIO)} €, a 0,0367 € cada uno</small>
        </label>
        <label htmlFor="mid-tipo" className="mid-campo">
          <span>Tipo de operación</span>
          <select id="mid-tipo" value={tipo} onChange={(e) => setTipo(e.target.value)}>
            {COMISIONES.map((c) => (
              <option key={c.id} value={c.id}>{c.rotulo}: {c.texto} DUST</option>
            ))}
          </select>
          <small>Comisiones vistas el 27 de diciembre de 2026</small>
        </label>
        <label htmlFor="mid-quiero" className="mid-campo">
          <span>Operaciones al día que harías</span>
          <input id="mid-quiero" inputMode="decimal" autoComplete="off" value={quiero} onChange={(e) => setQuiero(e.target.value)} />
          <small>Para saber cuántos NIGHT bastan</small>
        </label>
      </div>

      <div className="mid-calc-resultados" aria-live="polite">
        <div className="es-principal">
          <span>Generas al día</span>
          <strong>{num(alDia, 1)} DUST</strong>
          <small>Pagan {num(operaciones(alDia, comision.dust), 0)} operaciones</small>
        </div>
        <div>
          <span>Tu tope, en una semana</span>
          <strong>{num(tope, 1)} DUST</strong>
          <small>Pagan {num(operaciones(tope, comision.dust), 0)} operaciones. Ahí deja de crecer</small>
        </div>
        <div>
          <span>Te bastaría con</span>
          <strong>{num(hacenFalta, 2)} NIGHT</strong>
          <small>Unos {euros(hacenFalta * PRECIO)} €, para {num(deseadas, 0)} operaciones diarias</small>
        </div>
      </div>

      <p className="mid-calc-nota">
        Cuenta: 5 DUST de tope por cada NIGHT y 0,714 DUST al día, con los parámetros oficiales. Las comisiones cambian con el
        uso de la red. El DUST empieza a crecer cuando registras tus NIGHT, no al comprarlos. Registrarlos pide además unos
        2,5 ADA.
      </p>
    </div>
  );
}
