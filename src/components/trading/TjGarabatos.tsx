/**
 * Los garabatos del fondo del Diario de Trading (30-11-2026, pedido por el
 * admin: como los de la página de Logros, pero de lo suyo). Dinero, apuntes y
 * estadísticas dibujados «a mano» por los márgenes: monedas, billetes, velas,
 * gráficos, porcentajes, un lápiz, una hoja de notas… Van detrás de todo, no
 * se pueden pulsar y no los lee nadie.
 *
 * Los trazos son SVG escritos a mano (sin librería), para que sean siempre los
 * mismos en el servidor y en el navegador. El sitio, el tamaño y el color de
 * cada uno, en diario.css (`.djg-*`).
 */

type Garabato = {
  /** Su clase de posición en diario.css. */
  id: string;
  /** Su lienzo: ancho y alto del viewBox. */
  caja: [number, number];
  trazos: string[];
};

const GARABATOS: Garabato[] = [
  // ── Dinero ──
  { id: "moneda", caja: [100, 100], trazos: [
    "M50 10c-24-1-41 17-40 40s19 41 42 40 40-19 39-42-18-38-41-38",
    "M61 37c-4-7-21-6-22 4-1 12 23 8 23 20 0 10-19 11-24 3", "M50 26v48",
  ] },
  { id: "billete", caja: [140, 100], trazos: [
    "M12 28c38-3 78-3 116 0l1 44c-39 3-78 3-117 0z",
    "M70 38c-8 0-13 5-13 12s5 12 13 12 13-5 13-12-5-12-13-12", "M27 41v19M113 41v19",
  ] },
  { id: "dolar", caja: [70, 100], trazos: [
    "M51 27c-6-10-33-9-33 8 0 20 37 12 37 32 0 16-29 18-39 5", "M35 8v84",
  ] },
  { id: "bolsa", caja: [100, 100], trazos: [
    "M38 30c-18 14-28 30-26 46 2 12 14 16 38 16s36-4 38-16c2-16-8-32-26-46",
    "M36 30h28l6-18c-8 4-12-2-20 2-8-4-12 2-20-2z",
    "M57 55c-3-5-14-4-14 3 0 9 16 5 16 14 0 7-12 8-17 2", "M50 47v35",
  ] },
  { id: "monedas", caja: [110, 100], trazos: [
    "M14 76c0-8 16-12 34-12s34 4 34 12-16 12-34 12-34-4-34-12z", "M14 62c0-8 16-12 34-12s34 4 34 12",
    "M14 48c0-8 16-12 34-12s34 4 34 12", "M14 48v28M82 48v28", "M90 22l4 9 9 2-8 6 2 10-8-5-9 5 3-10-8-6 10-2z",
  ] },
  // ── Estadísticas ──
  { id: "velas", caja: [120, 100], trazos: [
    "M24 20v20M16 40h16v36H16zM24 76v18", "M60 8v16M52 24h16v44H52zM60 68v22", "M96 32v14M88 46h16v30H88zM96 76v16",
  ] },
  { id: "linea", caja: [140, 100], trazos: [
    "M10 8v82h124", "M20 78l24-22 20 14 28-36 18 10 20-28", "M112 14l19 1-2 19",
  ] },
  { id: "barras", caja: [110, 100], trazos: [
    "M8 94h96", "M20 94V66h14v28", "M48 94V44h14v50", "M76 94V20h14v74",
  ] },
  { id: "porcentaje", caja: [90, 90], trazos: [
    "M70 14L20 78",
    "M26 16c-7 0-12 5-12 12s5 12 12 12 12-5 12-12-5-12-12-12", "M64 52c-7 0-12 5-12 12s5 12 12 12 12-5 12-12-5-12-12-12",
  ] },
  { id: "tarta", caja: [100, 100], trazos: [
    "M50 10c-23 0-40 18-40 40s18 40 40 40 40-18 40-40-17-40-40-40", "M50 50V10", "M50 50l34 22", "M50 50L18 74",
  ] },
  { id: "tendencia", caja: [120, 100], trazos: [
    "M10 90l28-30 16 14 32-44", "M64 30l24-2 2 24",
  ] },
  { id: "diana", caja: [100, 100], trazos: [
    "M50 10c-22 0-40 18-40 40s18 40 40 40 40-18 40-40-18-40-40-40",
    "M50 26c-13 0-24 11-24 24s11 24 24 24 24-11 24-24-11-24-24-24",
    "M50 42c-4 0-8 4-8 8s4 8 8 8 8-4 8-8-4-8-8-8",
  ] },
  { id: "masmenos", caja: [90, 90], trazos: ["M24 10v28", "M10 24h28", "M52 66h28"] },
  // ── Apuntes ──
  { id: "lapiz", caja: [120, 120], trazos: ["M18 102l8-28 58-58 20 20-58 58z", "M26 74l20 20", "M72 28l20 20"] },
  { id: "nota", caja: [100, 100], trazos: ["M22 10h44l16 16v64H22z", "M66 10v16h16", "M34 42h34", "M34 56h34", "M34 70h22"] },
  { id: "check", caja: [90, 90], trazos: ["M12 48l22 24c12-26 28-44 46-58"] },
  { id: "subrayado", caja: [140, 60], trazos: ["M8 20c40-6 84-8 124-2", "M14 40c36-6 70-6 104-2"] },
  { id: "bombilla", caja: [100, 100], trazos: [
    "M50 10c-17 0-30 13-30 29 0 11 6 18 12 25v10h36V64c6-7 12-14 12-25 0-16-13-29-30-29z", "M40 86h20", "M44 94h12",
  ] },
  { id: "calculadora", caja: [100, 120], trazos: [
    "M22 10h56v100H22z", "M32 22h36v18H32z",
    "M36 56h4M50 56h4M64 56h4", "M36 72h4M50 72h4M64 72h4", "M36 88h4M50 88h4M64 88h4",
  ] },
  { id: "estrella", caja: [60, 60], trazos: ["M30 6l6 17 18 1-14 11 5 18-15-10-15 10 5-18-14-11 18-1z"] },
];

export default function TjGarabatos() {
  return (
    <div className="djg" aria-hidden="true">
      {GARABATOS.map(g => (
        <svg key={g.id} className={`djg-${g.id}`} viewBox={`0 0 ${g.caja[0]} ${g.caja[1]}`} fill="none">
          {g.trazos.map((d, i) => <path key={i} d={d} />)}
        </svg>
      ))}
    </div>
  );
}
