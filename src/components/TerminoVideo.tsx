import { getLatestVideos } from "@/lib/youtube";
import { YOUTUBE_URL } from "@/lib/contacto";
import Tecla from "@/components/cuaderno/Tecla";

/**
 * El último vídeo del canal, al final de cada ficha del diccionario. Diseño de
 * las páginas públicas (25-12-2026): una tarjeta blanca sobre la franja lila
 * de «por dónde seguir», con la miniatura a un lado y el texto al otro.
 *
 * ── Por qué al final y no arriba ───────────────────────────────────────────
 *
 * Estuvo unas horas metido en la banda de la cuenta, arriba, y ahí el vídeo
 * salía en 92 píxeles: como acompañante de otra oferta, no como una propuesta
 * propia. Al final funciona mejor: tiene su sitio y la miniatura se ve, y
 * quien ha llegado hasta el final de 1.400 palabras ya ha decidido que el
 * sitio le sirve. Ese es el instante para pedirle otro paso, no el primero.
 *
 * ── La miniatura ───────────────────────────────────────────────────────────
 *
 * Es la de 640 px (`sddefault`, que existe siempre): 4:3, con franjas negras
 * arriba y abajo en los vídeos modernos. Se recorta a 16:9 con
 * `object-fit: cover`, que se come exactamente esas franjas. Por eso el marco
 * lleva proporción fija: sin ella se verían las bandas.
 *
 * Todo son enlaces a YouTube: no se incrusta ningún reproductor, así que no se
 * carga nada de Google con cookies hasta que el visitante pulsa.
 *
 * ── Solo datos del vídeo ───────────────────────────────────────────────────
 *
 * El título (sin la coletilla del final, «… | GUÍA 2027», igual que en la
 * portada), la fecha y lo que dura. Hasta el 25-12-2026 llevaba debajo una
 * frase que describía el canal a mano («análisis, operativa…»): no salía de
 * ningún dato y no casaba con lo que se publica, así que se quitó.
 *
 * Si YouTube no responde, esto **no pinta nada** en vez de dejar un hueco roto.
 * Una ficha del diccionario existe para posicionar, y no puede depender de que
 * una API de terceros conteste.
 *
 * `tvid` va lo primero de la clase: `npm run check:seo` lo busca como una de
 * las marcas que cierran el texto de la ficha. Los estilos, en la hoja de la
 * ficha (`.tvid`).
 */
export default async function TerminoVideo() {
  const videos = await getLatestVideos(1).catch(() => []);
  const ultimo = videos[0];
  if (!ultimo) return null;

  const minutos = Math.round(ultimo.segundos / 60);
  const titulo = ultimo.title.split("|")[0].trim() || ultimo.title;
  // La fecha, en la hora del negocio: en UTC, un vídeo de madrugada sale con el día anterior.
  const dia = Date.parse(ultimo.publishedAt);
  const fecha = Number.isFinite(dia)
    ? new Date(dia).toLocaleDateString("es-ES", { day: "numeric", month: "short", year: "numeric", timeZone: "Europe/Bucharest" })
    : null;

  return (
    <section className="tvid" aria-labelledby="tvid-titulo">
      {/* La miniatura repite el enlace del título: fuera del orden del teclado
          y del lector de pantalla, que ya tienen el de al lado. */}
      <a href={ultimo.url} target="_blank" rel="noopener noreferrer" className="tvid-marco" tabIndex={-1} aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element -- miniatura de YouTube, ya servida a su tamaño */}
        <img src={`https://i.ytimg.com/vi/${ultimo.id}/sddefault.jpg`} alt="" loading="lazy" />
      </a>

      <div className="tvid-texto">
        {/* La fecha y la duración van juntas: si no caben al lado del rótulo,
            bajan las dos a la vez y no se queda «14 min» solo en una línea. */}
        <p className="tvid-datos">
          <span>Último vídeo del canal</span>
          {(fecha || minutos > 0) && (
            <span>
              {fecha}
              {fecha && minutos > 0 && " · "}
              {minutos > 0 && <><b>{minutos}</b> min</>}
            </span>
          )}
        </p>
        <h3 id="tvid-titulo" className="pb-h3">
          <a href={ultimo.url} target="_blank" rel="noopener noreferrer">{titulo}</a>
        </h3>
        <div className="tvid-botones">
          <Tecla href={ultimo.url} target="_blank" rel="noopener noreferrer" color="tinta">
            Ver el vídeo en YouTube
          </Tecla>
          <a href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer" className="pb-enlace">
            Suscribirme al canal
          </a>
        </div>
      </div>
    </section>
  );
}
