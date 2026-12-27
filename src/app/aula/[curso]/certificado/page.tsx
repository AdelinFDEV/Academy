import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import AulaShell from "@/components/aula/AulaShell";
import Certificado from "@/components/aula/Certificado";
import BotonImprimir from "@/components/aula/BotonImprimir";
import BotonLinkedIn from "@/components/aula/BotonLinkedIn";
import Tecla from "@/components/cuaderno/Tecla";
import { exigirAula } from "../../contexto";
import "@/components/vitrina-certificados.css";

type Props = { params: Promise<{ curso: string }> };

export const metadata: Metadata = { title: "Tu certificado" };

/**
 * El certificado del alumno, recién ganado o cuando vuelva a verlo. Sin
 * certificado, a la portada del aula. Al imprimir, certificado.css deja solo el
 * certificado.
 */
export default async function CertificadoPage({ params }: Props) {
  const { curso: slug } = await params;
  const ctx = await exigirAula(slug, `/aula/${slug}/certificado`);
  const cert = ctx.datos.certificado;
  if (!cert) redirect(`/aula/${slug}`);

  return (
    <AulaShell ctx={ctx} activo={{ certificado: true }}>
      <section className="pb-franja pb-franja--tinta pb-franja--hero">
        <div className="pb-in">
          <header className="dn-cab">
            <div>
              <h1 className="dn-h1">Tu certificado</h1>
              <p className="dn-sub">
                Has ganado el logro <b>{ctx.curso.curso.logro}</b>. Descarga el certificado en PDF desde el diálogo de
                impresión; también queda guardado en{" "}
                <Link href="/dashboard/certificados" className="pb-enlace">Mis certificados</Link>.
              </p>
            </div>
            <div className="dn-acciones">
              <BotonImprimir />
              <Tecla href={`/cursos/verificar/${cert.codigo}`} color="blanca">Página de verificación</Tecla>
              <BotonLinkedIn curso={ctx.curso.curso.titulo} codigo={cert.codigo} fecha={cert.created_at} />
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
              curso={ctx.curso.curso.titulo}
              logro={ctx.curso.curso.logro}
              notaFinal={cert.nota_final}
              notaModulos={cert.nota_modulos}
              notaExamen={cert.nota_examen}
              fecha={cert.created_at}
              codigo={cert.codigo}
              color={ctx.curso.curso.color}
            />
          </div>
        </div>
      </section>
    </AulaShell>
  );
}
