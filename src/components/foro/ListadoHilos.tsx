import Link from "next/link";
import AvatarUsuario from "@/components/AvatarUsuario";
import Boton from "@/components/foro/Boton";
import MarcoForo from "@/components/foro/MarcoForo";
import TarjetaHilo from "@/components/foro/TarjetaHilo";
import { FILTROS_FORO, type FiltroForo, type FilaRanking, type ListadoForo } from "@/lib/foro/tipos";
import "@/app/foro/listado.css";

/** Lo que se dice cuando un filtro no deja ninguna pregunta. */
const SIN_NINGUNA: Record<Exclude<FiltroForo, "recientes">, { titulo: string; texto: string }> = {
  "sin-responder": { titulo: "No hay preguntas sin responder", texto: "Todas tienen ya alguna respuesta." },
  resueltas: { titulo: "Todavía no hay preguntas resueltas", texto: "Una pregunta queda resuelta cuando quien la hizo elige la respuesta que le ha servido." },
  comunes: { titulo: "Nadie ha marcado «Yo también» todavía", texto: "Aquí salen las dudas que más gente comparte." },
};

/**
 * El listado de preguntas: la portada del foro (`/foro`) y la de cada tema
 * (`/foro/<tema>`). Es la misma pantalla con otro filtro.
 *
 * Como en los foros grandes: arriba se elige qué ver (recientes, sin
 * responder, resueltas o las más comunes), cada pregunta es una fila con sus
 * datos en columnas y, al lado, quién ayuda más este mes, cómo funciona y la
 * invitación a preguntar.
 *
 * Es igual para todo el mundo: aquí no hay nada que dependa de quién mira,
 * salvo la barra de arriba y el enlace a «Lo mío».
 */
export default function ListadoHilos({
  datos,
  conSesion,
  aviso,
  destacados,
}: {
  datos: ListadoForo;
  conSesion: boolean;
  /** El foro no está abierto del todo: se dice arriba (solo lo ve el admin o en solo lectura). */
  aviso: string | null;
  /** Los que más puntos llevan este mes. */
  destacados: FilaRanking[];
}) {
  const cat = datos.categoria;
  const base = cat ? `/foro/${cat.slug}` : "/foro";
  /** La URL de un filtro y una página: lo de siempre no lleva parámetros. */
  const url = (filtro: FiltroForo, pagina = 1) => {
    const q = new URLSearchParams();
    if (filtro !== "recientes") q.set("ver", filtro);
    if (pagina > 1) q.set("pagina", String(pagina));
    const cola = q.toString();
    return cola ? `${base}?${cola}` : base;
  };
  const vacio = datos.filtro === "recientes" ? null : SIN_NINGUNA[datos.filtro];

  return (
    <MarcoForo conSesion={conSesion} tema={cat?.slug} sitio={cat ? undefined : "todas"} hoja={false}>
      <header className="fl-cab">
        <h1 className="fo-titulo">{cat ? cat.nombre : <>Las dudas de cripto, <span className="fo-color">resueltas entre todos</span></>}</h1>
        <p className="fo-entradilla">
          {cat ? cat.descripcion : "Pregunta lo que no entiendes y ayuda con lo que sabes. Leer es libre; participar es parte de Premium."}
        </p>
      </header>

      {aviso && <p className="fo-aviso" role="status">{aviso}</p>}

      <div className="fl-rejilla">
        <section className="fo-hoja fl-panel" aria-labelledby="fl-preguntas">
          <h2 id="fl-preguntas" className="sr-only">{cat ? `Preguntas de ${cat.nombre}` : "Preguntas"}</h2>
          <div className="fl-barra">
            <ul className="fl-filtros" aria-label="Qué preguntas ver">
              {FILTROS_FORO.map((f) => (
                <li key={f.id}>
                  <Link href={url(f.id)} aria-current={datos.filtro === f.id ? "true" : undefined} rel={f.id === "recientes" ? undefined : "nofollow"}>
                    {f.nombre}
                  </Link>
                </li>
              ))}
            </ul>
            {datos.total > 0 && <span className="fl-total">{datos.total} {datos.total === 1 ? "pregunta" : "preguntas"}</span>}
          </div>

          {datos.hilos.length === 0 ? (
            <div className="fo-vacio">
              <b>{vacio ? vacio.titulo : cat ? "Todavía no hay preguntas aquí" : "El foro está por estrenar"}</b>
              <p>{vacio ? vacio.texto : "Sé la primera persona en preguntar."}</p>
              {vacio ? <Boton href={base} tono="linea">Ver todas las preguntas</Boton> : <Boton href="/foro/preguntar">Hacer la primera pregunta</Boton>}
            </div>
          ) : (
            <>
              {/* Los nombres de las columnas. Cada fila ya dice el suyo. */}
              <div className="fl-cols" aria-hidden="true">
                <span>Pregunta</span>
                <div className="fl-datos">
                  <span>Misma duda</span>
                  <span>Respuestas</span>
                  <span>Actividad</span>
                </div>
              </div>
              <ol className="fl-lista">
                {datos.hilos.map((h) => <TarjetaHilo key={h.id} h={h} />)}
              </ol>
            </>
          )}

          {datos.paginas > 1 && (
            <nav className="fl-paginas" aria-label="Páginas">
              {datos.pagina > 1 ? <Boton href={url(datos.filtro, datos.pagina - 1)} rel="prev" tono="linea">Anteriores</Boton> : <span aria-hidden="true" />}
              <span>Página {datos.pagina} de {datos.paginas}</span>
              {datos.pagina < datos.paginas ? <Boton href={url(datos.filtro, datos.pagina + 1)} rel="next" tono="linea">Siguientes</Boton> : <span aria-hidden="true" />}
            </nav>
          )}
        </section>

        <aside className="fl-lado" aria-label="Participar en el foro">
          <section className="fl-ayudan" aria-labelledby="fl-top">
            <h2 id="fl-top">Quién ayuda más este mes</h2>
            {destacados.length === 0 ? (
              <p>El mes acaba de empezar. Responde y aparece aquí.</p>
            ) : (
              <ol>
                {destacados.map((f) => (
                  <li key={f.posicion}>
                    <span className="fl-puesto">{f.posicion}</span>
                    <AvatarUsuario avatar={f.avatar} inicial={f.alias.slice(0, 1).toUpperCase()} className="fo-foto" />
                    <span className="fl-quien"><b>{f.alias}</b><small>{f.nivel}</small></span>
                    <span className="fl-puntos">{f.cifra} pts</span>
                  </li>
                ))}
              </ol>
            )}
            <Link href="/foro/ranking" className="fo-enlace">Ver el ranking</Link>
          </section>

          <section className="fl-como" aria-labelledby="fl-como">
            <h2 id="fl-como">Cómo funciona</h2>
            <ol>
              <li><b>Pregunta</b> con contexto: qué has hecho y qué esperabas.</li>
              <li><b>Responde</b> lo que sepas. Las mejores respuestas suben.</li>
              <li><b>Elige</b> la que te ha servido: el hilo queda resuelto.</li>
            </ol>
          </section>

          <section className="fl-duda" aria-labelledby="fl-duda">
            <h2 id="fl-duda">¿No está tu duda?</h2>
            <p>Escríbela con tus palabras y la comunidad te responde.</p>
            <Boton href="/foro/preguntar">Hacer una pregunta</Boton>
          </section>
        </aside>
      </div>
    </MarcoForo>
  );
}
