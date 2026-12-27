"use client";

import { useState } from "react";
import BotonGuia from "@/components/guias/BotonGuia";

/**
 * «Haz la cuenta»: lo que se diluye tu parte y lo que tendría que valer todo
 * Dogecoin para llegar a un precio. Es aritmética, no una previsión.
 *
 *   oferta(años) = oferta de hoy + años × emisión anual
 *   tu parte     = tus DOGE / oferta(años)
 *   valor total  = precio × oferta(años)
 *
 * Leído el 27-12-2026: oferta en dogechain.com (bloque 6.516.017); emisión, la
 * del ritmo real del último año (un bloque cada 63,4 s, 4.980 M al año);
 * capitalizaciones de CoinGecko, en euros. Al revisar la guía se cambian aquí.
 */
const OFERTA = 157_332_672_858;
const EMISION_ANUAL = 4_980_000_000;
const CAP_DOGE = 7_103_000_000;
const CAP_BTC = 933_914_000_000;

const PLAZOS = [
  { anios: 0, rotulo: "Hoy" },
  { anios: 1, rotulo: "1 año" },
  { anios: 5, rotulo: "5 años" },
  { anios: 10, rotulo: "10 años" },
  { anios: 20, rotulo: "20 años" },
];

const num = (n: number, dec: number) =>
  n.toLocaleString("es-ES", { minimumFractionDigits: dec, maximumFractionDigits: dec, useGrouping: "always" });

function leer(texto: string, tope: number): number {
  const limpio = texto.trim();
  const n = Number(limpio.includes(",") ? limpio.replace(/\./g, "").replace(",", ".") : limpio);
  return Number.isFinite(n) && n > 0 ? Math.min(n, tope) : 0;
}

export default function GuideDogecoinCuenta() {
  const [doge, setDoge] = useState("10000");
  const [precio, setPrecio] = useState("1");
  const [anios, setAnios] = useState(10);

  const cantidad = leer(doge, OFERTA);
  const objetivo = leer(precio, 1000);
  const oferta = OFERTA + EMISION_ANUAL * anios;
  const quedaParte = (OFERTA / oferta) * 100;
  const valorTotal = objetivo * oferta;
  const veces = valorTotal / CAP_DOGE;
  const deBitcoin = (valorTotal / CAP_BTC) * 100;

  return (
    <div className="doge-calc">
      <p className="doge-calc-ayuda">Pon tus DOGE, un precio cualquiera y el plazo</p>

      <div className="doge-calc-plazos" role="group" aria-label="Dentro de cuánto tiempo">
        {PLAZOS.map((p) => (
          <BotonGuia key={p.anios} tipo="opcion" aria-pressed={anios === p.anios} onClick={() => setAnios(p.anios)}>
            {p.rotulo}
          </BotonGuia>
        ))}
      </div>

      <div className="doge-calc-campos">
        <label htmlFor="doge-cantidad" className="doge-campo">
          <span>DOGE que tienes</span>
          <input id="doge-cantidad" inputMode="decimal" autoComplete="off" value={doge} onChange={(e) => setDoge(e.target.value)} />
          <small>Suponemos que ni compras ni vendes</small>
        </label>
        <label htmlFor="doge-precio" className="doge-campo">
          <span>Precio que quieres probar, en euros</span>
          <input id="doge-precio" inputMode="decimal" autoComplete="off" value={precio} onChange={(e) => setPrecio(e.target.value)} />
          <small>0,045 € el 27 de diciembre de 2026</small>
        </label>
      </div>

      <div className="doge-calc-resultados" aria-live="polite">
        <div className="es-principal">
          <span>Todo Dogecoin tendría que valer</span>
          <strong>{num(valorTotal / 1e6, 0)} M€</strong>
          <small>{num(veces, veces < 10 ? 1 : 0)} veces lo de hoy, y el {num(deBitcoin, deBitcoin < 10 ? 1 : 0)} % de lo que vale Bitcoin hoy</small>
        </div>
        <div className="es-parte">
          <span>De tu parte de hoy te queda</span>
          <strong>{num(quedaParte, 1)} %</strong>
          <small>Habría {num(oferta / 1e6, 0)} millones de DOGE</small>
        </div>
        <div className="es-valor">
          <span>Tus DOGE, a ese precio</span>
          <strong>{num(cantidad * objetivo, 2)} €</strong>
          <small>Es una multiplicación, no una previsión</small>
        </div>
      </div>

      <p className="doge-calc-nota">
        Con la oferta del 27 de diciembre de 2026 y el ritmo real del último año: 4.980 millones de DOGE nuevos cada
        año. M€ son millones de euros.
      </p>
    </div>
  );
}
