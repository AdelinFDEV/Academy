"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpDown, ArrowUpRight, Brain, Camera, CalendarDays, Check, ChevronDown, ClipboardCheck, Flag, Minus, PenLine, Tag, Target, TrendingDown, TrendingUp, X } from "lucide-react";
import Tecla from "@/components/cuaderno/Tecla";
import { useGiro } from "@/components/cuaderno/useGiro";
import { sonar } from "@/lib/sonidos";
import TjFechaPop from "./TjFechaPop";
import TjImportePop, { type Sugerencia } from "./TjImportePop";
import { dateTime, moneyStr, pctStr, pnlStr, ratioStr, toneOf } from "./tjFormat";
import { RISK_LIMIT_PCT, type Direction, type Trade, type TradeResult } from "./tjStats";
import TjDayJournal from "./TjDayJournal";
import { fechaKey, type DiaDiario, type DiasMap } from "./tjDias";
import { SIN_CAPTURAS, TIPOS_CAPTURA, TjCapturasCampo, capturaDe, type CapturasPendientes } from "./TjCapturas";
import { bloquearScroll, useAjusteTeclado } from "./useVentanaMovil";

/** Las notas: un párrafo breve (30-11-2026). */
/** Las estrategias: como mucho tres nombres guardados, cortos. */
const ESTRATEGIAS_MAX = 3;
const ESTRATEGIA_LARGO = 24;

interface FormState {
  date: string;
  pair: string;
  direction: Direction;
  risk_amount: string;
  expected_gain: string;
  result: TradeResult;
  real_pnl: string;
  strategy: string;
  notes: string;
}

const RESULT_LABEL: Record<TradeResult, string> = { win: "Ganada", loss: "Perdida", breakeven: "Breakeven" };
const RESULTADOS: { valor: TradeResult; tono: "win" | "loss" | "be"; icono: typeof TrendingUp }[] = [
  { valor: "win", tono: "win", icono: TrendingUp },
  { valor: "loss", tono: "loss", icono: TrendingDown },
  { valor: "breakeven", tono: "be", icono: Minus },
];
const DIRECCIONES: { valor: Direction; titulo: string; ayuda: string; icono: typeof ArrowUpRight }[] = [
  { valor: "long", titulo: "Long", ayuda: "Compras: ganas si sube", icono: ArrowUpRight },
  { valor: "short", titulo: "Short", ayuda: "Vendes: ganas si baja", icono: ArrowDownRight },
];

/** Los cuatro pares de la ventanita, a un toque (pedido por el admin el 30-11-2026). */
const PARES = ["BTC/USDT", "ETH/USDT", "SOL/USDT", "XRP/USDT"];
const NOMBRE_PAR: Record<string, string> = { "BTC/USDT": "Bitcoin", "ETH/USDT": "Ethereum", "SOL/USDT": "Solana", "XRP/USDT": "XRP" };

/** La moneda de un par, para su color: btc, eth, sol, xrp u otra. */
const monedaDe = (par: string) => {
  const base = par.split("/")[0].toLowerCase();
  return ["btc", "eth", "sol", "xrp"].includes(base) ? base : "otra";
};

/**
 * Instante real -> texto para el selector de fecha, que trabaja en hora de
 * pared sin zona ("2026-09-01T22:07"). Hay que desplazar el instante por el
 * desfase local ANTES de serializar para que salga la hora del reloj del visitante.
 */
function toInputValue(d: Date): string {
  const copia = new Date(d);
  copia.setSeconds(0, 0);
  copia.setMinutes(copia.getMinutes() - copia.getTimezoneOffset());
  return copia.toISOString().slice(0, 16);
}

/**
 * Hora de pared -> instante real en ISO con zona. La columna `date` es
 * timestamptz: si recibe texto sin desfase lo da por UTC, y quien apuntaba una
 * operación a las 22:07 la veía a la 01:07 del día siguiente. `new Date(texto)`
 * lo interpreta como hora LOCAL, que es lo que quiso escribir el usuario.
 */
function inputValueToIso(valor: string): string {
  const d = new Date(valor);
  return isNaN(d.getTime()) ? valor : d.toISOString();
}

const errorMessage = (err: unknown) => (err instanceof Error ? err.message : "Ha ocurrido un error inesperado");

function fromTrade(t: Trade | null, initialDate?: Date): FormState {
  if (!t) {
    return {
      date: toInputValue(initialDate ?? new Date()), pair: "", direction: "long", risk_amount: "", expected_gain: "",
      result: "win", real_pnl: "", strategy: "", notes: "",
    };
  }
  return {
    date: toInputValue(new Date(t.date)), pair: t.pair, direction: t.direction,
    risk_amount: String(t.risk_amount), expected_gain: String(t.expected_gain),
    result: t.result, real_pnl: t.real_pnl != null ? String(t.real_pnl) : "",
    strategy: t.strategy ?? "", notes: t.notes ?? "",
  };
}

interface Props {
  editing: Trade | null;
  /** Fecha con la que abrir una operación nueva (desde un día del calendario). */
  initialDate?: Date;
  pairOptions: string[];
  strategyOptions: string[];
  equity: number | null;
  /** `cerrar = false`: los datos ya están guardados, pero faltan las capturas. */
  onSaved: (trade: Trade, cerrar?: boolean) => void;
  onClose: () => void;
  /** Ánimo y nota por día: el formulario enseña los del día de la operación. */
  dias: DiasMap;
  onSaveDia: (d: DiaDiario, opciones?: { mudo?: boolean }) => Promise<void>;
}

/**
 * Los pasos, con su icono y la pregunta que responde cada uno (30-11-2026).
 * Desde ese día son siete: la dirección va en su propio paso (dos tarjetas
 * grandes y, al elegir, se avanza solo), para que cada pantalla pida UNA cosa.
 */
