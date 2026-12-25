"use client";

import { useState, useMemo, useEffect } from "react";
import { Check, ChevronLeft, ChevronRight, Pencil, Plus, Trash2 } from "lucide-react";
import { calcularDCA, type CompraDCA } from "@/lib/dca";
import DcaGrafico from "@/components/DcaGrafico";
import CifraAnimada from "@/components/CifraAnimada";
import Tecla from "@/components/cuaderno/Tecla";
import { ExplicaCartera, SelectorCarteras } from "@/components/PortfoliosTabs";
import VentanaCartera, { VentanaBorrar } from "@/app/portfolio/VentanaCartera";
import { numero, pctSigno, tono, usd, usdSigno } from "@/app/portfolio/cifras";
import { sonar } from "@/lib/sonidos";

interface Props {
  compras: CompraDCA[];
  precioInicial: number | null;
  isAdmin: boolean;
}

/**
 * Compras por página.
 *
 * Con 39 aportaciones y subiendo cada semana, la lista entera obligaba a un
 * scroll larguísimo y empujaba el descargo fuera de la vista. Diez entran de
 * una pantalla y dejan cuatro páginas, que se recorren de un vistazo.
 *
 * Aquí sí se recorta el array de verdad, al revés que en el diccionario: esa
 * página necesitaba los 50 enlaces en el HTML por SEO, y `/portfolio` exige
 * sesión y ni siquiera está en el sitemap.
 */
const POR_PAGINA = 10;

const VACIO = { id: "", fecha: "", importe: "", precio_btc: "", notas: "" };

const pct = (n: number) => pctSigno(n, 1);

const fechaCorta = (iso: string) =>
  new Date(iso + "T00:00:00Z").toLocaleDateString("es-ES", {
    day: "numeric", month: "short", year: "numeric", timeZone: "UTC",
  });

/**
 * El DCA de Bitcoin.
 *
 * Dos cosas que no son negociables en cómo se presenta:
 *
 * 1. **La rentabilidad es la real**, contra el precio de CoinGecko. La
 *    proyección a 200.000 se retiró el 30-11-2026 (pedido por el admin). En el
 *    Excel original TODAS las columnas de rentabilidad usaban los 200.000, así
 *    que ahí «obtenido: 11.445» es lo que se ganaría si Bitcoin llegara, no lo
 *    que se lleva ganado. Enseñar eso como rentabilidad sería anunciar un
 *    +170 % que nadie ha cobrado.
 * 2. **Se enseñan las compras una a una.** Es lo que demuestra que el DCA se ha
 *    seguido de verdad, incluidas las semanas en las que el precio caía.
 *
 * La misma estructura que la cartera spot: el resultado en la franja de tinta,
 * el gráfico (`DcaGrafico`) y las compras en una tabla paginada. Todo sale de
 * las compras reales.
 */
