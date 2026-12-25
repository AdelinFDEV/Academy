"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUp, ArrowDown, RotateCcw } from "lucide-react";
import Tecla from "@/components/cuaderno/Tecla";
import { sonar } from "@/lib/sonidos";
import { Correccion, Marco, barajarFijo } from "./comun";

/**
 * Minijuego de ordenar: los pasos salen desordenados y el alumno los coloca
 * con las flechas. Sirve para procesos (cómo se declara,
 * qué va antes). Al comprobar, cada paso en su sitio se marca en verde y el
 * que no, en coral; y suena a `acierto` con el orden perfecto o a `fallo` si no.
 *
 * datos: { titulo, instrucciones?, pasos: string[] }  ← en el orden CORRECTO
 */

export interface DatosOrdenar {
  titulo: string;
  instrucciones?: string;
  pasos: string[];
}

export function validarOrdenar(d: unknown): d is DatosOrdenar {
  const x = d as DatosOrdenar;
  return !!x && typeof x.titulo === "string" && Array.isArray(x.pasos) && x.pasos.length >= 3;
}

export default function Ordenar({ datos }: { datos: DatosOrdenar }) {
  const inicial = useMemo(() => {
    const indices = datos.pasos.map((_, i) => i);
    let barajado = barajarFijo(indices, datos.titulo);
    // Si por casualidad sale ya ordenado, se rota uno: no tendría gracia.
    if (barajado.every((v, i) => v === i)) barajado = [...barajado.slice(1), barajado[0]];
    return barajado;
  }, [datos]);
  const [orden, setOrden] = useState(inicial);
  const [comprobado, setComprobado] = useState(false);
  const aciertos = orden.filter((v, i) => v === i).length;

  function comprobar() {
    sonar(aciertos === orden.length ? "acierto" : "fallo");
    setComprobado(true);
  }

  function mover(pos: number, delta: -1 | 1) {
    const destino = pos + delta;
    if (destino < 0 || destino >= orden.length) return;
    sonar("tecla");
    setComprobado(false);
    setOrden((o) => {
      const copia = [...o];
      [copia[pos], copia[destino]] = [copia[destino], copia[pos]];
      return copia;
    });
  }

  return (
    <Marco clase="juego" titulo={datos.titulo} subtitulo={datos.instrucciones ?? "Ordena los pasos con las flechas."}>
      <ol className="au-orden">
        {orden.map((paso, pos) => (
          <motion.li layout key={paso} className={comprobado ? (paso === pos ? "is-buena" : "is-mala") : undefined} transition={{ duration: 0.2 }}>
            <span className="au-orden-num">{pos + 1}</span>
            <span className="au-orden-texto">{datos.pasos[paso]}</span>
            <span className="au-orden-flechas">
              <button type="button" className="dn-icono" onClick={() => mover(pos, -1)} disabled={pos === 0} aria-label={`Subir: ${datos.pasos[paso]}`}>
                <ArrowUp size={18} strokeWidth={2.6} aria-hidden="true" />
              </button>
              <button type="button" className="dn-icono" onClick={() => mover(pos, 1)} disabled={pos === orden.length - 1} aria-label={`Bajar: ${datos.pasos[paso]}`}>
                <ArrowDown size={18} strokeWidth={2.6} aria-hidden="true" />
              </button>
            </span>
          </motion.li>
        ))}
      </ol>

      {comprobado && (
        <Correccion bien={aciertos === orden.length} titulo={aciertos === orden.length ? "Orden perfecto" : `${aciertos} de ${orden.length} en su sitio`}>
          {aciertos < orden.length && <p>Mueve los marcados en rojo y vuelve a comprobar.</p>}
        </Correccion>
      )}

      <div className="au-bloque-acciones">
        <Tecla color="tinta" tamano="peq" onClick={comprobar}>Comprobar</Tecla>
        <Tecla color="blanca" tamano="peq" onClick={() => { setOrden(inicial); setComprobado(false); }}>
          <RotateCcw size={14} strokeWidth={2.6} aria-hidden="true" /> Empezar de nuevo
        </Tecla>
      </div>
    </Marco>
  );
}
