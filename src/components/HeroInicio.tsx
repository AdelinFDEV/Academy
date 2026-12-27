import Link from "next/link";
import Image from "next/image";
import { Check, Crown } from "lucide-react";
import BotonGoogle from "@/components/BotonGoogle";
import Tecla from "@/components/cuaderno/Tecla";
import { detalleDe, herramienta } from "@/lib/herramientas";
import "./hero-inicio.css";

/**
 * El hero de la portada para quien entra SIN sesión
 * (24-12-2026, rama rediseno-conversion; pedido por el admin: «más
 * profesional, que quien entra nuevo vea directamente lo que tiene, directo
 * al CTA, sin tanto ruido»).
 *
 * Dos columnas y una sola idea por columna:
 *  · A la izquierda, qué es esto y el registro sin salir de la página: con
 *    Google o con el correo. Debajo, una línea: gratis, sin tarjeta, y el
 *    acceso para quien ya tiene cuenta.
 *  · A la derecha, las cuatro piezas principales: Cursos, Portfolio Adelin,
 *    Diario de Trading y Foro. Cada tarjeta es su color, su pegatina en
 *    grande, el nombre y UNA línea con su dato real; toda ella lleva a la
 *    página que la explica (sin botón de flecha ni texto de relleno).
 *  · Abajo, una tira con lo que se usa gratis y sin cuenta.
 *
 * Lo que se promete está comprobado contra el código (PLATAFORMA.md, «No
 * prometas lo que el producto no hace»): las tres piezas son de Premium y lo
 * dicen; el foro se lee gratis y publicar es de Premium (/premium, COMPARA).
 * Ninguna cifra se escribe a mano: llegan contadas desde la página.
 *
 * Lleva el único <h1> de la portada. Con sesión sale HeroSesion, con el suyo.
 */

type Tono = "lila" | "menta" | "azul" | "coral" | "cielo";

type Pieza = {
  id: string;
  tono: Tono;
  nombre: string;
  /** Una sola línea: qué es, con su dato real. Nada más. */
  linea: string;
  href: string;
  pegatina: string;
  /** La etiqueta de arriba a la derecha: de pago, o lo que se puede hacer gratis. */
  etiqueta: "premium" | string;
};

