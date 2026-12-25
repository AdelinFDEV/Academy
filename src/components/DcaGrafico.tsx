"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { X } from "lucide-react";
import type { CompraCalculada } from "@/lib/dca";
import { pctSigno, tono, usd as dolares, usdSigno } from "@/app/portfolio/cifras";

interface Props {
  /** Las compras realizadas, en cualquier orden: aquí se ordenan por fecha. */
  compras: CompraCalculada[];
  precioMedio: number;
  /** `null` si CoinGecko no respondió: entonces no hay línea de hoy ni colores. */
  precioActual: number | null;
}

/** Medidas internas del gráfico, en unidades del viewBox. */
const ANCHO = 1000;
const ALTO = 300;

const usd = (n: number, dec = 0) => dolares(n, dec);

const fechaLarga = (iso: string) =>
  new Date(iso + "T00:00:00Z").toLocaleDateString("es-ES", {
    day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
  });

/** «29 jun 2026», para las cifras de abajo. */
const fechaCorta = (iso: string) =>
  new Date(iso + "T00:00:00Z").toLocaleDateString("es-ES", {
    day: "numeric", month: "short", year: "numeric", timeZone: "UTC",
  });

const MESES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sept", "oct", "nov", "dic"];

/** Un número «redondo» para las marcas del eje: 1, 2, 2,5 o 5 por potencia de 10. */
function pasoRedondo(rango: number, marcas: number): number {
  const bruto = rango / marcas;
  const pot = Math.pow(10, Math.floor(Math.log10(bruto)));
  const n = bruto / pot;
  const base = n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10;
  return base * pot;
}

/**
 * El gráfico del DCA de Bitcoin: el precio pagado en cada compra a lo largo
 * del tiempo, frente al precio medio y al de hoy.
 *
 * Hecho el 04-11-2026 para sustituir al primero, que repartía las compras por
 * su posición en la lista y no por su fecha (con huecos entre compras, el
 * tiempo salía deformado) y no tenía ejes. Este:
 *
 *  · Pone cada compra en su fecha real, con los meses abajo y la escala de
 *    precios a la izquierda.
 *  · Marca cada compra en verde si hoy va en ganancias y en rojo si va en
 *    pérdidas: se ve de un vistazo qué compras están por debajo del precio
 *    actual.
 *  · Al pasar el ratón (o el dedo) enseña la compra más cercana: fecha,
 *    importe, precio, BTC comprados y cómo va hoy.
 *  · Debajo, el resumen: cuántas compras van en ganancias, cuántas se hicieron
 *    por debajo del precio medio, y la más barata y la más cara.
 *
 * Todo sale de las compras reales; nada es estimado.
 */
