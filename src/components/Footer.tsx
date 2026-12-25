import Link from "next/link";
import SocialLinks from "@/components/SocialLinks";
import { detalleDe, herramienta } from "@/lib/herramientas";
import MarcaLogo from "@/components/MarcaLogo";
import PieCuenta from "@/components/PieCuenta";
import "./pie.css";

/* El aviso de riesgo: el resumen y lo que sale al desplegarlo. */
const RIESGO =
  "El contenido de AdelinBTC Academy tiene fines exclusivamente educativos e informativos y no constituye asesoramiento financiero, de inversión, legal ni fiscal. Las criptomonedas son activos de alto riesgo y alta volatilidad: su valor puede caer drásticamente y podrías perder la totalidad del capital invertido.";
const RIESGO_SIGUE =
  "Rentabilidades pasadas no garantizan resultados futuros. Ninguna herramienta, guía o análisis de esta web debe interpretarse como una recomendación de compra o venta. Realiza siempre tu propia investigación (DYOR) y consulta con un asesor financiero cualificado antes de tomar decisiones de inversión.";
/* Misma cláusula que cierra <DisclaimerRiesgo> en las herramientas. Va también
   en el pie porque sale en TODAS las páginas: es el único sitio que cubre
   también las guías y el foro. */
const RESPONSABILIDAD = (
  <>
    <strong>Tú decides y tú respondes.</strong> El uso que hagas de cualquier información publicada en
    esta web —cifras, operaciones, análisis, estadísticas o herramientas— es responsabilidad
    exclusivamente tuya. Ninguna decisión de inversión que tomes a partir de este contenido genera
    responsabilidad alguna para AdelinBTC Academy ni para su autor. <strong>Esto no es un grupo de
    señales</strong>: no se te dice qué comprar, ni cuándo, ni a qué precio, y no se recomienda copiar
    ninguna operación.
  </>
);

/**
 * El pie de todas las páginas (pie.css): una sola pieza oscura con la marca,
 * lo gratuito, lo de pago, el registro (o tu cuenta) y el aviso de riesgo.
 *
 * Los nombres y las rutas de las herramientas salen del catálogo
 * (`@/lib/herramientas`, fuente única), y van a su ficha pública: el pie no
 * sabe quién mira. El foro no está porque solo existe para quien puede entrar
 * (lo decide la barra).
 */
export default function Footer() {
  const year = new Date().getFullYear();
  const prediccion = herramienta("prediccion");
  const diario = herramienta("diario");
  const cartera = herramienta("portfolio");
  const cursos = herramienta("cursos");

  return (
    <footer className="pie">
      <div className="pie-inner">
        <div className="pie-columnas">
          <div>
            <Link href="/" className="pie-marca"><MarcaLogo /></Link>
            <p className="pie-lema">Formación profesional en criptomonedas, paso a paso.</p>
            <SocialLinks />
          </div>
          <div className="pie-grupo">
            <span className="pie-rotulo">Gratis</span>
            <Link href="/guias">Guías</Link>
            <Link href="/glosario">Diccionario cripto</Link>
            <Link href={detalleDe(prediccion)}>{prediccion.label}</Link>
          </div>
          <div className="pie-grupo">
            <span className="pie-rotulo">Premium</span>
            <Link href={detalleDe(cursos)}>{cursos.label}</Link>
            <Link href={detalleDe(cartera)}>{cartera.label}</Link>
            <Link href={detalleDe(diario)}>{diario.label}</Link>
            <Link href="/premium">Hazte Premium</Link>
          </div>
          <PieCuenta />
        </div>

        <div className="pie-aviso">
          <p><strong>Aviso de riesgo.</strong> {RIESGO} <strong>Esto no es un grupo de señales.</strong></p>
          <details>
            <summary>Leer el aviso completo</summary>
            <div>
              <p>{RIESGO_SIGUE}</p>
              <p>{RESPONSABILIDAD}</p>
            </div>
          </details>
        </div>

        <div className="pie-fin">
          <span>© {year} AdelinBTC Academy</span>
          <span className="pie-legal">
            <Link href="/aviso-legal">Aviso legal</Link>
            <Link href="/privacidad">Privacidad</Link>
            <Link href="/cookies">Cookies</Link>
          </span>
          <a href="https://www.coingecko.com" target="_blank" rel="noopener noreferrer">Datos de mercado de CoinGecko</a>
        </div>
      </div>
    </footer>
  );
}
