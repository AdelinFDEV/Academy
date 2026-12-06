"use client";

import { useState } from "react";
import Tecla from "@/components/cuaderno/Tecla";
import { sonar } from "@/lib/sonidos";

/**
 * «Intenta engañar a la red»: siete nodos dan el precio del ether y el lector
 * hace mentir a los que quiera. Enseña por qué Chainlink usa la mediana (el
 * valor del medio) y no la media: con uno, dos o tres mentirosos la mediana no
 * se mueve; con cuatro de siete, cae.
 *
 * Va dentro de <Practica> (page.tsx), que pone la mesa de trabajo y el título.
 * Los precios son de ejemplo, en torno al ether del 6-12-2026 (1.453,68 $ en
 * el ETH/USD de Chainlink): aquí no se consulta nada. Al revisar la guía, se
 * mueven con el texto de la sección 3 y la pregunta 2 del quiz.
 */
const HONESTOS = [1452, 1454, 1453, 1455, 1453, 1452, 1454];
const MENTIRA = 4500;
// toLocaleString("es-ES") no pone el punto a los números de cuatro cifras: se pone a mano.
const num = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");

export default function GuideChainlinkMediana() {
  const [mienten, setMienten] = useState<boolean[]>(HONESTOS.map(() => false));

  const valores = HONESTOS.map((v, i) => (mienten[i] ? MENTIRA : v));
  const ordenados = [...valores].sort((a, b) => a - b);
  const mediana = ordenados[3];
  const media = valores.reduce((a, b) => a + b, 0) / valores.length;
  const cuantos = mienten.filter(Boolean).length;
  const falseado = mediana === MENTIRA;

  // Reto conseguido: con el cuarto mentiroso la mediana cae. Suena «logro»
  // solo en ese paso, cuando lo provoca la persona (la Tecla ya hace su clic).
  const alternar = (i: number) => {
    const nuevo = mienten.map((x, j) => (j === i ? !x : x));
    if (cuantos < 4 && nuevo.filter(Boolean).length >= 4) sonar("logro");
    setMienten(nuevo);
  };

  return (
    <div className="link-sim">
      <p className="link-sim-ayuda">Pulsa un nodo para que mienta y diga que el ether vale {num(MENTIRA)} $. El precio real ronda los 1.450 $.</p>

      <div className="link-sim-nodos">
        {valores.map((v, i) => (
          <Tecla
            key={i}
            tamano="peq"
            color={mienten[i] ? "coral" : "blanca"}
            aria-pressed={mienten[i]}
            className={`link-nodo${mienten[i] ? " is-miente" : ""}`}
            onClick={() => alternar(i)}
          >
            <span>Nodo {i + 1}</span>
            <strong>{num(v)} $</strong>
            <small>{mienten[i] ? "miente" : "honesto"}</small>
          </Tecla>
        ))}
      </div>

      <div className="link-sim-resultado" aria-live="polite">
        <div>
          <span>Si se usara la media</span>
          <strong>{num(media)} $</strong>
          <small>{cuantos === 0 ? "correcta" : "ya está falseada"}</small>
        </div>
        <div className={falseado ? "es-roto" : "es-bien"}>
          <span>Con la mediana, como hace Chainlink</span>
          <strong>{num(mediana)} $</strong>
          <small>{falseado ? "falseada: mienten 4 o más de 7" : "correcta"}</small>
        </div>
      </div>

      <p className="link-sim-nota">
        {cuantos === 0 && "Con todos honestos, las dos cuentas dan casi lo mismo. Haz mentir a uno."}
        {cuantos > 0 && cuantos < 4 && `Con ${cuantos} ${cuantos === 1 ? "mentiroso" : "mentirosos"}, la media ya engañaría al préstamo. La mediana ni se inmuta: quien miente queda en un extremo de la lista.`}
        {cuantos >= 4 && "Ahora sí. Para falsear el precio hace falta controlar a más de la mitad de los nodos a la vez. Ese es el coste de atacar la red, y por eso importa quiénes son los operadores."}
      </p>

      {cuantos > 0 && (
        <Tecla tamano="peq" color="blanca" className="link-sim-reiniciar" onClick={() => setMienten(HONESTOS.map(() => false))}>
          Volver a empezar
        </Tecla>
      )}
    </div>
  );
}
