"use client";

import { useState } from "react";
import BotonGuia from "@/components/guias/BotonGuia";

/**
 * «Vende tus BDX»: lo que se cobra al vender de una vez contra las órdenes de
 * compra que había el 27-12-2026 a las 18:25 (hora de Madrid) en los tres
 * mercados de Beldex con más volumen: KuCoin (USDT y BTC) y BingX.
 *
 * Cada fila es [precio en dólares, BDX que alguien quería comprar a ese precio],
 * de la oferta más alta a la más baja, agrupadas a cuatro decimales y hasta la
 * mitad del precio. Del mercado de KuCoin en USDT solo son públicos los cien
 * primeros niveles. Un dólar digital (USDT) a 0,9343 €, de Kraken.
 * Al revisar la guía se cambian aquí y en la tabla de la página.
 */
const ORDENES: [number, number][] = [
  [0.0661, 4737], [0.066, 2694], [0.0659, 239], [0.0658, 16_074], [0.0656, 5782], [0.0655, 174_893],
  [0.0654, 5296], [0.0653, 13_750], [0.0652, 244], [0.0651, 53_710], [0.065, 10_126], [0.0649, 47_722],
  [0.0648, 28_604], [0.0647, 8938], [0.0646, 540], [0.0645, 4292], [0.0644, 20_210], [0.0643, 102],
  [0.0641, 540], [0.064, 37_934], [0.0639, 4151], [0.0638, 1708], [0.0637, 6261], [0.0636, 89_037],
  [0.0635, 1461], [0.0634, 2138], [0.0633, 349], [0.0632, 874], [0.063, 2121], [0.0629, 330],
  [0.0628, 312], [0.0627, 2958], [0.0625, 2496], [0.0624, 316], [0.0623, 27], [0.0622, 1554],
  [0.0621, 102], [0.0619, 13_348], [0.0616, 149], [0.0615, 3028], [0.0613, 102], [0.0612, 10_874],
  [0.061, 33], [0.0609, 34_007], [0.0607, 6597], [0.0606, 102], [0.0605, 51], [0.0603, 1618],
  [0.06, 2220], [0.0599, 1940], [0.0598, 3655], [0.0595, 1620], [0.0594, 51], [0.0591, 129],
  [0.059, 1017], [0.0587, 662], [0.0586, 1913], [0.0584, 1904], [0.0583, 51], [0.058, 862],
  [0.0577, 6912], [0.0576, 102], [0.0575, 1734], [0.0573, 1992], [0.0572, 51], [0.057, 5482],
  [0.0569, 102], [0.0568, 124], [0.0567, 15_067], [0.0566, 1759], [0.0562, 102], [0.0561, 51],
  [0.056, 3067], [0.0559, 27], [0.0555, 1801], [0.055, 909], [0.0548, 2161], [0.0547, 1837],
  [0.0546, 101], [0.0541, 5816], [0.054, 944], [0.0535, 2251], [0.053, 943], [0.0528, 1920],
  [0.0526, 139], [0.052, 962], [0.0513, 7368], [0.051, 6524], [0.05, 1000], [0.0491, 2105],
  [0.049, 4883], [0.048, 1042], [0.0472, 2209], [0.047, 5283], [0.046, 1087], [0.0456, 1479],
  [0.045, 5720], [0.044, 1136], [0.0437, 3797], [0.043, 5034], [0.041, 5501], [0.0407, 4284],
  [0.0376, 4849], [0.0346, 5513],
];
const USDT_EUR = 0.9343;
const PRECIO = ORDENES[0][0];
const TOPE = 9_939_718_245;

const EJEMPLOS = [
  { bdx: 10_000, rotulo: "10.000, un masternode" },
  { bdx: 100_000, rotulo: "100.000" },
  { bdx: 700_000, rotulo: "700.000" },
  { bdx: 5_000_000, rotulo: "5 millones" },
];

const num = (n: number, dec: number) =>
  n.toLocaleString("es-ES", { minimumFractionDigits: dec, maximumFractionDigits: dec, useGrouping: "always" });

/** BDX escritos a mano: el punto separa miles y la coma, decimales. */
function leer(texto: string): number {
  const n = Number(texto.trim().replace(/\./g, "").replace(",", "."));
  return Number.isFinite(n) && n > 0 ? Math.min(n, TOPE) : 0;
}

function vender(cantidad: number) {
  let quedan = cantidad;
  let dolares = 0;
  let ultimo = PRECIO;
  for (const [precio, bdx] of ORDENES) {
    if (quedan <= 0) break;
    const parte = Math.min(bdx, quedan);
    dolares += parte * precio;
    quedan -= parte;
    ultimo = precio;
  }
  return { cobras: dolares * USDT_EUR, quedan, cae: (1 - ultimo / PRECIO) * 100 };
}

export default function GuideBeldexVenta() {
  const [texto, setTexto] = useState("700.000");

  const bdx = leer(texto);
  const pantalla = bdx * PRECIO * USDT_EUR;
  const { cobras, quedan, cae } = vender(bdx);
  const agotado = quedan > 0;

  return (
    <div className="bdx-calc">
      <p className="bdx-calc-ayuda">Elige cuántos BDX vendes de una sola vez</p>

      <div className="bdx-calc-ejemplos" role="group" aria-label="Cantidades de ejemplo">
        {EJEMPLOS.map((e) => (
          <BotonGuia key={e.bdx} tipo="opcion" aria-pressed={bdx === e.bdx} onClick={() => setTexto(num(e.bdx, 0))}>
            {e.rotulo}
          </BotonGuia>
        ))}
      </div>

      <label htmlFor="bdx-cantidad" className="bdx-campo">
        <span>O escribe la cantidad de BDX</span>
        <input id="bdx-cantidad" inputMode="decimal" autoComplete="off" value={texto} onChange={(e) => setTexto(e.target.value)} />
        <small>1.000 BDX son unos 62 euros</small>
      </label>

      <div className="bdx-calc-resultados" aria-live="polite">
        <div className="es-pantalla">
          <span>Lo que dice la pantalla</span>
          <strong>{num(pantalla, 0)} €</strong>
          <small>Cantidad por precio, sin vender nada</small>
        </div>
        <div className="es-cobro">
          <span>Lo que cobras de verdad</span>
          <strong>{num(cobras, 0)} €</strong>
          <small>{agotado ? "Y se acaban las órdenes de compra" : "Antes de la comisión de la plataforma"}</small>
        </div>
        <div className="es-caida">
          <span>{agotado ? "BDX sin comprador" : "El precio, tras tu venta"}</span>
          <strong>{agotado ? num(quedan, 0) : `${cae > 0 ? "−" : ""}${num(cae, 1)} %`}</strong>
          <small>{agotado ? "Nadie los pedía ni a mitad de precio" : "Hasta que lleguen compradores nuevos"}</small>
        </div>
      </div>

      <p className="bdx-calc-nota">
        Órdenes de compra del domingo 27 de diciembre de 2026, a las 18:25, en KuCoin y BingX. Es una foto: cambian cada
        segundo. Quien vende mucho reparte la venta en días.
      </p>
    </div>
  );
}
