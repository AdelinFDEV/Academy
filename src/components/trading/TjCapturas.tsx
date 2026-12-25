"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, ImagePlus, RefreshCw, Trash2, X } from "lucide-react";
import { sonar } from "@/lib/sonidos";
import type { Trade } from "./tjStats";
import { useSonidoVentana } from "./useSonidoVentana";
import { bloquearScroll } from "./useVentanaMovil";

/**
 * Las capturas de una operación: el gráfico antes de entrar y después de
 * cerrar (13-11-2026). Opcionales las dos.
 *
 *   · `TjCapturasCampo`: los dos huecos del formulario. Se puede elegir un
 *     archivo, arrastrarlo o pegarlo con Ctrl+V.
 *   · `TjCapturasVista`: las miniaturas en el detalle de una operación, que se
 *     amplían al pulsarlas.
 *
 * Las imágenes se piden a `/api/trades/captura`, nunca a Storage: el bucket es
 * privado. Antes de subirla, el navegador reduce la captura (lado mayor de
 * 1.920 px, WebP): una captura de pantalla 4K pesa más de lo que admite el
 * servidor y no hace falta tanta resolución para leer un gráfico.
 */

export const TIPOS_CAPTURA = ["antes", "despues"] as const;
export type TipoCaptura = (typeof TIPOS_CAPTURA)[number];

const ROTULO: Record<TipoCaptura, string> = { antes: "Antes de entrar", despues: "Después de cerrar" };

const COLUMNA: Record<TipoCaptura, "captura_antes" | "captura_despues"> = { antes: "captura_antes", despues: "captura_despues" };

/** Cuándo se subió la captura de una operación (sirve de versión), o null. */
export const capturaDe = (t: Trade | null, tipo: TipoCaptura): string | null => t?.[COLUMNA[tipo]] ?? null;

export const urlCaptura = (tradeId: string, tipo: TipoCaptura, version: string) =>
  `/api/trades/captura?id=${tradeId}&tipo=${tipo}&v=${encodeURIComponent(version)}`;

/** Lo que el formulario sabe de cada hueco mientras no se ha guardado. */
export interface CapturaPendiente {
  /** Imagen nueva, ya reducida, lista para subir. */
  archivo: Blob | null;
  /** La misma imagen como `data:`, para enseñarla sin subirla. */
  vista: string | null;
  /** Había una guardada y el usuario la ha quitado. */
  quitar: boolean;
}
export type CapturasPendientes = Record<TipoCaptura, CapturaPendiente>;
export const SIN_CAPTURAS: CapturasPendientes = {
  antes: { archivo: null, vista: null, quitar: false },
  despues: { archivo: null, vista: null, quitar: false },
};

const LADO_MAXIMO = 1920;

const aDataUrl = (blob: Blob) =>
  new Promise<string>((resolve, reject) => {
    const lector = new FileReader();
    lector.onload = () => resolve(String(lector.result));
    lector.onerror = () => reject(new Error("No se pudo leer la imagen"));
    lector.readAsDataURL(blob);
  });

/**
 * Reduce la captura y la pasa a WebP. Lanza con un mensaje que se puede enseñar.
 * Vale cualquier imagen que el navegador sepa abrir (17-11-2026): en el móvil la
 * foto llega de la galería o de la cámara, a veces en HEIC, y aquí se convierte;
 * el servidor la vuelve a comprobar y a recodificar.
 */
async function preparar(archivo: Blob): Promise<{ archivo: Blob; vista: string }> {
  if (archivo.type && !archivo.type.startsWith("image/")) throw new Error("Eso no es una imagen. Elige una foto o una captura.");
  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(archivo);
  } catch {
    throw new Error("No se pudo abrir la imagen. Prueba con una JPG, PNG o WebP.");
  }
  const escala = Math.min(1, LADO_MAXIMO / Math.max(bitmap.width, bitmap.height));
  const lienzo = document.createElement("canvas");
  lienzo.width = Math.round(bitmap.width * escala);
  lienzo.height = Math.round(bitmap.height * escala);
  lienzo.getContext("2d")?.drawImage(bitmap, 0, 0, lienzo.width, lienzo.height);
  bitmap.close();
  const reducida = await new Promise<Blob | null>((resolve) => lienzo.toBlob(resolve, "image/webp", 0.86));
  if (!reducida) throw new Error("No se pudo preparar la imagen.");
  return { archivo: reducida, vista: await aDataUrl(reducida) };
}

/** Una captura para la ventana de ampliar. */
interface Foto { src: string; titulo: string }

