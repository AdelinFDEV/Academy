"use client";

import { useRef, useState } from "react";
import { RotateCcw, ArrowRight } from "lucide-react";
import Tecla from "@/components/cuaderno/Tecla";
import { sonar } from "@/lib/sonidos";
import { Correccion, Marco, Opcion, useLetras } from "./comun";

/**
 * Minijuego de verdadero o falso: las afirmaciones salen de una en una,
 * con la explicación al contestar y la puntuación al final.
 * Se contesta con los botones «Verdadero» y «Falso», o con V y F en el teclado.
 * Acertar suena a `acierto` y fallar a `fallo`.
 *
 * datos: { titulo?, afirmaciones: [{ texto, verdadero: boolean, explicacion }] }
 */

export interface DatosVF {
  titulo?: string;
  afirmaciones: { texto: string; verdadero: boolean; explicacion: string }[];
}

export function validarVF(d: unknown): d is DatosVF {
  const x = d as DatosVF;
  return !!x && Array.isArray(x.afirmaciones) && x.afirmaciones.length > 0
    && x.afirmaciones.every((a) => typeof a.texto === "string" && typeof a.verdadero === "boolean");
}

export default function VerdaderoFalso({ datos }: { datos: DatosVF }) {
  const total = datos.afirmaciones.length;
  const [indice, setIndice] = useState(0);
  const [respuesta, setRespuesta] = useState<boolean | null>(null);
  const [aciertos, setAciertos] = useState(0);
  const terminado = indice >= total;
  const actual = datos.afirmaciones[indice];
  const caja = useRef<HTMLDivElement>(null);
  const pulsada = useLetras(caja, ["V", "F"], (i) => contestar(i === 0), !terminado && respuesta === null);

  function contestar(valor: boolean) {
    if (respuesta !== null) return;
    const bien = valor === actual.verdadero;
    sonar(bien ? "acierto" : "fallo");
    setRespuesta(valor);
    if (bien) setAciertos((a) => a + 1);
  }

  function siguiente() {
    setRespuesta(null);
    setIndice((i) => i + 1);
  }

  function reiniciar() {
    setIndice(0);
    setRespuesta(null);
    setAciertos(0);
  }

  return (
    <Marco clase="juego" titulo={datos.titulo ?? "¿Verdadero o falso?"}>
      <div ref={caja}>
        {terminado ? (
          <div className="au-vf-fin" role="status">
            <p><strong className="dn-numero dn-numero--grande">{aciertos} de {total}</strong></p>
            <p>
              {aciertos === total
                ? "Pleno. Lo tienes."
                : aciertos >= total / 2
                  ? "Bien, pero repasa las que fallaste antes del examen."
                  : "Conviene releer la lección antes de seguir."}
            </p>
            <Tecla color="blanca" tamano="peq" onClick={reiniciar}>
              <RotateCcw size={14} strokeWidth={2.6} aria-hidden="true" /> Empezar de nuevo
            </Tecla>
          </div>
        ) : (
          <>
            <p className="au-vf-num">{indice + 1} de {total}</p>
            <p className="au-vf-texto">{actual.texto}</p>
            <div className="au-opciones au-opciones--dos">
              {[true, false].map((v, i) => (
                <Opcion
                  key={String(v)}
                  marca={v ? "V" : "F"}
                  estado={respuesta === null ? undefined : v === actual.verdadero ? "buena" : v === respuesta ? "mala" : "neutra"}
                  pulsada={pulsada === i}
                  onClick={() => contestar(v)}
                  disabled={respuesta !== null}
                >
                  {v ? "Verdadero" : "Falso"}
                </Opcion>
              ))}
            </div>
            {respuesta !== null && (
              <>
                <Correccion
                  bien={respuesta === actual.verdadero}
                  titulo={`${respuesta === actual.verdadero ? "Correcto" : "No"}: es ${actual.verdadero ? "verdadero" : "falso"}`}
                >
                  {actual.explicacion && <p>{actual.explicacion}</p>}
                </Correccion>
                <div className="au-bloque-acciones">
                  <Tecla color="tinta" tamano="peq" onClick={siguiente}>
                    {indice + 1 < total ? "Siguiente" : "Ver resultado"} <ArrowRight size={15} strokeWidth={2.6} aria-hidden="true" />
                  </Tecla>
                </div>
              </>
            )}
          </>
        )}
      </div>
    </Marco>
  );
}
