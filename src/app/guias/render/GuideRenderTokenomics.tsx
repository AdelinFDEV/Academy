"use client";
import { useState } from "react";
import { TrendingDown, TrendingUp } from "lucide-react";
import BotonGuia from "@/components/guias/BotonGuia";
import Practica from "@/components/guias/Practica";

/**
 * Cuántos RENDER se quemarían en un mes según lo que se gaste en la red y el
 * precio del token, frente a los que se crean. Se quema el 95 % del gasto; el
 * 5 % es la comisión de OTOY.
 *
 * LO QUE CADUCA (28-12-2026): la emisión mensual (380.284 hasta noviembre de
 * 2027; 335.544 desde diciembre de 2027, panel oficial), el precio de hoy
 * (CoinGecko) y el gasto medio de enero a octubre de 2026 (RNP-025).
 */
const EMISION = 380_284;
const GASTO_MEDIO = 178_000;
const PARTE_QUEMADA = 0.95;
const TOPE = 1_200_000;
const PRECIOS = [
  { valor: 0.5, texto: "0,50 €" },
  { valor: 0.916, texto: "0,916 € (hoy)" },
  { valor: 2, texto: "2 €" },
  { valor: 5, texto: "5 €" },
];

const entero = (n: number) => Math.round(n).toLocaleString("es-ES");

export default function GuideRenderTokenomics() {
  const [gasto, setGasto] = useState(GASTO_MEDIO);
  const [precio, setPrecio] = useState(0.916);

  const quema = (gasto * PARTE_QUEMADA) / precio;
  const neto = EMISION - quema;
  const sube = neto > 0;
  const equilibrio = (EMISION * precio) / PARTE_QUEMADA;
  const Icono = sube ? TrendingUp : TrendingDown;

  return (
    <Practica titulo="¿Habría más o menos RENDER?" hoja>
      <div className="render-bme-precios">
        <span className="render-bme-control-lbl">Precio de 1 RENDER</span>
        {PRECIOS.map((p) => (
          <BotonGuia key={p.valor} tipo="opcion" aria-pressed={precio === p.valor} onClick={() => setPrecio(p.valor)}>
            {p.texto}
          </BotonGuia>
        ))}
      </div>

      <div className="render-bme-control">
        <label htmlFor="render-gasto" className="render-bme-control-lbl">
          Gasto de los clientes en un mes: <strong>{entero(gasto)} €</strong>
        </label>
        <input
          id="render-gasto"
          type="range"
          min={0}
          max={1_000_000}
          step={2_000}
          value={gasto}
          onChange={(e) => setGasto(Number(e.target.value))}
          aria-valuetext={`${entero(gasto)} euros al mes`}
        />
        <div className="render-bme-control-scale">
          <span>0 €</span>
          <span>1 millón de €</span>
        </div>
      </div>

      <div className="render-bme-flow">
        <div className="render-bme-side">
          <div className="render-bme-side-name">Se queman</div>
          <div className="render-bme-bar-track">
            <div className="render-bme-bar burn" style={{ width: `${Math.min((quema / TOPE) * 100, 100)}%` }} />
          </div>
          <div className="render-bme-side-val">{entero(quema)} <span>RENDER al mes</span></div>
        </div>
        <div className="render-bme-side">
          <div className="render-bme-side-name">Se crean</div>
          <div className="render-bme-bar-track">
            <div className="render-bme-bar mint" style={{ width: `${(EMISION / TOPE) * 100}%` }} />
          </div>
          <div className="render-bme-side-val">{entero(EMISION)} <span>RENDER al mes</span></div>
        </div>
      </div>

      <div className={`render-bme-result ${sube ? "infl" : "defl"}`} aria-live="polite">
        <Icono size={22} aria-hidden="true" />
        <div>
          <div className="render-bme-result-label">
            {sube ? `${entero(neto)} RENDER más cada mes` : `${entero(-neto)} RENDER menos cada mes`}
          </div>
          <div className="render-bme-result-desc">
            A ese precio, para quemar tantos como se crean harían falta {entero(equilibrio)} € de gasto al mes.
          </div>
        </div>
      </div>

      <div className="render-bme-note">
        Empieza en 178.000 €, la media mensual de enero a octubre de 2026. Es una cuenta, no una previsión: no cambia el
        precio cuando cambia el gasto.
      </div>
    </Practica>
  );
}
