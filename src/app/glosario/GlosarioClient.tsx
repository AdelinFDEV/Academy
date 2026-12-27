"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Bookmark, Calculator, ChevronLeft, ChevronRight, Trophy } from "lucide-react";
import type { GlosarioCategoria } from "@/lib/glosario";
import Tecla from "@/components/cuaderno/Tecla";
import { sonar } from "@/lib/sonidos";
import BuscadorPopup from "./BuscadorPopup";
import { CLASE_TEMA, type Muestra, type Tema, type TerminoListado } from "./tipos";

/**
 * El diccionario, de arriba abajo (24-12-2026, diseño de las páginas públicas:
 * ESTILO-PUBLICO.md). Tres franjas que comparten estado, y por eso van juntas
 * en un componente de cliente:
 *
 *  1. El hero: el titular, el buscador (BuscadorPopup) y, al lado, un término
 *     de verdad con las preguntas que responde su ficha.
 *  2. El índice, sobre lila y en una hoja blanca (como el listado del foro):
 *     los temas, el abecedario y los términos en filas, paginados.
 *  3. La cuenta, en tinta: sin sesión, crearla gratis (lo que da está
 *     comprobado en el código); con sesión, sus términos guardados (y nada si
 *     aún no tiene ninguno).
 *
 * Los términos llegan de la página ya recortados a lo que se pinta (tipos.ts):
 * este archivo no importa `@/lib/glosario`, que pesa más de 2 MB.
 */

interface Props {
  /** Todos, por orden alfabético. */
  terminos: TerminoListado[];
  temas: Tema[];
  muestra: Muestra;
  isLoggedIn: boolean;
  /** Los `term` que ya tiene guardados quien mira. */
  initialSaved: string[];
  /** Los botones de registro (CtaRegistro), que pinta el servidor. */
  registro: ReactNode;
}

/**
 * Filas por página: dieciséis, también en el móvil (27-12-2026). Allí eran
 * ocho, porque cada fila ocupaba el doble de alto, y salían 32 páginas; ahora
 * la definición se queda en dos renglones (glosario.css) y caben las mismas.
 */
const POR_PAGINA = 16;
const POR_PAGINA_MOVIL = 16;

/** El móvil es donde las filas pasan a una columna (glosario.css, 719 px). */
const MOVIL = "(max-width: 719px)";
function suscribir(avisar: () => void) {
  const mq = window.matchMedia(MOVIL);
  mq.addEventListener("change", avisar);
  return () => mq.removeEventListener("change", avisar);
}
const esMovil = () => window.matchMedia(MOVIL).matches;
const enServidor = () => false;

/** Para empezar, en el hero y en el buscador antes de escribir nada. Términos reales. */
const SUGERIDOS = ["halving", "staking", "fomo", "stop-loss", "wallet"];

/** La letra bajo la que va un término: sin tilde y en mayúscula. Lo que no empieza por letra («2FA»), en «#». */
function inicial(term: string): string {
  const c = term.normalize("NFD").charAt(0).toUpperCase();
  return c >= "A" && c <= "Z" ? c : "#";
}

/** «#» no puede ir tal cual en una URL: ahí es «0-9». */
const letraAUrl = (l: string) => (l === "#" ? "0-9" : l.toLowerCase());
const letraDeUrl = (v: string | null) => (v === "0-9" ? "#" : v?.toUpperCase() ?? null);

