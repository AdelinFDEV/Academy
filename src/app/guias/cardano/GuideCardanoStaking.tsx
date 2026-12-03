"use client";

import { useState } from "react";
import { Calculator } from "lucide-react";
import Practica from "@/components/guias/Practica";

/**
 * Calculadora de staking de la guía de Cardano. Hace la cuenta del texto:
 * ADA × rendimiento anual, repartido en las 73 épocas de cinco días que tiene
 * un año, y lo pasa a euros con el precio que escriba el lector.
 *
 * No consulta precios ni rendimientos reales: los dos valores de partida son
 * los de la guía en su última revisión (diciembre de 2026) y el lector los
 * cambia. Al revisar la guía, se actualizan aquí RENDIMIENTO y PRECIO.
 */
const EPOCAS_AL_ANO = 73;
/** Rendimiento neto medido en cadena en la época 669 (noviembre de 2026). */
const RENDIMIENTO = 2.1;
/** Precio de ADA en euros el 3 de diciembre de 2026, según CoinGecko. */
const PRECIO = "0,13";

const num = (n: number, dec: number) => n.toLocaleString("es-ES", { minimumFractionDigits: dec, maximumFractionDigits: dec });

function limpiar(texto: string, max: number): number {
  const n = Number(texto.replace(/\./g, "").replace(",", "."));
  if (!Number.isFinite(n) || n < 0) return 0;
  return Math.min(n, max);
}

export default function GuideCardanoStaking() {
  const [ada, setAda] = useState("5000");
  const [pct, setPct] = useState(RENDIMIENTO);
  const [precio, setPrecio] = useState(PRECIO);

  const cantidad = limpiar(ada, 1_000_000_000);
  const euros = limpiar(precio, 1_000);
  const alAno = cantidad * (pct / 100);
  const porEpoca = alAno / EPOCAS_AL_ANO;

  return (
    <Practica titulo="Calculadora de staking de ADA" icono={<Calculator size={18} strokeWidth={2.4} />}>
      <div className="ada-calc">
        <div className="ada-calc-campos">
          <label htmlFor="ada-cantidad">
            <span>ADA que vas a delegar</span>
            <input id="ada-cantidad" inputMode="decimal" autoComplete="off" value={ada} onChange={(e) => setAda(e.target.value)} />
          </label>
          <label htmlFor="ada-precio">
            <span>Precio de 1 ADA, en euros</span>
            <input id="ada-precio" inputMode="decimal" autoComplete="off" value={precio} onChange={(e) => setPrecio(e.target.value)} />
          </label>
          <label htmlFor="ada-pct" className="es-ancho">
            <span>Rendimiento anual <strong>{num(pct, 1)} %</strong></span>
            <input id="ada-pct" type="range" min={1.5} max={3} step={0.1} value={pct} onChange={(e) => setPct(Number(e.target.value))} />
          </label>
        </div>

        <div className="ada-calc-resultados gbc-pasteles" aria-live="polite">
          <div className="es-principal">
            <span>En un año</span>
            <strong>{num(alAno, alAno < 100 ? 1 : 0)} ADA</strong>
            <small>≈ {num(alAno * euros, 2)} € a ese precio</small>
          </div>
          <div>
            <span>Cada época (5 días)</span>
            <strong>{num(porEpoca, 2)} ADA</strong>
            <small>≈ {num(porEpoca * euros, 2)} €</small>
          </div>
          <div>
            <span>Lo que vale hoy lo delegado</span>
            <strong>{num(cantidad * euros, 0)} €</strong>
            <small>sube y baja con el precio</small>
          </div>
        </div>
        <p className="ada-calc-nota">
          Es una estimación: lo que cobra cada época varía con la suerte del pool y con su comisión. El resultado
          en euros solo vale mientras el precio no se mueva.
        </p>
      </div>
    </Practica>
  );
}
