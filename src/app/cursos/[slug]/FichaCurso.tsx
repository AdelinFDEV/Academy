import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { Award, CalendarCheck, Check, Crown, Lock } from "lucide-react";
import { PASOS } from "@/components/aula/ComoFunciona";
import Tecla, { type TamanoTecla } from "@/components/cuaderno/Tecla";
import DisclaimerRiesgo from "@/components/DisclaimerRiesgo";
import Footer from "@/components/Footer";
import BotonPremium from "@/components/pub/BotonPremium";
import SiteNav from "@/components/SiteNav";
import TarjetaPremium from "@/components/TarjetaPremium";
import Termino from "@/components/Termino";
import type { CursoCompleto, CursoResumen, DatosAlumno, Sesion } from "@/lib/cursos";
import {
  duracion, fechaLarga, formatoNota, minutosTotales, NOTA_MINIMA_FINAL, notaCertificado, PESO_FINAL, PESO_MODULOS,
  type EstadoCurso,
} from "@/lib/cursos-progreso";
import type { CursoSeo } from "@/lib/cursos-seo";
import { SITE_URL } from "@/lib/site";
import { PREMIUM_PRICE_EUR, precioEur } from "@/lib/stripe";
import { caminoDe, cuandoRepetir, notaCorta, type Camino, type EstadoNodo, type ParadaExamen, type ParadaModulo } from "../camino";
import PortadaCurso from "../PortadaCurso";
import TarjetaCurso from "../TarjetaCurso";
import BarraCompra from "@/components/pub/BarraCompra";
import DatosCertificado from "./DatosCertificado";

/**
 * La ficha pública de un curso, solo la parte que se pinta. Rehecha desde cero
 * el 25-12-2026 en el estilo de las páginas públicas (ESTILO-PUBLICO.md):
 * franjas a todo el ancho, titulares en dos colores, líneas finas y ningún
 * dibujo. Del estilo anterior solo queda la portada del curso (PortadaCurso).
 *
 * Es UNA página para todo el mundo. Según quién mira cambian las llamadas y,
 * para quien ya tiene algo hecho, aparece su progreso:
 *  · sin sesión o sin Premium → el botón de Premium, con el precio al lado
 *    (sin sesión, además, entrar o la cuenta gratis como salidas discretas);
 *  · Premium → el botón que abre el aula: empezar, continuar o su certificado;
 *  · con algo hecho (también quien dejó Premium) → su porcentaje en el hero y,
 *    en el temario, cómo lleva cada módulo y cada examen.
 *
 * Las franjas, de arriba abajo:
 *  1. Hero (tinta): qué es, la llamada y, al lado, la portada con las cifras
 *     del curso sobre su color: módulos, lecciones, exámenes, la duración
 *     (el total y de dónde sale), el certificado y la fecha de revisión.
 *  2. Lo que sabrás hacer al terminar: la descripción y los objetivos (en
 *     una columna, los objetivos se pintan antes: cursos.css).
 *  3. Para quién es y para quién no (solo con `CURSO_SEO[slug].para`).
 *  4. Al día (solo con `CURSO_SEO[slug].alDia`).
 *  5. El temario completo: EL CAMINO del curso (`camino.ts`), módulo a módulo
 *     con todas sus lecciones y su examen, el examen final y el certificado.
 *     Con progreso, cada parada dice cómo la lleva el alumno. Debajo, la
 *     llamada de mitad de página.
 *  6. Cómo se aprueba y el certificado (tinta), con la muestra de lo que ve
 *     quien lo comprueba, o con el suyo si ya lo tiene.
 *  7. Preguntas frecuentes (solo con `CURSO_SEO[slug].faq`) y el descargo.
 *  8. La tarjeta Premium.
 *
 * Los datos los lee `page.tsx`; aquí no hay ninguna consulta, así que lo que
 * se ve depende únicamente de lo que llega por props. **Ni una cifra escrita a
 * mano**: salen del curso, de `cursos-progreso.ts` (las reglas del aula) y de
 * `PASOS` (ComoFunciona.tsx), que describe lo que el aula hace de verdad.
 *
 * El color del curso (`curso.color`, `--c`) pone los acentos: tal cual sobre
 * la tinta y oscurecido (`--fc-o`, cursos.css) sobre claro, que es como pasa
 * el contraste con los ocho.
 *
 * No hay lecciones de muestra: el aula exige Premium (`contextoAula`), así que
 * la ficha no anuncia ninguna. El texto de las lecciones NO llega aquí nunca:
 * `CursoCompleto` trae títulos, resúmenes y minutos, no `contenido`.
 */

interface Props {
  c: CursoCompleto;
  sesion: Sesion | null;
  alumno: DatosAlumno | null;
  progreso: EstadoCurso | null;
  seo?: CursoSeo;
  /** Cuántos cursos hay publicados: todos entran en la misma suscripción. */
  totalCursos: number;
  /** Otros cursos publicados, para enseñarlos antes del precio. Como mucho, tres. */
  otros: CursoResumen[];
}

// El precio sale de la misma constante que cobra Stripe: nunca a mano.
const PRECIO = precioEur(PREMIUM_PRICE_EUR);

/** Espacio duro, entre una cifra y su unidad. */
const NBSP = "\u00a0";

const dos = (n: number) => String(n).padStart(2, "0");

