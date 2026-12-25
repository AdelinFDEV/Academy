import VideosInicio from "@/components/VideosInicio";
import { getLatestVideos, miniaturaGrande } from "@/lib/youtube";

// Server Component async: se resuelve dentro de un <Suspense> en la home para
// que las llamadas a youtube.com (lentas y fuera de nuestro control) no
// bloqueen el resto de la página.
export default async function YouTubeLatestSection() {
  const videos = await getLatestVideos(5);
  if (videos.length === 0) return null;
  return <VideosInicio videos={videos} portada={await miniaturaGrande(videos[0].id)} />;
}