export default function DcaClient({ compras: iniciales, precioInicial, isAdmin }: Props) {
  const [compras, setCompras] = useState(iniciales);
  const [precio, setPrecio] = useState(precioInicial);
  const [form, setForm] = useState(VACIO);
  const [abierto, setAbierto] = useState(false);
  const [guardando, setGuardando] = useState(false);
  const [pagina, setPagina] = useState(1);
  const [error, setError] = useState("");
  const [aBorrar, setABorrar] = useState<CompraDCA | null>(null);

  // Si el precio no llegó en el servidor se reintenta en el cliente: es mejor
  // que enseñar la tabla sin rentabilidad porque CoinGecko tuvo un mal minuto.
  useEffect(() => {
    if (precio !== null) return;
    fetch("https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd")
      .then((r) => r.json())
      .then((j) => { if (j?.bitcoin?.usd) setPrecio(j.bitcoin.usd); })
      .catch(() => {});
  }, [precio]);

  const r = useMemo(() => calcularDCA(compras, precio ?? 0), [compras, precio]);
  const hayPrecio = precio !== null && precio > 0;

  // La más reciente primero: es la que se mira al entrar.
  const ordenadas = useMemo(() => [...r.compras].reverse(), [r.compras]);
  const totalPaginas = Math.max(1, Math.ceil(ordenadas.length / POR_PAGINA));
  // Si se borra la última compra de la última página, `pagina` se queda fuera
  // de rango y la lista saldría vacía sin explicar por qué.
  const actual = Math.min(pagina, totalPaginas);
  const enPantalla = ordenadas.slice((actual - 1) * POR_PAGINA, actual * POR_PAGINA);

  async function guardar() {
    setError("");
    setGuardando(true);
    try {
      const editando = !!form.id;
      const res = await fetch("/api/dca", {
        method: editando ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: form.id || undefined,
          fecha: form.fecha,
          importe: form.importe,
          precio_btc: form.precio_btc,
          notas: form.notas,
        }),
      });
      const json = await res.json().catch(() => null);
      if (!res.ok || !json) { sonar("error"); setError(json?.error ?? "No se pudo guardar."); return; }
      setCompras((prev) => {
        const otras = editando ? prev.filter((c) => c.id !== form.id) : prev;
        return [...otras, json].sort((a, b) => a.fecha.localeCompare(b.fecha));
      });
      setForm(VACIO);
      setAbierto(false);
      sonar("guardado");
    } catch {
      sonar("error");
      setError("Sin conexión. Vuelve a intentarlo.");
    } finally {
      setGuardando(false);
    }
  }

  /** Abre el formulario (vacío para una compra nueva, o con una para editarla) en su ventana. */
  function abrir(datos: typeof VACIO) {
    sonar("abrir");
    setError("");
    setForm(datos);
    setAbierto(true);
  }

  function cerrar() {
    sonar("cerrar");
    setAbierto(false);
    setError("");
  }

  async function borrar(id: string): Promise<string> {
    const res = await fetch(`/api/dca?id=${id}`, { method: "DELETE" }).catch(() => null);
    if (res?.ok) {
      sonar("borrar");
      setCompras((prev) => prev.filter((c) => c.id !== id));
      return "";
    }
    sonar("error");
    return res ? "El servidor no dejó borrarla. Vuelve a intentarlo." : "Sin conexión. Vuelve a intentarlo.";
  }

  if (!compras.length) {
    return (
      <>
        <section className="pb-franja pb-franja--tinta pb-franja--hero" aria-label="DCA de Bitcoin">
          <div className="pb-in">
            <SelectorCarteras en="dca" />
            <ExplicaCartera de="dca" />
          </div>
        </section>
        <section className="pb-franja">
          <div className="pb-in">
            <div className="dn-hoja dn-vacio pv-vacio">
              <h2 className="dn-h2">Todavía no hay ninguna compra cargada en el DCA</h2>
              {isAdmin && <p>Ejecuta <code>scripts/seed-dca-compras.sql</code> en Supabase.</p>}
            </div>
          </div>
        </section>
      </>
    );
  }

  // El ritmo: cada cuántos días se compra de media y cuánto por compra.
  const realizadas = r.compras.filter((c) => c.estado === "realizada");
  const diasEntre = realizadas.length > 1 && r.primera && r.ultima
    ? (Date.parse(r.ultima) - Date.parse(r.primera)) / 86_400_000 / (realizadas.length - 1)
    : null;
  const importeMedio = realizadas.length ? r.invertido / realizadas.length : 0;
  const dias = diasEntre === null ? null : Math.max(1, Math.round(diasEntre));

  // Cuánto está el precio de hoy por encima (o debajo) del precio medio: si
  // está por encima, comprar de forma constante ha salido mejor que el mercado.
  const vsMedio = hayPrecio && r.precioMedio > 0 ? ((r.precioActual - r.precioMedio) / r.precioMedio) * 100 : null;

  return (
    <>
      {/* ── El resultado ── */}
      <section className="pb-franja pb-franja--tinta pb-franja--hero" aria-label="Resumen del DCA de Bitcoin">
        <div className="pb-in">
          <SelectorCarteras en="dca">
            {hayPrecio && <div className="pv-estado"><span>BTC hoy · {usd(r.precioActual, 0)}</span></div>}
          </SelectorCarteras>

          <div className="pv-resumen">
            <div>
              <h2 className="dn-rotulo">Rentabilidad del DCA</h2>
              <span className={`dn-numero dn-numero--grande pv-total ${hayPrecio ? tono(r.ganancia) : ""}`}>
                {hayPrecio ? <CifraAnimada valor={r.rentabilidadPct} formato={pct} /> : "—"}
              </span>
              <p className="pv-desde">
                {hayPrecio
                  ? <><b>{usdSigno(r.ganancia, 0)}</b> · vale hoy <b>{usd(r.valorActual, 0)}</b></>
                  : "Precio de mercado no disponible"}
              </p>
              <ExplicaCartera de="dca" />
            </div>
            <dl className="pv-datos">
              <div>
                <dt>Invertido<small>{realizadas.length} aportaciones</small></dt>
                <dd>{usd(r.invertido, 0)}</dd>
              </div>
              <div>
                <dt>Acumulado<small>BTC en cartera</small></dt>
                <dd>{numero(r.btc, 6)}</dd>
              </div>
              <div>
                <dt>
                  Precio medio
                  <small>
                    {vsMedio === null
                      ? "Sin precio de mercado"
                      : `Hoy, un ${numero(Math.abs(vsMedio), 1)} % ${vsMedio >= 0 ? "por encima" : "por debajo"}`}
                  </small>
                </dt>
                <dd>{usd(r.precioMedio, 0)}</dd>
              </div>
              <div>
                <dt>Ritmo<small>{usd(importeMedio, 0)} por compra, de media</small></dt>
                <dd>{dias === null ? "—" : dias === 1 ? "A diario" : `Cada ${dias} días`}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <DcaGrafico
        compras={r.compras}
        precioMedio={r.precioMedio}
        precioActual={hayPrecio ? r.precioActual : null}
      />

      {/* ── Las compras ── */}
      <section className="pb-franja" aria-labelledby="dca-compras-titulo">
        <div className="pb-in">
          <div className="dn-hoja-cab">
            <h2 id="dca-compras-titulo" className="dn-h2">Todas las compras</h2>
            {isAdmin && (
              <Tecla
                color="amarillo"
                tamano="peq"
                onClick={() => abrir({ ...VACIO, fecha: new Date().toISOString().slice(0, 10) })}
              >
                <Plus size={17} strokeWidth={2.6} aria-hidden="true" /> Añadir compra
              </Tecla>
            )}
          </div>


          {/* Los `role` van a mano, como en la tabla del spot. */}
          <div className="dn-tabla-caja">
            <table className="dn-tabla pv-tabla dca-tabla" role="table">
              <thead role="rowgroup">
                <tr role="row">
                  <th role="columnheader">Fecha</th>
                  <th role="columnheader">Importe</th>
                  <th role="columnheader">Precio BTC</th>
                  <th role="columnheader">BTC</th>
                  <th role="columnheader">Vale hoy</th>
                  <th role="columnheader">Rentabilidad</th>
                  {isAdmin && <th role="columnheader"><span className="sr-only">Acciones</span></th>}
                </tr>
              </thead>
              <tbody role="rowgroup">
                {enPantalla.map((c) => (
                  <tr key={c.id} role="row">
                    <td role="cell" className="es-titulo"><b>{fechaCorta(c.fecha)}</b></td>
                    <td role="cell" data-rotulo="Importe">{usd(c.importe, 2)}</td>
                    <td role="cell" data-rotulo="Precio BTC">{usd(c.precio_btc, 0)}</td>
                    <td role="cell" data-rotulo="BTC">{numero(c.btc, 8)}</td>
                    <td role="cell" data-rotulo="Vale hoy">{hayPrecio ? usd(c.valorActual, 2) : "—"}</td>
                    <td role="cell" className="es-resultado">
                      {hayPrecio ? <b className={tono(c.ganancia)}>{pct(c.rentabilidadPct)}</b> : "—"}
                    </td>
                    {isAdmin && (
                      <td role="cell" className="es-acciones">
                        <button
                          type="button"
                          className="dn-icono"
                          title="Editar"
                          aria-label={`Editar la compra del ${fechaCorta(c.fecha)}`}
                          onClick={() => abrir({ id: c.id, fecha: c.fecha, importe: String(c.importe), precio_btc: String(c.precio_btc), notas: c.notas ?? "" })}
                        >
                          <Pencil size={17} aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          className="dn-icono"
                          title="Borrar"
                          aria-label={`Borrar la compra del ${fechaCorta(c.fecha)}`}
                          onClick={() => { sonar("abrir"); setABorrar(c); }}
                        >
                          <Trash2 size={17} aria-hidden="true" />
                        </button>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {totalPaginas > 1 && (
            <nav className="pv-paginas" aria-label="Páginas de compras">
              <button
                type="button"
                className="dn-icono"
                onClick={() => { sonar("tecla"); setPagina(Math.max(1, actual - 1)); }}
                disabled={actual === 1}
                aria-label="Compras más recientes"
              >
                <ChevronLeft size={20} aria-hidden="true" />
              </button>
              <span aria-live="polite">
                {(actual - 1) * POR_PAGINA + 1}–{Math.min(actual * POR_PAGINA, ordenadas.length)}
                {" "}de {ordenadas.length}
              </span>
              <button
                type="button"
                className="dn-icono"
                onClick={() => { sonar("tecla"); setPagina(Math.min(totalPaginas, actual + 1)); }}
                disabled={actual === totalPaginas}
                aria-label="Compras más antiguas"
              >
                <ChevronRight size={20} aria-hidden="true" />
              </button>
            </nav>
          )}

          <p className="pv-nota dca-pie">
            Importes en dólares. El precio de Bitcoin viene de CoinGecko y se actualiza cada cinco minutos.
          </p>
        </div>
      </section>

      {/* ── El formulario del admin ── */}
      {isAdmin && abierto && (
        <VentanaCartera titulo={form.id ? "Editar compra" : "Nueva compra"} onCerrar={() => { if (!guardando) cerrar(); }}>
          <div className="pv-campos">
            <label className="dn-campo pv-campo-ancho">
              <span className="dn-campo-rotulo">Fecha</span>
              <input className="dn-entrada" type="date" value={form.fecha} onChange={(e) => setForm({ ...form, fecha: e.target.value })} />
            </label>
            <label className="dn-campo">
              <span className="dn-campo-rotulo">Importe ($)</span>
              <input className="dn-entrada" type="number" inputMode="decimal" step="0.01" placeholder="100" value={form.importe} onChange={(e) => setForm({ ...form, importe: e.target.value })} />
            </label>
            <label className="dn-campo">
              <span className="dn-campo-rotulo">Precio de BTC ($)</span>
              <input className="dn-entrada" type="number" inputMode="decimal" step="0.01" placeholder="78414" value={form.precio_btc} onChange={(e) => setForm({ ...form, precio_btc: e.target.value })} />
            </label>
          </div>

          {form.importe && Number(form.precio_btc) > 0 && (
            <p className="dn-aviso pv-aviso">
              <span>Serían <b>{numero(Number(form.importe) / Number(form.precio_btc), 8)} BTC</b>.</span>
            </p>
          )}
          {error && (
            <p className="dn-aviso dn-aviso--error pv-aviso" role="alert">
              <span><b>No se pudo guardar.</b> {error}</span>
            </p>
          )}

          <div className="dn-ventana-pie">
            <Tecla color="blanca" className="pb-tecla-linea" onClick={cerrar} disabled={guardando}>Cancelar</Tecla>
            <Tecla color="amarillo" onClick={guardar} disabled={guardando}>
              {guardando ? "Guardando…" : <><Check size={18} strokeWidth={2.6} aria-hidden="true" /> Guardar</>}
            </Tecla>
          </div>
        </VentanaCartera>
      )}

      {aBorrar && (
        <VentanaBorrar
          titulo="¿Borrar esta compra?"
          texto={`Es la del ${fechaCorta(aBorrar.fecha)}. El precio medio se recalcula y no se puede deshacer.`}
          onBorrar={() => borrar(aBorrar.id)}
          onCerrar={() => setABorrar(null)}
        />
      )}
    </>
  );
}
