"use client";

import { useState } from "react";
import BotonGuia from "@/components/guias/BotonGuia";

/**
 * «¿Cuánto valen de verdad mis Pi?»: separa el saldo en lo que se puede vender
 * hoy, lo que sigue bloqueado y lo que solo son puntos de la app.
 *
 *   vendible = (libres − comisión de red) × precio × (1 − comisión del exchange)
 *
 * Comisión de red: 0,01 PI por operación (API de la cadena, 27-12-2026).
 * Precio de hoy, máximo y caída de un año: CoinGecko, 27-12-2026. El de hace un
 * año sale de deshacer esa caída del 69,6 %: 0,0531 / 0,304 = 0,17 €.
 * Mínimos de venta: 100 PI en Kraken y 10 en OKX (sus API, ese día).
 */
const COMISION_RED = 0.01;
const PRECIOS = [
  { rotulo: "Hoy", valor: "0,0528" },
  { rotulo: "Hace un año", valor: "0,17" },
  { rotulo: "Máximo de 2025", valor: "2,84" },
];

const num = (n: number, dec: number) =>
  n.toLocaleString("es-ES", { minimumFractionDigits: dec, maximumFractionDigits: dec, useGrouping: true });

function leer(texto: string, tope: number): number {
  const limpio = texto.trim();
  const n = Number(limpio.includes(",") ? limpio.replace(/\./g, "").replace(",", ".") : limpio);
  return Number.isFinite(n) && n > 0 ? Math.min(n, tope) : 0;
}

export default function GuidePiValor() {
  const [libres, setLibres] = useState("300");
  const [bloqueados, setBloqueados] = useState("350");
  const [app, setApp] = useState("1320");
  const [precio, setPrecio] = useState("0,0528");
  const [comision, setComision] = useState(1);

  const l = leer(libres, 1e9);
  const b = leer(bloqueados, 1e9);
  const a = leer(app, 1e9);
  const p = leer(precio, 1e6);

  const hoy = Math.max(0, l - COMISION_RED) * p * (1 - comision / 100);
  const luego = b * p;
  const total = (l + b + a) * p;

  const aviso =
    l > 0 && l < 10
      ? "Con menos de 10 PI libres no llegas a la venta mínima de OKX ni a la de Kraken."
      : l >= 10 && l < 100
        ? "Con menos de 100 PI libres no llegas a la venta mínima de Kraken. En OKX son 10."
        : null;

  return (
    <div className="pi-calc">
      <p className="pi-calc-ayuda">Copia los saldos de tu cartera y de la app de minar</p>

      <div className="pi-calc-campos">
        <label htmlFor="pi-libres" className="pi-campo">
          <span>PI migrados y libres</span>
          <input id="pi-libres" inputMode="decimal" autoComplete="off" value={libres} onChange={(e) => setLibres(e.target.value)} />
          <small>En la cartera, listos para enviar</small>
        </label>
        <label htmlFor="pi-bloqueados" className="pi-campo">
          <span>PI migrados y bloqueados</span>
          <input id="pi-bloqueados" inputMode="decimal" autoComplete="off" value={bloqueados} onChange={(e) => setBloqueados(e.target.value)} />
          <small>En la cartera, con fecha de salida</small>
        </label>
        <label htmlFor="pi-app" className="pi-campo">
          <span>Saldo de la app</span>
          <input id="pi-app" inputMode="decimal" autoComplete="off" value={app} onChange={(e) => setApp(e.target.value)} />
          <small>Transferible y sin verificar, sin migrar</small>
        </label>
        <label htmlFor="pi-comision" className="pi-campo">
          <span>Comisión al vender: {num(comision, 1)} %</span>
          <input id="pi-comision" type="range" min={0} max={5} step={0.1} value={comision} onChange={(e) => setComision(Number(e.target.value))} />
          <small>En Kraken, la venta instantánea cuesta un 1 %, o hasta 2 dólares si es pequeña</small>
        </label>
        <div className="pi-campo pi-campo--ancho">
          <label htmlFor="pi-precio">Precio de 1 PI, en euros</label>
          <div className="pi-precio">
            <input id="pi-precio" inputMode="decimal" autoComplete="off" value={precio} onChange={(e) => setPrecio(e.target.value)} />
            <div className="pi-precio-botones" role="group" aria-label="Precios de referencia">
              {PRECIOS.map((x) => (
                <BotonGuia key={x.valor} tipo="opcion" aria-pressed={precio === x.valor} onClick={() => setPrecio(x.valor)}>
                  {x.rotulo}
                </BotonGuia>
              ))}
            </div>
          </div>
          <small>0,0528 € el 27 de diciembre de 2026, según CoinGecko</small>
        </div>
      </div>

      <div className="pi-calc-resultados" aria-live="polite">
        <div className="es-hoy">
          <span>Puedes vender hoy</span>
          <strong>{num(hoy, 2)} €</strong>
          <small>Por {num(l, 0)} PI libres, con las comisiones restadas</small>
        </div>
        <div className="es-luego">
          <span>Cuando venza el bloqueo</span>
          <strong>{num(luego, 2)} €</strong>
          <small>Solo si el precio sigue igual ese día</small>
        </div>
        <div className="es-puntos">
          <span>Saldo de la app</span>
          <strong>0 €</strong>
          <small>Son {num(a, 0)} puntos. Valdrán algo solo si llegan a migrar</small>
        </div>
      </div>

      {aviso ? <p className="pi-calc-aviso" role="status">{aviso}</p> : null}

      <p className="pi-calc-nota">
        Multiplicando todo tu saldo por el precio salen {num(total, 2)} €. Es la cuenta que hace casi todo el mundo, y no
        es dinero que tengas. El cálculo descuenta 0,01 PI de comisión de red y no tiene en cuenta los impuestos ni que
        una venta grande baje el precio.
      </p>
    </div>
  );
}
