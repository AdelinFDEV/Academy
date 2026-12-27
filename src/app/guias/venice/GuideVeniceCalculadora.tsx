"use client";

import { useState } from "react";
import BotonGuia from "@/components/guias/BotonGuia";

/**
 * Compara bloquear VVV con pagar la suscripción de Venice.
 *
 * Constantes leídas el 27-12-2026 en los contratos de Base (staking
 * 0x321b…40Ff) y en venice.ai/pricing. Al revisar la guía se vuelven a leer:
 *   · 2.000.000 de VVV al año entre 32.321.632 en staking → 6,19 %.
 *   · Bloqueando para crear DIEM se cobra el 80 % de eso.
 *   · 500 VVV por DIEM; 100 VVV en staking dan el plan Pro.
 *   · 1,072 dólares por euro (CoinGecko: 32,21 $ y 30,04 €).
 *
 * caída que borra el año: x tal que  V·x + V·r·(1 + x) + IA = 0
 */
const RENDIMIENTO = 2_000_000 / 32_321_632;
const PARTE_CON_DIEM = 0.8;
const VVV_POR_DIEM = 500;
const VVV_PARA_PRO = 100;
const PRO_ANUAL_USD = 180;
const USD_POR_EUR = 1.072;

type Modo = "pro" | "diem";

const num = (n: number, dec: number) =>
  n.toLocaleString("es-ES", { minimumFractionDigits: dec, maximumFractionDigits: dec, useGrouping: "always" });

function leer(texto: string, tope: number): number {
  const limpio = texto.trim();
  const n = Number(limpio.includes(",") ? limpio.replace(/\./g, "").replace(",", ".") : limpio);
  return Number.isFinite(n) && n > 0 ? Math.min(n, tope) : 0;
}

export default function GuideVeniceCalculadora() {
  const [modo, setModo] = useState<Modo>("pro");
  const [cantidad, setCantidad] = useState("100");
  const [precio, setPrecio] = useState("30,04");
  const [cambio, setCambio] = useState(-50);

  const vvv = leer(cantidad, 10_000_000);
  const euros = leer(precio, 100_000);
  const inmovilizado = vvv * euros;

  const diem = vvv / VVV_POR_DIEM;
  const valorIa = modo === "pro"
    ? (vvv >= VVV_PARA_PRO ? PRO_ANUAL_USD / USD_POR_EUR : 0)
    : (diem >= 0.1 ? (diem * 365) / USD_POR_EUR : 0);
  const tasa = modo === "pro" ? RENDIMIENTO : RENDIMIENTO * PARTE_CON_DIEM;
  const cobrados = vvv * tasa;

  const k = cambio / 100;
  const saldo = inmovilizado * k + cobrados * euros * (1 + k) + valorIa;
  const caidaQueBorra = inmovilizado > 0
    ? (valorIa + cobrados * euros) / (inmovilizado * (1 + tasa))
    : 0;

  return (
    <div className="vvv-calc">
      <p className="vvv-calc-ayuda">Elige qué haces con tus VVV y mueve el precio</p>

      <div className="vvv-calc-modos" role="group" aria-label="Qué haces con tus VVV">
        <BotonGuia tipo="opcion" aria-pressed={modo === "pro"} onClick={() => { setModo("pro"); setCantidad("100"); }}>
          Staking para el plan Pro
        </BotonGuia>
        <BotonGuia tipo="opcion" aria-pressed={modo === "diem"} onClick={() => { setModo("diem"); setCantidad("500"); }}>
          Bloquear para crear DIEM
        </BotonGuia>
      </div>

      <div className="vvv-calc-campos">
        <label htmlFor="vvv-cantidad" className="vvv-campo">
          <span>VVV que bloqueas</span>
          <input id="vvv-cantidad" inputMode="decimal" autoComplete="off" value={cantidad} onChange={(e) => setCantidad(e.target.value)} />
          <small>{modo === "pro" ? "Para el plan Pro: 100 VVV" : "Para crear 1 DIEM: 500 VVV"}</small>
        </label>
        <label htmlFor="vvv-precio" className="vvv-campo">
          <span>Precio de VVV, en euros</span>
          <input id="vvv-precio" inputMode="decimal" autoComplete="off" value={precio} onChange={(e) => setPrecio(e.target.value)} />
          <small>30,04 € el 27 de diciembre de 2026</small>
        </label>
        <label htmlFor="vvv-cambio" className="vvv-campo vvv-campo--ancho">
          <span>El precio, dentro de un año: {cambio > 0 ? "+" : ""}{cambio} %</span>
          <input id="vvv-cambio" type="range" min={-95} max={50} step={1} value={cambio} onChange={(e) => setCambio(Number(e.target.value))} />
          <small>En 2026 cayó más de un 50 % tres veces. Tras salir a la venta, un 96 %</small>
        </label>
      </div>

      <div className="vvv-calc-resultados" aria-live="polite">
        <div>
          <span>Dinero que bloqueas</span>
          <strong>{num(inmovilizado, 0)} €</strong>
          <small>Equivale a {num(inmovilizado / (PRO_ANUAL_USD / USD_POR_EUR), 1)} años de plan Pro</small>
        </div>
        <div className="es-principal">
          <span>IA que recibes en un año</span>
          <strong>{num(valorIa, 0)} €</strong>
          <small>
            {modo === "pro"
              ? (vvv >= VVV_PARA_PRO ? "La cuota anual del plan Pro que te ahorras" : "Con menos de 100 VVV no hay plan Pro")
              : (diem >= 0.1 ? `${num(diem, 2)} DIEM: ${num(diem, 2)} $ al día, si los gastas todos` : "El mínimo es 0,1 DIEM: 50 VVV")}
          </small>
        </div>
        <div>
          <span>VVV nuevos que cobras</span>
          <strong>{num(cobrados, 2)} VVV</strong>
          <small>Un {num(tasa * 100, 2)} % al año, que baja con cada recorte</small>
        </div>
        <div className={saldo < 0 ? "es-cero" : "es-principal"}>
          <span>Resultado del año</span>
          <strong>{saldo > 0 ? "+" : ""}{num(saldo, 0)} €</strong>
          <small>IA y VVV cobrados, menos o más lo que cambia el precio</small>
        </div>
      </div>

      {inmovilizado > 0 ? (
        <p className="vvv-calc-aviso">
          Basta con que VVV baje un {num(caidaQueBorra * 100, 1)} % en el año para perder todo lo ganado.
        </p>
      ) : null}

      <p className="vvv-calc-nota">
        Es una estimación con los datos del 27 de diciembre de 2026: 2 millones de VVV nuevos al año, 32,32 millones en
        staking, 500 VVV por DIEM y 1,072 dólares por euro. No cuenta impuestos ni comisiones. En la opción de DIEM no se
        suma el plan Pro, porque Venice no aclara si los VVV bloqueados siguen contando.
      </p>
    </div>
  );
}
