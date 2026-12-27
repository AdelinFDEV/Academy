"use client";

import { useState } from "react";
import BotonGuia from "@/components/guias/BotonGuia";

/**
 * Comparador de caminos para llevar ETH a Arbitrum One y traerlos de vuelta.
 *
 * Todo leído el 27-12-2026 (informes/guia-arbitrum-hoja-de-datos.md):
 *  · Retiradas de ETH: tabla pública de Kraken.
 *  · Gas de cada paso: mediana de operaciones reales del puente oficial
 *    (depositEth y executeTransaction) y del puente Across.
 *  · Comisión del puente rápido: cotización de Across para 0,68 ETH. Con
 *    importes de varios ETH la vuelta sube un poco.
 * El precio de ETH es el de CoinGecko de ese día.
 */
const ETH_EUR = 1472;
const RETIRAR_POR_ARBITRUM = 0.00015;
const RETIRAR_POR_ETHEREUM = 0.00014;

const GAS_DEPOSITO_OFICIAL = 91_101;
const GAS_RECLAMAR = 166_909;
const GAS_DEPOSITO_RAPIDO = 61_982;
/** Lo que el puente rápido repercute por entregar en Ethereum. Estimación. */
const GAS_ENTREGA_RAPIDO = 105_000;

const L2_ENVIO = 0.00000042;
const L2_PUENTE = 0.00000155;
const L2_ENTREGA_RAPIDO = 0.00000444;

const TASA_RAPIDO_IDA = 0.0000805;
const TASA_RAPIDO_VUELTA = 0.000487;

const GAS = [
  { gwei: 0.1, rotulo: "0,1 gwei (hoy)" },
  { gwei: 1, rotulo: "1 gwei" },
  { gwei: 10, rotulo: "10 gwei" },
  { gwei: 30, rotulo: "30 gwei" },
];

type Sentido = "ida" | "vuelta";

interface Camino {
  id: string;
  nombre: string;
  euros: number;
  espera: string;
  riesgo: string;
}

const dinero = (n: number) =>
  n < 0.01 ? "Menos de 1 céntimo" : `${n.toLocaleString("es-ES", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €`;

function leer(texto: string): number {
  const limpio = texto.trim();
  const n = Number(limpio.includes(",") ? limpio.replace(/\./g, "").replace(",", ".") : limpio);
  return Number.isFinite(n) && n > 0 ? Math.min(n, 1_000_000) : 0;
}

function calcular(sentido: Sentido, euros: number, gwei: number): Camino[] {
  const eth = euros / ETH_EUR;
  const enEthereum = (gas: number) => (gas * gwei) / 1e9;

  if (sentido === "ida") {
    return [
      {
        id: "directo",
        nombre: "Retirar del exchange por Arbitrum One",
        euros: RETIRAR_POR_ARBITRUM * ETH_EUR,
        espera: "Unos minutos",
        riesgo: "Elegir mal la red en la lista",
      },
      {
        id: "oficial",
        nombre: "Retirar a Ethereum y usar el puente oficial",
        euros: (RETIRAR_POR_ETHEREUM + enEthereum(GAS_DEPOSITO_OFICIAL)) * ETH_EUR,
        espera: "De 15 a 30 minutos, más la retirada",
        riesgo: "Entrar en una web falsa que imita el puente",
      },
      {
        id: "rapido",
        nombre: "Retirar a Ethereum y usar un puente rápido",
        euros: (RETIRAR_POR_ETHEREUM + enEthereum(GAS_DEPOSITO_RAPIDO) + eth * TASA_RAPIDO_IDA + L2_ENTREGA_RAPIDO) * ETH_EUR,
        espera: "Menos de 1 minuto, más la retirada",
        riesgo: "Un fallo en los contratos de ese puente",
      },
    ];
  }
  return [
    {
      id: "directo",
      nombre: "Enviar a un exchange que acepte Arbitrum One",
      euros: L2_ENVIO * ETH_EUR,
      espera: "Unos minutos",
      riesgo: "Que el exchange no acepte esa red y no te abone",
    },
    {
      id: "oficial",
      nombre: "Volver a Ethereum por el puente oficial",
      euros: (L2_PUENTE + enEthereum(GAS_RECLAMAR)) * ETH_EUR,
      espera: "Unos 7 días, y reclamar a mano",
      riesgo: "Lo que haga el precio de ETH esa semana",
    },
    {
      id: "rapido",
      nombre: "Volver a Ethereum por un puente rápido",
      euros: (L2_PUENTE + eth * TASA_RAPIDO_VUELTA + enEthereum(GAS_ENTREGA_RAPIDO)) * ETH_EUR,
      espera: "Menos de 1 minuto",
      riesgo: "Un fallo en los contratos de ese puente",
    },
  ];
}

