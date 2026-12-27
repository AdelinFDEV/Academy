"use client";

import { useMemo, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

/**
 * La rejilla de /guias, con su filtro por nivel (y el de meme coins) y su paginación (24-12-2026,
 * diseño de las páginas públicas: ESTILO-PUBLICO.md). Hermana mayor de la
 * sección de guías de la portada (GuiasInicio) y construida como el índice del
 * diccionario (GlosarioClient):
 *
 *  · Qué se ve —el nivel o las meme coins, y la página— vive en la URL
 *    (`?nivel=basico&pag=2`, `?tipo=meme`),
 *    no en un estado: al volver de una guía con «atrás» se sigue donde se
 *    estaba. Next sincroniza `useSearchParams` con `history.replaceState`, así
 *    que cambiar de filtro no pide nada al servidor.
 *  · Son botones y no enlaces a propósito: Google no rastrea una URL por cada
 *    filtro (la canónica es /guias).
 *  · SIN <Suspense> alrededor, y es deliberado: la página es dinámica (lee la
 *    sesión) y la lista sale en el HTML. Si un día se hiciera estática, el
 *    build fallaría aquí en vez de dejar los enlaces a las guías fuera del
 *    HTML sin que nadie lo vea.
 *  · Si la última fila deja un hueco, lo ocupa `oferta` (la cuenta gratis, que
 *    pinta el servidor y solo llega para quien no ha entrado): en una casilla
 *    o en dos, lo que falte. En el móvil, de una columna, no hay huecos: ahí
 *    cierra la página que no llega a llenarse (la última, o un nivel con pocas
 *    guías), que si no se quedaba en una tarjeta suelta.
 *
 * Las guías llegan de la página ya recortadas a lo que se pinta: este archivo
 * no importa `@/lib/guides`. Estilos en listado.css (prefijo `gu-`).
 */

/** El nivel, sin tilde: vale para una clase CSS y para la URL. */
export type NivelId = "basico" | "intermedio" | "avanzado";

export interface NivelListado {
  id: NivelId;
  /** «Básico», «Intermedio», «Avanzado». */
  nombre: string;
  /** Cuántas guías tiene. Solo llegan los niveles con alguna. */
  guias: number;
}

/** Lo que la tarjeta pinta de cada guía, y nada más. */
export interface GuiaListado {
  slug: string;
  title: string;
  shortTitle: string;
  /** Su frase corta (`gancho`) o, si no la tiene, su descripción. */
  frase: string;
  nivel: NivelId;
  /** «15 min». */
  tiempo: string;
  secciones: number;
  /** Es de una meme coin (etiqueta `TAG_MEME` de la guía): sale en su filtro. */
  meme: boolean;
  portada?: string;
  /** El acercamiento de su miniatura en el móvil (GuideMeta.encuadre). */
  encuadre?: number;
}

/**
 * Guías por página: doce, que son cuatro filas de tres en el ordenador y seis
 * de dos en la tableta (27-12-2026; eran nueve y ocho, y había que pasar cuatro
 * páginas para ver treinta y dos guías). Una `?pag=` que ya no exista se queda
 * en la última, más abajo.
 */
const POR_PAGINA = 12;
const POR_PAGINA_ESTRECHA = 12;
/** Columnas de la rejilla, a juego con listado.css (en el móvil es una, y ahí la oferta no sale). */
const COLUMNAS = 3;
const COLUMNAS_ESTRECHA = 2;

/** Por debajo, la rejilla ya no va de tres en tres (listado.css). */
const ESTRECHA = "(max-width: 1023px)";
function suscribir(avisar: () => void) {
  const mq = window.matchMedia(ESTRECHA);
  mq.addEventListener("change", avisar);
  return () => mq.removeEventListener("change", avisar);
}
const esEstrecha = () => window.matchMedia(ESTRECHA).matches;
const enServidor = () => false;

/** Dónde empieza el listado: ahí se vuelve al cambiar de página o al elegir un nivel desde el hero. */
const ANCLA = "gu-resumen";

const sinMovimiento = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Cambia lo que se ve, en la URL. Todo cambio vuelve a la primera página,
 * salvo que sea la página lo que cambia.
 */
function ver(cambios: { filtro?: NivelId | "meme" | null; pag?: number }) {
  const p = new URLSearchParams(window.location.search);
  // El nivel y las meme coins no se suman: elegir uno quita el otro.
  if (cambios.filtro !== undefined) {
    p.delete("nivel");
    p.delete("tipo");
    if (cambios.filtro === "meme") p.set("tipo", "meme");
    else if (cambios.filtro) p.set("nivel", cambios.filtro);
  }
  if (cambios.pag && cambios.pag > 1) p.set("pag", String(cambios.pag));
  else p.delete("pag");
  const consulta = p.toString();
  window.history.replaceState(null, "", consulta ? `?${consulta}` : window.location.pathname);
}

/** Lleva la vista al principio del listado. */
function alListado() {
  document.getElementById(ANCLA)?.scrollIntoView({ behavior: sinMovimiento() ? "auto" : "smooth", block: "start" });
}

/**
 * Las guías por nivel, en la ficha del hero: una fila por nivel con su barra.
 * Cada fila filtra el listado de abajo y lleva hasta él.
 */
export function NivelesHero({ niveles, total }: { niveles: NivelListado[]; total: number }) {
  return (
    <ul className="gu-niveles">
      {niveles.map((n) => (
        <li key={n.id}>
          <button
            type="button"
            className="gu-nivel-fila"
            aria-label={`Ver ${n.guias === 1 ? "la guía" : `las ${n.guias} guías`} de nivel ${n.nombre.toLowerCase()}`}
            onClick={() => { ver({ filtro: n.id }); alListado(); }}
          >
            <span className="gu-nivel-nombre">{n.nombre}</span>
            {/* La parte del total que es de este nivel. */}
            <span className="gu-nivel-barra" aria-hidden="true">
              <i style={{ width: `${(n.guias / total) * 100}%` }} />
            </span>
            <span className="gu-nivel-cuantas"><b>{n.guias}</b> {n.guias === 1 ? "guía" : "guías"}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}

export default function ListadoGuias({ guias, niveles, oferta }: {
  /** Todas, de la más nueva a la más antigua. */
  guias: GuiaListado[];
  niveles: NivelListado[];
  /** Lo que ocupa el hueco de la última fila, si lo hay. Sin ella, el hueco se queda. */
  oferta?: ReactNode;
}) {
  const params = useSearchParams();
  const estrecha = useSyncExternalStore(suscribir, esEstrecha, enServidor);
  const porPagina = estrecha ? POR_PAGINA_ESTRECHA : POR_PAGINA;
  const columnas = estrecha ? COLUMNAS_ESTRECHA : COLUMNAS;
  const nombreNivel = useMemo(() => new Map(niveles.map((n) => [n.id, n.nombre])), [niveles]);

  // El filtro de meme coins solo existe cuando hay alguna guía publicada.
  const memes = useMemo(() => guias.filter((g) => g.meme), [guias]);
  const soloMemes = params.get("tipo") === "meme" && memes.length > 0;
  const pedido = params.get("nivel");
  const nivel = soloMemes ? null : niveles.find((n) => n.id === pedido) ?? null;
  const filtradas = useMemo(
    () => (soloMemes ? memes : nivel ? guias.filter((g) => g.nivel === nivel.id) : guias),
    [guias, memes, nivel, soloMemes],
  );

  const totalPaginas = Math.max(1, Math.ceil(filtradas.length / porPagina));
  const pedida = Number.parseInt(params.get("pag") ?? "1", 10);
  // Si al estrechar la pantalla o cambiar de nivel hay menos páginas, se queda en la última.
  const pagina = Math.min(Math.max(Number.isFinite(pedida) ? pedida : 1, 1), totalPaginas);
  const desde = (pagina - 1) * porPagina;
  const aLaVista = new Set(filtradas.slice(desde, desde + porPagina).map((g) => g.slug));
  /** Las casillas que le faltan a la última fila para estar completa. */
  const hueco = (columnas - (aLaVista.size % columnas)) % columnas;
  /** La página no llega a llenarse: en el móvil, la oferta va al final (listado.css). */
  const corta = aLaVista.size < porPagina;

  /** Cambiar de página desde abajo: el listado vuelve a empezar arriba, a la vista. */
  function irAPagina(n: number) {
    ver({ pag: n });
    alListado();
  }

  /** Números de página a pintar, con elipsis cuando hay muchas. */
  const paginas = useMemo(() => {
    if (totalPaginas <= 7) return Array.from({ length: totalPaginas }, (_, i) => i + 1);
    const cerca = [1, totalPaginas, pagina, pagina - 1, pagina + 1]
      .filter((n) => n >= 1 && n <= totalPaginas)
      .sort((a, b) => a - b);
    const unicas = [...new Set(cerca)];
    const salida: (number | "…")[] = [];
    unicas.forEach((n, i) => {
      if (i > 0 && n - unicas[i - 1] > 1) salida.push("…");
      salida.push(n);
    });
    return salida;
  }, [pagina, totalPaginas]);

  const total = filtradas.length;

  return (
    <>
      {/* El nivel y, al lado, cuántas hay con lo elegido. Al cambiar de página
          se vuelve aquí. */}
      <div className="gu-resumen" id={ANCLA}>
        <div className="gu-chips" role="group" aria-label="Filtrar las guías">
          <button type="button" className="pb-chip" aria-pressed={!nivel && !soloMemes} onClick={() => ver({ filtro: null })}>
            Todas <small>{guias.length}</small>
          </button>
          {niveles.map((n) => (
            <button key={n.id} type="button" className="pb-chip" aria-pressed={nivel?.id === n.id} onClick={() => ver({ filtro: n.id })}>
              {n.nombre} <small>{n.guias}</small>
            </button>
          ))}
          {memes.length > 0 && (
            <button type="button" className="pb-chip" aria-pressed={soloMemes} onClick={() => ver({ filtro: "meme" })}>
              Meme coins <small>{memes.length}</small>
            </button>
          )}
        </div>
        <p className="gu-conteo" aria-live="polite">
          <b>{total} {total === 1 ? "guía" : "guías"}</b>
          {nivel && <> de nivel {nivel.nombre.toLowerCase()}</>}
          {soloMemes && <> de meme coins</>}
          {totalPaginas > 1 && <> · página {pagina} de {totalPaginas}</>}
        </p>
      </div>

      {/*
        Se pintan TODAS las guías y se ocultan las que no tocan en esta página,
        en vez de recortar el array. Es deliberado y es por SEO: esta página es
        el nodo que enlaza a todas las guías. Con un `.slice()` solo llegarían
        al HTML los enlaces de una página y Google perdería el resto, que es
        además lo que declara el JSON-LD (ItemList).
      */}
      <ul className="gu-lista">
        {guias.map((g, i) => (
          <li key={g.slug} className="gu-item" hidden={!aLaVista.has(g.slug)}>
            <article className="gu-guia">
              {/* La portada de la guía, tal cual. Decorativa: su título va al
                  lado. Sin foto, la inicial sobre el cielo de las guías. */}
              <span className="gu-portada">
                {g.portada ? (
                  <Image
                    src={g.portada}
                    alt=""
                    fill
                    style={g.encuadre ? ({ "--encuadre": g.encuadre } as CSSProperties) : undefined}
                    sizes="(max-width: 719px) 180px, (max-width: 1023px) 50vw, (min-width: 2400px) 590px, (min-width: 1900px) 490px, (min-width: 1600px) 440px, 380px"
                    // La primera fila asoma sin bajar en el ordenador: sus
                    // portadas no esperan a que alguien se acerque.
                    loading={i < COLUMNAS ? "eager" : "lazy"}
                  />
                ) : (
                  <span className="gu-portada-letra" aria-hidden="true">{g.shortTitle.charAt(0)}</span>
                )}
              </span>
              <div className="gu-guia-cuerpo">
                <p className="gu-guia-datos">
                  <span className={`gu-nivel gu-nivel--${g.nivel}`}>
                    <span className="sr-only">Nivel </span>
                    {nombreNivel.get(g.nivel)} · {g.tiempo}
                  </span>
                  {i === 0 && <span className="pb-etiqueta pb-etiqueta--amarilla">La más reciente</span>}
                </p>
                {/* El enlace del título se estira: toda la tarjeta lleva a la guía. */}
                <h3 className="gu-guia-titulo">
                  <Link href={`/guias/${g.slug}`}>{g.title}</Link>
                </h3>
                <p className="gu-guia-frase">{g.frase}</p>
                <ul className="gu-guia-pie">
                  <li><b>{g.secciones}</b> secciones</li>
                  {/* Que se note que la tarjeta se abre (27-12-2026): antes iba
                      aquí el nombre del logro, que no le dice nada a quien aún
                      no ha leído la guía. No es otro enlace: el del título ya
                      cubre la tarjeta. */}
                  <li className="gu-guia-ver" aria-hidden="true">
                    Leer la guía <ArrowRight size={17} strokeWidth={2.8} />
                  </li>
                </ul>
              </div>
            </article>
          </li>
        ))}
        {oferta && (hueco > 0 || corta) && (
          <li className="gu-item gu-hueco" data-hueco={hueco} data-corta={corta || undefined}>{oferta}</li>
        )}
      </ul>

      {totalPaginas > 1 && (
        <nav className="pb-paginas" aria-label="Paginación de las guías">
          <button type="button" className="pb-pag pb-pag--paso" onClick={() => irAPagina(pagina - 1)} disabled={pagina === 1} aria-label="Página anterior">
            <ChevronLeft size={18} strokeWidth={2.8} aria-hidden="true" />
            <span>Anterior</span>
          </button>
          <div className="pb-pag-numeros">
            {paginas.map((n, i) =>
              n === "…" ? (
                <span key={`e${i}`} className="pb-pag-elipsis" aria-hidden="true">…</span>
              ) : (
                <button key={n} type="button" className="pb-pag" onClick={() => irAPagina(n)} aria-current={n === pagina ? "page" : undefined} aria-label={`Página ${n}`}>
                  {n}
                </button>
              ),
            )}
          </div>
          <button type="button" className="pb-pag pb-pag--paso" onClick={() => irAPagina(pagina + 1)} disabled={pagina === totalPaginas} aria-label="Página siguiente">
            <span>Siguiente</span>
            <ChevronRight size={18} strokeWidth={2.8} aria-hidden="true" />
          </button>
        </nav>
      )}
    </>
  );
}
