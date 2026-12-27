import type { ReactNode } from "react";
import Image from "next/image";

/**
 * Una pantalla que solo dice un estado: una lección o un examen cerrados, o el
 * temario cerrado porque hay un examen en curso. A la izquierda, una medalla
 * grande con su icono, que se mueve una vez al entrar; a la derecha, qué pasa,
 * por qué y a dónde ir. Nunca deja al alumno sin salida: `accion` lleva a lo
 * que le toca, y `children` puede traer la lista de lo que le falta.
 *
 * `tono` elige el color y el gesto de la medalla: `cerrado` (el color del
 * curso; el candado se sacude) o `examen` (amarillo; late). `dibujo` es la
 * pegatina del curso, que acompaña a la derecha en las pantallas anchas.
 */
export default function PantallaEstado({ icono, tono = "cerrado", dibujo, sobre, titulo, children, accion }: {
  icono: ReactNode;
  tono?: "cerrado" | "examen";
  dibujo?: string;
  sobre?: string;
  titulo: string;
  children: ReactNode;
  accion: ReactNode;
}) {
  return (
    <section className={`pb-franja pb-franja--tinta au-estado au-estado--${tono}`}>
      <div className="pb-in au-estado-in">
        <div className="au-estado-medalla" aria-hidden="true">{icono}</div>
        <div>
          {sobre && <p className="au-etiqueta">{sobre}</p>}
          <h1 className="dn-h1">{titulo}</h1>
          <div className="au-estado-cuerpo">{children}</div>
          <div className="au-estado-accion">{accion}</div>
        </div>
        {dibujo && <Image src={dibujo} alt="" width={330} height={330} sizes="260px" className="au-pegatina au-estado-dibujo" draggable={false} />}
      </div>
    </section>
  );
}