const GUIA: { icono: typeof Tag; pregunta: string; pista: string }[] = [
  { icono: Tag, pregunta: "¿Qué operaste y cuándo?", pista: "el par y la hora de entrada" },
  { icono: ArrowUpDown, pregunta: "¿Hacia dónde?", pista: "toca una y pasas al siguiente" },
  { icono: Target, pregunta: "¿Cuál era tu plan?", pista: "lo que arriesgas frente a lo que buscas" },
  { icono: Flag, pregunta: "¿Cómo acabó?", pista: "si cerraste distinto, pon el P&L real" },
  { icono: PenLine, pregunta: "¿Por qué entraste?", pista: "la estrategia que seguiste" },
  { icono: Camera, pregunta: "El gráfico", pista: "antes de entrar y al salir" },
  { icono: Brain, pregunta: "Tu cabeza", pista: "cómo estabas ese día" },
  // Solo en el móvil (30-11-2026): el resguardo, en su propio paso al final.
  { icono: ClipboardCheck, pregunta: "Tu operación", pista: "repásala antes de guardarla" },
];

/** El rótulo de cada paso: su icono en una teclita, la pregunta y una pista a mano. */
function Leyenda({ i, opcional }: { i: number; opcional?: boolean }) {
  const { icono: Icono, pregunta, pista } = GUIA[i];
  return (
    <legend className="djf-leyenda">
      <b aria-hidden="true"><Icono size={20} strokeWidth={2.6} /></b>
      <span className="djf-leyenda-txt">
        <span>{pregunta}</span>
        <small className="dj-nota">{pista}</small>
      </span>
      {opcional && <span className="dj-chip">Opcional</span>}
    </legend>
  );
}

