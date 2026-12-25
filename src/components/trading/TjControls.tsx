"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState, type RefObject } from "react";
import { ChevronDown, Info } from "lucide-react";
import { sonar } from "@/lib/sonidos";
import { useSonidoVentana } from "./useSonidoVentana";

// Los controles que comparten las vistas del Diario. Su CSS, en diario-operaciones.css.

function useClickOutside<T extends HTMLElement = HTMLDivElement>(open: boolean, onClose: () => void) {
  const ref = useRef<T>(null);

  useEffect(() => {
    if (!open) return;
    // pointerdown y no mousedown: con el dedo, mousedown llega tarde (tras
    // soltar) y a veces no llega; así un toque fuera cierra igual que un clic.
    function onDocClick(e: PointerEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose();
    }
    document.addEventListener("pointerdown", onDocClick);
    return () => document.removeEventListener("pointerdown", onDocClick);
  }, [open, onClose]);

  return ref;
}

/** Lo que se despliega nunca se sale de la pantalla: se corre lo justo (`--dx`). */
function useDentroDePantalla(ref: RefObject<HTMLElement | null>, open: boolean) {
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.removeProperty("--dx");
    if (!open) return;
    const r = el.getBoundingClientRect();
    const margen = 12;
    const ancho = document.documentElement.clientWidth;
    const dx = r.left < margen ? margen - r.left : r.right > ancho - margen ? ancho - margen - r.right : 0;
    if (dx) el.style.setProperty("--dx", `${Math.round(dx)}px`);
  }, [ref, open]);
}

/**
 * Explicación de una métrica. En PC se abre al pasar el ratón; en el móvil,
 * al tocar el botón (y se cierra tocando fuera o con Escape).
 */
export function TjInfo({ label, children }: { label: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const ref = useClickOutside<HTMLSpanElement>(open, () => setOpen(false));
  const pop = useRef<HTMLSpanElement>(null);
  const id = useId();
  useSonidoVentana(open);
  useDentroDePantalla(pop, open);

  return (
    <span className={`djo-info${open ? " is-abierta" : ""}`} ref={ref} onKeyDown={e => e.key === "Escape" && setOpen(false)}>
      <button type="button" aria-label={`Qué significa: ${label}`} aria-expanded={open} aria-describedby={id} onClick={() => setOpen(o => !o)}>
        <Info size={16} aria-hidden="true" />
      </button>
      <span role="tooltip" id={id} className="djo-info-pop" ref={pop}>{children}</span>
    </span>
  );
}

/** Opciones en fila con una sola activa: el conmutador de `dentro.css`. */
export function TjSegmented<T extends string>({
  value,
  onChange,
  options,
  label,
  className,
}: {
  value: T;
  onChange: (v: T) => void;
  options: { value: T; label: string; icono?: React.ReactNode }[];
  label: string;
  className?: string;
}) {
  return (
    <div className={`dn-conmutador djo-seg${className ? ` ${className}` : ""}`} role="tablist" aria-label={label}>
      {options.map(o => (
        <button
          key={o.value} type="button" role="tab" aria-selected={o.value === value}
          onClick={() => { if (o.value !== value) sonar("pestana"); onChange(o.value); }}
        >
          {o.icono}
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function TjSelect({
  value,
  onChange,
  options,
  compact = false,
}: {
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
  compact?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const ref = useClickOutside(open, () => setOpen(false));
  const selected = options.find(o => o.value === value);
  useSonidoVentana(open);

  const lista = useRef<HTMLUListElement>(null);
  useDentroDePantalla(lista, open);

  // Al abrir, el foco pasa a la opción elegida: así el menú se maneja también
  // con el teclado (flechas, Intro y Escape), no solo con el ratón.
  useEffect(() => {
    if (!open) return;
    const activa = lista.current?.querySelector<HTMLElement>('[aria-selected="true"]') ?? lista.current?.querySelector<HTMLElement>("li");
    activa?.focus({ preventScroll: true });
  }, [open]);

  function elegir(v: string) {
    onChange(v);
    setOpen(false);
    ref.current?.querySelector<HTMLElement>("button")?.focus({ preventScroll: true });
  }

  function conTeclado(e: React.KeyboardEvent<HTMLLIElement>, v: string) {
    const li = e.currentTarget;
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); elegir(v); }
    else if (e.key === "ArrowDown") { e.preventDefault(); (li.nextElementSibling as HTMLElement | null)?.focus(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); (li.previousElementSibling as HTMLElement | null)?.focus(); }
    else if (e.key === "Escape" || e.key === "Tab") {
      // Escape cierra el menú, no la ventana en la que esté.
      if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); }
      setOpen(false);
      if (e.key === "Escape") ref.current?.querySelector<HTMLElement>("button")?.focus({ preventScroll: true });
    }
  }

  return (
    <div className={`djo-select${compact ? " is-compacto" : ""}`} ref={ref}>
      <button type="button" className="djo-select-boton" aria-haspopup="listbox" aria-expanded={open} onClick={() => setOpen(o => !o)}>
        <span>{selected?.label ?? value}</span>
        <ChevronDown size={18} aria-hidden="true" />
      </button>
      {open && (
        <ul className="djo-menu" role="listbox" ref={lista}>
          {options.map(opt => (
            <li
              key={opt.value} role="option" tabIndex={-1} aria-selected={opt.value === value}
              onClick={() => { sonar("elegir"); elegir(opt.value); }}
              onKeyDown={e => conTeclado(e, opt.value)}
            >
              {opt.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
