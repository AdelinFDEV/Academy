"use client";

import { useState } from "react";
import Tecla from "@/components/cuaderno/Tecla";

/**
 * «¿Cuánto pesa tu compra?»: el lector elige una de las cinco poscuánticas y
 * escribe cuántos euros compraría. Ve qué parte es de todo lo que se negocia
 * en un día y cuántas horas de mercado tendría que comprar él solo. Bitcoin va
 * al lado para comparar. Hace la cuenta de la sección «Cuál se usa de verdad».
 *
 * Va dentro de <Practica> (page.tsx). No consulta nada: los volúmenes son los
 * de CoinGecko del día de la revisión, los mismos del texto. Al revisar la
 * guía se cambian aquí VOLUMENES y EUR_USD, y la pregunta 4 del quiz.
 */
export interface MonedaLiquidez {
  id: string;
  nombre: string;
  /** Volumen negociado en 24 horas, en dólares. */
  volumen: number;
}

// toLocaleString("es-ES") no pone el punto a los números de cuatro cifras: se pone a mano.
const miles = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
const pct = (n: number) =>
  n >= 10
    ? `${miles(n)} %`
    : n > 0 && n < 0.001
      ? "menos del 0,001 %"
      : `${n.toLocaleString("es-ES", { maximumFractionDigits: n < 0.01 ? 4 : 2 })} %`;

function limpiar(texto: string): number {
  const n = Number(texto.replace(/\./g, "").replace(",", "."));
  if (!Number.isFinite(n) || n < 0) return 0;
  return Math.min(n, 100_000_000);
}

export default function GuidePoscuanticasLiquidez({
  monedas,
  bitcoin,
  eurUsd,
}: {
  monedas: MonedaLiquidez[];
  bitcoin: MonedaLiquidez;
  /** Dólares por euro el día de la revisión. */
  eurUsd: number;
}) {
  const [elegida, setElegida] = useState(monedas[0].id);
  const [euros, setEuros] = useState("5000");

  const m = monedas.find((x) => x.id === elegida) ?? monedas[0];
  const dolares = limpiar(euros) * eurUsd;
  const parte = (dolares / m.volumen) * 100;
  const horas = (dolares / m.volumen) * 24;
  const parteBtc = (dolares / bitcoin.volumen) * 100;

  const veredicto =
    dolares === 0
      ? "Escribe una cantidad para ver cuánto pesaría."
      : parte < 1
        ? `Con ${m.nombre}, tu compra es menos del 1 % de un día de mercado: se notaría poco, aunque en monedas tan pequeñas un día flojo cambia la cuenta.`
        : parte < 10
          ? `Tu compra sería una parte visible de todo lo que se negocia de ${m.nombre} en un día. Si entras de golpe, lo más probable es que pagues un precio peor del que ves en pantalla.`
          : `Con esa cantidad, tú serías buena parte del mercado de ${m.nombre} ese día. Comprar o vender de golpe movería el precio, y salir puede costar más que entrar.`;

  return (
    <div className="pq-calc">
      <p className="pq-calc-ayuda">Elige una moneda y escribe cuánto comprarías.</p>

      <div className="pq-calc-monedas" role="group" aria-label="Moneda">
        {monedas.map((x) => (
          <Tecla
            key={x.id}
            tamano="peq"
            color={x.id === elegida ? "cielo" : "blanca"}
            aria-pressed={x.id === elegida}
            className="pq-moneda"
            onClick={() => setElegida(x.id)}
          >
            {x.nombre}
          </Tecla>
        ))}
      </div>

      <label className="pq-calc-campo" htmlFor="pq-euros">
        <span>Euros que comprarías</span>
        <input id="pq-euros" inputMode="decimal" autoComplete="off" value={euros} onChange={(e) => setEuros(e.target.value)} />
      </label>

      <div className="pq-calc-resultados gbc-pasteles" aria-live="polite">
        <div className="es-principal">
          <span>De un día de mercado</span>
          <strong>{pct(parte)}</strong>
          <small>de los {miles(m.volumen)} $ negociados en 24 horas</small>
        </div>
        <div>
          <span>Horas de mercado</span>
          <strong>{horas >= 24 ? `${miles(horas / 24)} días` : `${horas.toLocaleString("es-ES", { maximumFractionDigits: 1 })} h`}</strong>
          <small>lo que tarda en negociarse tu compra</small>
        </div>
        <div>
          <span>Lo mismo en Bitcoin</span>
          <strong>{pct(parteBtc)}</strong>
          <small>de un día de mercado de Bitcoin</small>
        </div>
      </div>

      <p className="pq-calc-nota">{veredicto}</p>
    </div>
  );
}
