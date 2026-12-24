import Link from "next/link";
import { Check } from "lucide-react";
import type { GuideMeta } from "@/lib/guides";
import { guiasVisiblesRecientes } from "@/lib/guiasVisibles";
import GuiaPortada from "@/components/GuiaPortada";
import BuscadorGuias from "@/components/BuscadorGuias";
import Tecla from "@/components/cuaderno/Tecla";
import "./guias-inicio.css";

/**
 * Las guías en la portada para quien entra SIN sesión, en el ordenador
 * (24-12-2026, rama rediseno-conversion; boceto 2, «destacada y lista»,
 * elegido por el admin). Fondo lila claro, para respirar tras el hero oscuro:
 * la última guía en grande y las seis siguientes en fichas, de dos en dos.
 *
 * Todo sale de `guiasVisiblesRecientes()`: al publicar una guía, la nueva pasa
 * a ser la grande y empuja a las demás. Ninguna cifra se escribe a mano.
 *
 * Por debajo de 1024 px sigue saliendo GuidesHomeSection, que es quien lleva
 * el `id="guias"` (guias-inicio.css).
 */

const NIVEL: Record<GuideMeta["difficulty"], string> = {
  "básico": "Básico",
  "intermedio": "Intermedio",
  "avanzado": "Avanzado",
};

/** Cuántas guías van en fichas, a la derecha de la grande: par, van de dos en dos. */
const EN_LISTA = 6;

/** El nivel y el tiempo, en una sola etiqueta del color del nivel (la misma escala que /guias). */
function Datos({ guia }: { guia: GuideMeta }) {
  return (
    <span className={`gi-datos gi-datos--${guia.difficulty === "básico" ? "basico" : guia.difficulty}`}>
      {NIVEL[guia.difficulty]} · {guia.readTime}
    </span>
  );
}

export default async function GuiasInicio() {
  const guias = await guiasVisiblesRecientes();
  const [ultima, ...resto] = guias;
  if (!ultima) return null;

  return (
    <section className="gi" aria-labelledby="gi-titulo">
      <div className="gi-inner">
        <header className="gi-cabecera">
          <h2 id="gi-titulo" className="gi-titulo">
            Entiende lo que compras. <span className="gi-titulo-color">Antes de comprarlo.</span>
          </h2>
          <p className="gi-lead">
            <strong>{guias.length} guías de criptomonedas</strong> que te explican cómo funciona cada una, para qué
            sirve y qué puede salir mal. <strong className="gi-lead-gratis">Gratis y sin registrarte.</strong>
          </p>
          <BuscadorGuias
            guias={guias.map((g) => ({
              slug: g.slug,
              title: g.title,
              shortTitle: g.shortTitle,
              frase: g.gancho ?? g.description,
              datos: `${NIVEL[g.difficulty]} · ${g.readTime}`,
              nivel: g.difficulty === "básico" ? "basico" : g.difficulty,
              portada: g.portada,
              temas: g.topics.join(" "),
            }))}
          />
        </header>

        <div className="gi-cuerpo">
          <article className="gi-grande">
            <GuiaPortada guia={ultima} className="gi-grande-portada" sizes="(max-width: 1279px) 55vw, 660px" />
            {/* A la izquierda, cuál es y su botón; a la derecha, lo que explica. */}
            <div className="gi-grande-texto">
              <div className="gi-grande-cual">
                <p className="gi-grande-aviso">La última que he publicado</p>
                <h3 className="gi-grande-titulo">
                  {/* El enlace cubre toda la tarjeta (`::after`). */}
                  <Link href={`/guias/${ultima.slug}`}>{ultima.title}</Link>
                </h3>
                <div className="gi-grande-pie">
                  <Tecla href={`/guias/${ultima.slug}`} color="blanca" className="gi-tecla" tabIndex={-1} aria-hidden="true">
                    Leer la guía
                  </Tecla>
                  <Datos guia={ultima} />
                </div>
              </div>
              {/* Los temas, no la descripción: la portada y el título ya dicen
                  «Qué es…», y era la tercera vez. */}
              <ul className="gi-temas" aria-label="Lo que explica">
                {ultima.topics.slice(0, 4).map((t) => (
                  <li key={t}><Check size={18} strokeWidth={3} aria-hidden="true" />{t}</li>
                ))}
              </ul>
            </div>
          </article>

          <div className="gi-lado">
            <ul className="gi-lista">
              {resto.slice(0, EN_LISTA).map((g) => (
                <li key={g.slug}>
                  <Link href={`/guias/${g.slug}`} className="gi-fila">
                    {/* Solo el dibujo de la portada, sobre un pastel: su texto,
                        a este tamaño, no se leía y repetía el nombre. */}
                    <GuiaPortada guia={g} className="gi-fila-portada" sizes="240px" />
                    <span className="gi-fila-cab">
                      <strong>{g.shortTitle}</strong>
                      <Datos guia={g} />
                    </span>
                    <span className="gi-fila-desc">{g.gancho ?? g.description}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Tecla href="/guias" color="tinta" ancho className="gi-tecla">Ver las {guias.length} guías</Tecla>
          </div>
        </div>
      </div>
    </section>
  );
}
