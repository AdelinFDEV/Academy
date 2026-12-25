"use client";

import { useRef, useState } from "react";
import Tecla from "@/components/cuaderno/Tecla";
import { sonar } from "@/lib/sonidos";
import { ANIMOS, NOTA_MAX, type Animo, type DiaDiario } from "./tjDias";
import TjVentanita, { TjCampoBoton } from "./TjVentanita";

const errorMessage = (err: unknown) => (err instanceof Error ? err.message : "No se pudo guardar");

/** La lectura de cada ánimo: una frase útil, no un adorno. */
const LECTURA: Record<Animo, string> = {
  4: "En tu mejor versión. Vigila el exceso de confianza: es cuando más se arriesga.",
  3: "Sereno. Es el estado en el que mejor se sigue un plan.",
  2: "Algo te pesa. Baja el tamaño de la operación o espera a mañana.",
  1: "Hoy no es el día. La mejor operación puede ser no hacer ninguna.",
};

/**
 * Cómo estaba la persona ese día (ánimo y nota), dentro del formulario de
 * operación: es el único sitio donde se apunta. La nota se escribe en su
 * ventanita y se guarda al pulsar «Listo».
 *
 * El ánimo se marca AL INSTANTE: se pinta primero y se guarda después; si el
 * guardado falla, vuelve a como estaba y se dice.
 *
 * Se monta con key={fecha}: cambiar de día empieza con el borrador limpio.
 */
export default function TjDayJournal({
  fecha,
  dia,
  isToday,
  onSave,
}: {
  fecha: string;
  dia: DiaDiario | undefined;
  isToday: boolean;
  onSave: (d: DiaDiario, opciones?: { mudo?: boolean }) => Promise<void>;
}) {
  const guardado = dia?.animo ?? null;
  const guardada = dia?.nota ?? "";
  // Lo que se enseña mientras el servidor contesta. `undefined` = lo guardado.
  const [pendiente, setPendiente] = useState<Animo | null | undefined>(undefined);
  const animo = pendiente === undefined ? guardado : pendiente;
  const [nota, setNota] = useState(guardada);
  const [guardando, setGuardando] = useState(false);
  const [avisoGuardado, setAvisoGuardado] = useState(false);
  const [error, setError] = useState("");
  // La ventanita de la nota. Al abrirla, el borrador parte de lo
  // guardado: «Cancelar» descarta lo escrito.
  const [notaAbierta, setNotaAbierta] = useState(false);
  function abrirNota() {
    setNota(guardada);
    setAvisoGuardado(false);
    setNotaAbierta(true);
  }
  // Con dos pulsaciones seguidas, solo cuenta la respuesta de la última.
  const turno = useRef(0);

  async function elegir(valor: Animo) {
    // Pulsar el que ya está elegido lo quita.
    const nuevo = animo === valor ? null : valor;
    const mio = ++turno.current;
    setPendiente(nuevo);
    setError("");
    try {
      await onSave({ fecha, animo: nuevo, nota: guardada.trim() || null }, { mudo: true });
    } catch (err) {
      if (mio === turno.current) setError(errorMessage(err));
    } finally {
      // Ya manda lo que haya quedado guardado: si falló, vuelve a lo de antes.
      if (mio === turno.current) setPendiente(undefined);
    }
  }

  async function guardarNota() {
    setGuardando(true);
    setError("");
    try {
      await onSave({ fecha, animo, nota: nota.trim() || null });
      setAvisoGuardado(true);
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setGuardando(false);
    }
  }

  const sinGuardar = nota.trim() !== guardada.trim();

  return (
    <div className="djf-animo">
      <div className="djf-opciones is-cuatro" role="radiogroup" aria-label={isToday ? "Cómo te sientes hoy" : "Cómo te sentiste ese día"}>
        {ANIMOS.map(a => (
          <button
            key={a.value} type="button" role="radio" aria-checked={animo === a.value}
            className="djf-opcion" onClick={() => { sonar("elegir"); void elegir(a.value); }}
          >
            <span className="djc-cara" aria-hidden="true">{a.emoji}</span>
            <strong>{a.label}</strong>
          </button>
        ))}
      </div>
      <p className="djf-lectura" aria-live="polite">
        {animo ? LECTURA[animo] : isToday ? "¿Cómo llegas hoy al mercado?" : "¿Cómo estabas ese día?"}
      </p>

      <TjCampoBoton
        rotulo={isToday ? "Lo que te llevas de hoy" : "Lo que te llevaste de ese día"}
        valor={guardada.trim()} vacio="Escribir una nota"
        ayuda={guardando ? "Guardando…" : avisoGuardado && !error ? "Nota guardada" : "Es la nota del día: la verás también en el calendario."}
        abierto={notaAbierta} onAbrir={abrirNota}
      />
      {error && <p className="dn-aviso dn-aviso--error djf-error" role="alert">{error}</p>}

      {notaAbierta && (
        <TjVentanita
          titulo={isToday ? "¿Qué te llevas de hoy?" : "¿Qué te llevaste de ese día?"} onCerrar={() => setNotaAbierta(false)}
          pie={
            <>
              <Tecla color="blanca" className="pb-tecla-linea" onClick={() => setNotaAbierta(false)}>Cancelar</Tecla>
              <Tecla color="amarillo" onClick={() => { setNotaAbierta(false); if (sinGuardar) void guardarNota(); }}>Listo</Tecla>
            </>
          }
        >
          <div className="dn-campo">
            <textarea
              className="dn-entrada djf-nota" autoFocus value={nota} onChange={(e) => setNota(e.target.value)}
              maxLength={Math.max(NOTA_MAX, guardada.length)}
              placeholder="Qué hiciste bien, qué te sacó del plan, qué repetirías mañana…"
              aria-label="Nota del día"
            />
            <small className="djf-cuenta">{nota.length} de {NOTA_MAX}</small>
          </div>
        </TjVentanita>
      )}
    </div>
  );
}