/** «5 h 14 min», con espacios duros: una duración no se parte entre dos renglones. */
const tiempo = (minutos: number) => duracion(minutos).replaceAll(" ", NBSP);

/**
 * Pega cada raya de inciso a la palabra que acompaña (con U+2060, que no se
 * ve ni ocupa): sin él, el navegador puede dejar la raya de cierre sola al
 * principio del renglón («…del day trading / — y cada módulo»), y en el móvil
 * pasaba. Los textos vienen de la base de datos, así que se arregla al pintar.
 */
const rayas = (texto: string) => texto.replace(/—(?=[^\s—])/g, "—\u2060").replace(/(?<=[^\s—])—/g, "\u2060—");

/**
 * De cuántas letras en adelante el titular se pinta un punto más pequeño
 * (cursos.css): «Cómo leer CoinMarketCap y CoinGecko» al tamaño de «Seguridad
 * cripto» ocupaba cuatro líneas y bajaba el botón.
 */
const TITULO_LARGO = 26;

/**
 * Enlaza al diccionario la PRIMERA aparición de cada término de `mapa` en
 * `texto`. `usados` se comparte entre todos los textos de la página, en el
 * orden en que se pintan, para que cada término se enlace una sola vez.
 */
function conTerminos(texto: string, mapa: Record<string, string> | undefined, usados: Set<string>): ReactNode {
  if (!mapa) return texto;
  const partes: ReactNode[] = [];
  let resto = texto;
  for (;;) {
    let mejor: { termino: string; i: number } | null = null;
    for (const termino of Object.keys(mapa)) {
      if (usados.has(termino)) continue;
      const i = resto.indexOf(termino);
      if (i > -1 && (!mejor || i < mejor.i || (i === mejor.i && termino.length > mejor.termino.length))) {
        mejor = { termino, i };
      }
    }
    if (!mejor) break;
    usados.add(mejor.termino);
    partes.push(resto.slice(0, mejor.i));
    partes.push(<Termino key={mejor.termino} slug={mapa[mejor.termino]}>{mejor.termino}</Termino>);
    resto = resto.slice(mejor.i + mejor.termino.length);
  }
  if (partes.length === 0) return texto;
  partes.push(resto);
  return partes;
}

/**
 * Qué dice cada estado de un examen, para quien lleva el curso: la etiqueta
 * (dos o tres palabras) y, si hace falta, la frase que la explica, que va
 * fuera de la etiqueta. Una frase entera dentro de un bloque de color ocupaba
 * tres renglones en el móvil.
 */
function estadoExamen(e: ParadaExamen, bloqueado: string): { texto: string; detalle?: string } {
  if (e.nodo === "hecho" && e.nota !== null) return { texto: `Aprobado con un ${formatoNota(e.nota)}` };
  if (e.espera) {
    return {
      texto: `Suspendido con un ${formatoNota(e.espera.ultimaNota)}`,
      detalle: `Podrás repetirlo a partir del ${cuandoRepetir(e.espera.disponibleEn)}.`,
    };
  }
  if (e.nodo === "actual" || e.nodo === "abierto") return { texto: "Disponible: ya puedes hacerlo" };
  return { texto: "Bloqueado", detalle: bloqueado };
}

/**
 * Cómo lleva el alumno un módulo, en dos o tres palabras, para su etiqueta.
 * Manda el examen: es lo que abre el módulo siguiente, y un suspenso se tiene
 * que ver sin desplegar nada.
 */
function estadoModulo(p: ParadaModulo): { tono: EstadoNodo; texto: string } {
  if (p.examen.nodo === "hecho" && p.examen.nota !== null) return { tono: "hecho", texto: `Aprobado con un ${formatoNota(p.examen.nota)}` };
  if (p.examen.nodo === "espera") return { tono: "espera", texto: "Examen suspendido" };
  if (p.examen.nodo === "actual") return { tono: "actual", texto: "Te toca el examen" };
  if (p.nodo === "actual") return { tono: "actual", texto: "Vas por aquí" };
  if (p.nodo === "hecho") return p.examen.nodo === "abierto" ? { tono: "abierto", texto: "Examen disponible" } : { tono: "hecho", texto: "Lecciones completadas" };
  if (p.nodo === "abierto") return { tono: "abierto", texto: "Abierto" };
  return { tono: "bloq", texto: "Bloqueado" };
}

/** El examen suspendido que el alumno está esperando para repetir, si hay alguno. */
function examenEnEspera(camino: Camino): { cual: string; espera: NonNullable<ParadaExamen["espera"]> } | null {
  for (const p of camino.modulos) {
    if (p.examen.espera) return { cual: `el examen del módulo ${p.modulo.orden}`, espera: p.examen.espera };
  }
  return camino.final.espera ? { cual: "el examen final", espera: camino.final.espera } : null;
}

/** La etiqueta de un estado: color y texto. El candado, solo en lo bloqueado. */
function Estado({ tono, children }: { tono: EstadoNodo; children: ReactNode }) {
  return (
    <span className={`fc-estado fc-estado--${tono}`}>
      {tono === "hecho" && <Check size={13} strokeWidth={3.4} aria-hidden="true" />}
      {tono === "bloq" && <Lock size={12} strokeWidth={2.8} aria-hidden="true" />}
      {children}
    </span>
  );
}

