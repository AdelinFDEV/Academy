import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, ORG_ID } from "@/lib/schema";
import { SITE_URL } from "@/lib/site";
import { cursoPorSlug, cursosPublicados, datosAlumno, sesionActual } from "@/lib/cursos";
import { estadoCurso, minutosTotales } from "@/lib/cursos-progreso";
import { PREMIUM_PRICE_EUR } from "@/lib/stripe";
import { conRedes, IMAGEN_SITIO } from "@/lib/redes";
import { CURSO_SEO } from "@/lib/cursos-seo";
import FichaCurso from "./FichaCurso";
import "@/components/pub/pub.css";
import "../cursos.css";
// Las tarjetas de «otros cursos» son las del catálogo.
import "../catalogo.css";

type Props = { params: Promise<{ slug: string }> };

/**
 * La ficha pública de un curso: lo que enseña, su temario completo, el
 * certificado y cómo se accede. Es la página que se indexa y la que vende.
 * Aquí se leen los datos; lo que se pinta está en `FichaCurso.tsx`.
 *
 * Un borrador solo lo ve el admin, con `noindex` y sin canónica, como las
 * entradas en vista previa.
 */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const sesion = await sesionActual();
  const c = await cursoPorSlug(slug, sesion?.esAdmin ?? false);
  if (!c) return { title: "Curso no encontrado" };
  const seo = CURSO_SEO[slug];
  const nombre = seo?.title ?? c.curso.titulo;
  const titulo = nombre.length > 48 ? `${nombre.slice(0, 47)}…` : nombre;
  const descripcion = (seo?.description ?? c.curso.subtitulo ?? c.curso.descripcion ?? "").slice(0, 160);
  return conRedes({
    title: titulo,
    description: descripcion,
    ...(c.curso.published
      ? { alternates: { canonical: `/cursos/${slug}` } }
      : { robots: { index: false, follow: false } }),
    // Con título propio: sin él, al compartir el enlace sale el de la portada.
    openGraph: {
      title: nombre,
      description: descripcion,
      type: "website",
      locale: "es_ES",
      siteName: "AdelinBTC Academy",
      url: `/cursos/${slug}`,
    },
  }, c.curso.portada ? { url: c.curso.portada, alt: nombre } : IMAGEN_SITIO);
}

export default async function FichaCursoPage({ params }: Props) {
  const { slug } = await params;
  const sesion = await sesionActual();
  const c = await cursoPorSlug(slug, sesion?.esAdmin ?? false);
  if (!c) notFound();

  // Con sesión, lo que el alumno lleva hecho: el camino del temario lo enseña.
  // Es solo suyo (lo lee la clave de servicio, filtrado por su id). Quien dejó
  // Premium sigue viendo su progreso y su certificado, pero no entra al aula.
  // Sin nada empezado, `progreso` es null y el camino sale sin progreso.
  const alumno = sesion ? await datosAlumno(sesion.userId, c) : null;
  const empezado = !!alumno && (!!alumno.inscripcion || alumno.completadas.size > 0 || alumno.intentos.length > 0 || !!alumno.certificado);
  const progreso = alumno && empezado ? estadoCurso(c.modulos, alumno.completadas, alumno.intentos, { esAdmin: sesion?.esAdmin }) : null;
  const { curso, modulos } = c;
  // Cuántos cursos entran en la suscripción: la ficha lo dice junto al precio.
  // Si el catálogo no responde llega vacío, y la ficha lo calla.
  const publicados = await cursosPublicados();
  const totalCursos = publicados.length;
  // Los tres que siguen a este en el catálogo, dando la vuelta al llegar al final.
  const aqui = publicados.findIndex((p) => p.slug === slug);
  const otros = [...publicados.slice(aqui + 1), ...publicados.slice(0, Math.max(aqui, 0))].filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Inicio", path: "/" },
            { name: "Cursos", path: "/cursos" },
            { name: curso.titulo, path: `/cursos/${slug}` },
          ]),
          {
            "@type": "Course",
            name: curso.titulo,
            description: curso.descripcion ?? curso.subtitulo ?? "",
            url: `${SITE_URL}/cursos/${slug}`,
            provider: { "@id": ORG_ID },
            inLanguage: "es",
            isAccessibleForFree: false,
            educationalLevel: curso.nivel,
            ...(curso.revisado && { dateModified: curso.revisado }),
            syllabusSections: modulos.map((m) => ({ "@type": "Syllabus", name: m.titulo, description: m.descripcion ?? "" })),
            // Solo lo que se ve en la ficha: «Curso online» (su etiqueta, en el
            // hero), la duración de la ficha de al lado y el precio de Premium
            // junto al botón.
            hasCourseInstance: {
              "@type": "CourseInstance",
              courseMode: "online",
              courseWorkload: `PT${Math.floor(minutosTotales(modulos) / 60)}H${minutosTotales(modulos) % 60}M`,
            },
            offers: {
              "@type": "Offer",
              category: "Subscription",
              price: PREMIUM_PRICE_EUR,
              priceCurrency: "EUR",
            },
          },
        ]}
      />
      <FichaCurso c={c} sesion={sesion} alumno={alumno} progreso={progreso} seo={CURSO_SEO[slug]} totalCursos={totalCursos} otros={otros} />
    </>
  );
}
