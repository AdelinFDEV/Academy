"use client";

import { useState, useEffect, useCallback, useRef, type CSSProperties } from "react";
import Link from "next/link";
import { RefreshCw, CheckCircle, AlertTriangle, XCircle } from "lucide-react";
import BotonGoogle from "@/components/BotonGoogle";
import Tecla from "@/components/cuaderno/Tecla";
import { sonar } from "@/lib/sonidos";
import { CALCULOS_GRATIS, FEASIBILITY, getFeasibility } from "./veredictos";

/**
 * La calculadora de precio objetivo, que es el hero de /calculadora
 * (24-12-2026, diseño nuevo de las páginas públicas; ESTILO-PUBLICO.md).
 *
 * Una sola pieza con tres zonas:
 *  · La lectura: la capitalización que haría falta, en grande, y su veredicto.
 *  · Los datos: el precio objetivo y las monedas en circulación, con sus
 *    atajos. En el cielo de la pieza.
 *  · El detalle: el medidor, el mercado en directo (con lo que sería tu
 *    objetivo al lado de cada moneda) y la conclusión en una frase.
 *
 * En el ordenador, los datos a la izquierda y el resultado a la derecha. En el
 * móvil, la lectura arriba, como la pantalla de una calculadora: al teclear,
 * la cifra cambia justo encima del campo y no debajo del teclado.
 *
 * Los cálculos, el tope sin cuenta y los datos de CoinGecko son los de
 * siempre: aquí solo cambia cómo se enseñan.
 */

const CLAVE_CONTEO = "calc-usos-anon";

/**
 * Cuenta cuántos resultados DISTINTOS ha visto un visitante sin cuenta.
 *
 * La calculadora no tiene botón: recalcula según se teclea. Contar cada
 * pulsación gastaría los tres intentos escribiendo el primer número, así que se
 * cuenta un resultado solo cuando la pareja (oferta, precio) se queda quieta
 * medio segundo y además es distinta de la anterior contada.
 *
 * Vive en localStorage, que el propio visitante puede borrar. Es a propósito:
 * esto es una puerta comercial, no una barrera de seguridad — la herramienta no
 * usa ningún dato privado. Quien sepa vaciarlo no está robando nada.
 */
function useLimiteAnonimo(activo: boolean, firma: string, hayResultado: boolean) {
  const [usos, setUsos] = useState(0);
  const contadas = useRef<Set<string>>(new Set());

  // Se lee una vez al montar (en el servidor no hay localStorage), justo
  // después de pintar: así el HTML del servidor y el primer pintado coinciden.
  useEffect(() => {
    if (!activo) return;
    const id = window.setTimeout(() => {
      try {
        const guardado = Number(window.localStorage.getItem(CLAVE_CONTEO) ?? "0");
        if (Number.isFinite(guardado) && guardado > 0) setUsos(guardado);
      } catch {
        /* navegador con el almacenamiento bloqueado: se cuenta solo en memoria */
      }
    }, 0);
    return () => window.clearTimeout(id);
  }, [activo]);

  useEffect(() => {
    if (!activo || !hayResultado || contadas.current.has(firma)) return;

    const id = setTimeout(() => {
      if (contadas.current.has(firma)) return;
      contadas.current.add(firma);
      setUsos((previo) => {
        const siguiente = previo + 1;
        try {
          window.localStorage.setItem(CLAVE_CONTEO, String(siguiente));
        } catch {
          /* ídem */
        }
        return siguiente;
      });
    }, 600);

    return () => clearTimeout(id);
  }, [activo, firma, hayResultado]);

  return { agotado: activo && usos >= CALCULOS_GRATIS, usos };
}

// ── Types ──────────────────────────────────────────────────
interface CoinData {
  usd: number;
  usd_market_cap: number;
  usd_24h_change: number;
}
interface LiveData {
  bitcoin: CoinData;
  ethereum: CoinData;
  solana: CoinData;
}

