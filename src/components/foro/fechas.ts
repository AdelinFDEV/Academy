/**
 * Las fechas del foro, siempre en hora de Madrid (el público es español) y
 * escritas con `Intl`, que da el mismo texto en el servidor y en el navegador.
 */
const CORTA = new Intl.DateTimeFormat("es-ES", { day: "numeric", month: "short", year: "numeric", timeZone: "Europe/Madrid" });
const LARGA = new Intl.DateTimeFormat("es-ES", {
  day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "Europe/Madrid",
});

/** «12 nov 2026». */
export const fechaCorta = (iso: string) => CORTA.format(new Date(iso));
/** «12 de noviembre de 2026, 18:30», para el atributo `title`. */
export const fechaLarga = (iso: string) => LARGA.format(new Date(iso));

/**
 * Hace cuánto, en corto, para la última actividad de una pregunta: «hace 5
 * min», «hace 2 h», «ayer», «hace 3 días» y, pasada una semana, la fecha. Lee
 * el reloj: solo en lo que se pinta en el servidor.
 */
export function haceCuanto(iso: string): string {
  const ms = Date.now() - new Date(iso).getTime();
  if (!Number.isFinite(ms)) return "";
  const min = Math.floor(ms / 60_000);
  if (min < 60) return min <= 1 ? "ahora mismo" : `hace ${min} min`;
  const horas = Math.floor(min / 60);
  if (horas < 24) return `hace ${horas} h`;
  const dias = Math.floor(horas / 24);
  if (dias < 7) return dias === 1 ? "ayer" : `hace ${dias} días`;
  return fechaCorta(iso);
}
