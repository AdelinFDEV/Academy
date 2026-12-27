"use client";

import { useState } from "react";
import BotonGuia from "@/components/guias/BotonGuia";

/**
 * Simulador de la dilución de ONDO: qué le pasa a cada ONDO cuando se liberan
 * los que están bloqueados y la capitalización no se mueve.
 *
 *   valor de cada ONDO = precio × (en circulación hoy / en circulación después)
 *
 * Los dos recuentos (27-12-2026; informes/guia-ondo-hoja-de-datos.md):
 *  · «rastreadores»: CoinGecko, 4.869,33 M hoy, y 1.710,2 M por escalón.
 *  · «calendario»: el gráfico oficial de FIP-08 (2024), 1.939,6 M por escalón.
 * El 18-01-2027 pasa el primer escalón: hay que adelantar «hoy» y el precio.
 */
const RECUENTOS = {
  rastreadores: { hoy: 4869.33, 2027: 6579.55, 2028: 8289.78, 2029: 10_000 },
  calendario: { hoy: 5328.72, 2027: 7268.33, 2028: 9207.95, 2029: 10_000 },
} as const;

type Recuento = keyof typeof RECUENTOS;
type Anio = 2027 | 2028 | 2029;
const ANIOS: Anio[] = [2027, 2028, 2029];

const num = (n: number, dec: number) =>
  n.toLocaleString("es-ES", { minimumFractionDigits: dec, maximumFractionDigits: dec, useGrouping: "always" });

function leer(texto: string, max: number): number {
  const limpio = texto.trim();
  const n = Number(limpio.includes(",") ? limpio.replace(/\./g, "").replace(",", ".") : limpio);
  return Number.isFinite(n) && n > 0 ? Math.min(n, max) : 0;
}

export default function GuideOndoDilucion() {
  const [cantidad, setCantidad] = useState("1000");
  const [precio, setPrecio] = useState("0,142");
  const [anio, setAnio] = useState<Anio>(2027);
  const [recuento, setRecuento] = useState<Recuento>("rastreadores");

  const r = RECUENTOS[recuento];
  const tengo = leer(cantidad, 100_000_000);
  const p = leer(precio, 1000);
  const parte = r.hoy / r[anio];
  const ahora = tengo * p;
  const despues = ahora * parte;

  return (
    <div className="ondo-calc">
      <p className="ondo-calc-ayuda">Elige hasta qué enero quieres mirar</p>
      <div className="ondo-calc-modos" role="group" aria-label="Hasta qué enero">
        {ANIOS.map((a) => (
          <BotonGuia key={a} tipo="opcion" aria-pressed={anio === a} onClick={() => setAnio(a)}>
            Enero de {a}
          </BotonGuia>
        ))}
      </div>

      <div className="ondo-calc-campos">
        <label htmlFor="ondo-cantidad" className="ondo-campo">
          <span>ONDO que tienes</span>
          <input id="ondo-cantidad" inputMode="decimal" autoComplete="off" value={cantidad} onChange={(e) => setCantidad(e.target.value)} />
          <small>Con el precio de hoy, {num(ahora, 2)} €</small>
        </label>
        <label htmlFor="ondo-precio" className="ondo-campo">
          <span>Precio de ONDO, en euros</span>
          <input id="ondo-precio" inputMode="decimal" autoComplete="off" value={precio} onChange={(e) => setPrecio(e.target.value)} />
          <small>0,142 € el 27 de diciembre de 2026</small>
        </label>
        <label htmlFor="ondo-recuento" className="ondo-campo">
          <span>Qué recuento usas</span>
          <select id="ondo-recuento" value={recuento} onChange={(e) => setRecuento(e.target.value as Recuento)}>
            <option value="rastreadores">CoinGecko: 1.710 M al año</option>
            <option value="calendario">Plan de 2024: 1.940 M al año</option>
          </select>
          <small>Hoy circulan {num(r.hoy, 0)} M según este recuento</small>
        </label>
      </div>

      <div className="ondo-calc-resultados" aria-live="polite">
        <div className="es-principal">
          <span>Tus ONDO valdrían</span>
          <strong>{num(despues, 2)} €</strong>
          <small>Si la capitalización total no se mueve</small>
        </div>
        <div className="es-baja">
          <span>Cada ONDO pierde</span>
          <strong>{num((1 - parte) * 100, 1)} %</strong>
          <small>Quedaría en {num(p * parte, 3)} €</small>
        </div>
        <div>
          <span>Para que no baje</span>
          <strong>+{num((1 / parte - 1) * 100, 1)} %</strong>
          <small>Lo que tendría que crecer la capitalización</small>
        </div>
      </div>

      <p className="ondo-calc-nota">
        Es una cuenta, no un pronóstico. Liberar no es vender: quien recibe los tokens puede guardarlos, y el mercado
        puede haberlo descontado antes. En enero de {anio} circularían {num(r[anio], 0)} millones de ONDO.
      </p>
    </div>
  );
}
