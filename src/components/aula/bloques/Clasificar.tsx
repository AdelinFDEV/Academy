"use client";

import { useMemo, useState } from "react";
import { motion, LayoutGroup } from "framer-motion";
import { Check, X, RotateCcw } from "lucide-react";
import Tecla from "@/components/cuaderno/Tecla";
import { sonar } from "@/lib/sonidos";
import { Correccion, Marco, barajarFijo } from "./comun";

/**
 * Minijuego de clasificar: cada tarjeta va a su grupo. Se juega con dos
 * toques —tarjeta y luego grupo—, que funciona igual con el dedo que con el
 * ratón; arrastrar en un móvil es más torpe y peor para la accesibilidad.
 *
 * Cada tarjeta es una tecla (la elegida, en tinta) dentro de una capa de
 * framer-motion que la lleva hasta su grupo; pulsarla allí la devuelve.
 *
 * Al comprobar suena a `acierto` si están todas en su sitio y a `fallo` si no.
 *
 * datos: {
 *   titulo, instrucciones?,
 *   grupos: [{ id: "ahorro", nombre: "Base del ahorro" }, …],
 *   elementos: [{ texto: "Vender BTC por euros", grupo: "ahorro", explicacion? }, …]
 * }
 */

export interface DatosClasificar {
  titulo: string;
  instrucciones?: string;
  grupos: { id: string; nombre: string }[];
  elementos: { texto: string; grupo: string; explicacion?: string }[];
}

export function validarClasificar(d: unknown): d is DatosClasificar {
  const x = d as DatosClasificar;
  if (!x || !Array.isArray(x.grupos) || !Array.isArray(x.elementos) || x.grupos.length < 2) return false;
  const ids = new Set(x.grupos.map((g) => g.id));
  return x.elementos.length > 0 && x.elementos.every((e) => typeof e.texto === "string" && ids.has(e.grupo));
}

export default function Clasificar({ datos }: { datos: DatosClasificar }) {
  const elementos = useMemo(
    () => barajarFijo(datos.elementos.map((e, i) => ({ ...e, i })), datos.titulo),
    [datos],
  );
  const [colocados, setColocados] = useState<Record<number, string>>({});
  const [elegido, setElegido] = useState<number | null>(null);
  const [comprobado, setComprobado] = useState(false);

  const pendientes = elementos.filter((e) => colocados[e.i] === undefined);
  const aciertos = elementos.filter((e) => colocados[e.i] === e.grupo).length;
  const fallosExplicados = elementos.filter((e) => colocados[e.i] !== e.grupo && e.explicacion);

  function colocar(grupo: string) {
    if (elegido === null || comprobado) return;
    setColocados((c) => ({ ...c, [elegido]: grupo }));
    setElegido(null);
  }

  function devolver(i: number) {
    if (comprobado) return;
    setColocados((c) => {
      const copia = { ...c };
      delete copia[i];
      return copia;
    });
  }

  function comprobar() {
    sonar(aciertos === elementos.length ? "acierto" : "fallo");
    setComprobado(true);
  }

  function reiniciar() {
    setColocados({});
    setElegido(null);
    setComprobado(false);
  }

  return (
    <Marco clase="juego" titulo={datos.titulo} subtitulo={datos.instrucciones ?? "Toca una tarjeta y después el grupo al que pertenece."}>
      <LayoutGroup>
        {!(comprobado && pendientes.length === 0) && <div className="au-clas-mazo" aria-label="Por colocar">
          {pendientes.length === 0 && <p className="au-suave">Todas colocadas. Comprueba si aciertas.</p>}
          {pendientes.map((e) => (
            <motion.div layout layoutId={`clas-${datos.titulo}-${e.i}`} key={e.i}>
              <Tecla
                color={elegido === e.i ? "tinta" : "blanca"}
                tamano="peq"
                className="au-carta"
                onClick={() => setElegido(elegido === e.i ? null : e.i)}
                aria-pressed={elegido === e.i}
              >
                {e.texto}
              </Tecla>
            </motion.div>
          ))}
        </div>}

        <div className="au-clas-grupos">
          {datos.grupos.map((g) => {
            const dentro = elementos.filter((e) => colocados[e.i] === g.id);
            return (
              <div
                key={g.id}
                className={`au-clas-grupo${elegido !== null ? " is-destino" : ""}`}
                onClick={() => colocar(g.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(ev) => {
                  if (ev.target !== ev.currentTarget || (ev.key !== "Enter" && ev.key !== " ")) return;
                  ev.preventDefault();
                  colocar(g.id);
                }}
                aria-label={`Colocar en ${g.nombre}`}
              >
                <span className="au-clas-nombre">{g.nombre}</span>
                {dentro.length === 0 && <span className="au-suave">{elegido !== null ? "Colocar aquí" : "Vacío"}</span>}
                {dentro.map((e) => {
                  const bien = e.grupo === g.id;
                  return (
                    <motion.div layout layoutId={`clas-${datos.titulo}-${e.i}`} key={e.i}>
                      <button
                        type="button"
                        className={`au-colocada${comprobado ? (bien ? " is-buena" : " is-mala") : ""}`}
                        onClick={(ev) => {
                          ev.stopPropagation();
                          devolver(e.i);
                        }}
                        title={comprobado ? (!bien && e.explicacion ? e.explicacion : undefined) : "Quitar de este grupo"}
                      >
                        <span>{e.texto}</span>
                        {comprobado && (bien
                          ? <Check size={16} strokeWidth={3.2} aria-label="Bien" />
                          : <X size={16} strokeWidth={3.2} aria-label="Mal" />)}
                      </button>
                    </motion.div>
                  );
                })}
              </div>
            );
          })}
        </div>
      </LayoutGroup>

      {comprobado && (
        <Correccion bien={aciertos === elementos.length} titulo={`${aciertos} de ${elementos.length} en su sitio`}>
          {fallosExplicados.length > 0 && (
            <ul className="au-lista">
              {fallosExplicados.map((e) => (
                <li key={e.i}><strong>{e.texto}:</strong> {e.explicacion}</li>
              ))}
            </ul>
          )}
        </Correccion>
      )}

      <div className="au-bloque-acciones">
        {!comprobado ? (
          <Tecla color="tinta" tamano="peq" disabled={pendientes.length > 0} onClick={comprobar}>Comprobar</Tecla>
        ) : (
          <Tecla color="blanca" tamano="peq" onClick={reiniciar}>
            <RotateCcw size={14} strokeWidth={2.6} aria-hidden="true" /> Empezar de nuevo
          </Tecla>
        )}
      </div>
    </Marco>
  );
}
