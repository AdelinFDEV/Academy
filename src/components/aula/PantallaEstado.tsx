import type { ReactNode } from "react";

/** Una pantalla sin más que decir un estado: cerrado, en espera o ya aprobado. */
export default function PantallaEstado({ icono, sobre, titulo, children, accion }: {
  icono: ReactNode;
  sobre?: string;
  titulo: string;
  children: ReactNode;
  accion: ReactNode;
}) {
  return (
    <section className="pb-franja pb-franja--tinta au-estado">
      <div className="pb-in">
        <p className="au-estado-sobre">{icono} {sobre}</p>
        <h1 className="dn-h1">{titulo}</h1>
        <p className="pb-lead pb-suave">{children}</p>
        <div className="au-estado-accion">{accion}</div>
      </div>
    </section>
  );
}
