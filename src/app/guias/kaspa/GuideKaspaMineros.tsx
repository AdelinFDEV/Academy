"use client";

import { useState } from "react";
import BotonGuia from "@/components/guias/BotonGuia";

/**
 * Simulador del «sueldo» de los mineros de Kaspa: lo que cobran al día entre
 * todos, mes a mes, al precio que ponga el lector.
 *
 *   KAS nuevos por segundo = 440 × (1/2)^(mes / 12)
 *
 * Es la fórmula oficial (tabla de rusty-kaspa, consensus/src/processes/
 * coinbase.rs), con `mes` contado desde el 8-5-2022. El 27-12-2026 la red va
 * por el mes 55 (18,354 KAS por segundo; api.kaspa.org) y la próxima bajada es
 * el 4-1-2027. Un «mes» de Kaspa son 30,4375 días.
 *
 * La comisión media (0,031 KAS) es una muestra propia de la cadena, la misma
 * que cita el texto. Al revisar la guía se cambian MES_HOY, PROXIMA y PRECIO_HOY.
 */
const MES_HOY = 55;
/** Medianoche UTC del 4 de enero de 2027, el día de la próxima bajada. */
const PROXIMA = Date.UTC(2027, 0, 4);
const MS_MES = 30.4375 * 86_400_000;
const PRECIO_HOY = "0,0225";
const COMISION_MEDIA = 0.031;

const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];

const USOS = [
  { ops: 67_200, rotulo: "Como hoy: 67.200" },
  { ops: 1_000_000, rotulo: "1 millón" },
  { ops: 10_000_000, rotulo: "10 millones" },
  { ops: 100_000_000, rotulo: "100 millones" },
];

const num = (n: number, dec = 0) =>
  n.toLocaleString("es-ES", { minimumFractionDigits: dec, maximumFractionDigits: dec, useGrouping: "always" });

function leer(texto: string): number {
  const limpio = texto.trim();
  const n = Number(limpio.includes(",") ? limpio.replace(/\./g, "").replace(",", ".") : limpio);
  return Number.isFinite(n) && n > 0 ? Math.min(n, 1000) : 0;
}

/** KAS nuevos al día, contando `salto` bajadas desde hoy. */
const emisionDia = (salto: number) => 440 * Math.pow(0.5, (MES_HOY + salto) / 12) * 86_400;

function cuando(salto: number): string {
  if (salto === 0) return "hoy";
  const f = new Date(PROXIMA + (salto - 1) * MS_MES);
  return `${MESES[f.getUTCMonth()]} de ${f.getUTCFullYear()}`;
}

export default function GuideKaspaMineros() {
  const [salto, setSalto] = useState(37);
  const [precio, setPrecio] = useState(PRECIO_HOY);
  const [ops, setOps] = useState(USOS[0].ops);

  const p = leer(precio);
  const kasNuevos = emisionDia(salto);
  const kasComisiones = ops * COMISION_MEDIA;
  const eurosNuevos = kasNuevos * p;
  const eurosComisiones = kasComisiones * p;
  const total = eurosNuevos + eurosComisiones;
  const hoy = (emisionDia(0) + USOS[0].ops * COMISION_MEDIA) * leer(PRECIO_HOY);
  const precioIgual = hoy / (kasNuevos + kasComisiones);
  const parte = hoy > 0 ? (total / hoy) * 100 : 0;

  return (
    <div className="kas-calc">
      <p className="kas-calc-ayuda">Avanza en el tiempo y mira lo que cobran al día todos los mineros juntos</p>

      <div className="kas-calc-campos">
        <label htmlFor="kas-mes" className="kas-campo">
          <span>Fecha: {cuando(salto)}</span>
          <input id="kas-mes" type="range" min={0} max={120} step={1} value={salto} aria-valuetext={cuando(salto)} onChange={(e) => setSalto(Number(e.target.value))} />
          <small>{salto === 0 ? "La recompensa de hoy" : `Tras ${salto} ${salto === 1 ? "bajada mensual" : "bajadas mensuales"}`}</small>
        </label>
        <label htmlFor="kas-precio" className="kas-campo">
          <span>Precio de KAS, en euros</span>
          <input id="kas-precio" inputMode="decimal" autoComplete="off" value={precio} onChange={(e) => setPrecio(e.target.value)} />
          <small>0,0225 € el 27 de diciembre de 2026</small>
        </label>
      </div>

      <p className="kas-calc-ayuda kas-calc-ayuda--usos">Operaciones al día en la red</p>
      <div className="kas-calc-modos" role="group" aria-label="Operaciones al día en la red">
        {USOS.map((u) => (
          <BotonGuia key={u.ops} tipo="opcion" aria-pressed={ops === u.ops} onClick={() => setOps(u.ops)}>
            {u.rotulo}
          </BotonGuia>
        ))}
      </div>

      <div className="kas-calc-resultados" aria-live="polite">
        <div className="es-principal">
          <span>Cobran al día, entre todos</span>
          <strong>{num(total)} €</strong>
          <small>El {num(parte, parte < 10 ? 1 : 0)} % de lo que cobran hoy</small>
        </div>
        <div className="es-nuevos">
          <span>De monedas nuevas</span>
          <strong>{num(eurosNuevos)} €</strong>
          <small>{num(kasNuevos)} KAS al día</small>
        </div>
        <div className="es-comisiones">
          <span>De comisiones</span>
          <strong>{num(eurosComisiones)} €</strong>
          <small>{num(kasComisiones)} KAS al día</small>
        </div>
      </div>

      <p className="kas-calc-nota">
        Para que cobraran lo mismo que hoy, KAS tendría que valer <strong>{num(precioIgual, 4)} €</strong>. No es una
        previsión de precio: es la cuenta al revés. La emisión sale de la fórmula oficial de Kaspa; la comisión media,
        0,031 KAS por operación, de una muestra propia de la cadena del 27 de diciembre de 2026.
      </p>
    </div>
  );
}
