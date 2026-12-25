"use client";

import {
  ResponsiveContainer, BarChart, Bar, LineChart, Line, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ReferenceLine, Text,
} from "recharts";
import { Marco, useEnVista, formatear, type Formato } from "./comun";

/**
 * Gráfico animado. Se pinta al entrar en pantalla —no antes—, así la
 * animación de Recharts la ve el alumno en vez de ocurrir fuera de su vista.
 *
 * datos: {
 *   tipo: "barras" | "linea" | "area",
 *   titulo, subtitulo?, nota?,
 *   formato?: "eur" | "pct" | "num",
 *   apilado?: boolean,               // solo barras y área
 *   datos: [{ etiqueta: "2024", ventas: 120, compras: 80 }, …],
 *   series: [{ clave: "ventas", nombre: "Ventas", color?: "#e6b455" }, …]
 * }
 */

export interface DatosGrafico {
  tipo: "barras" | "linea" | "area";
  titulo?: string;
  subtitulo?: string;
  nota?: string;
  formato?: Formato;
  apilado?: boolean;
  datos: Record<string, string | number>[];
  series: { clave: string; nombre: string; color?: string }[];
}

// El color del curso primero; después, los de la web en su tono oscuro.
const PALETA = ["var(--au-c)", "#c65f00", "#137a52", "#b8334b", "#5642d6", "#1a7fb0"];
const TINTA = "#1d1b33";
const TINTA_2 = "#5d5a75";
const LINEA = "#d9d6ea";

export function validarGrafico(d: unknown): d is DatosGrafico {
  const x = d as DatosGrafico;
  return !!x && ["barras", "linea", "area"].includes(x.tipo) && Array.isArray(x.datos) && Array.isArray(x.series) && x.series.length > 0;
}

/** El nombre de una barra, partido en líneas a lo ancho de su columna. Las props las pone Recharts. */
function EtiquetaLarga({ x = 0, y = 0, width = 0, visibleTicksCount = 1, payload }: {
  x?: number; y?: number; width?: number; visibleTicksCount?: number; payload?: { value: string };
}) {
  return (
    <Text x={x} y={y + 2} width={width / visibleTicksCount - 8} textAnchor="middle" verticalAnchor="start" fill={TINTA_2} fontSize={13} fontWeight={700} lineHeight="1.25em">
      {payload?.value}
    </Text>
  );
}

export default function Grafico({ datos: g }: { datos: DatosGrafico }) {
  const { ref, visto } = useEnVista<HTMLDivElement>();
  const fmt = (v: number) => formatear(v, g.formato);
  // Los datos traen tonos claros, pensados para otro fondo: sobre blanco se oscurecen.
  const color = (i: number) => {
    const propio = g.series[i].color;
    return propio ? `color-mix(in srgb, ${propio} 72%, #1d1b33)` : PALETA[i % PALETA.length];
  };

  const comunes = {
    data: g.datos,
    margin: { top: 8, right: 12, left: 4, bottom: 0 },
  };
  // Con pocas barras de nombre largo se escriben todos, en varias líneas.
  const largas = g.tipo === "barras" && g.datos.length <= 6 && g.datos.some((d) => String(d.etiqueta).length > 9);
  // En una lista y no en un fragmento: Recharts 2 no mira dentro de los
  // fragmentos con React 19, y el gráfico salía sin ejes.
  const ejes = [
    <CartesianGrid key="rejilla" stroke={LINEA} vertical={false} />,
    largas ? (
      <XAxis key="x" dataKey="etiqueta" interval={0} height={94} tick={<EtiquetaLarga />} axisLine={false} tickLine={false} />
    ) : (
      <XAxis key="x" dataKey="etiqueta" tick={{ fill: TINTA_2, fontSize: 13, fontWeight: 700 }} axisLine={false} tickLine={false} />
    ),
    <YAxis
      key="y"
      tickFormatter={fmt}
      tick={{ fill: TINTA_2, fontSize: 13, fontWeight: 700 }}
      axisLine={false}
      tickLine={false}
      width={58}
    />,
    <Tooltip
      key="aviso"
      formatter={(v) => fmt(Number(v))}
      contentStyle={{ background: "#fff", border: `1px solid ${LINEA}`, borderRadius: 12, fontSize: 14, fontWeight: 700, color: TINTA }}
      labelStyle={{ color: TINTA_2, fontWeight: 800 }}
      cursor={{ fill: "rgba(86, 66, 214, 0.07)", stroke: LINEA }}
    />,
    g.series.length > 1 && <Legend key="leyenda" formatter={(v) => <span style={{ color: TINTA }}>{v}</span>} wrapperStyle={{ fontSize: 14, fontWeight: 700, paddingTop: 10 }} />,
    g.tipo === "barras" && <ReferenceLine key="cero" y={0} stroke={TINTA} />,
  ];

  return (
    <Marco clase="grafico" titulo={g.titulo} subtitulo={g.subtitulo}>
      <div ref={ref} className="au-grafico">
        {visto && (
          <ResponsiveContainer width="100%" height={280}>
            {g.tipo === "barras" ? (
              <BarChart {...comunes}>
                {ejes}
                {g.series.map((s, i) => (
                  <Bar
                    key={s.clave}
                    dataKey={s.clave}
                    name={s.nombre}
                    fill={color(i)}
                    maxBarSize={64}
                    radius={[4, 4, 0, 0]}
                    stackId={g.apilado ? "a" : undefined}
                    animationDuration={1100}
                    animationBegin={i * 180}
                  />
                ))}
              </BarChart>
            ) : g.tipo === "linea" ? (
              <LineChart {...comunes}>
                {ejes}
                {g.series.map((s, i) => (
                  <Line
                    key={s.clave}
                    type="monotone"
                    dataKey={s.clave}
                    name={s.nombre}
                    stroke={color(i)}
                    strokeWidth={3}
                    dot={{ r: 4, fill: "#fff", stroke: color(i), strokeWidth: 2.5 }}
                    animationDuration={1400}
                    animationBegin={i * 200}
                  />
                ))}
              </LineChart>
            ) : (
              <AreaChart {...comunes}>
                {ejes}
                {g.series.map((s, i) => (
                  <Area
                    key={s.clave}
                    type="monotone"
                    dataKey={s.clave}
                    name={s.nombre}
                    stroke={color(i)}
                    fill={color(i)}
                    fillOpacity={0.16}
                    strokeWidth={3}
                    stackId={g.apilado ? "a" : undefined}
                    animationDuration={1400}
                    animationBegin={i * 200}
                  />
                ))}
              </AreaChart>
            )}
          </ResponsiveContainer>
        )}
      </div>
      {g.nota && <p className="au-bloque-nota">{g.nota}</p>}
    </Marco>
  );
}
