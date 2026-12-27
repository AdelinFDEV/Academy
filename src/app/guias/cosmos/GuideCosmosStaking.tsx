"use client";

import { useState } from "react";

/**
 * Un año de staking de ATOM: lo que cobras, lo que se come la inflación y lo
 * que queda en euros si el precio se mueve.
 *
 *   cobrado   = ATOM × 15,42 % × (1 − comisión)
 *   tu parte  = (1 + rendimiento) ÷ (1 + 10 %) − 1
 *
 * Leído en la cadena el 27-12-2026: 54.930.202 ATOM nuevos al año, menos el 2 %
 * del bote común, entre 349.059.451 en staking. Al revisar la guía se cambian
 * BRUTO, INFLACION y PRECIO. Sin reinvertir y sin comisiones de la red.
 */
const BRUTO = 0.15422;
const INFLACION = 0.1;
const PRECIO = 0.8775;

const COMISIONES = [
  { valor: 5, rotulo: "5 % (el mínimo)" },
  { valor: 10, rotulo: "10 %" },
  { valor: 20, rotulo: "20 % (Coinbase)" },
];

const num = (n: number, dec: number) =>
  n.toLocaleString("es-ES", { minimumFractionDigits: dec, maximumFractionDigits: dec, useGrouping: "always" });

const conSigno = (n: number, dec: number) => `${n > 0 ? "+" : n < 0 ? "−" : ""}${num(Math.abs(n), dec)}`;

function leer(texto: string): number {
  const limpio = texto.trim();
  const n = Number(limpio.includes(",") ? limpio.replace(/\./g, "").replace(",", ".") : limpio);
  return Number.isFinite(n) && n > 0 ? Math.min(n, 100_000_000) : 0;
}

export default function GuideCosmosStaking() {
  const [cantidad, setCantidad] = useState("1000");
  const [comision, setComision] = useState(5);
  const [cambio, setCambio] = useState(-50);

  const atom = leer(cantidad);
  const rendimiento = BRUTO * (1 - comision / 100);
  const cobrado = atom * rendimiento;
  const parte = ((1 + rendimiento) / (1 + INFLACION) - 1) * 100;
  const antes = atom * PRECIO;
  const precioFinal = PRECIO * (1 + cambio / 100);
  const despues = (atom + cobrado) * precioFinal;
  const sinStaking = atom * precioFinal;
  const resultado = despues - antes;

  return (
    <div className="cos-calc">
      <p className="cos-calc-ayuda">Pon tus ATOM y mueve el precio: verás qué pesa más</p>

      <div className="cos-calc-campos">
        <label htmlFor="cos-atom" className="cos-campo">
          <span>ATOM que pones</span>
          <input id="cos-atom" inputMode="decimal" autoComplete="off" value={cantidad} onChange={(e) => setCantidad(e.target.value)} />
          <small>Hoy valen {num(antes, 2)} €</small>
        </label>
        <label htmlFor="cos-comision" className="cos-campo">
          <span>Comisión del validador</span>
          <select id="cos-comision" value={comision} onChange={(e) => setComision(Number(e.target.value))}>
            {COMISIONES.map((c) => (
              <option key={c.valor} value={c.valor}>{c.rotulo}</option>
            ))}
          </select>
          <small>Te queda un {num(rendimiento * 100, 1)} % anual</small>
        </label>
        <label htmlFor="cos-cambio" className="cos-campo">
          <span>El precio, en un año: {conSigno(cambio, 0)} %</span>
          <input id="cos-cambio" type="range" min={-90} max={100} step={5} value={cambio} onChange={(e) => setCambio(Number(e.target.value))} />
          <small>ATOM a {num(precioFinal, 2)} €. En el último año: −50 %</small>
        </label>
      </div>

      <div className="cos-calc-resultados" aria-live="polite">
        <div className="es-principal">
          <span>Cobras en un año</span>
          <strong>{num(cobrado, 1)} ATOM</strong>
          <small>Acabas con {num(atom + cobrado, 1)}</small>
        </div>
        <div>
          <span>Tu parte de la red</span>
          <strong>{conSigno(parte, 1)} %</strong>
          <small>Lo que queda al descontar los ATOM nuevos. Sin staking: −9,1 %</small>
        </div>
        <div className={resultado < 0 ? "es-cero" : "es-principal"}>
          <span>Resultado en euros</span>
          <strong>{conSigno(resultado, 2)} €</strong>
          <small>Tendrías {num(despues, 2)} €. Sin staking, {num(sinStaking, 2)} €</small>
        </div>
      </div>

      <p className="cos-calc-nota">
        Cuenta con los datos del 27 de diciembre de 2026: 15,42 % antes de comisión, 10 % de inflación y 0,8775 € por ATOM.
        Supone que no reinviertes y que nada cambia en un año, y cambiará. No incluye impuestos ni castigos al validador. El
        movimiento del precio lo pones tú: no es una previsión.
      </p>
    </div>
  );
}
