import Link from "next/link";
import { Lock } from "lucide-react";
import DisclaimerRiesgo from "@/components/DisclaimerRiesgo";
import Firma from "@/components/foro/Firma";
import GaleriaForo from "@/components/foro/GaleriaForo";
import MarcoForo from "@/components/foro/MarcoForo";
import TextoForo from "@/components/foro/TextoForo";
import { colorDe } from "@/components/foro/categorias";
import AccionesMensaje from "@/components/foro/participar/AccionesMensaje";
import ContextoHilo from "@/components/foro/participar/ContextoHilo";
import Etiquetas from "@/components/foro/participar/Etiquetas";
import MeGusta from "@/components/foro/participar/MeGusta";
import Responder from "@/components/foro/participar/Responder";
import SeguirHilo from "@/components/foro/participar/SeguirHilo";
import type { HiloForo, HiloSugerido, MensajeForo } from "@/lib/foro/tipos";
import "@/app/foro/hilo.css";

/**
 * Un hilo: la pregunta, sus imágenes, sus etiquetas y sus respuestas con sus
 * réplicas. Es la página que lee todo el mundo y la que indexa Google, así
 * que el HTML es igual para todos: nada de aquí depende de quién mira.
 *
 * Los botones (me gusta, etiquetas, responder, reportar…) son componentes de
 * cliente que piden APARTE lo personal de quien mira (`ContextoHilo`). Sin
 * JavaScript, o para Google, la página se lee entera igual.
 *
 * De arriba abajo: la pregunta en grande, el bloque para responder y las
 * respuestas separadas por una línea. La elegida va la primera, en verde. Al
 * acabar, en su propia hoja, otras preguntas para seguir leyendo.
 */

const marcas = (m: { editado: boolean; editadoPorModeracion: boolean }) =>
  m.editadoPorModeracion ? "Editado por moderación" : m.editado ? "Editado" : null;

