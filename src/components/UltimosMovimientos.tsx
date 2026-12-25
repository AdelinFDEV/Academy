"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { usd } from "@/app/portfolio/cifras";
import { sonar } from "@/lib/sonidos";
import { ETIQUETA_TIPO, textoMovimiento, type Movimiento } from "@/lib/portfolio-movimientos";

/**
 * Los últimos movimientos de la cartera spot de altcoins: lo que hice, escrito
 * en primera persona, cuánto supuso y cuándo.
 *
 * No hay que mantenerlo a mano: la API los apunta sola en
 * `portfolio_movimientos` cada vez que se abre, amplía, reduce o cierra una
 * posición (`src/lib/portfolio-movimientos.ts`). Solo el spot; el DCA no.
 *
 * Una fila por movimiento y páginas de 4, siempre del más nuevo al más antiguo
 * (pedido por el admin el 30-11-2026: con cada compra la lista crecía sin
 * límite). La página trae hasta 100.
 */

const FECHA = new Intl.DateTimeFormat("es-ES", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "Europe/Madrid",
});
const HORA = new Intl.DateTimeFormat("es-ES", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Europe/Madrid",
});

const POR_PAGINA = 4;

export default function UltimosMovimientos({ movimientos }: { movimientos: Movimiento[] }) {
  // Del más nuevo al más antiguo, siempre: la consulta ya los trae así, pero
  // se vuelve a ordenar aquí para no depender de quien los pase.
  const ordenados = [...movimientos].sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at));
  const total = Math.max(1, Math.ceil(ordenados.length / POR_PAGINA));
  const [elegida, setPagina] = useState(1);
  // Si tras un borrado hay menos páginas, se queda en la última que exista.
  const actual = Math.min(elegida, total);
  const visibles = ordenados.slice((actual - 1) * POR_PAGINA, actual * POR_PAGINA);

  return (
    <section className="dn-hoja pv-movs" aria-labelledby="pv-movs-titulo">
      <div className="dn-hoja-cab">
        <h2 id="pv-movs-titulo" className="dn-h2">Últimos movimientos</h2>
      </div>

      {ordenados.length === 0 ? (
        <p className="pv-nota">
          Todavía no hay movimientos apuntados. En cuanto compre o venda algo, aparecerá aquí.
        </p>
      ) : (
        <>
          <ol className="dn-filas" aria-label="Movimientos, del más reciente al más antiguo">
            {visibles.map((m) => {
              const fecha = new Date(m.created_at);
              const venta = m.tipo === "reduccion" || m.tipo === "cierre";
              const importe =
                m.precio !== null && m.cantidad !== null ? Number(m.precio) * Number(m.cantidad) : null;
              return (
                <li key={m.id} className="pv-mov">
                  <p className="pv-mov-texto">{textoMovimiento(m)}</p>
                  {importe !== null && (
                    <span className="pv-mov-importe">{venta ? "−" : "+"}{usd(importe, 0)}</span>
                  )}
                  <p className="pv-mov-meta">
                    <b>{ETIQUETA_TIPO[m.tipo]}</b> ·{" "}
                    <time dateTime={m.created_at}>{FECHA.format(fecha)}, {HORA.format(fecha)}</time>
                    {m.nota && <span className="pv-mov-nota">{m.nota}</span>}
                  </p>
                </li>
              );
            })}
          </ol>

          {total > 1 && (
            <nav className="pv-paginas" aria-label="Páginas de movimientos">
              <button
                type="button"
                className="dn-icono"
                onClick={() => { sonar("tecla"); setPagina(Math.max(1, actual - 1)); }}
                disabled={actual === 1}
                aria-label="Movimientos más recientes"
              >
                <ChevronLeft size={20} aria-hidden="true" />
              </button>
              <span aria-live="polite">
                {(actual - 1) * POR_PAGINA + 1}–{Math.min(actual * POR_PAGINA, ordenados.length)}
                {" "}de {ordenados.length}
              </span>
              <button
                type="button"
                className="dn-icono"
                onClick={() => { sonar("tecla"); setPagina(Math.min(total, actual + 1)); }}
                disabled={actual === total}
                aria-label="Movimientos más antiguos"
              >
                <ChevronRight size={20} aria-hidden="true" />
              </button>
            </nav>
          )}
        </>
      )}
    </section>
  );
}
