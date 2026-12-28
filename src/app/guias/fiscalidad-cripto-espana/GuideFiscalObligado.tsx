"use client";
import { useState } from "react";
import BotonGuia from "@/components/guias/BotonGuia";
import Practica from "@/components/guias/Practica";

/**
 * ¿Tengo que presentar la Renta? Las dos salidas del artículo 96 de la Ley del
 * IRPF, con los límites de la Renta 2025, iguales para 2026 (leídos el
 * 28-12-2026). Mira solo lo que pregunta: otras rentas pueden cambiar el
 * resultado, y se dice al pie. CADUCA si una ley nueva cambia los límites.
 */
const LIMITE_UN_PAGADOR = 22000;
const LIMITE_VARIOS = 15876;
const LIMITE_TODO = 1000;
const LIMITE_PERDIDAS = 500;

const eur = (n: number) =>
  new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(n);

const HECHOS = [
  { id: "nada", texto: "Solo compré o guardé" },
  { id: "gane", texto: "Vendí o cambié y gané" },
  { id: "perdi", texto: "Vendí o cambié y perdí" },
  { id: "staking", texto: "Cobré staking" },
] as const;
type Hecho = (typeof HECHOS)[number]["id"];

export default function GuideFiscalObligado() {
  const [nomina, setNomina] = useState(18000);
  const [varios, setVarios] = useState(false);
  const [autonomo, setAutonomo] = useState(false);
  const [hecho, setHecho] = useState<Hecho>("nada");
  const [importe, setImporte] = useState(300);

  const limite = varios ? LIMITE_VARIOS : LIMITE_UN_PAGADOR;
  const suma = nomina + (hecho === "gane" || hecho === "staking" ? importe : 0);
  const perdida = hecho === "perdi" ? importe : 0;
  const cabePorNomina = hecho === "nada" && nomina <= limite;
  const cabePorPoco = suma <= LIMITE_TODO && perdida < LIMITE_PERDIDAS;
  const obligado = autonomo || !(cabePorNomina || cabePorPoco);

  let motivo: string;
  if (autonomo) motivo = "Quien ha estado de alta como autónomo en algún momento del año declara siempre.";
  else if (cabePorNomina) motivo = `Tu nómina no pasa de ${eur(limite)} y no has vendido, cambiado ni cobrado nada con tus criptomonedas.`;
  else if (cabePorPoco) motivo = `Todo lo que has ganado no pasa de ${eur(LIMITE_TODO)} y tus pérdidas no llegan a ${eur(LIMITE_PERDIDAS)}.`;
  else if (hecho === "nada") motivo = `Es por la nómina: pasa de ${eur(limite)}. Las criptomonedas que solo guardas no se ponen en la Renta.`;
  else if (hecho === "perdi") motivo = "Una pérdida también obliga a declarar si tienes nómina. A cambio, podrás restarla de otras ganancias.";
  else motivo = "Nadie te ha descontado impuestos por ese dinero, así que el límite de la nómina deja de protegerte.";

  return (
    <Practica titulo="¿Tengo que presentar la Renta?" hoja>
      <p className="fisc-sim-sub">Marca tu caso del año. Vale para el territorio común: País Vasco y Navarra tienen sus normas.</p>

      <div className="fisc-controls">
        <label className="fisc-control">
          <span className="fisc-control-lbl">Nómina bruta del año <strong>{eur(nomina)}</strong></span>
          <input type="range" min={0} max={40000} step={500} value={nomina} onChange={(e) => setNomina(Number(e.target.value))} className="fisc-range" aria-label="Nómina bruta del año" />
        </label>
        <label className="fisc-control">
          <span className="fisc-control-lbl">Ganado o perdido con criptomonedas <strong>{hecho === "nada" ? "Nada" : eur(importe)}</strong></span>
          <input type="range" min={10} max={3000} step={10} value={importe} disabled={hecho === "nada"} onChange={(e) => setImporte(Number(e.target.value))} className="fisc-range" aria-label="Ganado o perdido con criptomonedas" />
        </label>
      </div>

      <div className="fisc-presets" role="group" aria-label="Qué has hecho con tus criptomonedas">
        {HECHOS.map((h) => (
          <BotonGuia key={h.id} tipo="opcion" aria-pressed={hecho === h.id} onClick={() => setHecho(h.id)}>{h.texto}</BotonGuia>
        ))}
      </div>
      <div className="fisc-presets" role="group" aria-label="Tu trabajo">
        <BotonGuia tipo="opcion" aria-pressed={varios} onClick={() => setVarios(!varios)}>Más de 1.500 € de un segundo pagador</BotonGuia>
        <BotonGuia tipo="opcion" aria-pressed={autonomo} onClick={() => setAutonomo(!autonomo)}>He sido autónomo este año</BotonGuia>
      </div>

      <div className={`fisc-obligado${obligado ? " es-si" : ""}`} aria-live="polite">
        <strong>{obligado ? "Sí, te toca presentarla" : "No estás obligado"}</strong>
        <p>{motivo}</p>
      </div>

      <p className="fisc-sim-foot">
        Mira solo la nómina y las criptomonedas. Un alquiler, intereses, un airdrop o cobrar el ingreso mínimo vital pueden cambiar la respuesta.
      </p>
    </Practica>
  );
}
