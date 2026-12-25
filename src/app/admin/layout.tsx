import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import SiteNav from "@/components/SiteNav";
import AdminNav from "@/components/admin/AdminNav";
import "@/components/pub/pub.css";
import "@/components/pub/dentro.css";
import "./admin.css";

/**
 * El armazón de /admin (25-12-2026): la barra del sitio, las pestañas de las
 * secciones y, debajo, las franjas de cada página, con las mismas piezas que el
 * resto de pantallas de dentro (ESTILO-PUBLICO.md). Solo entra el admin.
 */
export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, role")
    .eq("id", user.id)
    .single();

  if (profile?.role !== "admin") redirect("/dashboard");

  return (
    <div className="blog-page pb dn-pantalla">
      <SiteNav user isPremium isAdmin userName={profile.full_name || user.email?.split("@")[0] || "Admin"} />
      <main className="pb-main dn ad">
        <AdminNav />
        {children}
      </main>
    </div>
  );
}
