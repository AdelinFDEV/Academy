"use client";

import { useState } from "react";

/**
 * Cuánto respalda la tesorería de Mantle a cada MNT, con y sin su propia
 * moneda. Las cuentas son las del texto de la guía:
 *
 *   con su moneda  = (MNT de la tesorería × precio + lo demás) / MNT en circulación
 *   sin su moneda  = lo demás / MNT en circulación
 *   entre todos    = lo demás / todos los MNT que existen
 *
 * Datos de salida, del 27-12-2026: 3.057,1 millones de MNT (Treasury Monitor),
 * 445,85 millones de dólares en otras cosas (panel de mantle.xyz), 3.312
 * millones en circulación (CoinGecko) y 6.219,3 en total (contrato). El precio
 * es el que usa el panel. Todo en dólares. No consulta nada en la red.
 */
const MNT_TESORERIA = 3057.1;
const LO_DEMAS = 445.85;
const CIRCULAN = 3312;
const EXISTEN = 6219.3;

const num = (n: number, dec = 0) =>
  n.toLocaleString("es-ES", { minimumFractionDigits: dec, maximumFractionDigits: dec, useGrouping: "always" });

/** «1.000» → 1000: el punto separa miles. */
const leerCantidad = (txt: string) =>
  Math.min(Math.max(Number(txt.replace(/\./g, "").replace(",", ".")) || 0, 0), 1_000_000_000);

/** «0,192» o «0.192» → 0,192: en un precio, el punto también es decimal. */
const leerPrecio = (txt: string) => Math.min(Math.max(Number(txt.replace(",", ".")) || 0, 0), 1000);

export default function GuideMantleTesoreria() {
  const [cantidad, setCantidad] = useState("1.000");
  const [precio, setPrecio] = useState("0,192");
  const [cambio, setCambio] = useState(0);

  const c = leerCantidad(cantidad);
  const p = leerPrecio(precio);
  const demas = LO_DEMAS * (1 + cambio / 100);

  const con = (MNT_TESORERIA * p + demas) / CIRCULAN;
  const sin = demas / CIRCULAN;
  const todos = demas / EXISTEN;
  const parte = (v: number) => (p > 0 ? `${num((v / p) * 100)} % de su precio` : "Pon un precio para comparar");

  return (
    <div className="mnt-calc">
      <p className="mnt-calc-ayuda">Cambia el precio de MNT y mira qué casilla se mueve. La que se queda quieta es la que no depende de su propia moneda.</p>

      <div className="mnt-calc-campos">
        <label className="mnt-campo" htmlFor="mnt-cantidad">
          <span>Cuántos MNT tienes</span>
          <input id="mnt-cantidad" inputMode="decimal" autoComplete="off" value={cantidad} onChange={(e) => setCantidad(e.target.value)} />
          <small>Al precio que pongas, valen {num(c * p, 2)} $</small>
        </label>
        <label className="mnt-campo" htmlFor="mnt-precio">
          <span>Precio de MNT, en dólares</span>
          <input id="mnt-precio" inputMode="decimal" autoComplete="off" value={precio} onChange={(e) => setPrecio(e.target.value)} />
          <small>El del panel el 27 de diciembre de 2026: 0,192 $</small>
        </label>
        <label className="mnt-campo" htmlFor="mnt-cambio">
          <span>Si el ether, el bitcoin y los dólares de la caja cambian un {cambio} %</span>
          <input id="mnt-cambio" type="range" min={-80} max={100} step={5} value={cambio} onChange={(e) => setCambio(Number(e.target.value))} />
        </label>
      </div>

      <div className="mnt-calc-resultados" aria-live="polite">
        <div className="es-cero">
          <span>Contando su propia moneda</span>
          <strong>{num(c * con, 2)} $</strong>
          <small>{num(con, 3)} $ por MNT: el {parte(con)}</small>
        </div>
        <div className="es-principal">
          <span>Sin contar su propia moneda</span>
          <strong>{num(c * sin, 2)} $</strong>
          <small>{num(sin, 3)} $ por MNT: el {parte(sin)}</small>
        </div>
        <div>
          <span>Lo mismo, entre todos los MNT que existen</span>
          <strong>{num(c * todos, 2)} $</strong>
          <small>{num(todos, 3)} $ por MNT: el {parte(todos)}</small>
        </div>
      </div>

      <p className="mnt-calc-nota">
        Es una comparación, no un derecho: nadie puede cambiar sus MNT por una parte de la tesorería. No predice el precio.
      </p>
    </div>
  );
}