export default function DcaGrafico({ compras, precioMedio, precioActual }: Props) {
  const lienzo = useRef<HTMLDivElement>(null);
  const [activa, setActiva] = useState<number | null>(null);

  // En el móvil la ficha se queda abierta tras el toque (ver onPointerLeave).
  // Se cierra con su ✕, o tocando en cualquier sitio fuera del gráfico
  // (30-11-2026: no había forma de cerrarla).
  useEffect(() => {
    if (activa === null) return;
    function fuera(e: PointerEvent) {
      if (!lienzo.current?.contains(e.target as Node)) setActiva(null);
    }
    document.addEventListener("pointerdown", fuera);
    return () => document.removeEventListener("pointerdown", fuera);
  }, [activa]);

  const datos = useMemo(() => {
    const puntos = compras
      .filter((c) => c.estado === "realizada")
      .sort((a, b) => a.fecha.localeCompare(b.fecha));
    if (puntos.length < 2) return null;

    const t = puntos.map((c) => Date.parse(c.fecha + "T00:00:00Z"));
    const t0 = t[0];
    const t1 = t[t.length - 1];
    const span = Math.max(t1 - t0, 1);

    // Escala vertical con un margen, y siempre incluyendo el medio y el de hoy.
    const precios = [...puntos.map((c) => c.precio_btc), precioMedio, ...(precioActual ? [precioActual] : [])];
    const min = Math.min(...precios);
    const max = Math.max(...precios);
    // Los bordes van ceñidos a los datos (un 8-10 % de aire) y no a la marca
    // redonda más cercana: con 90k de máximo, el techo saltaba a 100k y dejaba
    // una franja vacía encima de la línea (repaso del 30-11-2026). Las marcas
    // siguen siendo redondas; solo se pintan las que caen dentro.
    const rango = max - min || max * 0.1;
    const paso = pasoRedondo(rango, 4);
    const bajo = min - rango * 0.08;
    const alto = max + rango * 0.1;

    const x = (i: number) => ((t[i] - t0) / span) * ANCHO;
    const y = (v: number) => ALTO - ((v - bajo) / (alto - bajo)) * ALTO;

    const linea = puntos.map((c, i) => `${x(i).toFixed(1)},${y(c.precio_btc).toFixed(1)}`).join(" ");

    // Marcas del eje de precios.
    const marcasY: number[] = [];
    for (let v = Math.ceil(bajo / paso) * paso; v <= alto; v += paso) marcasY.push(v);

    // Un mes por marca; si son muchos, uno de cada dos.
    const marcasX: { pos: number; texto: string }[] = [];
    const d = new Date(t0);
    let cursor = Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 1);
    while (cursor <= t1) {
      const f = new Date(cursor);
      const mes = f.getUTCMonth();
      marcasX.push({
        pos: ((cursor - t0) / span) * 100,
        texto: mes === 0 ? `ene ${String(f.getUTCFullYear()).slice(2)}` : MESES[mes],
      });
      cursor = Date.UTC(f.getUTCFullYear(), mes + 1, 1);
    }
    const marcasXVisibles = marcasX.length > 8 ? marcasX.filter((_, i) => i % 2 === 0) : marcasX;

    const enGanancia = precioActual ? puntos.filter((c) => c.precio_btc < precioActual).length : null;
    const bajoMedia = puntos.filter((c) => c.precio_btc < precioMedio).length;
    const masBarata = puntos.reduce((a, c) => (c.precio_btc < a.precio_btc ? c : a));
    const masCara = puntos.reduce((a, c) => (c.precio_btc > a.precio_btc ? c : a));

    return {
      puntos,
      xs: puntos.map((_, i) => x(i)),
      ys: puntos.map((c) => y(c.precio_btc)),
      linea,
      yMedio: y(precioMedio),
      yActual: precioActual ? y(precioActual) : null,
      marcasY: marcasY.map((v) => ({ v, top: (y(v) / ALTO) * 100 })),
      marcasX: marcasXVisibles,
      enGanancia,
      bajoMedia,
      masBarata,
      masCara,
    };
  }, [compras, precioMedio, precioActual]);

  if (!datos) return null;

  const { puntos } = datos;

  // La compra más cercana al puntero, por su posición horizontal.
  function mover(e: React.PointerEvent<HTMLDivElement>) {
    const r = lienzo.current?.getBoundingClientRect();
    if (!r || !datos) return;
    const fx = ((e.clientX - r.left) / r.width) * ANCHO;
    let mejor = 0;
    for (let i = 1; i < datos.xs.length; i++) {
      if (Math.abs(datos.xs[i] - fx) < Math.abs(datos.xs[mejor] - fx)) mejor = i;
    }
    setActiva(mejor);
  }

  const sel = activa !== null ? puntos[activa] : null;
  const selIzq = activa !== null ? (datos.xs[activa] / ANCHO) * 100 : 0;
  const selArriba = activa !== null ? (datos.ys[activa] / ALTO) * 100 : 0;

  return (
    <section className="pb-franja pb-franja--lila" aria-labelledby="dca-grafico-titulo">
      <div className="pb-in">
        <div className="dn-hoja">
          <div className="dn-hoja-cab">
            <div>
              <h2 id="dca-grafico-titulo" className="dn-h2">Precio pagado en cada compra</h2>
              <p className="dn-sub">
                {puntos.length} compras, del {fechaLarga(puntos[0].fecha)} al {fechaLarga(puntos[puntos.length - 1].fecha)}
              </p>
            </div>
            {/* La leyenda lleva los precios: en el móvil no cabe su columna. */}
            <ul className="dca-leyenda">
              {precioActual && <li className="es-hoy"><i aria-hidden="true" /> Hoy <b>{usd(precioActual)}</b></li>}
              <li className="es-medio"><i aria-hidden="true" /> Precio medio <b>{usd(precioMedio)}</b></li>
            </ul>
          </div>

          <div className="dca-cuerpo">
            <div className="dca-eje-y" aria-hidden="true">
              {datos.marcasY.map((m) => (
                <span key={m.v} style={{ top: `${m.top}%` }}>{(m.v / 1000).toLocaleString("es-ES")}k</span>
              ))}
            </div>

            <div>
              <div
                className="dca-lienzo"
                ref={lienzo}
                onPointerMove={mover}
                onPointerDown={mover}
                // Con el dedo, «leave» llega justo al levantarlo: la ficha se borraba
                // nada más verla. En táctil se queda hasta el siguiente toque.
                onPointerLeave={(e) => { if (e.pointerType === "mouse") setActiva(null); }}
                role="img"
                aria-label={`Precio de Bitcoin en cada una de las ${puntos.length} compras del DCA, frente al precio medio de ${usd(precioMedio)}${precioActual ? ` y al de hoy, ${usd(precioActual)}` : ""}.`}
              >
                <svg viewBox={`0 0 ${ANCHO} ${ALTO}`} preserveAspectRatio="none" aria-hidden="true">
                  {datos.marcasY.map((m) => (
                    <line key={m.v} x1="0" x2={ANCHO} y1={(m.top / 100) * ALTO} y2={(m.top / 100) * ALTO} className="dca-guia" />
                  ))}
                  {datos.yActual !== null && (
                    <line x1="0" x2={ANCHO} y1={datos.yActual} y2={datos.yActual} className="dca-hoy" />
                  )}
                  <line x1="0" x2={ANCHO} y1={datos.yMedio} y2={datos.yMedio} className="dca-medio" />
                  <polyline points={datos.linea} className="dca-linea" />
                </svg>

                {/* Un punto por compra, en HTML: en el SVG estirado saldrían ovalados. */}
                {puntos.map((c, i) => (
                  <span
                    key={c.id}
                    className={`dca-punto${precioActual ? (c.precio_btc < precioActual ? " es-sube" : " es-baja") : ""}${activa === i ? " is-activo" : ""}`}
                    style={{ left: `${(datos.xs[i] / ANCHO) * 100}%`, top: `${(datos.ys[i] / ALTO) * 100}%` }}
                    aria-hidden="true"
                  />
                ))}

                {/* La compra bajo el puntero. */}
                {sel && (
                  <>
                    <span className="dca-cruz" style={{ left: `${selIzq}%` }} aria-hidden="true" />
                    <div
                      className={`dca-ficha${selIzq > 50 ? " a-la-izquierda" : ""}`}
                      style={{ left: `${selIzq}%`, top: `${Math.min(Math.max(selArriba, 30), 70)}%` }}
                    >
                      <button
                        type="button"
                        aria-label="Cerrar el detalle de la compra"
                        onPointerDown={(e) => e.stopPropagation()}
                        onClick={() => setActiva(null)}
                      >
                        <X size={16} aria-hidden="true" />
                      </button>
                      <b className="dca-ficha-fecha">{fechaLarga(sel.fecha)}</b>
                      <span>Precio BTC <b>{usd(sel.precio_btc)}</b></span>
                      <span>Importe <b>{usd(sel.importe, 2)}</b></span>
                      <span>Comprados <b>{sel.btc.toFixed(8).replace(".", ",")} BTC</b></span>
                      {precioActual && (
                        <span className={tono(sel.ganancia)}>
                          Hoy <b>{pctSigno(sel.rentabilidadPct, 1)} · {usdSigno(sel.ganancia, 2)}</b>
                        </span>
                      )}
                    </div>
                  </>
                )}
              </div>

              <div className="dca-eje-x" aria-hidden="true">
                {datos.marcasX.map((m) => (
                  <span key={m.pos} style={{ left: `${m.pos}%` }}>{m.texto}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="dca-bajo">
            {precioActual && (
              <ul className="dca-leyenda dca-leyenda--puntos">
                <li className="es-sube"><i aria-hidden="true" /> Compra en ganancias</li>
                <li className="es-baja"><i aria-hidden="true" /> Compra en pérdidas</li>
              </ul>
            )}
            {/* La pista, según el aparato: en táctil no hay ratón que pasar. */}
            <p className="dca-pista">
              <span className="es-raton">Pasa el ratón por el gráfico para ver cada compra.</span>
              <span className="es-dedo">Toca el gráfico para ver cada compra.</span>
            </p>
          </div>

          {/* ── El resumen ── */}
          <ul className="dn-cifras dca-resumen">
            {datos.enGanancia !== null && (
              <li>
                <span className="dn-rotulo">En ganancias hoy</span>
                <span className="dn-numero">{datos.enGanancia}<small> de {puntos.length}</small></span>
              </li>
            )}
            <li>
              <span className="dn-rotulo">Por debajo del medio</span>
              <span className="dn-numero">{datos.bajoMedia}<small> de {puntos.length}</small></span>
            </li>
            <li>
              <span className="dn-rotulo">La más barata</span>
              <span className="dn-numero">{usd(datos.masBarata.precio_btc)}</span>
              <span className="dn-detalle">{fechaCorta(datos.masBarata.fecha)}</span>
            </li>
            <li>
              <span className="dn-rotulo">La más cara</span>
              <span className="dn-numero">{usd(datos.masCara.precio_btc)}</span>
              <span className="dn-detalle">{fechaCorta(datos.masCara.fecha)}</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
