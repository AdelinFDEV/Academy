"use client";

import { useState } from "react";
import BotonGuia from "@/components/guias/BotonGuia";

/**
 * «Haz la cuenta»: lo que tendría que valer todo SHIB para llegar a un precio,
 * y cuánto habría que quemar para llegar sin que entre dinero nuevo. Es
 * aritmética, no una previsión.
 *
 *   valor total = precio × SHIB en circulación
 *   quema       = SHIB en circulación × (1 − valor de hoy / valor total)
 *   años        = quema / lo quemado en los últimos doce meses
 *
 * Leído el 27-12-2026: oferta y capitalizaciones, CoinGecko en euros; ritmo de
 * quema, lectura propia del contrato (del 27-12-2025 al 27-12-2026). Al revisar
 * la guía se cambian aquí.
 */
const OFERTA = 589_237_529_636_723;
const CAP_SHIB = 1_754_000_000;
const CAP_BTC = 933_914_000_000;
const QUEMA_ANUAL = 5_278_000_000;

const PRECIOS = [
  { valor: "0,01", rotulo: "1 céntimo" },
  { valor: "0,001", rotulo: "0,1 céntimos" },
  { valor: "0,00007424", rotulo: "El récord de 2021" },
  { valor: "0,00001205", rotulo: "Valer como Dogecoin" },
];

const num = (n: number, dec: number) =>
  n.toLocaleString("es-ES", { minimumFractionDigits: dec, maximumFractionDigits: dec, useGrouping: "always" });

/** Admite «0,01», «0.01» y «1.000.000». */
function leer(texto: string, tope: number): number {
  let limpio = texto.trim();
  if (limpio.includes(",")) limpio = limpio.replace(/\./g, "").replace(",", ".");
  else if (/^[1-9]\d{0,2}(\.\d{3})+$/.test(limpio)) limpio = limpio.replace(/\./g, "");
  const n = Number(limpio);
  return Number.isFinite(n) && n > 0 ? Math.min(n, tope) : 0;
}

export default function GuideShibaInuCuenta() {
  const [shib, setShib] = useState("1.000.000");
  const [precio, setPrecio] = useState("0,01");

  const cantidad = leer(shib, OFERTA);
  const objetivo = leer(precio, 1);
  const valorTotal = objetivo * OFERTA;
  const veces = valorTotal / CAP_SHIB;
  const deBitcoin = valorTotal / CAP_BTC;
  const sube = veces > 1.01;
  const parteQuema = sube ? 1 - 1 / veces : 0;
  const anios = Math.round((OFERTA * parteQuema) / QUEMA_ANUAL / 100) * 100;

  return (
    <div className="shib-calc">
      <p className="shib-calc-ayuda">Elige un precio o escribe el tuyo</p>

      <div className="shib-calc-precios" role="group" aria-label="Precio que quieres probar">
        {PRECIOS.map((p) => (
          <BotonGuia key={p.valor} tipo="opcion" aria-pressed={precio === p.valor} onClick={() => setPrecio(p.valor)}>
            {p.rotulo}
          </BotonGuia>
        ))}
      </div>

      <div className="shib-calc-campos">
        <label htmlFor="shib-precio" className="shib-campo">
          <span>Precio de 1 SHIB, en euros</span>
          <input id="shib-precio" inputMode="decimal" autoComplete="off" value={precio} onChange={(e) => setPrecio(e.target.value)} />
          <small>0,00000298 € el 27 de diciembre de 2026</small>
        </label>
        <label htmlFor="shib-cantidad" className="shib-campo">
          <span>SHIB que tienes</span>
          <input id="shib-cantidad" inputMode="decimal" autoComplete="off" value={shib} onChange={(e) => setShib(e.target.value)} />
          <small>Un millón de SHIB cuesta unos 3 euros</small>
        </label>
      </div>

      <div className="shib-calc-resultados" aria-live="polite">
        <div className="es-principal">
          <span>Todo SHIB tendría que valer</span>
          <strong>{num(valorTotal / 1e6, 0)} M€</strong>
          <small>
            {num(veces, veces < 100 ? 1 : 0)} veces lo de hoy, y{" "}
            {deBitcoin >= 1 ? `${num(deBitcoin, 1)} veces Bitcoin` : `el ${num(deBitcoin * 100, 1)} % de Bitcoin`}
          </small>
        </div>
        <div className="es-parte">
          <span>O quemar, sin dinero nuevo</span>
          <strong>{num(parteQuema * 100, 2)} %</strong>
          <small>{sube ? `de los SHIB que hay: unos ${num(anios, 0)} años al ritmo de 2026` : "Ese precio no pasa del de hoy"}</small>
        </div>
        <div className="es-valor">
          <span>Tus SHIB, a ese precio</span>
          <strong>{num(cantidad * objetivo, 2)} €</strong>
          <small>Es una multiplicación, no una previsión</small>
        </div>
      </div>

      <p className="shib-calc-nota">
        Con los 589,24 billones de SHIB en circulación el 27 de diciembre de 2026 y los 5.278 millones quemados en los
        doce meses anteriores. M€ son millones de euros.
      </p>
    </div>
  );
}
