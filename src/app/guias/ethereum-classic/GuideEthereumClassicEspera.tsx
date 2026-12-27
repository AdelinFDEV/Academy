"use client";

import { useState } from "react";
import BotonGuia from "@/components/guias/BotonGuia";

/**
 * Cuánto protege cada espera: compara lo que vale un depósito de ETC con lo que
 * costaría, en teoría, rehacer los bloques que lo cubren.
 *
 *   coste = confirmaciones × recompensa por bloque × precio
 *
 * Se apoya en que nadie mina mucho tiempo gastando más de lo que cobra. No
 * cuenta comisiones ni bloques tío, ni si hay máquinas para alquilar.
 *
 * Datos del 27-12-2026. Al revisar la guía se vuelven a leer:
 *   · 13,45 s por bloque: cadena de ETC, 20-27 de diciembre.
 *   · Recompensa: 1,6384 ETC hasta el bloque 30.000.000; después, 1,31072.
 *   · Confirmaciones: Kraken y Bitvavo, 2.880; Coinbase, 3.000; Binance, 70.
 */
const SEGUNDOS_POR_BLOQUE = 13.45;

const ESPERAS = [
  { id: "kraken", nombre: "Kraken o Bitvavo", bloques: 2880 },
  { id: "coinbase", nombre: "Coinbase", bloques: 3000 },
  { id: "binance", nombre: "Binance", bloques: 70 },
] as const;

const ETAPAS = [
  { id: "ahora", nombre: "Recompensa de hoy", etc: 1.6384 },
  { id: "2028", nombre: "Tras la bajada de 2028", etc: 1.31072 },
] as const;

const num = (n: number, dec: number) =>
  n.toLocaleString("es-ES", { minimumFractionDigits: 0, maximumFractionDigits: dec, useGrouping: "always" });

function leer(texto: string, tope: number): number {
  const limpio = texto.trim();
  const n = Number(limpio.includes(",") ? limpio.replace(/\./g, "").replace(",", ".") : limpio);
  return Number.isFinite(n) && n > 0 ? Math.min(n, tope) : 0;
}

export default function GuideEthereumClassicEspera() {
  const [espera, setEspera] = useState<(typeof ESPERAS)[number]["id"]>("kraken");
  const [etapa, setEtapa] = useState<(typeof ETAPAS)[number]["id"]>("ahora");
  const [cantidad, setCantidad] = useState("1000");
  const [precio, setPrecio] = useState("4,58");

  const { bloques } = ESPERAS.find((e) => e.id === espera) ?? ESPERAS[0];
  const { etc } = ETAPAS.find((e) => e.id === etapa) ?? ETAPAS[0];
  const euros = leer(precio, 100_000);
  const monedas = leer(cantidad, 200_000_000);

  const deposito = monedas * euros;
  const coste = bloques * etc * euros;
  const minutos = (bloques * SEGUNDOS_POR_BLOQUE) / 60;
  const limite = bloques * etc;
  const cubre = coste >= deposito;

  return (
    <div className="etc-calc">
      <p className="etc-calc-ayuda">Elige dónde depositas, cuánto y a qué precio</p>

      <div className="etc-calc-modos" role="group" aria-label="Exchange que recibe el depósito">
        {ESPERAS.map((e) => (
          <BotonGuia key={e.id} tipo="opcion" aria-pressed={espera === e.id} onClick={() => setEspera(e.id)}>
            {e.nombre}: {num(e.bloques, 0)}
          </BotonGuia>
        ))}
      </div>
      <div className="etc-calc-modos" role="group" aria-label="Recompensa por bloque">
        {ETAPAS.map((e) => (
          <BotonGuia key={e.id} tipo="opcion" aria-pressed={etapa === e.id} onClick={() => setEtapa(e.id)}>
            {e.nombre}
          </BotonGuia>
        ))}
      </div>

      <div className="etc-calc-campos">
        <label htmlFor="etc-cantidad" className="etc-campo">
          <span>ETC que depositas</span>
          <input id="etc-cantidad" inputMode="decimal" autoComplete="off" value={cantidad} onChange={(e) => setCantidad(e.target.value)} />
          <small>En agosto de 2020 se atacó con depósitos de cientos de miles</small>
        </label>
        <label htmlFor="etc-precio" className="etc-campo">
          <span>Precio de ETC, en euros</span>
          <input id="etc-precio" inputMode="decimal" autoComplete="off" value={precio} onChange={(e) => setPrecio(e.target.value)} />
          <small>4,58 € el 27 de diciembre de 2026</small>
        </label>
      </div>

      <div className="etc-calc-resultados" aria-live="polite">
        <div>
          <span>Tu depósito</span>
          <strong>{num(deposito, 0)} €</strong>
          <small>{num(monedas, 2)} ETC</small>
        </div>
        <div>
          <span>Esperas</span>
          <strong>{minutos >= 60 ? `${num(minutos / 60, 1)} horas` : `${num(minutos, 0)} minutos`}</strong>
          <small>{num(bloques, 0)} bloques de 13,45 segundos</small>
        </div>
        <div className="es-principal">
          <span>Rehacer esos bloques costaría</span>
          <strong>{num(coste, 0)} €</strong>
          <small>En teoría: {num(limite, 0)} ETC en recompensas</small>
        </div>
      </div>

      {deposito > 0 ? (
        <p className={`etc-calc-aviso${cubre ? "" : " es-corto"}`} aria-live="polite">
          {cubre
            ? "Sobre el papel, deshacer este depósito cuesta más de lo que vale."
            : "Sobre el papel, este depósito vale más de lo que cuesta deshacerlo: con esa espera, el riesgo lo corre el exchange."}
        </p>
      ) : null}

      <p className="etc-calc-nota">
        Es una cuenta teórica: bloques por recompensa y por precio. Supone que un minero no gasta más de lo que cobra. No
        tiene en cuenta que casi no hay máquinas para alquilar, y tampoco que el atacante cobraría parte de esas
        recompensas si ganase.
      </p>
    </div>
  );
}
