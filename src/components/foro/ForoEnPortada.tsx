import ForoInicio from "@/components/foro/ForoInicio";
import { temasDelForo, ultimosHilos } from "@/lib/foro/datos/hilos";
import { foroALaVista } from "@/lib/foro/permisos";

/**
 * El foro en la portada de la web (`ForoInicio`): la última pregunta y los
 * temas. Es contenido público, el mismo para todos.
 *
 * Solo sale para quien puede entrar al foro —todos cuando esté abierto, solo
 * el admin mientras está cerrado— y solo si hay algo que enseñar. Si la
 * lectura falla, el bloque no sale y la portada sigue entera.
 */
export default async function ForoEnPortada({ conSesion }: { conSesion: boolean }) {
  if (!(await foroALaVista(conSesion))) return null;
  const [hilos, temas] = await Promise.all([ultimosHilos(1).catch(() => []), temasDelForo().catch(() => [])]);
  return hilos.length === 0 ? null : <ForoInicio ultimo={hilos[0]} temas={temas} />;
}
