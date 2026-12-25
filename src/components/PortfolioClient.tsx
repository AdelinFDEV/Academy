"use client";

import { useState, useEffect, useCallback, useMemo, type ReactNode } from "react";
import { Check, Pencil, Plus, RefreshCw, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import CifraAnimada from "@/components/CifraAnimada";
import Tecla from "@/components/cuaderno/Tecla";
import { ExplicaCartera, SelectorCarteras } from "@/components/PortfoliosTabs";
import VentanaCartera, { VentanaBorrar } from "@/app/portfolio/VentanaCartera";
import { numero, pctSigno, tono, usd, usdSigno } from "@/app/portfolio/cifras";
import { sonar } from "@/lib/sonidos";

interface Position {
  id: string;
  coin_symbol: string;
  coin_name: string;
  coingecko_id: string;
  buy_price: number;
  quantity: number;
  buy_date: string;
  notes?: string | null;
}

interface PriceEntry {
  usd: number;
  usd_24h_change: number;
}

interface Props {
  initialPositions: Position[];
  isAdmin: boolean;
  /** El registro de «Últimos movimientos», que va junto al reparto. */
  registro?: ReactNode;
}

/** El color de marca de cada moneda: su punto y su tramo en el reparto. */
const COIN_COLORS: Record<string, string> = {
  BTC: "#f7931a",
  ETH: "#627eea",
  SOL: "#9945ff",
  BNB: "#f3ba2f",
  ADA: "#3468d1",
  XRP: "#5a8fd6",
  MATIC: "#8247e5",
  POL: "#8247e5",
  DOT: "#e6007a",
  AVAX: "#e84142",
  LINK: "#2a5ada",
  DOGE: "#c3a634",
  LTC: "#bfbbbb",
  ATOM: "#6f7390",
  UNI: "#ff007a",
  INJ: "#00b4d8",
  SUI: "#4da2ff",
  APT: "#00c2cb",
  NEAR: "#00ec97",
};

/** Para las monedas sin color propio, para que no salgan todas iguales. */
const RESERVA = ["#ff8a1f", "#2fbff5", "#8f7cff", "#2fc488", "#ff6b81", "#ffd23f", "#4f5dff"];

function coinColor(symbol: string, i: number): string {
  return COIN_COLORS[symbol.toUpperCase()] ?? RESERVA[i % RESERVA.length];
}

/**
 * Por qué se pueden ordenar las posiciones. Solo dos (pedido por el admin el
 * 23-12-2026): el peso, que es el orden de siempre (primero donde más dinero
 * hay y así hacia abajo), y el P&L. «Valor actual» ordenaba igual que el peso
 * y «24 h» se quitó.
 */
type Orden = "peso" | "pnl";

const ORDENES: { id: Orden; texto: string }[] = [
  { id: "peso", texto: "Peso" },
  { id: "pnl", texto: "P&L" },
];

const EMPTY_FORM = {
  coin_symbol: "",
  coin_name: "",
  coingecko_id: "",
  buy_price: "",
  invested: "",
  buy_date: new Date().toISOString().split("T")[0],
  notes: "",
};

/**
 * La cartera spot del Portfolio Adelin: el resultado en la franja de tinta;
 * las destacadas, el reparto y los movimientos en la lila; y las posiciones en
 * una tabla, que en el móvil pasa a filas (portfolio.css). La página solo la
 * ve quien es Premium o Admin (`/portfolio` redirige al resto a `/premium`),
 * así que aquí no hay vista bloqueada.
 *
 * El admin da de alta, edita y borra desde la propia tabla. La fusión de
 * compras de la misma moneda la decide el servidor.
 */
export default function PortfolioClient({ initialPositions, isAdmin, registro }: Props) {
  const router = useRouter();
  const [positions, setPositions] = useState<Position[]>(initialPositions);
  const [prices, setPrices] = useState<Record<string, PriceEntry>>({});
  // Sin posiciones no hay nada que cargar: así el efecto no tiene que
  // cambiar el estado de golpe al montar.
  const [pricesLoading, setPricesLoading] = useState(initialPositions.length > 0);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");
  // Un borrado que falla lo dice (antes no pasaba nada y no se sabía por qué).
  const [aBorrar, setABorrar] = useState<Position | null>(null);
  const [orden, setOrden] = useState<Orden>("peso");

  const fetchPrices = useCallback(async (pos: Position[]) => {
    if (!pos.length) return;
    const ids = [...new Set(pos.map((p) => p.coingecko_id))].join(",");
    try {
      const res = await fetch(`/api/portfolio/prices?ids=${ids}`);
      if (res.ok) {
        const data = await res.json();
        setPrices(data);
        setLastUpdated(new Date());
      }
    } catch {
      // silently fail — stale prices stay shown
    } finally {
      setPricesLoading(false);
    }
  }, []);

  // La primera carga va en un temporizador, como las siguientes: los precios
  // llegan de fuera (una suscripción), no del render.
  useEffect(() => {
    const primera = setTimeout(() => fetchPrices(positions), 0);
    const interval = setInterval(() => fetchPrices(positions), 30_000);
    return () => {
      clearTimeout(primera);
      clearInterval(interval);
    };
  }, [positions, fetchPrices]);

  // La posición que el POST va a fusionar con lo que se está escribiendo, si
  // la hay. Sirve solo para avisar en el formulario — quien decide de verdad
  // es el servidor, con el mismo criterio (mismo coingecko_id).
  const yaEnCartera = positions.find(
    (p) => p.coingecko_id === form.coingecko_id.trim().toLowerCase()
  );

  // ── Cada posición con sus cifras, y el total ────────────────────────
  const filas = useMemo(() => positions.map((pos, i) => {
    const priceData = prices[pos.coingecko_id];
    const currentPrice = priceData?.usd ?? null;
    const change24h = priceData?.usd_24h_change ?? null;
    const invested = pos.buy_price * pos.quantity;
    const currentValue = currentPrice !== null ? currentPrice * pos.quantity : null;
    const pnl = currentValue !== null ? currentValue - invested : null;
    const pnlPct = pnl !== null && invested > 0 ? (pnl / invested) * 100 : null;
    return { pos, color: coinColor(pos.coin_symbol, i), currentPrice, change24h, invested, currentValue, pnl, pnlPct };
  }), [positions, prices]);

  const totalInvested = filas.reduce((s, f) => s + f.invested, 0);
  const totalCurrent = filas.reduce((s, f) => s + (f.currentValue ?? f.invested), 0);
  const totalPnl = totalCurrent - totalInvested;
  const totalPnlPct = totalInvested > 0 ? (totalPnl / totalInvested) * 100 : 0;

  // Peso de cada moneda sobre el valor actual: el reparto y la columna de
  // peso. Ordenadas de más a menos, que es como se lee un reparto.
  const pesos = filas
    .map((f) => ({ ...f, peso: totalCurrent > 0 ? ((f.currentValue ?? f.invested) / totalCurrent) * 100 : 0 }))
    .sort((a, b) => b.peso - a.peso);

  // Las que aún no tienen precio no cuentan ni como ganadoras ni como perdedoras.
  const ganadoras = filas.filter((f) => f.pnl !== null && f.pnl > 0).length;
  const perdedoras = filas.filter((f) => f.pnl !== null && f.pnl < 0).length;

  // La mejor y la peor posición por rentabilidad, y la que más pesa.
  const conResultado = pesos.filter((f) => f.pnlPct !== null);
  const mejor = conResultado.length ? conResultado.reduce((a, f) => ((f.pnlPct ?? 0) > (a.pnlPct ?? 0) ? f : a)) : null;
  const peor = conResultado.length ? conResultado.reduce((a, f) => ((f.pnlPct ?? 0) < (a.pnlPct ?? 0) ? f : a)) : null;
  const mayor = pesos[0] ?? null;

  // Las filas, en el orden elegido. Sin dato (precio aún sin llegar) va al final.
  const clave = (f: (typeof pesos)[number]): number | null => (orden === "peso" ? f.peso : f.pnlPct);
  const ordenadas = [...pesos].sort((a, b) => {
    const ka = clave(a), kb = clave(b);
    if (ka === null) return 1;
    if (kb === null) return -1;
    return kb - ka;
  });

  // ── admin CRUD ───────────────────────────────────────────────────
  function openAdd() {
    sonar("abrir");
    setEditingId(null);
    setForm(EMPTY_FORM);
    setFormError("");
    setShowForm(true);
  }

  function openEdit(pos: Position) {
    sonar("abrir");
    setEditingId(pos.id);
    setForm({
      coin_symbol: pos.coin_symbol,
      coin_name: pos.coin_name,
      coingecko_id: pos.coingecko_id,
      buy_price: String(pos.buy_price),
      invested: String(pos.buy_price * pos.quantity),
      buy_date: pos.buy_date,
      notes: pos.notes ?? "",
    });
    setFormError("");
    setShowForm(true);
  }

  /** Cierra el formulario. Suena `cerrar` si lo cierra la persona; tras guardar ya sonó `guardado`. */
  function cancelForm(sonido = true) {
    if (sonido) sonar("cerrar");
    setShowForm(false);
    setEditingId(null);
    setForm(EMPTY_FORM);
    setFormError("");
  }

  async function savePosition() {
    setFormError("");
    if (!form.coin_symbol || !form.coin_name || !form.coingecko_id || !form.buy_price || !form.invested || !form.buy_date) {
      sonar("error");
      setFormError("Completa todos los campos obligatorios.");
      return;
    }
    const buyPrice = parseFloat(form.buy_price);
    const invested = parseFloat(form.invested);
    if (isNaN(buyPrice) || buyPrice <= 0 || isNaN(invested) || invested <= 0) {
      sonar("error");
      setFormError("Precio y dinero invertido deben ser positivos.");
      return;
    }
    // La API sigue guardando cantidad de cripto, no dinero invertido: aquí se
    // calcula la cantidad a partir de lo que el admin sí conoce (cuánto metió).
    const quantity = invested / buyPrice;
    setSaving(true);
    try {
      const url = editingId ? `/api/portfolio/${editingId}` : "/api/portfolio";
      const method = editingId ? "PATCH" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, quantity }),
      });
      const json = await res.json();
      if (!res.ok) { sonar("error"); setFormError(json.error ?? "Error al guardar"); return; }

      // Al crear, el servidor puede haber FUSIONADO la compra con una posición
      // que ya existía de esa misma moneda (ver POST en /api/portfolio): en ese
      // caso devuelve esa fila ya actualizada, no una nueva. Por eso se decide
      // por el id de lo que vuelve y no por si había `editingId`: dar por hecho
      // que un alta siempre añade una fila duplicaría la moneda en la tabla.
      const siguientes = positions.some((p) => p.id === json.id)
        ? positions.map((p) => (p.id === json.id ? json : p))
        : [...positions, json];

      setPositions(siguientes);
      sonar("guardado");
      cancelForm(false);
      fetchPrices(siguientes);
      // Vuelve a leer la página en el servidor para que «Últimos movimientos»
      // enseñe el que se acaba de apuntar.
      router.refresh();
    } catch {
      sonar("error");
      setFormError("Error de red. Inténtalo de nuevo.");
    } finally {
      setSaving(false);
    }
  }

  async function deletePosition(id: string): Promise<string> {
    const res = await fetch(`/api/portfolio/${id}`, { method: "DELETE" }).catch(() => null);
    if (res?.ok) {
      sonar("borrar");
      setPositions((prev) => prev.filter((p) => p.id !== id));
      router.refresh();
      return "";
    }
    sonar("error");
    return res ? "El servidor no dejó borrarla. Vuelve a intentarlo." : "Sin conexión. Vuelve a intentarlo.";
  }

  const cargando = <span className="pv-cargando" role="img" aria-label="Cargando" />;

  const botonAnadir = (texto: string) => (
    <Tecla color="amarillo" tamano="peq" onClick={openAdd}>
      <Plus size={17} strokeWidth={2.6} aria-hidden="true" /> {texto}
    </Tecla>
  );

  const destacadas = !pricesLoading && mejor && peor && mayor ? [
    { titulo: "Mejor posición", f: mejor },
    { titulo: "Peor posición", f: peor },
    { titulo: "Mayor peso", f: mayor },
  ] : [];

  return (
    <>
      {/* ── El resultado ── */}
      <section className="pb-franja pb-franja--tinta pb-franja--hero" aria-label="Resumen de la cartera spot">
        <div className="pb-in">
          <SelectorCarteras en="spot">
            <div className="pv-estado">
              <span>
                En vivo
                {lastUpdated && ` · ${lastUpdated.toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit", second: "2-digit" })}`}
              </span>
              <button
                type="button"
                className="dn-icono pv-actualizar"
                onClick={() => { sonar("tecla"); setPricesLoading(true); fetchPrices(positions); }}
                disabled={pricesLoading}
                title="Actualizar precios"
              >
                <RefreshCw size={16} className={pricesLoading ? "pv-gira" : undefined} aria-hidden="true" />
                Actualizar
              </button>
            </div>
          </SelectorCarteras>

          {positions.length > 0 ? (
            <div className="pv-resumen">
              <div>
                <h2 className="dn-rotulo">Rentabilidad de la cartera</h2>
                {/* Mientras llegan los precios no se enseña el resultado: con el
                    precio de compra como reserva saldría un +0,00 % falso. */}
                <span className={`dn-numero dn-numero--grande pv-total ${pricesLoading ? "" : tono(totalPnl)}`}>
                  {pricesLoading ? cargando : <CifraAnimada valor={totalPnlPct} formato={pctSigno} />}
                </span>
                <p className="pv-desde">
                  {pricesLoading ? cargando : <><b>{usdSigno(totalPnl)}</b> desde la compra</>}
                </p>
                <ExplicaCartera de="spot" />
              </div>
              <dl className="pv-datos">
                <div>
                  <dt>Valor actual<small>Lo que vale hoy la cartera</small></dt>
                  <dd>{pricesLoading ? cargando : <CifraAnimada valor={totalCurrent} formato={usd} />}</dd>
                </div>
                <div>
                  <dt>Invertido<small>Coste de entrada total</small></dt>
                  <dd>{usd(totalInvested)}</dd>
                </div>
                <div>
                  <dt>
                    Posiciones
                    <small>{pricesLoading ? "Calculando…" : `${ganadoras} en ganancias · ${perdedoras} en pérdidas`}</small>
                  </dt>
                  <dd>{positions.length}</dd>
                </div>
              </dl>
            </div>
          ) : (
            <ExplicaCartera de="spot" />
          )}
        </div>
      </section>

      {positions.length === 0 ? (
        <section className="pb-franja">
          <div className="pb-in dn-pila">
            <div className="dn-hoja dn-vacio pv-vacio">
              <h2 className="dn-h2">No hay posiciones todavía</h2>
              {isAdmin && botonAnadir("Añadir primera posición")}
            </div>
            {registro}
          </div>
        </section>
      ) : (
        <>
          {/* ── Las destacadas, el reparto y los movimientos ── */}
          <section className="pb-franja pb-franja--lila" aria-label="La cartera, de un vistazo">
            <div className="pb-in dn-pila">
              {destacadas.length > 0 && (
                <div className="dn-hoja">
                  <ul className="dn-cifras pv-destacadas" aria-label="Posiciones destacadas">
                    {destacadas.map(({ titulo, f }) => (
                      <li key={titulo}>
                        <span className="dn-rotulo">{titulo}</span>
                        <b className="pv-destacada-moneda">{f.pos.coin_name}</b>
                        {f === mayor && titulo === "Mayor peso" ? (
                          <>
                            <span className="dn-numero">{numero(f.peso, 1)} %</span>
                            <span className="dn-detalle">de la cartera</span>
                          </>
                        ) : (
                          <>
                            <span className={`dn-numero ${tono(f.pnlPct ?? 0)}`}>{pctSigno(f.pnlPct ?? 0)}</span>
                            <span className="dn-detalle">{usdSigno(f.pnl ?? 0)}</span>
                          </>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="dn-rejilla pv-dos">
                <section className="dn-hoja pv-reparto-hoja" aria-labelledby="pv-reparto-titulo">
                  <div className="dn-hoja-cab">
                    <h2 id="pv-reparto-titulo" className="dn-h2">Reparto de la cartera</h2>
                  </div>
                  <div className="pv-reparto" aria-hidden="true">
                    {pesos.map((f) => (
                      <i key={f.pos.id} style={{ flexGrow: f.peso, background: f.color }} />
                    ))}
                  </div>
                  <ul className={`dn-filas pv-leyenda${pesos.length > 8 ? " pv-leyenda--doble" : ""}`}>
                    {pesos.map((f) => (
                      <li key={f.pos.id}>
                        <i className="pv-punto" style={{ background: f.color }} aria-hidden="true" />
                        <b>{f.pos.coin_name}</b>
                        <span>{f.pos.coin_symbol}</span>
                        <strong>{numero(f.peso, 1)} %</strong>
                      </li>
                    ))}
                  </ul>
                </section>

                {registro}
              </div>
            </div>
          </section>

          {/* ── Las posiciones ── */}
          <section className="pb-franja" aria-labelledby="pv-pos-titulo">
            <div className="pb-in">
              <div className="dn-hoja-cab">
                <h2 id="pv-pos-titulo" className="dn-h2">Las posiciones</h2>
                <div className="dn-acciones">
                  <div className="pv-orden" role="group" aria-label="Ordenar las posiciones, de mayor a menor">
                    <span aria-hidden="true">Ordenar por</span>
                    <div className="dn-conmutador">
                      {ORDENES.map(({ id, texto }) => (
                        <button
                          key={id}
                          type="button"
                          aria-pressed={orden === id}
                          onClick={() => { sonar("elegir"); setOrden(id); }}
                        >
                          {texto}
                        </button>
                      ))}
                    </div>
                  </div>
                  {isAdmin && botonAnadir("Añadir posición")}
                </div>
              </div>


              {/* Los `role` van a mano: en el móvil las filas dejan de ser
                  `display: table-row` y el navegador les quitaría el suyo. */}
              <div className={isAdmin ? "pv-caja-admin" : "dn-tabla-caja"}>
                <table className="dn-tabla pv-tabla" role="table">
                  <thead role="rowgroup">
                    <tr role="row">
                      <th role="columnheader">Moneda</th>
                      <th role="columnheader">Compra</th>
                      <th role="columnheader">Hoy</th>
                      <th role="columnheader">Invertido</th>
                      <th role="columnheader">Valor hoy</th>
                      <th role="columnheader">P&amp;L</th>
                      <th role="columnheader">24 h</th>
                      <th role="columnheader">Peso</th>
                      {isAdmin && <th role="columnheader"><span className="sr-only">Acciones</span></th>}
                    </tr>
                  </thead>
                  <tbody role="rowgroup">
                    {ordenadas.map((f) => (
                      <tr key={f.pos.id} role="row">
                        <td role="cell" className="es-titulo">
                          <span className="pv-moneda">
                            <i className="pv-punto" style={{ background: f.color }} aria-hidden="true" />
                            <span>
                              <b>{f.pos.coin_name}</b>
                              <small>{numero(f.pos.quantity, f.pos.quantity < 1 ? 6 : 4)} {f.pos.coin_symbol}</small>
                            </span>
                          </span>
                        </td>
                        <td role="cell" data-rotulo="Compra">{usd(f.pos.buy_price)}</td>
                        <td role="cell" data-rotulo="Hoy">
                          {pricesLoading ? cargando : f.currentPrice !== null ? usd(f.currentPrice) : "—"}
                        </td>
                        <td role="cell" data-rotulo="Invertido">{usd(f.invested)}</td>
                        <td role="cell" className="es-valor">
                          {pricesLoading ? cargando : f.currentValue !== null ? usd(f.currentValue) : "—"}
                        </td>
                        <td role="cell" className="es-resultado">
                          {pricesLoading ? cargando : f.pnl !== null ? (
                            <span className={tono(f.pnl)}>
                              <b>{pctSigno(f.pnlPct ?? 0)}</b>
                              <small>{usdSigno(f.pnl)}</small>
                            </span>
                          ) : "—"}
                        </td>
                        <td role="cell" data-rotulo="24 h">
                          {pricesLoading ? cargando : f.change24h !== null ? (
                            <span className={tono(f.change24h)}>{pctSigno(f.change24h)}</span>
                          ) : "—"}
                        </td>
                        <td role="cell" data-rotulo="Peso">{numero(f.peso, 1)} %</td>
                        {isAdmin && (
                          <td role="cell" className="es-acciones">
                            <button
                              type="button"
                              className="dn-icono"
                              onClick={() => openEdit(f.pos)}
                              title="Editar"
                              aria-label={`Editar ${f.pos.coin_symbol}`}
                            >
                              <Pencil size={17} aria-hidden="true" />
                            </button>
                            <button
                              type="button"
                              className="dn-icono"
                              onClick={() => { sonar("abrir"); setABorrar(f.pos); }}
                              title="Eliminar"
                              aria-label={`Eliminar ${f.pos.coin_symbol}`}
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
            </div>
          </section>
        </>
      )}

      {/* ── El formulario del admin ── */}
      {isAdmin && showForm && (
        <VentanaCartera titulo={editingId ? "Editar posición" : "Nueva posición"} onCerrar={() => { if (!saving) cancelForm(); }}>
          <div className="pv-campos">
            <label className="dn-campo">
              <span className="dn-campo-rotulo">Símbolo *</span>
              <input
                className="dn-entrada" type="text"
                placeholder="BTC" autoCapitalize="characters" autoComplete="off" autoCorrect="off" spellCheck={false}
                value={form.coin_symbol}
                onChange={(e) => setForm((f) => ({ ...f, coin_symbol: e.target.value.toUpperCase() }))}
              />
            </label>
            <label className="dn-campo">
              <span className="dn-campo-rotulo">Nombre *</span>
              <input
                className="dn-entrada" type="text" placeholder="Bitcoin"
                value={form.coin_name}
                onChange={(e) => setForm((f) => ({ ...f, coin_name: e.target.value }))}
              />
            </label>
            <label className="dn-campo pv-campo-ancho">
              <span className="dn-campo-rotulo">CoinGecko ID *</span>
              <input
                className="dn-entrada" type="text"
                placeholder="bitcoin" autoCapitalize="none" autoComplete="off" autoCorrect="off" spellCheck={false}
                value={form.coingecko_id}
                onChange={(e) => setForm((f) => ({ ...f, coingecko_id: e.target.value.toLowerCase() }))}
              />
              <small>Por ejemplo: bitcoin, ethereum, solana</small>
            </label>
            {/* La fusión pasa en el servidor y no se ve venir desde el
                formulario: se avisa en cuanto el id escrito coincide con una
                moneda que ya está en cartera. */}
            {!editingId && yaEnCartera && (
              <p className="dn-aviso pv-campo-ancho" role="status">
                <span>
                  <b>Se sumará a la que ya hay.</b> Ya tienes {yaEnCartera.coin_symbol} en cartera: esta
                  compra se sumará a esa posición y el precio de compra pasará a ser la media
                  ponderada de ambas.
                </span>
              </p>
            )}
            <label className="dn-campo">
              <span className="dn-campo-rotulo">Precio de compra ($) *</span>
              <input
                className="dn-entrada" type="number" inputMode="decimal" step="any" placeholder="65000"
                value={form.buy_price}
                onChange={(e) => setForm((f) => ({ ...f, buy_price: e.target.value }))}
              />
            </label>
            <label className="dn-campo">
              <span className="dn-campo-rotulo">Dinero invertido ($) *</span>
              <input
                className="dn-entrada" type="number" inputMode="decimal" step="any" placeholder="1000"
                value={form.invested}
                onChange={(e) => setForm((f) => ({ ...f, invested: e.target.value }))}
              />
            </label>
            <label className="dn-campo pv-campo-ancho">
              <span className="dn-campo-rotulo">Fecha de compra *</span>
              <input
                className="dn-entrada" type="date"
                value={form.buy_date}
                onChange={(e) => setForm((f) => ({ ...f, buy_date: e.target.value }))}
              />
            </label>
            <label className="dn-campo pv-campo-ancho">
              <span className="dn-campo-rotulo">Notas (opcional)</span>
              <input
                className="dn-entrada" type="text" placeholder="DCA mensual, acumulación…"
                value={form.notes}
                onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
              />
            </label>
          </div>

          {formError && (
            <p className="dn-aviso dn-aviso--error pv-aviso" role="alert">
              <span><b>No se pudo guardar.</b> {formError}</span>
            </p>
          )}

          <div className="dn-ventana-pie">
            <Tecla color="blanca" className="pb-tecla-linea" onClick={() => cancelForm()} disabled={saving}>Cancelar</Tecla>
            <Tecla color="amarillo" onClick={savePosition} disabled={saving}>
              {saving ? "Guardando…" : (
                <><Check size={18} strokeWidth={2.6} aria-hidden="true" /> {editingId ? "Guardar cambios" : "Añadir posición"}</>
              )}
            </Tecla>
          </div>
        </VentanaCartera>
      )}

      {aBorrar && (
        <VentanaBorrar
          titulo={`¿Eliminar ${aBorrar.coin_name}?`}
          texto="La posición sale de la cartera y no se puede deshacer."
          onBorrar={() => deletePosition(aBorrar.id)}
          onCerrar={() => setABorrar(null)}
        />
      )}
    </>
  );
}
