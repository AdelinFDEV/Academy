"use client";

import { useState } from "react";
import BotonGuia from "@/components/guias/BotonGuia";

/**
 * Cuánto JST quema un año de recompras y cuánto crece con eso la parte de quien
 * no vende. La cuenta:
 *
 *   JST quemados al año = dólares por trimestre × 4 / precio medio de compra
 *   tu parte crece      = total / (total − quemados) − 1
 *
 * TOTAL: contrato de JST menos el agujero negro, leído en TRON el 27-12-2026.
 * Dólares por trimestre: 9,28 M es el ingreso neto del tercer trimestre de 2026
 * (anuncio de la quinta quema). 14,37 M le suma uno de los cuatro plazos del
 * excedente de 20,34 M (anuncio del 23-10-2026). 19,62 M es lo gastado en la
 * quinta ronda, con los últimos ahorros. Al revisar la guía se cambian los tres.
 */
const TOTAL = 8_018_020_703;

const GASTO = [
  { id: "nuevo", rotulo: "Solo ingresos nuevos", dolares: 9_280_216 },
  { id: "plazos", rotulo: "Con los plazos extra", dolares: 14_365_216 },
  { id: "ahorros", rotulo: "Como la quinta ronda", dolares: 19_620_465 },
] as const;

const num = (n: number, dec: number) =>
  n.toLocaleString("es-ES", { minimumFractionDigits: dec, maximumFractionDigits: dec });

export default function GuideJustQuema() {
  const [gasto, setGasto] = useState<(typeof GASTO)[number]["id"]>("nuevo");
  const [precio, setPrecio] = useState(17);

  const elegido = GASTO.find((g) => g.id === gasto) ?? GASTO[0];
  const quemados = (elegido.dolares * 4) / (precio / 100);
  const trozo = quemados / TOTAL;
  const crece = 1 / (1 - trozo) - 1;

  return (
    <div className="jst-calc">
      <p className="jst-calc-ayuda">Elige cuánto se gasta y a qué precio se compra</p>

      <div className="jst-calc-modos" role="group" aria-label="Dinero que se gasta cada trimestre">
        {GASTO.map((g) => (
          <BotonGuia key={g.id} tipo="opcion" aria-pressed={g.id === gasto} onClick={() => setGasto(g.id)}>
            {g.rotulo}
          </BotonGuia>
        ))}
      </div>

      <label htmlFor="jst-precio" className="jst-campo">
        <span>Precio medio de compra: {num(precio / 100, 2)} dólares por JST</span>
        <input
          id="jst-precio"
          type="range"
          min={3}
          max={40}
          step={1}
          value={precio}
          onChange={(e) => setPrecio(Number(e.target.value))}
        />
        <small>La primera ronda compró a unos 0,03 dólares. El 27 de diciembre de 2026 cotizaba a 0,17</small>
      </label>

      <div className="jst-calc-resultados" aria-live="polite">
        <div>
          <span>Se quema en un año</span>
          <strong>{num(quemados / 1e6, 0)} M</strong>
          <small>de JST, con {num(elegido.dolares / 1e6, 2)} M de dólares cada trimestre</small>
        </div>
        <div>
          <span>Del total que existe</span>
          <strong>{num(trozo * 100, 1)} %</strong>
          <small>El total son 8.018 millones de JST</small>
        </div>
        <div className="es-principal">
          <span>Tu parte crece</span>
          <strong>{num(crece * 100, 1)} %</strong>
          <small>Una caída del precio del {num(trozo * 100, 1)} % lo borra</small>
        </div>
      </div>

      <p className="jst-calc-nota">
        Supone cuatro trimestres iguales y un precio fijo, y ninguna de las dos cosas pasará. No incluye lo que ingrese
        GasFree cada trimestre, porque no hay una cifra trimestral publicada. Es una cuenta, no una previsión del
        precio.
      </p>
    </div>
  );
}
