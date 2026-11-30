"use client";

import { useState } from "react";
import { ArrowLeft, Check, ChevronLeft, ChevronRight, Clock, X } from "lucide-react";
import { sonar } from "@/lib/sonidos";
import { MONTHS, WEEKDAYS, WEEKDAY_NAMES } from "./tjFormat";

/**
 * Elegir la fecha y la hora de una operación en una ventanita, en dos pasos
 * (pedido por el admin el 30-11-2026): primero el DÍA, en un calendario del
 * mes; al tocarlo, la HORA, con las horas y los minutos en teclas. Trabaja
 * con el mismo texto que el formulario («2026-11-30T15:00», hora de pared).
 *
 * Los días futuros no se pueden elegir: una operación apuntada ya ha pasado.
 * Va dentro de la ventana de la operación (`.djf`), sobre su propio velo,
 * como la ventanita del par; Esc la cierra sin cerrar la operación.
 */

const dos = (n: number) => String(n).padStart(2, "0");
const MINUTOS = Array.from({ length: 12 }, (_, i) => i * 5);

/** «2026-11-30T15:00» -> sus partes. Si no se entiende, la hora de ahora. */
function partes(valor: string) {
  const m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(valor);
  if (m) return { y: +m[1], mo: +m[2] - 1, d: +m[3], h: +m[4], mi: +m[5] };
  const a = new Date();
  return { y: a.getFullYear(), mo: a.getMonth(), d: a.getDate(), h: a.getHours(), mi: a.getMinutes() };
}

