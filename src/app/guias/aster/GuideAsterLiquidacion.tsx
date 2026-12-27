"use client";

import { useState } from "react";
import BotonGuia from "@/components/guias/BotonGuia";

/**
 * A qué distancia está la liquidación en Aster según el apalancamiento.
 *
 * Constantes leídas el 27-12-2026. Al revisar la guía se vuelven a leer:
 *   · Libro de órdenes: margen de mantenimiento de BTCUSDT, 0,33 % entre 400 y
 *     300.000 $ de posición, con 150x como tope (API pública de Aster). Se usa
 *     también por debajo de 400 $, donde es del 0,25 %, y sin el pequeño
 *     descuento de la escala: el error es de una décima y va en contra.
 *   · Comisión: 0,04 % al abrir y otro tanto al cerrar.
 *   · 1001x: se liquida al perder el 60 % del margen (documentación; el
 *     contrato de BNB Chain dice 65 %) y cerrar cuesta al menos el 0,03 %.
 *   · `largo` y `corto`: de 1.392 posiciones simuladas, una cada media hora
 *     del 27-11 al 25-12-2026, qué parte tocó su liquidación en 24 horas.
 *     Velas de un minuto de BTCUSDT en Aster, sin contar funding.
 */
const MANTENIMIENTO = 0.0033;
const COMISION = 0.0004;
const PERDIDA_1001X = 0.6;
const CIERRE_1001X = 0.0003;
const TOPE = 2_000;

const NIVELES = [
  { x: 5, largo: 1.4, corto: 0 },
  { x: 10, largo: 7.3, corto: 2.8 },
  { x: 20, largo: 20.5, corto: 20.0 },
  { x: 50, largo: 66.7, corto: 54.5 },
  { x: 100, largo: 84.5, corto: 78.0 },
  { x: 150, largo: 90.7, corto: 87.9 },
  { x: 1001, largo: 98.0, corto: 97.8 },
];

const num = (n: number, dec: number) =>
  n.toLocaleString("es-ES", { minimumFractionDigits: dec, maximumFractionDigits: dec, useGrouping: "always" });

function leer(texto: string, tope: number): number {
  const limpio = texto.trim();
  const n = Number(limpio.includes(",") ? limpio.replace(/\./g, "").replace(",", ".") : limpio);
  return Number.isFinite(n) && n > 0 ? Math.min(n, tope) : 0;
}

export default function GuideAsterLiquidacion() {
  const [largo, setLargo] = useState(true);
  const [indice, setIndice] = useState(4);
  const [dinero, setDinero] = useState("100");
  const [precio, setPrecio] = useState("49800");

  const nivel = NIVELES[indice];
  const margen = leer(dinero, TOPE);
  const btc = leer(precio, 10_000_000);
  const posicion = margen * nivel.x;
  const extremo = nivel.x === 1001;

  const distancia = extremo
    ? PERDIDA_1001X / nivel.x
    : (1 / nivel.x - MANTENIMIENTO) / (largo ? 1 - MANTENIMIENTO : 1 + MANTENIMIENTO);
  const comisiones = posicion * (extremo ? CIERRE_1001X : COMISION * 2);
  const salto = btc * distancia;
  const veces = largo ? nivel.largo : nivel.corto;

  return (
    <div className="ast-calc">
      <p className="ast-calc-ayuda">Elige hacia dónde apuestas y con cuánto apalancamiento</p>

      <div className="ast-calc-modos" role="group" aria-label="Dirección de la apuesta">
        <BotonGuia tipo="opcion" aria-pressed={largo} onClick={() => setLargo(true)}>A que Bitcoin sube</BotonGuia>
        <BotonGuia tipo="opcion" aria-pressed={!largo} onClick={() => setLargo(false)}>A que Bitcoin baja</BotonGuia>
      </div>

      <div className="ast-calc-campos">
        <label htmlFor="ast-dinero" className="ast-campo">
          <span>Dinero que pones, en dólares</span>
          <input id="ast-dinero" inputMode="decimal" autoComplete="off" value={dinero} onChange={(e) => setDinero(e.target.value)} />
          <small>Hasta 2.000 $</small>
        </label>
        <label htmlFor="ast-precio" className="ast-campo">
          <span>Precio de Bitcoin, en dólares</span>
          <input id="ast-precio" inputMode="decimal" autoComplete="off" value={precio} onChange={(e) => setPrecio(e.target.value)} />
          <small>Unos 49.800 $ el 27 de diciembre de 2026</small>
        </label>
        <label htmlFor="ast-nivel" className="ast-campo ast-campo--ancho">
          <span>Apalancamiento: {nivel.x}x</span>
          <input
            id="ast-nivel" type="range" min={0} max={NIVELES.length - 1} step={1} value={indice}
            aria-valuetext={`${nivel.x} veces`} onChange={(e) => setIndice(Number(e.target.value))}
          />
          <small>De 5x a 150x en el libro de órdenes; el último paso es el modo 1001x</small>
        </label>
      </div>

      <div className="ast-calc-resultados" aria-live="polite">
        <div>
          <span>Tamaño de tu apuesta</span>
          <strong>{num(posicion, 0)} $</strong>
          <small>Con {num(margen, 0)} $ tuyos</small>
        </div>
        <div className="es-cero">
          <span>Te liquidan si Bitcoin {largo ? "baja" : "sube"}</span>
          <strong>{num(distancia * 100, distancia < 0.01 ? 2 : 1)} %</strong>
          <small>{num(salto, 0)} $ de movimiento</small>
        </div>
        <div>
          <span>Comisiones de entrar y salir</span>
          <strong>{num(comisiones, 2)} $</strong>
          <small>{margen > 0 ? `El ${num((comisiones / margen) * 100, 1)} % de lo que pones` : "Escribe cuánto pones"}</small>
        </div>
        <div className="es-cero">
          <span>Liquidadas en 24 horas</span>
          <strong>{num(veces, 1)} %</strong>
          <small>De 1.392 apuestas simuladas como esta, en 30 días</small>
        </div>
      </div>

      <p className="ast-calc-nota">
        Estimación con margen aislado y datos del 27 de diciembre de 2026. En el libro de órdenes se usa un 0,33 % de
        margen de mantenimiento y un 0,04 % de comisión por operación. En 1001x, liquidación al perder el 60 % y cierre
        del 0,03 %. No cuenta el funding, el deslizamiento ni la tasa de liquidación, que cambian el resultado.
      </p>
    </div>
  );
}
