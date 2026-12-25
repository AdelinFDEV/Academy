import Link from "next/link";
import MarcoForo from "@/components/foro/MarcoForo";
import FormPregunta from "@/components/foro/participar/FormPregunta";
import Invitacion from "@/components/foro/participar/Invitacion";
import { LIMITES } from "@/lib/foro/limites";
import "@/app/foro/preguntar.css";

/**
 * Hacer una pregunta: el formulario a la izquierda y, a la derecha, lo que
 * hace que una pregunta reciba buenas respuestas y lo que nunca se publica.
 *
 * `motivo` es lo que le falta a quien mira para poder participar (`null` si
 * puede): lo decide el servidor, y con motivo sale la invitación en vez del
 * formulario.
 */
export default function VistaPreguntar({
  conSesion,
  aviso,
  motivo,
  categorias,
}: {
  conSesion: boolean;
  aviso: string | null;
  motivo: string | null;
  categorias: { slug: string; nombre: string }[];
}) {
  return (
    <MarcoForo conSesion={conSesion} sitio="preguntar">
      <h1 className="fo-titulo">Haz tu pregunta</h1>
      <p className="fo-entradilla">Escríbela con tus palabras y la comunidad te responde.</p>

      {aviso && <p className="fo-aviso" role="status">{aviso}</p>}

      <div className={`fq-rejilla${motivo === null ? "" : " is-invitacion"}`}>
        <div>
          {motivo === null ? (
            <>
              <FormPregunta categorias={categorias} />
              <p className="fq-normas">
                Al publicar aceptas las <Link href="/foro/normas">normas del foro</Link>.
              </p>
            </>
          ) : (
            <Invitacion motivo={motivo} />
          )}
        </div>

        <aside className="fq-lateral" aria-label="Consejos">
          <section className="fq-caja">
            <h2>Una buena pregunta</h2>
            <ol>
              <li><b>El título es la pregunta.</b> Entera, en una frase, como se la harías a alguien.</li>
              <li><b>Cuenta el contexto.</b> Qué has hecho, qué esperabas y qué ha pasado.</li>
              <li><b>Una duda por pregunta.</b> Si tienes dos, haz dos: así cada una encuentra su respuesta.</li>
              <li><b>Elige la respuesta que te sirva.</b> El hilo queda resuelto y ayuda al siguiente.</li>
            </ol>
          </section>

          <section className="fq-caja fq-caja--cuidado">
            <h2>Nunca publiques</h2>
            <ul>
              <li>Frases semilla ni claves privadas</li>
              <li>Teléfonos, correos ni datos personales</li>
              <li>Enlaces o códigos de referido</li>
            </ul>
            <p>Lo que publicas es público y se puede editar solo durante {LIMITES.minutosParaEditar} minutos.</p>
          </section>
        </aside>
      </div>
    </MarcoForo>
  );
}
