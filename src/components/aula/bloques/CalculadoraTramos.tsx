"use client";

import { useMemo, useState } from "react";
import { Campo, Marco, Resultados, formatear } from "./comun";

/**
 * Calculadora de una escala por tramos (un impuesto progresivo): el alumno
 * mueve la cantidad y ve, tramo a tramo, cuánto paga en cada uno.
 * Sirve para cualquier escala; los tramos vienen en los datos.
 *
 * datos: {
 *   titulo, etiqueta: "Ganancia del año",
 *   tramos: [{ hasta: 6000, tipo: 19 }, { hasta: 50000, tipo: 21 }, …, { hasta: null, tipo: 30 }],
 *   valorInicial: 12000, max: 400000, paso?: 500, nota?
 * }
 */

export interface DatosTramos {
  titulo: string;
  etiqueta: string;
  tramos: { hasta: number | null; tipo: number }[];
  valorInicial: number;
  max: number;
  paso?: number;
  nota?: string;
}

export function validarTramos(d: unknown): d is DatosTramos {
  const x = d as DatosTramos;
  return !!x && Array.isArray(x.tramos) && x.tramos.length > 0 && typeof x.max === "number"
    && x.tramos.every((t) => typeof t.tipo === "number" && (t.hasta === null || typeof t.hasta === "number"));
}

export default function CalculadoraTramos({ datos }: { datos: DatosTramos }) {
  const [valor, setValor] = useState(datos.valorInicial);

  const desglose = useMemo(() => {
    let desde = 0;
    return datos.tramos.map((t) => {
      const techo = t.hasta ?? Infinity;
      const base = Math.max(0, Math.min(valor, techo) - desde);
      const fila = { desde, hasta: t.hasta, tipo: t.tipo, base, cuota: (base * t.tipo) / 100 };
      desde = techo;
      return fila;
    });
  }, [valor, datos.tramos]);

  const cuota = desglose.reduce((s, f) => s + f.cuota, 0);
  const efectivo = valor > 0 ? (cuota / valor) * 100 : 0;

  return (
    <Marco clase="calculadora" titulo={datos.titulo}>
      <Campo
        rotulo={datos.etiqueta}
        max={datos.max}
        step={datos.paso ?? 100}
        value={valor}
        onChange={(e) => setValor(Math.max(0, Math.min(datos.max, Number(e.target.value) || 0)))}
      />
      <input
        className="au-deslizador"
        type="range"
        min={0}
        max={datos.max}
        step={datos.paso ?? 100}
        value={valor}
        onChange={(e) => setValor(Number(e.target.value))}
        aria-label={datos.etiqueta}
      />

      <Resultados
        datos={[
          { rotulo: "Pagas en total", valor: formatear(Math.round(cuota * 100) / 100, "eur") },
          { rotulo: "Tipo efectivo", valor: formatear(Math.round(efectivo * 100) / 100, "pct") },
        ]}
      />

      <div className="dn-tabla-caja">
        <table className="dn-tabla au-tramos">
          <thead>
            <tr><th>Tramo</th><th>Tipo</th><th>Base en el tramo</th><th>Cuota</th></tr>
          </thead>
          <tbody>
            {desglose.map((f, i) => (
              <tr key={i} className={f.base > 0 ? "is-activo" : undefined}>
                <td>
                  {f.hasta === null ? `Más de ${formatear(f.desde, "eur")}` : `${formatear(f.desde, "eur")} – ${formatear(f.hasta, "eur")}`}
                  {/* Cuánto de este tramo se ha llenado. El último no tiene techo: se mide contra el máximo. */}
                  <span className="dn-barra" aria-hidden="true">
                    <i style={{ width: `${Math.min(100, (f.base / Math.max(1, (f.hasta ?? datos.max) - f.desde)) * 100)}%` }} />
                  </span>
                </td>
                <td>{formatear(f.tipo, "pct")}</td>
                <td>{formatear(f.base, "eur")}</td>
                <td>{formatear(f.cuota, "eur")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {datos.nota && <p className="au-bloque-nota">{datos.nota}</p>}
    </Marco>
  );
}
