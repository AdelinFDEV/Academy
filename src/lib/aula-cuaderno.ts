import { trocear } from "./aula-bloques";

/**
 * El bloque `cuaderno`: una caja donde el alumno escribe su respuesta a un
 * ejercicio. Aquí, lo que comparten el navegador y el servidor, sin nada que
 * dependa de ninguno de los dos: la forma de sus datos, el tope de largo y
 * cómo se sacan los cuadernos del HTML de una lección.
 *
 * Lo que se escribe se guarda por alumno, curso y `clave` (tabla
 * `curso_apuntes`) y se junta en `/aula/<curso>/plan`. Por eso la `clave` de un
 * cuaderno es para siempre, como la de una pregunta de examen: cambiarla deja
 * huérfano lo que los alumnos tenían escrito.
 */
export interface DatosCuaderno {
  /** Única en el curso y estable. Minúsculas, cifras y guiones. */
  clave: string;
  /** La pregunta o la instrucción: lo que el alumno tiene que escribir. */
  titulo: string;
  /**
   * Dónde va a volver a leer el alumno lo que escribe: «Lo releerás en el módulo
   * 5, antes de firmar tu plan». Sin un uso posterior, la caja sobra (CURSOS.md
   * § 2), así que `subir-curso.mjs` y `check:curso` no dejan pasar una sin él.
   * Aquí es opcional solo para que una lección mal escrita no se quede en blanco.
   */
  uso?: string;
  /** Una pista corta, bajo el título. */
  ayuda?: string;
  /** Una respuesta de muestra, que se despliega. */
  ejemplo?: string;
}

/** El tope de una respuesta. El mismo en la caja, en la API y en la base de datos. */
export const LARGO_APUNTE = 4000;

const CLAVE = /^[a-z0-9]+(-[a-z0-9]+)*$/;

export const claveValida = (clave: unknown): clave is string => typeof clave === "string" && clave.length <= 60 && CLAVE.test(clave);

export function validarCuaderno(d: unknown): d is DatosCuaderno {
  const x = d as DatosCuaderno | null;
  return !!x && claveValida(x.clave) && typeof x.titulo === "string" && x.titulo.trim() !== ""
    && (x.uso === undefined || typeof x.uso === "string")
    && (x.ayuda === undefined || typeof x.ayuda === "string")
    && (x.ejemplo === undefined || typeof x.ejemplo === "string");
}

/** Los cuadernos de una lección, en el orden en que salen. Los mal escritos se saltan. */
export function cuadernosDe(contenido: string): DatosCuaderno[] {
  return trocear(contenido).flatMap((t) => (t.tipo === "bloque" && t.bloque === "cuaderno" && validarCuaderno(t.datos) ? [t.datos] : []));
}
