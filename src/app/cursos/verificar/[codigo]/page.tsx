import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import SiteNav from "@/components/SiteNav";
import Footer from "@/components/Footer";
import Tecla from "@/components/cuaderno/Tecla";
import { createAdminClient } from "@/lib/supabase/admin";
import { sesionActual } from "@/lib/cursos";
import { MINUTOS_EXAMEN_FINAL, MINUTOS_EXAMEN_MODULO, PESO_FINAL, PESO_MODULOS, duracion } from "@/lib/cursos-progreso";
import { SITE_URL } from "@/lib/site";
import DatosCertificado from "../../[slug]/DatosCertificado";
import "@/components/pub/pub.css";
import "../../cursos.css";

type Props = { params: Promise<{ codigo: string }> };

/**
 * Verificación pública de un certificado: quien recibe uno comprueba aquí, con
 * el código, que lo emitió la academia, a nombre de quién y con qué nota.
 *
 * Rehecha el 25-12-2026 en el estilo de las páginas públicas
 * (ESTILO-PUBLICO.md): sobria, sin dibujos. Arriba, en tinta, el veredicto
 * («Certificado auténtico») y, al lado, los datos en filas con línea
 * (DatosCertificado, los mismos campos que la muestra de la ficha y de
 * /cursos). Debajo, lo que sabe hacer quien lo aprueba (los objetivos del
 * curso y su tamaño, que es lo que le interesa a quien lo comprueba) y qué
 * acredita y qué no, con las reglas de verdad (cursos-progreso.ts). La llamada al curso es discreta: quien llega aquí
 * viene a comprobar un dato, no a comprar.
 *
 * El diploma dibujado (su hoja, su sello) no sale aquí: es del aula y de la
 * vitrina del alumno. Aquí están sus datos, que es lo que se comprueba.
 *
 * `noindex`: es la página de una persona concreta, no contenido para Google.
 * Ojo con el slug: `verificar` es una carpeta estática dentro de /cursos, así
 * que gana a `/cursos/[slug]` y ningún curso puede llamarse así.
 */
export const metadata: Metadata = {
  title: "Verificar certificado",
  robots: { index: false, follow: false },
};

/** Espacio duro, entre una cifra y su unidad. */
const NBSP = "\u00a0";

