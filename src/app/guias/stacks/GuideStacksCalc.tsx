"use client";

import { useState } from "react";

/**
 * Cuánto bitcoin da el staking de STX y cuánto tiene que caer STX para perder.
 *
 *   recompensa (sats) = STX × sats por STX y ciclo × ciclos × (1 − comisión)
 *
 * Los sats por STX se leyeron en el contrato pox-5 el 27-12-2026
 * (`get-rewards-per-token-for-cycle`): ciclo 149, 1,0444; el mejor de los nueve
 * últimos (el 145), 1,6177; el peor (el 141), 0,7586. Precios, de CoinGecko,
 * el mismo día. Al revisar la guía se vuelven a leer las cinco cifras.
 */
const PAGOS = [
  { id: "ultimo", rotulo: "Como el último ciclo (1,04 sats)", sats: 1.0444 },
  { id: "peor", rotulo: "Como el peor de los nueve (0,76 sats)", sats: 0.7586 },
  { id: "mejor", rotulo: "Como el mejor de los nueve (1,62 sats)", sats: 1.6177 },
];
const PLAZOS = [
  { ciclos: 2, rotulo: "2 ciclos (1 mes)" },
  { ciclos: 6, rotulo: "6 ciclos (3 meses)" },
  { ciclos: 13, rotulo: "13 ciclos (6 meses)" },
  { ciclos: 25, rotulo: "25 ciclos (casi 1 año)" },
];
const PRECIO_STX = 0.1676;
const PRECIO_BTC = 46670;

const num = (n: number, dec: number) =>
  n.toLocaleString("es-ES", { minimumFractionDigits: dec, maximumFractionDigits: dec, useGrouping: "always" });

const conSigno = (n: number) => `${n < 0 ? "−" : "+"}${num(Math.abs(n), 2)} €`;

function leer(texto: string): number {
  const limpio = texto.trim();
  const n = Number(limpio.includes(",") || /^\d{1,3}(\.\d{3})+$/.test(limpio) ? limpio.replace(/\./g, "").replace(",", ".") : limpio);
  return Number.isFinite(n) && n > 0 ? Math.min(n, 100_000_000) : 0;
}

export default function GuideStacksCalc() {
  const [cantidad, setCantidad] = useState("1000");
  const [ciclos, setCiclos] = useState(25);
  const [pago, setPago] = useState("ultimo");
  const [comision, setComision] = useState(5);
  const [cambio, setCambio] = useState(-25);

  const stx = leer(cantidad);
  const satsPorStx = (PAGOS.find((p) => p.id === pago) ?? PAGOS[0]).sats;
  const sats = stx * satsPorStx * ciclos * (1 - comision / 100);
  const euros = (sats / 1e8) * PRECIO_BTC;
  const capital = stx * PRECIO_STX;
  const limite = capital > 0 ? (euros / capital) * 100 : 0;
  const resultado = euros + capital * (cambio / 100);

  return (
    <div className="stx-calc">
      <p className="stx-calc-ayuda">Pon cuántos STX bloqueas y qué crees que hará su precio</p>

      <div className="stx-calc-campos">
        <label htmlFor="stx-cantidad" className="stx-campo">
          <span>STX que bloqueas</span>
          <input id="stx-cantidad" inputMode="decimal" autoComplete="off" value={cantidad} onChange={(e) => setCantidad(e.target.value)} />
          <small>Hoy valen {num(capital, 2)} €, a 0,1676 € cada uno</small>
        </label>

        <label htmlFor="stx-ciclos" className="stx-campo">
          <span>Cuánto tiempo</span>
          <select id="stx-ciclos" value={ciclos} onChange={(e) => setCiclos(Number(e.target.value))}>
            {PLAZOS.map((p) => <option key={p.ciclos} value={p.ciclos}>{p.rotulo}</option>)}
          </select>
          <small>Cada ciclo dura unas dos semanas</small>
        </label>

        <label htmlFor="stx-pago" className="stx-campo">
          <span>Cuánto paga cada ciclo por STX</span>
          <select id="stx-pago" value={pago} onChange={(e) => setPago(e.target.value)}>
            {PAGOS.map((p) => <option key={p.id} value={p.id}>{p.rotulo}</option>)}
          </select>
          <small>Cambia en cada ciclo: nadie lo garantiza</small>
        </label>

        <label htmlFor="stx-comision" className="stx-campo">
          <span>Comisión del gestor: {comision} %</span>
          <input id="stx-comision" type="range" min={0} max={30} step={1} value={comision} onChange={(e) => setComision(Number(e.target.value))} />
          <small>Mírala antes de elegir: el gestor puede cambiarla</small>
        </label>

        <label htmlFor="stx-cambio" className="stx-campo stx-campo--ancho">
          <span>Lo que hace el precio de STX: {cambio > 0 ? "+" : cambio < 0 ? "−" : ""}{Math.abs(cambio)} %</span>
          <input id="stx-cambio" type="range" min={-80} max={80} step={1} value={cambio} onChange={(e) => setCambio(Number(e.target.value))} />
          <small>En el último año bajó cerca de un 25 % en euros</small>
        </label>
      </div>

      <div className="stx-calc-resultados" aria-live="polite">
        <div className="es-principal">
          <span>Cobras en bitcoin</span>
          <strong>{num(sats, 0)} sats</strong>
          <small>Unos {num(euros, 2)} €, con bitcoin a 46.670 €</small>
        </div>
        <div>
          <span>Pierdes si STX cae más de</span>
          <strong>{num(limite, 1)} %</strong>
          <small>Hasta ahí, lo cobrado tapa la bajada</small>
        </div>
        <div className={resultado < 0 ? "es-cero" : "es-principal"}>
          <span>Resultado final</span>
          <strong>{conSigno(resultado)}</strong>
          <small>Lo cobrado más el cambio de valor de tus STX</small>
        </div>
      </div>

      <p className="stx-calc-nota">
        Es una estimación, no una promesa. Repite el mismo pago en todos los ciclos y deja quieto el precio de bitcoin.
        No descuenta las comisiones de compra y venta ni los impuestos. Precios del 27 de diciembre de 2026.
      </p>
    </div>
  );
}