export default function GuideArbitrumCaminos() {
  const [sentido, setSentido] = useState<Sentido>("vuelta");
  const [importe, setImporte] = useState("1000");
  const [gwei, setGwei] = useState(0.1);

  const euros = leer(importe);
  const caminos = calcular(sentido, euros, gwei);
  // En céntimos enteros: dos caminos que se leen igual empatan.
  const centimos = (n: number) => Math.round(n * 100);
  const minimo = Math.min(...caminos.map((c) => centimos(c.euros)));

  return (
    <div className="arb-calc">
      <p className="arb-calc-ayuda">Elige hacia dónde vas, cuánto ETH mueves y cómo está Ethereum</p>

      <div className="arb-calc-modos" role="group" aria-label="Hacia dónde vas">
        <BotonGuia tipo="opcion" aria-pressed={sentido === "ida"} onClick={() => setSentido("ida")}>
          Entrar en Arbitrum
        </BotonGuia>
        <BotonGuia tipo="opcion" aria-pressed={sentido === "vuelta"} onClick={() => setSentido("vuelta")}>
          Salir de Arbitrum
        </BotonGuia>
      </div>

      <div className="arb-calc-campos">
        <label htmlFor="arb-importe" className="arb-campo">
          <span>Cuánto mueves, en euros</span>
          <input id="arb-importe" inputMode="decimal" autoComplete="off" value={importe} onChange={(e) => setImporte(e.target.value)} />
          <small>En ETH, a 1.472 € cada uno</small>
        </label>
        <label htmlFor="arb-gwei" className="arb-campo">
          <span>Precio del gas en Ethereum</span>
          <select id="arb-gwei" value={gwei} onChange={(e) => setGwei(Number(e.target.value))}>
            {GAS.map((g) => (
              <option key={g.gwei} value={g.gwei}>{g.rotulo}</option>
            ))}
          </select>
          <small>Más alto cuanta más gente quiere usar Ethereum</small>
        </label>
      </div>

      {euros === 0 ? (
        <p className="arb-calc-aviso" role="status">Escribe un importe mayor que cero.</p>
      ) : (
        <div className="arb-calc-resultados" aria-live="polite">
          {caminos.map((c) => (
            <div key={c.id} className={`es-${c.id}`}>
              <h3>{c.nombre}</h3>
              <strong>{dinero(c.euros)}</strong>
              <dl>
                <dt>Espera</dt>
                <dd>{c.espera}</dd>
                <dt>Riesgo propio</dt>
                <dd>{c.riesgo}</dd>
              </dl>
              {centimos(c.euros) === minimo ? <em>El más barato con estas cifras</em> : null}
            </div>
          ))}
        </div>
      )}

      {sentido === "vuelta" && euros > 0 ? (
        <p className="arb-calc-nota">
          Si ETH cae un 10 % durante los siete días del puente oficial, pierdes {dinero(euros * 0.1)} sin poder vender. Si
          sube, lo ganas: es un riesgo, no un coste fijo.
        </p>
      ) : null}
      <p className="arb-calc-nota">
        Estimación con cifras del 27 de diciembre de 2026. Las retiradas son las de Kraken, que puede cambiarlas cuando
        sube el gas. El puente rápido es una cotización de Across: el tuyo puede cobrar otra cosa. Mira siempre el total
        en la pantalla antes de firmar.
      </p>
    </div>
  );
}
