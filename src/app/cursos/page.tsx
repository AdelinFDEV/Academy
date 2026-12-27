import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, Check, Crown, Lock } from "lucide-react";
import { PASOS } from "@/components/aula/ComoFunciona";
import Tecla from "@/components/cuaderno/Tecla";
import SiteNav from "@/components/SiteNav";
import Footer from "@/components/Footer";
import BotonPremium from "@/components/pub/BotonPremium";
import TarjetaPremium from "@/components/TarjetaPremium";
import { cursoPorSlug, cursosPublicados, datosAlumno, duracion, sesionActual, type CursoCompleto, type CursoResumen, type NivelCurso, type Sesion } from "@/lib/cursos";
import { estadoCurso, fechaLarga, formatoNota, notaCertificado, PESO_FINAL, PESO_MODULOS } from "@/lib/cursos-progreso";
import { INSTAGRAM_DM_URL } from "@/lib/contacto";
import { PREGUNTAS_FRECUENTES } from "@/lib/preguntas-frecuentes";
import { SITE_URL } from "@/lib/site";
import { PREMIUM_PRICE_EUR, precioEur } from "@/lib/stripe";
import TarjetaCurso, { type Avance } from "./TarjetaCurso";
import "@/components/pub/pub.css";
import "./catalogo.css";

/**
 * El catálogo de cursos, en el diseño de las páginas públicas (24-12-2026,
 * ESTILO-PUBLICO.md; color de la pieza: lila). Una sola página para todo el
 * mundo: solo cambian las llamadas a la acción según quién mira.
 *
 *  1. Hero corto, en tinta: qué son, la llamada (Premium; para quien no ha
 *     entrado, la cuenta gratis de segunda opción) y los totales del catálogo.
 *     Quien es Premium y tiene un curso a medias ve ahí «sigue donde lo dejaste».
 *  2. EL CATÁLOGO, lo primero bajo el hero (CURSOS.md §4, pedido por el admin
 *     el 08-11-2026): una tarjeta por curso, todas con el mismo formato, y la
 *     de Premium ocupando el hueco que deje la última fila. A quien ya es
 *     Premium, ese hueco (si lo hay) le lleva a su vitrina de certificados.
 *  3. Cómo funciona un curso, en cuatro pasos, con las cifras de los exámenes.
 *  4. El certificado: lo que ve quien lo comprueba, como muestra.
 *  5. El cierre de Premium (TarjetaPremium), solo para quien aún no lo es.
 *
 * El contenido no vive aquí: cada curso es una fila de `cursos` en Supabase y
 * esta página solo lo pinta. **Todo lo que se cuenta sale de esos datos o de
 * las reglas del aula** (`cursos-progreso.ts`): ni una cifra escrita a mano. El
 * progreso sale de `estadoCurso()`, el mismo cálculo que usan el aula y la ficha.
 *
 * Sin ningún curso publicado, la página sale con `noindex` y sin canónica,
 * y enseña solo un estado vacío: una página vacía indexada es contenido pobre.
 *
 * ⚠️ «Cómo funciona» sale de `PASOS` (ComoFunciona.tsx), que describe lo que
 * hace el aula de verdad. Si cambia una regla, se cambia allí.
 */
export async function generateMetadata(): Promise<Metadata> {
  const cursos = await cursosPublicados();
  return {
    title: "Cursos de trading y criptomonedas",
    description:
      "Cursos por módulos para alumnos Premium: a tu ritmo, con examen en cada módulo, examen final con nota de 0 a 10 y certificado verificable.",
    ...(cursos.length > 0
      ? { alternates: { canonical: "/cursos" } }
      : { robots: { index: false, follow: true } }),
  };
}

const nf = (n: number) => new Intl.NumberFormat("es-ES").format(n);

/** Espacio duro, entre una cifra y su unidad. */
const NBSP = "\u00a0";

// El precio sale de la misma constante que cobra Stripe: nunca a mano.
const PRECIO = precioEur(PREMIUM_PRICE_EUR);

/** El que va segundo en /cursos, tras el más reciente (19-11-2026, pedido por el admin). */
const SEGUNDO = "analisis-tecnico-sin-humo";
/** El curso que lleva «Empieza por aquí»: el básico que parte de cero (27-12-2026). */
const PARA_EMPEZAR = "bitcoin-y-dca";

