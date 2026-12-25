import type { DiaRacha } from "@/lib/rachaSemana";
import "./racha-semana.css";

/**
 * La racha de la semana: siete casillas, una por día, encendida la que contó.
 * Sin estado: sirve en servidor y en cliente. La usan el panel y /dashboard/logros.
 */
export default function RachaSemana({ dias, etiqueta }: { dias: DiaRacha[]; etiqueta: string }) {
  return (
    <ol className="rs" aria-label={etiqueta}>
      {dias.map((d) => (
        <li
          key={d.dia}
          className={`rs-dia${d.encendido ? " is-on" : ""}${d.hoy ? " is-hoy" : ""}`}
          title={d.encendido ? "Día de racha" : undefined}
        >
          <span aria-hidden="true">{d.letra}</span>
          <span className="sr-only">{d.dia}{d.encendido ? ": cuenta" : ""}</span>
        </li>
      ))}
    </ol>
  );
}
