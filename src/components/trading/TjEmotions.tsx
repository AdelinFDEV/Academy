"use client";

import { useMemo, useState, type CSSProperties } from "react";
import Tecla from "@/components/cuaderno/Tecla";
import { Brain, CalendarCheck, ChevronLeft, ChevronRight, Flame, Hourglass, Lightbulb, NotebookPen, Scale, TrendingUp } from "lucide-react";
import { MONTHS, WEEKDAYS, WEEKDAY_NAMES, pnlStr, toneOf } from "./tjFormat";
import type { Trade } from "./tjStats";
import {
  ANIMOS, animoDeMedia, animoInfo, fechaDate, fechaKey, pnlPorDia, rachaDias,
  type Animo, type DiasMap,
} from "./tjDias";
import { Cara } from "./TjDayJournal";

/** Por debajo de esto, comparar ánimos es casualidad: no se saca conclusión. */
const MIN_DIAS = 3;
const NOTAS_PAGINA = 4;
const ULTIMOS = 30;

const dateLabel = (f: string) => {
  const d = fechaDate(f);
  return `${WEEKDAY_NAMES[(d.getDay() + 6) % 7]} ${d.getDate()} de ${MONTHS[d.getMonth()]}`;
};

/**
 * La pestaña de cómo se siente el usuario: cuánto apunta, cómo se reparte su
 * ánimo, qué pasa con su dinero según cómo se siente y todas sus notas.
 */
