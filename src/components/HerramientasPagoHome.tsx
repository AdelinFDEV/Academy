import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Tecla from "@/components/cuaderno/Tecla";
import { herramienta } from "@/lib/herramientas";
import { ANIMOS } from "@/components/trading/tjDias";
import type { ResumenHero } from "@/lib/portfolio-publico";
import "./herramientas-pago-home.css";

/**
 * El Diario de Trading y el Portfolio Adelin en la portada, para quien entra
 * sin sesión (03-12-2026, pedido por el admin). Una sola sección con las dos,
 * justo después de los cursos.
 *
 * Rehecha de cero el mismo día («falta de personalidad, diseño soso»): la
 * primera versión eran dos tarjetas gemelas con una caja de datos dentro.
 * Ahora cada herramienta se ENSEÑA COMO UN OBJETO DEL CUADERNO, igual que la
 * calculadora y las fichas del diccionario (RecursosGratisHome), y las dos
 * mitades no son simétricas: a la izquierda el texto va arriba y el objeto
 * debajo; a la derecha, al revés.
 *  · El Diario es una hoja de libreta de anillas, ladeada: una operación
 *    apuntada a mano, las cuatro caras del ánimo con una rodeada, el gráfico
 *    pegado con celo, el resultado estampado con un sello y un pósit con lo
 *    que el diario te cuenta después.
 *  · El Portfolio es un álbum de cromos: una moneda por cada posición real,
 *    tapada (cuáles son, se ve dentro), la rentabilidad en una etiqueta
 *    colgada y las compras de Bitcoin como una fila de moneditas.
 *
 * Reglas que no se tocan:
 *  · Enseña el producto, NO el precio ni la oferta (el 18-11-2026 el admin
 *    quitó de la portada el bloque de Premium). El precio vive en las fichas.
 *  · En el Diario todo es un EJEMPLO, y lo dice. Los campos y los cuatro
 *    ánimos son los de la herramienta (`ANIMOS`, tjDias.ts), no inventados.
 *  · En el Portfolio las cifras son REALES, contadas, y sin importes. No se
 *    dice qué monedas son: eso es lo que se paga. Si la cartera no responde,
 *    el álbum sale sin cifras.
 *  · Sin emojis: las caras del ánimo están dibujadas aquí.
 *
 * Con sesión no sale: quien ha entrado tiene sus herramientas en el hero.
 */

/** La rentabilidad con su signo y coma decimal, como en el hero. */
const pct = (n: number) => `${n >= 0 ? "+" : ""}${n.toFixed(1).replace(".", ",")} %`;

/** El ánimo rodeado en la operación de ejemplo («Bien»). */
const ANIMO_EJEMPLO = 3;

/** La boca de cada cara, de «muy mal» (1) a «fantástico» (4). */
const BOCAS: Record<number, string> = {
  4: "M7 13 Q12 19.5 17 13 Z",
  3: "M7.5 14 Q12 18 16.5 14",
  2: "M8 16.5 Q12 13.5 16 16.5",
  1: "M7.5 17.5 Q12 12 16.5 17.5",
};

/** Una cara dibujada a rotulador: sustituye al emoji del diario (ESTILO.md: sin emojis). */
function Cara({ valor }: { valor: number }) {
  return (
    <svg viewBox="0 0 24 24" className="hp-cara" aria-hidden="true">
      <circle cx="12" cy="12" r="10.5" />
      <path className="hp-cara-ojo" d={valor >= 3 ? "M7.2 10 Q8.6 8 10 10" : "M7.4 9.4 L9.8 10.4"} />
      <path className="hp-cara-ojo" d={valor >= 3 ? "M14 10 Q15.4 8 16.8 10" : "M16.6 9.4 L14.2 10.4"} />
      <path className={valor === 4 ? "hp-cara-boca hp-cara-boca--abierta" : "hp-cara-boca"} d={BOCAS[valor]} />
    </svg>
  );
}