export default function TjFechaPop({
  valor,
  onElegir,
  onCerrar,
}: {
  valor: string;
  onElegir: (v: string) => void;
  onCerrar: () => void;
}) {
  const inicio = partes(valor);
  const [fase, setFase] = useState<"dia" | "hora">("dia");
  const [dia, setDia] = useState({ y: inicio.y, mo: inicio.mo, d: inicio.d });
  const [vista, setVista] = useState({ y: inicio.y, mo: inicio.mo });
  const [hora, setHora] = useState(inicio.h);
  // Los minutos van de 5 en 5: el que hubiera se redondea al más cercano.
  const [min, setMin] = useState(Math.min(55, Math.round(inicio.mi / 5) * 5));

  const hoy = new Date();
  const hoyY = hoy.getFullYear(), hoyMo = hoy.getMonth(), hoyD = hoy.getDate();
  const esFuturo = (y: number, mo: number, d: number) =>
    y > hoyY || (y === hoyY && (mo > hoyMo || (mo === hoyMo && d > hoyD)));

  // El mes de la vista, de lunes a domingo, con huecos al principio.
  const primero = new Date(vista.y, vista.mo, 1);
  const huecos = (primero.getDay() + 6) % 7;
  const diasMes = new Date(vista.y, vista.mo + 1, 0).getDate();
  const celdas: (number | null)[] = [...Array(huecos).fill(null), ...Array.from({ length: diasMes }, (_, i) => i + 1)];
  const puedeAdelante = vista.y < hoyY || (vista.y === hoyY && vista.mo < hoyMo);

  function mover(n: number) {
    sonar("pestana");
    const f = new Date(vista.y, vista.mo + n, 1);
    setVista({ y: f.getFullYear(), mo: f.getMonth() });
  }

  function elegirDia(d: number) {
    sonar("elegir");
    setDia({ y: vista.y, mo: vista.mo, d });
    setFase("hora");
  }

  function terminar(h = hora, mi = min) {
    sonar("guardado");
    onElegir(`${dia.y}-${dos(dia.mo + 1)}-${dos(dia.d)}T${dos(h)}:${dos(mi)}`);
  }

  /** «Ahora»: hoy, a esta hora exacta. */
  function ahora() {
    const a = new Date();
    sonar("guardado");
    onElegir(`${a.getFullYear()}-${dos(a.getMonth() + 1)}-${dos(a.getDate())}T${dos(a.getHours())}:${dos(a.getMinutes())}`);
  }

  const diaSemana = WEEKDAY_NAMES[(new Date(dia.y, dia.mo, dia.d).getDay() + 6) % 7];
  // Si el día elegido es hoy, las horas que aún no han llegado no se pueden elegir.
  const esHoy = dia.y === hoyY && dia.mo === hoyMo && dia.d === hoyD;
  const horaFutura = (h: number) => esHoy && h > hoy.getHours();
  const minFuturo = (m: number) => esHoy && hora === hoy.getHours() && m > hoy.getMinutes();

  return (
    <div className="djf-par-velo" onClick={onCerrar}>
      <div
        className="djf-par-pop djf-fecha-pop" role="dialog" aria-modal="true" aria-labelledby="djf-fecha-tit"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => { if (e.key === "Escape") { e.stopPropagation(); onCerrar(); } }}
      >
        <header className="djf-par-cab">
          <div>
            <span className="dj-etq">{fase === "dia" ? "Paso 1 de 2 · el día" : "Paso 2 de 2 · la hora"}</span>
            <h3 id="djf-fecha-tit">{fase === "dia" ? "¿Qué día fue?" : "¿A qué hora entraste?"}</h3>
          </div>
          <button type="button" className="djf-par-cerrar" onClick={onCerrar} aria-label="Cerrar">
            <X size={16} strokeWidth={2.8} aria-hidden="true" />
          </button>
        </header>

        {fase === "dia" ? (
          <>
            <div className="djf-fecha-mes">
              <button type="button" className="djf-fecha-nav" onClick={() => mover(-1)} aria-label="Mes anterior">
                <ChevronLeft size={18} strokeWidth={2.8} aria-hidden="true" />
              </button>
              <b>{MONTHS[vista.mo]} <span>{vista.y}</span></b>
              <button type="button" className="djf-fecha-nav" onClick={() => mover(1)} disabled={!puedeAdelante} aria-label="Mes siguiente">
                <ChevronRight size={18} strokeWidth={2.8} aria-hidden="true" />
              </button>
            </div>

            <div className="djf-fecha-semana" aria-hidden="true">
              {WEEKDAYS.map((w) => <span key={w}>{w}</span>)}
            </div>

            <div className="djf-fecha-dias">
              {celdas.map((d, i) => {
                if (d == null) return <span key={`h${i}`} aria-hidden="true" />;
                const futuro = esFuturo(vista.y, vista.mo, d);
                const elegido = dia.y === vista.y && dia.mo === vista.mo && dia.d === d;
                const esHoyCelda = vista.y === hoyY && vista.mo === hoyMo && d === hoyD;
                return (
                  <button
                    key={d} type="button"
                    className={`djf-fecha-dia${elegido ? " is-on" : ""}${esHoyCelda ? " is-hoy" : ""}`}
                    disabled={futuro}
                    onClick={() => elegirDia(d)}
                    aria-label={`${d} de ${MONTHS[vista.mo]} de ${vista.y}`}
                    aria-pressed={elegido}
                  >
                    {d}
                  </button>
                );
              })}
            </div>

            <div className="djf-fecha-pie">
              <button type="button" className="djf-fecha-ahora" onClick={ahora}>
                <Clock size={15} strokeWidth={2.6} aria-hidden="true" /> Ahora mismo
              </button>
              <span className="dj-nota">toca un día para elegir la hora</span>
            </div>
          </>
        ) : (
          <>
            <p className="djf-fecha-resumen">
              <span className="cap">{diaSemana}</span>, {dia.d} de {MONTHS[dia.mo]}
              <b>{dos(hora)}:{dos(min)}</b>
            </p>

            <div className="djf-fecha-bloque">
              <span className="dj-etq">La hora</span>
              <div className="djf-fecha-horas">
                {Array.from({ length: 24 }, (_, h) => (
                  <button
                    key={h} type="button"
                    className={`djf-fecha-tecla${hora === h ? " is-on" : ""}`}
                    disabled={horaFutura(h)}
                    onClick={() => { sonar("elegir"); setHora(h); if (esHoy && h === hoy.getHours() && min > hoy.getMinutes()) setMin(Math.floor(hoy.getMinutes() / 5) * 5); }}
                    aria-pressed={hora === h}
                  >
                    {dos(h)}
                  </button>
                ))}
              </div>
            </div>

            <div className="djf-fecha-bloque">
              <span className="dj-etq">Los minutos</span>
              <div className="djf-fecha-minutos">
                {MINUTOS.map((m) => (
                  <button
                    key={m} type="button"
                    className={`djf-fecha-tecla${min === m ? " is-on" : ""}`}
                    disabled={minFuturo(m)}
                    onClick={() => { sonar("elegir"); setMin(m); }}
                    aria-pressed={min === m}
                  >
                    :{dos(m)}
                  </button>
                ))}
              </div>
            </div>

            <div className="djf-fecha-pie">
              <button type="button" className="djf-fecha-volver" onClick={() => { sonar("pestana"); setFase("dia"); }}>
                <ArrowLeft size={15} strokeWidth={2.8} aria-hidden="true" /> Otro día
              </button>
              <button type="button" className="djf-par-usar djf-fecha-listo" onClick={() => terminar()}>
                Listo <Check size={16} strokeWidth={3} aria-hidden="true" />
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
