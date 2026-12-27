"use client";

import { useState } from "react";
import BotonGuia from "@/components/guias/BotonGuia";

/**
 * «Tengo MATIC: ¿qué hago?», según dónde esté guardado. Los pasos salen de la
 * documentación oficial («Migrate to POL») y del soporte de Polygon; el cambio
 * es siempre uno por uno.
 *
 * El coste de red: unos 134.000 de gas entre autorizar y cambiar, a 0,05 gwei y
 * con ETH a unos 1.470 € (27-12-2026) = 0,01 €. Al revisar la guía se vuelven a
 * leer el precio de POL y el coste.
 *
 * Lo de Hacienda es la consulta V2513-25: un cambio de monedas siguiendo las
 * instrucciones del proyecto, tratado como permuta.
 */
type Sitio = "ethereum" | "polygon" | "exchange" | "staking" | "zkevm" | "nose";

interface Caso {
  rotulo: string;
  veredicto: string;
  tono: "accion" | "nada" | "ojo";
  pasos: string[];
  /** ¿Cambia algo hoy el lector, y por tanto cierra una cuenta con Hacienda? */
  cambia: boolean;
}

const CASOS: Record<Sitio, Caso> = {
  ethereum: {
    rotulo: "En mi cartera, en Ethereum",
    veredicto: "Te toca cambiarlos a mano",
    tono: "accion",
    pasos: [
      "Ten algo de ETH en esa cartera: la comisión se paga en ETH.",
      "Escribe tú la dirección portal.polygon.technology/pol-upgrade y conecta la cartera en la red de Ethereum.",
      "Autoriza solo la cantidad de MATIC que vas a cambiar.",
      "Confirma el cambio. Recibes el mismo número de POL en la misma dirección.",
    ],
    cambia: true,
  },
  polygon: {
    rotulo: "En mi cartera, en Polygon",
    veredicto: "Nada: ya son POL",
    tono: "nada",
    pasos: [
      "El cambio se hizo solo en septiembre de 2024.",
      "Si tu cartera todavía escribe «MATIC», abre los ajustes de la red Polygon y pon POL como símbolo.",
      "Si alguien te pide migrarlos, es una estafa.",
    ],
    cambia: false,
  },
  exchange: {
    rotulo: "En un exchange",
    veredicto: "Lo normal es que ya sean POL",
    tono: "nada",
    pasos: [
      "Entra en tu cuenta y busca POL: lo habitual es que el exchange hiciera el cambio por ti.",
      "Si sigues viendo MATIC, no los retires todavía: pregunta a su soporte.",
      "Baja el historial de la cuenta. Te hará falta el precio de compra.",
    ],
    cambia: false,
  },
  staking: {
    rotulo: "En staking desde antes",
    veredicto: "Nada: no hace falta migrar",
    tono: "nada",
    pasos: [
      "Quien ya delegaba MATIC no tiene que hacer nada, según la documentación oficial.",
      "Las recompensas te llegan en POL.",
      "Míralo en staking.polygon.technology con la cartera que usaste.",
    ],
    cambia: false,
  },
  zkevm: {
    rotulo: "En Polygon zkEVM",
    veredicto: "Reclámalos antes del 31-12-2027",
    tono: "ojo",
    pasos: [
      "Esa red se apagó el 3 de julio de 2026: ya no puedes moverlos desde allí.",
      "Entra en zkevm-claims.polygon.technology con la misma cartera y reclama. Los fondos te llegan a Ethereum.",
      "Una vez en Ethereum, cambia los MATIC por POL a mano.",
      "Si estaban dentro de una aplicación, esa web no sirve: pregunta a la aplicación.",
    ],
    cambia: true,
  },
  nose: {
    rotulo: "No lo sé",
    veredicto: "Búscalos por tu dirección",
    tono: "ojo",
    pasos: [
      "Copia tu dirección pública, la que empieza por 0x. Nunca tu frase semilla.",
      "Pégala en etherscan.io, el explorador de Ethereum. Si sale MATIC, estás en el primer caso.",
      "Pégala en polygonscan.com, el explorador de Polygon. El saldo que veas ahí ya es POL.",
      "Si no sale en ninguno, busca correos antiguos de exchanges donde tuvieras cuenta.",
    ],
    cambia: false,
  },
};

