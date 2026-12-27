"use client";

import { useState } from "react";
import BotonGuia from "@/components/guias/BotonGuia";

/**
 * Lo que cuesta de verdad una operación «sin comisión» en Lighter.
 *
 * Todo leído en su API pública el 27-12-2026 (mainnet.zklighter.elliot.ai):
 *  · `financiacion`: media diaria de las últimas 720 horas de /fundings, en
 *    porcentaje de la posición. En los cuatro mercados, el saldo del mes lo
 *    pagó quien apostaba al alza.
 *  · `ida`: comprar y vender al momento contra el libro de /orderBookOrders,
 *    en porcentaje, para posiciones de hasta 1.000, 10.000 y 100.000 dólares.
 *  · `mantenimiento` y `maximo`: márgenes de /orderBookDetails.
 * Al revisar la guía se vuelven a leer las cuatro cosas.
 *
 * Liquidación: el punto en que lo que te queda iguala el margen de mantenimiento.
 *   al alza:  caída  = (1/L − m) / (1 − m)
 *   a la baja: subida = (1/L − m) / (1 + m)
 */
const MERCADOS = {
  BTC: { nombre: "Bitcoin", financiacion: 0.0211, ida: [0.0065, 0.0074, 0.0103], mantenimiento: 0.012, maximo: 50 },
  ETH: { nombre: "Ether", financiacion: 0.0204, ida: [0.0038, 0.004, 0.0138], mantenimiento: 0.012, maximo: 50 },
  SOL: { nombre: "Solana", financiacion: 0.0176, ida: [0.0049, 0.0145, 0.0283], mantenimiento: 0.024, maximo: 25 },
  LIT: { nombre: "LIT", financiacion: 0.0171, ida: [0.0324, 0.1406, 0.5328], mantenimiento: 0.12, maximo: 5 },
} as const;

type Mercado = keyof typeof MERCADOS;
type Lado = "alza" | "baja";

const NIVELES = [2, 3, 5, 10, 20, 25, 50];
const PLAZOS = [
  { dias: 1, rotulo: "1 día" },
  { dias: 7, rotulo: "1 semana" },
  { dias: 30, rotulo: "1 mes" },
  { dias: 90, rotulo: "3 meses" },
];
const TOPE_POSICION = 100_000;

const num = (n: number, dec: number) =>
  n.toLocaleString("es-ES", { minimumFractionDigits: dec, maximumFractionDigits: dec });

function leer(texto: string): number {
  const limpio = texto.trim();
  const n = Number(limpio.includes(",") ? limpio.replace(/\./g, "").replace(",", ".") : limpio);
  return Number.isFinite(n) && n > 0 ? n : 0;
}

export default function GuideLighterCoste() {
  const [lado, setLado] = useState<Lado>("alza");
  const [mercado, setMercado] = useState<Mercado>("BTC");
  const [dinero, setDinero] = useState("1000");
  const [nivel, setNivel] = useState(10);
  const [dias, setDias] = useState(30);

  const m = MERCADOS[mercado];
  const apalancamiento = Math.min(nivel, m.maximo);
  const garantia = Math.min(leer(dinero), TOPE_POSICION / apalancamiento);
  const posicion = garantia * apalancamiento;
  const ida = posicion <= 1_000 ? m.ida[0] : posicion <= 10_000 ? m.ida[1] : m.ida[2];
  const diferencia = (posicion * ida) / 100;
  const financiacion = ((posicion * m.financiacion) / 100) * dias * (lado === "alza" ? 1 : -1);
  const total = diferencia + financiacion;
  const parte = garantia > 0 ? (Math.abs(total) / garantia) * 100 : 0;
  const colchon = 1 / apalancamiento - m.mantenimiento;
  const limite = (colchon / (lado === "alza" ? 1 - m.mantenimiento : 1 + m.mantenimiento)) * 100;

  return (
    <div className="lig-calc">
      <p className="lig-calc-ayuda">Cuenta gratuita, comisión: 0 dólares. Mira el resto</p>

      <div className="lig-calc-modos" role="group" aria-label="A qué apuestas">
        <BotonGuia tipo="opcion" aria-pressed={lado === "alza"} onClick={() => setLado("alza")}>
          Apuesto a que sube
        </BotonGuia>
        <BotonGuia tipo="opcion" aria-pressed={lado === "baja"} onClick={() => setLado("baja")}>
          Apuesto a que baja
        </BotonGuia>
      </div>

      <div className="lig-calc-campos">
        <label htmlFor="lig-mercado" className="lig-campo">
          <span>Mercado</span>
          <select id="lig-mercado" value={mercado} onChange={(e) => setMercado(e.target.value as Mercado)}>
            {(Object.keys(MERCADOS) as Mercado[]).map((k) => (
              <option key={k} value={k}>{MERCADOS[k].nombre}</option>
            ))}
          </select>
          <small>Máximo aquí: {m.maximo}x</small>
        </label>

        <label htmlFor="lig-dinero" className="lig-campo">
          <span>Tu dinero, en dólares</span>
          <input id="lig-dinero" inputMode="decimal" autoComplete="off" value={dinero} onChange={(e) => setDinero(e.target.value)} />
          <small>Mueves {num(posicion, 0)} $ (tope: 100.000)</small>
        </label>

        <label htmlFor="lig-nivel" className="lig-campo">
          <span>Multiplicas por</span>
          <select id="lig-nivel" value={apalancamiento} onChange={(e) => setNivel(Number(e.target.value))}>
            {NIVELES.filter((n) => n <= m.maximo).map((n) => (
              <option key={n} value={n}>{n}x</option>
            ))}
          </select>
          <small>El límite para particulares en la UE con cripto: 2x</small>
        </label>
      </div>

      <div className="lig-calc-modos" role="group" aria-label="Cuánto tiempo la dejas abierta" style={{ marginTop: 16 }}>
        {PLAZOS.map((p) => (
          <BotonGuia key={p.dias} tipo="opcion" aria-pressed={dias === p.dias} onClick={() => setDias(p.dias)}>
            {p.rotulo}
          </BotonGuia>
        ))}
      </div>

      <div className="lig-calc-resultados" aria-live="polite">
        <div className="es-principal">
          <span>{total >= 0 ? "Te cuesta en total" : "Cobras en total"}</span>
          <strong>{num(Math.abs(total), 2)} $</strong>
          <small>El {num(parte, 1)} % de tu dinero, si el precio no se mueve</small>
        </div>
        <div>
          <span>De dónde sale</span>
          <strong>{num(Math.abs(financiacion), 2)} $</strong>
          <small>
            de financiación, que {financiacion >= 0 ? "pagas" : "cobras"}. Más {num(diferencia, 2)} $ de diferencia entre
            comprar y vender
          </small>
        </div>
        <div className="es-cero">
          <span>Lo pierdes casi todo si</span>
          <strong>{lado === "alza" ? "baja" : "sube"} un {num(limite, 1)} %</strong>
          <small>Ahí te cierran la apuesta, sin preguntar</small>
        </div>
      </div>

      <p className="lig-calc-nota">
        Usa la financiación media de los 30 días anteriores al 27 de diciembre de 2026 y el libro de órdenes de ese día. La
        financiación cambia cada hora y puede darse la vuelta. El límite no la descuenta, así que en la práctica llega algo
        antes.
      </p>
    </div>
  );
}
