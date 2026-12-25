import { formatoES } from "@/lib/formato";

/**
 * Cómo se escriben las cifras del Portfolio, para las dos carteras: el signo
 * delante (con el menos tipográfico), el punto de miles y la moneda detrás:
 * «−1.898 $», «+17,64 %».
 */

/** El menos de verdad, del ancho del «+»: con el guion las columnas bailan. */
const menos = (texto: string) => texto.replace(/^-/, "−");

export function numero(n: number, decimales = 2): string {
  return menos(formatoES(n, { minimumFractionDigits: decimales, maximumFractionDigits: decimales }));
}

/** Dólares. Sin `decimales`, los que pide su tamaño: 12.150 $ · 94,79 $ · 0,1574 $. */
export function usd(n: number, decimales?: number): string {
  const tamano = Math.abs(n);
  return `${numero(n, decimales ?? (tamano >= 1000 ? 0 : tamano >= 1 || tamano === 0 ? 2 : 4))} $`;
}

/** Lo mismo con el «+» delante cuando sube. */
export const usdSigno = (n: number, decimales?: number) => `${n >= 0 ? "+" : ""}${usd(n, decimales)}`;

export const pctSigno = (n: number, decimales = 2) => `${n >= 0 ? "+" : ""}${numero(n, decimales)} %`;

/** La clase del color según el signo (dentro.css). */
export const tono = (n: number) => (n >= 0 ? "dn-sube" : "dn-baja");