function Respuesta({ r, cerrado, menciones }: { r: MensajeForo; cerrado: boolean; menciones: string[] }) {
  const marca = marcas(r);
  return (
    <li className={`fh-resp${r.esGanadora ? " is-ganadora" : ""}`} id={`r-${r.id}`}>
      {r.esGanadora && <p className="fh-elegida">Respuesta elegida por quien preguntó</p>}
      <header className="fh-mensaje-cab">
        <Firma autor={r.autor} fecha={r.fecha} />
        {marca && <span className="fh-editado">{marca}</span>}
      </header>
      <TextoForo texto={r.texto} menciones={menciones} />
      <GaleriaForo imagenes={r.imagenes} de={`la respuesta de ${r.autor?.alias ?? "un usuario"}`} />
      <div className="fh-pie">
        <MeGusta respuestaId={r.id} inicial={r.meGusta} />
        <AccionesMensaje respuestaId={r.id} esRespuesta esGanadora={r.esGanadora} hiloCerrado={cerrado} texto={r.texto} fecha={r.fecha} />
      </div>

      {r.replicas.length > 0 && (
        <ol className="fh-replicas">
          {r.replicas.map((x) => {
            const marcaReplica = marcas(x);
            return (
              <li key={x.id} className="fh-replica" id={`r-${x.id}`}>
                <header className="fh-mensaje-cab">
                  <Firma autor={x.autor} fecha={x.fecha} compacta />
                  {marcaReplica && <span className="fh-editado">{marcaReplica}</span>}
                </header>
                {x.citado && <p className="fh-cita">En respuesta a <b>{x.citado}</b></p>}
                <TextoForo texto={x.texto} menciones={menciones} />
                <GaleriaForo imagenes={x.imagenes} de={`la réplica de ${x.autor?.alias ?? "un usuario"}`} pequenas />
                <div className="fh-pie">
                  <MeGusta respuestaId={x.id} inicial={x.meGusta} />
                  <AccionesMensaje respuestaId={x.id} hiloCerrado={cerrado} texto={x.texto} fecha={x.fecha} />
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </li>
  );
}

export default function HiloCompleto({
  hilo,
  orden,
  conSesion,
  aviso,
  relacionadas,
}: {
  hilo: HiloForo;
  orden: "relevancia" | "recientes";
  conSesion: boolean;
  aviso: string | null;
  /** Preguntas parecidas o del mismo tema, para seguir leyendo. */
  relacionadas: HiloSugerido[];
}) {
  const url = `/foro/${hilo.id}-${hilo.slug}`;
  const marca = marcas(hilo);
  const resuelto = hilo.respuestas.some((r) => r.esGanadora);
  // Quienes escriben en el hilo (sus firmas ya son públicas): lo que se
  // sugiere al teclear «@» en una respuesta.
  const participantes = Array.from(
    new Set(
      [hilo.autor, ...hilo.respuestas.flatMap((r) => [r.autor, ...r.replicas.map((x) => x.autor)])]
        .map((a) => a?.alias)
        .filter((a): a is string => typeof a === "string" && a !== ""),
    ),
  );

  return (
    <MarcoForo conSesion={conSesion} tema={hilo.categoria.slug} hoja={false}>
      <div className="fo-hoja">
      <ContextoHilo preguntaId={hilo.id} conSesion={conSesion} participantes={participantes}>
        <article className="fh-pregunta">
          <header>
            <nav className="fo-migas" aria-label="Estás en">
              <Link href="/foro">Foro</Link>
              <span aria-hidden="true">/</span>
              <Link href={`/foro/${hilo.categoria.slug}`} className="fo-cat" style={colorDe(hilo.categoria.slug)}>{hilo.categoria.nombre}</Link>
              {hilo.fijado && <span className="fo-sello">Fijada</span>}
              {resuelto && <span className="fo-sello fo-sello--resuelto">Resuelta</span>}
              {hilo.cerrado && !resuelto && <span className="fo-sello">Cerrada</span>}
            </nav>
            <h1 className="fo-titulo fh-titulo">{hilo.titulo}</h1>
            <div className="fh-quien">
              <Firma autor={hilo.autor} fecha={hilo.fecha} />
              {marca && <span className="fh-editado">{marca}</span>}
              {/* Seguir el hilo: lo pide aparte quien mira. */}
              <SeguirHilo />
            </div>
          </header>

          {aviso && <p className="fo-aviso" role="status">{aviso}</p>}

          <TextoForo texto={hilo.texto} menciones={hilo.menciones} className="fh-texto-pregunta" />
          <GaleriaForo imagenes={hilo.imagenes} de={`la pregunta «${hilo.titulo}»`} />

          <footer className="fh-pregunta-pie">
            <Etiquetas inicial={{ interesante: hilo.etiquetas.interesante, gracias: hilo.etiquetas.gracias, yo_tambien: hilo.etiquetas.yoTambien }} />
            <AccionesMensaje hiloCerrado={hilo.cerrado} texto={hilo.texto} titulo={hilo.titulo} fecha={hilo.fecha} />
          </footer>
        </article>

        {/* ── Responder ── Siempre justo al acabar la pregunta, antes de las
            respuestas, con las normas al lado. */}
        {hilo.cerrado ? (
          <p className={`fh-cerrado${resuelto ? " is-resuelto" : ""}`}>
            {!resuelto && <Lock size={20} strokeWidth={2.4} aria-hidden="true" />}
            {resuelto
              ? "Resuelto: este hilo ya tiene respuesta y no admite más."
              : "Este hilo está cerrado y no admite más respuestas."}
          </p>
        ) : (
          <section className="fh-responder" id="responder" aria-labelledby="fh-responder-titulo">
            <div className="fh-responder-form">
              <h2 id="fh-responder-titulo" className="fo-seccion-titulo">{hilo.totalRespuestas === 0 ? "Sé el primero en responder" : "Tu respuesta"}</h2>
              <Responder />
            </div>
            <div className="fh-antes">
              <h3>Antes de responder</h3>
              <ul>
                <li>Responde a lo que se pregunta, con tus palabras.</li>
                <li>Nada de contactar por privado ni de enlaces de referido.</li>
                <li>Nunca pidas ni publiques una frase semilla.</li>
              </ul>
              <Link href="/foro/normas" className="fo-enlace">Normas del foro</Link>
            </div>
          </section>
        )}

        {/* ── Las respuestas ── Sin ninguna, el bloque de arriba ya invita a
            ser el primero: no se repite. */}
        {hilo.respuestas.length > 0 && (
          <section className="fh-respuestas" aria-labelledby="fh-respuestas-titulo">
            <div className="fo-seccion-cab">
              <h2 id="fh-respuestas-titulo" className="fo-seccion-titulo">
                {hilo.totalRespuestas} {hilo.totalRespuestas === 1 ? "respuesta" : "respuestas"}
              </h2>
              {hilo.totalRespuestas > 1 && (
                <nav className="fh-orden" aria-label="Orden de las respuestas">
                  <Link href={url} aria-current={orden === "relevancia" ? "true" : undefined}>Más valoradas</Link>
                  <Link href={`${url}?orden=recientes`} aria-current={orden === "recientes" ? "true" : undefined} rel="nofollow">Más recientes</Link>
                </nav>
              )}
            </div>
            <ol className="fh-lista">
              {hilo.respuestas.map((r) => <Respuesta key={r.id} r={r} cerrado={hilo.cerrado} menciones={hilo.menciones} />)}
            </ol>
          </section>
        )}

        <p className="fh-opiniones">
          Las preguntas y respuestas de este foro son opiniones de sus autores, no de AdelinBTC Academy, y no son
          asesoramiento financiero, fiscal ni legal.
        </p>
        <DisclaimerRiesgo variante="general" />
      </ContextoHilo>
      </div>

      {relacionadas.length > 0 && (
        <section className="fo-hoja fh-mas" aria-labelledby="fh-mas-titulo">
          <div className="fo-seccion-cab">
            <h2 id="fh-mas-titulo" className="fo-seccion-titulo">Sigue leyendo</h2>
            <Link href={`/foro/${hilo.categoria.slug}`} className="fo-enlace">Todas las de {hilo.categoria.nombre}</Link>
          </div>
          <ul>
            {relacionadas.map((r) => (
              <li key={r.id}>
                <Link href={`/foro/${r.id}-${r.slug}`}>
                  <b>{r.titulo}</b>
                  <span>
                    {r.categoria.nombre} · {r.respuestas} {r.respuestas === 1 ? "respuesta" : "respuestas"}
                    {r.resuelto && <span className="fo-sello fo-sello--resuelto">Resuelta</span>}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </MarcoForo>
  );
}
