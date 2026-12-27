"use client";

import { useState } from "react";

/**
 * Cuánto pesan los ZRO de inversores y equipo que faltan por desbloquear.
 *
 * Calendario: 750 millones en 24 pagos iguales, del 20-07-2025 al 20-06-2027.
 * De cada pago, 13 M son de inversores (312 M / 24) y 10,625 M del equipo
 * (255 M / 24). Tras el del 20-12-2026 quedan seis. Contrastado con el
 * calendario que publica DefiLlama. La parte de la Fundación queda fuera: ha
 * dicho que la usará para el proyecto y no tiene fecha de venta.
 *
 * Precio y circulante: CoinGecko, 27-12-2026. Al revisar la guía se cambian.
 */
const PRECIO = 0.5735;
const CIRCULANTE = 655.4;
const PAGO_MENSUAL = 23.625;

const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio"];

const num = (n: number, dec: number) =>
  n.toLocaleString("es-ES", { minimumFractionDigits: dec, maximumFractionDigits: dec });

function leer(texto: string): number {
  const limpio = texto.trim();
  const n = Number(limpio.includes(",") ? limpio.replace(/\./g, "").replace(",", ".") : limpio);
  return Number.isFinite(n) && n > 0 ? Math.min(n, 1_000_000) : 0;
}

export default function GuideLayerzeroDesbloqueos() {
  const [euros, setEuros] = useState("500");
  const [pagos, setPagos] = useState(6);
  const [parte, setParte] = useState(36);

  const compra = leer(euros);
  const desbloqueados = PAGO_MENSUAL * pagos;
  const alMercado = desbloqueados * (parte / 100);
  const precioIgual = (PRECIO * CIRCULANTE) / (CIRCULANTE + alMercado);
  const caida = (1 - precioIgual / PRECIO) * 100;
  const valdria = (compra * precioIgual) / PRECIO;

  return (
    <div className="lz-calc">
      <p className="lz-calc-ayuda">Elige hasta qué mes miras y cuánto de lo desbloqueado se pone a la venta</p>

      <div className="lz-calc-campos">
        <label htmlFor="lz-euros" className="lz-campo">
          <span>Euros que tienes en ZRO</span>
          <input id="lz-euros" inputMode="decimal" autoComplete="off" value={euros} onChange={(e) => setEuros(e.target.value)} />
          <small>Son {num(compra / PRECIO, 0)} ZRO a 0,5735 €</small>
        </label>

        <label htmlFor="lz-meses" className="lz-campo">
          <span>Hasta qué mes de 2027</span>
          <select id="lz-meses" value={pagos} onChange={(e) => setPagos(Number(e.target.value))}>
            {MESES.map((m, i) => (
              <option key={m} value={i + 1}>{m}: {i + 1} {i === 0 ? "pago" : "pagos"}</option>
            ))}
          </select>
          <small>Se desbloquean {num(desbloqueados, 1)} millones de ZRO</small>
        </label>

        <label htmlFor="lz-parte" className="lz-campo">
          <span>Parte que se vende: {parte} %</span>
          <input id="lz-parte" type="range" min={0} max={100} step={1} value={parte} onChange={(e) => setParte(Number(e.target.value))} />
          <small>Los inversores habían soltado el 36 % a 31 de mayo de 2026</small>
        </label>
      </div>

      <div className="lz-calc-resultados" aria-live="polite">
        <div>
          <span>ZRO que salen a la venta</span>
          <strong>{num(alMercado, 1)} M</strong>
          <small>El {num((alMercado / CIRCULANTE) * 100, 1)} % de los que circulan hoy</small>
        </div>
        <div>
          <span>Para que el precio no baje</span>
          <strong>{num(alMercado * PRECIO, 1)} M€</strong>
          <small>Dinero nuevo que tendría que comprarlos al precio de hoy</small>
        </div>
        <div className="es-principal">
          <span>Si no entra dinero nuevo</span>
          <strong>{num(valdria, 2)} €</strong>
          <small>Tu parte, con ZRO a {num(precioIgual, 4)} €: un {num(caida, 1)} % menos</small>
        </div>
      </div>

      <p className="lz-calc-nota">
        No es una predicción. La última casilla reparte la misma capitalización de hoy entre más monedas; el mercado
        real puede subir o bajar por otros motivos. Solo cuenta inversores y equipo, 23,6 millones al mes según el
        calendario original. No incluye los ZRO de la Fundación.
      </p>
    </div>
  );
}