/**
 * Las dudas antes de pagar, en la página de los cursos: las dos propias de un
 * curso y, de la fuente única (preguntas-frecuentes.ts), las de la suscripción
 * que les tocan. Lo que responden está en PASOS y en el nivel de cada curso.
 */
const DE_PREMIUM = ["¿Los cursos se pagan aparte?", "Si cancelo, ¿pierdo mis certificados?", "¿Puedo cancelar cuando quiera?", "¿El precio me subirá más adelante?"];
const PREGUNTAS = [
  {
    q: "¿Necesito saber algo antes de empezar?",
    a: "Para los de nivel básico, no: parten de cero. Los de nivel intermedio van más a fondo: si llegas de cero, empieza por uno básico. Cada tarjeta dice su nivel, y la ficha de cada curso enseña el temario completo antes de suscribirte.",
  },
  {
    q: "¿Qué pasa si suspendo un examen?",
    a: "Nada grave: te dice qué lecciones repasar y lo repites a las 24 horas. No hay un máximo de intentos.",
  },
  ...DE_PREMIUM.flatMap((q) => PREGUNTAS_FRECUENTES.filter((f) => f.q === q)),
];

const NIVELES: NivelCurso[] = ["básico", "intermedio", "avanzado"];

/** «3 de nivel básico y 5 de nivel intermedio»: contado de los cursos publicados. */
function repartoPorNivel(cursos: CursoResumen[]): string {
  const partes = NIVELES.map((nivel) => ({ nivel, n: cursos.filter((c) => c.nivel === nivel).length }))
    .filter((p) => p.n > 0)
    .map((p) => `${nf(p.n)} de nivel ${p.nivel}`);
  return new Intl.ListFormat("es-ES", { style: "long", type: "conjunction" }).format(partes);
}

/** El valor, si es el mismo en todos; si no, `null` y esa cifra no se enseña. */
function unico(valores: number[]): number | null {
  return valores.length > 0 && valores.every((v) => v === valores[0]) ? valores[0] : null;
}

/** Cómo lleva el alumno un curso, para su tarjeta. */
async function avanceDe(sesion: Sesion | null, c: CursoCompleto): Promise<Avance> {
  if (!sesion) return { tipo: "nuevo" };
  const datos = await datosAlumno(sesion.userId, c);
  if (datos.certificado) return { tipo: "aprobado", nota: datos.certificado.nota_final };
  const empezado = !!datos.inscripcion || datos.completadas.size > 0 || datos.intentos.length > 0;
  if (!empezado) return { tipo: "nuevo" };
  const estado = estadoCurso(c.modulos, datos.completadas, datos.intentos, { esAdmin: sesion.esAdmin });
  const sig = estado.siguiente;
  const siguiente = !sig ? null : sig.tipo === "final" ? "el examen final" : sig.tipo === "examen" ? `examen del módulo ${sig.moduloOrden}` : sig.titulo;
  return { tipo: "empezado", porcentaje: estado.porcentaje, hechas: estado.leccionesHechas, total: estado.leccionesTotales, siguiente };
}

