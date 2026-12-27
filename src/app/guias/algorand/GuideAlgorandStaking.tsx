"use client";

import { useState } from "react";
import BotonGuia from "@/components/guias/BotonGuia";

/**
 * Compara las formas de cobrar por validar en Algorand.
 *
 * Constantes leídas en la red el 27-12-2026 (al revisar la guía se vuelven a leer):
 *   · 11,2 millones de bloques al año (2,818 segundos por bloque).
 *   · 8,033 ALGO por bloque de media: bono de 8,016 y la mitad de las comisiones.
 *   · 1.861,3 millones de ALGO participando en el consenso.
 *   · Comisión de Folks (xALGO) 10 % y de Tinyman (tALGO) 8 %; en Reti la pone cada pool.
 *
 * caída que borra el año: x tal que  ALGO·p·x + netoALGO·p·(1 + x) − coste = 0
 */
const RENDIMIENTO = (11_200_000 * 8.033) / 1_861_300_000;
const BLOQUES_POR_ALGO = 11_200_000 / 1_861_300_000;
const MINIMO_NODO = 30_000;
const ALTA_NODO = 2;

type Via = "nodo" | "reti" | "xalgo" | "talgo";

const VIAS: { id: Via; nombre: string }[] = [
  { id: "nodo", nombre: "Nodo propio" },
  { id: "reti", nombre: "Pool de Reti" },
  { id: "xalgo", nombre: "xALGO (Folks)" },
  { id: "talgo", nombre: "tALGO (Tinyman)" },
];

const FIJA: Record<Via, number | null> = { nodo: 0, reti: null, xalgo: 10, talgo: 8 };

const num = (n: number, dec: number) =>
  n.toLocaleString("es-ES", { minimumFractionDigits: dec, maximumFractionDigits: dec, useGrouping: "always" });

function leer(texto: string, tope: number): number {
  const limpio = texto.trim();
  const n = Number(limpio.includes(",") ? limpio.replace(/\./g, "").replace(",", ".") : limpio.replace(/\.(?=\d{3}(\D|$))/g, ""));
  return Number.isFinite(n) && n > 0 ? Math.min(n, tope) : 0;
}

