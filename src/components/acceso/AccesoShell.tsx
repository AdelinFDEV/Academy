import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronLeft } from "lucide-react";
import MarcaLogo from "@/components/MarcaLogo";
import EnviarALaVista from "./EnviarALaVista";
import "./acceso.css";

/**
 * El marco de las pantallas de acceso: /login, /register, /forgot-password,
 * /auth/reset-password y /mfa-challenge. Lleva el único <h1>. No tienen la
 * barra de la web, así que trae su propia marca.
 *
 * Azul noche (24-12-2026, boceto «Titular grande», elegido por el admin entre
 * cuatro): en el ordenador, el titular enorme a la izquierda con la otra salida
 * debajo y el formulario a la derecha; en el móvil, uno encima del otro.
 */

export default function AccesoShell({
  titulo,
  talla = "media",
  lead,
  lado,
  aparte,
  children,
}: {
  titulo: string;
  /** El cuerpo del titular, según lo largo que sea. */
  talla?: "grande" | "media" | "larga";
  lead?: ReactNode;
  /** Algo más bajo el titular, solo en el ordenador (los requisitos de la
   *  contraseña en el registro). */
  lado?: ReactNode;
  /** La otra salida, bajo el titular y solo en el ordenador: quien entra sin
   *  tener cuenta, al registro, y al revés. En el móvil va en `.acc-pie`. */
  aparte?: { pregunta: string; texto: string; href: string };
  children: ReactNode;
}) {
  return (
    <main className="acc">
      <EnviarALaVista />
      <header className="acc-cabeza">
        <Link href="/" className="acc-marca" aria-label="AdelinBTC Academy: ir a la portada">
          <MarcaLogo prioridad />
        </Link>
        <Link href="/" className="acc-volver">
          <ChevronLeft size={18} strokeWidth={2.6} aria-hidden="true" />
          Volver a la web
        </Link>
      </header>

      <div className="acc-mesa">
        <section className="acc-hoja" aria-labelledby="acc-titulo">
          <div className="acc-presenta">
            <h1 id="acc-titulo" className={`acc-titulo acc-titulo--${talla}`}>{titulo}</h1>
            {lead && <p className="acc-lead">{lead}</p>}
            {lado && <div className="acc-lado-pc" aria-hidden="true">{lado}</div>}
            {aparte && (
              <p className="acc-aparte">
                {aparte.pregunta}
                <Link href={aparte.href}>{aparte.texto}</Link>
              </p>
            )}
          </div>
          <div className="acc-cuerpo">{children}</div>
        </section>
      </div>
    </main>
  );
}