// ── Number helpers ─────────────────────────────────────────
/**
 * El punto y la coma, a un número: en un móvil en español el teclado decimal
 * trae coma, y «0,5» no puede leerse como 5.
 *
 *   · Con los dos signos, el último es el decimal («1.234,5» y «1,234.5»).
 *   · Con uno solo repetido, son miles («1.000.000», «1,000,000»).
 *   · Con una sola coma, decimal, salvo «1,000»: tres cifras exactas tras un
 *     entero que no es 0 se leen como miles, igual que antes.
 *   · Con un solo punto, decimal, como siempre («63.7B»).
 */
function normalizarSignos(s: string): string {
  const comas = (s.match(/,/g) ?? []).length;
  const puntos = (s.match(/\./g) ?? []).length;
  if (comas && puntos) {
    const decimal = s.lastIndexOf(",") > s.lastIndexOf(".") ? "," : ".";
    const miles = decimal === "," ? "." : ",";
    return s.split(miles).join("").replace(decimal, ".");
  }
  if (comas > 1) return s.split(",").join("");
  if (puntos > 1) return s.split(".").join("");
  if (comas === 1) {
    const [entero, resto] = s.split(",");
    const cifras = resto.replace(/\D/g, "").length;
    const sonMiles = cifras === 3 && /[1-9]/.test(entero);
    return sonMiles ? entero + resto : `${entero}.${resto}`;
  }
  return s;
}

function parseNum(s: string): number {
  if (!s) return 0;
  const clean = normalizarSignos(s.replace(/[$\s]/g, "")).toUpperCase();
  const suffixes: [string, number][] = [["T", 1e12], ["B", 1e9], ["M", 1e6], ["K", 1e3]];
  for (const [sfx, mult] of suffixes) {
    if (clean.endsWith(sfx)) {
      const n = parseFloat(clean.slice(0, -sfx.length));
      return isNaN(n) ? 0 : n * mult;
    }
  }
  return parseFloat(clean) || 0;
}

function fmtPrice(n: number): string {
  if (!n || n <= 0) return "—";
  if (n >= 1000) return "$" + n.toLocaleString("en-US", { maximumFractionDigits: 0 });
  if (n >= 1)    return "$" + n.toFixed(2);
  if (n >= 0.01) return "$" + n.toFixed(4);
  return "$" + n.toFixed(6);
}

function fmtMC(n: number): string {
  if (!n || n <= 0) return "—";
  if (n >= 1e12) return "$" + (n / 1e12).toFixed(2) + "T";
  if (n >= 1e9)  return "$" + (n / 1e9).toFixed(2) + "B";
  if (n >= 1e6)  return "$" + (n / 1e6).toFixed(2) + "M";
  return "$" + n.toFixed(0);
}

function fmtShort(n: number): string {
  if (n >= 1e12) return (n / 1e12).toFixed(2) + "T";
  if (n >= 1e9)  return (n / 1e9).toFixed(2) + "B";
  if (n >= 1e6)  return (n / 1e6).toFixed(2) + "M";
  return n.toLocaleString("en-US");
}

/**
 * La misma capitalización, dicha en español: «637.000 millones de dólares».
 * La «B» y la «T» de la cifra grande son las abreviaturas inglesas (billion,
 * trillion), y en español un billón es otra cosa: escrita, no hay duda.
 */
function enPalabras(n: number): string {
  if (n >= 1e12) {
    const billones = n / 1e12;
    return `${billones.toLocaleString("es-ES", { maximumFractionDigits: 2 })} ${billones === 1 ? "billón" : "billones"} de dólares`;
  }
  if (n >= 1e6) {
    const millones = n / 1e6;
    return `${millones.toLocaleString("es-ES", { maximumFractionDigits: millones >= 1000 ? 0 : 2 })} ${millones === 1 ? "millón" : "millones"} de dólares`;
  }
  const dolares = n.toLocaleString("es-ES", { maximumFractionDigits: n < 100 ? 2 : 0 });
  return `${dolares} ${dolares === "1" ? "dólar" : "dólares"}`;
}