export default function TjTradeForm({ editing, initialDate, pairOptions, strategyOptions, equity, onSaved, onClose, dias, onSaveDia }: Props) {
  const [form, setForm] = useState<FormState>(() => fromTrade(editing, initialDate));
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [capturas, setCapturas] = useState<CapturasPendientes>(SIN_CAPTURAS);
  // En qué paso de la ventana se está (0 = el primero).
  const [paso, setPaso] = useState(0);
  /*
   * En el móvil (< 900 px) hay un OCTAVO paso, «El repaso», con el resguardo
   * de lo que se va a guardar (30-11-2026, pedido por el admin: debajo de los
   * otros pasos rompía la ventana). En el escritorio son siete y el resguardo
   * sigue a la derecha en todos.
   */
  const [esMovil, setEsMovil] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 899px)");
    const ver = () => setEsMovil(mq.matches);
    ver();
    mq.addEventListener("change", ver);
    return () => mq.removeEventListener("change", ver);
  }, []);
  // La ventanita para elegir el par (30-11-2026): cuatro pares grandes y, si
  // no es ninguno, un campo para escribir el tuyo.
  const [parAbierto, setParAbierto] = useState(false);
  const [parOtro, setParOtro] = useState("");
  // La ventanita de la fecha: primero el día, luego la hora (30-11-2026).
  const [fechaAbierta, setFechaAbierta] = useState(false);
  // Las ventanitas de «El porqué» (30-11-2026).
  const [estrategiaAbierta, setEstrategiaAbierta] = useState(false);
  const [nuevaEstrategia, setNuevaEstrategia] = useState("");
  // La ventanita de las cifras del plan: el riesgo o el objetivo (30-11-2026).
  const [importeAbierto, setImporteAbierto] = useState<"risk" | "gain" | "real" | null>(null);
  // El resguardo gira para enseñar los detalles (30-11-2026).
  const { girada, alternar, claseGiro } = useGiro();
  const ventana = useRef<HTMLElement>(null);
  const velo = useRef<HTMLDivElement>(null);
  // En el móvil, el pie con «Siguiente» y «Guardar» no se esconde bajo el teclado.
  useAjusteTeclado(velo);

  // Con la ventana abierta, la página de detrás no se desplaza. El foco entra en
  // la ventana al abrirla y vuelve a donde estaba (el botón que la abrió) al cerrarla.
  useEffect(() => {
    const foco = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const soltar = bloquearScroll();
    ventana.current?.focus({ preventScroll: true });
    return () => {
      soltar();
      foco?.focus({ preventScroll: true });
    };
  }, []);
  // La operación tal como está en el servidor. Una nueva pasa a tener una en
  // cuanto se guardan sus datos: si después falla una captura y se reintenta,
  // se edita esa en vez de crear otra igual.
  const [guardada, setGuardada] = useState<Trade | null>(editing);

  const set = <K extends keyof FormState>(k: K, v: FormState[K]) => setForm(f => ({ ...f, [k]: v }));

  const risk = parseFloat(form.risk_amount);
  const gain = parseFloat(form.expected_gain);
  const hasRisk = !isNaN(risk) && risk > 0;
  // Con P&L real, manda él: la API guarda ese importe y saca el resultado de su signo.
  const real = form.real_pnl.trim() === "" ? null : Number(form.real_pnl);
  const hasReal = real != null && Number.isFinite(real);
  const result: TradeResult = hasReal ? (real > 0 ? "win" : real < 0 ? "loss" : "breakeven") : form.result;
  const planned = result === "breakeven" ? 0 : result === "win" ? (isNaN(gain) ? null : gain) : hasRisk ? -risk : null;
  const pnl = hasReal ? real : planned;
  const riskPct = hasRisk && equity && equity > 0 ? (risk / equity) * 100 : null;
  const ratio = hasRisk && !isNaN(gain) && gain > 0 ? gain / risk : null;
  // El día de la operación, en el calendario del usuario: sus emociones van con ella.
  const fechaDia = fechaKey(isNaN(new Date(form.date).getTime()) ? new Date() : new Date(form.date));

  async function submit() {
    if (submitting) return;
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/trades", {
        method: guardada ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, date: inputValueToIso(form.date), ...(guardada ? { id: guardada.id } : {}) }),
      });
      if (!res.ok) throw new Error((await res.json()).error ?? "Error al guardar");
      let trade: Trade = await res.json();
      // La respuesta de editar no trae cambios en las capturas, pero sí su estado actual.
      setGuardada(trade);

      // Las capturas van después y una a una: necesitan el id de la operación.
      const pendientes = TIPOS_CAPTURA.filter((tipo) => capturas[tipo].archivo || (capturas[tipo].quitar && capturaDe(trade, tipo)));
      if (pendientes.length) onSaved(trade, false);
      for (const tipo of pendientes) {
        const { archivo } = capturas[tipo];
        let r: Response;
        if (archivo) {
          const datos = new FormData();
          datos.set("id", trade.id);
          datos.set("tipo", tipo);
          datos.set("archivo", archivo, `${tipo}.webp`);
          r = await fetch("/api/trades/captura", { method: "POST", body: datos });
        } else {
          r = await fetch("/api/trades/captura", {
            method: "DELETE",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id: trade.id, tipo }),
          });
        }
        if (!r.ok) {
          const motivo = (await r.json().catch(() => null))?.error ?? "no se pudo subir";
          throw new Error(`La operación está guardada, pero la captura no: ${motivo}`);
        }
        trade = await r.json();
        setGuardada(trade);
        setCapturas((c) => ({ ...c, [tipo]: SIN_CAPTURAS[tipo] }));
      }
      onSaved(trade);
    } catch (err) {
      sonar("error");
      setError(errorMessage(err));
    } finally {
      setSubmitting(false);
    }
  }

  // Para el dibujo del plan: qué parte de la barra es riesgo y cuál objetivo.
  const hayPlan = hasRisk && !isNaN(gain) && gain > 0;
  const parteRiesgo = hayPlan ? (risk / (risk + gain)) * 100 : 50;
  const tonoRatio = ratio == null ? "" : ratio >= 2 ? "win" : ratio >= 1 ? "be" : "loss";
  const riesgoAlto = riskPct != null && riskPct > RISK_LIMIT_PCT;
  const tonoPnl = pnl == null ? "" : toneOf(pnl);
  const fechaOk = !isNaN(new Date(form.date).getTime());

  // Los atajos de las ventanitas del plan (30-11-2026). El riesgo, como un %
  // de lo que tienes ahora en la cuenta (o cifras redondas si aún no hay
  // capital); el objetivo, como 1R, 1,5R, 2R o 3R del riesgo puesto.
  const r2 = (x: number) => Math.round(x * 100) / 100;
  // Las estrategias guardadas: las tres que más usas (30-11-2026). La que ya
  // tiene la operación, aunque sea otra, también sale, para poder dejarla.
  const estrategiasGuardadas = [...new Set([...strategyOptions.slice(0, ESTRATEGIAS_MAX), ...(form.strategy && !strategyOptions.slice(0, ESTRATEGIAS_MAX).includes(form.strategy) && strategyOptions.length < ESTRATEGIAS_MAX ? [form.strategy] : [])])].slice(0, ESTRATEGIAS_MAX);
  const atajosRiesgo: Sugerencia[] = equity && equity > 0
    ? [0.5, 1, 2].map((p) => ({ label: `${String(p).replace(".", ",")} %`, valor: r2((equity * p) / 100), sub: moneyStr(r2((equity * p) / 100)) }))
    : [25, 50, 100, 200].map((v) => ({ label: moneyStr(v), valor: v }));
  const atajosObjetivo: Sugerencia[] = hasRisk
    ? [1, 1.5, 2, 3].map((x) => ({ label: `${String(x).replace(".", ",")}R`, valor: r2(risk * x), sub: moneyStr(r2(risk * x)) }))
    : [50, 100, 200, 400].map((v) => ({ label: moneyStr(v), valor: v }));

  /*
   * Los pasos de la ventana (13-11-2026). `ok` dice si se puede pasar al
   * siguiente: en los obligatorios, que esté relleno lo que la operación
   * necesita; los opcionales siempre dejan pasar. `vacio` solo cambia el texto
   * del botón: «Omitir» si no se ha puesto nada, «Siguiente» si sí.
   */
  const riesgoOk = form.risk_amount.trim() !== "" && !isNaN(risk) && risk >= 0;
  const objetivoOk = form.expected_gain.trim() !== "" && !isNaN(gain) && gain >= 0;
  const hayCapturas = TIPOS_CAPTURA.some((t) => capturas[t].archivo || (capturaDe(guardada, t) && !capturas[t].quitar));
  const pasos: { titulo: string; opcional: boolean; ok: boolean; vacio: boolean; falta: string }[] = [
    { titulo: "El activo", opcional: false, ok: form.pair.trim() !== "" && fechaOk, vacio: false, falta: "Escribe el par para seguir" },
    { titulo: "Dirección", opcional: false, ok: true, vacio: false, falta: "" },
    { titulo: "El plan", opcional: false, ok: riesgoOk && objetivoOk, vacio: false, falta: "Pon cuánto arriesgas y cuánto quieres ganar" },
    { titulo: "Cómo acabó", opcional: false, ok: !hasReal || Number.isFinite(real), vacio: false, falta: "" },
    { titulo: "El porqué", opcional: true, ok: true, vacio: !form.strategy.trim(), falta: "" },
    { titulo: "El gráfico", opcional: true, ok: true, vacio: !hayCapturas, falta: "" },
    { titulo: "Tu cabeza", opcional: true, ok: true, vacio: !dias[fechaDia]?.animo && !dias[fechaDia]?.nota, falta: "" },
    ...(esMovil ? [{ titulo: "El repaso", opcional: false, ok: true, vacio: false, falta: "" }] : []),
  ];
  const ULTIMO = pasos.length - 1;
  // Si la pantalla se ensancha estando en «El repaso», cuenta como el último que existe.
  const pasoVisible = Math.min(paso, ULTIMO);
  // Hasta dónde se puede saltar desde el índice: el primer paso obligatorio sin rellenar.
  const primeroSinHacer = pasos.findIndex((x) => !x.ok);
  const tope = primeroSinHacer === -1 ? ULTIMO : primeroSinHacer;
  const actual = pasos[pasoVisible];
  /*
   * UNA OPERACIÓN NUEVA PASA POR TODOS LOS PASOS (30-11-2026, pedido por el
   * admin; antes, desde el 17-11-2026, «Guardar ya» y «Más detalles» dejaban
   * guardar al rellenar lo obligatorio). Los opcionales siguen siéndolo: su
   * botón dice «Omitir» si no se ha puesto nada, pero hay que pasar por ellos;
   * solo el último paso guarda. Al EDITAR una operación ya guardada sí se puede
   * guardar desde cualquier paso: todo está relleno y recorrerlo entero para
   * cambiar una cifra sería absurdo.
   */
  const guardarYa = !!editing && paso < ULTIMO && primeroSinHacer === -1;

  /** Enter o el botón principal: avanza si el paso está completo; en el último, guarda. */
  function alEnviar(e: React.FormEvent) {
    e.preventDefault();
    if (paso < ULTIMO) {
      if (actual.ok) {
        sonar("pestana");
        setPaso(paso + 1);
      }
      return;
    }
    void submit();
  }

  /*
   * El formulario es una ventana en el centro de la pantalla que se recorre
   * paso a paso con «Atrás» y «Siguiente» (pedido por el admin el 13-11-2026).
   * Va en un portal y su envoltorio lleva también la clase `trading-journal`:
   * así heredan sus colores y estilos los campos, los tonos y las caras del
   * ánimo, que en el CSS cuelgan de esa clase. No se cierra pulsando fuera:
   * sería muy fácil perder una operación a medio escribir.
   *
   * Estilo «Cuaderno de estudio» (17-11-2026): una ficha de papel para apuntar
   * la operación. Las elecciones son teclas grandes que se quedan hundidas al
   * elegirlas; a la derecha, el resguardo con lo que se va a guardar.
   */
  return createPortal(
    <div className="trading-journal djf-portal">
      <div className="dj-velo djf-velo" ref={velo}>
        <section
          ref={ventana} tabIndex={-1}
          className="dj-ventana djf" role="dialog" aria-modal="true" aria-labelledby="djf-titulo"
          onKeyDown={(e) => e.key === "Escape" && onClose()}
        >
          <header className="djf-cab">
            <div className="djf-cab-txt">
              <span className="dj-etq">Paso {paso + 1} de {pasos.length}{actual.opcional ? " · opcional" : ""}</span>
              <h2 id="djf-titulo">{editing ? "Editar operación" : "Nueva operación"}</h2>
              <span className="dj-nota">{actual.titulo}</span>
            </div>
            <Tecla color="blanca" tamano="peq" icono className="djf-cerrar" onClick={onClose} aria-label="Cerrar sin guardar">
              <X size={18} strokeWidth={2.8} aria-hidden="true" />
            </Tecla>
          </header>

          <div
            className="dj-barra djf-barra" role="progressbar" aria-label="Avance de la operación"
            aria-valuemin={1} aria-valuemax={pasos.length} aria-valuenow={paso + 1}
          >
            <i style={{ width: `${((paso + 1) / pasos.length) * 100}%` }} />
          </div>

          <ol className="djf-indice" aria-label="Pasos de la operación">
            {pasos.map((x, i) => (
              <li key={x.titulo}>
                <Tecla
                  tamano="peq"
                  color={i === paso ? "azul" : i < paso ? "menta" : "blanca"}
                  className="djf-indice-tecla"
                  sonido={i === paso ? undefined : "pestana"}
                  onClick={() => setPaso(i)}
                  disabled={i > tope}
                  aria-current={i === paso ? "step" : undefined}
                  aria-label={`Paso ${i + 1}: ${x.titulo}${i < paso ? " (hecho)" : ""}`}
                >
                  <b aria-hidden="true">{i < paso ? <Check size={14} strokeWidth={3.2} /> : i + 1}</b>
                  <span aria-hidden="true">{x.titulo}</span>
                </Tecla>
              </li>
            ))}
          </ol>

          <form onSubmit={alEnviar} className="djf-form">
            <div className="djf-cuerpo">
              {/* La guía de pasos, en vertical (solo en el ordenador; en el
                  móvil sigue la fila de teclas de arriba). Cada paso con su
                  icono; los hechos, con su check; los que aún no se pueden
                  abrir, apagados. */}
              <nav className="djf-guia" aria-label="Pasos de la operación">
                <ol>
                  {pasos.map((x, i) => {
                    const Icono = GUIA[i].icono;
                    const estado = i === paso ? "is-actual" : i < paso ? "is-hecho" : i > tope ? "is-cerrado" : "";
                    return (
                      <li key={x.titulo} className={estado}>
                        <button
                          type="button"
                          onClick={() => { if (i <= tope) { sonar("pestana"); setPaso(i); } }}
                          disabled={i > tope}
                          aria-current={i === paso ? "step" : undefined}
                        >
                          <span className="djf-guia-ic" aria-hidden="true">
                            {i < paso ? <Check size={15} strokeWidth={3.2} /> : <Icono size={15} strokeWidth={2.6} />}
                          </span>
                          <span className="djf-guia-txt">
                            <span>{x.titulo}</span>
                            {x.opcional && <small>opcional</small>}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ol>
                <span className="djf-guia-cuenta" aria-hidden="true"><b>{paso + 1}</b> de {pasos.length}</span>
              </nav>

              <div className="djf-pasos" key={paso}>
                {paso === 0 && (
                <fieldset className="djf-paso">
                  <Leyenda i={0} />
                  <div className="djf-fila">
                    <div className="dj-campo">
                      <span className="dj-campo-tit">Par</span>
                      <button type="button" className={`djf-par-boton${form.pair ? "" : " is-vacio"}`} onClick={() => { sonar("pestana"); setParOtro(PARES.includes(form.pair) ? "" : form.pair); setParAbierto(true); }} aria-haspopup="dialog">
                        {form.pair ? <><span className={`djf-moneda is-${monedaDe(form.pair)}`} aria-hidden="true">{form.pair.split("/")[0].slice(0, 4)}</span><b>{form.pair}</b></> : <span>Elige el par</span>}
                        <ChevronDown size={18} strokeWidth={2.6} aria-hidden="true" />
                      </button>
                      <span className="ayuda">Los cuatro de siempre a un toque; si es otro (oro, un índice, una acción…), lo escribes.</span>
                    </div>
                    <div className="dj-campo">
                      <span className="dj-campo-tit">Fecha y hora</span>
                      <button type="button" className="djf-par-boton djf-fecha-boton" onClick={() => { sonar("pestana"); setFechaAbierta(true); }} aria-haspopup="dialog">
                        <span className="djf-fecha-boton-ic" aria-hidden="true"><CalendarDays size={18} strokeWidth={2.5} /></span>
                        <b>{fechaOk ? dateTime(inputValueToIso(form.date)) : "Elige el día"}</b>
                        <ChevronDown size={18} strokeWidth={2.6} aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </fieldset>
                )}
                {/* La dirección, sola en su paso: dos tarjetas grandes; al tocar
                    una, se pasa al plan (30-11-2026). */}
                {paso === 1 && (
                <fieldset className="djf-paso">
                  <Leyenda i={1} />
                  <div className="djf-opciones djf-direcciones" role="radiogroup" aria-label="Dirección">
                    {DIRECCIONES.map(({ valor, titulo, ayuda, icono: Icono }) => {
                      const on = form.direction === valor;
                      return (
                        <Tecla
                          key={valor} role="radio" aria-checked={on}
                          color={on ? (valor === "long" ? "azul" : "lila") : "blanca"}
                          className={`djf-opcion djf-direccion is-${valor}${on ? " is-on" : ""}`}
                          sonido="elegir"
                          onClick={() => { set("direction", valor); setPaso(2); }}
                        >
                          <span className="djf-opcion-icono" aria-hidden="true"><Icono size={34} strokeWidth={2.6} /></span>
                          <span className="djf-opcion-txt"><strong>{titulo}</strong><small>{ayuda}</small></span>
                        </Tecla>
                      );
                    })}
                  </div>
                </fieldset>
                )}
                {paso === 2 && (
                <fieldset className="djf-paso">
                  <Leyenda i={2} />
                  {/* Las dos cifras del plan se ponen en una ventanita
                      (30-11-2026): aquí solo se ven, en grande, y se tocan. */}
                  <div className="djf-fila djf-importes">
                    <div className="dj-campo">
                      <span className="dj-campo-tit">Cuánto arriesgas</span>
                      <button type="button" className={`djf-importe is-riesgo${riesgoOk ? "" : " is-vacio"}`} onClick={() => { sonar("pestana"); setImporteAbierto("risk"); }} aria-haspopup="dialog">
                        {riesgoOk ? <b>{moneyStr(risk)}</b> : <span>Toca para ponerlo</span>}
                        {riesgoOk && riskPct != null && <small className={riesgoAlto ? "is-alto" : undefined}>{pctStr(riskPct, false, 2)} de tu cuenta</small>}
                      </button>
                      <span className="ayuda">lo que pierdes si salta el stop</span>
                    </div>
                    <div className="dj-campo">
                      <span className="dj-campo-tit">Cuánto quieres ganar</span>
                      <button type="button" className={`djf-importe is-objetivo${objetivoOk ? "" : " is-vacio"}`} onClick={() => { sonar("pestana"); setImporteAbierto("gain"); }} aria-haspopup="dialog">
                        {objetivoOk ? <b>{moneyStr(gain)}</b> : <span>Toca para ponerlo</span>}
                        {objetivoOk && hasRisk && gain > 0 && <small>ratio {ratioStr(gain / risk)}</small>}
                      </button>
                      <span className="ayuda">lo que ganas si llega al objetivo</span>
                    </div>
                  </div>
                  <div className={`djf-plan${hayPlan ? "" : " is-vacio"}`} aria-hidden="true">
                    <div className="djf-plan-barra">
                      <span className="djf-plan-riesgo" style={{ width: `${parteRiesgo}%` }} />
                      <span className="djf-plan-objetivo" />
                    </div>
                    <div className="djf-plan-pie">
                      <span>Riesgo</span>
                      <strong className={tonoRatio ? `tone-${tonoRatio}` : undefined}>{ratio != null ? `R:R ${ratioStr(ratio)}` : "Rellena los dos para ver tu ratio"}</strong>
                      <span>Objetivo</span>
                    </div>
                  </div>
                  {riesgoAlto && (
                    <p className="djf-riesgo-corto" role="status">
                      <b aria-hidden="true">!</b> Arriesgas más del {RISK_LIMIT_PCT} % de tu cuenta en esta operación
                    </p>
                  )}
                </fieldset>
                )}
                {/* «Cómo acabó», rehecho el 30-11-2026: tres fichas grandes en
                    vertical que dicen qué se apunta con cada una, y el P&L real
                    como una tarjeta discreta que abre su ventanita. */}
                {paso === 3 && (
                <fieldset className="djf-paso">
                  <Leyenda i={3} />
                  <div className="djf-opciones is-tres djf-resultados" role="radiogroup" aria-label="Resultado">
                    {RESULTADOS.map(({ valor, tono, icono: Icono }) => {
                      const on = result === valor;
                      const apunta = valor === "win" ? (objetivoOk ? pnlStr(gain) : "tu objetivo") : valor === "loss" ? (riesgoOk ? pnlStr(-risk) : "tu riesgo") : "0,00 $";
                      return (
                        <Tecla
                          key={valor} role="radio" aria-checked={on}
                          color="blanca"
                          className={`djf-opcion djf-res djf-resultado is-${tono}${on ? " is-on" : ""}`}
                          sonido="elegir"
                          onClick={() => set("result", valor)}
                          disabled={hasReal}
                          title={hasReal ? "Se deduce del signo del P&L real" : undefined}
                        >
                          <span className="djf-opcion-icono" aria-hidden="true"><Icono size={28} strokeWidth={2.6} /></span>
                          <span className="djf-opcion-txt">
                            <strong>{RESULT_LABEL[valor]}</strong>
                            <small>{hasReal ? "según tu P&L real" : `se apunta ${apunta}`}</small>
                          </span>
                        </Tecla>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    className={`djf-real${hasReal ? ` is-puesto tone-${toneOf(real ?? 0)}` : ""}`}
                    onClick={() => { sonar("pestana"); setImporteAbierto("real"); }}
                    aria-haspopup="dialog"
                  >
                    <span className="djf-real-ic" aria-hidden="true"><PenLine size={16} strokeWidth={2.6} /></span>
                    <span className="djf-real-txt">
                      {hasReal ? (
                        <>
                          <b>P&L real: {pnlStr(real ?? 0)}</b>
                          <small>el resultado sale de su signo · toca para cambiarlo</small>
                        </>
                      ) : (
                        <>
                          <b>¿Cerraste distinto del plan?</b>
                          <small>pon lo que ganaste o perdiste de verdad (opcional)</small>
                        </>
                      )}
                    </span>
                    <ArrowRight size={16} strokeWidth={2.8} aria-hidden="true" />
                  </button>
                </fieldset>
                )}
                {/* «El porqué»: solo la estrategia, en su tarjeta, que abre su ventanita.
                    La nota se apunta UNA vez, en «Tu cabeza» (pedido por el admin el
                    30-11-2026): es la nota del día, la que sale en el calendario,
                    en Emociones y en Operaciones. */}
                {paso === 4 && (
                <fieldset className="djf-paso">
                  <Leyenda i={4} opcional />
                  <div className="djf-porque">
                    <button type="button" className={`djf-real djf-porque-tarjeta${form.strategy ? " is-puesto-azul" : ""}`} onClick={() => { sonar("pestana"); setEstrategiaAbierta(true); }} aria-haspopup="dialog">
                      <span className="djf-real-ic" aria-hidden="true"><Target size={16} strokeWidth={2.6} /></span>
                      <span className="djf-real-txt">
                        <span className="dj-etq">Estrategia</span>
                        <b>{form.strategy || "Sin estrategia"}</b>
                        <small>{form.strategy ? "toca para cambiarla" : "elige una o crea la tuya"}</small>
                      </span>
                      <ArrowRight size={16} strokeWidth={2.8} aria-hidden="true" />
                    </button>
                  </div>
                </fieldset>
                )}
                {paso === 5 && <TjCapturasCampo editing={guardada} pendientes={capturas} onChange={setCapturas} />}

                {/* Emociones del día: se guardan aparte, al pulsar el ánimo o al salir de la nota. */}
                {paso === 6 && (
                  <TjDayJournal
                    key={fechaDia}
                    fecha={fechaDia}
                    dia={dias[fechaDia]}
                    isToday={fechaDia === fechaKey(new Date())}
                    onSave={onSaveDia}
                  />
                )}
                {/* Solo en el móvil: el repaso, con el resguardo debajo. */}
                {esMovil && paso === 7 && (
                  <fieldset className="djf-paso djf-paso-repaso">
                    <Leyenda i={7} />
                  </fieldset>
                )}
              </div>

              {/* El resguardo: lo que se va a guardar, a la vista en todos los
                  pasos. Desde el 30-11-2026 es una tarjeta que gira (la misma
                  que todas las de la web, useGiro): delante, el par, la fecha y
                  el P&L; detrás, los detalles (resultado, ratio y riesgo). */}
              <aside className={`djf-resumen-zona${paso < ULTIMO ? " is-antes-del-final" : ""}`} aria-label="Resumen de la operación" aria-live="polite">
                <button
                  type="button"
                  className={`djf-resumen-giro giro-zona ${claseGiro}`}
                  onClick={alternar}
                  aria-pressed={girada}
                  aria-label={girada ? "Ver el resumen de la operación" : "Ver los detalles: resultado, ratio y riesgo"}
                >
                  <div className={`dj-ficha djf-resumen djf-resumen-cara is-${form.direction}`}>
                    <span className="dj-nota djf-resumen-nota">Lo que se va a guardar</span>
                    {/* El par entero en su línea; debajo, la dirección y la fecha. */}
                    <strong className={`djf-resumen-nombre${form.pair ? "" : " is-vacio"}`}>{form.pair || "Par"}</strong>
                    <div className="djf-resumen-linea">
                      <span className={`dj-dir is-${form.direction}`}>
                        {form.direction === "long" ? <ArrowUpRight size={12} strokeWidth={3} /> : <ArrowDownRight size={12} strokeWidth={3} />}
                        {form.direction === "long" ? "Long" : "Short"}
                      </span>
                      <span className="djf-resumen-fecha">{fechaOk ? dateTime(inputValueToIso(form.date)) : "Sin fecha"}</span>
                    </div>

                    <div className={`djf-pnl${tonoPnl ? ` tone-${tonoPnl}` : ""}`}>
                      <span className="dj-etq">P&L que se registra</span>
                      <strong className="dj-cifra">{pnl == null ? "—" : pnlStr(pnl)}</strong>
                      <small>
                        {pnl == null ? "Rellena el plan" : !hasReal ? "según el plan" : planned != null && real !== planned ? `real · el plan era ${pnlStr(planned)}` : "real, igual que el plan"}
                      </small>
                    </div>

                    {/* Los tres datos, también delante, en pastillas. */}
                    <dl className="djf-resumen-pastillas">
                      <div className={`tone-${result === "win" ? "win" : result === "loss" ? "loss" : "be"}`}>
                        <dt>Resultado</dt>
                        <dd>{RESULT_LABEL[result]}</dd>
                      </div>
                      <div className={tonoRatio ? `tone-${tonoRatio}` : undefined}>
                        <dt>R:R</dt>
                        <dd>{ratio != null ? ratioStr(ratio) : "—"}</dd>
                      </div>
                      <div className={riesgoAlto ? "is-alto" : undefined}>
                        <dt>Riesgo</dt>
                        <dd>{riskPct != null ? pctStr(riskPct, false, 1) : "—"}</dd>
                      </div>
                    </dl>

                    <span className="djf-resumen-girar">
                      {riesgoAlto && <b className="djf-resumen-alerta" aria-hidden="true">!</b>}
                      toca para ver los detalles
                    </span>
                  </div>

                  <div className={`dj-ficha djf-resumen djf-resumen-cara djf-resumen-detras is-${form.direction}`}>
                    <span className="dj-nota djf-resumen-nota">Los detalles</span>
                    <dl className="djf-datos">
                      <div>
                        <dt>Resultado</dt>
                        <dd><span className={`dj-chip tone-${result === "win" ? "win" : result === "loss" ? "loss" : "be"}`}>{RESULT_LABEL[result]}</span></dd>
                      </div>
                      <div>
                        <dt>Ratio R:R</dt>
                        <dd className={tonoRatio ? `tone-${tonoRatio}` : undefined}>{ratio != null ? ratioStr(ratio) : "—"}</dd>
                      </div>
                      <div className={riesgoAlto ? "is-alto" : undefined}>
                        <dt>Riesgo de la cuenta</dt>
                        <dd>{riskPct != null ? pctStr(riskPct, false, 2) : "—"}</dd>
                      </div>
                    </dl>
                    {riskPct != null && (
                      <div className={`dj-barra dj-barra--fina djf-medidor${riesgoAlto ? " is-alto" : ""}`} aria-hidden="true">
                        <i style={{ width: `${Math.min((riskPct / (RISK_LIMIT_PCT * 2)) * 100, 100)}%` }} />
                        <b />
                      </div>
                    )}
                    {riesgoAlto && (
                      <p className="djf-riesgo-corto">
                        <b aria-hidden="true">!</b> Más del {RISK_LIMIT_PCT} % de tu cuenta
                      </p>
                    )}
                    <span className="djf-resumen-girar">toca para volver</span>
                  </div>
                </button>
              </aside>
            </div>

            <div className="djf-pie">
              {error && (
                <div className="dj-aviso dj-aviso--error dj-aviso--peq djf-error" role="alert">
                  <span className="ic" aria-hidden="true">×</span>
                  <span><b>No se pudo guardar</b>{error}</span>
                </div>
              )}
              <Tecla color="blanca" className="djf-atras" sonido={paso === 0 ? undefined : "pestana"} onClick={() => (paso === 0 ? onClose() : setPaso(paso - 1))}>
                {paso === 0 ? "Cancelar" : <><ArrowLeft size={18} strokeWidth={2.8} aria-hidden="true" /> Atrás</>}
              </Tecla>
              <span className="djf-pie-nota" aria-live="polite">
                {!actual.ok
                  ? <span className="dj-nota">{actual.falta}</span>
                  : pnl != null ? <>Se registra <strong className={`dj-cifra tone-${tonoPnl}`}>{pnlStr(pnl)}</strong></> : ""}
              </span>
              <Tecla
                type="submit"
                color={paso < ULTIMO ? (guardarYa ? "blanca" : "azul") : "naranja"}
                className="djf-seguir"
                disabled={submitting || !actual.ok}
              >
                {paso < ULTIMO
                  ? <>{actual.opcional && actual.vacio ? "Omitir" : guardarYa ? "Más detalles" : "Siguiente"} <ArrowRight size={18} strokeWidth={2.8} aria-hidden="true" /></>
                  : <>{submitting ? "Guardando..." : guardada ? "Guardar cambios" : "Guardar operación"}{!submitting && <Check size={18} strokeWidth={3} aria-hidden="true" />}</>}
              </Tecla>
              {guardarYa && (
                <Tecla color="naranja" className="djf-guardar" onClick={() => void submit()} disabled={submitting}>
                  {submitting ? "Guardando..." : guardada ? "Guardar cambios" : "Guardar ya"}
                  {!submitting && <Check size={18} strokeWidth={3} aria-hidden="true" />}
                </Tecla>
              )}
            </div>
          </form>

          {/* Elegir el par (30-11-2026): una ventanita sobre la ventana, con los
              cuatro pares grandes, los que ya usaste y un campo para otro. Esc
              la cierra sin cerrar la operación. */}
          {/* La estrategia: como mucho tres nombres guardados (las tres que
              más usas), «Sin estrategia» y, si aún no tienes tres, una nueva. */}
          {estrategiaAbierta && (
            <div className="djf-par-velo" onClick={() => setEstrategiaAbierta(false)}>
              <div
                className="djf-par-pop djf-estrategia-pop" role="dialog" aria-modal="true" aria-labelledby="djf-estr-tit"
                onClick={(e) => e.stopPropagation()}
                onKeyDown={(e) => { if (e.key === "Escape") { e.stopPropagation(); setEstrategiaAbierta(false); } }}
              >
                <header className="djf-par-cab">
                  <div>
                    <span className="dj-etq">El porqué · la estrategia</span>
                    <h3 id="djf-estr-tit">¿Con qué estrategia?</h3>
                  </div>
                  <button type="button" className="djf-par-cerrar" onClick={() => setEstrategiaAbierta(false)} aria-label="Cerrar">
                    <X size={16} strokeWidth={2.8} aria-hidden="true" />
                  </button>
                </header>

                <div className="djf-estrategias">
                  {estrategiasGuardadas.map((s, i) => (
                    <button
                      key={s} type="button" autoFocus={i === 0}
                      className={`djf-estrategia${form.strategy === s ? " is-on" : ""}`}
                      onClick={() => { sonar("elegir"); set("strategy", s); setEstrategiaAbierta(false); }}
                    >
                      <span className="djf-estrategia-n" aria-hidden="true">{i + 1}</span>
                      <b>{s}</b>
                      {form.strategy === s && <Check size={17} strokeWidth={3} aria-hidden="true" />}
                    </button>
                  ))}
                  <button
                    type="button"
                    className={`djf-estrategia is-ninguna${!form.strategy ? " is-on" : ""}`}
                    onClick={() => { sonar("elegir"); set("strategy", ""); setEstrategiaAbierta(false); }}
                  >
                    <span className="djf-estrategia-n" aria-hidden="true"><Minus size={14} strokeWidth={3} /></span>
                    <b>Sin estrategia</b>
                    {!form.strategy && <Check size={17} strokeWidth={3} aria-hidden="true" />}
                  </button>
                </div>

                {estrategiasGuardadas.length < ESTRATEGIAS_MAX ? (
                  <form
                    className="djf-par-otro"
                    onSubmit={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      const v = nuevaEstrategia.trim().slice(0, ESTRATEGIA_LARGO);
                      if (!v) return;
                      sonar("elegir");
                      set("strategy", v);
                      setNuevaEstrategia("");
                      setEstrategiaAbierta(false);
                    }}
                  >
                    <label htmlFor="djf-estr-nueva" className="dj-nota">
                      ¿Una nueva? te quedan {ESTRATEGIAS_MAX - estrategiasGuardadas.length} de {ESTRATEGIAS_MAX}
                    </label>
                    <input
                      id="djf-estr-nueva" value={nuevaEstrategia} onChange={(e) => setNuevaEstrategia(e.target.value)}
                      placeholder="Scalping, swing, breakout…" maxLength={ESTRATEGIA_LARGO}
                    />
                    <button type="submit" className="djf-par-usar" disabled={!nuevaEstrategia.trim()}>Usar</button>
                  </form>
                ) : (
                  <p className="dj-nota djf-estrategia-tope">ya tienes tus {ESTRATEGIAS_MAX} estrategias: trabaja con ellas</p>
                )}
              </div>
            </div>
          )}


          {importeAbierto === "real" && (
            <TjImportePop
              etiqueta="Cómo acabó · el P&L real"
              titulo="¿Cuánto fue de verdad?"
              pista="lo que ganaste o perdiste al cerrar"
              valor={form.real_pnl}
              tono="objetivo"
              conSigno
              sugerencias={[]}
              onElegir={(v) => { set("real_pnl", v); setImporteAbierto(null); }}
              onCerrar={() => setImporteAbierto(null)}
            />
          )}

          {(importeAbierto === "risk" || importeAbierto === "gain") && (
            <TjImportePop
              etiqueta={importeAbierto === "risk" ? "El plan · el riesgo" : "El plan · el objetivo"}
              titulo={importeAbierto === "risk" ? "¿Cuánto arriesgas?" : "¿Cuánto quieres ganar?"}
              pista={importeAbierto === "risk" ? "lo que pierdes si salta el stop" : "lo que ganas si llega al objetivo"}
              valor={importeAbierto === "risk" ? form.risk_amount : form.expected_gain}
              tono={importeAbierto === "risk" ? "riesgo" : "objetivo"}
              sugerencias={importeAbierto === "risk" ? atajosRiesgo : atajosObjetivo}
              onElegir={(v) => { set(importeAbierto === "risk" ? "risk_amount" : "expected_gain", v); setImporteAbierto(null); }}
              onCerrar={() => setImporteAbierto(null)}
            />
          )}

          {fechaAbierta && (
            <TjFechaPop
              valor={form.date}
              onElegir={(v) => { set("date", v); setFechaAbierta(false); }}
              onCerrar={() => setFechaAbierta(false)}
            />
          )}

          {parAbierto && (
            <div className="djf-par-velo" onClick={() => setParAbierto(false)}>
              <div
                className="djf-par-pop" role="dialog" aria-modal="true" aria-labelledby="djf-par-tit"
                onClick={(e) => e.stopPropagation()}
                onKeyDown={(e) => { if (e.key === "Escape") { e.stopPropagation(); setParAbierto(false); } }}
              >
                <header className="djf-par-cab">
                  <div>
                    <span className="dj-etq">El activo</span>
                    <h3 id="djf-par-tit">¿Qué par operaste?</h3>
                  </div>
                  <button type="button" className="djf-par-cerrar" onClick={() => setParAbierto(false)} aria-label="Cerrar">
                    <X size={16} strokeWidth={2.8} aria-hidden="true" />
                  </button>
                </header>

                <div className="djf-par-rejilla">
                  {PARES.map((p, i) => (
                    <button
                      key={p} type="button" autoFocus={i === 0}
                      className={`djf-par-opcion is-${monedaDe(p)}${form.pair === p ? " is-on" : ""}`}
                      onClick={() => { sonar("elegir"); set("pair", p); setParAbierto(false); }}
                    >
                      <span className="djf-moneda" aria-hidden="true">{p.split("/")[0]}</span>
                      <span className="djf-par-opcion-txt"><b>{p}</b><small>{NOMBRE_PAR[p]}</small></span>
                      {form.pair === p && <Check size={18} strokeWidth={3} className="djf-par-check" aria-hidden="true" />}
                    </button>
                  ))}
                </div>

                {pairOptions.filter(p => !PARES.includes(p)).length > 0 && (
                  <div className="djf-par-tuyos">
                    <span className="dj-etq">Los que ya usaste</span>
                    <div>
                      {pairOptions.filter(p => !PARES.includes(p)).slice(0, 6).map(p => (
                        <button key={p} type="button" className="djf-par-chip" onClick={() => { sonar("elegir"); set("pair", p); setParAbierto(false); }}>
                          {p}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <form
                  className="djf-par-otro"
                  onSubmit={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    const v = parOtro.trim().toUpperCase();
                    if (!v) return;
                    sonar("elegir");
                    set("pair", v.slice(0, 30));
                    setParAbierto(false);
                  }}
                >
                  <label htmlFor="djf-par-otro" className="dj-nota">¿Otro? escríbelo</label>
                  <input
                    id="djf-par-otro" value={parOtro} onChange={(e) => setParOtro(e.target.value)}
                    placeholder="Oro, un índice, una acción…" maxLength={30}
                  />
                  <button type="submit" className="djf-par-usar" disabled={!parOtro.trim()}>Usar</button>
                </form>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>,
    document.body,
  );
}
