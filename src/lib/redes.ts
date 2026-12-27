import type { Metadata } from "next";
import { getGuide } from "@/lib/guides";

/**
 * Lo que se ve al compartir una página en redes: imagen, título y descripción.
 *
 * En Next, una página que declara su propio `openGraph` pierde entero el del
 * sitio, imagen incluida, y conserva el `twitter` general. Por eso, hasta el
 * 27-12-2026, guías, fichas y cursos salían sin imagen y en X con el título de
 * la academia. Toda página con `openGraph` propio pasa por aquí.
 */
type Imagen = { url: string; width?: number; height?: number; alt: string };

/** La imagen general (`src/app/opengraph-image.tsx`), para lo que no tiene portada. */
export const IMAGEN_SITIO: Imagen = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "AdelinBTC Academy — Formación crypto profesional",
};

/** Las portadas que no miden 1600 × 845, como las demás. */
const ALTO_PORTADA: Record<string, number> = {
  "criptomonedas-poscuanticas": 900,
  monero: 900,
  zcash: 900,
  "fiscalidad-cripto-espana": 893,
  xrp: 893,
};

/** Completa los metadatos: `imagen` en `openGraph`, y `twitter` con su mismo texto. */
export function conRedes(
  metadata: Metadata & { openGraph: { title: string; description: string } },
  imagen: Imagen | null,
): Metadata {
  const { title, description } = metadata.openGraph;
  const images = imagen ? [imagen] : undefined;
  return {
    ...metadata,
    openGraph: { ...metadata.openGraph, ...(images && { images }) },
    twitter: { card: "summary_large_image", title, description, ...(images && { images }) },
  };
}

/**
 * Los metadatos de una guía, con su portada. Sin portada todavía, la imagen del
 * sitio: al ponerla en `src/lib/guides.ts` cambia sola. Si la guía tiene su
 * propio `opengraph-image.tsx`, Next la pone él y aquí no se añade ninguna.
 */
export function metadatosGuia(
  slug: string,
  metadata: Metadata & { openGraph: { title: string; description: string } },
): Metadata {
  const guia = getGuide(slug);
  if (guia?.imagenPropia) return conRedes(metadata, null);
  return conRedes(
    metadata,
    guia?.portada
      ? { url: guia.portada, width: 1600, height: ALTO_PORTADA[slug] ?? 845, alt: `Portada de la guía: ${guia.shortTitle}` }
      : IMAGEN_SITIO,
  );
}
