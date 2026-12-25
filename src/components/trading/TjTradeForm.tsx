"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { ArrowDownRight, ArrowUpRight, Check, X } from "lucide-react";
import Tecla from "@/components/cuaderno/Tecla";
import { sonar } from "@/lib/sonidos";
import TjFechaPop from "./TjFechaPop";
import TjImportePop, { type Sugerencia } from "./TjImportePop";
import { dateTime, moneyStr, pctStr, pnlStr, ratioStr } from "./tjFormat";
import { RISK_LIMIT_PCT, type Direction, type Trade, type TradeResult } from "./tjStats";
import TjDayJournal from "./TjDayJournal";
import { fechaKey, type DiaDiario, type DiasMap } from "./tjDias";
import { SIN_CAPTURAS, TIPOS_CAPTURA, TjCapturasCampo, capturaDe, type CapturasPendientes } from "./TjCapturas";
import TjVentanita, { TjCampoBoton } from "./TjVentanita";
import { bloquearScroll, useAjusteTeclado } from "./useVentanaMovil";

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
const RESULTADOS: { valor: TradeResult; tono: string }[] = [
  { valor: "win", tono: "is-win" },
  { valor: "loss", tono: "is-loss" },
  { valor: "breakeven", tono: "" },
];
const DIRECCIONES: { valor: Direction; titulo: string; ayuda: string; icono: typeof ArrowUpRight }[] = [
  { valor: "long", titulo: "Long", ayuda: "Compras: ganas si sube", icono: ArrowUpRight },
  { valor: "short", titulo: "Short", ayuda: "Vendes: ganas si baja", icono: ArrowDownRight },
];

/** Los cuatro pares de la ventanita, a un toque (pedido por el admin el 30-11-2026). */
const PARES = ["BTC/USDT", "ETH/USDT", "SOL/USDT", "XRP/USDT"];
const NOMBRE_PAR: Record<string, string> = { "BTC/USDT": "Bitcoin", "ETH/USDT": "Ethereum", "SOL/USDT": "Solana", "XRP/USDT": "XRP" };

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

/** El color de una cifra: verde lo que sube, coral lo que baja. */
const signo = (n: number) => (n > 0 ? "dn-sube" : n < 0 ? "dn-baja" : "");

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

/** La pregunta de cada paso y su aclaración. Cada pantalla pide UNA cosa. */
const GUIA: { pregunta: string; pista: string }[] = [
  { pregunta: "¿Qué operaste y cuándo?", pista: "El par y la hora de entrada." },
  { pregunta: "¿Hacia dónde?", pista: "Elige una y pasas al siguiente paso." },
  { pregunta: "¿Cuál era tu plan?", pista: "Lo que arriesgas frente a lo que buscas." },
  { pregunta: "¿Cómo acabó?", pista: "Si cerraste distinto del plan, pon también el P&L real." },
  { pregunta: "¿Por qué entraste?", pista: "La estrategia que seguiste." },
  { pregunta: "Tu gráfico", pista: "Antes de entrar y después de cerrar. Solo lo ves tú." },
  { pregunta: "¿Cómo estabas ese día?", pista: "Tu ánimo y una nota, si quieres." },
  // Solo en el móvil: el resumen, en su propio paso al final.
  { pregunta: "Repasa tu operación", pista: "Esto es lo que se va a guardar." },
];