/** Cómo lleva el alumno un examen: su etiqueta y, al lado, lo que la explica. */
function EstadoDeExamen({ examen, bloqueado }: { examen: ParadaExamen; bloqueado: string }) {
  const { texto, detalle } = estadoExamen(examen, bloqueado);
  return (
    <p className="fc-estado-linea">
      <Estado tono={examen.nodo}>{texto}</Estado>
      {detalle && <span>{detalle}</span>}
    </p>
  );
}

export default function FichaCurso({ c, sesion, alumno, progreso, seo, totalCursos, otros }: Props) {
  const { curso, modulos } = c;
  const slug = curso.slug;
  const ruta = `/cursos/${slug}`;
  const terminosUsados = new Set<string>();
  const enlazar = (texto: string) => conTerminos(rayas(texto), seo?.terminos, terminosUsados);

  // El <h1>: el nombre que busca la gente si la ficha lo trae aparte (CURSO_SEO).
  const titulo = seo?.h1 ?? curso.titulo;
  const lecciones = modulos.reduce((t, m) => t + m.lecciones.length, 0);
  const examenes = modulos.length + 1;
  // La duración: el catálogo enseña la de las lecciones y el JSON-LD (page.tsx)
  // declara el total, con los exámenes. La ficha da las tres cifras, para que
  // quien llega de /cursos reconozca la suya y vea de dónde sale la otra.
  const total = minutosTotales(modulos);
  const minutosLecciones = modulos.reduce((t, m) => t + m.lecciones.reduce((s, l) => s + l.minutos, 0), 0);
  const minutosExamenes = total - minutosLecciones;
  const cert = alumno?.certificado ?? null;
  const camino = caminoDe(modulos, progreso, !!cert);
  const premium = !!sesion?.esPremium;

  // Dónde está el certificado del alumno: en el aula si es Premium; si dejó
  // de serlo, en su vitrina del panel (lo ganado se descarga siempre).
  const hrefCert = premium ? `/aula/${slug}/certificado` : "/dashboard/certificados";
  const hrefAula = `/aula/${slug}`;

  // Lo que hace el botón de quien puede entrar al aula. Con el curso aprobado,
  // arriba manda su certificado; más abajo, la puerta es volver al aula (el
  // certificado ya tiene su botón en el temario y en su sección).
  const alAula = { href: hrefAula, texto: cert ? "Entrar al curso" : progreso ? "Continuar el curso" : "Empezar el curso" };
  const entrar = cert ? { href: hrefCert, texto: "Ver tu certificado" } : alAula;

  // Por dónde va: el examen que espera para repetir o, si no, lo siguiente.
  const enEspera = examenEnEspera(camino);
  const sig = progreso?.siguiente ?? null;
  const siguiente = !sig ? null : sig.tipo === "final" ? "el examen final" : sig.tipo === "examen" ? `el examen del módulo ${sig.moduloOrden}` : `«${sig.titulo}»`;

  // Qué módulo sale desplegado: el de la lección o el examen que toca (también
  // si está suspendido y hay que esperar); sin progreso, el primero.
  const desplegado =
    camino.modulos.find((p) => p.nodo === "actual" || p.examen.nodo === "actual" || p.examen.nodo === "espera")?.modulo.id ?? modulos[0]?.id;

  // Los demás cursos publicados entran en la misma suscripción.
  const otrosCursos = totalCursos - (curso.published ? 1 : 0);

  // Las franjas de en medio alternan lila y blanco, falte la que falte: las
  // opcionales (para quién, al día) no pueden dejar dos seguidas iguales.
  let turno = 0;
  const franja = () => (turno++ % 2 === 0 ? "pb-franja pb-franja--lila" : "pb-franja");

  // La muestra del certificado: las notas se calculan con la fórmula de verdad.
  // El código lleva O, L, 0 y 1, que los de verdad no usan (`codigoCertificado`,
  // cursos-examen.ts): se lee como ejemplo y nunca coincide con el de nadie.
  const ejemplo = { codigo: "EJEMPLO001", examen: 9, ...notaCertificado([8.4], 9) };
  const sitio = SITE_URL.replace(/^https?:\/\//, "");
  const pesoModulos = Math.round(PESO_MODULOS * 100);
  const pesoFinal = Math.round(PESO_FINAL * 100);

  // Lo que este curso añade a cada paso de «cómo funciona»: sus propias cifras.
  const preguntasModulo = modulos.length > 0 && modulos.every((m) => m.preguntas_examen === modulos[0].preguntas_examen) ? modulos[0].preguntas_examen : null;
  const datoDelPaso: (string | null)[] = [
    null,
    null,
    preguntasModulo !== null
      ? `En este curso: ${modulos.length} ${modulos.length === 1 ? "examen" : "exámenes"} de ${preguntasModulo} preguntas, elegidas al azar.`
      : null,
    `En este curso: ${curso.preguntas_final} preguntas de todo el temario.`,
  ];

  /**
   * La llamada a la acción, la misma en el hero y a mitad de página. Quien es
   * Premium entra al aula; el resto ve el botón de Premium con el precio al
   * lado. /api/checkout manda primero al registro si no hay sesión y vuelve
   * solo al pago: un paso menos que pasar por /premium.
   */
  const llamada = (tamano: TamanoTecla, enHero: boolean) => {
    if (premium) {
      return (
        <>
          <div className="pb-compra">
            {enHero ? (
              <>
                <Tecla href={entrar.href} color="amarillo" tamano={tamano}>{entrar.texto}</Tecla>
                {/* Con el certificado, la segunda puerta: volver al curso. */}
                {cert && <Tecla href={alAula.href} color="blanca" tamano={tamano}>{alAula.texto}</Tecla>}
              </>
            ) : (
              <Tecla href={alAula.href} color="amarillo" tamano={tamano}>{alAula.texto}</Tecla>
            )}
          </div>
          {/* En el hero, por dónde va: lo suspendido que espera, lo siguiente o,
              sin nada hecho, que el curso ya es suyo. */}
          {enHero && (
            <p className="fc-nota">
              {cert ? (
                <><b>Aprobado con un {formatoNota(cert.nota_final)}.</b> Puedes rehacerlo en el aula para mejorar la nota.</>
              ) : enEspera ? (
                <>
                  <b>Has suspendido {enEspera.cual}.</b> Podrás repetirlo a partir del {cuandoRepetir(enEspera.espera.disponibleEn)}.
                </>
              ) : progreso ? (
                <><b>Llevas el {progreso.porcentaje}{NBSP}%.</b>{siguiente && <> Siguiente: {siguiente}.</>}</>
              ) : (
                <><b>Ya lo tienes:</b> va incluido en tu suscripción.</>
              )}
            </p>
          )}
        </>
      );
    }
    return (
      <div className="pb-compra" data-compra>
        {/* «Para seguir», solo a quien lo dejó a medias: con el curso aprobado no hay nada que seguir. */}
        <BotonPremium tamano={tamano}>{sesion && progreso && !cert ? "Hazte Premium para seguir" : "Hazte Premium"}</BotonPremium>
        <div className="pb-precio">
          <strong>{PRECIO}</strong> <span>al mes</span>
          <small>{otrosCursos > 0 ? `Entran los ${totalCursos} cursos. Sin permanencia.` : "Sin permanencia. Cancelas cuando quieras."}</small>
        </div>
      </div>
    );
  };

  return (
    <div className="blog-page pb">
      <SiteNav user={!!sesion} isPremium={sesion?.esPremium} userName={sesion?.nombre} isAdmin={sesion?.esAdmin} />

      <main className="pb-main fc" style={{ "--c": curso.color } as CSSProperties}>
        {/* ── 1 · El hero: qué es, la llamada y, al lado, el curso en cifras ── */}
        <section className="pb-franja pb-franja--tinta pb-franja--hero" aria-labelledby="fc-titulo">
          <div className="pb-in">
            {!curso.published && (
              <p className="fc-borrador">Borrador: solo lo ves tú, como admin. No está en el catálogo ni en el sitemap.</p>
            )}

            <div className="fc-hero">
              <div className="fc-hero-texto">
                {/* Las migas, dentro de la columna: así la ficha de al lado sube
                    hasta arriba y el hero no pierde una franja vacía. */}
                <nav aria-label="Migas de pan">
                  <ol className="pb-migas">
                    <li><Link href="/">Inicio</Link></li>
                    <li><Link href="/cursos">Cursos</Link></li>
                    <li aria-current="page">{curso.titulo}</li>
                  </ol>
                </nav>

                {/* Una lista y no un párrafo, como el precio y las cifras de más
                    abajo: el primer <p> de la página tiene que ser la descripción
                    del curso, que es la que lleva la consulta (check:seo lo mide). */}
                <ul className="fc-etiquetas">
                  <li className="pb-etiqueta pb-etiqueta--premium">
                    <Crown size={13} strokeWidth={2.4} fill="currentColor" aria-hidden="true" /> Premium
                  </li>
                  <li className="pb-etiqueta pb-etiqueta--clara">Curso online</li>
                  <li className="pb-etiqueta pb-etiqueta--clara"><span className="sr-only">Nivel </span>{curso.nivel}</li>
                </ul>

                {/* El nombre y, en el color del curso, lo que se aprende. */}
                <h1 id="fc-titulo" className={`pb-h1 fc-titulo${titulo.length > TITULO_LARGO ? " fc-titulo--largo" : ""}`}>
                  {titulo}
                  {curso.subtitulo && <> <span className="fc-sub">{curso.subtitulo}</span></>}
                </h1>

                {llamada("grande", true)}

                {/* A quien dejó Premium, lo que ganó sigue a mano. */}
                {sesion && !premium && cert && (
                  <ul className="pb-otras">
                    <li>
                      Aprobado con un {formatoNota(cert.nota_final)}.{" "}
                      <Link href={hrefCert} className="pb-enlace">Ver tu certificado</Link>
                    </li>
                  </ul>
                )}
                {/* Solo para quien no ha entrado: la puerta de quien ya paga y,
                    para quien no se decide, el temario (una cuenta gratis no
                    abre el curso: ofrecerla aquí distraía, 27-12-2026). */}
                {!sesion && (
                  <ul className="pb-otras">
                    <li>
                      ¿Ya eres Premium?{" "}
                      <Link href={`/login?next=${encodeURIComponent(ruta)}`} className="pb-enlace">Inicia sesión</Link>
                    </li>
                    <li>
                      ¿Aún no te decides?{" "}
                      <a href="#fc-temario" className="pb-enlace">Mira el temario<span className="pb-flecha" aria-hidden="true">↓</span></a>
                    </li>
                  </ul>
                )}
              </div>

              {/* El curso, a la derecha: su portada y, sobre su color, sus cifras.
                  Con algo hecho, también el progreso del alumno. La portada se
                  recorta a lo alto (cursos.css), así que se pide más ancha que
                  su caja: de ahí los `sizes`. */}
              <aside className="fc-ficha" aria-label="El curso, en cifras">
                <div className="fc-portada">
                  <PortadaCurso
                    slug={slug}
                    titulo={curso.titulo}
                    priority
                    sizes="(max-width: 1023px) 100vw, (min-width: 2400px) 980px, (min-width: 1600px) 810px, 640px"
                  />
                </div>
                <div className="fc-ficha-cuerpo">
                  <ul className="fc-cifras">
                    <li><b>{modulos.length}</b> <span>{modulos.length === 1 ? "módulo" : "módulos"}</span></li>
                    <li><b>{lecciones}</b> <span>{lecciones === 1 ? "lección" : "lecciones"}</span></li>
                    <li><b>{examenes}</b> <span>exámenes</span></li>
                  </ul>
                  <div className="fc-horas">
                    <b>{tiempo(total)}</b>{" "}
                    <span>
                      en total: {tiempo(minutosLecciones)} de lecciones y {tiempo(minutosExamenes)} de exámenes
                    </span>
                  </div>

                  {progreso && (
                    <div className="fc-progreso">
                      <p className="fc-progreso-cab">
                        <span>Tu progreso</span>
                        <strong>{progreso.porcentaje}{NBSP}%</strong>
                      </p>
                      <span
                        className="fc-barra"
                        role="progressbar"
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-valuenow={progreso.porcentaje}
                        aria-label={`Tu progreso en ${curso.titulo}`}
                      >
                        <i style={{ width: `${progreso.porcentaje}%` }} />
                      </span>
                      <p className="fc-progreso-pie">
                        {progreso.leccionesHechas} de {progreso.leccionesTotales} lecciones
                      </p>
                    </div>
                  )}

                  {/* Lo que te llevas y de cuándo es el contenido. Una lista y no
                      párrafos, por lo mismo que las etiquetas de arriba. */}
                  <ul className="fc-ficha-pie">
                    <li>
                      <Award size={17} strokeWidth={2.2} aria-hidden="true" />
                      <span><b>Certificado verificable</b>, con tu nombre y tu nota</span>
                    </li>
                    {curso.revisado && (
                      <li>
                        <CalendarCheck size={17} strokeWidth={2.2} aria-hidden="true" />
                        <span>Revisado el <time dateTime={curso.revisado}>{fechaLarga(new Date(curso.revisado))}</time></span>
                      </li>
                    )}
                  </ul>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* ── 2 · De qué va y lo que sabrás hacer al terminar ── */}
        {(curso.objetivos.length > 0 || curso.descripcion) && (
          <section className={`${franja()} fc-formas`} aria-labelledby="fc-objetivos">
            <div className="pb-in">
              <div className={`fc-sabras${curso.objetivos.length > 0 ? "" : " fc-sabras--sola"}`}>
                <div className="fc-sabras-lado">
                  <h2 id="fc-objetivos" className="pb-h2">
                    {curso.objetivos.length > 0 ? (
                      <>Lo que sabrás hacer <span className="pb-color">al terminar</span></>
                    ) : (
                      <>De qué va <span className="pb-color">el curso</span></>
                    )}
                  </h2>
                  {curso.descripcion && (() => {
                    // La primera frase dice para quién es: va destacada. El resto
                    // sigue en el mismo <p> (es el que lleva la consulta) y en el
                    // móvil se pliega tras «Leer más», sin JavaScript (cursos.css).
                    const corte = curso.descripcion.indexOf(". ");
                    const primera = corte > 0 ? curso.descripcion.slice(0, corte + 1) : curso.descripcion;
                    const resto = corte > 0 ? curso.descripcion.slice(corte + 2) : "";
                    return (
                      <>
                        {resto && <input type="checkbox" id="fc-desc-ver" className="fc-desc-ver sr-only" aria-label="Leer la descripción entera" />}
                        <p className="fc-desc">
                          <strong className="fc-desc-primera">{enlazar(primera)}</strong>
                          {resto && <> <span className="fc-desc-resto">{enlazar(resto)}</span></>}
                        </p>
                        {resto && <label htmlFor="fc-desc-ver" className="fc-desc-mas" aria-hidden="true"><span>Leer más</span><span>Leer menos</span></label>}
                      </>
                    );
                  })()}
                </div>
                {curso.objetivos.length > 0 && (
                  <ol className="fc-objetivos">
                    {curso.objetivos.map((o, i) => (
                      <li key={o}>
                        <span className="fc-objetivo-num" aria-hidden="true">{dos(i + 1)}</span>
                        <p>{enlazar(o)}</p>
                      </li>
                    ))}
                  </ol>
                )}
              </div>
            </div>
          </section>
        )}

        {/* ── 3 · Para quién es, y para quién no ── */}
        {seo?.para && (
          <section className={franja()} aria-labelledby="fc-para">
            <div className="pb-in">
              <header className="fc-cab">
                <h2 id="fc-para" className="pb-h2">
                  Para quién es este curso, <span className="pb-color">y para quién no</span>
                </h2>
              </header>
              <div className="fc-para">
                <div>
                  <h3 className="pb-h3">Te sirve si…</h3>
                  <ul className="fc-filas fc-filas--si">
                    {seo.para.si.map((t) => <li key={t}>{enlazar(t)}</li>)}
                  </ul>
                </div>
                <div>
                  <h3 className="pb-h3">No es para ti si…</h3>
                  <ul className="fc-filas fc-filas--no">
                    {seo.para.no.map((t) => <li key={t}>{enlazar(t)}</li>)}
                  </ul>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ── 4 · Al día: lo reciente que el temario ya recoge ── */}
        {seo?.alDia && (
          <section className={franja()} aria-labelledby="fc-aldia">
            <div className="pb-in">
              <header className="fc-cab">
                <h2 id="fc-aldia" className="pb-h2">
                  Al día a {seo.alDia.fecha}: <span className="pb-color fc-bloque">lo que ya recoge el temario</span>
                </h2>
                <p className="pb-lead">Lo más reciente, ya dentro de las lecciones.</p>
              </header>
              <ul className="fc-aldia">
                {seo.alDia.puntos.map((p) => <li key={p}>{enlazar(p)}</li>)}
              </ul>
            </div>
          </section>
        )}

        {/* ── 5 · El temario: el camino del curso, módulo a módulo ── */}
        <section className={franja()} aria-labelledby="fc-temario">
          <div className="pb-in">
            <header className="fc-cab">
              <h2 id="fc-temario" className="pb-h2">
                El temario completo:{" "}
                <span className="pb-color fc-bloque">
                  {modulos.length}{NBSP}{modulos.length === 1 ? "módulo" : "módulos"} y{NBSP}{lecciones}{NBSP}{lecciones === 1 ? "lección" : "lecciones"}
                </span>
              </h2>
              <p className="pb-lead">
                Van en orden: cada módulo se abre al aprobar el examen del anterior.{" "}
                {premium
                  ? "Despliega un módulo para ver sus lecciones."
                  : "Aquí ves de qué trata cada lección; su contenido se abre con Premium."}
              </p>
            </header>

            <ol className="fc-temario">
              {camino.modulos.map((p, i) => {
                const m = p.modulo;
                const minutosMod = m.lecciones.reduce((t, l) => t + l.minutos, 0);
                const ultimo = i === camino.modulos.length - 1;
                // Con progreso, cómo lleva el módulo. Sin él, a quien ya puede
                // entrar se le dice por dónde se empieza.
                const estado = camino.conProgreso
                  ? estadoModulo(p)
                  : premium && p.nodo === "actual"
                    ? { tono: "actual" as const, texto: "Empieza aquí" }
                    : null;
                const nLecciones = `${m.lecciones.length} ${m.lecciones.length === 1 ? "lección" : "lecciones"}`;
                return (
                  <li key={m.id}>
                    <details className="fc-mod" open={m.id === desplegado}>
                      <summary>
                        <span className="fc-mod-num" aria-hidden="true">{dos(m.orden)}</span>
                        <h3 className="fc-mod-titulo"><span className="sr-only">Módulo {m.orden}: </span>{m.titulo}</h3>
                        {m.descripcion && <span className="fc-mod-desc">{rayas(m.descripcion)}</span>}
                        <span className="fc-mod-meta">
                          <span>{p.hechas !== null ? `${p.hechas} de ${nLecciones}` : nLecciones} · {tiempo(minutosMod)}</span>
                          {estado && <Estado tono={estado.tono}>{estado.texto}</Estado>}
                        </span>
                        <span className="fc-mod-mas" aria-hidden="true" />
                      </summary>

                      <div className="fc-mod-cuerpo">
                        <ol className="fc-lecciones">
                          {m.lecciones.map((l, j) => {
                            const hecha = !!alumno?.completadas.has(l.id);
                            return (
                              <li key={l.id}>
                                <span className="fc-leccion-num">{m.orden}.{j + 1}</span>
                                <span className="fc-leccion-texto">
                                  <b>{l.titulo}</b>
                                  {l.resumen && <span>{rayas(l.resumen)}</span>}
                                </span>
                                <span className="fc-leccion-min">
                                  {hecha && (
                                    <span className="fc-leccion-hecha">
                                      <Check size={13} strokeWidth={3.6} aria-hidden="true" />
                                      <span className="sr-only">Completada · </span>
                                    </span>
                                  )}
                                  {tiempo(l.minutos)}
                                </span>
                              </li>
                            );
                          })}
                        </ol>

                        {/* Su examen: lo que abre el módulo siguiente. */}
                        <div className="fc-examen">
                          <p className="fc-examen-texto">
                            <b>Examen del módulo {m.orden}</b>
                            <span>
                              {m.preguntas_examen} preguntas al azar · se aprueba con un {notaCorta(m.nota_minima)} · abre{" "}
                              {ultimo ? "el examen final" : "el módulo siguiente"}
                            </span>
                          </p>
                          {camino.conProgreso && (
                            <EstadoDeExamen examen={p.examen} bloqueado="Se abre al completar todas las lecciones del módulo." />
                          )}
                        </div>
                      </div>
                    </details>
                  </li>
                );
              })}
            </ol>

            {/* El final del camino: el examen final y, con él, el certificado. */}
            <div className="fc-fin">
              <div className="fc-fin-parte">
                <p className="fc-fin-rotulo">El último paso</p>
                <h3 className="pb-h3">Examen final</h3>
                <p>
                  {curso.preguntas_final} preguntas de todo el curso · se aprueba con un {notaCorta(NOTA_MINIMA_FINAL)}
                </p>
                {camino.conProgreso && <EstadoDeExamen examen={camino.final} bloqueado="Se abre al aprobar todos los módulos." />}
              </div>
              <div className="fc-fin-parte">
                <p className="fc-fin-rotulo">La meta</p>
                <h3 className="pb-h3">Tu certificado y el logro «{curso.logro}»</h3>
                {cert ? (
                  <>
                    <Estado tono={camino.meta}>Conseguido con un {formatoNota(cert.nota_final)}</Estado>
                    <p className="fc-fin-accion">
                      <Tecla href={hrefCert} color="amarillo" tamano="peq">Ver tu certificado</Tecla>
                    </p>
                  </>
                ) : (
                  <p>Al aprobar el examen final: tu certificado con tu nombre y tu nota, y el logro en tu perfil.</p>
                )}
              </div>
            </div>

            {/* La llamada de mitad de página. */}
            <div className="pb-cta">
              <p className="pb-cta-texto">
                {premium ? (
                  cert ? (
                    <>
                      <b>Curso terminado.</b> Tu certificado y tu logro ya son tuyos. Puedes volver al curso cuando quieras,
                      y rehacerlo para mejorar la nota.
                    </>
                  ) : progreso ? (
                    <>
                      <b>Sigue por donde lo dejaste.</b> Llevas el {progreso.porcentaje}{NBSP}%: {progreso.leccionesHechas} de{" "}
                      {progreso.leccionesTotales} lecciones.
                    </>
                  ) : (
                    <>
                      <b>Este curso ya es tuyo.</b> Elige tu ritmo y empieza por el primer módulo. Puedes cambiar el ritmo
                      cuando quieras.
                    </>
                  )
                ) : (
                  <>
                    <b>
                      {lecciones} {lecciones === 1 ? "lección" : "lecciones"} y {examenes} exámenes, con una sola suscripción.
                    </b>{" "}
                    Premium incluye también{" "}
                    {otrosCursos > 0 && (
                      <>
                        <Link href="/cursos" className="pb-enlace">
                          {otrosCursos === 1 ? "el otro curso" : `los otros ${otrosCursos} cursos`}
                        </Link>
                        ,{" "}
                      </>
                    )}
                    el Portfolio Adelin, el Diario de Trading y participar en el foro.{" "}
                    <Link href="/premium" className="pb-enlace">Ver todo lo que incluye</Link>
                  </>
                )}
              </p>
              {llamada("normal", false)}
            </div>
          </div>
        </section>

        {/* ── 6 · Cómo se aprueba, y el certificado ── */}
        <section className="pb-franja pb-franja--tinta" aria-labelledby="fc-cert">
          <div className="pb-in">
            <div className="fc-cert">
              <div className="fc-cert-texto">
                <h2 id="fc-cert" className="pb-h2">
                  Cómo se aprueba, <span className="pb-color fc-bloque">y tu certificado</span>
                </h2>
                <ol className="fc-pasos">
                  {PASOS.map((paso, i) => (
                    <li key={paso.titulo}>
                      <span className="fc-paso-num" aria-hidden="true">{dos(i + 1)}</span>
                      <div>
                        <h3 className="fc-paso-titulo">{paso.titulo}</h3>
                        <p>{paso.texto}</p>
                        {datoDelPaso[i] && <p className="fc-paso-dato">{datoDelPaso[i]}</p>}
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="fc-cert-lado">
                {cert ? (
                  /* Quien ya lo aprobó ve el suyo, no la muestra. */
                  <div className="fc-muestra">
                    <p className="fc-muestra-barra">
                      <Lock size={14} strokeWidth={2.6} aria-hidden="true" />
                      <Link href={`/cursos/verificar/${cert.codigo}`} className="fc-muestra-url">
                        {sitio}<span className="fc-muestra-ruta">/cursos/verificar/<b>{cert.codigo}</b></span>
                      </Link>
                      <span className="pb-etiqueta pb-etiqueta--gratis">El tuyo</span>
                    </p>
                    <div className="fc-muestra-hoja">
                      <p className="vc-ok">
                        <span className="vc-sello" aria-hidden="true"><Check size={20} strokeWidth={3.4} /></span>
                        <span><strong>Certificado auténtico</strong> Emitido por AdelinBTC Academy</span>
                      </p>
                      <DatosCertificado
                        nombre={cert.nombre}
                        curso={curso.titulo}
                        notaFinal={cert.nota_final}
                        notaModulos={cert.nota_modulos}
                        notaExamen={cert.nota_examen}
                        fecha={new Date(cert.created_at)}
                        codigo={cert.codigo}
                      />
                      <p className="fc-muestra-accion">
                        <Tecla href={hrefCert} color="amarillo" ancho>Ver tu certificado</Tecla>
                      </p>
                    </div>
                  </div>
                ) : (
                  /* Lo que enseña la página pública de verificación, con datos de
                     ejemplo: los mismos campos y en el mismo orden (DatosCertificado). */
                  <figure className="fc-muestra">
                    <figcaption className="fc-muestra-barra">
                      <Lock size={14} strokeWidth={2.6} aria-hidden="true" />
                      {/* En el móvil, solo el dominio, como lo enseña la barra de su navegador. */}
                      <span className="fc-muestra-url">
                        {sitio}<span className="fc-muestra-ruta">/cursos/verificar/<b>{ejemplo.codigo}</b></span>
                      </span>
                      <span className="pb-etiqueta pb-etiqueta--clara">Ejemplo</span>
                    </figcaption>
                    <div className="fc-muestra-hoja">
                      <p className="vc-ok">
                        <span className="vc-sello" aria-hidden="true"><Check size={20} strokeWidth={3.4} /></span>
                        <span><strong>Certificado auténtico</strong> Emitido por AdelinBTC Academy</span>
                      </p>
                      <DatosCertificado
                        nombre="Tu nombre"
                        curso={curso.titulo}
                        notaFinal={ejemplo.notaFinal}
                        notaModulos={ejemplo.notaModulos}
                        notaExamen={ejemplo.examen}
                        fecha={new Date()}
                        codigo={ejemplo.codigo}
                      />
                    </div>
                  </figure>
                )}

                <ul className="pb-checks fc-cert-checks">
                  {/* El número y su «%», con espacio duro: no se separan al cambiar de línea. */}
                  <li>La nota final: el {pesoModulos}{NBSP}% es la media de los módulos y el {pesoFinal}{NBSP}%, el examen final.</li>
                  <li>Lleva un código único: quien lo recibe lo comprueba en una página pública de la academia.</li>
                  <li>Se descarga en PDF y sigue siendo tuyo aunque dejes Premium.</li>
                  <li>Con el logro «{curso.logro}», que se queda en tu perfil.</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ── 7 · Preguntas frecuentes ── */}
        <div className="pb-franja">
          <div className="pb-in">
            {seo?.faq && seo.faq.length > 0 && (
              <section className="pb-preguntas fc-preguntas" aria-labelledby="fc-faq">
                {/* El titular a un lado y la lista al otro, como en las fichas de
                    las herramientas. Con el nombre largo del curso, más pequeño:
                    es el <h2> que lleva la consulta (Fase 6.5). */}
                <h2 id="fc-faq" className="pb-h2">
                  Preguntas frecuentes{" "}
                  <span className="pb-color fc-preguntas-sobre">sobre el {(seo.h1 ?? "curso").replace(/^Curso\b/, "curso")}</span>
                </h2>
                <div className="pb-faq">
                  {seo.faq.map((f) => (
                    <details key={f.q}>
                      <summary>{f.q}</summary>
                      <p>
                        {rayas(f.a)}
                        {f.enlace && <> <Link href={f.enlace.href} className="pb-enlace">{f.enlace.texto}</Link>.</>}
                      </p>
                    </details>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>

        {/* ── 8 · El precio y la llamada final: la tarjeta Premium, la misma que
            en el catálogo y en las herramientas, con los cursos destacados. Ya
            es una <section> con su titular: la franja es solo el fondo. ── */}
        <div className="pb-franja pb-franja--lila">
          <div className="pb-in">
            {/* Los demás cursos: quien ve que este no es el suyo tiene adónde ir,
                y se ve que entran todos (27-12-2026). */}
            {otros.length > 0 && (
              <section className="fc-otros" aria-labelledby="fc-otros">
                <h2 id="fc-otros" className="pb-h2">
                  {premium ? "Más cursos" : "Con la misma suscripción,"}{" "}
                  <span className="pb-color">{premium ? "de tu Premium" : `${otrosCursos === 1 ? "otro curso" : `otros ${otrosCursos} cursos`}`}</span>
                </h2>
                <ul className="cat-lista">
                  {otros.map((o) => (
                    <li key={o.slug}>
                      <TarjetaCurso curso={o} resumen={o} reciente={false} esPremium={false} avance={{ tipo: "nuevo" }} />
                    </li>
                  ))}
                </ul>
                {otrosCursos > otros.length && (
                  <p className="fc-otros-todos"><Link href="/cursos" className="pb-enlace">Ver los {totalCursos} cursos</Link></p>
                )}
              </section>
            )}
            <div data-compra>
              <TarjetaPremium
                aqui="cursos"
                esPremium={premium}
                conSesion={!!sesion}
                accionPremium={<Tecla href={alAula.href} color="amarillo" tamano="grande" ancho>{alAula.texto}</Tecla>}
              />
            </div>
          </div>
        </div>

        {/* ── 9 · El descargo del curso: después del precio, para no cortar la
            compra (27-12-2026). El texto, el de siempre (DisclaimerRiesgo). ── */}
        <div className="pb-franja">
          <div className="pb-in">
            <DisclaimerRiesgo variante={curso.aviso} />
          </div>
        </div>

        {/* La barra de compra del móvil, para quien aún no es Premium. */}
        {!premium && (
          <BarraCompra>
            <p className="pb-barra-precio"><strong>{PRECIO}</strong> al mes<small>{otrosCursos > 0 ? `Los ${totalCursos} cursos` : "Sin permanencia"}</small></p>
            <BotonPremium />
          </BarraCompra>
        )}
      </main>

      <Footer />
    </div>
  );
}
