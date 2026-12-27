"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Bookmark, Check, FileText, RotateCcw } from "lucide-react";
import Tecla from "@/components/cuaderno/Tecla";
import { LARGO_APUNTE, type DatosCuaderno } from "@/lib/aula-cuaderno";
import { useLeccion } from "../LeccionContexto";
import { Marco } from "./comun";

export { validarCuaderno } from "@/lib/aula-cuaderno";

/**
 * La caja donde el alumno escribe su respuesta a un ejercicio. Va justo
 * después de la tarjeta del ejercicio (`prose-ejercicio`), nunca dentro.
 *
 * **Se guarda sola**: con una pausa mientras escribe y al salir de la caja
 * (`/api/cursos/cuaderno`). Lo guardado viaja con la cuenta, así que sigue ahí
 * en otro dispositivo, y se junta con lo de las demás lecciones en «Tu plan»
 * (`/aula/<curso>/plan`). No puntúa ni bloquea nada: quien no escribe, sigue.
 *
 * Si el guardado falla, el texto no se pierde: se queda en la caja, se dice, y
 * se puede reintentar.
 *
 * **Una caja solo tiene sentido si lo escrito se vuelve a usar**: por eso dice
 * arriba, antes de que el alumno escriba, dónde lo va a releer (`uso`).
 *
 * datos: { clave, titulo, uso, ayuda?, ejemplo? }. La `clave` es única en el
 * curso y no se cambia nunca (CURSOS.md § 5).
 */

type Estado = "quieto" | "pendiente" | "guardando" | "guardado" | "error";

/** Lo que se espera sin teclear antes de guardar. */
const PAUSA_MS = 1500;

export default function Cuaderno({ datos: c }: { datos: DatosCuaderno }) {
  const leccion = useLeccion();
  const inicial = leccion?.apuntes[c.clave] ?? "";
  const [texto, setTexto] = useState(inicial);
  const [estado, setEstado] = useState<Estado>(inicial ? "guardado" : "quieto");
  const id = useId();

  /** Lo que hay en la caja y lo último que el servidor confirmó. */
  const actual = useRef(inicial);
  const guardado = useRef(inicial);
  const enVuelo = useRef(false);
  const espera = useRef(0);

  async function guardar() {
    window.clearTimeout(espera.current);
    if (!leccion || enVuelo.current || actual.current.trim() === guardado.current.trim()) return;
    const enviado = actual.current;
    enVuelo.current = true;
    setEstado("guardando");
    let bien = false;
    try {
      const r = await fetch("/api/cursos/cuaderno", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ curso: leccion.curso, leccion: leccion.leccion, clave: c.clave, texto: enviado }),
        // Que termine aunque el alumno ya esté saliendo de la página.
        keepalive: true,
      });
      bien = r.ok;
    } catch {
      bien = false;
    }
    enVuelo.current = false;
    if (!bien) {
      setEstado("error");
      return;
    }
    guardado.current = enviado;
    // Si siguió escribiendo mientras viajaba, queda otra tanda por guardar.
    if (actual.current.trim() !== enviado.trim()) {
      setEstado("pendiente");
      espera.current = window.setTimeout(() => void guardar(), PAUSA_MS);
    } else {
      setEstado("guardado");
    }
  }

  // Al cerrar la pestaña con algo sin guardar. Dentro de la web no hace falta:
  // pulsar un enlace saca el foco de la caja, y eso ya guarda.
  const alSalir = useRef(guardar);
  useEffect(() => {
    alSalir.current = guardar;
  });
  useEffect(() => {
    const salir = () => void alSalir.current();
    window.addEventListener("pagehide", salir);
    return () => window.removeEventListener("pagehide", salir);
  }, []);

  function escribir(valor: string) {
    setTexto(valor);
    actual.current = valor;
    setEstado("pendiente");
    window.clearTimeout(espera.current);
    espera.current = window.setTimeout(() => void guardar(), PAUSA_MS);
  }

  const quedan = LARGO_APUNTE - texto.length;

  return (
    <Marco clase="cuaderno" titulo={c.titulo} subtitulo={c.ayuda}>
      {c.uso && (
        <p className="au-cuaderno-uso">
          <Bookmark size={18} strokeWidth={2.5} aria-hidden="true" />
          <span><b>Para qué lo escribes:</b> {c.uso}</span>
        </p>
      )}
      <label htmlFor={id} className="au-oculto">Tu respuesta</label>
      <textarea
        id={id}
        className="au-cuaderno-caja"
        rows={5}
        maxLength={LARGO_APUNTE}
        value={texto}
        disabled={!leccion}
        placeholder="Escribe aquí tu respuesta. Se guarda sola."
        onChange={(e) => escribir(e.target.value)}
        onBlur={() => void guardar()}
      />

      <div className="au-cuaderno-pie">
        <p className={`au-cuaderno-estado is-${estado}`} role="status">
          {estado === "guardado" && <><Check size={16} strokeWidth={3.2} aria-hidden="true" /> Guardado</>}
          {(estado === "pendiente" || estado === "guardando") && "Guardando…"}
          {estado === "quieto" && "Se guarda sola mientras escribes."}
          {estado === "error" && "No se ha podido guardar. Tu texto sigue aquí."}
        </p>
        {quedan <= 400 && <p className="au-cuaderno-tope">Te quedan {quedan} caracteres</p>}
      </div>

      {c.ejemplo && (
        <details className="au-cuaderno-ejemplo">
          <summary>Ver un ejemplo</summary>
          <p>{c.ejemplo}</p>
        </details>
      )}

      <div className="au-bloque-acciones">
        {estado === "error" && (
          <Tecla color="amarillo" tamano="peq" onClick={() => void guardar()}>
            <RotateCcw size={14} strokeWidth={2.6} aria-hidden="true" /> Guardar otra vez
          </Tecla>
        )}
        {leccion && (
          <Tecla href={`/aula/${leccion.curso}/plan`} color="blanca" tamano="peq">
            <FileText size={14} strokeWidth={2.6} aria-hidden="true" /> Ver tu plan entero
          </Tecla>
        )}
      </div>
    </Marco>
  );
}