export default async function VerificarPage({ params }: Props) {
  const { codigo } = await params;
  if (!/^[A-Z0-9]{10}$/.test(codigo)) notFound();

  const sesion = await sesionActual();
  const db = createAdminClient();
  const { data: cert } = await db
    .from("curso_certificados")
    .select("nombre, nota_final, nota_modulos, nota_examen, codigo, created_at, cursos(titulo, logro, color, slug, published, objetivos, curso_modulos(curso_lecciones(minutos)))")
    .eq("codigo", codigo)
    .maybeSingle();
  if (!cert) notFound();
  const curso = (Array.isArray(cert.cursos) ? cert.cursos[0] : cert.cursos) as
    | {
        titulo: string; logro: string; color: string; slug: string; published: boolean;
        objetivos: string[] | null;
        curso_modulos: { curso_lecciones: { minutos: number }[] | null }[] | null;
      }
    | null;
  if (!curso) notFound();

  // Lo que el curso enseña y lo que mide, tal como está hoy: los mismos
  // objetivos y la misma cuenta de horas que su ficha (lecciones y exámenes).
  const objetivos = curso.objetivos ?? [];
  const modulos = curso.curso_modulos ?? [];
  const lecciones = modulos.flatMap((m) => m.curso_lecciones ?? []);
  const minutos = lecciones.reduce((t, l) => t + l.minutos, 0) + modulos.length * MINUTOS_EXAMEN_MODULO + MINUTOS_EXAMEN_FINAL;

  // Un certificado sigue valiendo aunque el curso se retire después: su ficha
  // solo se enlaza si sigue publicada (si no, daría 404).
  const hrefCurso = curso.published ? `/cursos/${curso.slug}` : undefined;
  const sitio = SITE_URL.replace(/^https?:\/\//, "");
  const pesoModulos = Math.round(PESO_MODULOS * 100);
  const pesoFinal = Math.round(PESO_FINAL * 100);

  return (
    <div className="blog-page pb">
      <SiteNav user={!!sesion} isPremium={sesion?.esPremium} userName={sesion?.nombre} isAdmin={sesion?.esAdmin} />

      <main className="pb-main vc" style={{ "--c": curso.color } as React.CSSProperties}>
        {/* ── El veredicto y los datos ── */}
        <section className="pb-franja pb-franja--tinta pb-franja--hero" aria-labelledby="vc-titulo">
          <div className="pb-in">
            <div className="vc-hero">
              <div className="vc-hero-texto">
                <nav aria-label="Migas de pan">
                  <ol className="pb-migas">
                    <li><Link href="/">Inicio</Link></li>
                    <li><Link href="/cursos">Cursos</Link></li>
                    <li aria-current="page">Verificar certificado</li>
                  </ol>
                </nav>
                <p className="pb-etiqueta pb-etiqueta--gratis vc-rotulo">
                  <Check size={13} strokeWidth={3.6} aria-hidden="true" /> Verificación pública
                </p>
                <h1 id="vc-titulo" className="pb-h1">
                  Certificado <span className="pb-color">auténtico</span>
                </h1>
                <p className="pb-lead">
                  Emitido por AdelinBTC Academy a nombre de <strong>{cert.nombre}</strong>, por aprobar el
                  curso <strong className="vc-curso">{curso.titulo}</strong>.
                </p>
                <p className="vc-nota-pie pb-suave">
                  El código <b>{cert.codigo}</b> consta en los registros de la academia. Comprueba que la dirección de
                  esta página empieza por <b>{sitio}</b>.
                </p>
              </div>

              <div className="vc-hoja">
                <p className="vc-hoja-rotulo">Datos del certificado</p>
                <DatosCertificado
                  nombre={cert.nombre}
                  curso={curso.titulo}
                  hrefCurso={hrefCurso}
                  notaFinal={Number(cert.nota_final)}
                  notaModulos={Number(cert.nota_modulos)}
                  notaExamen={Number(cert.nota_examen)}
                  fecha={new Date(cert.created_at)}
                  codigo={cert.codigo}
                />
              </div>
            </div>
          </div>
        </section>

        {/* ── Lo que sabe hacer quien lo aprueba: los objetivos del curso ── */}
        {objetivos.length > 0 && (
          <section className="pb-franja" aria-labelledby="vc-sabe">
            <div className="pb-in">
              <div className="vc-sabe">
                <div>
                  <h2 id="vc-sabe" className="pb-h2">
                    Lo que sabe hacer <span className="pb-color">quien lo aprueba</span>
                  </h2>
                  <p className="pb-lead">
                    Son los objetivos del curso. Para conseguir el certificado hay que aprobar el examen de cada módulo
                    y, después, el examen final.
                  </p>
                  {lecciones.length > 0 && (
                    <p className="vc-tamano">
                      {modulos.length}{NBSP}módulos · {lecciones.length}{NBSP}lecciones · {duracion(minutos).replace(/ /g, NBSP)} de curso
                    </p>
                  )}
                </div>
                <ol className="vc-objetivos">
                  {objetivos.map((o) => <li key={o}><span>{o}</span></li>)}
                </ol>
              </div>
            </div>
          </section>
        )}

        {/* ── Qué acredita, y qué no ── */}
        <section className="pb-franja pb-franja--lila" aria-labelledby="vc-acredita">
          <div className="pb-in">
            <h2 id="vc-acredita" className="pb-h2">
              Qué acredita este certificado, <span className="pb-color">y qué no</span>
            </h2>
            <ul className="vc-acredita">
              <li>
                <h3 className="vc-acredita-titulo">Qué acredita</h3>
                <p>
                  Que quien figura en él aprobó el examen de cada módulo del curso y, después, su examen final. Con él
                  obtuvo el logro «{curso.logro}».
                </p>
              </li>
              <li>
                <h3 className="vc-acredita-titulo">Cómo se calcula la nota</h3>
                <p>
                  De 0 a 10: el {pesoModulos}{NBSP}% es la media de los exámenes de los módulos y el {pesoFinal}{NBSP}%,
                  el examen final.
                </p>
              </li>
              <li>
                <h3 className="vc-acredita-titulo">Qué no es</h3>
                <p>
                  Es un certificado de aprovechamiento de AdelinBTC Academy. No es un título oficial ni homologado.
                </p>
              </li>
            </ul>

            {/* La llamada, discreta: al curso (si sigue publicado) y al catálogo. */}
            <p className="vc-acciones">
              {hrefCurso && <Tecla href={hrefCurso} color="blanca">Ver este curso</Tecla>}
              <Link href="/cursos" className="pb-enlace">Ver todos los cursos</Link>
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