function Paso({ i, children }: { i: number; children: ReactNode }) {
  return (
    <fieldset className="djf-paso">
      <legend className="dn-h2">{GUIA[i].pregunta}</legend>
      <p className="djf-ayuda">{GUIA[i].pista}</p>
      {children}
    </fieldset>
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
   * En el móvil (< 900 px) hay un OCTAVO paso, «El repaso», con el resumen
   * de lo que se va a guardar (30-11-2026, pedido por el admin: debajo de los
   * otros pasos rompía la ventana). En el escritorio son siete y el resumen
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
  // Al cambiar de paso: el contenido empieza por arriba, el paso se ve en el
  // índice y, si el foco estaba en algo que ya no existe, se queda en la ventana.
  const cuerpo = useRef<HTMLDivElement>(null);
  const indice = useRef<HTMLElement>(null);
  useEffect(() => {
    cuerpo.current?.scrollTo({ top: 0 });
    const nav = indice.current;
    const li = nav?.querySelector<HTMLElement>('[aria-current="step"]');
    if (nav && li) nav.scrollTo({ left: li.offsetLeft - (nav.clientWidth - li.offsetWidth) / 2 });
    if (!ventana.current?.contains(document.activeElement)) ventana.current?.focus({ preventScroll: true });
  }, [paso]);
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

  // Para la barra del plan: qué parte es riesgo y cuál objetivo.
  const hayPlan = hasRisk && !isNaN(gain) && gain > 0;
  const parteRiesgo = hayPlan ? (risk / (risk + gain)) * 100 : 50;
  const riesgoAlto = riskPct != null && riskPct > RISK_LIMIT_PCT;
  const tonoPnl = pnl == null ? "" : signo(pnl);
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
    { titulo: "El activo", opcional: false, ok: form.pair.trim() !== "" && fechaOk, vacio: false, falta: "Elige el par para seguir" },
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
  const guardarYa = !!editing && pasoVisible < ULTIMO && primeroSinHacer === -1;

  /** Enter o el botón principal: avanza si el paso está completo; en el último, guarda. */
  function alEnviar(e: React.FormEvent) {
    e.preventDefault();
    if (pasoVisible < ULTIMO) {
      if (actual.ok) {
        sonar("pestana");
        setPaso(pasoVisible + 1);
      }
      return;
    }
    void submit();
  }

  const usarPar = (p: string) => { sonar("elegir"); set("pair", p); setParAbierto(false); };
  const usarEstrategia = (e: string) => { sonar("elegir"); set("strategy", e); setNuevaEstrategia(""); setEstrategiaAbierta(false); };
  const otrosPares = pairOptions.filter((p) => !PARES.includes(p)).slice(0, 6);

  // Lo que se va a guardar: al lado en el escritorio, en su paso en el móvil.
  const resumen = (
    <aside className="djf-resumen" aria-label="Resumen de la operación">
      <p className="djf-resumen-par"><strong>{form.pair || "Sin par"}</strong> {form.direction === "long" ? "Long" : "Short"}</p>
      <p className="dn-detalle">{fechaOk ? dateTime(inputValueToIso(form.date)) : "Sin fecha"}</p>
      <div className="djf-resumen-pnl" aria-live="polite">
        <span className="dn-rotulo">P&L que se registra</span>
        <strong className={`dn-numero ${tonoPnl}`}>{pnl == null ? "—" : pnlStr(pnl)}</strong>
        <span className="dn-detalle">
          {pnl == null ? "Rellena el plan" : !hasReal ? "Según el plan" : planned != null && real !== planned ? `Real; el plan era ${pnlStr(planned)}` : "Real, igual que el plan"}
        </span>
      </div>
      <dl>
        <div><dt>Resultado</dt><dd>{RESULT_LABEL[result]}</dd></div>
        <div><dt>Ratio R:R</dt><dd>{ratio != null ? ratioStr(ratio) : "—"}</dd></div>
        <div><dt>Riesgo</dt><dd>{riesgoOk ? moneyStr(risk) : "—"}</dd></div>
        <div><dt>De tu cuenta</dt><dd className={riesgoAlto ? "dn-baja" : undefined}>{riskPct != null ? pctStr(riskPct, false, 2) : "—"}</dd></div>
        {form.strategy && <div><dt>Estrategia</dt><dd>{form.strategy}</dd></div>}
      </dl>
      {riesgoAlto && <p className="djf-alerta">Arriesgas más del {RISK_LIMIT_PCT} % de tu cuenta.</p>}
    </aside>
  );

  /*
   * El formulario es una ventana que se recorre paso a paso con «Atrás» y
   * «Siguiente» (pedido por el admin el 13-11-2026), en un portal. No se cierra
   * pulsando fuera: sería muy fácil perder una operación a medio escribir. En el
   * móvil ocupa toda la pantalla y el pie queda siempre encima del teclado.
   */
  return createPortal(
    <div className="dn-velo djf-velo" ref={velo}>
      <section
        ref={ventana} tabIndex={-1}
        className="dn-ventana djf" role="dialog" aria-modal="true" aria-labelledby="djf-titulo"
        onKeyDown={(e) => e.key === "Escape" && onClose()}
      >
        <header className="djf-cab">
          <h2 className="dn-h3" id="djf-titulo">{editing ? "Editar operación" : "Nueva operación"}</h2>
          <span className="dn-detalle">Paso {pasoVisible + 1} de {pasos.length}</span>
          <button type="button" className="dn-icono" onClick={onClose} aria-label="Cerrar sin guardar"><X size={20} aria-hidden="true" /></button>
        </header>
        <div
          className="dn-barra djf-avance" role="progressbar" aria-label="Avance de la operación"
          aria-valuemin={1} aria-valuemax={pasos.length} aria-valuenow={pasoVisible + 1}
        >
          <i style={{ width: `${((pasoVisible + 1) / pasos.length) * 100}%` }} />
        </div>

        <form onSubmit={alEnviar} className="djf-form">
          {/* El índice: al lado en el escritorio, en fila y deslizable en el móvil. */}
          <nav className="djf-indice" aria-label="Pasos de la operación" ref={indice}>
            <ol>
              {pasos.map((x, i) => (
                <li key={x.titulo}>
                  <button
                    type="button" disabled={i > tope} aria-current={i === pasoVisible ? "step" : undefined}
                    className={i < pasoVisible ? "is-hecho" : undefined}
                    onClick={() => { if (i !== pasoVisible) sonar("pestana"); setPaso(i); }}
                  >
                    <span className="djf-indice-n" aria-hidden="true">{i < pasoVisible ? <Check size={16} strokeWidth={3} /> : i + 1}</span>
                    {x.titulo}
                  </button>
                </li>
              ))}
            </ol>
          </nav>

          <div className="djf-cuerpo" ref={cuerpo}>
            <div key={pasoVisible}>
              {pasoVisible === 0 && (
                <Paso i={0}>
                  <TjCampoBoton
                    rotulo="Par" valor={form.pair} vacio="Elige el par"
                    abierto={parAbierto} onAbrir={() => { setParOtro(PARES.includes(form.pair) ? "" : form.pair); setParAbierto(true); }}
                  />
                  <TjCampoBoton
                    rotulo="Fecha y hora" valor={fechaOk ? dateTime(inputValueToIso(form.date)) : ""} vacio="Elige el día"
                    abierto={fechaAbierta} onAbrir={() => setFechaAbierta(true)}
                  />
                </Paso>
              )}

              {pasoVisible === 1 && (
                <Paso i={1}>
                  <div className="djf-opciones" role="radiogroup" aria-label="Dirección">
                    {DIRECCIONES.map(({ valor, titulo, ayuda, icono: Icono }) => (
                      <button
                        key={valor} type="button" role="radio" aria-checked={form.direction === valor} className="djf-opcion"
                        onClick={() => { sonar("elegir"); set("direction", valor); setPaso(2); }}
                      >
                        <Icono size={26} aria-hidden="true" />
                        <strong>{titulo}</strong>
                        <small>{ayuda}</small>
                      </button>
                    ))}
                  </div>
                </Paso>
              )}

              {pasoVisible === 2 && (
                <Paso i={2}>
                  <div className="djf-dos">
                    <TjCampoBoton
                      cifra rotulo="Cuánto arriesgas" valor={riesgoOk ? moneyStr(risk) : ""} vacio="Poner importe"
                      ayuda={riskPct != null ? <span className={riesgoAlto ? "dn-baja" : undefined}>{pctStr(riskPct, false, 2)} de tu cuenta{riesgoAlto ? `: más del ${RISK_LIMIT_PCT} %` : ""}</span> : "Lo que pierdes si salta el stop"}
                      abierto={importeAbierto === "risk"} onAbrir={() => setImporteAbierto("risk")}
                    />
                    <TjCampoBoton
                      cifra rotulo="Cuánto quieres ganar" valor={objetivoOk ? moneyStr(gain) : ""} vacio="Poner importe"
                      ayuda="Lo que ganas si llega al objetivo"
                      abierto={importeAbierto === "gain"} onAbrir={() => setImporteAbierto("gain")}
                    />
                  </div>
                  {hayPlan && ratio != null && (
                    <div className="djf-plan">
                      <div className="djf-plan-barra" aria-hidden="true"><i style={{ width: `${parteRiesgo}%` }} /><i /></div>
                      <p>Ratio R:R <strong>{ratioStr(ratio)}</strong></p>
                    </div>
                  )}
                </Paso>
              )}

              {pasoVisible === 3 && (
                <Paso i={3}>
                  <div className="djf-opciones is-tres" role="radiogroup" aria-label="Resultado">
                    {RESULTADOS.map(({ valor, tono }) => {
                      const apunta = valor === "win" ? (objetivoOk ? pnlStr(gain) : "tu objetivo") : valor === "loss" ? (riesgoOk ? pnlStr(-risk) : "tu riesgo") : pnlStr(0);
                      return (
                        <button
                          key={valor} type="button" role="radio" aria-checked={result === valor} className={`djf-opcion ${tono}`}
                          onClick={() => { sonar("elegir"); set("result", valor); }}
                          disabled={hasReal}
                        >
                          <strong>{RESULT_LABEL[valor]}</strong>
                          {!hasReal && <small>{apunta}</small>}
                        </button>
                      );
                    })}
                  </div>
                  <TjCampoBoton
                    cifra rotulo="P&L real (opcional)" valor={hasReal ? <span className={signo(real)}>{pnlStr(real)}</span> : ""} vacio="Cerré distinto del plan"
                    ayuda={hasReal ? "El resultado sale de su signo." : "Lo que ganaste o perdiste de verdad."}
                    abierto={importeAbierto === "real"} onAbrir={() => setImporteAbierto("real")}
                  />
                </Paso>
              )}

              {/* La nota se apunta UNA vez, en «Tu cabeza»: es la nota del día
                  (pedido por el admin el 30-11-2026). */}
              {pasoVisible === 4 && (
                <Paso i={4}>
                  <TjCampoBoton rotulo="Estrategia (opcional)" valor={form.strategy} vacio="Sin estrategia" abierto={estrategiaAbierta} onAbrir={() => setEstrategiaAbierta(true)} />
                </Paso>
              )}

              {pasoVisible === 5 && <Paso i={5}><TjCapturasCampo editing={guardada} pendientes={capturas} onChange={setCapturas} /></Paso>}

              {/* El ánimo y la nota del día se guardan aparte, en el momento. */}
              {pasoVisible === 6 && (
                <Paso i={6}>
                  <TjDayJournal key={fechaDia} fecha={fechaDia} dia={dias[fechaDia]} isToday={fechaDia === fechaKey(new Date())} onSave={onSaveDia} />
                </Paso>
              )}

              {pasoVisible === 7 && <Paso i={7}>{resumen}</Paso>}
            </div>
          </div>

          {!esMovil && resumen}

          <div className="djf-pie">
            {error && <p className="dn-aviso dn-aviso--error djf-error" role="alert"><span><b>No se pudo guardar.</b> {error}</span></p>}
            <Tecla color="blanca" className="pb-tecla-linea" sonido={pasoVisible === 0 ? undefined : "pestana"} onClick={() => (pasoVisible === 0 ? onClose() : setPaso(pasoVisible - 1))}>
              {pasoVisible === 0 ? "Cancelar" : "Atrás"}
            </Tecla>
            <p className="djf-pie-nota" aria-live="polite">
              {!actual.ok ? actual.falta : esMovil && pnl != null && pasoVisible < ULTIMO && (
                <><strong className={tonoPnl}>{pnlStr(pnl)}</strong>{ratio != null && ` · ${ratioStr(ratio)}`}{riskPct != null && ` · ${pctStr(riskPct, false, 1)} de tu cuenta`}</>
              )}
            </p>
            <Tecla
              type="submit" color={guardarYa ? "blanca" : "amarillo"} className={guardarYa ? "pb-tecla-linea" : undefined}
              disabled={submitting || !actual.ok}
            >
              {pasoVisible < ULTIMO
                ? actual.opcional && actual.vacio ? "Omitir" : "Siguiente"
                : submitting ? "Guardando…" : guardada ? "Guardar cambios" : "Guardar operación"}
            </Tecla>
            {guardarYa && (
              <Tecla color="amarillo" className="djf-guardar" onClick={() => void submit()} disabled={submitting}>
                {submitting ? "Guardando…" : "Guardar cambios"}
              </Tecla>
            )}
          </div>
        </form>

        {/* Las ventanitas, sobre la ventana. Escape las cierra sin cerrar la operación. */}
        {parAbierto && (
          <TjVentanita titulo="¿Qué par operaste?" onCerrar={() => setParAbierto(false)}>
            <ul className="dn-filas djf-lista">
              {PARES.map((p, i) => (
                <li key={p}>
                  <button type="button" autoFocus={i === 0} aria-pressed={form.pair === p} onClick={() => usarPar(p)}>
                    <b>{p}</b><small>{NOMBRE_PAR[p]}</small>{form.pair === p && <Check size={20} aria-hidden="true" />}
                  </button>
                </li>
              ))}
            </ul>
            {otrosPares.length > 0 && (
              <div className="djf-bloque">
                <span className="dn-rotulo">Otros pares</span>
                <div className="djf-usados">
                  {otrosPares.map((p) => <button key={p} type="button" aria-pressed={form.pair === p} onClick={() => usarPar(p)}>{p}</button>)}
                </div>
              </div>
            )}
            <form
              className="djf-bloque dn-campo"
              onSubmit={(e) => { e.preventDefault(); e.stopPropagation(); const v = parOtro.trim().toUpperCase(); if (v) usarPar(v.slice(0, 30)); }}
            >
              <label htmlFor="djf-par-otro">Escribe otro</label>
              <div className="djf-escribir">
                <input id="djf-par-otro" className="dn-entrada" value={parOtro} onChange={(e) => setParOtro(e.target.value)} placeholder="Oro, un índice, una acción…" maxLength={30} autoComplete="off" />
                <Tecla type="submit" color="amarillo" muda disabled={!parOtro.trim()}>Usar</Tecla>
              </div>
            </form>
          </TjVentanita>
        )}

        {fechaAbierta && (
          <TjFechaPop valor={form.date} onElegir={(v) => { set("date", v); setFechaAbierta(false); }} onCerrar={() => setFechaAbierta(false)} />
        )}

        {importeAbierto === "real" && (
          <TjImportePop
            titulo="¿Cuánto fue de verdad?" pista="Lo que ganaste o perdiste al cerrar." valor={form.real_pnl} conSigno sugerencias={[]}
            onElegir={(v) => { set("real_pnl", v); setImporteAbierto(null); }} onCerrar={() => setImporteAbierto(null)}
          />
        )}
        {importeAbierto === "risk" && (
          <TjImportePop
            titulo="¿Cuánto arriesgas?" pista="Lo que pierdes si salta el stop." valor={form.risk_amount} sugerencias={atajosRiesgo}
            onElegir={(v) => { set("risk_amount", v); setImporteAbierto(null); }} onCerrar={() => setImporteAbierto(null)}
          />
        )}
        {importeAbierto === "gain" && (
          <TjImportePop
            titulo="¿Cuánto quieres ganar?" pista="Lo que ganas si llega al objetivo." valor={form.expected_gain} sugerencias={atajosObjetivo}
            onElegir={(v) => { set("expected_gain", v); setImporteAbierto(null); }} onCerrar={() => setImporteAbierto(null)}
          />
        )}

        {/* Como mucho tres estrategias guardadas (las que más usas) y, si aún no tienes tres, una nueva. */}
        {estrategiaAbierta && (
          <TjVentanita titulo="¿Con qué estrategia?" onCerrar={() => setEstrategiaAbierta(false)}>
            <ul className="dn-filas djf-lista">
              {[...estrategiasGuardadas, ""].map((e, i) => (
                <li key={e || "ninguna"}>
                  <button type="button" autoFocus={i === 0} aria-pressed={form.strategy === e} onClick={() => usarEstrategia(e)}>
                    <b>{e || "Sin estrategia"}</b>{form.strategy === e && <Check size={20} aria-hidden="true" />}
                  </button>
                </li>
              ))}
            </ul>
            {estrategiasGuardadas.length < ESTRATEGIAS_MAX ? (
              <form
                className="djf-bloque dn-campo"
                onSubmit={(e) => { e.preventDefault(); e.stopPropagation(); const v = nuevaEstrategia.trim().slice(0, ESTRATEGIA_LARGO); if (v) usarEstrategia(v); }}
              >
                <label htmlFor="djf-estr-nueva">Crear una nueva</label>
                <div className="djf-escribir">
                  <input id="djf-estr-nueva" className="dn-entrada" value={nuevaEstrategia} onChange={(e) => setNuevaEstrategia(e.target.value)} placeholder="Scalping, swing, breakout…" maxLength={ESTRATEGIA_LARGO} autoComplete="off" />
                  <Tecla type="submit" color="amarillo" muda disabled={!nuevaEstrategia.trim()}>Usar</Tecla>
                </div>
                <small>Te quedan {ESTRATEGIAS_MAX - estrategiasGuardadas.length} de {ESTRATEGIAS_MAX}.</small>
              </form>
            ) : (
              <p className="djf-ayuda djf-bloque">Ya tienes tus {ESTRATEGIAS_MAX} estrategias: trabaja con ellas.</p>
            )}
          </TjVentanita>
        )}
      </section>
    </div>,
    document.body,
  );
}
