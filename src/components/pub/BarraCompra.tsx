"use client";

import { useEffect, useState, type ReactNode } from "react";

/**
 * La barra de compra del móvil (27-12-2026), en las páginas largas que venden
 * Premium: la ficha de un curso y /premium. Miden diez o doce pantallas y el
 * botón solo salía arriba, a media página y al final. Se queda fija abajo
 * mientras NO hay otro botón de compra a la vista: los que la página marca con
 * `data-compra`. Aparece al pasar el primero (el del hero) y se va al llegar
 * a cualquiera de los demás.
 *
 * Solo se pinta en el móvil (pub.css, `.pb-barra-compra`) y solo para quien
 * no es Premium (lo decide la página). El precio y el botón llegan ya hechos.
 */
export default function BarraCompra({ children }: { children: ReactNode }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const otros = document.querySelectorAll("[data-compra]");
    if (!otros.length) return;
    const aLaVista = new Set<Element>();
    let pasadoElHero = false;
    const mirar = () => setVisible(pasadoElHero && aLaVista.size === 0);
    const ojo = new IntersectionObserver((cambios) => {
      for (const c of cambios) {
        if (c.isIntersecting) aLaVista.add(c.target);
        else aLaVista.delete(c.target);
        // El primero es el del hero: una vez queda por encima, ya se ha pasado.
        if (c.target === otros[0]) pasadoElHero = !c.isIntersecting && c.boundingClientRect.top < 0;
      }
      mirar();
    });
    otros.forEach((o) => ojo.observe(o));
    return () => ojo.disconnect();
  }, []);

  return (
    <div className="pb-barra-compra" data-visible={visible} aria-hidden={!visible} inert={!visible}>
      {children}
    </div>
  );
}
