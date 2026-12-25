import Link from "next/link";
import MarcoForo from "@/components/foro/MarcoForo";
import { fechaCorta } from "@/components/foro/fechas";
import { DejarDeSeguir, MarcarLeidos, PreferenciaRanking } from "@/components/foro/participar/AccionesMias";
import { LOGROS_FORO, NIVELES } from "@/lib/foro/limites";
import { fraseDeAviso as fraseDe, type LoMio } from "@/lib/foro/tipos";
import "@/app/foro/mio.css";

/**
 * Lo del usuario en el foro: su nivel y sus puntos, sus avisos y sus mensajes
 * con su estado. Es personal: la página que lo pinta pide sesión y nunca se
 * cachea ni se indexa.
 */

const NOMBRE_CLASE = { pregunta: "Pregunta", respuesta: "Respuesta", replica: "Réplica" } as const;
const NOMBRE_SANCION: Record<string, string> = { suspension: "Suspensión del foro", expulsion: "Expulsión del foro" };

export default function VistaMio({ mio }: { mio: LoMio }) {
  const logros = LOGROS_FORO.filter((l) => mio.logros.includes(l.id));
  // Cuánto falta para el siguiente nivel: la barra bajo el nivel actual.
  const escala = [...NIVELES].reverse();
  const siguiente = escala.find((n) => n.desde > mio.puntos);
  const actual = [...escala].reverse().find((n) => n.desde <= mio.puntos) ?? escala[0];
  const avance = siguiente ? Math.round(((mio.puntos - actual.desde) / (siguiente.desde - actual.desde)) * 100) : 100;

  return (
    <MarcoForo conSesion sitio="mio">
      <h1 className="fo-titulo">
        {mio.alias ? <>Hola, <span className="fo-color">{mio.alias}</span></> : "Tu sitio en el foro"}
      </h1>
      {!mio.alias && (
        <p className="fo-entradilla">
          Todavía no tienes alias. <Link href="/dashboard/perfil">Elígelo en tu perfil</Link> para poder participar.
        </p>
      )}

      {mio.sanciones.map((s, i) => (
        <p key={i} className="fo-aviso fo-aviso--mal" role="status">
          <b>{NOMBRE_SANCION[s.tipo] ?? "Sanción"}</b>
          {s.hasta && <> hasta el {fechaCorta(s.hasta)}</>}. Motivo: {s.motivo}
        </p>
      ))}

      {/* ── Reputación ── */}
      <section className="fm-reputacion" aria-label="Tu reputación">
        <div className="fm-nivel">
          <span>Tu nivel</span>
          <b>{mio.nivel}</b>
          <div className="fm-barra" role="img" aria-label={siguiente ? `${mio.puntos} de ${siguiente.desde} puntos para ${siguiente.nombre}` : "Nivel máximo"}>
            <i style={{ width: `${Math.max(4, avance)}%` }} />
          </div>
          <small>
            {siguiente ? `${siguiente.desde - mio.puntos} puntos para ${siguiente.nombre}` : "Has llegado al nivel más alto"}
          </small>
        </div>

        <dl className="fm-cifras">
          <div><dt>Puntos</dt><dd>{mio.puntos}</dd></div>
          <div><dt>Este mes</dt><dd>{mio.puntosDelMes}</dd></div>
          <div><dt>Elegidas</dt><dd>{mio.ganadoras}</dd></div>
          <div><dt>Gracias</dt><dd>{mio.gracias}</dd></div>
        </dl>
      </section>

      {logros.length > 0 && (
        <ul className="fm-logros" aria-label="Logros del foro">
          {logros.map((l) => (
            <li key={l.id} title={l.ayuda}>{l.nombre}</li>
          ))}
        </ul>
      )}
      <PreferenciaRanking fuera={mio.fueraDelRanking} />

      <div className="fm-rejilla">
        {/* ── Avisos ── */}
        <section aria-labelledby="fm-avisos">
          <div className="fo-seccion-cab">
            <h2 id="fm-avisos" className="fo-seccion-titulo">Avisos</h2>
            {mio.sinLeer > 0 && <span className="fm-sin-leer">{mio.sinLeer} sin leer</span>}
            <MarcarLeidos hay={mio.sinLeer > 0} />
          </div>

          {mio.avisos.length === 0 ? (
            <div className="fo-vacio">
              <b>No tienes avisos</b>
              <p>Aquí verás quién te responde y quién valora lo tuyo.</p>
            </div>
          ) : (
            <ul className="fm-lista">
              {mio.avisos.map((a) => (
                <li key={a.id} className={`fm-aviso${a.leido ? "" : " es-nuevo"}`}>
                  <div className="fm-aviso-texto">
                    <span className="fm-linea">
                      {a.hilo ? (
                        <Link href={`/foro/${a.hilo.id}-${a.hilo.slug}${a.respuestaId ? `#r-${a.respuestaId}` : ""}`}>{fraseDe(a)}</Link>
                      ) : (
                        fraseDe(a)
                      )}
                      <time dateTime={a.fecha}>{fechaCorta(a.fecha)}</time>
                    </span>
                    {a.hilo && <small>«{a.hilo.titulo}»</small>}
                    {a.motivo && <small className="fm-motivo">Motivo: {a.motivo}</small>}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* ── Mensajes ── */}
        <section aria-labelledby="fm-mensajes">
          <div className="fo-seccion-cab">
            <h2 id="fm-mensajes" className="fo-seccion-titulo">Tus mensajes</h2>
          </div>

          {mio.mensajes.length === 0 ? (
            <div className="fo-vacio">
              <b>Todavía no has publicado nada</b>
              <p><Link href="/foro/preguntar">Haz tu primera pregunta</Link> o responde a alguien.</p>
            </div>
          ) : (
            <ul className="fm-lista">
              {mio.mensajes.map((m) => (
                <li key={m.respuestaId ?? `p-${m.preguntaId}`} className={`fm-aviso${m.estado === "oculta" ? " es-oculto" : ""}`}>
                  <div className="fm-aviso-texto">
                    <span className="fm-linea">
                      <span>
                        <span className="fm-clase">{NOMBRE_CLASE[m.clase]}</span>{" "}
                        {m.estado === "publicada" ? (
                          <Link href={`/foro/${m.preguntaId}-${m.slug}${m.respuestaId ? `#r-${m.respuestaId}` : ""}`}>{m.titulo}</Link>
                        ) : (
                          m.titulo
                        )}
                      </span>
                      <time dateTime={m.fecha}>{fechaCorta(m.fecha)}</time>
                    </span>
                    <small>{m.extracto}</small>
                    {m.estado === "oculta" && (
                      <small className="fm-motivo">Oculto{m.motivo ? `: ${m.motivo}` : " por moderación"}</small>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      {/* ── Hilos que sigue (23-11-2026): le avisan de cada respuesta nueva ── */}
      <section className="fm-seguidos" aria-labelledby="fm-seguidos">
        <div className="fo-seccion-cab">
          <h2 id="fm-seguidos" className="fo-seccion-titulo">Hilos que sigues</h2>
          {mio.seguidos.length > 0 && <span className="fo-seccion-nota">{mio.seguidos.length}</span>}
        </div>

        {mio.seguidos.length === 0 ? (
          <div className="fo-vacio">
            <b>No sigues ningún hilo</b>
            <p>Pulsa «Seguir hilo» en una pregunta que te interese y te avisamos de cada respuesta nueva.</p>
          </div>
        ) : (
          <ul className="fm-lista">
            {mio.seguidos.map((h) => (
              <li key={h.id} className="fm-aviso">
                <div className="fm-aviso-texto">
                  <span className="fm-linea">
                    <Link href={`/foro/${h.id}-${h.slug}`}>{h.titulo}</Link>
                  </span>
                  <small>
                    {h.categoria.nombre} · {h.resuelto ? "resuelta" : h.respuestas === 0 ? "sin respuestas" : h.respuestas === 1 ? "1 respuesta" : `${h.respuestas} respuestas`}
                  </small>
                </div>
                <DejarDeSeguir pregunta={h.id} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </MarcoForo>
  );
}
