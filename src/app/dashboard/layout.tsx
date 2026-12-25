import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import SiteNav from "@/components/SiteNav";
import "@/components/pub/pub.css";
import "@/components/pub/dentro.css";
import "./dashboard.css";

/**
 * El armazón de todo /dashboard (25-12-2026): la barra del sitio y, debajo, la
 * página de cada uno, con las franjas de `pub.css` y las piezas de `dentro.css`.
 * Sin barras fijas ni rail lateral: el admin no quiere nada anclado al hacer scroll.
 */
export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, role")
    .eq("id", user.id)
    .single();

  const role = profile?.role ?? "free";
  const isPremium = role === "premium" || role === "admin";
  const isAdmin = role === "admin";
  const userName = profile?.full_name || user.email?.split("@")[0] || "Usuario";
  return (
    <div className="blog-page pb dn-pantalla">
      <SiteNav user={true} isPremium={isPremium} userName={userName} isAdmin={isAdmin} />

      {children}
    </div>
  );
}
