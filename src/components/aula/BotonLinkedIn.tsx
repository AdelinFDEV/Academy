import Tecla from "@/components/cuaderno/Tecla";
import { SITE_URL } from "@/lib/site";

/**
 * «Añadir a LinkedIn»: abre el formulario de LinkedIn para añadir el
 * certificado al perfil, ya relleno con el curso, quién lo emite, cuándo y la
 * dirección donde cualquiera lo comprueba (`/cursos/verificar/<codigo>`).
 *
 * Es solo un enlace: no carga ningún script de LinkedIn ni le manda nada hasta
 * que el alumno lo pulsa. La dirección es la que documenta LinkedIn para
 * emisores (addtoprofile.linkedin.com). En ella no viaja el nombre del alumno:
 * LinkedIn ya sabe quién es. `certId` es el código del certificado; si LinkedIn
 * dejara de leerlo, lo ignora y el resto sigue valiendo.
 */
export default function BotonLinkedIn({ curso, codigo, fecha }: { curso: string; codigo: string; fecha: string }) {
  // El mes y el año de emisión, en hora de España, sin releer la fecha como texto.
  const partes = new Intl.DateTimeFormat("es-ES", { year: "numeric", month: "numeric", timeZone: "Europe/Madrid" }).formatToParts(new Date(fecha));
  const de = (tipo: "year" | "month") => partes.find((p) => p.type === tipo)?.value ?? "";

  const url = new URL("https://www.linkedin.com/profile/add");
  url.search = new URLSearchParams({
    startTask: "CERTIFICATION_NAME",
    name: curso,
    organizationName: "AdelinBTC Academy",
    issueYear: de("year"),
    issueMonth: de("month"),
    certUrl: `${SITE_URL}/cursos/verificar/${codigo}`,
    certId: codigo,
  }).toString();

  return (
    <Tecla href={url.toString()} target="_blank" rel="noopener noreferrer" color="blanca">
      Añadir a LinkedIn
    </Tecla>
  );
}
