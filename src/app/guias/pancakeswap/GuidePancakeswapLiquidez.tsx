"use client";

import { useState } from "react";
import BotonGuia from "@/components/guias/BotonGuia";

/**
 * Aportar liquidez frente a guardar las dos monedas. Las cuentas son las del
 * texto de la guía, para un fondo v2 (mitad y mitad, sin rango de precios):
 *
 *   guardar = mitad × (1 + cambio A) + mitad × (1 + cambio B)
 *   r = (1 + cambio A) / (1 + cambio B)
 *   pérdida impermanente = 2·√r / (1 + r) − 1
 *   en el fondo = guardar × (1 + pérdida impermanente) × (1 + comisiones)
 *
 * Los dos primeros casos son fondos reales de PancakeSwap v2 en BNB Chain, del
 * 28-12-2025 al 27-12-2026. Las comisiones salen de sus contratos: cuánto creció
 * √(reserva A × reserva B) por cada participación. El tercero es un supuesto.
 * No consulta nada en la red.
 */
const CASOS = [
  { id: "bnb", texto: "CAKE y BNB, un año real", a: "-10", b: "-39,5", com: "1,57", nombreA: "CAKE", nombreB: "BNB" },
  { id: "usdt", texto: "CAKE y USDT, un año real", a: "-10", b: "9,9", com: "4,22", nombreA: "CAKE", nombreB: "USDT" },
  { id: "x4", texto: "Una moneda se multiplica por 4", a: "300", b: "0", com: "5", nombreA: "la moneda A", nombreB: "la moneda B" },
];

const num = (n: number, dec = 0) => {
  const t = Math.abs(n).toLocaleString("es-ES", { minimumFractionDigits: dec, maximumFractionDigits: dec, useGrouping: "always" });
  return n < 0 && Number(Math.abs(n).toFixed(dec)) !== 0 ? `−${t}` : t;
};

/** «1.000» → 1000: el punto separa miles. */
const leer = (txt: string, max: number) =>
  Math.min(Math.max(Number(txt.replace(/\./g, "").replace(",", ".")) || 0, 0), max);

/** «-39,5», «−39,5» o «-39.5» → −0,395: en un porcentaje, el punto también es decimal. */
const leerPorcentaje = (txt: string, min: number, max: number) =>
  Math.min(Math.max(Number(txt.replace("−", "-").replace(",", ".")) || 0, min), max) / 100;

export default function GuidePancakeswapLiquidez() {
  const [caso, setCaso] = useState(CASOS[0]);
  const [deposito, setDeposito] = useState("1.000");
  const [a, setA] = useState(CASOS[0].a);
  const [b, setB] = useState(CASOS[0].b);
  const [com, setCom] = useState(CASOS[0].com);

  const elegir = (c: (typeof CASOS)[number]) => {
    setCaso(c);
    setA(c.a);
    setB(c.b);
    setCom(c.com);
  };

  const d = leer(deposito, 100_000_000);
  const ca = leerPorcentaje(a, -99.9, 100_000);
  const cb = leerPorcentaje(b, -99.9, 100_000);
  const f = leerPorcentaje(com, 0, 1000);

  const guardar = (d / 2) * (1 + ca) + (d / 2) * (1 + cb);
  const r = (1 + ca) / (1 + cb);
  const pi = (2 * Math.sqrt(r)) / (1 + r) - 1;
  const sinComisiones = guardar * (1 + pi);
  const enFondo = sinComisiones * (1 + f);
  const cobrado = enFondo - sinComisiones;
  const dif = enFondo - guardar;

  return (
    <div className="pcs-calc">
      <p className="pcs-calc-ayuda">Elige un caso o cambia los números. La cuenta compara guardar las dos monedas con meterlas en el fondo.</p>

      <div className="pcs-calc-casos">
        {CASOS.map((c) => (
          <BotonGuia key={c.id} tipo="opcion" aria-pressed={caso.id === c.id} onClick={() => elegir(c)}>
            {c.texto}
          </BotonGuia>
        ))}
      </div>

      <div className="pcs-calc-campos">
        <label className="pcs-campo" htmlFor="pcs-deposito">
          <span>Lo que aportas, en euros</span>
          <input id="pcs-deposito" inputMode="decimal" autoComplete="off" value={deposito} onChange={(e) => setDeposito(e.target.value)} />
          <small>Mitad en cada moneda</small>
        </label>
        <label className="pcs-campo" htmlFor="pcs-com">
          <span>Comisiones cobradas, en %</span>
          <input id="pcs-com" inputMode="decimal" autoComplete="off" value={com} onChange={(e) => setCom(e.target.value)} />
          <small>Sobre tu parte del fondo</small>
        </label>
        <label className="pcs-campo" htmlFor="pcs-a">
          <span>Cuánto cambia {caso.nombreA}, en %</span>
          <input id="pcs-a" autoComplete="off" value={a} onChange={(e) => setA(e.target.value)} />
          <small>Con un menos delante si baja</small>
        </label>
        <label className="pcs-campo" htmlFor="pcs-b">
          <span>Cuánto cambia {caso.nombreB}, en %</span>
          <input id="pcs-b" autoComplete="off" value={b} onChange={(e) => setB(e.target.value)} />
          <small>Con un menos delante si baja</small>
        </label>
      </div>

      <div className="pcs-calc-resultados" aria-live="polite">
        <div>
          <span>Si las guardas en tu cartera</span>
          <strong>{num(guardar, 1)} €</strong>
          <small>Sin hacer nada con ellas</small>
        </div>
        <div className="es-principal">
          <span>Si las metes en el fondo</span>
          <strong>{num(enFondo, 1)} €</strong>
          <small>Con {num(cobrado, 1)} € de comisiones y una pérdida impermanente de {num(guardar - sinComisiones, 1)} €</small>
        </div>
        <div className={dif < 0 ? "es-cero" : undefined}>
          <span>{dif < 0 ? "El fondo sale peor en" : "El fondo sale mejor en"}</span>
          <strong>{num(Math.abs(dif), 1)} €</strong>
          <small>Para empatar, las comisiones tenían que llegar al {num((1 / (1 + pi) - 1) * 100, 2)} %</small>
        </div>
      </div>

      <p className="pcs-calc-nota">
        Vale para un fondo v2, que cubre todos los precios. En v3, con un rango estrecho, la pérdida llega antes y es
        mayor. No cuenta el gas ni los impuestos.
      </p>
    </div>
  );
}
