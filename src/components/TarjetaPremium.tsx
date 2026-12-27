import type { ReactNode } from "react";
import Link from "next/link";
import { Check, CreditCard, Crown, ShieldCheck, Zap } from "lucide-react";
import BotonPremium from "@/components/pub/BotonPremium";
import { PREMIUM_PRICE_EUR, precioEur } from "@/lib/stripe";
import "./tarjeta-premium.css";

const PRECIO = precioEur(PREMIUM_PRICE_EUR);
const PRECIO_DIA = precioEur(Math.round((PREMIUM_PRICE_EUR / 30) * 100) / 100);

type Pieza = "portfolio" | "diario" | "foro" | "cursos";

/** Lo que incluye Premium: cada pieza, enlazada y, para la página en la que se está, destacada. */
const PIEZAS: Record<Pieza, { texto: ReactNode; destacado: ReactNode }> = {
  portfolio: {
        texto: <><Link href="/herramientas/portfolio">Portfolio Adelin</Link>: spot y DCA de Bitcoin</>,
    destacado: <><strong>Portfolio Adelin</strong>: spot y DCA de Bitcoin</>,
  },
  diario: {
        texto: <>El <Link href="/herramientas/diario">Diario de Trading</Link> avanzado</>,
    destacado: <>El <strong>Diario de Trading</strong> avanzado</>,
  },
  foro: {
        texto: <>El <Link href="/foro">foro</Link> de preguntas y respuestas</>,
    destacado: <>El <strong>foro</strong> de preguntas y respuestas</>,
  },
  cursos: {
        texto: <>Todos los <Link href="/cursos">cursos</Link>, con examen y certificado</>,
    destacado: <><strong>Todos los cursos</strong>, con examen y certificado, también los que lleguen</>,
  },
};
const ORDEN: Pieza[] = ["portfolio", "diario", "foro", "cursos"];

/**
 * La tarjeta Premium del final de página, la MISMA en el portfolio, el diario
 * y los cursos (19-11-2026, pedido por el admin). Rehecha el 24-12-2026 con el
 * diseño nuevo: una ficha violeta con lo que incluye (la pieza de la página en
 * la que se está, primera y marcada con «estás aquí»; cada una de las demás
 * enlaza a la página que la explica) y, al lado, una caja blanca con el precio
 * y el botón.
 *
 * `accionPremium`: lo que ve quien ya es Premium en lugar del botón de compra
 * (p. ej. «Abrir el portfolio»). Sin él, a quien ya es Premium no se le enseña
 * la tarjeta: la página decide si la pinta.
 *
 * `conSesion`: a quien no ha entrado se le recuerda que puede entrar con su
 * cuenta. El botón de compra ya pasa solo por el registro (/api/checkout).
 */
export default function TarjetaPremium({
  aqui,
  esPremium = false,
  conSesion = false,
  accionPremium,
}: {
  /** La pieza de la página en la que se está. Sin ella (la portada), ninguna va marcada. */
  aqui?: Pieza;
  esPremium?: boolean;
  conSesion?: boolean;
  accionPremium?: ReactNode;
}) {
  const piezas = aqui ? [aqui, ...ORDEN.filter((p) => p !== aqui)] : ["cursos" as const, ...ORDEN.filter((p) => p !== "cursos")];

  return (
    <section className="tp" id="suscribirse" aria-labelledby="tp-titulo">
      <div className="tp-texto">
        <p className="tp-sello"><Crown size={15} strokeWidth={2.4} fill="currentColor" aria-hidden="true" /> Premium · todo incluido</p>
        <h2 id="tp-titulo" className="tp-titulo">Ábrelo y <span>júzgalo tú</span></h2>
        <ul className="tp-incluye">
          {piezas.map((p) => {
            const pieza = PIEZAS[p];
            const check = <span className="tp-check" aria-hidden="true"><Check size={15} strokeWidth={3.6} /></span>;
            return p === aqui ? (
              <li key={p} className="tp-aqui">
                {check}
                <span>{pieza.destacado} <span className="tp-aqui-nota">Estás aquí</span></span>
              </li>
            ) : (
              <li key={p}>{check}<span>{pieza.texto}</span></li>
            );
          })}
        </ul>
      </div>

      <div className="tp-caja">
        {esPremium ? (
          <p className="tp-ya">Ya tienes acceso.</p>
        ) : (
          <p className="tp-precio">
            <strong>{PRECIO}</strong>
            <span>al mes</span>
            <small>Unos {PRECIO_DIA} al día. El precio se te queda fijado.</small>
          </p>
        )}
        {esPremium ? accionPremium : <BotonPremium tamano="grande" ancho />}
        {!esPremium && (
          <ul className="tp-confianza">
            <li><ShieldCheck size={16} strokeWidth={2.4} aria-hidden="true" />Sin permanencia</li>
            <li><Zap size={16} strokeWidth={2.4} aria-hidden="true" />Acceso inmediato</li>
            <li><CreditCard size={16} strokeWidth={2.4} aria-hidden="true" />Pago seguro con Stripe</li>
          </ul>
        )}
        {!esPremium && !conSesion && (
          <p className="tp-entrar">¿Ya tienes cuenta? <Link href="/login">Entrar</Link></p>
        )}
      </div>
    </section>
  );
}
