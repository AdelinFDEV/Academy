"use client";

import { useState } from "react";
import BotonGuia from "@/components/guias/BotonGuia";

/**
 * Simulador de la curva de Pump.fun: compra el creador, compras tú, compran
 * otros y, según quién venda antes que tú, sales con más o con menos.
 *
 * Producto constante, x · y = k, con las reservas virtuales con las que arranca
 * cada moneda: 30 SOL y 1.073 millones de tokens (cuenta Global del programa en
 * Solana, leída el 27-12-2026). La comisión es la de la web y la app: 1,25 % de
 * la curva más 0,45 % de la plataforma, en cada compra y en cada venta
 * (pump.fun/docs/fees). No cuenta la comisión de red ni el recargo del primer
 * bloque. Los topes de los controles suman 4.500 €, por debajo de los 85 SOL con
 * los que la moneda se gradúa: si SOL baja de unos 53 €, hay que bajarlos.
 * Al revisar la guía se cambian SOL_EUR y COMISION, y los ejemplos del texto.
 */
const SOL_EUR = 56.27;
const COMISION = 0.017;
const SOL_INICIAL = 30;
const TOKENS_INICIAL = 1073;

const SALIDAS = [
  { id: "nadie", rotulo: "Nadie", creador: false, otros: 0 },
  { id: "creador", rotulo: "Solo el creador", creador: true, otros: 0 },
  { id: "mitad", rotulo: "El creador y la mitad", creador: true, otros: 0.5 },
  { id: "todos", rotulo: "Todos", creador: true, otros: 1 },
] as const;

const num = (n: number, dec = 0) =>
  n.toLocaleString("es-ES", { minimumFractionDigits: dec, maximumFractionDigits: dec, useGrouping: "always" });

function simular(creador: number, tu: number, otros: number, salida: (typeof SALIDAS)[number]) {
  let sol = SOL_INICIAL;
  let tokens = TOKENS_INICIAL;
  let comisiones = 0;

  const comprar = (euros: number) => {
    comisiones += euros * COMISION;
    const k = sol * tokens;
    sol += (euros * (1 - COMISION)) / SOL_EUR;
    const quedan = k / sol;
    const recibe = tokens - quedan;
    tokens = quedan;
    return recibe;
  };
  const vender = (cantidad: number) => {
    const k = sol * tokens;
    tokens += cantidad;
    const quedan = k / tokens;
    const bruto = (sol - quedan) * SOL_EUR;
    sol = quedan;
    comisiones += bruto * COMISION;
    return bruto * (1 - COMISION);
  };

  const delCreador = comprar(creador);
  const tuyos = comprar(tu);
  const deOtros = comprar(otros);
  const enPantalla = tuyos * (sol / tokens) * SOL_EUR;
  const sacaCreador = salida.creador ? vender(delCreador) : 0;
  vender(deOtros * salida.otros);
  const sacas = vender(tuyos);
  return { enPantalla, sacaCreador, sacas, comisiones };
}

export default function GuidePumpFunCurva() {
  const [creador, setCreador] = useState(300);
  const [tu, setTu] = useState(100);
  const [otros, setOtros] = useState(500);
  const [salidaId, setSalidaId] = useState<(typeof SALIDAS)[number]["id"]>("todos");

  const salida = SALIDAS.find((s) => s.id === salidaId) ?? SALIDAS[0];
  const r = simular(creador, tu, otros, salida);
  const resultado = r.sacas - tu;

  return (
    <div className="pmp-calc">
      <p className="pmp-calc-ayuda">Una moneda recién creada. Compran en este orden:</p>
      <div className="pmp-calc-campos">
        <label htmlFor="pmp-creador" className="pmp-campo">
          <span>1. El creador: {num(creador)} €</span>
          <input id="pmp-creador" type="range" min={0} max={1000} step={50} value={creador} aria-valuetext={`${num(creador)} euros`} onChange={(e) => setCreador(Number(e.target.value))} />
          <small>Compra el primero, al precio más bajo</small>
        </label>
        <label htmlFor="pmp-tu" className="pmp-campo">
          <span>2. Tú: {num(tu)} €</span>
          <input id="pmp-tu" type="range" min={10} max={500} step={10} value={tu} aria-valuetext={`${num(tu)} euros`} onChange={(e) => setTu(Number(e.target.value))} />
          <small>Lo que metes, con la comisión incluida</small>
        </label>
        <label htmlFor="pmp-otros" className="pmp-campo">
          <span>3. Otros: {num(otros)} €</span>
          <input id="pmp-otros" type="range" min={0} max={3000} step={100} value={otros} aria-valuetext={`${num(otros)} euros`} onChange={(e) => setOtros(Number(e.target.value))} />
          <small>Entre todos, después de ti</small>
        </label>
      </div>

      <p className="pmp-calc-ayuda pmp-calc-ayuda--salida">¿Quién vende antes que tú?</p>
      <div className="pmp-calc-modos" role="group" aria-label="Quién vende antes que tú">
        {SALIDAS.map((s) => (
          <BotonGuia key={s.id} tipo="opcion" aria-pressed={salidaId === s.id} onClick={() => setSalidaId(s.id)}>
            {s.rotulo}
          </BotonGuia>
        ))}
      </div>

      <div className="pmp-calc-resultados" aria-live="polite">
        <div className="es-pantalla">
          <span>Lo que ves en pantalla</span>
          <strong>{num(r.enPantalla, 2)} €</strong>
          <small>Antes de que nadie venda</small>
        </div>
        <div className={resultado < 0 ? "es-pierde" : "es-gana"}>
          <span>Lo que sacas al vender</span>
          <strong>{num(r.sacas, 2)} €</strong>
          <small>{resultado < 0 ? "Pierdes" : "Ganas"} {num(Math.abs(resultado), 2)} €</small>
        </div>
        <div className="es-creador">
          <span>Lo que saca el creador</span>
          <strong>{salida.creador ? `${num(r.sacaCreador, 2)} €` : "—"}</strong>
          <small>{salida.creador ? `Puso ${num(creador)} €` : "Todavía no ha vendido"}</small>
        </div>
      </div>

      <p className="pmp-calc-nota">
        Comisiones pagadas entre todos: <strong>{num(r.comisiones, 2)} €</strong>. Es la fórmula de la curva, con SOL a
        56,27 € y el 1,70 % en cada compra y cada venta. No es una previsión: ninguna moneda te avisa de quién va a
        vender primero.
      </p>
    </div>
  );
}