export default function TjEmotions({ trades, dias, now, onOpenToday }: {
  trades: Trade[];
  dias: DiasMap;
  now: Date;
  /** Lleva al Resumen y abre la operación nueva de hoy, donde se apuntan las sensaciones. */
  onOpenToday: () => void;
}) {
  const [paginaNotas, setPaginaNotas] = useState(1);
  // Filtro de las notas por el ánimo de su día (30-11-2026); null = todas.
  const [filtroAnimo, setFiltroAnimo] = useState<Animo | null>(null);

  const data = useMemo(() => {
    const lista = Object.values(dias).sort((a, b) => b.fecha.localeCompare(a.fecha));
    const conAnimo = lista.filter(d => d.animo != null);
    const porDia = pnlPorDia(trades);

    const reparto = ANIMOS.map(a => ({ ...a, n: conAnimo.filter(d => d.animo === a.value).length }));

    // Ánimo frente a resultado: solo días con ánimo Y operaciones.
    const resultado = ANIMOS.map(a => {
      const dd = conAnimo.filter(d => d.animo === a.value && porDia.has(d.fecha)).map(d => porDia.get(d.fecha)!);
      const pnl = dd.reduce((s, v) => s + v.pnl, 0);
      const ops = dd.reduce((s, v) => s + v.count, 0);
      const wins = dd.reduce((s, v) => s + v.wins, 0);
      return { ...a, dias: dd.length, pnl, media: dd.length ? pnl / dd.length : 0, acierto: ops ? (wins / ops) * 100 : 0 };
    });

    // Ánimo medio por día de la semana (lunes = 0).
    const semana = WEEKDAYS.map((w, i) => {
      const v = conAnimo.filter(d => (fechaDate(d.fecha).getDay() + 6) % 7 === i).map(d => d.animo!);
      return { w, name: WEEKDAY_NAMES[i], n: v.length, media: v.length ? v.reduce((s, x) => s + x, 0) / v.length : null };
    });

    // Los últimos 30 días, del más antiguo al de hoy.
    const ultimos = Array.from({ length: ULTIMOS }, (_, i) => {
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - (ULTIMOS - 1 - i), 12);
      const k = fechaKey(d);
      return { k, d, dia: dias[k], pnl: porDia.get(k)?.pnl ?? null };
    });

    const mes = ultimos.filter(u => u.dia?.animo);
    const mediaMes = mes.length ? mes.reduce((s, u) => s + u.dia!.animo!, 0) / mes.length : null;

    return {
      lista, conAnimo, porDia, reparto, resultado, semana, ultimos, mediaMes,
      notas: lista.filter(d => d.nota),
      racha: rachaDias(dias, now),
      anotados30: ultimos.filter(u => u.dia).length,
    };
  }, [trades, dias, now]);

  const lectura = useMemo(() => {
    const validos = data.resultado.filter(r => r.dias >= MIN_DIAS);
    if (validos.length < 2) return null;
    const mejor = validos.reduce((a, b) => (b.media > a.media ? b : a));
    const peor = validos.reduce((a, b) => (b.media < a.media ? b : a));
    if (mejor.value === peor.value) return null;
    return `Los días que te sientes «${mejor.label.toLowerCase()}» haces de media ${pnlStr(mejor.media)}; los días «${peor.label.toLowerCase()}», ${pnlStr(peor.media)}.`;
  }, [data.resultado]);

  const notasVisibles = filtroAnimo == null ? data.notas : data.notas.filter(n => n.animo === filtroAnimo);
  const totalPaginasNotas = Math.max(1, Math.ceil(notasVisibles.length / NOTAS_PAGINA));
  const elegirFiltro = (a: Animo | null) => { setFiltroAnimo(a); setPaginaNotas(1); };
  const totalAnimo = data.conAnimo.length;
  const hoy = dias[fechaKey(now)];

  if (!data.lista.length) {
    return (
      <section className="dj-hoja dj-vacio dje-vacio">
        <span className="dje-vacio-caras" aria-hidden="true">
          {ANIMOS.map(a => <span key={a.value} className={`mood-${a.value}`}><Cara valor={a.value} peq /></span>)}
        </span>
        <h3>Tu diario emocional empieza hoy</h3>
        <p>
          Al apuntar una operación puedes decir cómo te sientes ese día y escribir unas líneas. Con unos días
          apuntados, aquí verás cómo se reparte tu ánimo y qué pasa con tus resultados según cómo te sientes.
        </p>
        <Tecla color="azul" onClick={onOpenToday}>Apuntar cómo me siento hoy</Tecla>
      </section>
    );
  }

  const media = data.mediaMes != null ? animoInfo(animoDeMedia(data.mediaMes)) : null;
  const maxReparto = Math.max(...data.reparto.map(r => r.n), 1);
  const hoyKey = fechaKey(now);
  // Los 30 días: cómo se reparte el ánimo y cuántos operaste, en verde o en rojo.
  const con30 = data.ultimos.filter(u => u.dia?.animo);
  const reparto30 = { total: con30.length, partes: ANIMOS.map(a => ({ ...a, n: con30.filter(u => u.dia!.animo === a.value).length })) };
  const operados = data.ultimos.filter(u => u.pnl != null);
  const operados30 = { dias: operados.length, verdes: operados.filter(u => u.pnl! > 0).length, rojos: operados.filter(u => u.pnl! < 0).length };

  return (
    <>
      {/* Los últimos 30 días, en UNA sección (30-11-2026, pedido por el
          admin): a la izquierda tu ánimo del mes en grande y cómo se reparte;
          a la derecha, cuatro datos con su color; y abajo, la tira de días. */}
      <section className="dj-hoja djv">
        <header className="djv-cab">
          <span className="djv-cab-ic" aria-hidden="true"><Brain size={22} strokeWidth={2.4} /></span>
          <div className="djv-cab-txt">
            <span className="dj-etq">Tu cabeza, en números</span>
            <h3>Tus últimos 30 días</h3>
            <span className="dj-nota">
              del {data.ultimos[0].d.getDate()} de {MONTHS[data.ultimos[0].d.getMonth()]} a hoy · {data.anotados30} {data.anotados30 === 1 ? "día apuntado" : "días apuntados"}
            </span>
          </div>
          {!hoy && <Tecla color="azul" tamano="peq" className="djv-apuntar" onClick={onOpenToday}>Apuntar hoy</Tecla>}
        </header>

        <div className="djv-cuerpo">
          {/* El ánimo del mes, protagonista, con su reparto debajo. */}
          <div className={`djv-animo${media ? ` mood-${media.value}` : " is-vacio"}`}>
            <span className="dj-etq">Tu ánimo del mes</span>
            <div className="djv-animo-cara">
              {media ? <Cara valor={media.value} /> : <span className="djv-animo-nada" aria-hidden="true">·</span>}
              <strong>{media ? media.label : "Sin datos"}</strong>
            </div>
            {reparto30.total > 0 && (
              <>
                <span className="djv-reparto" aria-label="Cómo se reparte tu ánimo en estos 30 días">
                  {reparto30.partes.filter(p => p.n).map(p => (
                    <i key={p.value} className={`mood-${p.value}`} style={{ flexGrow: p.n }} title={`${p.label}: ${p.n} ${p.n === 1 ? "día" : "días"}`} />
                  ))}
                </span>
                <span className="djv-reparto-pie">
                  {reparto30.partes.filter(p => p.n).map(p => (
                    <span key={p.value} className={`mood-${p.value}`}><i aria-hidden="true" />{p.label} <b>{p.n}</b></span>
                  ))}
                </span>
              </>
            )}
          </div>

          {/* Cuatro datos, cada uno con su dibujo de datos reales al lado
              (30-11-2026: «se ven vacías»). */}
          <dl className="djv-datos">
            <div className="djv-dato djv-dato--racha">
              <div className="djv-dato-txt">
                <dt className="dj-etq"><span className="djv-dato-ic" aria-hidden="true"><Flame size={14} strokeWidth={2.6} /></span>Racha</dt>
                <dd className="dj-cifra">{data.racha}<small> {data.racha === 1 ? "día" : "días"}</small></dd>
                <dd className="dj-nota">{hoy ? "hoy ya está apuntado" : "apunta hoy para no romperla"}</dd>
              </div>
              {/* La última semana: un punto por día, encendido si lo apuntaste. */}
              <dd className="djv-semana7" aria-label="Tu última semana">
                {data.ultimos.slice(-7).map(u => (
                  <span key={u.k} className={u.dia ? "is-si" : undefined} title={`${dateLabel(u.k)}: ${u.dia ? "apuntado" : "sin apuntar"}`}>
                    <i aria-hidden="true">{u.dia ? <Flame size={12} strokeWidth={2.8} /> : null}</i>
                    <small aria-hidden="true">{WEEKDAYS[(u.d.getDay() + 6) % 7]}</small>
                  </span>
                ))}
              </dd>
            </div>
            <div className="djv-dato djv-dato--apuntados">
              <div className="djv-dato-txt">
                <dt className="dj-etq"><span className="djv-dato-ic" aria-hidden="true"><CalendarCheck size={14} strokeWidth={2.6} /></span>Apuntados</dt>
                <dd className="dj-cifra">{data.anotados30}<small>/30</small></dd>
                <dd className="dj-nota">{30 - data.anotados30 === 0 ? "¡los 30 días!" : `te faltan ${30 - data.anotados30} días`}</dd>
              </div>
              {/* Un anillo con el % de días apuntados. */}
              <dd className="djv-anillo" aria-hidden="true" style={{ "--p": `${(data.anotados30 / 30) * 100}` } as CSSProperties}>
                <b>{Math.round((data.anotados30 / 30) * 100)}<small>%</small></b>
              </dd>
            </div>
            <div className="djv-dato djv-dato--operados">
              <div className="djv-dato-txt">
                <dt className="dj-etq"><span className="djv-dato-ic" aria-hidden="true"><TrendingUp size={14} strokeWidth={2.6} /></span>Días operados</dt>
                <dd className="dj-cifra">{operados30.dias}</dd>
                <dd className="dj-nota">{operados30.dias ? `${operados30.verdes} en verde · ${operados30.rojos} en rojo` : "aún ninguno en 30 días"}</dd>
              </div>
              {/* Una barra con los días en verde, a cero y en rojo. */}
              {operados30.dias > 0 && (
                <dd className="djv-pila" aria-hidden="true">
                  <span className="djv-pila-barra">
                    {operados30.verdes > 0 && <i className="is-verde" style={{ flexGrow: operados30.verdes }} />}
                    {operados30.dias - operados30.verdes - operados30.rojos > 0 && <i className="is-cero" style={{ flexGrow: operados30.dias - operados30.verdes - operados30.rojos }} />}
                    {operados30.rojos > 0 && <i className="is-rojo" style={{ flexGrow: operados30.rojos }} />}
                  </span>
                  <b>{Math.round((operados30.verdes / operados30.dias) * 100)} %<small> en verde</small></b>
                </dd>
              )}
            </div>
            <div className="djv-dato djv-dato--notas">
              <div className="djv-dato-txt">
                <dt className="dj-etq"><span className="djv-dato-ic" aria-hidden="true"><NotebookPen size={14} strokeWidth={2.6} /></span>Notas</dt>
                <dd className="dj-cifra">{data.notas.length}</dd>
                <dd className="dj-nota">en {data.lista.length} {data.lista.length === 1 ? "día apuntado" : "días apuntados"}</dd>
              </div>
              {/* El comienzo de la última nota, como un pósit. */}
              {data.notas[0]?.nota && (
                <dd className="djv-ultima-nota">
                  <small>la última</small>
                  <q>{data.notas[0].nota}</q>
                </dd>
              )}
            </div>
          </dl>
        </div>

        {/* La tira de los 30 días: cada casilla en el color de su ánimo, con su
            cara, el número y un punto con cómo te fue operando. */}
        <div className="djv-tira-zona">
          <ol className="dje-tira djv-tira">
            {data.ultimos.map((u, i) => {
              const a = u.dia?.animo ? animoInfo(u.dia.animo) : null;
              const texto = `${dateLabel(u.k)}${a ? ` · ${a.label}` : u.dia ? " · apuntado" : " · sin apuntar"}${u.pnl != null ? ` · ${pnlStr(u.pnl)}` : ""}`;
              const primero = i === 0 || u.d.getDate() === 1;
              return (
                <li
                  key={u.k}
                  className={`${a ? `mood-${a.value} is-animo` : u.dia ? "is-apuntado" : "is-vacia"}${u.k === hoyKey ? " is-hoy" : ""}${primero ? " is-mes" : ""}${u.d.getDay() === 1 && i > 0 ? " is-lunes" : ""}${u.d.getDay() === 0 || u.d.getDay() === 6 ? " is-finde" : ""}`}
                  style={{ animationDelay: `${i * 18}ms` }}
                  title={texto}
                  data-mes={primero ? MONTHS[u.d.getMonth()].slice(0, 3) : undefined}
                >
                  <span className="sr-only">{texto}</span>
                  <span className="dje-casilla-cara" aria-hidden="true">{a && <Cara valor={a.value} peq />}</span>
                  <span className="dje-casilla-dia" aria-hidden="true">{u.d.getDate()}</span>
                  {u.k === hoyKey && <span className="djv-hoy" aria-hidden="true">hoy</span>}
                  {u.pnl != null && <i className={`dje-casilla-res tone-${toneOf(u.pnl)}`} aria-hidden="true" />}
                </li>
              );
            })}
          </ol>
          <p className="djv-leyenda" aria-hidden="true">
            <span><i className="dja-punto tone-win" /> en verde</span>
            <span><i className="dja-punto tone-loss" /> en rojo</span>
            <span><i className="dja-punto tone-be" /> a cero</span>
          </p>
        </div>
      </section>

      {/* «Cómo te sientes», «Tu ánimo durante la semana» y «Tu ánimo y tus
          resultados», en UNA sección (30-11-2026, pedido por el admin): la
          conclusión arriba, una fila por ánimo con todas sus cifras, y tu
          semana abajo. */}
      <section className="dj-hoja djw">
        <header className="djv-cab">
          <span className="djv-cab-ic djw-cab-ic" aria-hidden="true"><Scale size={22} strokeWidth={2.4} /></span>
          <div className="djv-cab-txt">
            <span className="dj-etq">Cómo te afecta</span>
            <h3>Tu ánimo y tus resultados</h3>
            <span className="dj-nota">{totalAnimo} {totalAnimo === 1 ? "día" : "días"} con ánimo apuntado</span>
          </div>
        </header>

        <p className={`djw-lectura${lectura ? "" : " is-pendiente"}`}>
          <span className="djw-lectura-ic" aria-hidden="true">{lectura ? <Lightbulb size={16} strokeWidth={2.6} /> : <Hourglass size={16} strokeWidth={2.6} />}</span>
          {lectura ?? `Aún son pocos días para sacar conclusiones: hacen falta ${MIN_DIAS} días operados con al menos dos ánimos distintos.`}
        </p>

        <div className="djw-tabla" role="table" aria-label="Tu ánimo y tus resultados">
          <div className="djw-fila djw-fila--cab" role="row">
            <span role="columnheader">Ánimo</span>
            <span role="columnheader">Días con ese ánimo</span>
            <span role="columnheader">Días operados</span>
            <span role="columnheader">Acierto</span>
            <span role="columnheader">Media por día</span>
            <span role="columnheader">Total</span>
          </div>
          {data.reparto.map(r => {
            const res = data.resultado.find(x => x.value === r.value)!;
            const pct = totalAnimo ? Math.round((r.n / totalAnimo) * 100) : 0;
            return (
              <div key={r.value} className={`djw-fila mood-${r.value}${r.n ? "" : " is-vacia"}`} role="row">
                <span className="djw-animo" role="cell">
                  <span className="dje-cara" aria-hidden="true"><Cara valor={r.value} peq /></span>
                  <b>{r.label}</b>
                </span>
                <span className="djw-dias" role="cell">
                  <span className="djw-dias-barra" aria-hidden="true"><i style={{ width: `${(r.n / maxReparto) * 100}%` }} /></span>
                  <span><b>{r.n} {r.n === 1 ? "día" : "días"}</b> · {pct} % del total</span>
                </span>
                <span className="djw-num" role="cell">{res.dias || "—"}</span>
                <span className="djw-num" role="cell">
                  {res.dias ? <span className={`djw-acierto ${res.acierto >= 60 ? "is-alto" : res.acierto >= 40 ? "is-medio" : "is-bajo"}`}>{Math.round(res.acierto)} %</span> : "—"}
                </span>
                <span className={`djw-num djw-media${res.dias ? ` tone-${toneOf(res.media)}` : ""}`} role="cell">{res.dias ? pnlStr(res.media) : "—"}</span>
                <span className={`djw-num${res.dias ? ` tone-${toneOf(res.pnl)}` : ""}`} role="cell">{res.dias ? pnlStr(res.pnl) : "—"}</span>
              </div>
            );
          })}
        </div>

        {/* Tu semana: la cara media de cada día de la semana. */}
        <div className="djw-semana">
          <span className="dj-etq">Tu semana · el ánimo medio de cada día</span>
          <ol>
            {data.semana.map(d => {
              const a = d.media != null ? animoInfo(animoDeMedia(d.media)) : null;
              const texto = a ? `${d.name}: ${a.label} (${d.n} ${d.n === 1 ? "día" : "días"})` : `${d.name}: sin datos`;
              return (
                <li key={d.w} className={a ? `mood-${a.value}` : "is-vacia"} title={texto}>
                  <span className="sr-only">{texto}</span>
                  <span className="djw-semana-dia" aria-hidden="true">{d.name.slice(0, 3)}</span>
                  <span className="dje-cara" aria-hidden="true">{a ? <Cara valor={a.value} peq /> : "·"}</span>
                  <small aria-hidden="true">{d.n ? `${d.n} ${d.n === 1 ? "día" : "días"}` : "—"}</small>
                </li>
              );
            })}
          </ol>
        </div>
      </section>


      {/* Tus notas, de 4 en 4 y sin buscador (30-11-2026, pedido por el
          admin): en dos columnas, de la más reciente a la más antigua. */}
      <section className="dj-hoja djn">
        <header className="djv-cab">
          <span className="djv-cab-ic djn-cab-ic" aria-hidden="true"><NotebookPen size={22} strokeWidth={2.4} /></span>
          <div className="djv-cab-txt">
            <span className="dj-etq">Lo que escribiste</span>
            <h3>Tus notas</h3>
            <span className="dj-nota">{data.notas.length} {data.notas.length === 1 ? "nota" : "notas"}, la más reciente primero</span>
          </div>
        </header>
        {data.notas.length ? (
          <>
            {/* El filtro por ánimo (30-11-2026, pedido por el admin): «Todas» y
                una pastilla por ánimo con su cara y cuántas notas tiene. */}
            <div className="djn-filtro" role="radiogroup" aria-label="Filtrar las notas por ánimo">
              <button
                type="button" role="radio" aria-checked={filtroAnimo == null}
                className={`djn-filtro-op${filtroAnimo == null ? " is-on" : ""}`}
                onClick={() => elegirFiltro(null)}
              >
                Todas <b>{data.notas.length}</b>
              </button>
              {ANIMOS.map(a => {
                const n = data.notas.filter(x => x.animo === a.value).length;
                return (
                  <button
                    key={a.value} type="button" role="radio" aria-checked={filtroAnimo === a.value}
                    className={`djn-filtro-op mood-${a.value}${filtroAnimo === a.value ? " is-on" : ""}`}
                    onClick={() => elegirFiltro(a.value)}
                    disabled={n === 0}
                  >
                    <span className="djn-filtro-cara" aria-hidden="true"><Cara valor={a.value} peq /></span>
                    {a.label} <b>{n}</b>
                  </button>
                );
              })}
            </div>
            {notasVisibles.length === 0 && <p className="dje-sin-notas">Ninguna nota con ese ánimo.</p>}
            <ol className="djn-lista">
              {notasVisibles.slice((paginaNotas - 1) * NOTAS_PAGINA, paginaNotas * NOTAS_PAGINA).map(n => {
                const a = n.animo ? animoInfo(n.animo as Animo) : null;
                const pnl = data.porDia.get(n.fecha)?.pnl;
                return (
                  <li key={n.fecha} className={a ? `mood-${a.value}` : "is-sin-animo"}>
                    <header>
                      <span className="dje-cara" aria-hidden="true">{a ? <Cara valor={a.value} peq /> : "·"}</span>
                      <span className="djn-fecha">{dateLabel(n.fecha)}</span>
                      {pnl != null && <span className={`dj-chip tone-${toneOf(pnl)}`}>{pnlStr(pnl)}</span>}
                    </header>
                    <p>{n.nota}</p>
                  </li>
                );
              })}
            </ol>
            {totalPaginasNotas > 1 && (
              <nav className="djn-pag" aria-label="Páginas de notas">
                <Tecla color="blanca" tamano="peq" icono onClick={() => setPaginaNotas(p => Math.max(1, p - 1))} disabled={paginaNotas === 1} aria-label="Notas más recientes">
                  <ChevronLeft size={18} strokeWidth={2.8} aria-hidden="true" />
                </Tecla>
                <span>{(paginaNotas - 1) * NOTAS_PAGINA + 1}–{Math.min(paginaNotas * NOTAS_PAGINA, notasVisibles.length)} de {notasVisibles.length}</span>
                <Tecla color="blanca" tamano="peq" icono onClick={() => setPaginaNotas(p => Math.min(totalPaginasNotas, p + 1))} disabled={paginaNotas === totalPaginasNotas} aria-label="Notas más antiguas">
                  <ChevronRight size={18} strokeWidth={2.8} aria-hidden="true" />
                </Tecla>
              </nav>
            )}
          </>
        ) : (
          <p className="dje-sin-notas">Aún no has escrito ninguna nota. Se escribe al apuntar una operación, en «Tu cabeza».</p>
        )}
      </section>
    </>
  );
}
