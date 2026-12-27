"use client";

import { useState } from "react";
import BotonGuia from "@/components/guias/BotonGuia";

/**
 * «Si hubieras comprado en el peor día»: mete unos euros, resta la comisión de
 * compra y les aplica una de las cinco grandes caídas de bitcoin.
 *
 * Caídas y fechas: precio diario en dólares de Coin Metrics, leído el
 * 27-12-2026 (del máximo al mínimo de cierre, y día en que se volvió al
 * máximo). Se aplican como porcentaje: no cuentan el cambio euro-dólar. Al
 * revisar la guía se vuelve a leer la última, que sigue abierta, y PRECIO.
 */
const PRECIO = 45_870; // euros por bitcoin, CoinGecko, 27-12-2026

const CAIDAS = [
  { ano: "2011", caida: 0.927, hastaMinimo: 163, vuelta: 622 },
  { ano: "2013", caida: 0.845, hastaMinimo: 406, vuelta: 1177 },
  { ano: "2017", caida: 0.838, hastaMinimo: 364, vuelta: 1080 },
  { ano: "2021", caida: 0.767, hastaMinimo: 366, vuelta: 847 },
  { ano: "2025", caida: 0.657, hastaMinimo: 425, vuelta: null },
] as const;

const num = (n: number, dec: number) =>
  n.toLocaleString("es-ES", { minimumFractionDigits: dec, maximumFractionDigits: dec, useGrouping: "always" });

function leer(texto: string, tope: number): number {
  const limpio = texto.trim();
  const n = Number(limpio.includes(",") ? limpio.replace(/\./g, "").replace(",", ".") : limpio);
  return Number.isFinite(n) && n > 0 ? Math.min(n, tope) : 0;
}

const enMeses = (dias: number) => {
  const meses = Math.round(dias / 30.44);
  const a = Math.floor(meses / 12);
  const m = meses % 12;
  const partes = [a > 0 && `${a} ${a === 1 ? "año" : "años"}`, m > 0 && `${m} ${m === 1 ? "mes" : "meses"}`].filter(Boolean);
  return partes.join(" y ");
};

export default function GuideBitcoinCaidas() {
  const [euros, setEuros] = useState("500");
  const [comision, setComision] = useState(1);
  const [i, setI] = useState(2);

  const c = CAIDAS[i];
  const dentro = leer(euros, 1_000_000) * (1 - comision / 100);
  const satoshis = Math.floor((dentro / PRECIO) * 100_000_000);
  const minimo = dentro * (1 - c.caida);
  const subida = (1 / (1 - c.caida) - 1) * 100;

  return (
    <div className="btc-calc">
      <p className="btc-calc-ayuda">Elige una caída que ya ocurrió y mira qué habría pasado con tu dinero</p>

      <div className="btc-calc-modos" role="group" aria-label="Qué caída se repite">
        {CAIDAS.map((x, k) => (
          <BotonGuia key={x.ano} tipo="opcion" aria-pressed={k === i} onClick={() => setI(k)}>
            La de {x.ano}
          </BotonGuia>
        ))}
      </div>

      <div className="btc-calc-campos">
        <label htmlFor="btc-euros" className="btc-campo">
          <span>Euros que pones</span>
          <input id="btc-euros" inputMode="decimal" autoComplete="off" value={euros} onChange={(e) => setEuros(e.target.value)} />
          <small>Hoy serían {num(satoshis, 0)} satoshis</small>
        </label>
        <label htmlFor="btc-comision" className="btc-campo">
          <span>Comisión al comprar: {num(comision, 1)} %</span>
          <input id="btc-comision" type="range" min={0} max={4} step={0.1} value={comision} onChange={(e) => setComision(Number(e.target.value))} />
          <small>Mírala en tu plataforma antes de pulsar: cambia mucho de una a otra</small>
        </label>
      </div>

      <div className="btc-calc-resultados" aria-live="polite">
        <div className="es-caida">
          <span>En el peor momento</span>
          <strong>{num(minimo, 2)} €</strong>
          <small>Una caída del {num(c.caida * 100, 1)} %, en {enMeses(c.hastaMinimo)}</small>
        </div>
        <div className="es-subida">
          <span>Para recuperarte</span>
          <strong>+{num(subida, 0)} %</strong>
          <small>Lo que tendría que subir desde ahí</small>
        </div>
        <div className="es-espera">
          <span>Lo que se tardó</span>
          <strong>{c.vuelta === null ? "Sin recuperar" : enMeses(c.vuelta)}</strong>
          <small>{c.vuelta === null ? "Sigue por debajo del máximo del 6 de octubre de 2025" : "Desde el máximo hasta volver a él"}</small>
        </div>
      </div>

      <p className="btc-calc-nota">
        Precio diario en dólares de Coin Metrics, del máximo al mínimo de cada caída. No cuenta el cambio entre euro y
        dólar. Que las otras cuatro se recuperaran no quiere decir que esta, o la siguiente, lo haga.
      </p>
    </div>
  );
}
