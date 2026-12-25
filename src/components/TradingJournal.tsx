"use client";

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { Plus } from "lucide-react";
import Tecla from "@/components/cuaderno/Tecla";
import { sonar } from "@/lib/sonidos";
import { useSonidoVentana } from "@/components/trading/useSonidoVentana";
import { bloquearScroll } from "@/components/trading/useVentanaMovil";
import { TjSegmented, TjSelect } from "@/components/trading/TjControls";
import { TjEquityCard } from "@/components/trading/TjCharts";
import TjSummary from "@/components/trading/TjSummary";
import TjAnalysis from "@/components/trading/TjAnalysis";
import TjMilestones, { TjMilestoneTeaser, milestoneNotices } from "@/components/trading/TjMilestones";
import type { UnlockEventDetail } from "@/components/BadgeNotifier";
import type { DiarioLogrosSync } from "@/lib/diarioLogros";
import TjTradeForm from "@/components/trading/TjTradeForm";
import TjTradeLog, { TjRecentTrades } from "@/components/trading/TjTradeLog";
import TjCalendar from "@/components/trading/TjCalendar";
import TjWelcome from "@/components/trading/TjWelcome";
import TjBalance from "@/components/trading/TjBalance";
import TjEmotions from "@/components/trading/TjEmotions";
import { rachaDias, toDiasMap, type DiaDiario, type DiasMap } from "@/components/trading/tjDias";
import {
  MILESTONES, NO_FILTERS, NO_STRATEGY, accountContext, applyFilters, buildMilestones, byChronology,
  computeStats, distinctByUse, equitySeries, isFiltered, maxDrawdown, parseStoredLevels,
  type Filters, type RangeId, type Trade,
} from "@/components/trading/tjStats";

const errorMessage = (err: unknown) => (err instanceof Error ? err.message : "Ha ocurrido un error inesperado");

const COMMON_PAIRS = [
  "BTC/USDT", "ETH/USDT", "SOL/USDT", "BNB/USDT",
  "XRP/USDT", "DOGE/USDT", "ADA/USDT", "AVAX/USDT", "LINK/USDT",
];

const RANGES: { value: RangeId; label: string }[] = [
  { value: "all", label: "Todo" },
  { value: "30d", label: "30 días" },
  { value: "90d", label: "90 días" },
  { value: "ytd", label: "Este año" },
];

type View = "resumen" | "emociones" | "analisis" | "operaciones" | "hitos";

const VIEWS: { value: View; label: string }[] = [
  { value: "resumen", label: "Resumen" },
  { value: "emociones", label: "Emociones" },
  { value: "analisis", label: "Análisis" },
  { value: "operaciones", label: "Operaciones" },
  { value: "hitos", label: "Hitos" },
];

/**
 * La vista vive en el hash (#analisis…): se puede enlazar desde fuera, y
 * "atrás" en el navegador vuelve a la anterior. Leerla con useSyncExternalStore
 * evita el desajuste de hidratación: en el servidor siempre es "resumen".
 */
function readView(): View {
  const hash = window.location.hash.slice(1);
  return VIEWS.some(v => v.value === hash) ? (hash as View) : "resumen";
}

const serverView = (): View => "resumen";

