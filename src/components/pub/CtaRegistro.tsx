import Link from "next/link";
import BotonGoogle from "@/components/BotonGoogle";
import Tecla from "@/components/cuaderno/Tecla";

/**
 * Los dos botones de registro de las páginas públicas, los mismos que en el
 * hero de la portada: «Continuar con Google» (sin formulario ni correo de
 * confirmación) y «Crear cuenta con mi correo». Debajo, que es gratis y la
 * puerta para quien ya tiene cuenta.
 *
 * Solo se pinta para quien NO ha entrado: la página decide. Los estilos, en
 * pub.css (`.pb-registro`). Con `fila`, los dos botones van uno al lado del
 * otro (en el móvil vuelven a apilarse).
 */
export default function CtaRegistro({ fila = false, pie = true, next, className }: {
  fila?: boolean;
  /** La línea «Gratis y sin tarjeta. ¿Ya tienes cuenta? Entrar». */
  pie?: boolean;
  /**
   * La ruta propia a la que se vuelve tras crear la cuenta o entrar
   * (`/calculadora`, `/glosario`). Sin ella, al panel. Es la página desde la
   * que se registra: quien estaba calculando sigue calculando.
   */
  next?: string;
  className?: string;
}) {
  const vuelta = next ? `?next=${encodeURIComponent(next)}` : "";
  return (
    <div className={`pb-registro${fila ? " pb-registro--fila" : ""}${className ? ` ${className}` : ""}`}>
      <BotonGoogle next={next} />
      <Tecla href={`/register${vuelta}`} ancho color="naranja">Crear cuenta con mi correo</Tecla>
      {pie && (
        <p className="pb-registro-pie">
          Gratis y sin tarjeta. ¿Ya tienes cuenta? <Link href={`/login${vuelta}`}>Entrar</Link>
        </p>
      )}
    </div>
  );
}