export default async function CursosPage() {
  const [sesion, resumen] = await Promise.all([sesionActual(), cursosPublicados()]);
  const publicados = (await Promise.all(resumen.map((r) => cursoPorSlug(r.slug)))).filter(
    (c): c is CursoCompleto => c !== null,
  );
  // El más reciente, según el orden de publicación (antes de reordenar).
  const slugReciente = publicados.length > 1 ? publicados[publicados.length - 1].curso.slug : null;
  // El orden de la lista (19-11-2026, pedido por el admin): primero el más
  // reciente, que cambia solo al publicar otro; luego Análisis técnico sin
  // humo; y el resto, en su orden de siempre.
  const primeros = [slugReciente ?? publicados[0]?.curso.slug, SEGUNDO].filter(
    (slug, i, lista): slug is string => !!slug && lista.indexOf(slug) === i,
  );
  const completos = [
    ...primeros.map((slug) => publicados.find((c) => c.curso.slug === slug)).filter((c): c is CursoCompleto => !!c),
    ...publicados.filter((c) => !primeros.includes(c.curso.slug)),
  ];
  const avances = await Promise.all(completos.map((c) => avanceDe(sesion, c)));
  // Cada curso con sus cifras (módulos, lecciones y minutos) y con cómo lo lleva quien mira.
  const tarjetas = completos.flatMap((c, i) => {
    const cifras = resumen.find((r) => r.slug === c.curso.slug);
    return cifras ? [{ curso: c.curso, cifras, avance: avances[i] }] : [];
  });
  const esPremium = !!sesion?.esPremium;

  // El primer curso que el alumno tiene a medias, para «Sigue donde lo dejaste».
  const enMarcha = tarjetas.flatMap((t) => (t.avance.tipo === "empezado" ? [{ curso: t.curso, ...t.avance }] : []))[0] ?? null;

  // Los totales de TODOS los cursos publicados: se suman solos con cada curso
  // nuevo, porque salen de `cursosPublicados()`. Un examen por módulo + el final.
  const total = resumen.length;
  const totalModulos = resumen.reduce((t, c) => t + c.modulos, 0);
  const totalLecciones = resumen.reduce((t, c) => t + c.lecciones, 0);
  const totalMinutos = resumen.reduce((t, c) => t + c.minutos, 0);
  const cifras = [
    { valor: nf(total), etiqueta: total === 1 ? "curso" : "cursos" },
    { valor: nf(totalModulos), etiqueta: "módulos" },
    { valor: nf(totalLecciones), etiqueta: "lecciones" },
    { valor: nf(totalModulos + total), etiqueta: "exámenes" },
  ];

  // Las reglas de los exámenes, de donde las lee el aula: el banco de cada curso
  // y `cursos-progreso.ts`. Una cifra solo se enseña si vale para todos los cursos.
  const modulos = publicados.flatMap((c) => c.modulos);
  const preguntasModulo = unico(modulos.map((m) => m.preguntas_examen));
  const preguntasFinal = unico(publicados.map((c) => c.curso.preguntas_final));
  // La cifra de cada paso: va dentro del paso que la explica (27-12-2026; antes
  // había una caja aparte que repetía la nota y la espera, ya dichas en el texto).
  const datoDelPaso: (string | null)[] = [
    null,
    null,
    preguntasModulo !== null ? `${nf(preguntasModulo)} preguntas por examen` : null,
    preguntasFinal !== null ? `${nf(preguntasFinal)} preguntas en el final` : null,
  ];

  // La muestra del certificado: las notas se calculan con la fórmula de verdad.
  const pesoModulos = Math.round(PESO_MODULOS * 100);
  const pesoFinal = Math.round(PESO_FINAL * 100);
  // El código lleva O, L, 0 y 1, que los de verdad no usan (`codigoCertificado`,
  // cursos-examen.ts): se lee como ejemplo y nunca coincide con el de nadie.
  const ejemplo = { codigo: "EJEMPLO001", examen: 9, ...notaCertificado([8.4], 9) };
  const sitio = SITE_URL.replace(/^https?:\/\//, "");

  // La tarjeta en tinta del final de la rejilla ocupa lo que deje libre la
  // última fila: de 3 en 3 en el ordenador y de 2 en 2 en la tableta. Con la
  // fila completa, la de Premium ocupa una entera y la de la vitrina no sale.
  const hueco3 = 3 - (tarjetas.length % 3);
  const hueco2 = 2 - (tarjetas.length % 2);

  return (
    <div className="blog-page pb">
      <SiteNav user={!!sesion} isPremium={sesion?.esPremium} userName={sesion?.nombre} isAdmin={sesion?.esAdmin} />

      {tarjetas.length === 0 ? (
        <main className="pb-main">
          <section className="pb-franja pb-franja--tinta pb-franja--hero cat-vacio">
            <div className="pb-in">
              <h1 className="pb-h1">Los cursos están <span className="pb-color">en preparación</span></h1>
              <p className="pb-lead">
                Cuando se publique el primero aparecerá aquí. Mientras tanto, las{" "}
                <Link href="/guias" className="pb-enlace">guías</Link> cubren los fundamentos y el{" "}
                <Link href="/glosario" className="pb-enlace">diccionario</Link> explica cada término.
              </p>
            </div>
          </section>
        </main>
      ) : (
        <main className="pb-main">
          {/* ── Hero: qué son, la llamada y los totales ── */}
          <section className="pb-franja pb-franja--tinta pb-franja--hero cat-hero" aria-labelledby="cat-titulo">
            <div className="pb-in">
              <div className="cat-hero-rejilla">
                <div className="cat-hero-texto">
                  <h1 id="cat-titulo" className="pb-h1">
                    {/* La parte en color, en su propia línea: mide lo que la columna (catalogo.css). */}
                    Cursos de trading y criptomonedas, con <span className="pb-color">examen y certificado</span>
                  </h1>
                  <p className="pb-lead">
                    Por módulos y a tu ritmo. Cada módulo se cierra con un examen y el final te da un
                    certificado verificable con tu nota.
                  </p>

                  {!esPremium ? (
                    <>
                      <div className="cat-hero-acciones">
                        <BotonPremium tamano="grande" />
                        {/* La segunda opción baja al catálogo: una cuenta gratis no abre
                            ningún curso, y ofrecerla aquí distraía de la compra (27-12-2026). */}
                        <Tecla href="#catalogo" color="blanca" tamano="grande">
                          {total === 1 ? "Ver el curso" : `Ver los ${nf(total)} cursos`} <ArrowDown size={18} strokeWidth={2.6} aria-hidden="true" />
                        </Tecla>
                      </div>
                      <p className="cat-hero-pie">
                        <strong>{PRECIO} al mes, sin permanencia.</strong>{" "}
                        {total === 1 ? "El curso entra" : `Los ${nf(total)} cursos entran`} en la suscripción, sin pagos adicionales.
                      </p>
                    </>
                  ) : (
                    <>
                      {/* Con un curso a medias, la acción es seguir: va en la ficha de al lado. */}
                      {!enMarcha && (
                        <div className="cat-hero-acciones">
                          <Tecla href="#catalogo" color="amarillo" tamano="grande">Elegir un curso</Tecla>
                        </div>
                      )}
                      <p className="cat-hero-pie">
                        <strong>{total === 1 ? "Incluido" : `Los ${nf(total)}, incluidos`} en tu Premium.</strong>
                        {!enMarcha && " Empieza por el que quieras."}
                      </p>
                    </>
                  )}
                </div>

                {esPremium && enMarcha ? (
                  /* Con Premium y un curso empezado: volver a él en un clic. */
                  <section className="cat-ficha" aria-labelledby="cat-seguir">
                    <h2 id="cat-seguir" className="cat-ficha-rotulo">Sigue donde lo dejaste</h2>
                    <p className="cat-seguir-titulo">{enMarcha.curso.titulo}</p>
                    <span
                      className="cat-barra"
                      role="progressbar"
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={enMarcha.porcentaje}
                      aria-label={`Progreso en ${enMarcha.curso.titulo}`}
                    >
                      <i style={{ width: `${enMarcha.porcentaje}%` }} />
                    </span>
                    <p className="cat-seguir-datos">
                      <strong>{enMarcha.porcentaje}{NBSP}%</strong>
                      {enMarcha.siguiente && <> · Siguiente: {enMarcha.siguiente}</>}
                    </p>
                    <Tecla href={`/aula/${enMarcha.curso.slug}`} color="amarillo" ancho>Continuar</Tecla>
                  </section>
                ) : (
                  /* Los totales del catálogo: crecen solos al publicar un curso. */
                  <div className="cat-ficha">
                    <p className="cat-ficha-rotulo">Todo el catálogo, hoy</p>
                    <ul className="cat-cifras">
                      {cifras.map((c) => (
                        <li key={c.etiqueta}><b>{c.valor}</b> <span>{c.etiqueta}</span></li>
                      ))}
                    </ul>
                    <p className="cat-horas">
                      <b>{duracion(totalMinutos)}</b> <span>{total === 1 ? "de clase" : `de clase, entre los ${nf(total)} cursos`}</span>
                    </p>
                    {/* Cuánto ocupa cada curso, en su color. Lo mismo dice cada tarjeta, con letra. */}
                    {total > 1 && (
                      <span className="cat-reparto" aria-hidden="true">
                        {tarjetas.map((t) => (
                          <i key={t.curso.slug} style={{ flexGrow: Math.max(t.cifras.minutos, 1), background: t.curso.color }} />
                        ))}
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* ── El catálogo: una tarjeta por curso, del mismo formato para todos ── */}
          <section id="catalogo" className="pb-franja pb-franja--lila cat-catalogo" aria-labelledby="cat-catalogo-titulo">
            <div className="pb-in">
              <header className="cat-cab">
                <h2 id="cat-catalogo-titulo" className="pb-h2">
                  {total === 1 ? "El primer curso." : `${nf(total)} cursos.`}{" "}
                  <span className="pb-color">
                    {!esPremium ? "Una sola suscripción." : total === 1 ? "Incluido en tu Premium." : "Todos, en tu Premium."}
                  </span>
                </h2>
                <p className="pb-lead">
                  {total > 1 ? <>{repartoPorNivel(resumen)}. Cada uno, con</> : "Con"} su examen por módulo, su examen
                  final y su certificado.
                </p>
              </header>

              <ul className="cat-lista">
                {tarjetas.map((t) => (
                  <li key={t.curso.slug}>
                    <TarjetaCurso
                      curso={t.curso}
                      resumen={t.cifras}
                      reciente={t.curso.slug === slugReciente}
                      paraEmpezar={t.curso.slug === PARA_EMPEZAR}
                      esPremium={esPremium}
                      avance={t.avance}
                    />
                  </li>
                ))}
                {/* La llamada de mitad de página, dentro de la rejilla. */}
                {!esPremium ? (
                  <li className="cat-oferta" data-hueco3={hueco3} data-hueco2={hueco2}>
                    <div className="cat-oferta-in">
                      <div className="cat-oferta-texto">
                        <p className="pb-etiqueta pb-etiqueta--premium">
                          <Crown size={13} strokeWidth={2.4} fill="currentColor" aria-hidden="true" /> Premium
                        </p>
                        <h3 className="cat-oferta-titulo">
                          {total === 1 ? "Este curso" : `Los ${nf(total)} cursos`} y los que lleguen, <span>sin pagar nada más</span>
                        </h3>
                      </div>
                      <div className="cat-oferta-accion">
                        <p className="cat-oferta-precio"><strong>{PRECIO}</strong> al mes</p>
                        <BotonPremium ancho />
                        <Link href="/premium" className="pb-enlace">Ver todo lo que incluye</Link>
                      </div>
                    </div>
                  </li>
                ) : (
                  /* A quien ya es Premium no se le vende nada: si la última fila deja
                     un hueco, lo ocupa la puerta a su vitrina (/dashboard/certificados).
                     Con la fila completa, o en el móvil, no sale (catalogo.css). */
                  <li className="cat-oferta cat-oferta--vitrina" data-hueco3={hueco3} data-hueco2={hueco2}>
                    <div className="cat-oferta-in">
                      <div className="cat-oferta-texto">
                        <p className="pb-etiqueta pb-etiqueta--premium">Tu vitrina</p>
                        <h3 className="cat-oferta-titulo">
                          Cada curso que apruebas, <span>un certificado con tu nota</span>
                        </h3>
                      </div>
                      <div className="cat-oferta-accion">
                        <p className="cat-oferta-nota">Se queda en tu cuenta y lo descargas en PDF cuando quieras.</p>
                        <Tecla href="/dashboard/certificados" color="blanca" ancho>Ver mis certificados</Tecla>
                      </div>
                    </div>
                  </li>
                )}
              </ul>
            </div>
          </section>

          {/* ── Cómo funciona un curso ── */}
          <section className="pb-franja" aria-labelledby="cat-como">
            <div className="pb-in">
              <header className="cat-cab">
                <h2 id="cat-como" className="pb-h2">Para que termines <span className="pb-color">lo que empiezas</span></h2>
                <p className="pb-lead">Así funciona cada curso, del primer módulo al certificado.</p>
              </header>
              <ol className="pb-pasos">
                {PASOS.map((p, i) => (
                  <li key={p.titulo}>
                    <span className="pb-paso-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="pb-paso-titulo">{p.titulo}</h3>
                    <p>
                      {p.texto}
                      {datoDelPaso[i] && <strong className="cat-paso-dato">{datoDelPaso[i]}</strong>}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          {/* ── El certificado ── */}
          <section className="pb-franja pb-franja--tinta" aria-labelledby="cat-cert">
            <div className="pb-in">
              <div className="cat-cert">
                <div className="cat-cert-texto">
                  <h2 id="cat-cert" className="pb-h2">
                    Un certificado con tu nombre y tu nota, <span className="pb-color">que cualquiera puede comprobar</span>
                  </h2>
                  <p className="pb-lead">
                    Se emite al aprobar el examen final. Lleva un código único, y quien lo recibe lo comprueba en una
                    página pública de la academia.
                  </p>
                  <ul className="pb-checks cat-cert-checks">
                    {/* El número y su «%», con espacio duro: no se separan al cambiar de línea. */}
                    <li>La nota final: el {pesoModulos}{NBSP}% es la media de los módulos y el {pesoFinal}{NBSP}%, el examen final.</li>
                    <li>Se descarga en PDF y sigue siendo tuyo aunque dejes Premium.</li>
                    <li>Con el logro de cada curso, que se queda en tu perfil.</li>
                  </ul>
                </div>

                {/* Lo que enseña la página pública de verificación (/cursos/verificar/<código>),
                    con datos de ejemplo: los mismos campos, en el mismo orden. */}
                <figure className="cat-muestra">
                  <figcaption className="cat-muestra-barra">
                    <Lock size={14} strokeWidth={2.6} aria-hidden="true" />
                    {/* En el móvil, solo el dominio, como lo enseña la barra de su navegador. */}
                    <span className="cat-muestra-url">
                      {sitio}<span className="cat-muestra-ruta">/cursos/verificar/<b>{ejemplo.codigo}</b></span>
                    </span>
                    <span className="pb-etiqueta pb-etiqueta--clara">Ejemplo</span>
                  </figcaption>
                  <div className="cat-muestra-hoja">
                    <p className="cat-muestra-ok">
                      <span className="cat-muestra-sello" aria-hidden="true"><Check size={20} strokeWidth={3.4} /></span>
                      <span><strong>Certificado auténtico</strong> Emitido por AdelinBTC Academy</span>
                    </p>
                    <dl className="cat-muestra-datos">
                      <div><dt>A nombre de</dt><dd>Tu nombre</dd></div>
                      <div><dt>Curso</dt><dd>{tarjetas[0].curso.titulo}</dd></div>
                      <div className="cat-muestra-nota">
                        <dt>Nota final</dt>
                        <dd>
                          <b>{formatoNota(ejemplo.notaFinal)}</b>
                          {/* Dos partes: en fila, con un punto entre ellas; una por línea si la muestra es estrecha. */}
                          <small>
                            <span>Media de los módulos: {formatoNota(ejemplo.notaModulos)}</span>
                            <span>Examen final: {formatoNota(ejemplo.examen)}</span>
                          </small>
                        </dd>
                      </div>
                      <div><dt>Emitido el</dt><dd>{fechaLarga(new Date())}</dd></div>
                      <div><dt>Código</dt><dd className="cat-muestra-codigo">{ejemplo.codigo}</dd></div>
                    </dl>
                  </div>
                </figure>
              </div>
            </div>
          </section>

          {/* ── Las dudas antes de pagar: solo para quien aún no es Premium ── */}
          {!esPremium && (
            <section className="pb-franja" aria-labelledby="cat-faq">
              <div className="pb-in">
                <div className="pb-preguntas">
                  <div className="pb-preguntas-lado">
                    <h2 id="cat-faq" className="pb-h2">Preguntas <span className="pb-color">frecuentes</span></h2>
                    <p className="pb-suave">Lo que conviene saber antes de suscribirte.</p>
                    <p>
                      <a href={INSTAGRAM_DM_URL} target="_blank" rel="noopener noreferrer" className="pb-enlace">
                        ¿No está tu duda? Escríbeme por Instagram
                      </a>
                    </p>
                  </div>
                  <div className="pb-faq">
                    {PREGUNTAS.map((f) => (
                      <details key={f.q}>
                        <summary>{f.q}</summary>
                        <p>{f.a}</p>
                      </details>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* ── El cierre: solo para quien aún no tiene los cursos ── */}
          {!esPremium && (
            <div className="pb-franja pb-franja--lila">
              <div className="pb-in">
                <TarjetaPremium aqui="cursos" conSesion={!!sesion} />
              </div>
            </div>
          )}
        </main>
      )}

      <Footer />
    </div>
  );
}