export default function HeroInicio({ guias, terminos, cursos, horas, foro }: {
  /** Guías publicadas. */
  guias: number;
  /** Términos del diccionario con página propia. */
  terminos: number;
  /** Cursos publicados. */
  cursos: number;
  /** Horas de clase entre todos los cursos, redondeadas. */
  horas: number;
  /** Si el foro está abierto para quien mira. Cerrado, su tarjeta es la de las guías. */
  foro: boolean;
}) {
  const piezas: Pieza[] = [
    {
      id: "cursos",
      tono: "lila",
      nombre: "Cursos",
      // Las horas de clase pesan más que el número de cursos (pedido por el admin, 26-12-2026).
      linea: cursos > 0 && horas > 0 ? `${cursos} cursos, ${horas} horas de clase` : cursos > 0 ? `${cursos} cursos con certificado` : "Con certificado",
      href: detalleDe(herramienta("cursos")),
      pegatina: "/cuaderno/cursos-pegatina.webp",
      etiqueta: "premium",
    },
    {
      id: "portfolio",
      tono: "menta",
      nombre: herramienta("portfolio").label,
      linea: "Mis posiciones reales, en directo",
      href: detalleDe(herramienta("portfolio")),
      pegatina: "/cuaderno/portfolio-pegatina.webp",
      etiqueta: "premium",
    },
    {
      id: "diario",
      tono: "azul",
      nombre: herramienta("diario").label,
      linea: "Mira dónde fallas al operar",
      href: detalleDe(herramienta("diario")),
      pegatina: "/cuaderno/diario-pegatina.webp",
      etiqueta: "premium",
    },
    foro
      ? {
          id: "foro",
          tono: "coral",
          nombre: "Foro",
          linea: "Pregunta y te responden",
          href: "/foro",
          pegatina: "/cuaderno/burbujas-pegatina.webp",
          etiqueta: "Leerlo es gratis",
        }
      : {
          id: "guias",
          tono: "cielo",
          nombre: "Guías",
          linea: `${guias} guías con ejercicios y quiz`,
          href: "/guias",
          pegatina: "/cuaderno/lupa-pegatina.webp",
          etiqueta: "Gratis",
        },
  ];

  return (
    <section className="hi" aria-labelledby="hi-titulo">
      {/* El movimiento de fondo: tres ondas (hero-inicio.css). Decoración. */}
      <div className="hi-ondas" aria-hidden="true"><i /><i /><i /></div>
      <div className="hi-inner">
        <div className="hi-texto">
          <h1 id="hi-titulo" className="hi-titulo">
            {/* Tres líneas fijas: cada una entra entera en la columna (hero-inicio.css). */}
            <span className="hi-titulo-linea">Formación profesional</span>{" "}
            <span className="hi-titulo-linea">en criptomonedas,</span>{" "}
            <span className="hi-titulo-linea">
              <span className="hi-titulo-marca">paso a paso</span>
            </span>
          </h1>
          {/* Para qué sirve, no qué hay: las cuatro piezas ya están en las
              tarjetas de al lado, y repetirlas aquí era decirlo dos veces. */}
          <p className="hi-lead">
            Aprende desde cero, sigue mis operaciones y&nbsp;lleva la cuenta de todo tu trading.
          </p>

          {/* El registro, en el propio hero: con Google no hay formulario,
              captcha ni correo de confirmación. Las dos teclas, con su color:
              sin la naranja la columna se quedaba sosa (27-12-2026). */}
          <div className="hi-acciones">
            <BotonGoogle />
            <Tecla href="/register" ancho className="hi-cta">Crear cuenta con mi correo</Tecla>
          </div>
          {/* Lo que da la cuenta gratis, en dos marcas. */}
          <ul className="hi-ventajas">
            <li><Check size={16} strokeWidth={3.4} aria-hidden="true" />Gratis y sin tarjeta</li>
            <li><Check size={16} strokeWidth={3.4} aria-hidden="true" />Guarda guías y suma logros</li>
          </ul>
          <p className="hi-pie">
            ¿Ya tienes cuenta? <Link href="/login">Entrar</Link>
          </p>
        </div>

        <ul className="hi-piezas" aria-label="Lo que hay en la academia">
          {piezas.map((p) => (
            <li key={p.id}>
              <Link href={p.href} className={`hi-pieza hi-pieza--${p.tono}`}>
                {/* La mancha de color y la pegatina, grandes, en la esquina:
                    son el dibujo de la tarjeta. Decoración. */}
                <span className="hi-pieza-mancha" aria-hidden="true" />
                <Image src={p.pegatina} alt="" width={220} height={220} className="hi-pieza-pegatina" draggable={false} />
                {p.etiqueta === "premium" ? (
                  <span className="hi-pieza-etiqueta hi-pieza-etiqueta--premium">
                    <Crown size={13} strokeWidth={2.4} fill="currentColor" aria-hidden="true" /> Premium
                  </span>
                ) : (
                  <span className="hi-pieza-etiqueta">{p.etiqueta}</span>
                )}
                <span className="hi-pieza-nombre">{p.nombre}</span>
                <span className="hi-pieza-linea">{p.linea}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Lo que se usa sin cuenta: tres columnas en una franja al pie del hero
          (boceto elegido por el admin el 24-12-2026). Cada una lleva a su
          página (27-12-2026: parecían enlaces y no lo eran). Los iconos, a
          color y con volumen, son de Fluent (Microsoft, licencia MIT). */}
      <ul className="hi-gratis" aria-label="Gratis y sin registro">
        {[
          { href: "/guias", icono: "guias", titulo: `${guias} guías interactivas`, linea: "Cada criptomoneda, a fondo" },
          { href: "/glosario", icono: "terminos", titulo: `${terminos} términos explicados`, linea: "Sin tecnicismos y al grano" },
          { href: detalleDe(herramienta("prediccion")), icono: "calculadora", titulo: "Calculadora de precio", linea: "¿Puede llegar a ese precio?" },
        ].map((g) => (
          <li key={g.href}>
            <Link href={g.href}>
              <Image src={`/iconos/${g.icono}.svg`} alt="" width={48} height={48} unoptimized draggable={false} />
              <span>
                <strong>{g.titulo}</strong>
                <small>{g.linea}</small>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
