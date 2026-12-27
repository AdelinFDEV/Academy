"use client";

import { useState } from "react";
import BotonGuia from "@/components/guias/BotonGuia";

/**
 * INJ creados frente a INJ quemados: cuántos habría dentro de unos años y qué
 * pasa con tu parte del total, con staking y sin él.
 *
 *   total de cada año = total × (1 + CREACION) − quema por ronda × 365 ÷ 28
 *   con staking       = INJ × (1 + RENDIMIENTO × años), sin reinvertir
 *
 * Leído en la cadena el 27-12-2026: 124,18 millones de INJ y 4,52 millones nuevos
 * al año al ritmo real de bloques. RENDIMIENTO es neto, con un validador que
 * cobra el 5 %. Al revisar la guía se cambian estas constantes y las opciones.
 */
const TOTAL = 124_177_000;
const CREACION = 0.0364;
const RENDIMIENTO = 0.0733;
const RONDAS = 365 / 28;

const QUEMAS = [
  { valor: 8_850, rotulo: "8.850 (la última)" },
  { valor: 36_500, rotulo: "36.500 (media de 2026)" },
  { valor: 347_000, rotulo: "347.000 (el empate)" },
  { valor: 500_000, rotulo: "500.000" },
];

const num = (n: number, dec: number) =>
  n.toLocaleString("es-ES", { minimumFractionDigits: dec, maximumFractionDigits: dec, useGrouping: "always" });

function conSigno(n: number, dec: number): string {
  const texto = num(Math.abs(n), dec);
  if (Number(Math.abs(n).toFixed(dec)) === 0) return texto;
  return `${n > 0 ? "+" : "−"}${texto}`;
}

function leer(texto: string): number {
  const limpio = texto.trim();
  const n = Number(limpio.includes(",") ? limpio.replace(/\./g, "").replace(",", ".") : limpio);
  return Number.isFinite(n) && n > 0 ? Math.min(n, 100_000_000) : 0;
}

export default function GuideInjectiveQuema() {
  const [quema, setQuema] = useState(8_850);
  const [cantidad, setCantidad] = useState("100");
  const [anios, setAnios] = useState(1);

  let total = TOTAL;
  for (let i = 0; i < anios; i++) total = total * (1 + CREACION) - quema * RONDAS;

  const inj = leer(cantidad);
  const conStaking = inj * (1 + RENDIMIENTO * anios);
  const sin = (TOTAL / total - 1) * 100;
  const con = ((1 + RENDIMIENTO * anios) * (TOTAL / total) - 1) * 100;
  const plazo = anios === 1 ? "1 año" : `${anios} años`;

  return (
    <div className="inj-calc">
      <p className="inj-calc-ayuda" id="inj-quema-rotulo">¿Cuántos INJ se queman en cada recompra, cada 28 días?</p>
      <div className="inj-opciones" role="group" aria-labelledby="inj-quema-rotulo">
        {QUEMAS.map((q) => (
          <BotonGuia key={q.valor} tipo="opcion" aria-pressed={quema === q.valor} onClick={() => setQuema(q.valor)}>
            {q.rotulo}
          </BotonGuia>
        ))}
      </div>

      <div className="inj-calc-campos">
        <label htmlFor="inj-cantidad" className="inj-campo">
          <span>INJ que tienes</span>
          <input id="inj-cantidad" inputMode="decimal" autoComplete="off" value={cantidad} onChange={(e) => setCantidad(e.target.value)} />
          <small>Con staking tendrías {num(conStaking, 1)}</small>
        </label>
        <label htmlFor="inj-anios" className="inj-campo">
          <span>Tiempo: {plazo}</span>
          <input id="inj-anios" type="range" min={1} max={5} step={1} value={anios} onChange={(e) => setAnios(Number(e.target.value))} />
          <small>Con el mismo ritmo de creación que hoy</small>
        </label>
      </div>

      <div className="inj-calc-resultados" aria-live="polite">
        <div className={total > TOTAL ? "es-cero" : "es-principal"}>
          <span>INJ que habría</span>
          <strong>{num(total / 1_000_000, 1)} millones</strong>
          <small>{conSigno((total / TOTAL - 1) * 100, 1)} % frente a los 124,2 de hoy</small>
        </div>
        <div>
          <span>Tu parte, sin staking</span>
          <strong>{conSigno(sin, 1)} %</strong>
          <small>Tienes los mismos INJ, sobre otro total</small>
        </div>
        <div>
          <span>Tu parte, con staking</span>
          <strong>{conSigno(con, 1)} %</strong>
          <small>Con un validador que cobra el 5 % y sin reinvertir</small>
        </div>
      </div>
      <p className="inj-calc-nota">
        Es una cuenta de monedas, no de euros: el precio puede hacer cualquier cosa. Supone que la red sigue creando el mismo
        porcentaje de INJ.
      </p>
    </div>
  );
}
