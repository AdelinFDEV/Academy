"use client";

import { useState } from "react";
import BotonGuia from "@/components/guias/BotonGuia";

/**
 * Las cuentas de un masternode a un año, en euros.
 *
 *   premios al año = bloques al año × pago por bloque / masternodes que se turnan
 *   resultado = lo que valen los DASH al final + premios − servidor − lo que valían
 *
 * Los premios se valoran al precio medio entre el de hoy y el del final, como
 * si se cobraran repartidos por igual. No resta impuestos ni la bajada de la
 * recompensa de 2027, y supone que el número de masternodes no cambia.
 *
 * Datos del 27-12-2026. Al revisar la guía se vuelven a leer:
 *   · 546 bloques al día y pagos del bloque 2.595.823: explorador de Dash.
 *   · 2.182 masternodes, de ellos 361 evonodos: DashCentral.
 *   · 28,13 € por DASH y −25,5 % en un año: CoinGecko, en euros.
 */
const PRECIO = 28.13;
const BLOQUES_AL_ANO = 546 * 365;
const PAGO_MASTERNODE = 0.77070457;
const PAGO_EVONODOS = 0.46231323;
const MASTERNODES = 2182;
const EVONODOS = 361;

const NORMAL = (BLOQUES_AL_ANO * PAGO_MASTERNODE) / MASTERNODES;
const EVONODO = NORMAL + (BLOQUES_AL_ANO * PAGO_EVONODOS) / EVONODOS;

const MODOS = [
  { id: "normal", nombre: "Masternode: 1.000 DASH" },
  { id: "evonodo", nombre: "Evonodo: 4.000 DASH" },
  { id: "parte", nombre: "Una parte de uno" },
] as const;

const num = (n: number, dec: number) =>
  n.toLocaleString("es-ES", { minimumFractionDigits: 0, maximumFractionDigits: dec, useGrouping: "always" });

function leer(texto: string, minimo: number, maximo: number): number {
  const limpio = texto.trim().replace("−", "-");
  const n = Number(limpio.includes(",") ? limpio.replace(/\./g, "").replace(",", ".") : limpio);
  return Number.isFinite(n) ? Math.min(Math.max(n, minimo), maximo) : 0;
}

export default function GuideDashMasternode() {
  const [modo, setModo] = useState<(typeof MODOS)[number]["id"]>("normal");
  const [parte, setParte] = useState("100");
  const [cambio, setCambio] = useState("-25,5");
  const [servidor, setServidor] = useState("10");

  const dash = modo === "normal" ? 1000 : modo === "evonodo" ? 4000 : leer(parte, 0, 1000);
  const premios = modo === "evonodo" ? EVONODO : (NORMAL * dash) / 1000;
  const precioFinal = PRECIO * (1 + leer(cambio, -100, 1000) / 100);

  const inicial = dash * PRECIO;
  const premiosEuros = (premios * (PRECIO + precioFinal)) / 2;
  const gasto = leer(servidor, 0, 10_000) * 12;
  const resultado = dash * precioFinal + premiosEuros - gasto - inicial;
  const pierde = resultado < 0;

  return (
    <div className="dsh-calc">
      <p className="dsh-calc-ayuda">Elige el tipo, qué hace el precio en un año y lo que pagas por el servidor</p>

      <div className="dsh-calc-modos" role="group" aria-label="Tipo de masternode">
        {MODOS.map((m) => (
          <BotonGuia key={m.id} tipo="opcion" aria-pressed={modo === m.id} onClick={() => setModo(m.id)}>
            {m.nombre}
          </BotonGuia>
        ))}
      </div>

      <div className="dsh-calc-campos">
        <label htmlFor="dsh-parte" className="dsh-campo">
          <span>DASH que pones</span>
          <input
            id="dsh-parte"
            inputMode="decimal"
            autoComplete="off"
            value={modo === "parte" ? parte : num(dash, 0)}
            disabled={modo !== "parte"}
            onChange={(e) => setParte(e.target.value)}
          />
          <small>Solo se cambia si eliges «Una parte de uno»</small>
        </label>
        <label htmlFor="dsh-cambio" className="dsh-campo">
          <span>Cambio del precio en un año, en %</span>
          <input id="dsh-cambio" autoComplete="off" value={cambio} onChange={(e) => setCambio(e.target.value)} />
          <small>El último año cayó un 25,5 % en euros</small>
        </label>
        <label htmlFor="dsh-servidor" className="dsh-campo">
          <span>Servidor, en euros al mes</span>
          <input id="dsh-servidor" inputMode="decimal" autoComplete="off" value={servidor} onChange={(e) => setServidor(e.target.value)} />
          <small>10 € es un ejemplo: pon lo que pagues tú</small>
        </label>
      </div>

      <div className="dsh-calc-resultados" aria-live="polite">
        <div>
          <span>Pones hoy</span>
          <strong>{num(inicial, 0)} €</strong>
          <small>{num(dash, 2)} DASH a 28,13 €</small>
        </div>
        <div>
          <span>Cobras en un año</span>
          <strong>{num(premios, 1)} DASH</strong>
          <small>Unos {num(premiosEuros, 0)} €, al precio medio del año</small>
        </div>
        <div className="es-principal">
          <span>Resultado del año</span>
          <strong>{resultado > 0 ? "+" : ""}{num(resultado, 0)} €</strong>
          <small>Con premios, precio y servidor, antes de impuestos</small>
        </div>
      </div>

      {inicial > 0 ? (
        <p className={`dsh-calc-aviso${pierde ? " es-corto" : ""}`} aria-live="polite">
          {pierde
            ? "Con estos datos pierdes: los premios no tapan la caída del precio y el gasto."
            : "Con estos datos ganas, siempre que el precio se comporte como has puesto."}
        </p>
      ) : null}

      <p className="dsh-calc-nota">
        Es una estimación al ritmo de hoy. Supone que siguen los mismos 2.182 masternodes y no descuenta la bajada de la
        recompensa prevista hacia septiembre de 2027. En un evonodo, la parte de Dash Platform depende de los bloques que
        proponga: aquí va la media.
      </p>
    </div>
  );
}
