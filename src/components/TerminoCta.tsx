import { Bookmark, Calculator, Trophy } from "lucide-react";
import CtaRegistro from "@/components/pub/CtaRegistro";

/**
 * La llamada a crear la cuenta gratuita, al final de cada ficha del
 * diccionario. Diseño de las páginas públicas (25-12-2026, ESTILO-PUBLICO.md):
 * una franja en tinta con el registro a un lado y, al otro, lo que da la
 * cuenta. Es la misma llamada que cierra el listado de /glosario.
 *
 * ── Dónde va, y por qué no más arriba ──────────────────────────────────────
 *
 * Después del texto y de las preguntas, nunca encima. Quien llega desde Google
 * buscando qué significa una palabra tiene que ver la respuesta antes que una
 * oferta; si lo primero es un banner, se vuelve al buscador y eso Google lo
 * mide. Arriba, en el hero, solo hay una línea que dice que se puede guardar.
 *
 * ── Por qué la cuenta, y no Premium ────────────────────────────────────────
 *
 * El diccionario es gratis, y en lo gratuito se pide la cuenta gratis. Tiene
 * además un gancho que está en esta misma página: **guardar el término** solo
 * funciona con sesión. Quien se registra aquí vuelve a esta ficha (`ruta`).
 *
 * ── Y a quien ya tiene cuenta, NADA ────────────────────────────────────────
 *
 * Ya convirtió: cualquier bloque ahí solo compite con lo que ha venido a leer.
 * Lo único que sí le sirve —guardar el término— es un botón junto al título:
 * ver `GuardarTermino`. El vídeo del canal vive al final, en `TerminoVideo`.
 *
 * Los estilos, en la hoja de la ficha (`.tcta`).
 */
export default function TerminoCta({
  termino,
  ruta,
  logueado,
}: {
  termino: string;
  /** La ruta de la ficha (`/glosario/altcoin`): a ella se vuelve tras el registro. */
  ruta: string;
  logueado: boolean;
}) {
  if (logueado) return null;

  return (
    <section className="pb-franja pb-franja--tinta" aria-labelledby="tcta-titulo">
      <div className="pb-in">
        <div className="tcta">
          <div>
            <h2 id="tcta-titulo" className="pb-h2">
              Guarda este término <span className="pb-color">en tu panel</span>
            </h2>
            <p className="pb-lead">
              «{termino}» y el resto del diccionario se leen sin registrarte. Con una cuenta gratis, los términos que
              marques te esperan en tu panel para repasarlos.
            </p>
            <CtaRegistro next={ruta} />
          </div>

          {/* Lo que da la cuenta gratuita, comprobado en el código: guardar
              términos (/api/terms), el quiz de las guías (GuideQuizCuenta) y la
              calculadora sin el tope de quien no ha entrado (CalculadoraClient). */}
          <div className="pb-tarjeta tcta-ventajas">
            <h3 className="pb-h3">Con tu cuenta gratis</h3>
            <ul>
              <li>
                <Bookmark size={22} strokeWidth={2.2} aria-hidden="true" />
                <b>Tus términos, guardados</b>
                <span>Los que marques te esperan en tu panel.</span>
              </li>
              <li>
                <Trophy size={22} strokeWidth={2.2} aria-hidden="true" />
                <b>El quiz de cada guía</b>
                <span>Guarda tu resultado y te da el logro de la guía.</span>
              </li>
              <li>
                <Calculator size={22} strokeWidth={2.2} aria-hidden="true" />
                <b>La calculadora, sin límite</b>
                <span>Todos los cálculos que quieras.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
