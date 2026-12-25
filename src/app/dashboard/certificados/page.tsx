import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { certificadosDelAlumno, cursoPorSlug, cursosPublicados } from "@/lib/cursos";
import VitrinaCertificados, { type EjemploVitrina } from "@/components/VitrinaCertificados";
import { formatoNota } from "@/lib/cursos-progreso";

export const metadata: Metadata = {
  title: "Mis certificados",
  robots: { index: false, follow: false },
};

/**
 * Mis certificados: todos los que el alumno ha ganado al aprobar el
 * examen final de un curso, para verlos y descargarlos cuando quiera.
 *
 * Vive en /dashboard y no en /aula a propósito: el aula exige Premium, y un
 * certificado ganado tiene que poder descargarse siempre, también si después
 * se cancela la suscripción. Lee con la sesión del alumno (solo los suyos).
 */
export default async function CertificadosPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=/dashboard/certificados");

  const [certificados, { data: perfil }] = await Promise.all([
    certificadosDelAlumno(user.id),
    supabase.from("profiles").select("full_name").eq("id", user.id).single(),
  ]);
  const nombre = perfil?.full_name || user.email?.split("@")[0] || undefined;

  // Vitrina vacía: una muestra con su nombre y el primer curso publicado.
  let ejemplo: EjemploVitrina | null = null;
  if (certificados.length === 0) {
    const [primero] = await cursosPublicados();
    const curso = primero ? await cursoPorSlug(primero.slug) : null;
    if (curso) ejemplo = { titulo: curso.curso.titulo, logro: curso.curso.logro, color: curso.curso.color, fecha: curso.curso.updated_at };
  }

  const media = certificados.length ? certificados.reduce((t, c) => t + c.nota_final, 0) / certificados.length : 0;

  return (
    <main className="pb-main dn" style={{ "--dn-c": "var(--lila-o)" } as React.CSSProperties}>
      <section className="pb-franja pb-franja--tinta pb-franja--hero">
        <div className="pb-in">
          <header className="dn-cab">
            <div>
              <h1 className="dn-h1">Mis certificados</h1>
              <p className="dn-sub">
                Cada curso que apruebas deja aquí el suyo. Se queda en tu cuenta aunque cambies de plan, y cualquiera
                puede comprobar que es auténtico con su código.
              </p>
            </div>
            {certificados.length > 0 && (
              <ul className="dn-cifras ctv-cifras">
                <li><span className="dn-rotulo">Certificados</span><span className="dn-numero">{certificados.length}</span></li>
                <li><span className="dn-rotulo">Nota media</span><span className="dn-numero">{formatoNota(media)}</span></li>
              </ul>
            )}
          </header>
        </div>
      </section>

      <section className="pb-franja pb-franja--lila">
        <div className="pb-in">
          <VitrinaCertificados certificados={certificados} nombre={nombre} ejemplo={ejemplo} />
        </div>
      </section>
    </main>
  );
}