/**
 * Cuánto sería tu objetivo al lado de una moneda: «3.0×» si la supera y
 * «58 %» si se queda por debajo. La misma cuenta para las tres.
 */
function fmtVeces(v: number): string {
  if (v >= 1) return `${v.toFixed(1)}×`;
  const pct = v * 100;
  // Por debajo del medio punto, «0 %» parecería que no hay nada que comparar.
  return pct < 0.5 ? "<1 %" : `${pct.toFixed(0)} %`;
}

// ── Count-up animation ─────────────────────────────────────
function useCountUp(target: number, duration = 650): number {
  const [val, setVal] = useState(target);
  const fromRef = useRef(target);

  useEffect(() => {
    const start = fromRef.current;
    const diff  = target - start;
    // Con «reducir movimiento», la cifra final directamente, sin contar.
    const quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (diff === 0 || quieto) {
      fromRef.current = target;
      setVal(target);
      return;
    }
    const t0 = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p     = Math.min((now - t0) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      const cur   = start + diff * eased;
      fromRef.current = cur;
      setVal(cur);
      if (p < 1) raf = requestAnimationFrame(tick);
      else fromRef.current = target;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);

  return val;
}

/** Dónde empieza el medidor: en un millón de dólares. */
const MEDIDOR_MIN = 1e6;
/**
 * Los dos cortes fijos del medidor, en dólares: los umbrales de «Desafiante» y
 * «Muy difícil» de `getFeasibility` (veredictos.ts). El tercero, la mitad de
 * Bitcoin, depende del mercado. De aquí salen las zonas y las cifras de la escala.
 */
const MEDIDOR_CORTES = [10e9, 100e9] as const;

/** Una cifra de la escala, sin decimales: «$1M», «$10B». */
function fmtCorte(n: number): string {
  return n >= 1e9 ? `$${n / 1e9}B` : `$${n / 1e6}M`;
}

// Marker position (%) on the difficulty gauge, log-scaled from $1M to BTC's cap.
function gaugePosition(mc: number, btcMC: number): number {
  if (mc <= 0) return 0;
  const min = MEDIDOR_MIN;
  const max = Math.max(btcMC, 1e9);
  const p = (Math.log10(mc) - Math.log10(min)) / (Math.log10(max) - Math.log10(min));
  return Math.min(Math.max(p, 0.015), 1) * 100;
}

// ── Supply presets ─────────────────────────────────────────
const SUPPLY_PRESETS = [
  { label: "100M",        value: 100e6   },
  { label: "1B",          value: 1e9     },
  { label: "10B",         value: 10e9    },
  { label: "63.7B (XRP)", value: 63.7e9  },
  { label: "100B",        value: 100e9   },
  { label: "1T",          value: 1e12    },
];

const MONEDAS: (keyof LiveData)[] = ["bitcoin", "ethereum", "solana"];

const COIN_SYMBOLS: Record<keyof LiveData, string> = {
  bitcoin: "BTC", ethereum: "ETH", solana: "SOL",
};
const COIN_NAMES: Record<keyof LiveData, string> = {
  bitcoin: "Bitcoin", ethereum: "Ethereum", solana: "Solana",
};
/** Dónde se explica cada una: su ficha del diccionario o su guía. */
const COIN_HREF: Record<keyof LiveData, string> = {
  bitcoin: "/glosario/bitcoin", ethereum: "/guias/ethereum", solana: "/guias/solana",
};

// ── Component ──────────────────────────────────────────────
/**
 * Los dos ejemplos de un toque: dos monedas que todo el mundo conoce y un
 * precio redondo que se oye a menudo (27-12-2026; el segundo era «1T a $1»,
 * y una «T» sola no se entendía). Las monedas en circulación, redondeadas, de
 * CoinGecko ese día: XRP, unos 63.700 millones (eran 55.500, de una cifra
 * antigua); Dogecoin, unos 157.000 millones. La de XRP es también la del
 * botón de «Cantidades habituales».
 */
const EJEMPLOS = [
  { nombre: "XRP a $10", precio: "10", monedas: "63.7B" },
  { nombre: "Dogecoin a $1", precio: "1", monedas: "157B" },
];

export default function CalculadoraClient({ isLoggedIn }: { isLoggedIn: boolean }) {
  const [supplyRaw, setSupplyRaw] = useState("");
  const [priceRaw,  setPriceRaw]  = useState("");
  const [liveData,  setLiveData]  = useState<LiveData | null>(null);
  const [fetching,  setFetching]  = useState(false);
  const [liveError, setLiveError] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  /** `aMano`: lo pidió la persona con la tecla (y solo entonces suena si falla). */
  const fetchLive = useCallback(async (aMano = false) => {
    setFetching(true);
    setLiveError(false);
    try {
      const res = await fetch("/api/market-data");
      if (!res.ok) throw new Error();
      const data: LiveData = await res.json();
      setLiveData(data);
      setLastUpdated(new Date());
    } catch {
      if (aMano) sonar("error");
      setLiveError(true);
    } finally {
      setFetching(false);
    }
  }, []);

  useEffect(() => {
    // La primera carga, justo después de pintar; luego, cada minuto, pero solo
    // con la pestaña a la vista: en el móvil, una pestaña en segundo plano no
    // gasta datos ni batería. Al volver a ella, se refresca en el acto.
    const primera = window.setTimeout(() => fetchLive(), 0);
    const id = window.setInterval(() => {
      if (document.visibilityState === "visible") fetchLive();
    }, 60_000);
    const alVolver = () => {
      if (document.visibilityState === "visible") fetchLive();
    };
    document.addEventListener("visibilitychange", alVolver);
    return () => {
      window.clearTimeout(primera);
      window.clearInterval(id);
      document.removeEventListener("visibilitychange", alVolver);
    };
  }, [fetchLive]);

  const supply      = parseNum(supplyRaw);
  const targetPrice = parseNum(priceRaw);
  const neededMC    = supply > 0 && targetPrice > 0 ? supply * targetPrice : 0;
  const hasResult   = neededMC > 0;

  // Tope para quien no tiene cuenta. La firma identifica el cálculo concreto:
  // repetir el mismo no gasta otro intento.
  const { agotado, usos } = useLimiteAnonimo(
    !isLoggedIn,
    `${supply}|${targetPrice}`,
    hasResult,
  );
  const restantes = Math.max(0, CALCULOS_GRATIS - usos);

  const displayMC = useCountUp(neededMC);

  const btcMC = liveData?.bitcoin.usd_market_cap  ?? 0;
  const ethMC = liveData?.ethereum.usd_market_cap ?? 0;
  const solMC = liveData?.solana.usd_market_cap   ?? 0;

  const feasibility = hasResult && btcMC > 0 ? getFeasibility(neededMC, btcMC) : null;
  const feasCfg     = feasibility ? FEASIBILITY[feasibility] : null;
  const gaugePct    = feasibility && btcMC > 0 ? gaugePosition(neededMC, btcMC) : 0;

  // Lo que sería tu objetivo al lado de cada moneda. Solo se enseña con un
  // resultado a la vista: tras el muro, no.
  const verResultado = hasResult && !agotado;
  const veces: Record<keyof LiveData, number | null> = {
    bitcoin:  btcMC > 0 && neededMC > 0 ? neededMC / btcMC : null,
    ethereum: ethMC > 0 && neededMC > 0 ? neededMC / ethMC : null,
    solana:   solMC > 0 && neededMC > 0 ? neededMC / solMC : null,
  };

  // Dónde caen los cambios de zona en el medidor: los mismos umbrales que
  // getFeasibility, puestos en la misma escala logarítmica que el marcador.
  // Los colores de cada zona los pone el CSS.
  const zonas = btcMC > 0
    ? [...MEDIDOR_CORTES, btcMC * 0.5].map((v) => gaugePosition(v, btcMC))
    : [25, 50, 75];
  const cortes = { "--z1": `${zonas[0]}%`, "--z2": `${zonas[1]}%`, "--z3": `${zonas[2]}%` } as CSSProperties;

  const probar = (precio: string, oferta: string) => {
    setPriceRaw(precio);
    setSupplyRaw(oferta);
  };

  const hora = lastUpdated?.toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" });

  // Una cifra muy larga (billones de billones) encoge para no salirse.
  const cifraLarga = fmtMC(neededMC).length > 9;

  return (
    <section id="calculadora" className="cp-calc" aria-label="Calculadora de precio objetivo">

      {/* Lo que se anuncia al lector de pantalla: la cifra FINAL, no cada
          paso de la cuenta animada. */}
      <p className="sr-only" aria-live="polite">
        {agotado
          ? `Has usado tus ${CALCULOS_GRATIS} cálculos gratis.`
          : hasResult
            ? `Capitalización necesaria: ${fmtMC(neededMC)}.${feasCfg ? ` ${feasCfg.label}.` : ""}`
            : ""}
      </p>

      {/* ══ La lectura ══ La respuesta, en grande. */}
      <div className={`cp-lectura${!hasResult && !agotado ? " is-vacia" : ""}`}>
        {agotado ? (
          /* Muro suave: se enseña DESPUÉS de tres resultados, nunca antes,
             para que quien llega de una búsqueda vea funcionar la herramienta
             antes de que se le pida nada. Los dos botones del registro de
             toda la web; el del correo y el de entrar vuelven aquí. */
          <div className="cp-muro">
            <p className="cp-muro-titulo">Has usado tus {CALCULOS_GRATIS} cálculos gratis</p>
            <p className="cp-muro-texto">
              Crea una cuenta gratuita y sigue calculando sin límite. También te abre el quiz de cada guía y sus
              logros, sin pagar nada.
            </p>
            <div className="pb-registro pb-registro--fila">
              <BotonGoogle className="pb-tecla-linea" next="/calculadora" />
              <Tecla href="/register?next=/calculadora" ancho color="naranja">Crear cuenta con mi correo</Tecla>
              <p className="pb-registro-pie">
                Gratis y sin tarjeta. ¿Ya tienes cuenta? <Link href="/login?next=/calculadora">Entrar</Link>
              </p>
            </div>
          </div>
        ) : (
          <>
            {/* El <span> es para el móvil: la frase reserva dos líneas y, si solo
                ocupa una, se apoya abajo, pegada a la cifra. */}
            <p className="cp-lectura-frase">
              <span>
                {hasResult ? (
                  <>
                    Si llegara a <b>{fmtPrice(targetPrice)}</b> con <b>{fmtShort(supply)}</b> monedas, su
                    capitalización sería
                  </>
                ) : (
                  "Escribe un precio y las monedas en circulación, o prueba con un ejemplo:"
                )}
              </span>
            </p>
            {/* Sin datos, los dos ejemplos a un toque en el sitio de la cifra
                (27-12-2026): antes salía un «$0» enorme, lo primero que se veía
                en el móvil, y parecía una herramienta vacía. Ocupan el mismo
                alto que la cifra: al salir el primer resultado, nada salta. */}
            {hasResult ? (
              <p className={`cp-cifra${cifraLarga ? " is-larga" : ""}`}>{fmtMC(displayMC)}</p>
            ) : (
              <div className="cp-cifra is-vacia" role="group" aria-label="Ejemplos">
                {/* Solo en el móvil, donde es lo único que dice la caja vacía (calculadora.css). */}
                <span className="cp-vacia-rotulo" aria-hidden="true">Prueba un ejemplo</span>
                {EJEMPLOS.map((e) => (
                  <Tecla key={e.nombre} tamano="peq" color="amarillo" onClick={() => probar(e.precio, e.monedas)}>{e.nombre}</Tecla>
                ))}
              </div>
            )}
            {/* Siempre ocupa su línea: al salir el primer resultado, nada salta. */}
            <p className="cp-cifra-letra">
              {hasResult ? enPalabras(neededMC) : "Precio × monedas en circulación = capitalización de mercado"}
            </p>
            <div className="cp-veredicto">
              {feasCfg ? (
                <>
                  <strong className={`cp-sello cp-sello--${feasCfg.tono}`}>
                    {feasCfg.icon === "check" && <CheckCircle size={17} strokeWidth={2.6} aria-hidden="true" />}
                    {feasCfg.icon === "warn" && <AlertTriangle size={17} strokeWidth={2.6} aria-hidden="true" />}
                    {feasCfg.icon === "x" && <XCircle size={17} strokeWidth={2.6} aria-hidden="true" />}
                    {feasCfg.label}
                  </strong>
                  {/* En el móvil esta frase baja a la conclusión (calculadora.css):
                      aquí cambiaría el alto de la lectura con cada veredicto. */}
                  <span className="cp-veredicto-desc">{feasCfg.desc}</span>
                </>
              ) : hasResult ? (
                <span>{liveError ? "Sin datos de mercado: pulsa «Reintentar»." : "Comparando con el mercado…"}</span>
              ) : (
                <span>Verás si ese precio es factible, comparado con el mercado de hoy.</span>
              )}
            </div>
          </>
        )}
      </div>

      {/* ══ Los datos ══ */}
      <div className="cp-datos">
        <div className="cp-campos">
          <div className="cp-campo">
            <label htmlFor="cp-precio">Precio objetivo</label>
            <div className="cp-visor">
              <span className="cp-visor-prefijo" aria-hidden="true">$</span>
              <input
                id="cp-precio"
                type="text"
                inputMode="decimal"
                enterKeyHint="next"
                autoComplete="off"
                className="cp-input"
                // Un cero, como la cifra de la lectura: un «10» de ejemplo
                // parecía un dato ya escrito que no daba resultado.
                placeholder="0"
                aria-describedby="cp-precio-ayuda"
                value={priceRaw}
                onChange={(e) => setPriceRaw(e.target.value.replace(/\$/g, ""))}
                // «Siguiente» en el teclado del móvil: al segundo campo.
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.nativeEvent.isComposing) document.getElementById("cp-oferta")?.focus();
                }}
              />
            </div>
            <p className="cp-ayuda" id="cp-precio-ayuda">El precio al que te gustaría verla, en dólares.</p>
          </div>

          <div className="cp-campo">
            {/* Lo que se ha entendido («63.70B»), junto al rótulo: dentro del
                campo, en el móvil tapaba una cifra larga. */}
            <div className="cp-campo-cab">
              <label htmlFor="cp-oferta">Monedas en circulación</label>
              {supply > 0 && (
                <span className="cp-campo-lectura">
                  <span className="sr-only">Se entiende como </span>
                  {fmtShort(supply)}
                </span>
              )}
            </div>
            <div className="cp-visor">
              <input
                id="cp-oferta"
                type="text"
                inputMode="text"
                enterKeyHint="done"
                autoComplete="off"
                className="cp-input"
                placeholder="0"
                aria-describedby="cp-oferta-ayuda"
                value={supplyRaw}
                onChange={(e) => setSupplyRaw(e.target.value)}
                // «Hecho»: se cierra el teclado y queda a la vista el resultado.
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.nativeEvent.isComposing) e.currentTarget.blur();
                }}
              />
            </div>
            <p className="cp-ayuda" id="cp-oferta-ayuda">
              Su <Link href="/glosario/oferta-circulante">oferta circulante</Link>. Admite abreviaturas: 500M,
              63.7B, 1T.
            </p>
          </div>
        </div>

        <div>
          <p className="cp-atajos-rotulo" id="cp-habituales">Cantidades habituales</p>
          <div className="cp-teclas" role="group" aria-labelledby="cp-habituales">
            {/* La elegida se marca con `aria-pressed` (y el CSS la pinta de
                amarillo). No con `is-pulsada`: esa clase es de la propia tecla,
                que la quita al soltar, y la elegida se quedaba a medias. */}
            {SUPPLY_PRESETS.map((p) => (
              <Tecla
                key={p.label}
                tamano="peq"
                color="blanca"
                aria-pressed={supply === p.value}
                onClick={() => setSupplyRaw(p.value.toString())}
              >
                {p.label}
              </Tecla>
            ))}
          </div>
        </div>

        {/* Los ejemplos: sin datos van arriba, en el sitio de la cifra; con un
            resultado a la vista, aquí, para probar el otro. Mientras tanto no
            se ven pero guardan su hueco: la columna mide siempre lo mismo. */}
        <div className={hasResult ? undefined : "cp-ejemplos-espera"} aria-hidden={!hasResult} inert={!hasResult}>
          <p className="cp-atajos-rotulo" id="cp-ejemplos">O prueba un ejemplo</p>
          <div className="cp-teclas cp-teclas--dos" role="group" aria-labelledby="cp-ejemplos">
            {EJEMPLOS.map((e) => (
              <Tecla key={e.nombre} tamano="peq" color="tinta" onClick={() => probar(e.precio, e.monedas)}>{e.nombre}</Tecla>
            ))}
          </div>
        </div>

        {/* El pie de la columna, siempre en su sitio: la pieza mide lo mismo
            antes y después del primer cálculo. Se avisa de lo que queda solo
            cuando queda poco: decir "te quedan 3" nada más entrar suena a
            cuenta atrás y espanta antes de aportar nada. Mientras tanto, de
            dónde salen los datos (el minuto es el de `fetchLive`). */}
        {!isLoggedIn && !agotado && restantes <= 2 ? (
          <p className="cp-datos-pie">
            Te {restantes === 1 ? "queda 1 cálculo gratis" : `quedan ${restantes} cálculos gratis`}.{" "}
            <Link href="/register?next=/calculadora">Crea una cuenta</Link> y sigue sin límite.
          </p>
        ) : (
          <p className="cp-datos-pie cp-datos-pie--fuente">
            Precios y capitalizaciones de CoinGecko, actualizados cada minuto.
          </p>
        )}
      </div>

      {/* ══ El detalle ══ El medidor, el mercado y la conclusión. */}
      <div className="cp-detalle">

        {/* Decorativo para el lector de pantalla: el veredicto ya está escrito arriba. */}
        {!agotado && (
          <div style={cortes} aria-hidden="true">
            <div className="cp-medidor-pista">
              {feasibility && <span className="cp-medidor-marca" style={{ left: `${gaugePct}%` }} />}
            </div>
            {/* La escala, con cada cifra donde cambia el color: son los mismos
                umbrales de los veredictos. Antes eran tres palabras repartidas
                a ojo, y «Difícil» caía bajo la zona verde. */}
            <div className="cp-medidor-escala">
              <span>{fmtCorte(MEDIDOR_MIN)}</span>
              <span className="cp-medidor-corte cp-medidor-corte--1">{fmtCorte(MEDIDOR_CORTES[0])}</span>
              <span className="cp-medidor-corte cp-medidor-corte--2">{fmtCorte(MEDIDOR_CORTES[1])}</span>
              <span>BTC</span>
            </div>
          </div>
        )}

        <div>
          <div className="cp-mercado-cab">
            <h2 className="cp-mercado-tit" id="cp-mercado-tit">Mercado en directo</h2>
            {/* La hora va escrita, fuera de la tecla: dentro («↻ 00:32»)
                parecía una cuenta atrás, y la tecla dice lo que hace. */}
            <p className="cp-mercado-hora">
              {liveError
                ? hora ? `Sin conexión. Datos de las ${hora}` : "Sin datos de mercado"
                : hora ? `Actualizado a las ${hora}` : "Cargando…"}
            </p>
            <Tecla
              tamano="peq"
              color="blanca"
              className="cp-actualizar"
              onClick={() => fetchLive(true)}
              disabled={fetching}
              aria-label={liveError ? "Reintentar la carga de los precios" : "Actualizar los precios"}
            >
              <RefreshCw size={16} strokeWidth={2.8} className={fetching ? "cp-gira" : undefined} aria-hidden="true" />
              <span className="cp-actualizar-texto">{liveError ? "Reintentar" : "Actualizar"}</span>
            </Tecla>
          </div>

          {/* Los rótulos de las columnas: solo en pantallas anchas. Cada dato
              lleva además el suyo para el lector de pantalla. */}
          <div className="cp-cols" aria-hidden="true">
            <span>Moneda</span>
            <span>Precio</span>
            <span>24 h</span>
            <span>Capitalización</span>
            <span>Tu objetivo</span>
          </div>

          <ul className="cp-monedas" aria-labelledby="cp-mercado-tit">
            {MONEDAS.map((id) => {
              const coin = liveData?.[id];
              const chg = coin?.usd_24h_change ?? 0;
              const up = chg >= 0;
              const v = verResultado ? veces[id] : null;
              return (
                <li key={id} className="cp-moneda">
                  <span className="cp-moneda-nombre">
                    <Link href={COIN_HREF[id]}>{COIN_NAMES[id]}</Link>
                    <small>{COIN_SYMBOLS[id]}</small>
                  </span>
                  {coin ? (
                    <>
                      <span className="cp-moneda-precio">
                        <span className="sr-only">Precio: </span>
                        {fmtPrice(coin.usd)}
                      </span>
                      <span className={`cp-moneda-cambio ${up ? "es-sube" : "es-baja"}`}>
                        <span className="sr-only">Cambio en 24 horas: </span>
                        {up ? "+" : "−"}{Math.abs(chg).toFixed(2)} %
                      </span>
                      <span className="cp-moneda-cap">
                        <span className="sr-only">Capitalización: </span>
                        <span className="cp-moneda-rotulo" aria-hidden="true">Cap. </span>
                        {fmtMC(coin.usd_market_cap)}
                      </span>
                      <span className="cp-moneda-veces">
                        {v !== null ? (
                          <>
                            <span className="sr-only">Tu objetivo sería </span>
                            <b>{fmtVeces(v)}</b> {v >= 1 ? COIN_SYMBOLS[id] : `de ${COIN_SYMBOLS[id]}`}
                          </>
                        ) : (
                          <span className="cp-moneda-nada" aria-hidden="true">—</span>
                        )}
                      </span>
                    </>
                  ) : (
                    <span className="cp-moneda-cargando">{liveError ? "Sin datos" : "Cargando…"}</span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        {/* La conclusión, en una frase. Antes del primer cálculo, qué saldrá aquí. */}
        {!agotado && (
          <p className="cp-conclusion">
            {hasResult && feasCfg && <span className="cp-conclusion-desc">{feasCfg.desc} </span>}
            {hasResult && feasCfg && liveData ? (
              neededMC > btcMC ? (
                <>Para alcanzar ese precio, la moneda necesitaría <strong>{fmtMC(neededMC)}</strong> de capitalización: más que Bitcoin ({fmtMC(btcMC)}). Esto nunca ha ocurrido en la historia de las criptomonedas.</>
              ) : neededMC > ethMC ? (
                <>La capitalización necesaria (<strong>{fmtMC(neededMC)}</strong>) superaría a Ethereum ({fmtMC(ethMC)}) y sería el {((neededMC / btcMC) * 100).toFixed(0)} % de la de Bitcoin.</>
              ) : neededMC > solMC ? (
                <>La capitalización necesaria (<strong>{fmtMC(neededMC)}</strong>) quedaría entre Solana ({fmtMC(solMC)}) y Ethereum ({fmtMC(ethMC)}): territorio de las diez mayores del mercado.</>
              ) : (
                <>La capitalización necesaria (<strong>{fmtMC(neededMC)}</strong>) es inferior a la de Solana ({fmtMC(solMC)}). Un objetivo más accesible dentro del mercado actual.</>
              )
            ) : hasResult ? (
              "Sin los datos del mercado no se puede comparar todavía."
            ) : (
              "Aquí verás si ese precio es factible, comparado con Bitcoin, Ethereum y Solana."
            )}
          </p>
        )}
      </div>
    </section>
  );
}