const ORDEN: Sitio[] = ["ethereum", "polygon", "exchange", "staking", "zkevm", "nose"];

const num = (n: number, dec: number) =>
  n.toLocaleString("es-ES", { minimumFractionDigits: 0, maximumFractionDigits: dec });
const eur = (n: number) =>
  n.toLocaleString("es-ES", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/** «1.500», «0,80» y «0.80»: el punto separa miles solo si deja grupos de tres. */
function leer(texto: string): number {
  const t = texto.trim();
  const limpio = t.includes(",")
    ? t.replace(/\./g, "").replace(",", ".")
    : /^[1-9]\d{0,2}(\.\d{3})+$/.test(t) ? t.replace(/\./g, "") : t;
  const n = Number(limpio);
  return Number.isFinite(n) && n > 0 ? Math.min(n, 100_000_000) : 0;
}

export default function GuidePolygonMatic() {
  const [sitio, setSitio] = useState<Sitio>("ethereum");
  const [cantidad, setCantidad] = useState("500");
  const [compra, setCompra] = useState("0,80");
  const [precio, setPrecio] = useState("0,052");

  const caso = CASOS[sitio];
  const n = leer(cantidad);
  const valor = n * leer(precio);
  const coste = n * leer(compra);
  const resultado = valor - coste;

  return (
    <div className="pol-calc">
      <div className="pol-calc-sitios" role="group" aria-label="Dónde tienes tus MATIC">
        {ORDEN.map((s) => (
          <BotonGuia key={s} tipo="opcion" sonido="elegir" aria-pressed={sitio === s} onClick={() => setSitio(s)}>
            {CASOS[s].rotulo}
          </BotonGuia>
        ))}
      </div>

      <div className={`pol-calc-caso es-${caso.tono}`} aria-live="polite">
        <strong>{caso.veredicto}</strong>
        <ol>
          {caso.pasos.map((p) => <li key={p}>{p}</li>)}
        </ol>
      </div>

      <div className="pol-calc-campos">
        <label htmlFor="pol-cantidad" className="pol-campo">
          <span>MATIC que tienes</span>
          <input id="pol-cantidad" inputMode="decimal" autoComplete="off" value={cantidad} onChange={(e) => setCantidad(e.target.value)} />
        </label>
        <label htmlFor="pol-compra" className="pol-campo">
          <span>Lo que te costó cada uno, en euros</span>
          <input id="pol-compra" inputMode="decimal" autoComplete="off" value={compra} onChange={(e) => setCompra(e.target.value)} />
        </label>
        <label htmlFor="pol-precio" className="pol-campo">
          <span>Precio de POL hoy, en euros</span>
          <input id="pol-precio" inputMode="decimal" autoComplete="off" value={precio} onChange={(e) => setPrecio(e.target.value)} />
        </label>
      </div>

      <div className="pol-calc-resultados" aria-live="polite">
        <div className="es-cielo">
          <span>Equivalen a</span>
          <strong>{num(n, 2)} POL</strong>
          <small>Uno por uno. Valen unos {eur(valor)} €</small>
        </div>
        <div className="es-lila">
          <span>Lo que cuesta el cambio</span>
          <strong>{caso.cambia ? "≈ 0,01 €" : "0 €"}</strong>
          <small>{caso.cambia ? "Comisión de Ethereum el 27 de diciembre de 2026. Con la red cargada, varios euros" : "No tienes que hacer ninguna operación"}</small>
        </div>
        <div className="es-amarillo">
          <span>{caso.cambia ? "Para Hacienda, si es permuta" : "Si vendieras hoy"}</span>
          <strong>{resultado < 0 ? "−" : ""}{eur(Math.abs(resultado))} €</strong>
          <small>{resultado < 0 ? "Pérdida" : "Ganancia"}: valen {eur(valor)} € y te costaron {eur(coste)} €</small>
        </div>
      </div>

      <p className="pol-calc-nota">
        Precio de POL el 27 de diciembre de 2026: 0,052 €. No conectes tu cartera a ninguna web que te llegue por mensaje. Lo
        de Hacienda sigue el criterio de la consulta V2513-25, que no trata de MATIC pero sí de un cambio parecido.
      </p>
    </div>
  );
}
