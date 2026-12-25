import Link from "next/link";
import Image from "next/image";
import Firma from "@/components/foro/Firma";
import type { HiloEnListado } from "@/lib/foro/tipos";
// foro.css, por la firma (`Firma`); foro-inicio.css, todo lo demás.
import "@/app/foro/foro.css";
import "./foro-inicio.css";

/**
 * El foro en la portada, igual para todos, con sesión o sin ella
 * (24-12-2026, rama rediseno-conversion; boceto «La pregunta», elegido por el
 * admin entre cuatro). La protagonista es la caja para preguntar y, debajo,
 * siempre a la vista, el último post del foro (pedido por el admin).
 *
 * La caja es un ENLACE a «Hacer una pregunta», no un campo: preguntar es de
 * Premium, y dejar escribir a quien aún no puede publicar sería hacerle
 * perder lo escrito.
 */
export default function ForoInicio({ ultimo, temas }: { ultimo: HiloEnListado; temas: { slug: string; nombre: string }[] }) {
  return (
    <section className="fi" aria-labelledby="fi-titulo">
      <div className="fi-inner">
        <div className="fi-arriba">
          <div className="fi-texto">
            <h2 id="fi-titulo" className="fi-titulo">
              ¿Una duda? <span className="fi-titulo-color">Pregúntala aquí.</span>
            </h2>
            <p className="fi-lead">
              Escríbela con tus palabras y la comunidad te responde. <span>Leer es libre; preguntar es parte de Premium.</span>
            </p>
            <Link href="/foro/preguntar" className="fi-caja" aria-label="Hacer una pregunta en el foro">
              <span className="fi-caja-texto">¿Qué es lo que no te ha quedado claro?</span>
              <span className="fi-caja-boton">Preguntar</span>
            </Link>
            {temas.length > 0 && (
              <ul className="fi-temas" aria-label="Temas del foro">
                {temas.map((t) => (
                  <li key={t.slug}>
                    <Link href={`/foro/${t.slug}`}>{t.nombre}</Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <Image src="/cuaderno/burbujas-pegatina.webp" alt="" width={360} height={339} className="fi-pegatina" draggable={false} />
        </div>

        <Link href={`/foro/${ultimo.id}-${ultimo.slug}`} className="fi-ultimo">
          <span className="fi-ultimo-quien">
            <span className="fi-ultimo-rotulo">Lo último en el foro</span>
            <Firma autor={ultimo.autor} fecha={ultimo.fecha} compacta />
          </span>
          <span className="fi-ultimo-texto">
            <strong>{ultimo.titulo}</strong>
            {ultimo.extracto && <span className="fi-ultimo-extracto">{ultimo.extracto}</span>}
          </span>
          <span className="fi-ultimo-datos">
            <span className="fi-ultimo-tema">{ultimo.categoria.nombre}</span>
            {/* Sin respuestas, una invitación en vez de un «0». */}
            <span>
              {ultimo.resuelto
                ? "Resuelta"
                : ultimo.respuestas === 0
                  ? "Sé el primero en responder"
                  : `${ultimo.respuestas} ${ultimo.respuestas === 1 ? "respuesta" : "respuestas"}`}
            </span>
            {/* Solo en el ordenador. Va pintado: la tarjeta entera es el enlace. */}
            <span className="fi-ultimo-leer" aria-hidden="true">Leer el post</span>
          </span>
        </Link>
      </div>
    </section>
  );
}
