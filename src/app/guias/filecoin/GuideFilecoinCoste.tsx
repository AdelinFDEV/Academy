"use client";

import { useState } from "react";
import BotonGuia from "@/components/guias/BotonGuia";

/**
 * «Cuánto cuesta guardar tus archivos»: Filecoin (almacenamiento caliente, dos
 * copias), Fil One e iCloud+, en euros al mes.
 *
 *   Filecoin = TiB × 5 $ + 0,24 $ (0,12 $ por cada una de las dos copias)
 *   Fil One  = TB × 5,99 $, con un mínimo de 5,99 $
 *   iCloud+  = el plan más pequeño donde cabe todo
 *
 * Precios de docs.filecoin.io, filone.com y apple.com/es, leídos el 27-12-2026.
 * El cambio sale de CoinGecko (FIL en euros entre FIL en dólares, mismo día).
 * Filecoin cobra por TiB (2^40 bytes) y los demás por TB (10^12).
 * Al revisar la guía se cambian aquí y en la tabla de la página.
 */
const EUR_POR_USD = 0.9326;
const TIB = 2 ** 40;
const FILECOIN_TIB = 5;
const FILECOIN_FIJO = 0.24;
const FIL_ONE_TB = 5.99;
const TOPE_GB = 12_000;

const ICLOUD = [
  { gb: 5, nombre: "Gratis, hasta 5 GB", eur: 0 },
  { gb: 50, nombre: "Plan de 50 GB", eur: 0.99 },
  { gb: 200, nombre: "Plan de 200 GB", eur: 2.99 },
  { gb: 2_000, nombre: "Plan de 2 TB", eur: 9.99 },
  { gb: 6_000, nombre: "Plan de 6 TB", eur: 29.99 },
  { gb: 12_000, nombre: "Plan de 12 TB", eur: 59.99 },
];

const EJEMPLOS = [
  { gb: 50, rotulo: "50 GB" },
  { gb: 200, rotulo: "200 GB" },
  { gb: 1_000, rotulo: "1 TB" },
  { gb: 2_000, rotulo: "2 TB" },
];

const num = (n: number, dec: number) =>
  n.toLocaleString("es-ES", { minimumFractionDigits: dec, maximumFractionDigits: dec, useGrouping: "always" });

/** Gigas escritos a mano: el punto separa miles y la coma, decimales. */
function leer(texto: string): number {
  const n = Number(texto.trim().replace(/\./g, "").replace(",", "."));
  return Number.isFinite(n) && n > 0 ? Math.min(n, TOPE_GB) : 0;
}

export default function GuideFilecoinCoste() {
  const [texto, setTexto] = useState("200");

  const gb = leer(texto);
  const filecoin = gb > 0 ? (((gb * 1e9) / TIB) * FILECOIN_TIB + FILECOIN_FIJO) * EUR_POR_USD : 0;
  const filOne = gb > 0 ? Math.max(FIL_ONE_TB, (gb / 1_000) * FIL_ONE_TB) * EUR_POR_USD : 0;
  const plan = ICLOUD.find((p) => gb <= p.gb) ?? ICLOUD[ICLOUD.length - 1];

  return (
    <div className="fil-calc">
      <p className="fil-calc-ayuda">Elige cuánto quieres guardar y compara lo que pagarías cada mes</p>

      <div className="fil-calc-ejemplos" role="group" aria-label="Cantidades de ejemplo">
        {EJEMPLOS.map((e) => (
          <BotonGuia key={e.gb} tipo="opcion" aria-pressed={gb === e.gb} onClick={() => setTexto(num(e.gb, 0))}>
            {e.rotulo}
          </BotonGuia>
        ))}
      </div>

      <label htmlFor="fil-gigas" className="fil-campo">
        <span>O escribe la cantidad, en GB</span>
        <input id="fil-gigas" inputMode="decimal" autoComplete="off" value={texto} onChange={(e) => setTexto(e.target.value)} />
        <small>1.000 GB son 1 TB. Hasta 12.000 GB, el plan más grande de iCloud+</small>
      </label>

      <div className="fil-calc-resultados" aria-live="polite">
        <div className="es-filecoin">
          <span>Filecoin directo</span>
          <strong>{num(filecoin, 2)} €</strong>
          <small>Dos copias. Público si no lo cifras tú antes</small>
        </div>
        <div className="es-filone">
          <span>Fil One</span>
          <strong>{num(filOne, 2)} €</strong>
          <small>Privado, sobre Filecoin. Mínimo de 5,99 dólares</small>
        </div>
        <div className="es-icloud">
          <span>iCloud+</span>
          <strong>{num(plan.eur, 2)} €</strong>
          <small>{plan.nombre}. Copia sola las fotos del iPhone</small>
        </div>
      </div>

      <p className="fil-calc-nota">
        Precios del 27 de diciembre de 2026, con el dólar a 0,93 euros. En Filecoin no se cuentan las tasas sueltas de
        cada subida ni el depósito de 30 días. Los impuestos pueden ir aparte en los dos primeros.
      </p>
    </div>
  );
}
