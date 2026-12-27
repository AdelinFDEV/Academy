"use client";

import { useState } from "react";
import BotonGuia from "@/components/guias/BotonGuia";

/**
 * El staking de DOT menos lo que crece la moneda, a un año.
 *
 *   premio      = premio diario a stakers × 365,25 / DOT en staking
 *   inflación   = DOT creados al día × 365,25 / DOT totales
 *   tu parte    = (1 + premio neto) / (1 + inflación) − 1
 *
 * Todo leído en la propia red el 27-12-2026 (era 2395, un día completo). Los
 * DOT creados al día salen del premio, que es el 45,2 % de la emisión
 * (referéndum 1909), y cuadran con lo medido en la cadena en 30 días. Al
 * revisar la guía se vuelven a leer las cuatro constantes.
 */
const DOT_TOTALES = 1_718_608_516;
const EN_STAKING = 897_835_695;
const PREMIO_DIA = 69_215.64;
const PARTE_STAKERS = 0.452;
const DIAS = 365.25;

const TASA = (PREMIO_DIA * DIAS) / EN_STAKING;
const INFLACION = ((PREMIO_DIA / PARTE_STAKERS) * DIAS) / DOT_TOTALES;

type Modo = "nominar" | "grupo" | "nada";

const num = (n: number, dec: number) =>
  n.toLocaleString("es-ES", { minimumFractionDigits: dec, maximumFractionDigits: dec });
const conSigno = (n: number, dec: number) => `${n > 0 ? "+" : n < 0 ? "−" : ""}${num(Math.abs(n), dec)}`;

function leer(texto: string): number {
  const limpio = texto.trim();
  const n = Number(limpio.includes(",") ? limpio.replace(/\./g, "").replace(",", ".") : limpio);
  return Number.isFinite(n) && n > 0 ? Math.min(n, 100_000_000) : 0;
}

export default function GuidePolkadotStaking() {
  const [modo, setModo] = useState<Modo>("nominar");
  const [cantidad, setCantidad] = useState("1000");
  const [precio, setPrecio] = useState("0,50");
  const [comision, setComision] = useState(5);
  const [cambio, setCambio] = useState(0);

  const dot = leer(cantidad);
  const euros = leer(precio);
  const minimo = modo === "nominar" ? 250 : modo === "grupo" ? 1 : 0;
  const tasa = modo === "nada" ? 0 : modo === "grupo" ? TASA * (1 - comision / 100) : TASA;
  const premio = dot * tasa;
  const parte = ((1 + tasa) / (1 + INFLACION) - 1) * 100;
  const antes = dot * euros;
  const despues = (dot + premio) * euros * (1 + cambio / 100);
  const diferencia = despues - antes;
  const falta = dot < minimo;

  return (
    <div className="dot-calc">
      <p className="dot-calc-ayuda">Elige qué haces con tus DOT durante un año</p>

      <div className="dot-calc-modos" role="group" aria-label="Qué haces con tus DOT">
        <BotonGuia tipo="opcion" aria-pressed={modo === "nominar"} onClick={() => setModo("nominar")}>Nominar tú</BotonGuia>
        <BotonGuia tipo="opcion" aria-pressed={modo === "grupo"} onClick={() => setModo("grupo")}>Entrar en un grupo</BotonGuia>
        <BotonGuia tipo="opcion" aria-pressed={modo === "nada"} onClick={() => setModo("nada")}>Solo guardarlos</BotonGuia>
      </div>

      <div className="dot-calc-campos">
        <label htmlFor="dot-cantidad" className="dot-campo">
          <span>DOT que tienes</span>
          <input id="dot-cantidad" inputMode="decimal" autoComplete="off" value={cantidad} onChange={(e) => setCantidad(e.target.value)} />
          <small>{minimo > 0 ? `Mínimo: ${num(minimo, 0)} DOT` : "Sin mínimo"}</small>
        </label>

        <label htmlFor="dot-precio" className="dot-campo">
          <span>Precio de DOT, en euros</span>
          <input id="dot-precio" inputMode="decimal" autoComplete="off" value={precio} onChange={(e) => setPrecio(e.target.value)} />
          <small>0,50 € el 27 de diciembre de 2026</small>
        </label>

        {modo === "grupo" ? (
          <label htmlFor="dot-comision" className="dot-campo">
            <span>Comisión del grupo: {comision} %</span>
            <input id="dot-comision" type="range" min={0} max={10} step={1} value={comision} onChange={(e) => setComision(Number(e.target.value))} />
            <small>La red no deja pasar del 10 %</small>
          </label>
        ) : (
          <div className="dot-campo">
            <span>Sin comisión</span>
            <small>{modo === "nominar" ? "Los validadores no pueden cobrarte: la red fija el máximo en el 0 %." : "Tampoco hay premio: solo notas la dilución."}</small>
          </div>
        )}

        <label htmlFor="dot-cambio" className="dot-campo">
          <span>Si el precio cambia un {conSigno(cambio, 0)} %</span>
          <input id="dot-cambio" type="range" min={-90} max={100} step={5} value={cambio} onChange={(e) => setCambio(Number(e.target.value))} />
          <small>En el último año fue un −69,1 %</small>
        </label>
      </div>

      {falta ? (
        <p className="dot-calc-aviso" role="status">
          {modo === "nominar"
            ? "Para nominar por tu cuenta necesitas 250 DOT. Con menos, la opción es un grupo, que admite desde 1 DOT."
            : "Un grupo pide al menos 1 DOT."}
        </p>
      ) : (
        <div className="dot-calc-resultados" aria-live="polite">
          <div className="es-principal">
            <span>Premio en un año</span>
            <strong>{num(premio, 1)} DOT</strong>
            <small>Un {num(tasa * 100, 2)} %, si nada cambia</small>
          </div>
          <div className="es-parte">
            <span>Tu parte del total</span>
            <strong>{conSigno(parte, 1)} %</strong>
            <small>Porque los DOT crecen un {num(INFLACION * 100, 2)} %</small>
          </div>
          <div className="es-euros">
            <span>En euros, al acabar</span>
            <strong>{num(despues, 2)} €</strong>
            <small>{conSigno(diferencia, 2)} € frente a los {num(antes, 2)} € de hoy</small>
          </div>
        </div>
      )}

      <p className="dot-calc-nota">
        Es una estimación con los datos de la red del 27 de diciembre de 2026. No suma premios sobre premios ni
        impuestos. Si más gente hace staking, el porcentaje baja.{modo === "nada" ? "" : " Para salir se esperan unos 2 días."}
      </p>
    </div>
  );
}