export default function GuideAlgorandStaking() {
  const [via, setVia] = useState<Via>("nodo");
  const [cantidad, setCantidad] = useState("30.000");
  const [precio, setPrecio] = useState("0,099");
  const [coste, setCoste] = useState("60");
  const [comisionReti, setComisionReti] = useState(5);
  const [cambio, setCambio] = useState(0);

  const algo = leer(cantidad, 70_000_000);
  const euros = leer(precio, 1_000);
  const esNodo = via === "nodo";
  const cobra = !esNodo || algo >= MINIMO_NODO;
  const comision = FIJA[via] ?? comisionReti;

  const bruto = cobra ? algo * RENDIMIENTO : 0;
  const quitado = bruto * (comision / 100) + (esNodo && cobra ? ALTA_NODO : 0);
  const neto = bruto - quitado;
  const costeEuros = esNodo ? leer(coste, 100_000) : 0;

  const k = 1 + cambio / 100;
  const inicial = algo * euros;
  const saldo = inicial * (k - 1) + neto * euros * k - costeEuros;
  const caida = inicial > 0 ? (neto * euros - costeEuros) / ((algo + neto) * euros) : 0;

  return (
    <div className="algo-calc">
      <p className="algo-calc-ayuda">Elige cómo participas y cambia los números por los tuyos</p>

      <div className="algo-calc-modos" role="group" aria-label="Cómo participas en el staking">
        {VIAS.map((v) => (
          <BotonGuia key={v.id} tipo="opcion" aria-pressed={via === v.id} onClick={() => setVia(v.id)}>
            {v.nombre}
          </BotonGuia>
        ))}
      </div>

      <div className="algo-calc-campos">
        <label htmlFor="algo-cantidad" className="algo-campo">
          <span>ALGO que tienes</span>
          <input id="algo-cantidad" inputMode="decimal" autoComplete="off" value={cantidad} onChange={(e) => setCantidad(e.target.value)} />
          <small>Con nodo propio se cobra desde 30.000</small>
        </label>
        <label htmlFor="algo-precio" className="algo-campo">
          <span>Precio de ALGO, en euros</span>
          <input id="algo-precio" inputMode="decimal" autoComplete="off" value={precio} onChange={(e) => setPrecio(e.target.value)} />
          <small>0,099 € el 27 de diciembre de 2026</small>
        </label>
        {esNodo ? (
          <label htmlFor="algo-coste" className="algo-campo algo-campo--ancho">
            <span>Lo que te cuesta el ordenador al año, en euros</span>
            <input id="algo-coste" inputMode="decimal" autoComplete="off" value={coste} onChange={(e) => setCoste(e.target.value)} />
            <small>60 € es solo un ejemplo: pon tu luz, tu equipo o tu servidor alquilado</small>
          </label>
        ) : null}
        {via === "reti" ? (
          <label htmlFor="algo-comision" className="algo-campo algo-campo--ancho">
            <span>Comisión del pool: {comisionReti} % de lo que ganas</span>
            <input id="algo-comision" type="range" min={0} max={100} step={1} value={comisionReti} onChange={(e) => setComisionReti(Number(e.target.value))} />
            <small>Cada pool pone la suya. La más habitual es el 5 %</small>
          </label>
        ) : null}
        <label htmlFor="algo-cambio" className="algo-campo algo-campo--ancho">
          <span>El precio, dentro de un año: {cambio > 0 ? "+" : ""}{cambio} %</span>
          <input id="algo-cambio" type="range" min={-90} max={100} step={1} value={cambio} onChange={(e) => setCambio(Number(e.target.value))} />
          <small>Muévelo: es lo que más cambia el resultado</small>
        </label>
      </div>

      <div className="algo-calc-resultados" aria-live="polite">
        <div>
          <span>La red paga en un año</span>
          <strong>{num(bruto, 0)} ALGO</strong>
          <small>
            {!cobra
              ? "Con menos de 30.000 ALGO, un nodo propio no cobra"
              : esNodo
                ? `Unos ${num(algo * BLOQUES_POR_ALGO, 0)} bloques al año, por sorteo`
                : `Un ${num(RENDIMIENTO * 100, 2)} % al ritmo de hoy, antes de comisión`}
          </small>
        </div>
        <div>
          <span>Lo que se queda por el camino</span>
          <strong>{num(quitado * euros + costeEuros, 0)} €</strong>
          <small>{esNodo ? "Tu ordenador y los 2 ALGO del alta" : `El ${comision} % de comisión: ${num(quitado, 0)} ALGO`}</small>
        </div>
        <div className="es-principal">
          <span>Te quedan</span>
          <strong>{num(neto, 0)} ALGO</strong>
          <small>Al precio de hoy, {num(neto * euros, 0)} €{esNodo ? ", sin restar el ordenador" : ""}</small>
        </div>
        <div className={saldo < 0 ? "es-cero" : "es-principal"}>
          <span>Resultado del año</span>
          <strong>{saldo > 0 ? "+" : ""}{num(saldo, 0)} €</strong>
          <small>Todo junto: lo cobrado, los gastos y el cambio de precio</small>
        </div>
      </div>

      {inicial > 0 ? (
        <p className="algo-calc-aviso">
          {caida > 0
            ? `Basta con que ALGO baje un ${num(caida * 100, 1)} % en el año para perder todo lo ganado.`
            : "Con estos números pierdes dinero aunque el precio no se mueva."}
        </p>
      ) : null}

      <p className="algo-calc-nota">
        Es una estimación con los datos del 27 de diciembre de 2026: 8,03 ALGO por bloque y 1.861 millones participando.
        El pago por bloque baja un 1 % cada 33 días, así que lo normal es cobrar algo menos. No cuenta impuestos.
      </p>
    </div>
  );
}
