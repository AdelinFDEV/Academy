"use client";

import { useState } from "react";
import Tecla from "@/components/cuaderno/Tecla";
import { ChevronLeft, ChevronRight, Minus, Plus } from "lucide-react";
import { ETIQUETA_TIPO, textoMovimiento, type Movimiento } from "@/lib/portfolio-movimientos";

/**
 * Los últimos movimientos de la cartera spot de altcoins, como un registro
 * de cuaderno: lo que hice escrito en primera persona, cuánto supuso y cuándo.
 *
 * No hay que mantenerlo a mano: la API los apunta sola en
 * `portfolio_movimientos` cada vez que se abre, amplía, reduce o cierra una
 * posición (`src/lib/portfolio-movimientos.ts`). Solo el spot; el DCA no.
 *
 * Rehecho el 30-11-2026 (pedido por el admin: con cada compra la lista iba a
 * crecer y romper el cuadro). Ahora cada movimiento es UNA fila compacta —el
 * icono de compra o venta, la frase, la fecha en pequeño y el importe a la
 * derecha— y van por páginas de 4, siempre del más nuevo al más antiguo
 * (la página 1 son los 4 últimos). La página trae hasta 100.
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
const IMPORTE = new Intl.NumberFormat("es-ES", { maximumFractionDigits: 0 });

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
    <section className="pv-movs" aria-labelledby="pv-movs-titulo">
      <header className="pv-bloque-cab">
        <div>
          <span className="pv-etiqueta">Lo último que he hecho</span>
          <h2 id="pv-movs-titulo" className="pv-h2">Últimos movimientos</h2>
        </div>
        <span className="pv-movs-auto">
          <span className="pv-latido" aria-hidden="true" />
          Se actualiza solo
        </span>
      </header>

      {ordenados.length === 0 ? (
        <p className="pv-movs-vacio">
          Todavía no hay movimientos apuntados. En cuanto compre o venda algo, aparecerá aquí.
        </p>
      ) : (
        <>
        <ol className="pv-movs-lista" aria-label="Movimientos, del más reciente al más antiguo">
          {visibles.map((m) => {
            const fecha = new Date(m.created_at);
            const venta = m.tipo === "reduccion" || m.tipo === "cierre";
            const importe =
              m.precio !== null && m.cantidad !== null ? Number(m.precio) * Number(m.cantidad) : null;
            return (
              <li key={m.id} className={`pv-mov${venta ? " es-venta" : " es-compra"}`}>
                <span className="pv-mov-ic" aria-hidden="true">
                  {venta ? <Minus size={15} strokeWidth={3} /> : <Plus size={15} strokeWidth={3} />}
                </span>
                <div className="pv-mov-cuerpo">
                  <p className="pv-mov-texto">{textoMovimiento(m)}</p>
                  <p className="pv-mov-meta">
                    <span className="pv-mov-tipo">{ETIQUETA_TIPO[m.tipo]}</span>
                    <time dateTime={m.created_at}>
                      {FECHA.format(fecha)} · {HORA.format(fecha)}
                    </time>
                  </p>
                  {m.nota && <p className="pv-mov-nota">{m.nota}</p>}
                </div>
                {importe !== null && (
                  <span className="pv-mov-importe">
                    {venta ? "−" : "+"}{IMPORTE.format(importe)} $
                  </span>
                )}
              </li>
            );
          })}
        </ol>

        {total > 1 && (
          <nav className="pv-movs-pag" aria-label="Páginas de movimientos">
            <Tecla
              color="blanca"
              tamano="peq"
              icono
              onClick={() => setPagina(Math.max(1, actual - 1))}
              disabled={actual === 1}
              aria-label="Movimientos más recientes"
            >
              <ChevronLeft size={18} strokeWidth={2.8} aria-hidden="true" />
            </Tecla>
            <span aria-live="polite">
              {(actual - 1) * POR_PAGINA + 1}–{Math.min(actual * POR_PAGINA, ordenados.length)}
              {" "}de {ordenados.length}
            </span>
            <Tecla
              color="blanca"
              tamano="peq"
              icono
              onClick={() => setPagina(Math.min(total, actual + 1))}
              disabled={actual === total}
              aria-label="Movimientos más antiguos"
            >
              <ChevronRight size={18} strokeWidth={2.8} aria-hidden="true" />
            </Tecla>
          </nav>
        )}
        </>
      )}
    </section>
  );
}