/** Una captura en pequeño: al pulsarla se ve entera. */
function Miniatura({ src, alt, titulo, onAmpliar, perezosa }: { src: string; alt: string; titulo: string; onAmpliar: () => void; perezosa?: boolean }) {
  return (
    <button type="button" className="djf-foto" onClick={onAmpliar} aria-label={`Ampliar la captura: ${titulo}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} {...(perezosa ? { loading: "lazy" as const, decoding: "async" as const } : {})} />
    </button>
  );
}

function Hueco({
  tipo, src, guardada, onChange, onAmpliar,
}: {
  tipo: TipoCaptura;
  /** Lo que se enseña en el hueco: la imagen nueva o la guardada, o nada. */
  src: string | null;
  /** Hay una captura guardada en el servidor. */
  guardada: boolean;
  onChange: (p: CapturaPendiente) => void;
  onAmpliar: () => void;
}) {
  const campo = useRef<HTMLInputElement>(null);
  const id = useId();
  const [error, setError] = useState("");
  const [encima, setEncima] = useState(false);
  const titulo = ROTULO[tipo];

  async function recibir(archivo: Blob | null | undefined) {
    if (!archivo) return;
    setError("");
    try {
      const lista = await preparar(archivo);
      onChange({ ...lista, quitar: false });
      sonar("elegir");
    } catch (err) {
      sonar("error");
      setError(err instanceof Error ? err.message : "No se pudo usar la imagen.");
    }
  }

  const imagenDe = (lista: DataTransferItemList | undefined) => {
    for (const item of Array.from(lista ?? [])) if (item.kind === "file" && item.type.startsWith("image/")) return item.getAsFile();
    return null;
  };

  return (
    <div className="djf-hueco">
      <div className="djf-hueco-cab">
        <strong>{titulo}</strong>
        {src && (
          <span>
            <button type="button" className="dn-icono" onClick={() => { sonar("pestana"); campo.current?.click(); }} aria-label={`Cambiar la captura: ${titulo}`} title="Cambiar">
              <RefreshCw size={18} aria-hidden="true" />
            </button>
            <button
              type="button" className="dn-icono" aria-label={`Quitar la captura: ${titulo}`} title="Quitar"
              onClick={() => { sonar("borrar"); onChange({ archivo: null, vista: null, quitar: guardada }); }}
            >
              <Trash2 size={18} aria-hidden="true" />
            </button>
          </span>
        )}
      </div>

      <input
        ref={campo} id={id} type="file" accept="image/*" hidden
        onChange={(e) => { void recibir(e.target.files?.[0]); e.target.value = ""; }}
      />

      {src ? (
        <Miniatura src={src} alt={`Captura: ${titulo}`} titulo={titulo} onAmpliar={onAmpliar} />
      ) : (
        /* El hueco es la etiqueta del campo de archivo: pulsarlo abre el
           selector. Se puede enfocar para pegar con Ctrl+V. */
        <label
          htmlFor={id} tabIndex={0}
          className={`djf-soltar${encima ? " is-encima" : ""}`}
          aria-label={`Añadir la captura: ${titulo}`}
          onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); campo.current?.click(); } }}
          onPaste={(e) => { const f = imagenDe(e.clipboardData?.items); if (f) { e.preventDefault(); void recibir(f); } }}
          onDragOver={(e) => { e.preventDefault(); setEncima(true); }}
          onDragLeave={() => setEncima(false)}
          onDrop={(e) => { e.preventDefault(); setEncima(false); void recibir(e.dataTransfer.files?.[0]); }}
        >
          <ImagePlus size={24} aria-hidden="true" />
          <b>Añadir captura</b>
          <small>Elige un archivo, arrástralo o pégalo</small>
        </label>
      )}
      {error && <p className="dn-aviso dn-aviso--error djf-error" role="alert">{error}</p>}
    </div>
  );
}

/** Los dos huecos del formulario de una operación. */
export function TjCapturasCampo({
  editing, pendientes, onChange,
}: {
  editing: Trade | null;
  pendientes: CapturasPendientes;
  onChange: (p: CapturasPendientes) => void;
}) {
  const [ampliada, setAmpliada] = useState<number | null>(null);
  useSonidoVentana(ampliada != null);

  // Lo que enseña cada hueco: la imagen nueva, o la guardada si no se ha quitado.
  const huecos = TIPOS_CAPTURA.map((tipo) => {
    const version = capturaDe(editing, tipo);
    const guardada = editing && version ? urlCaptura(editing.id, tipo, version) : null;
    const p = pendientes[tipo];
    return { tipo, guardada, src: p.vista ?? (p.quitar ? null : guardada) };
  });
  // Solo las puestas se pueden ampliar y pasar de una a otra.
  const fotos: (Foto & { tipo: TipoCaptura })[] = huecos.flatMap((h) => (h.src ? [{ tipo: h.tipo, src: h.src, titulo: ROTULO[h.tipo] }] : []));

  return (
    <>
      <div className="djf-dos">
        {huecos.map(({ tipo, guardada, src }) => (
          <Hueco
            key={tipo}
            tipo={tipo}
            src={src}
            guardada={!!guardada}
            onChange={(p) => onChange({ ...pendientes, [tipo]: p })}
            onAmpliar={() => setAmpliada(Math.max(0, fotos.findIndex((f) => f.tipo === tipo)))}
          />
        ))}
      </div>
      {ampliada != null && fotos.length > 0 && (
        <Ampliada fotos={fotos} inicio={Math.min(ampliada, fotos.length - 1)} onClose={() => setAmpliada(null)} />
      )}
    </>
  );
}

/**
 * La imagen en grande, en una ventana. Se cierra con Escape, con el botón de
 * cerrar o pulsando fuera; con dos capturas, se pasa de una a otra con las
 * flechas (de la ventana o del teclado).
 */
function Ampliada({ fotos, inicio, onClose }: { fotos: Foto[]; inicio: number; onClose: () => void }) {
  const [i, setI] = useState(inicio);
  const n = fotos.length;
  const foto = fotos[Math.min(i, n - 1)];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { e.stopPropagation(); onClose(); }
      else if (n > 1 && (e.key === "ArrowRight" || e.key === "ArrowLeft")) {
        e.stopPropagation();
        setI((x) => (x + (e.key === "ArrowRight" ? 1 : n - 1)) % n);
      }
    };
    const soltar = bloquearScroll();
    window.addEventListener("keydown", onKey, true);
    return () => {
      soltar();
      window.removeEventListener("keydown", onKey, true);
    };
  }, [onClose, n]);

  return createPortal(
    <div className="dn-velo" onClick={onClose}>
      <div className="dn-ventana dn-ventana--ancha djf-ampliada" role="dialog" aria-modal="true" aria-label={`Captura: ${foto.titulo}`} onClick={(e) => e.stopPropagation()}>
        <div className="dn-ventana-cab">
          <div>
            <h3 className="dn-h3">{foto.titulo}</h3>
            {n > 1 && <span className="dn-detalle">{i + 1} de {n}</span>}
          </div>
          <div className="djf-ampliada-botones">
            {n > 1 && (
              <>
                <button type="button" className="dn-icono" aria-label="Captura anterior" onClick={() => { sonar("pestana"); setI((x) => (x + n - 1) % n); }}><ChevronLeft size={20} aria-hidden="true" /></button>
                <button type="button" className="dn-icono" aria-label="Captura siguiente" onClick={() => { sonar("pestana"); setI((x) => (x + 1) % n); }}><ChevronRight size={20} aria-hidden="true" /></button>
              </>
            )}
            <button type="button" className="dn-icono" aria-label="Cerrar" onClick={onClose} autoFocus><X size={20} aria-hidden="true" /></button>
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img key={foto.src} src={foto.src} alt={`Captura: ${foto.titulo}`} />
      </div>
    </div>,
    document.body,
  );
}

/** Las miniaturas en el detalle de una operación. No pinta nada si no hay ninguna. */
export function TjCapturasVista({ trade }: { trade: Trade }) {
  const [ampliada, setAmpliada] = useState<number | null>(null);
  useSonidoVentana(ampliada != null);
  const fotos: Foto[] = TIPOS_CAPTURA.flatMap((tipo) => {
    const version = capturaDe(trade, tipo);
    return version ? [{ src: urlCaptura(trade.id, tipo, version), titulo: ROTULO[tipo] }] : [];
  });
  if (!fotos.length) return null;

  return (
    <div className="djo-capturas">
      {fotos.map(({ src, titulo }, i) => (
        <figure key={titulo}>
          <figcaption className="dn-rotulo">{titulo}</figcaption>
          <Miniatura src={src} alt={`Captura de ${trade.pair}: ${titulo}`} titulo={titulo} perezosa onAmpliar={() => setAmpliada(i)} />
        </figure>
      ))}
      {ampliada != null && <Ampliada fotos={fotos} inicio={ampliada} onClose={() => setAmpliada(null)} />}
    </div>
  );
}
