"use client";

import { useState } from "react";
import BotonGuia from "@/components/guias/BotonGuia";

/**
 * Cuentas de un masternode de XDC a un año.
 *
 * La red crea 5.000 XDC por época y reparte el 90 % entre 108 nodos activos:
 * 41,67 XDC por nodo y época. Lo que cambia es cuántas épocas caben en un año:
 *  · A 2 segundos por bloque, como calcula la documentación: 17.520.
 *  · Las del último año, contadas en la cadena el 27-12-2026: 14.602.
 *  · Al ritmo de los últimos 30 días (1.115 épocas): 13.566.
 * Los nodos de reserva no aparecen en ese reparto: cobran 0.
 *
 * Al revisar la guía se vuelven a contar las épocas y se cambia el precio.
 */
const DEPOSITO = 10_000_000;
const POR_EPOCA = (5000 * 0.9) / 108;

const RITMOS = [
  { id: "ano", rotulo: "Como el último año", epocas: 14_602 },
  { id: "mes", rotulo: "Como el último mes", epocas: 13_566 },
  { id: "docs", rotulo: "Como dice la documentación", epocas: 17_520 },
];

const num = (n: number, dec = 0) =>
  n.toLocaleString("es-ES", { minimumFractionDigits: dec, maximumFractionDigits: dec, useGrouping: "always" });

const conSigno = (n: number) => (n > 0 ? `+${num(n)}` : num(n));

function leer(texto: string, tope: number): number {
  const limpio = texto.trim();
  const n = Number(limpio.includes(",") ? limpio.replace(/\./g, "").replace(",", ".") : limpio);
  return Number.isFinite(n) && n > 0 ? Math.min(n, tope) : 0;
}

export default function GuideXdcMasternode() {
  const [activo, setActivo] = useState(true);
  const [ritmo, setRitmo] = useState("ano");
  const [precio, setPrecio] = useState("0,0224");
  const [servidor, setServidor] = useState("100");
  const [cambio, setCambio] = useState(0);

  const epocas = RITMOS.find((r) => r.id === ritmo)?.epocas ?? 0;
  const ganados = activo ? epocas * POR_EPOCA : 0;
  const hoy = leer(precio, 100);
  const final = hoy * (1 + cambio / 100);
  const entrada = DEPOSITO * hoy;
  const coste = leer(servidor, 100_000) * 12;
  const resultado = (DEPOSITO + ganados) * final - entrada - coste;

  return (
    <div className="xdc-calc">
      <p className="xdc-calc-ayuda">Mueve el precio y mira qué pesa más: la recompensa o la moneda</p>

      <div className="xdc-calc-modos" role="group" aria-label="En qué grupo cae tu nodo">
        <BotonGuia tipo="opcion" aria-pressed={activo} onClick={() => setActivo(true)}>
          Entre los 108 activos
        </BotonGuia>
        <BotonGuia tipo="opcion" aria-pressed={!activo} onClick={() => setActivo(false)}>
          En la reserva
        </BotonGuia>
      </div>

      <div className="xdc-calc-campos">
        <label htmlFor="xdc-precio" className="xdc-campo">
          <span>Precio de XDC hoy, en euros</span>
          <input id="xdc-precio" inputMode="decimal" autoComplete="off" value={precio} onChange={(e) => setPrecio(e.target.value)} />
          <small>10 millones de XDC: {num(entrada)} €</small>
        </label>

        <label htmlFor="xdc-cambio" className="xdc-campo">
          <span>Precio dentro de un año: {cambio > 0 ? "+" : ""}{cambio} %</span>
          <input id="xdc-cambio" type="range" min={-80} max={100} step={1} value={cambio} onChange={(e) => setCambio(Number(e.target.value))} />
          <small>En el último año fue un −47 %</small>
        </label>

        <label htmlFor="xdc-ritmo" className="xdc-campo">
          <span>Ritmo de la red</span>
          <select id="xdc-ritmo" value={ritmo} onChange={(e) => setRitmo(e.target.value)}>
            {RITMOS.map((r) => (
              <option key={r.id} value={r.id}>{r.rotulo}</option>
            ))}
          </select>
          <small>{num(epocas)} repartos al año</small>
        </label>

        <label htmlFor="xdc-servidor" className="xdc-campo">
          <span>Servidor, en euros al mes</span>
          <input id="xdc-servidor" inputMode="decimal" autoComplete="off" value={servidor} onChange={(e) => setServidor(e.target.value)} />
          <small>100 € es un supuesto nuestro: pon el tuyo</small>
        </label>
      </div>

      <div className="xdc-calc-resultados" aria-live="polite">
        <div>
          <span>Recompensa de un año</span>
          <strong>{num(ganados)} XDC</strong>
          <small>{activo ? `Un ${num((ganados / DEPOSITO) * 100, 1)} % del depósito` : "La reserva no entra en el reparto"}</small>
        </div>
        <div>
          <span>Tu depósito, al final</span>
          <strong>{num(DEPOSITO * final)} €</strong>
          <small>Los mismos 10 millones de XDC</small>
        </div>
        <div className={resultado >= 0 ? "es-ganancia" : "es-perdida"}>
          <span>Resultado del año</span>
          <strong>{conSigno(Math.round(resultado))} €</strong>
          <small>Con la recompensa y quitando el servidor</small>
        </div>
      </div>

      <p className="xdc-calc-nota">
        Es una estimación antes de impuestos. Supone que el nodo firma todo el año, que siguen siendo 108 y que las
        recompensas se valoran al precio final.
      </p>
    </div>
  );
}
