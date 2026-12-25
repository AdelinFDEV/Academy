"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Tecla from "@/components/cuaderno/Tecla";
import { sonar } from "@/lib/sonidos";
import { MONTHS, WEEKDAYS, WEEKDAY_NAMES } from "./tjFormat";
import TjVentanita from "./TjVentanita";

/**
 * Elegir la fecha y la hora de una operación en dos pasos: primero el día, en
 * un calendario del mes; al tocarlo, la hora y los minutos. Trabaja con el mismo
 * texto que el formulario («2026-11-30T15:00», hora de pared).
 *
 * Los días futuros no se pueden elegir: una operación apuntada ya ha pasado.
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

  if (fase === "dia") {
    return (
      <TjVentanita
        titulo="¿Qué día fue?" pista="Toca un día y elige después la hora." onCerrar={onCerrar}
        pie={<Tecla color="blanca" className="pb-tecla-linea" muda onClick={ahora}>Ahora mismo</Tecla>}
      >
        <div className="djf-mes">
          <button type="button" className="dn-icono" onClick={() => mover(-1)} aria-label="Mes anterior"><ChevronLeft size={20} aria-hidden="true" /></button>
          <b aria-live="polite">{MONTHS[vista.mo]} {vista.y}</b>
          <button type="button" className="dn-icono" onClick={() => mover(1)} disabled={!puedeAdelante} aria-label="Mes siguiente"><ChevronRight size={20} aria-hidden="true" /></button>
        </div>
        <div className="djf-rejilla djf-semana" aria-hidden="true">
          {WEEKDAYS.map((w) => <span key={w}>{w}</span>)}
        </div>
        <div className="djf-rejilla djf-semana-dias">
          {celdas.map((d, i) => {
            if (d == null) return <span key={`h${i}`} aria-hidden="true" />;
            const esHoyCelda = vista.y === hoyY && vista.mo === hoyMo && d === hoyD;
            return (
              <button
                key={d} type="button" className={`djf-tecla${esHoyCelda ? " is-hoy" : ""}`}
                disabled={esFuturo(vista.y, vista.mo, d)}
                onClick={() => elegirDia(d)}
                aria-label={`${d} de ${MONTHS[vista.mo]} de ${vista.y}`}
                aria-current={esHoyCelda ? "date" : undefined}
                aria-pressed={dia.y === vista.y && dia.mo === vista.mo && dia.d === d}
              >
                {d}
              </button>
            );
          })}
        </div>
      </TjVentanita>
    );
  }

  return (
    <TjVentanita
      titulo="¿A qué hora entraste?" onCerrar={onCerrar}
      pista={<><span className="djf-mayus">{diaSemana}</span>, {dia.d} de {MONTHS[dia.mo]}</>}
      pie={
        <>
          <Tecla color="blanca" className="pb-tecla-linea" sonido="pestana" onClick={() => setFase("dia")}>Otro día</Tecla>
          <Tecla color="amarillo" muda onClick={() => terminar()}>Listo, {dos(hora)}:{dos(min)}</Tecla>
        </>
      }
    >
      <div className="djf-bloque" role="group" aria-labelledby="djf-horas">
        <span className="dn-rotulo" id="djf-horas">Hora</span>
        <div className="djf-rejilla djf-horas">
          {Array.from({ length: 24 }, (_, h) => (
            <button
              key={h} type="button" className="djf-tecla" aria-pressed={hora === h} disabled={horaFutura(h)}
              onClick={() => { sonar("elegir"); setHora(h); if (esHoy && h === hoy.getHours() && min > hoy.getMinutes()) setMin(Math.floor(hoy.getMinutes() / 5) * 5); }}
            >
              {dos(h)}
            </button>
          ))}
        </div>
      </div>
      <div className="djf-bloque" role="group" aria-labelledby="djf-minutos">
        <span className="dn-rotulo" id="djf-minutos">Minutos</span>
        <div className="djf-rejilla djf-minutos">
          {MINUTOS.map((m) => (
            <button key={m} type="button" className="djf-tecla" aria-pressed={min === m} disabled={minFuturo(m)} onClick={() => { sonar("elegir"); setMin(m); }}>
              {dos(m)}
            </button>
          ))}
        </div>
      </div>
    </TjVentanita>
  );
}
