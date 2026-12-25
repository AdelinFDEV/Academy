"use client";

import { useMemo, useState } from "react";
import { Campo, Marco, Resultados, formatear } from "./comun";

/**
 * Simulador FIFO: se venden primero las unidades que se compraron primero.
 * El alumno elige cuánto vende y a qué precio, y ve qué lotes se consumen
 * —la barra de cada lote se llena con lo vendido— y la ganancia que sale.
 *
 * Las comisiones, si las hay, suman al coste de la compra y restan del valor
 * de la venta, que es como se computan.
 *
 * datos: {
 *   titulo, activo: "BTC",
 *   compras: [{ fecha: "Mar 2021", cantidad: 0.5, precio: 45000, comision?: 20 }, …],
 *   venta: { cantidad: 0.7, precio: 60000, comision?: 30 }
 * }
 */

export interface DatosFifo {
  titulo: string;
  activo: string;
  compras: { fecha: string; cantidad: number; precio: number; comision?: number }[];
  venta: { cantidad: number; precio: number; comision?: number };
}

export function validarFifo(d: unknown): d is DatosFifo {
  const x = d as DatosFifo;
  return !!x && typeof x.activo === "string" && Array.isArray(x.compras) && x.compras.length > 0 && !!x.venta
    && x.compras.every((c) => c.cantidad > 0 && c.precio > 0);
}

export default function SimuladorFifo({ datos }: { datos: DatosFifo }) {
  const totalComprado = datos.compras.reduce((s, c) => s + c.cantidad, 0);
  const [cantidad, setCantidad] = useState(Math.min(datos.venta.cantidad, totalComprado));
  const [precio, setPrecio] = useState(datos.venta.precio);

  const calculo = useMemo(() => {
    let queda = cantidad;
    const lotes = datos.compras.map((c) => {
      const usada = Math.max(0, Math.min(c.cantidad, queda));
      queda -= usada;
      // La comisión de la compra se reparte en proporción a lo que se vende del lote.
      const coste = usada * c.precio + (c.comision ?? 0) * (usada / c.cantidad);
      return { ...c, usada, coste };
    });
    const coste = lotes.reduce((s, l) => s + l.coste, 0);
    const venta = cantidad * precio - (cantidad > 0 ? datos.venta.comision ?? 0 : 0);
    return { lotes, coste, venta, resultado: venta - coste };
  }, [cantidad, precio, datos]);

  const r = Math.round(calculo.resultado * 100) / 100;

  return (
    <Marco clase="calculadora" titulo={datos.titulo} subtitulo="Cambia cuánto vendes y a qué precio: los lotes se consumen del más antiguo al más nuevo.">
      <div className="au-campos">
        <Campo
          rotulo={`Vendes (${datos.activo})`}
          max={totalComprado}
          step="any"
          value={cantidad}
          onChange={(e) => setCantidad(Math.max(0, Math.min(totalComprado, Number(e.target.value) || 0)))}
        />
        <Campo
          rotulo={`A (€ por ${datos.activo})`}
          step="any"
          value={precio}
          onChange={(e) => setPrecio(Math.max(0, Number(e.target.value) || 0))}
        />
      </div>

      <ol className="au-lotes">
        {calculo.lotes.map((l, i) => (
          <li key={i}>
            <p><strong>Lote {i + 1}</strong> · {l.fecha}</p>
            <p>{formatear(l.cantidad)} {datos.activo} a {formatear(l.precio, "eur")}</p>
            <span className="dn-barra" aria-hidden="true"><i style={{ width: `${(l.usada / l.cantidad) * 100}%` }} /></span>
            <p className="au-suave">
              {l.usada > 0
                ? `Se venden ${formatear(l.usada)} ${datos.activo} · coste ${formatear(Math.round(l.coste * 100) / 100, "eur")}`
                : "No se toca"}
            </p>
          </li>
        ))}
      </ol>

      <Resultados
        datos={[
          { rotulo: "Valor de transmisión", valor: formatear(Math.round(calculo.venta * 100) / 100, "eur") },
          { rotulo: "Valor de adquisición (FIFO)", valor: formatear(Math.round(calculo.coste * 100) / 100, "eur") },
          { rotulo: r >= 0 ? "Ganancia patrimonial" : "Pérdida patrimonial", valor: formatear(r, "eur"), signo: r >= 0 ? "sube" : "baja" },
        ]}
      />
    </Marco>
  );
}
