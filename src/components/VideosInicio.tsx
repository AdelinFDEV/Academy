import Tecla from "@/components/cuaderno/Tecla";
import { YOUTUBE_URL } from "@/lib/contacto";
import type { YouTubeVideo } from "@/lib/youtube";
import "./videos-inicio.css";

/**
 * Los vídeos del canal en la portada (24-12-2026, rama rediseno-conversion; boceto «La lista», elegido
 * por el admin entre cuatro). El último en grande y los cuatro anteriores al
 * lado, todos con la misma lectura que los cursos: tema, gancho, línea y datos.
 *
 * Todo son enlaces a YouTube: no se incrusta ningún reproductor, así que no se
 * carga nada de Google con cookies hasta que el visitante pulsa.
 */

const DIA = 24 * 60 * 60 * 1000;

/** «hoy», «hace 3 días», «hace 2 semanas»… o la fecha, si ya es antiguo. */
function hace(iso: string): string {
  const t = Date.parse(iso);
  if (!Number.isFinite(t)) return "";
  const dias = Math.floor((Date.now() - t) / DIA);
  if (dias <= 0) return "Hoy";
  if (dias === 1) return "Ayer";
  if (dias < 7) return `Hace ${dias} días`;
  if (dias < 28) return dias < 14 ? "Hace 1 semana" : `Hace ${Math.floor(dias / 7)} semanas`;
  return new Date(t).toLocaleDateString("es-ES", { day: "numeric", month: "short", year: "numeric", timeZone: "Europe/Bucharest" });
}

/**
 * El título de YouTube en dos niveles: el tema, a lo grande, y el gancho
 * debajo, más pequeño. Sin la coletilla del final («… | GUÍA 2027»).
 *
 *   «Qué es Solana: ahora 85 veces más RÁPIDA» → Qué es Solana · Ahora 85…
 *   «Qué es Zcash pero bien explicado»         → Qué es Zcash · Pero bien…
 *   «¿Cobrar sin trabajar? La renta…»          → ¿Cobrar sin trabajar? · La renta…
 *
 * Las palabras son siempre las del título: solo se parte. Si no hay por dónde,
 * va entero como tema.
 */
function partir(titulo: string): { tema: string; gancho: string | null } {
  const limpio = titulo.split("|")[0].trim() || titulo;
  const m =
    limpio.match(/^([^:]{6,40}):\s+(.{6,})$/) ??
    limpio.match(/^([^?]{6,40}\?),?\s+(.{6,})$/) ??
    limpio.match(/^(qué es \S+)\s+(.{6,})$/i);
  if (!m) return { tema: limpio, gancho: null };
  return { tema: m[1], gancho: m[2].charAt(0).toUpperCase() + m[2].slice(1) };
}

function Texto({ video, ultimo = false }: { video: YouTubeVideo; ultimo?: boolean }) {
  const { tema, gancho } = partir(video.title);
  const cuando = hace(video.publishedAt);
  // Un tema corto («Qué es Solana») cabe en una línea a lo más grande.
  const forma = !gancho ? "vi-entero" : tema.length <= 18 ? "vi-corto" : undefined;
  return (
    <span className="vi-texto">
      <strong className={forma}>{tema}</strong>
      {gancho && <span className="vi-gancho">{gancho}</span>}
      <span className="vi-datos">
        <span>{ultimo ? `Último vídeo · ${cuando.toLowerCase()}` : cuando}</span>
        <span><b>{Math.round(video.segundos / 60)}</b> min</span>
      </span>
    </span>
  );
}

export default function VideosInicio({ videos, portada }: { videos: YouTubeVideo[]; portada: string }) {
  const [ultimo, ...resto] = videos;

  return (
    <section className="vi" aria-labelledby="vi-titulo">
      <div className="vi-inner">
        <header className="vi-cabecera">
          <h2 id="vi-titulo" className="vi-titulo">
            ¿Prefieres verlo? <span className="vi-titulo-color">Está en el canal.</span>
          </h2>
          <Tecla href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer" color="coral" className="vi-tecla">
            Ir a YouTube
          </Tecla>
        </header>

        <div className={`vi-rejilla${resto.length === 0 ? " vi-rejilla--uno" : ""}`}>
          <a href={ultimo.url} target="_blank" rel="noopener noreferrer" className="vi-video vi-grande">
            <span className="vi-marco">
              {/* eslint-disable-next-line @next/next/no-img-element -- miniatura de YouTube, ya servida a su tamaño */}
              <img src={portada} alt="" loading="lazy" />
            </span>
            <Texto video={ultimo} ultimo />
          </a>

          {resto.length > 0 && (
            <ul className="vi-lista">
              {resto.map((v) => (
                <li key={v.id}>
                  <a href={v.url} target="_blank" rel="noopener noreferrer" className="vi-video vi-fila">
                    <span className="vi-marco">
                      {/* eslint-disable-next-line @next/next/no-img-element -- miniatura de YouTube */}
                      <img src={v.thumbnail} alt="" loading="lazy" />
                    </span>
                    <Texto video={v} />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
