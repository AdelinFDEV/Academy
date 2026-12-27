"use client";

import { useState } from "react";
import BotonGuia from "@/components/guias/BotonGuia";

/**
 * «Tu trozo de la tarta»: cuánto crecen los PEARL con el tiempo y qué le pasa a
 * tu parte si no compras más.
 *
 *   creados(bloque) = 2.100 M × bloque / (bloque + 650.226)
 *
 * Es la fórmula de emisión del código de Pearl. Bloque 162.779 y precio de
 * CoinGecko, 27-12-2026; un bloque cada 194 segundos, el ritmo objetivo. Al
 * revisar la guía se cambian aquí y en la tabla de la página.
 */
const MAXIMO = 2_100_000_000;
const MITAD = 650_226;
const BLOQUE_HOY = 162_779;
const BLOQUES_DIA = 86_400 / 194;
const PRECIO = 1.29;

const PLAZOS = [
  { dias: 182.5, rotulo: "6 meses" },
  { dias: 365, rotulo: "1 año" },
  { dias: 730, rotulo: "2 años" },
  { dias: 1_461, rotulo: "4 años" },
];

const creados = (bloque: number) => (MAXIMO * bloque) / (bloque + MITAD);

const num = (n: number, dec: number) =>
  n.toLocaleString("es-ES", { minimumFractionDigits: dec, maximumFractionDigits: dec, useGrouping: "always" });

/** Euros escritos a mano: el punto separa miles y la coma, decimales. */
function leer(texto: string): number {
  const n = Number(texto.trim().replace(/\./g, "").replace(",", "."));
  return Number.isFinite(n) && n > 0 ? Math.min(n, 100_000_000) : 0;
}

export default function GuidePearlDilucion() {
  const [euros, setEuros] = useState("1.000");
  const [dias, setDias] = useState(365);

  const puesto = leer(euros);
  const hoy = creados(BLOQUE_HOY);
  const despues = creados(BLOQUE_HOY + dias * BLOQUES_DIA);
  const nuevos = despues - hoy;
  const queda = hoy / despues;

  return (
    <div className="prl-calc">
      <p className="prl-calc-ayuda">Elige cuánto tiempo guardas tus PEARL</p>

      <div className="prl-calc-ejemplos" role="group" aria-label="Tiempo que los guardas">
        {PLAZOS.map((p) => (
          <BotonGuia key={p.dias} tipo="opcion" aria-pressed={dias === p.dias} onClick={() => setDias(p.dias)}>
            {p.rotulo}
          </BotonGuia>
        ))}
      </div>

      <label htmlFor="prl-euros" className="prl-campo">
        <span>Euros que tienes en PEARL</span>
        <input id="prl-euros" inputMode="decimal" autoComplete="off" value={euros} onChange={(e) => setEuros(e.target.value)} />
        <small>A 1,29 euros, son {num(puesto / PRECIO, 0)} PEARL</small>
      </label>

      <div className="prl-calc-resultados" aria-live="polite">
        <div className="es-nuevas">
          <span>PEARL nuevos hasta entonces</span>
          <strong>{num(nuevos / 1e6, 0)} millones</strong>
          <small>Un {num((nuevos / hoy) * 100, 0)} % más de los que hay hoy</small>
        </div>
        <div className="es-parte">
          <span>Si la red vale lo mismo</span>
          <strong>{num(puesto * queda, 0)} €</strong>
          <small>Cada PEARL quedaría en {num(PRECIO * queda, 2)} €</small>
        </div>
        <div className="es-valor">
          <span>Para no perder valor</span>
          <strong>+{num((1 / queda - 1) * 100, 0)} %</strong>
          <small>Es lo que tendría que subir el valor de toda la red</small>
        </div>
      </div>

      <p className="prl-calc-nota">
        No es un pronóstico: es una división. Supone un bloque cada 194 segundos y que las reglas de emisión no cambian. El
        precio puede hacer cualquier otra cosa.
      </p>
    </div>
  );
}
