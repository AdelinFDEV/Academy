"use client";

import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Tecla from "@/components/cuaderno/Tecla";
import { sonar } from "@/lib/sonidos";
import { MONTHS, WEEKDAYS, WEEKDAY_NAMES, pnlStr, toneOf } from "./tjFormat";
import type { Trade } from "./tjStats";
import {
  ANIMOS, animoDeMedia, animoInfo, fechaDate, fechaKey, pnlPorDia, rachaDias,
  type Animo, type DiasMap,
} from "./tjDias";

/** Por debajo de esto, comparar ánimos es casualidad: no se saca conclusión. */
const MIN_DIAS = 3;
const NOTAS_PAGINA = 4;
const ULTIMOS = 30;

const dateLabel = (f: string) => {
  const d = fechaDate(f);
  return `${WEEKDAY_NAMES[(d.getDay() + 6) % 7]} ${d.getDate()} de ${MONTHS[d.getMonth()]}`;
};

const plural = (n: number, uno: string, varios: string) => `${n} ${n === 1 ? uno : varios}`;
const signo = (n: number) => (n > 0 ? "dn-sube" : n < 0 ? "dn-baja" : "");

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
  const elegirFiltro = (a: Animo | null) => { if (a !== filtroAnimo) sonar("elegir"); setFiltroAnimo(a); setPaginaNotas(1); };
  const totalAnimo = data.conAnimo.length;
  const hoy = dias[fechaKey(now)];

  if (!data.lista.length) {
    return (
      <section className="dn-hoja">
        <div className="dn-vacio">
          <h2 className="dn-h2">Tu diario emocional empieza hoy</h2>
          <p>
            Al apuntar una operación puedes decir cómo te sientes ese día y escribir unas líneas. Con unos días
            apuntados, aquí verás cómo se reparte tu ánimo y qué pasa con tus resultados según cómo te sientes.
          </p>
          <Tecla color="amarillo" onClick={onOpenToday}>Apuntar cómo me siento hoy</Tecla>
        </div>
      </section>
    );
  }

  const media = data.mediaMes != null ? animoInfo(animoDeMedia(data.mediaMes)) : null;
  const hoyKey = fechaKey(now);
  // Los 30 días: cómo se reparte el ánimo y cuántos operaste, en verde o en rojo.
  const con30 = data.ultimos.filter(u => u.dia?.animo);
  const reparto30 = ANIMOS.map(a => ({ ...a, n: con30.filter(u => u.dia!.animo === a.value).length })).filter(a => a.n);
  const operados = data.ultimos.filter(u => u.pnl != null);
  const verdes = operados.filter(u => u.pnl! > 0).length;
  const rojos = operados.filter(u => u.pnl! < 0).length;
  const desde = data.ultimos[0].d;

  return (
    <>
      <section className="dn-hoja">
        <header className="dn-hoja-cab">
          <div>
            <h2 className="dn-h2">Tus últimos 30 días</h2>
            <p className="dn-sub">Del {desde.getDate()} de {MONTHS[desde.getMonth()]} a hoy</p>
          </div>
          {!hoy && <Tecla color="tinta" tamano="peq" onClick={onOpenToday}>Apuntar hoy</Tecla>}
        </header>

        <dl className="dn-cifras dj-cifras">
          <div>
            <dt className="dn-rotulo">Tu ánimo medio</dt>
            <dd className="dn-numero dje-animo">{media ? <><span aria-hidden="true">{media.emoji}</span> {media.label}</> : "—"}</dd>
          </div>
          <div>
            <dt className="dn-rotulo">Racha</dt>
            <dd className="dn-numero">{plural(data.racha, "día", "días")}</dd>
            <dd className="dn-detalle">{hoy ? "Hoy ya está apuntado" : data.racha ? "Apunta hoy para no romperla" : "Apunta hoy para empezarla"}</dd>
          </div>
          <div>
            <dt className="dn-rotulo">Días apuntados</dt>
            <dd className="dn-numero">{data.anotados30}</dd>
            <dd className="dn-detalle">de {ULTIMOS}</dd>
          </div>
          <div>
            <dt className="dn-rotulo">Días operados</dt>
            <dd className="dn-numero">{operados.length}</dd>
            {operados.length > 0 && <dd className="dn-detalle">{verdes} en verde, {rojos} en rojo</dd>}
          </div>
        </dl>

        {reparto30.length > 0 && (
          <div className="dje-reparto">
            <span className="dje-reparto-barra" aria-hidden="true">
              {reparto30.map(p => <i key={p.value} className={`dje-tono-${p.value}`} style={{ flexGrow: p.n }} />)}
            </span>
            <ul aria-label="Cómo se reparte tu ánimo en estos 30 días">
              {reparto30.map(p => (
                <li key={p.value}><i className={`dje-tono-${p.value}`} aria-hidden="true" />{p.label} <b>{p.n}</b></li>
              ))}
            </ul>
          </div>
        )}

        {/* Un día por casilla: su ánimo y, debajo, una línea con cómo te fue operando. */}
        <ol className="dje-tira">
          {data.ultimos.map((u, i) => {
            const a = u.dia?.animo ? animoInfo(u.dia.animo) : null;
            const texto = `${dateLabel(u.k)}${a ? `, ${a.label.toLowerCase()}` : u.dia ? ", apuntado" : ", sin apuntar"}${u.pnl != null ? `, ${pnlStr(u.pnl)}` : ""}`;
            return (
              <li key={u.k} className={u.k === hoyKey ? "is-hoy" : undefined} title={texto}>
                <span className="sr-only">{texto}</span>
                <span className="dje-tira-mes" aria-hidden="true">{i === 0 || u.d.getDate() === 1 ? MONTHS[u.d.getMonth()].slice(0, 3) : ""}</span>
                <span className="dje-tira-dia" aria-hidden="true">{u.d.getDate()}</span>
                <span className="dje-tira-emoji" aria-hidden="true">{a ? a.emoji : u.dia ? "·" : ""}</span>
                <i className={u.pnl != null ? `is-${toneOf(u.pnl)}` : undefined} aria-hidden="true" />
              </li>
            );
          })}
        </ol>
        <p className="dje-leyenda" aria-hidden="true">
          <span><i className="is-win" /> Día en verde</span>
          <span><i className="is-loss" /> En rojo</span>
          <span><i className="is-be" /> A cero</span>
        </p>
      </section>

      <section className="dn-hoja">
        <header className="dn-hoja-cab">
          <div>
            <h2 className="dn-h2">Tu ánimo y tus resultados</h2>
            <p className="dn-sub">
              {lectura ?? `Aún son pocos días para sacar conclusiones: hacen falta ${MIN_DIAS} días operados con al menos dos ánimos distintos.`}
            </p>
          </div>
        </header>

        <table className="dn-tabla dje-tabla">
          <thead>
            <tr>
              <th scope="col">Ánimo</th>
              <th scope="col">Días apuntados</th>
              <th scope="col">Días operados</th>
              <th scope="col">Acierto</th>
              <th scope="col">Media por día</th>
              <th scope="col">Total</th>
            </tr>
          </thead>
          <tbody>
            {data.reparto.map(r => {
              const res = data.resultado.find(x => x.value === r.value)!;
              const pct = totalAnimo ? Math.round((r.n / totalAnimo) * 100) : 0;
              return (
                <tr key={r.value}>
                  <th scope="row"><span aria-hidden="true">{r.emoji}</span> {r.label}</th>
                  <td data-et="Días apuntados"><span><b>{r.n}</b> <span className="pb-suave">({pct} %)</span></span></td>
                  <td data-et="Días operados">{res.dias || "—"}</td>
                  <td data-et="Acierto">{res.dias ? `${Math.round(res.acierto)} %` : "—"}</td>
                  <td data-et="Media por día"><b className={signo(res.media)}>{res.dias ? pnlStr(res.media) : "—"}</b></td>
                  <td data-et="Total"><span className={signo(res.pnl)}>{res.dias ? pnlStr(res.pnl) : "—"}</span></td>
                </tr>
              );
            })}
          </tbody>
        </table>

        <h3 className="dn-h3 dje-semana-tit">Tu ánimo medio en cada día de la semana</h3>
        <ol className="dje-semana">
          {data.semana.map(d => {
            const a = d.media != null ? animoInfo(animoDeMedia(d.media)) : null;
            return (
              <li key={d.w}>
                <span className="dn-rotulo"><span className="sr-only">{d.name}</span><span aria-hidden="true">{d.name.slice(0, 3)}</span></span>
                <span className="dje-semana-emoji" aria-hidden="true">{a ? a.emoji : "—"}</span>
                <b>{a ? a.label : "Sin datos"}</b>
                {d.n > 0 && <small>{plural(d.n, "día", "días")}</small>}
              </li>
            );
          })}
        </ol>
      </section>

      {/* Las notas, de 4 en 4 y sin buscador (30-11-2026, pedido por el admin). */}
      <section className="dn-hoja">
        <header className="dn-hoja-cab dje-notas-cab">
          <h2 className="dn-h2">Tus notas</h2>
          {data.notas.length > 0 && (
            <div className="dje-filtro" role="radiogroup" aria-label="Filtrar las notas por ánimo">
              <button type="button" role="radio" aria-checked={filtroAnimo == null} onClick={() => elegirFiltro(null)}>
                Todas <b>{data.notas.length}</b>
              </button>
              {ANIMOS.map(a => {
                const n = data.notas.filter(x => x.animo === a.value).length;
                return (
                  <button key={a.value} type="button" role="radio" aria-checked={filtroAnimo === a.value} onClick={() => elegirFiltro(a.value)} disabled={n === 0}>
                    <span aria-hidden="true">{a.emoji}</span> {a.label} <b>{n}</b>
                  </button>
                );
              })}
            </div>
          )}
        </header>
        {data.notas.length ? (
          <>
            <ol className="dn-filas">
              {notasVisibles.slice((paginaNotas - 1) * NOTAS_PAGINA, paginaNotas * NOTAS_PAGINA).map(n => {
                const a = n.animo ? animoInfo(n.animo) : null;
                const pnl = data.porDia.get(n.fecha)?.pnl;
                return (
                  <li key={n.fecha} className="dje-nota">
                    <div>
                      <b className="dje-nota-fecha">{dateLabel(n.fecha)}</b>
                      <span className="dn-detalle">
                        {a && <><span aria-hidden="true">{a.emoji}</span> {a.label}</>}
                        {a && pnl != null && ", "}
                        {pnl != null && <b className={signo(pnl)}>{pnlStr(pnl)}</b>}
                      </span>
                    </div>
                    <p>{n.nota}</p>
                  </li>
                );
              })}
            </ol>
            {totalPaginasNotas > 1 && (
              <nav className="dje-paginas" aria-label="Páginas de notas">
                <button type="button" className="dn-icono" onClick={() => { sonar("pestana"); setPaginaNotas(p => Math.max(1, p - 1)); }} disabled={paginaNotas === 1} aria-label="Notas más recientes">
                  <ChevronLeft size={20} strokeWidth={2.4} aria-hidden="true" />
                </button>
                <span>{(paginaNotas - 1) * NOTAS_PAGINA + 1}–{Math.min(paginaNotas * NOTAS_PAGINA, notasVisibles.length)} de {notasVisibles.length}</span>
                <button type="button" className="dn-icono" onClick={() => { sonar("pestana"); setPaginaNotas(p => Math.min(totalPaginasNotas, p + 1)); }} disabled={paginaNotas === totalPaginasNotas} aria-label="Notas más antiguas">
                  <ChevronRight size={20} strokeWidth={2.4} aria-hidden="true" />
                </button>
              </nav>
            )}
          </>
        ) : (
          <p className="pb-suave">Aún no has escrito ninguna nota. Se escribe al apuntar una operación, junto a cómo te sientes.</p>
        )}
      </section>
    </>
  );
}
