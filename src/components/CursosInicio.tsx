import { PREMIUM_PRICE_EUR, precioEur } from "@/lib/stripe";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Tecla from "@/components/cuaderno/Tecla";
import PaginasCursos from "@/components/PaginasCursos";
import type { CursoResumen } from "@/lib/cursos";
import { PEGATINA_CURSO } from "@/lib/cursosPegatinas";
import "./cursos-inicio.css";

/**
 * Los cursos en la portada (24-12-2026, rama rediseno-conversion; boceto «Los ocho a la vista»,
 * elegido por el admin entre cuatro). Todo el catálogo de un vistazo: una
 * tarjeta por curso, de su color sólido y con su pegatina, como las del hero.
 *
 * Los módulos, las lecciones y las horas de cada curso salen de la base de datos.
 */

/**
 * El mosaico (24-12-2026, pedido por el admin: «un grid de diferentes
 * espacios, más dinámico»): la forma va por puesto, no por curso. Suman las
 * doce casillas de tres filas de cuatro, sin huecos:
 *
 *   ancha ancha peque alta
 *   peque ancha ancha alta
 *   peque peque ancha ancha
 *
 * En la tableta van en dos columnas y también encajan (cursos-inicio.css). En
 * el móvil, en páginas de cuatro (PaginasCursos.tsx), con sus propias formas.
 */
const FORMAS = ["ancha", "peque", "alta", "peque", "ancha", "peque", "peque", "ancha"] as const;

/** En el móvil, cada página: una larga, dos cortas y otra larga. */
const FORMAS_MOVIL = ["larga", "corta", "corta", "larga"] as const;

/** Cuántos caben: una por forma. El resto está en /cursos, tras la tecla. */
const A_LA_VISTA = FORMAS.length;

/**
 * Las tarjetas, en su orden: el color y la frase de cada curso.
 *
 * · `color`: el del curso, en un tono oscuro con el que la letra blanca pasa
 *   de 4,5:1. Bitcoin y Fiscalidad tiran los dos a dorado, así que van
 *   separados y uno se lleva al naranja y otro al oliva.
 * · `gancho`: lo que sabrás hacer, sacado de «Lo que sabrás hacer al terminar»
 *   de su ficha (60 caracteres como mucho, y 35 en
 *   las pequeñas). Todas empiezan por un verbo y hablan de tú. Si
 *   cambia el temario, se repasa: no puede prometer lo que el curso no enseña.
 * · `corto`: el título en la tarjeta, si el completo no cabe en su forma.
 *
 * Un curso que no esté aquí sale detrás, con su color oscurecido por el CSS y
 * su subtítulo de la base de datos.
 */
const TARJETAS: Record<string, { color: string; gancho: string; corto?: string }> = {
  "seguridad-cripto": { color: "#5b41c9", gancho: "Guarda bien tus criptomonedas y reconoce una estafa a tiempo." },
  "bitcoin-y-dca": { color: "#b04a08", gancho: "Compra poco a poco y con un plan." },
  "analisis-tecnico-sin-humo": { color: "#4b7d12", gancho: "Aprende a leer un gráfico y a no ver lo que no hay." },
  "coinmarketcap-y-coingecko": { color: "#c04434", corto: "CoinMarketCap y CoinGecko", gancho: "Entiende cada cifra de una moneda." },
  "psicologia-del-trading": { color: "#1c7d7a", gancho: "Reconoce los errores que cuestan dinero y frénalos a tiempo." },
  "defi-y-stablecoins": { color: "#0f7490", gancho: "Mira de dónde sale el rendimiento." },
  "futuros-y-apalancamiento": { color: "#b52f74", gancho: "Calcula tu riesgo antes de abrir." },
  "fiscalidad-cripto-espana": { color: "#7d5d10", corto: "Fiscalidad en España", gancho: "Calcula tus ganancias y decláralas sin sustos." },
};
const ORDEN = Object.keys(TARJETAS);

/** «3 horas», redondeadas; por debajo de una hora, los minutos. */
function Duracion({ minutos }: { minutos: number }) {
  if (minutos < 60) return <span><b>{minutos}</b> min</span>;
  const h = Math.round(minutos / 60);
  return <span><b>{h}</b> {h === 1 ? "hora" : "horas"}</span>;
}

export default function CursosInicio({ cursos, premium = false }: { cursos: CursoResumen[]; premium?: boolean }) {
  if (cursos.length === 0) return null;

  const puesto = (c: CursoResumen) => (ORDEN.includes(c.slug) ? ORDEN.indexOf(c.slug) : ORDEN.length);
  const vistos = [...cursos].sort((a, b) => puesto(a) - puesto(b)).slice(0, A_LA_VISTA);

  return (
    <section className="ci" aria-labelledby="ci-titulo">
      <div className="ci-inner">
        {/* A todo el ancho, en dos líneas. «Verificable», no «oficial»: el
            certificado lo emite la academia. */}
        <h2 id="ci-titulo" className="ci-titulo">
          Cursos detallados por módulos,{" "}
          <span className="ci-titulo-color">con exámenes y certificado verificable.</span>
        </h2>
        {/* El aviso y la tecla del catálogo, siempre a la vista (26-12-2026,
            pedido por el admin: sin ella se pasaba por la sección sin saber que
            eran cursos ni a dónde ir). En el móvil la tecla baja bajo las tarjetas. */}
        <div className="ci-cab">
          <p className="ci-aviso">
            {premium
              ? <>Entran todos en tu Premium: <strong>empieza el que quieras.</strong></>
              : <>Todos los cursos entran en Premium por <strong>{precioEur(PREMIUM_PRICE_EUR)} al mes, sin pagos adicionales.</strong></>}
          </p>
          <Tecla href="/cursos" color="amarillo" className="ci-tecla">
            Ver los {cursos.length} cursos <ArrowRight size={18} strokeWidth={3} aria-hidden="true" />
          </Tecla>
        </div>

        <PaginasCursos total={vistos.length}>
          {vistos.map((c, i) => (
            <li key={c.slug} className={`ci-${FORMAS[i]} ci-m-${FORMAS_MOVIL[i % FORMAS_MOVIL.length]}`}>
              <Link
                href={`/cursos/${c.slug}`}
                className="ci-curso"
                style={{ "--c": c.color, ...(TARJETAS[c.slug] && { "--o": TARJETAS[c.slug].color }) } as React.CSSProperties}
              >
                <span className="ci-mancha" aria-hidden="true" />
                {PEGATINA_CURSO[c.slug] && (
                  <Image src={PEGATINA_CURSO[c.slug]} alt="" width={330} height={330} sizes="(min-width: 2400px) 290px, (min-width: 1600px) 240px, 190px" className="ci-pegatina" draggable={false} />
                )}
                <strong>{TARJETAS[c.slug]?.corto ?? c.titulo}</strong>
                <span className="ci-gancho">{TARJETAS[c.slug]?.gancho ?? c.subtitulo}</span>
                {/* Las horas son solo de lecciones: la ficha del curso suma
                    además las de los exámenes. */}
                <span className="ci-datos">
                  <span><b>{c.modulos}</b> {c.modulos === 1 ? "módulo" : "módulos"}</span>
                  <span><b>{c.lecciones}</b> {c.lecciones === 1 ? "lección" : "lecciones"}</span>
                  {c.minutos > 0 && <Duracion minutos={c.minutos} />}
                </span>
              </Link>
            </li>
          ))}
        </PaginasCursos>

      </div>
    </section>
  );
}
