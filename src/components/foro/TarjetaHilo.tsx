import Link from "next/link";
import AvatarUsuario from "@/components/AvatarUsuario";
import { colorDe } from "@/components/foro/categorias";
import { fechaLarga, haceCuanto } from "@/components/foro/fechas";
import type { HiloEnListado } from "@/lib/foro/tipos";

/**
 * Una pregunta en una lista, en una fila: quién pregunta, el título y cómo
 * empieza; y a la derecha sus datos en columnas: cuánta gente tiene la misma
 * duda, cuántas respuestas lleva (en verde si está resuelta) y cuándo se
 * movió por última vez y por quién. Toda la fila lleva al post.
 *
 * La usan el listado del foro y el buscador, que además marca en el título lo
 * que coincide con lo buscado (`tituloMarcado`). Los estilos, en `listado.css`
 * (`.fl-hilo`).
 */
export default function TarjetaHilo({ h }: { h: HiloEnListado }) {
  const url = `/foro/${h.id}-${h.slug}`;
  return (
    <li>
      <article className="fl-hilo">
        <AvatarUsuario
          avatar={h.autor?.avatar}
          inicial={h.autor ? h.autor.alias.slice(0, 1).toUpperCase() : "?"}
          className="fo-foto fl-foto"
        />
        <div>
          <h3 className="fl-titulo">
            <Link href={url}>
              {h.tituloMarcado
                ? h.tituloMarcado.map((t, i) => (t.marca ? <mark key={i} className="fl-marca">{t.texto}</mark> : t.texto))
                : h.titulo}
            </Link>
          </h3>
          {h.extracto && <p className="fl-extracto">{h.extracto}</p>}
          <div className="fl-pie">
            <Link href={`/foro/${h.categoria.slug}`} className="fo-cat" style={colorDe(h.categoria.slug)}>{h.categoria.nombre}</Link>
            {h.fijado && <span className="fo-sello fo-sello--fijado">Fijada</span>}
            {h.resuelto && <span className="fo-sello fo-sello--resuelto">Resuelta</span>}
            <b title={`Preguntó el ${fechaLarga(h.fecha)}`}>{h.autor ? h.autor.alias : "Usuario eliminado"}</b>
            {/* Decoración: el enlace es el título, que cubre toda la fila. */}
            <span className="fl-leer" aria-hidden="true">Leer el post</span>
          </div>
        </div>

        <div className="fl-datos">
          <p className={`fl-dato${h.yoTambien === 0 ? " is-cero" : ""}`}>
            <b>{h.yoTambien}</b>
            <span>misma duda</span>
          </p>
          <p className={`fl-dato fl-dato--resp${h.resuelto ? " is-resuelto" : h.respuestas === 0 ? " is-cero" : ""}`}>
            <b>{h.respuestas}</b>
            <span>{h.respuestas === 1 ? "respuesta" : "respuestas"}</span>
          </p>
          <p className="fl-actividad">
            <time dateTime={h.ultimaActividad} title={fechaLarga(h.ultimaActividad)}>{haceCuanto(h.ultimaActividad)}</time>
            <span title={h.ultimoEnResponder ? `Última respuesta de ${h.ultimoEnResponder}` : undefined}>
              {h.respuestas === 0 ? "sin respuestas" : h.ultimoEnResponder ? `por ${h.ultimoEnResponder}` : "última respuesta"}
            </span>
          </p>
        </div>
      </article>
    </li>
  );
}
