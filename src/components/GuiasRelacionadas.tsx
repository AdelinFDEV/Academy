import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock } from "lucide-react";
import type { GuideMeta } from "@/lib/guides";
import { guiasVisiblesRecientes } from "@/lib/guiasVisibles";

const CUANTAS = 3;
const NIVEL = { "básico": 1, "intermedio": 2, "avanzado": 3 } as const;

/**
 * Las guías que se le proponen al terminar otra: primero las que comparten
 * etiqueta, de la más nueva a la más antigua, y si no llegan a tres se
 * completan con las más recientes del resto.
 *
 * Existe por el SEO tanto como por el lector: antes de este bloque ninguna
 * guía enlazaba a otra, y cuatro solo recibían el enlace de `/guias`. Google
 * trata una página sin enlaces entrantes como periférica por buena que sea.
 *
 * Va al final de la guía y a la vista de todos: Googlebot entra sin sesión, y un
 * enlace que solo ve el registrado para Google no existe.
 *
 * Sin `<h2>` a propósito: no es una sección de la guía, y contarlo como una
 * sería inflar la estructura que mide la auditoría SEO.
 */
export default async function GuiasRelacionadas({ slug }: { slug: string }) {
  // Solo las públicas: un borrador sin publicar ni enlaza ni recibe enlaces.
  const recientes = await guiasVisiblesRecientes();
  const actual = recientes.find((g) => g.slug === slug);
  if (!actual) return null;

  const resto = recientes.filter((g) => g.slug !== slug);
  const comparte = (g: GuideMeta) => g.tags.some((t) => actual.tags.includes(t));
  const elegidas = [...resto.filter(comparte), ...resto.filter((g) => !comparte(g))].slice(0, CUANTAS);
  if (elegidas.length === 0) return null;

  // Rehecho el 30-11-2026 (pedido por el admin: «muy soso y no se distingue
  // del fondo»). El bloque entero cambia de fondo (cielo con puntos, dentro
  // de la hoja) y cada guía es una tarjeta con su portada arriba, su nivel con
  // barritas y sus minutos, el título y la llamada. CSS en guias.css, bloque
  // «Relacionadas».
  return (
    <nav className="gbc-section gbc-rel" aria-label="Guías relacionadas">
      <div className="gbc-gc">
        <p className="gbc-ey">Sigue aprendiendo</p>
        <p className="gbc-rel-title">Otras guías que te pueden interesar</p>
        <ul className="grl">
          {elegidas.map((g) => (
            <li key={g.slug}>
              <Link href={`/guias/${g.slug}`} className="grl-tarjeta">
                <span className="grl-portada" aria-hidden="true">
                  {g.portada ? (
                    <Image src={g.portada} alt="" width={640} height={360} sizes="(max-width: 900px) 100vw, 340px" />
                  ) : (
                    <span className="grl-portada-vacia" style={{ background: g.color }}>{g.shortTitle}</span>
                  )}
                </span>
                <span className="grl-cuerpo">
                  <span className="grl-datos">
                    <span className={`grl-nivel n-${NIVEL[g.difficulty]}`}>
                      <span className="grl-barras" aria-hidden="true"><i /><i /><i /></span>
                      {g.difficulty.charAt(0).toUpperCase() + g.difficulty.slice(1)}
                    </span>
                    <span className="grl-tiempo"><Clock size={13} strokeWidth={2.6} aria-hidden="true" /> {g.readTime}</span>
                  </span>
                  <span className="grl-nombre">{g.title}</span>
                  <span className="grl-desc">{g.description}</span>
                  <span className="grl-cta">Leer la guía <ArrowRight size={15} strokeWidth={2.8} aria-hidden="true" /></span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