export default function GlosarioClient({ terminos, temas, muestra, isLoggedIn, initialSaved, registro }: Props) {
  const params = useSearchParams();
  const [saved, setSaved] = useState<Set<string>>(() => new Set(initialSaved));
  const [toggling, setToggling] = useState<string | null>(null);
  /** Una nota debajo del término que se intentó guardar: sin sesión, o si falló. */
  const [nota, setNota] = useState<{ term: string; tipo: "sesion" | "error" } | null>(null);
  const porPagina = useSyncExternalStore(suscribir, esMovil, enServidor) ? POR_PAGINA_MOVIL : POR_PAGINA;
  const resumen = useRef<HTMLDivElement>(null);
  const filtros = useRef<HTMLDivElement>(null);

  const nombreTema = useMemo(() => new Map(temas.map((t) => [t.id, t.label])), [temas]);
  const sugeridos = useMemo(
    () => SUGERIDOS.map((s) => terminos.find((t) => t.slug === s && t.ficha)).filter((t): t is TerminoListado => !!t),
    [terminos],
  );
  /** Las letras que tienen algún término, en orden: «#» y de la A a la Z. */
  const letras = useMemo(() => [...new Set(terminos.map((t) => inicial(t.term)))].sort((a, b) => (a === "#" ? -1 : b === "#" ? 1 : a.localeCompare(b))), [terminos]);

  /*
   * Qué se ve —el tema, la letra y la página— vive en la URL
   * (`?tema=trading&letra=c&pag=2`), no en un estado: al volver de una ficha
   * con «atrás» se sigue donde se estaba. Next sincroniza `useSearchParams`
   * con `history.replaceState`, así que cambiar de filtro no pide nada al
   * servidor. Son botones y no enlaces a propósito: Google no rastrea una URL
   * por cada filtro (la canónica es /glosario).
   *
   * SIN <Suspense> alrededor, y es deliberado: la página es dinámica (lee la
   * sesión) y la lista sale en el HTML. Si un día se hiciera estática, el
   * build fallaría aquí en vez de dejar la lista —el enlazado a todas las
   * fichas— fuera del HTML sin que nadie lo vea.
   */
  const temaPedido = params.get("tema");
  const tema = temas.find((t) => CLASE_TEMA[t.id] === temaPedido)?.id ?? null;
  const delTema = useMemo(() => (tema ? terminos.filter((t) => t.tema === tema) : terminos), [terminos, tema]);
  /** Las letras con términos en el tema elegido: las demás no se pueden pulsar. */
  const conTerminos = useMemo(() => new Set(delTema.map((t) => inicial(t.term))), [delTema]);
  const letraPedida = letraDeUrl(params.get("letra"));
  const letra = letraPedida && conTerminos.has(letraPedida) ? letraPedida : null;
  const filtrados = useMemo(() => (letra ? delTema.filter((t) => inicial(t.term) === letra) : delTema), [delTema, letra]);

  const totalPaginas = Math.max(1, Math.ceil(filtrados.length / porPagina));
  const pedida = Number.parseInt(params.get("pag") ?? "1", 10);
  // Si al girar la pantalla o cambiar de filtro hay menos páginas, se queda en la última.
  const pagina = Math.min(Math.max(Number.isFinite(pedida) ? pedida : 1, 1), totalPaginas);
  const desde = (pagina - 1) * porPagina;

  /** Los que se ven en esta página y, de cada uno, la letra que estrena (o ninguna). */
  const aLaVista = new Map<string, string | null>();
  let anterior = "";
  for (const t of filtrados.slice(desde, desde + porPagina)) {
    const l = inicial(t.term);
    aLaVista.set(t.slug, l === anterior ? null : l);
    anterior = l;
  }

  // En el móvil los temas y las letras se deslizan en su fila: lo elegido
  // tiene que quedar a la vista, también al volver con «atrás» a un filtro
  // que cae fuera de la pantalla. Se mueve solo la fila, nunca la página.
  useEffect(() => {
    for (const fila of filtros.current?.children ?? []) {
      const elegido = fila.querySelector('[aria-pressed="true"]');
      if (!elegido) continue;
      const f = fila.getBoundingClientRect();
      const e = elegido.getBoundingClientRect();
      if (e.left < f.left || e.right > f.right) fila.scrollLeft += e.left - f.left - 20;
    }
  }, [tema, letra]);

  /** Cambia lo que se ve. Todo cambio vuelve a la primera página, salvo que sea la página lo que cambia. */
  function ver(cambios: { tema?: GlosarioCategoria | null; letra?: string | null; pag?: number }) {
    const p = new URLSearchParams(window.location.search);
    const poner = (clave: string, valor: string | null) => {
      if (valor) p.set(clave, valor);
      else p.delete(clave);
    };
    if (cambios.tema !== undefined) poner("tema", cambios.tema ? CLASE_TEMA[cambios.tema] : null);
    if (cambios.letra !== undefined) poner("letra", cambios.letra ? letraAUrl(cambios.letra) : null);
    poner("pag", cambios.pag && cambios.pag > 1 ? String(cambios.pag) : null);
    const consulta = p.toString();
    window.history.replaceState(null, "", consulta ? `?${consulta}` : window.location.pathname);
    setNota(null);
  }

  /** Al cambiar de tema, la letra se queda solo si en el nuevo tiene términos. */
  function elegirTema(nuevo: GlosarioCategoria | null) {
    const sigue = !letra || terminos.some((t) => (!nuevo || t.tema === nuevo) && inicial(t.term) === letra);
    ver({ tema: nuevo, letra: sigue ? undefined : null });
  }

  /** Cambiar de página desde abajo: la lista vuelve a empezar arriba, a la vista. */
  function irAPagina(n: number) {
    ver({ pag: n });
    resumen.current?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
  }

  async function guardar(t: TerminoListado) {
    // Sin sesión no se guarda nada: se dice cómo, junto al término.
    if (!isLoggedIn) {
      sonar("abrir");
      setNota({ term: t.term, tipo: "sesion" });
      return;
    }
    setToggling(t.term);
    setNota(null);
    const estaba = saved.has(t.term);
    try {
      // El POST de /api/terms ALTERNA: guarda si no estaba y quita si estaba.
      // No tiene DELETE (devolvía un 405 y quitar un término fallaba siempre).
      const res = await fetch("/api/terms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ term: t.term, definition: t.def, category: t.tema }),
      });
      if (!res.ok) throw new Error(String(res.status));
      const { saved: ahora } = (await res.json()) as { saved?: boolean };
      // Manda lo que dice el servidor: si se guardó en otra pestaña, se acompasa.
      const guardado = typeof ahora === "boolean" ? ahora : !estaba;
      // Guardar suena a guardado; quitarlo, al interruptor que se apaga.
      sonar(guardado ? "guardado" : "interruptor");
      setSaved((prev) => {
        const next = new Set(prev);
        if (guardado) next.add(t.term);
        else next.delete(t.term);
        return next;
      });
    } catch {
      sonar("error");
      setNota({ term: t.term, tipo: "error" });
    } finally {
      setToggling(null);
    }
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

  /** Los guardados de quien mira, en el orden del diccionario. */
  const guardados = terminos.filter((t) => saved.has(t.term));
  const total = filtrados.length;

  return (
    <>
      {/* ══ 1 · El hero ══ */}
      <section className="pb-franja pb-franja--tinta pb-franja--hero" aria-labelledby="dc-titulo">
        <div className="pb-in dc-hero">
          <div className="dc-hero-texto">
            <h1 id="dc-titulo" className="pb-h1 dc-h1">
              {/* Dos líneas fijas: cada una entra entera en la columna (glosario.css). */}
              <span>Diccionario cripto,</span>{" "}
              <span className="pb-color">sin tecnicismos</span>
            </h1>
            <p className="pb-lead">
              Qué significan market cap, apalancamiento, vesting o stop-loss: <strong>{terminos.length}&nbsp;términos</strong> de
              criptomonedas y trading explicados al grano. Gratis y sin registro.
            </p>

            <BuscadorPopup terminos={terminos} temas={temas} sugeridos={sugeridos} />

            {sugeridos.length > 0 && (
              <div className="dc-sugeridos">
                <span id="dc-sugeridos-rotulo">Para empezar:</span>
                <ul aria-labelledby="dc-sugeridos-rotulo">
                  {sugeridos.map((t) => (
                    <li key={t.slug}>
                      <Link href={`/glosario/${t.slug}`} data-sin-popup>{t.term}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* La cuenta, discreta: aquí se viene a buscar una palabra. */}
            <p className="dc-hero-cuenta">
              <Bookmark size={18} strokeWidth={2.4} aria-hidden="true" />
              {!isLoggedIn ? (
                <span>
                  Con una cuenta gratis guardas tus términos.{" "}
                  <Link href="/register?next=/glosario" className="pb-enlace">Crear mi cuenta</Link>
                </span>
              ) : guardados.length > 0 ? (
                <span>
                  Tienes {guardados.length} {guardados.length === 1 ? "término guardado" : "términos guardados"}.{" "}
                  <Link href="/dashboard#dh-terminos-titulo" className="pb-enlace">Verlos en mi panel</Link>
                </span>
              ) : (
                <span>Pulsa el marcador de cualquier término y lo tendrás guardado en tu panel.</span>
              )}
            </p>
          </div>

          {/* Un término de verdad, tal cual se explica, y lo que añade su ficha. */}
          <aside className="dc-muestra" aria-labelledby="dc-muestra-nombre">
            <div className="dc-muestra-cab">
              <p>Así se explica cada término</p>
              <span className="pb-etiqueta">{muestra.tema}</span>
            </div>
            <h2 id="dc-muestra-nombre" className="dc-muestra-nombre">{muestra.term}</h2>
            <p className="dc-muestra-def">{muestra.def}</p>
            {muestra.preguntas.length > 0 && (
              <>
                <p className="dc-muestra-sub">Y su ficha responde a esto:</p>
                <ul className="dc-muestra-preguntas">
                  {muestra.preguntas.map((p) => <li key={p}>{p}</li>)}
                </ul>
              </>
            )}
            <Tecla href={`/glosario/${muestra.slug}`} color="blanca" data-sin-popup>Leer la ficha completa</Tecla>
          </aside>
        </div>
      </section>

      {/* ══ 2 · El índice ══ Sobre lila y en una hoja blanca, como el
          listado del foro: la página no se queda en blanco de arriba abajo. */}
      <section className="pb-franja pb-franja--lila dc-indice" aria-labelledby="dc-indice-titulo">
        <div className="pb-in">
          <h2 id="dc-indice-titulo" className="pb-h2">
            Todos los términos, <span className="pb-color">de la A a la Z</span>
          </h2>

          <div className="dc-panel">
            <div className="dc-filtros" ref={filtros}>
              <div className="dc-temas" role="group" aria-label="Filtrar por tema">
                <button type="button" className="pb-chip" aria-pressed={!tema} onClick={() => elegirTema(null)}>
                  Todos <small>{terminos.length}</small>
                </button>
                {temas.map((c) => (
                  <button key={c.id} type="button" className="pb-chip" aria-pressed={tema === c.id} onClick={() => elegirTema(c.id)}>
                    {c.label} <small>{terminos.filter((t) => t.tema === c.id).length}</small>
                  </button>
                ))}
              </div>
              {/* `--dc-letras`: cuántas hay, para repartirlas a lo ancho (glosario.css). */}
              <div className="dc-letras" role="group" aria-label="Filtrar por letra" style={{ "--dc-letras": letras.length } as React.CSSProperties}>
                <button type="button" className="dc-letra-boton dc-letra-boton--todas" aria-pressed={!letra} onClick={() => ver({ letra: null })}>
                  Todas
                </button>
                {letras.map((l) => (
                  <button
                    key={l}
                    type="button"
                    className="dc-letra-boton"
                    aria-pressed={letra === l}
                    aria-label={l === "#" ? "Los que empiezan por un número" : `Letra ${l}`}
                    disabled={!conTerminos.has(l)}
                    onClick={() => ver({ letra: l })}
                  >
                    {l}
                  </button>
                ))}
              </div>
            </div>

            {/* Cuántos hay con lo elegido y, si hay algo elegido, cómo volver a
                verlos todos de una vez (si no, eran dos pulsaciones: «Todos» y
                «Todas»). Al cambiar de página se vuelve aquí. */}
            <div className="dc-resumen" ref={resumen}>
              <p className="dc-conteo" aria-live="polite">
                <b>{total} {total === 1 ? "término" : "términos"}</b>
                {tema && <> de {nombreTema.get(tema)}</>}
                {letra && (letra === "#" ? <> que {total === 1 ? "empieza" : "empiezan"} por un número</> : <> con la {letra}</>)}
                {totalPaginas > 1 && <> · página {pagina} de {totalPaginas}</>}
              </p>
              {(tema || letra) && (
                <button type="button" className="dc-quitar" onClick={() => ver({ tema: null, letra: null })}>
                  Quitar filtros
                </button>
              )}
            </div>

            {/*
              Se pintan TODOS los términos y se ocultan los que no tocan en esta
              página, en vez de recortar el array.

              Es deliberado y es por SEO: esta página es el nodo que enlaza a todas
              las fichas del diccionario, el bloque de URLs más grande del sitio. Con
              un `.slice()` solo llegarían al HTML los enlaces de una página y Google
              perdería el resto de golpe. Y la definición de cada uno sigue en la
              página, que es lo que declara el JSON-LD.
            */}
            <ul className="dc-lista">
              {terminos.map((t) => {
                const visible = aLaVista.has(t.slug);
                const estrena = aLaVista.get(t.slug) ?? null;
                const guardado = saved.has(t.term);
                return (
                  <li key={t.slug} className={`dc-fila${estrena ? " dc-fila--letra" : ""}`} hidden={!visible}>
                    {estrena && <span className="dc-letra" aria-hidden="true">{estrena}</span>}
                    <div className="dc-fila-in">
                      <div className="dc-nombre">
                        {/* `data-sin-popup`: aquí la definición ya está a la vista,
                            así que el enlace va directo a la ficha
                            (GlosarioPopupGlobal). Solo enlazan los términos con
                            ficha: el resto daría un 404. El enlace cubre la fila. */}
                        <h3 className="dc-termino">
                          {t.ficha ? <Link href={`/glosario/${t.slug}`} data-sin-popup>{t.term}</Link> : t.term}
                        </h3>
                        <span className={`dc-tema dc-tema--${CLASE_TEMA[t.tema]}`}>{nombreTema.get(t.tema) ?? t.tema}</span>
                      </div>
                      <p className="dc-def">{t.def}</p>
                      {visible && (
                        <div className="dc-acciones">
                          {/* Pintado: el enlace que lleva a la ficha es el nombre. */}
                          {t.ficha && <span className="dc-leer" aria-hidden="true">Leer la ficha</span>}
                          <button
                            type="button"
                            className="dc-guardar"
                            onClick={() => guardar(t)}
                            disabled={toggling === t.term}
                            aria-pressed={guardado}
                            aria-label={guardado ? `Quitar «${t.term}» de guardados` : `Guardar «${t.term}»`}
                            title={!isLoggedIn ? "Guardar (con tu cuenta gratis)" : guardado ? "Quitar de guardados" : "Guardar en mi panel"}
                          >
                            <Bookmark size={19} strokeWidth={2.4} fill={guardado ? "currentColor" : "none"} aria-hidden="true" />
                          </button>
                        </div>
                      )}
                    </div>

                    {visible && nota?.term === t.term && (
                      nota.tipo === "error" ? (
                        <p className="dc-nota dc-nota--mal" role="alert">No se ha podido guardar. Inténtalo de nuevo.</p>
                      ) : (
                        <div className="dc-nota" role="status">
                          <p>Crea tu cuenta gratis y guarda «{t.term}» en tu panel.</p>
                          <Tecla href="/register?next=/glosario" color="naranja" tamano="peq">Crear cuenta gratis</Tecla>
                          <Link href="/login?next=/glosario" className="pb-enlace">Ya tengo cuenta</Link>
                        </div>
                      )
                    )}
                  </li>
                );
              })}
            </ul>

            {totalPaginas > 1 && (
              <nav className="pb-paginas" aria-label="Paginación del diccionario">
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
          </div>
        </div>
      </section>

      {/* ══ 3 · La cuenta ══ En tinta: es la llamada de la página. Sin sesión,
          crearla; con sesión, sus guardados. A quien ha entrado y aún no ha
          guardado ninguno no se le pone delante una franja sin nada que hacer:
          cómo se guarda ya se lo dice el hero. */}
      {(!isLoggedIn || guardados.length > 0) && (
        <section className="pb-franja pb-franja--tinta" aria-labelledby="dc-cuenta-titulo">
          <div className="pb-in dc-cuenta">
            {!isLoggedIn ? (
              <>
                <div>
                  <h2 id="dc-cuenta-titulo" className="pb-h2">
                    Guarda los términos <span className="pb-color">que quieras repasar</span>
                  </h2>
                  <p className="pb-lead">
                    El diccionario se lee entero sin registrarte. Con una cuenta gratis, el marcador de cada término lo
                    guarda en tu panel.
                  </p>
                  {registro}
                </div>
                {/* Lo que da la cuenta gratuita, comprobado en el código: guardar
                    términos (/api/terms), el quiz de las guías (GuideQuizCuenta) y
                    la calculadora sin el tope de quien no ha entrado. */}
                <div className="pb-tarjeta pb-ventajas">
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
              </>
            ) : (
              <>
                <div>
                  <h2 id="dc-cuenta-titulo" className="pb-h2">
                    Tus términos, <span className="pb-color">siempre a mano</span>
                  </h2>
                  {/* Cuántos son ya lo dicen el hero y la tarjeta de al lado. */}
                  <p className="pb-lead">
                    Lo que marcas aquí se queda en tu panel, para repasarlo cuando quieras.
                  </p>
                  <Tecla href="/dashboard#dh-terminos-titulo" color="amarillo" className="dc-cuenta-boton">Ver mis términos guardados</Tecla>
                </div>
                <div className="pb-tarjeta pb-ventajas">
                  <h3 className="pb-h3 dc-ventajas-cab">
                    Tus guardados <span>{guardados.length}</span>
                  </h3>
                  <ul>
                    {guardados.slice(0, 5).map((t) => (
                      <li key={t.slug} className="dc-ventajas-termino">
                        {t.ficha ? <Link href={`/glosario/${t.slug}`} data-sin-popup>{t.term}</Link> : <b>{t.term}</b>}
                        <span className={`dc-tema dc-tema--${CLASE_TEMA[t.tema]}`}>{nombreTema.get(t.tema) ?? t.tema}</span>
                      </li>
                    ))}
                    {guardados.length > 5 && <li className="dc-ventajas-mas">y {guardados.length - 5} más en tu panel</li>}
                  </ul>
                </div>
              </>
            )}
          </div>
        </section>
      )}
    </>
  );
}
