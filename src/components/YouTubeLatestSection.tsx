import VideosInicio from "@/components/VideosInicio";
import YouTubeLatest from "@/components/YouTubeLatest";
import { getLatestVideos, miniaturaGrande } from "@/lib/youtube";

// Server Component async: se resuelve dentro de un <Suspense> en la home para
// que las llamadas a youtube.com (lentas y fuera de nuestro control) no
// bloqueen el resto de la página.
export default async function YouTubeLatestSection({ conSesion }: { conSesion: boolean }) {
  const videos = await getLatestVideos(conSesion ? 3 : 5);
  if (videos.length === 0) return null;
  // Sin sesión, la versión nueva (videos-inicio.css).
  return conSesion
    ? <YouTubeLatest videos={videos} />
    : <VideosInicio videos={videos} portada={await miniaturaGrande(videos[0].id)} />;
}
