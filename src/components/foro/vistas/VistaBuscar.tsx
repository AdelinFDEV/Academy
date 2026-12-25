import Link from "next/link";
import Boton from "@/components/foro/Boton";
import MarcoForo from "@/components/foro/MarcoForo";
import TarjetaHilo from "@/components/foro/TarjetaHilo";
import type { BusquedaForo } from "@/lib/foro/tipos";
import "@/app/foro/listado.css";

/**
 * Los resultados del buscador del foro (`/foro/buscar?q=…`, 23-11-2026).
 *
 * Arriba, en la cabecera del foro, la caja con lo buscado; debajo, las preguntas que llevan TODAS las
 * palabras, primero las que las llevan en el título (marcadas), como
 * tarjetas del listado. Si no hay ninguna, la salida natural: preguntarlo.
 *
 * Lo buscado se pinta como texto (React lo escapa) y nunca se indexa.
 */
export default function VistaBuscar({ datos, conSesion, aviso }: { datos: BusquedaForo; conSesion: boolean; aviso: string | null }) {
  const n = datos.hilos.length;
  const buscado = datos.palabras.length > 0;

  return (
    <MarcoForo conSesion={conSesion} sitio="buscar" busqueda={{ texto: datos.consulta, enfocar: !buscado }}>
      <h1 className="fo-titulo">Buscar en el foro</h1>

      {aviso && <p className="fo-aviso" role="status">{aviso}</p>}

      <section className="fl-resultados" aria-labelledby="fbr-titulo">
        {!buscado ? (
          <div className="fo-vacio">
            <b id="fbr-titulo">Escribe lo que quieres encontrar</b>
            <p>En la caja de arriba, dos letras o más: una moneda, un concepto, un problema.</p>
          </div>
        ) : n === 0 ? (
          <div className="fo-vacio">
            <b id="fbr-titulo">Nadie ha preguntado por «{datos.consulta}» todavía</b>
            <p>Prueba con menos palabras o con otras. Y si no está, pregúntalo: le servirá al siguiente.</p>
            <Boton href="/foro/preguntar">Hacer la pregunta</Boton>
          </div>
        ) : (
          <>
            <div className="fo-seccion-cab">
              <h2 id="fbr-titulo" className="fo-seccion-titulo">
                {n === 1 ? "1 pregunta" : `${n} preguntas`} sobre «{datos.consulta}»
              </h2>
              <span className="fo-seccion-nota">{n >= 30 ? "Las 30 más acertadas" : "Las más acertadas, primero"}</span>
            </div>
            <ol className="fl-lista">
              {datos.hilos.map((h) => <TarjetaHilo key={h.id} h={h} />)}
            </ol>
            <p className="fl-ninguna">
              ¿No es ninguna de estas? <Link href="/foro/preguntar">Haz tu pregunta</Link>.
            </p>
          </>
        )}
      </section>
    </MarcoForo>
  );
}