export default function TradingJournal({
  initialTrades,
  userName,
  userAvatar,
  initialCapital,
  initialLogros,
  initialDias,
}: {
  initialTrades: Trade[];
  /** Nombre de pila para el saludo. */
  userName: string;
  /** La foto que eligió en «Mi perfil», junto a su nombre en el saludo. */
  userAvatar: string | null;
  initialCapital: number | null;
  /** Niveles de hito ya guardados como logro en user_badges. */
  initialLogros: DiarioLogrosSync["stored"];
  /** Ánimo y nota de cada día (tabla diario_dias). */
  initialDias: DiaDiario[];
}) {
  const [trades, setTrades] = useState<Trade[]>(() => [...initialTrades].sort(byChronology));
  const [capital, setCapital] = useState<number | null>(initialCapital);
  const [filters, setFilters] = useState<Filters>(NO_FILTERS);
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Trade | null>(null);
  /** Fecha con la que abrir una operación nueva; null = ahora. */
  const [newDate, setNewDate] = useState<Date | null>(null);
  const [resetOpen, setResetOpen] = useState(false);
  const [resetting, setResetting] = useState(false);
  const [resetError, setResetError] = useState("");
  const [now] = useState(() => new Date());
  const [logros, setLogros] = useState(initialLogros);
  const [dias, setDias] = useState<DiasMap>(() => toDiasMap(initialDias));
  const [editingCapital, setEditingCapital] = useState(false);
  /*
   * EL SUELO DE LA VISTA (15-11-2026): por qué la web saltaba arriba al cambiar
   * de pestaña, «como si recargara». Medido en el navegador, con la pila:
   *
   *   React cambia de vista quitando la vieja y poniendo la nueva en el mismo
   *   commit. Si algo (framer-motion, por ejemplo) MIDE la página en ese mismo
   *   instante, el navegador la calcula sin vista: se queda corta, el scroll ya
   *   no cabe y Chrome lo recorta hacia arriba (y su anclaje de scroll lo
   *   remataba mandándolo a 0; por eso está apagado en diario.css).
   *
   * Arreglo: la vista va dentro de un contenedor que NO se desmonta
   * (.dj-suelo). Justo antes de cambiar se le clava el alto que tiene; la
   * página no encoge ni un píxel durante el cambio y el scroll no se mueve.
   * Después se suelta (ver el useLayoutEffect de abajo).
   */
  const sueloRef = useRef<HTMLDivElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const subscribeHash = useCallback((onChange: () => void) => {
    const alCambiar = () => {
      const suelo = sueloRef.current;
      if (suelo) suelo.style.minHeight = `${suelo.offsetHeight}px`;
      onChange();
    };
    window.addEventListener("hashchange", alCambiar);
    return () => window.removeEventListener("hashchange", alCambiar);
  }, []);
  const view = useSyncExternalStore(subscribeHash, readView, serverView);

  /*
   * Con la vista nueva ya puesta, se suelta el suelo. Dos casos:
   *  · La vista nueva llega hasta donde estaba mirando el usuario: se suelta y
   *    ya está. El scroll no se ha movido en ningún momento.
   *  · Es más corta que eso (venía de muy abajo en una vista larga): ese punto
   *    ya no existe. En vez de dejar que el navegador recorte a su manera, se
   *    enseña la vista desde su principio, con la barra de pestañas en su
   *    sitio. "instant": `auto` heredaría el smooth de globals.css.
   */
  useLayoutEffect(() => {
    const suelo = sueloRef.current;
    if (!suelo || !suelo.style.minHeight) return;
    const vista = suelo.firstElementChild as HTMLElement | null;
    const doc = document.documentElement;
    const top = suelo.getBoundingClientRect().top;
    // Lo que hay por debajo del suelo (márgenes, pie) también sostiene la página.
    const debajo = doc.scrollHeight - (top + window.scrollY + suelo.offsetHeight);
    const haceFalta = window.innerHeight - top - debajo;
    if (vista && vista.offsetHeight < haceFalta) {
      const y = tabsRef.current?.getBoundingClientRect().top ?? 0;
      if (y < 0) window.scrollBy({ top: y, behavior: "instant" });
    }
    suelo.style.minHeight = "";
  }, [view]);

  // En el móvil las pestañas se deslizan de lado: la abierta, siempre a la vista.
  useEffect(() => {
    const barra = tabsRef.current;
    const activa = barra?.querySelector<HTMLElement>('[aria-selected="true"]');
    if (barra && activa) barra.scrollLeft = activa.offsetLeft - (barra.clientWidth - activa.offsetWidth) / 2;
  }, [view]);

  // Las operaciones nuevas se apuntan en el Resumen: desde otra vista, el botón de
  // la portada lleva allí, y el atajo no responde. Editar sí se puede desde Operaciones.
  const canAdd = view === "resumen" || trades.length === 0;

  // Atajo: N abre una operación nueva, salvo que se esté escribiendo en un campo.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const el = e.target as HTMLElement;
      if (!canAdd || (e.key !== "n" && e.key !== "N")) return;
      if (e.ctrlKey || e.metaKey || e.altKey || el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName)) return;
      e.preventDefault();
      if (capital == null || capital <= 0) return;
      sonar("abrir");
      setEditing(null);
      setNewDate(null);
      setFormOpen(true);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [canAdd, capital]);

  function goTo(v: View) {
    // Salir del Resumen descarta una operación nueva a medias (las ediciones siguen).
    if (v !== "resumen" && formOpen && !editing) setFormOpen(false);
    if (readView() === v) return;
    /*
     * CAMBIAR DE PESTAÑA NO MUEVE LA PÁGINA (15-11-2026, pedido por el admin).
     * Solo cambia lo de debajo de la barra; el scroll no se toca.
     *
     *  · El salto de verdad venía de medir a mitad del cambio: ver «EL SUELO DE
     *    LA VISTA», arriba.
     *  · NUNCA `history.pushState`/`replaceState` aquí. Next los intercepta y
     *    los convierte en una navegación de su router; su manejador de scroll
     *    (layout-router) sube la página al principio si el arriba del contenido
     *    no está en pantalla: parecía que la web se recargaba.
     *  · `location.hash` es una navegación de ancla del propio navegador: Next
     *    no se entera (el popstate llega sin estado y lo ignora), y como ningún
     *    elemento tiene ese id, el navegador tampoco desplaza nada. «Atrás»
     *    vuelve a la vista anterior (hashchange).
     */
    window.location.hash = v;
  }

  // Cuenta completa: lo que no cambia al filtrar.
  const ctx = useMemo(() => accountContext(trades, capital), [trades, capital]);
  const stored = useMemo(() => parseStoredLevels(logros), [logros]);
  const account = useMemo(() => {
    const stats = computeStats(trades);
    const series = equitySeries(trades, capital ?? 0);
    return {
      stats,
      series,
      drawdown: maxDrawdown(series),
      milestones: buildMilestones(trades, capital, ctx, now, stored),
    };
  }, [trades, capital, ctx, now, stored]);

  // Al abrir el diario, pone al día lo conseguido antes, sin avisos en cascada.
  useEffect(() => {
    let alive = true;
    fetch("/api/diario-logros", { method: "POST" })
      .then(res => (res.ok ? (res.json() as Promise<DiarioLogrosSync>) : null))
      .then(data => { if (alive && data) setLogros(data.stored); })
      .catch(() => {});
    return () => { alive = false; };
  }, []);

  // Selección para Análisis y Operaciones.
  const filtered = useMemo(() => applyFilters(trades, filters, now), [trades, filters, now]);
  const filtering = isFiltered(filters);

  const pairs = useMemo(() => distinctByUse(trades.map(t => t.pair)), [trades]);
  const strategies = useMemo(() => distinctByUse(trades.map(t => t.strategy).filter((s): s is string => !!s)), [trades]);
  const hasUntagged = trades.some(t => !t.strategy);

  /**
   * Tras un cambio del usuario: guarda como logro los niveles de hito alcanzados.
   * Lo decide el servidor con las operaciones guardadas, y solo se avisa de lo
   * que acaba de conceder: cada nivel se anuncia una vez, con el popup de logros.
   */
  async function syncLogros() {
    try {
      const res = await fetch("/api/diario-logros", { method: "POST" });
      if (!res.ok) return;
      const data: DiarioLogrosSync = await res.json();
      setLogros(data.stored);
      const notices = milestoneNotices(MILESTONES, data.newlyUnlocked);
      if (notices.length) window.dispatchEvent(new CustomEvent<UnlockEventDetail>("badge-unlocked", { detail: { notices } }));
    } catch {
      // Sin red, el logro se guardará en la próxima sincronización.
    }
  }

  // Con el aviso de reinicio abierto: Escape lo cierra y la página no se desplaza.
  useEffect(() => {
    if (!resetOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape" && !resetting) setResetOpen(false); };
    const soltar = bloquearScroll();
    window.addEventListener("keydown", onKey);
    return () => {
      soltar();
      window.removeEventListener("keydown", onKey);
    };
  }, [resetOpen, resetting]);

  /**
   * Sin capital inicial el Diario no empieza (pedido por el admin el 13-11-2026):
   * no hay pestañas, ni calendario, ni formulario de operación. Solo el
   * campo para escribirlo y qué viene después. Un capital de 0 cuenta como sin definir.
   */
  const sinCapital = !(capital != null && capital > 0);

  /** Lleva al campo del capital, que está en la portada. */
  function pedirCapital() {
    const campo = document.getElementById("tj-capital");
    campo?.scrollIntoView({ block: "center", behavior: "smooth" });
    campo?.focus({ preventScroll: true });
  }

  function openNew(date: Date | null = null) {
    if (sinCapital) { pedirCapital(); return; }
    sonar("abrir");
    setEditing(null);
    setNewDate(date);
    setFormOpen(true);
  }

  function openEdit(t: Trade) {
    sonar("abrir");
    setEditing(t);
    setFormOpen(true);
  }

  /** Cierra la ventana de la operación. Suena `cerrar` si la cierra la persona; tras guardar ya sonó `guardado`. */
  function closeForm(sonido = true) {
    if (sonido && formOpen) sonar("cerrar");
    setFormOpen(false);
    setEditing(null);
  }

  /**
   * Entra una operación guardada. Puede llegar dos veces seguidas: primero con
   * sus datos (y el formulario sigue abierto mientras suben las capturas) y
   * después ya con ellas. Por eso se busca por id en vez de fiarse de `editing`.
   */
  function onSaved(saved: Trade, cerrar = true) {
    setTrades(prev =>
      (prev.some(t => t.id === saved.id) ? prev.map(t => (t.id === saved.id ? saved : t)) : [...prev, saved]).sort(byChronology)
    );
    if (!cerrar) return;
    sonar("guardado");
    closeForm(false);
    void syncLogros();
  }

  /**
   * Guarda el ánimo y la nota de un día. Lanza si falla, para que el panel lo diga.
   * Suena `guardado`, o `racha` si con este día la racha de días apuntados crece.
   */
  async function saveDia(d: DiaDiario, opciones?: { mudo?: boolean }) {
    let res: Response;
    try {
      res = await fetch("/api/diario-dias", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(d),
      });
    } catch {
      sonar("error");
      throw new Error("Sin conexión: no se pudo guardar");
    }
    const data = await res.json().catch(() => null);
    if (!res.ok) {
      sonar("error");
      throw new Error(data?.error ?? "No se pudo guardar");
    }
    const next = { ...dias };
    if (d.animo == null && !d.nota) delete next[d.fecha];
    else next[d.fecha] = { fecha: d.fecha, animo: d.animo, nota: d.nota };
    const hoy = new Date();
    // Al tocar un ánimo solo suena la tecla, sin el pitido de guardado
    // (30-11-2026, pedido por el admin). Al guardar la nota, sí.
    if (!opciones?.mudo) sonar(rachaDias(next, hoy) > rachaDias(dias, hoy) ? "racha" : "guardado");
    setDias(prev => {
      const siguiente = { ...prev };
      if (d.animo == null && !d.nota) delete siguiente[d.fecha];
      else siguiente[d.fecha] = { fecha: d.fecha, animo: d.animo, nota: d.nota };
      return siguiente;
    });
  }

  async function onDelete(id: string) {
    const res = await fetch("/api/trades", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    if (!res.ok) throw new Error("No se pudo borrar la operación");
    setTrades(prev => prev.filter(t => t.id !== id));
    if (editing?.id === id) closeForm(false);
  }

  async function handleReset() {
    setResetting(true);
    setResetError("");
    try {
      const res = await fetch("/api/trades/reset", { method: "POST" });
      if (!res.ok) throw new Error((await res.json()).error ?? "Error al resetear");
      setTrades([]);
      setCapital(null);
      setDias({});
      setLogros([]);
      setFilters(NO_FILTERS);
      sonar("borrar");
      closeForm(false);
      setResetOpen(false);
    } catch (err) {
      sonar("error");
      setResetError(errorMessage(err));
    } finally {
      setResetting(false);
    }
  }

  const setFilter = <K extends keyof Filters>(k: K, v: Filters[K]) => setFilters(f => ({ ...f, [k]: v }));
  const openReset = () => { setResetOpen(true); setResetError(""); };
  useSonidoVentana(resetOpen);
  const diasApuntados = Object.keys(dias).length;

  const calendar = (
    <TjCalendar
      trades={trades}
      onEdit={openEdit}
      onAdd={d => openNew(d)}
      dias={dias}
    />
  );

  const summary = (
    <TjSummary stats={account.stats} drawdown={account.drawdown} trades={trades} />
  );

  // El balance va en la cabecera: lo primero que se ve al entrar.
  const balance = (
    <TjBalance
      key={capital ?? "sin-capital"}
      totalPnl={account.stats.totalPnl}
      capital={capital}
      series={account.series}
      editing={editingCapital}
      onEditingChange={setEditingCapital}
      onCapitalSaved={v => { if (sinCapital) closeForm(false); setCapital(v); void syncLogros(); }}
      onReset={openReset}
      obligatorio={sinCapital}
    />
  );

  /** Quita los filtros de verdad (par, estrategia, dirección) y deja el periodo como estaba. */
  const limpiarFiltros = () => setFilters(f => ({ ...NO_FILTERS, range: f.range }));

  // Sin hoja propia: Análisis y Operaciones la ponen dentro de su primera sección.
  const filterBar = (
    <div className="dj-filtros" role="group" aria-label="Filtros">
      <TjSegmented label="Periodo" value={filters.range} onChange={v => setFilter("range", v)} options={RANGES} />
      <TjSelect compact value={filters.pair} onChange={v => setFilter("pair", v)}
        options={[{ value: "", label: "Todos los pares" }, ...pairs.map(p => ({ value: p, label: p }))]} />
      {strategies.length > 0 && (
        <TjSelect compact value={filters.strategy} onChange={v => setFilter("strategy", v)}
          options={[
            { value: "", label: "Todas las estrategias" },
            ...strategies.map(s => ({ value: s, label: s })),
            ...(hasUntagged ? [{ value: NO_STRATEGY, label: NO_STRATEGY }] : []),
          ]} />
      )}
      <TjSelect compact value={filters.direction} onChange={v => setFilter("direction", v as Filters["direction"])}
        options={[{ value: "", label: "Long y short" }, { value: "long", label: "Solo long" }, { value: "short", label: "Solo short" }]} />
      {filtering && (
        <span className="dj-filtros-limpiar">
          {filtered.length} de {trades.length}
          <button type="button" className="pb-enlace" onClick={limpiarFiltros}>Quitar filtros</button>
        </span>
      )}
    </div>
  );

  // Lo vacío se explica por lo que lo causa: un filtro de verdad o, si no lo hay, el periodo elegido.
  const noMatch = (
    <section className="dn-hoja">
      {filterBar}
      <div className="dn-vacio dj-sin-resultados">
        <h2 className="dn-h3">{filtering ? "Ninguna operación coincide con estos filtros" : "No hay operaciones en este periodo"}</h2>
        {filtering
          ? <Tecla color="tinta" tamano="peq" onClick={limpiarFiltros}>Quitar filtros</Tecla>
          : <Tecla color="tinta" tamano="peq" onClick={() => setFilter("range", "all")}>Ver todas</Tecla>}
      </div>
    </section>
  );

  const conPestanas = !sinCapital && trades.length > 0;

  return (
    // «Reducir movimiento» del sistema también para framer-motion.
    <MotionConfig reducedMotion="user">
      {/* La portada (nombre, balance y periodos) se queda en TODAS las vistas
          (pedido por el admin el 10-11-2026): así la página no cambia de alto al
          cambiar de pestaña. */}
      <section className="pb-franja pb-franja--tinta pb-franja--hero dj-portada">
        <div className={`pb-in${sinCapital ? " dj-primer-paso" : ""}`}>
          <TjWelcome
            name={userName} avatar={userAvatar} trades={trades} capital={capital} now={now} balance={balance}
            accion={conPestanas && (
              <Tecla color="amarillo" onClick={() => { goTo("resumen"); openNew(); }} title={canAdd ? "Atajo: tecla N" : undefined}>
                <Plus size={18} strokeWidth={3} aria-hidden="true" /> Apuntar una operación
              </Tecla>
            )}
          />
          {/* Con el diario vacío no hay pestañas: solo el primer paso. */}
          {conPestanas && (
            <div className="dn-pestanas dj-pestanas" ref={tabsRef} role="tablist" aria-label="Vista del diario">
              {VIEWS.map(v => (
                <button key={v.value} type="button" role="tab" className="dn-pestana" aria-selected={view === v.value} onClick={() => { if (view !== v.value) sonar("pestana"); goTo(v.value); }}>
                  {v.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Reiniciar el diario: un aviso que hay que contestar (pedido por el admin
          el 13-11-2026). El foco empieza en «Cancelar»: lo que se pulsa sin
          pensar no puede ser lo que lo borra todo. */}
      {resetOpen && createPortal(
        <div className="dn-velo" onClick={() => { if (!resetting) setResetOpen(false); }}>
          <div
            className="dn-ventana" role="alertdialog" aria-modal="true"
            aria-labelledby="tj-reset-titulo" aria-describedby="tj-reset-texto"
            onClick={e => e.stopPropagation()}
          >
            <h2 id="tj-reset-titulo" className="dn-h2">¿Reiniciar tu diario?</h2>
            <div id="tj-reset-texto">
              <p className="dj-reinicio-aviso">Es irreversible. Se borrará para siempre:</p>
              <ul className="dn-filas">
                <li className="dn-fila">{trades.length === 1 ? "Tu operación" : `Tus ${trades.length} operaciones`}, con sus capturas</li>
                <li className="dn-fila">Tu capital inicial</li>
                <li className="dn-fila">{diasApuntados === 1 ? "El día con emociones y notas" : `Los ${diasApuntados} días con emociones y notas`}</li>
                <li className="dn-fila">Los hitos del diario que hayas conseguido</li>
              </ul>
            </div>
            {resetError && <p className="dn-aviso dn-aviso--error dj-reinicio-error" role="alert">No se pudo reiniciar. {resetError}</p>}
            <div className="dn-ventana-pie">
              <Tecla color="blanca" className="pb-tecla-linea" onClick={() => setResetOpen(false)} disabled={resetting} autoFocus>
                Cancelar
              </Tecla>
              <Tecla color="coral" className="dj-borrar" onClick={handleReset} disabled={resetting}>
                {resetting ? "Borrando…" : "Sí, borrar todo"}
              </Tecla>
            </div>
          </div>
        </div>,
        document.body,
      )}

      <AnimatePresence initial={false}>
        {/* Una operación nueva a medias se cierra al salir del Resumen; una edición sigue abierta. */}
        {!sinCapital && formOpen && (editing || canAdd) && (
          <motion.div key="formulario">
            <TjTradeForm
              key={editing?.id ?? `new-${newDate?.getTime() ?? "ahora"}`}
              editing={editing}
              initialDate={newDate ?? undefined}
              pairOptions={distinctByUse([...pairs, ...COMMON_PAIRS])}
              strategyOptions={strategies}
              equity={capital != null ? capital + account.stats.totalPnl : null}
              onSaved={onSaved}
              onClose={() => closeForm()}
              dias={dias}
              onSaveDia={saveDia}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sin AnimatePresence ni salida a propósito (12-11-2026): la vista nueva
          sustituye a la vieja en el mismo fotograma, o la página encogería un
          instante y el navegador recolocaría el scroll. */}
      <div ref={sueloRef} className="dj-suelo">
        <div key={sinCapital ? "sin-capital" : trades.length === 0 ? "vacio" : view} className="dj-vista">
          {sinCapital ? (
            <section className="pb-franja">
              <div className="pb-in">
                <h2 className="dn-h2">Cómo empieza tu diario</h2>
                <p className="dn-sub dj-texto">
                  Con tu capital inicial se calculan tu balance, tu rentabilidad en % y cuánto arriesgas en cada
                  operación. Hasta que lo pongas no se puede apuntar nada.
                </p>
                <ol className="dj-pasos">
                  <li><b>1</b><span>Escribe arriba el capital con el que empiezas, en dólares.</span></li>
                  <li><b>2</b><span>Guárdalo. Podrás cambiarlo después con el lápiz del balance.</span></li>
                  <li><b>3</b><span>Apunta tu primera operación.</span></li>
                </ol>
              </div>
            </section>
          ) : trades.length === 0 ? (
            <>
              <section className="pb-franja">
                <div className="pb-in dj-empieza">
                  <div>
                    <h2 className="dn-h2">Empieza tu diario</h2>
                    <p className="dn-sub dj-texto">
                      Apunta cada operación con su riesgo, su objetivo y el porqué. A partir de 30 operaciones, tus
                      números empiezan a decir la verdad.
                    </p>
                  </div>
                  <Tecla color="amarillo" onClick={() => openNew()}><Plus size={18} strokeWidth={3} aria-hidden="true" /> Registrar mi primera operación</Tecla>
                </div>
              </section>
              <section className="pb-franja pb-franja--lila"><div className="pb-in">{calendar}</div></section>
              <section className="pb-franja"><div className="pb-in">{summary}</div></section>
            </>
          ) : view === "resumen" ? (
            <>
              {/* El calendario, a todo el ancho y lo primero; la cuenta, debajo. */}
              <section className="pb-franja pb-franja--lila"><div className="pb-in">{calendar}</div></section>
              <section className="pb-franja"><div className="pb-in">{summary}</div></section>
              <section className="pb-franja pb-franja--lila">
                <div className="pb-in dn-pila">
                  <TjEquityCard series={account.series} capital={capital} drawdown={account.drawdown} />
                  <div className="dn-rejilla dj-duo">
                    <TjRecentTrades trades={trades} onSeeAll={() => goTo("operaciones")} />
                    <TjMilestoneTeaser milestones={account.milestones} onOpen={() => goTo("hitos")} />
                  </div>
                </div>
              </section>
            </>
          ) : (
            <section className="pb-franja pb-franja--lila">
              <div className="pb-in dn-pila">
                {view === "emociones" && (
                  <TjEmotions trades={trades} dias={dias} now={now} onOpenToday={() => { goTo("resumen"); openNew(); }} />
                )}
                {view === "analisis" && (filtered.length ? <TjAnalysis trades={filtered} ctx={ctx} filtros={filterBar} /> : noMatch)}
                {view === "operaciones" && (filtered.length
                  ? <TjTradeLog trades={filtered} ctx={ctx} dias={dias} onEdit={openEdit} onDelete={onDelete} filtros={filterBar} />
                  : noMatch)}
                {view === "hitos" && (
                  <TjMilestones
                    milestones={account.milestones}
                    trades={trades}
                    now={now}
                    onDefineCapital={() => { setEditingCapital(true); goTo("resumen"); }}
                  />
                )}
              </div>
            </section>
          )}
        </div>
      </div>
    </MotionConfig>
  );
}