/** Los colores de los cromos, en rueda. */
const CROMOS = ["naranja", "lila", "cielo", "amarillo", "coral", "azul"] as const;
/** Cuántos cromos y cuántas moneditas se dibujan como mucho: el resto va en cifra. */
const MAX_CROMOS = 12;
const MAX_MONEDITAS = 60;

export default function HerramientasPagoHome({ portfolio }: { portfolio: ResumenHero }) {
  const diario = herramienta("diario");
  const cartera = herramienta("portfolio");
  const cromos = portfolio ? Math.min(portfolio.posiciones, MAX_CROMOS) : 8;
  const cromosDeMas = portfolio ? portfolio.posiciones - cromos : 0;
  const compras = portfolio?.dca?.compras ?? 0;

  return (
    <section id="herramientas" className="hp" aria-labelledby="hp-titulo">
      <div className="hp-inner">
        <header className="hp-cabecera">
          <p className="hp-nota">y para cuando operes de verdad…</p>
          <h2 id="hp-titulo" className="hp-titulo">
            Apunta <span className="hp-marca hp-marca--azul">tus operaciones</span>. Mira{" "}
            <span className="hp-marca hp-marca--menta">las mías</span>.
          </h2>
        </header>

        <div className="hp-mesa">
          {/* ══════════ El Diario de Trading: una hoja de libreta ══════════ */}
          <article className="hp-lado hp-lado--diario">
            <div className="hp-texto">
              <span className="hp-etiqueta">{diario.label}</span>
              <h3 className="hp-lado-titulo">
                Descubre dónde ganas y <span className="hp-raya">dónde pierdes</span>
              </h3>
              <p className="hp-frase">
                Apunta cada operación y cómo te sentías. El diario saca diez estadísticas, tu curva de
                capital y tu riesgo.
              </p>
              <div className="hp-accion">
                <Tecla href={diario.paginaPublica ?? "/herramientas/diario"} color="azul">
                  Ver el Diario <ArrowRight size={18} strokeWidth={2.6} aria-hidden="true" />
                </Tecla>
                <span className="hp-accion-nota" aria-hidden="true">
                  las cuentas las hace él
                </span>
              </div>
            </div>

            <div className="hp-objeto">
              <div className="hp-libreta">
                <span className="hp-anillas" aria-hidden="true" />
                <Image src="/cuaderno/diario-pegatina.webp" alt="" width={300} height={298} className="hp-pegatina hp-pegatina--diario" draggable={false} />

                <p className="hp-lib-fecha">una operación de ejemplo</p>

                <p className="hp-lib-linea">
                  <span className="hp-lib-par">BTC / USDT</span>
                  <span className="hp-lib-largo">largo</span>
                </p>
                <p className="hp-lib-linea hp-lib-mano">
                  <b>por qué entré:</b> rompe el máximo de la semana
                </p>
                <div className="hp-lib-linea hp-lib-animo">
                  <b className="hp-lib-mano">cómo me sentía:</b>
                  <span className="hp-caras">
                    {ANIMOS.map((a) => (
                      <span key={a.value} className={`hp-cara-caja hp-cara-caja--${a.value}${a.value === ANIMO_EJEMPLO ? " es-elegida" : ""}`}>
                        <Cara valor={a.value} />
                        <span>{a.label}</span>
                      </span>
                    ))}
                  </span>
                </div>

                <div className="hp-lib-pie">
                  {/* El gráfico de la operación, pegado con celo. Decoración. */}
                  <span className="hp-foto" aria-hidden="true">
                    <i className="hp-celo" />
                    <svg viewBox="0 0 150 84" preserveAspectRatio="none">
                      <line className="hp-foto-entrada" x1="6" y1="52" x2="144" y2="52" />
                      {[
                        [14, 58, 70, 54, 74, 0], [34, 50, 62, 46, 66, 1], [54, 54, 60, 48, 64, 0],
                        [74, 40, 54, 36, 58, 1], [94, 30, 42, 24, 46, 1], [114, 34, 40, 28, 44, 0], [134, 14, 34, 10, 38, 1],
                      ].map(([x, a, b, min, max, sube]) => (
                        <g key={x} className={sube ? "hp-vela hp-vela--sube" : "hp-vela hp-vela--baja"}>
                          <line x1={x} y1={min} x2={x} y2={max} />
                          <rect x={x - 6} y={a} width="12" height={b - a} rx="2" />
                        </g>
                      ))}
                    </svg>
                  </span>
                  <span className="hp-sello">
                    <small>resultado</small>
                    <b>+50 €</b>
                  </span>
                </div>
              </div>

              <p className="hp-posit">
                <span>y luego te cuenta cosas como:</span>
                «los días que te sientes <b>bien</b> ganas más que los que te sientes <b>mal</b>»
              </p>
            </div>
          </article>

          {/* ══════════ El Portfolio Adelin: un álbum de cromos ══════════ */}
          <article className="hp-lado hp-lado--portfolio">
            <div className="hp-objeto">
              <div className="hp-album">
                <Image src="/cuaderno/portfolio-pegatina.webp" alt="" width={300} height={298} className="hp-pegatina hp-pegatina--portfolio" draggable={false} />
                <p className="hp-album-titulo">mi cartera, sin maquillar</p>

                <div className="hp-cromos-caja">
                  <ul className="hp-cromos" aria-label={portfolio ? `${portfolio.posiciones} posiciones reales` : "Las posiciones de la cartera"}>
                    {Array.from({ length: cromos }, (_, i) => (
                      <li key={i} className={`hp-cromo hp-cromo--${CROMOS[i % CROMOS.length]}`} aria-hidden="true">?</li>
                    ))}
                    {cromosDeMas > 0 && <li className="hp-cromo hp-cromo--mas" aria-hidden="true">+{cromosDeMas}</li>}
                  </ul>
                  <p className="hp-cromos-nota">
                    {portfolio ? <><b>{portfolio.posiciones}</b> posiciones reales.</> : <>Cada moneda, con su entrada.</>}{" "}
                    <span>Cuáles son, dentro.</span>
                  </p>
                </div>

                <div className="hp-album-pie">
                  {portfolio && (
                    <div className={`hp-colgante ${portfolio.rentabilidadPct >= 0 ? "es-sube" : "es-baja"}`}>
                      <i className="hp-colgante-ojal" aria-hidden="true" />
                      <strong>{pct(portfolio.rentabilidadPct)}</strong>
                      <span>{portfolio.desdeAnio ? `rentabilidad desde ${portfolio.desdeAnio}` : "rentabilidad de la cartera"}</span>
                      <em>{portfolio.rentabilidadPct >= 0 ? "con precios en directo" : "sí, en rojo: aquí se enseña todo"}</em>
                    </div>
                  )}
                  <div className="hp-hucha">
                    <p>
                      {compras > 0 ? <><b>{compras}</b> compras de Bitcoin</> : <>Bitcoin, compra a compra</>}
                      <span>una a una, pase lo que pase</span>
                    </p>
                    <span className="hp-moneditas" aria-hidden="true">
                      {Array.from({ length: Math.min(compras || 24, MAX_MONEDITAS) }, (_, i) => <i key={i} />)}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="hp-texto">
              <span className="hp-etiqueta">{cartera.label}</span>
              <h3 className="hp-lado-titulo">
                Mis compras, con su <span className="hp-raya">precio de entrada</span>
              </h3>
              <p className="hp-frase">
                Todo lo que compro en spot este ciclo y mi compra periódica de Bitcoin, con la rentabilidad
                en directo. También lo que va en pérdidas.
              </p>
              <div className="hp-accion">
                <Tecla href={cartera.paginaPublica ?? "/herramientas/portfolio"} color="menta">
                  Ver el Portfolio <ArrowRight size={18} strokeWidth={2.6} aria-hidden="true" />
                </Tecla>
                <span className="hp-accion-nota" aria-hidden="true">
                  también lo que va en rojo
                </span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
