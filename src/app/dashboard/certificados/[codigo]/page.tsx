import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { certificadosDelAlumno } from "@/lib/cursos";
import Certificado from "@/components/aula/Certificado";
import Tecla from "@/components/cuaderno/Tecla";
import BotonImprimir from "@/components/aula/BotonImprimir";
import BotonLinkedIn from "@/components/aula/BotonLinkedIn";
import "@/components/vitrina-certificados.css";

type Props = { params: Promise<{ codigo: string }> };

export const metadata: Metadata = {
  title: "Tu certificado",
  robots: { index: false, follow: false },
};

/**
 * Un certificado de la vitrina, a tamaño completo y listo para «Guardar como
 * PDF». Solo lo abre su dueño: la lectura va con su sesión, y un código ajeno
 * da 404. La copia pública, sin descarga, es /cursos/verificar/<codigo>.
 */
export default async function CertificadoVitrinaPage({ params }: Props) {
  const { codigo } = await params;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect(`/login?next=${encodeURIComponent(`/dashboard/certificados/${codigo}`)}`);

  const [cert] = await certificadosDelAlumno(user.id, codigo);
  if (!cert) notFound();

  return (
    <main className="pb-main dn" style={{ "--dn-c": "var(--lila-o)" } as React.CSSProperties}>
      <section className="pb-franja pb-franja--tinta pb-franja--hero">
        <div className="pb-in">
          <nav aria-label="Migas de pan">
            <ol className="pb-migas">
              <li><Link href="/dashboard/certificados">Mis certificados</Link></li>
              <li aria-current="page">{cert.curso.titulo}</li>
            </ol>
          </nav>
          <header className="dn-cab">
            <div>
              <h1 className="dn-h1">{cert.curso.titulo}</h1>
              <p className="dn-sub">
                Pulsa «Descargar en PDF» y, en el diálogo de impresión, elige «Guardar como PDF». Sale en A4 apaisado.
              </p>
            </div>
            <div className="dn-acciones">
              <BotonImprimir />
              <Tecla href={`/cursos/verificar/${cert.codigo}`} color="blanca">Página de verificación</Tecla>
              <BotonLinkedIn curso={cert.curso.titulo} codigo={cert.codigo} fecha={cert.created_at} />
            </div>
          </header>
        </div>
      </section>

      <section className="pb-franja pb-franja--lila" aria-label="El certificado">
        <div className="pb-in">
          <div className="ctv-grande">
            <Certificado
              completo
              nombre={cert.nombre}
              curso={cert.curso.titulo}
              logro={cert.curso.logro}
              notaFinal={cert.nota_final}
              notaModulos={cert.nota_modulos}
              notaExamen={cert.nota_examen}
              fecha={cert.created_at}
              codigo={cert.codigo}
              color={cert.curso.color}
            />
          </div>
        </div>
      </section>
    </main>
  );
}
