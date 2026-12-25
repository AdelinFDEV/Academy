import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import Footer from "@/components/Footer";
import SiteNav from "@/components/SiteNav";
import PortfolioClient from "@/components/PortfolioClient";
import DcaClient from "@/components/DcaClient";
import PortfoliosTabs from "@/components/PortfoliosTabs";
import UltimosMovimientos from "@/components/UltimosMovimientos";
import type { Movimiento } from "@/lib/portfolio-movimientos";
import { precioBitcoin, type CompraDCA } from "@/lib/dca";
import DisclaimerRiesgo from "@/components/DisclaimerRiesgo";
import "@/components/pub/pub.css";
import "@/components/pub/dentro.css";
import "./portfolio.css";

export const metadata: Metadata = {
  title: "Portfolio Adelin",
  description:
    "Sigue en tiempo real el portfolio de AdelinBTC. Precio de compra, rentabilidad actual y evolución de cada posición.",
};

/**
 * La herramienta Portfolio Adelin, para Premium y Admin, en el estilo de las
 * pantallas de dentro (ESTILO-PUBLICO.md).
 *
 * Abre directamente en la cartera: las dos carteras son pestañas dentro de la
 * franja de tinta y debajo va su resultado. Cada cartera pinta sus propias
 * franjas (`PortfolioClient` y `DcaClient`); el descargo cierra la página.
 * Los estilos propios están en `./portfolio.css` (pv- lo común y la cartera
 * spot, dca- el DCA) y el formato de las cifras, en `./cifras.ts`.
 */
export default async function PortfolioPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  let role = "anon";
  if (user) {
    const { data: profile } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .single();
    role = profile?.role ?? "free";
  }

  const isPremium = role === "premium" || role === "admin";
  const isAdmin = role === "admin";

  // Free and unauthenticated users must not see portfolio data
  if (!isPremium) redirect("/premium");

  // Las dos carteras y el precio de BTC, en paralelo: son consultas
  // independientes y encadenarlas solo suma espera.
  const [{ data: positions }, { data: compras }, precioBtc, { data: movimientos }] = await Promise.all([
    supabase.from("portfolio_positions").select("*").order("buy_date", { ascending: true }),
    supabase.from("dca_compras").select("*").order("fecha", { ascending: true }),
    precioBitcoin(),
    // Los 100 últimos movimientos del spot de altcoins (nunca del DCA). Si la
    // tabla aún no existe, `data` llega null y el bloque sale vacío.
    supabase
      .from("portfolio_movimientos")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(100),
  ]);

  return (
    <div className="blog-page pb">
      <SiteNav user={!!user} isPremium={isPremium} isAdmin={isAdmin} />

      <main className="pb-main dn" style={{ "--dn-c": "var(--menta-o)" } as CSSProperties}>
        {/* Sin cabecera visible (30-11-2026, pedido por el admin): quien llega
            aquí ya ha pagado y viene a ver la cartera, así que la página abre
            directamente en las pestañas. El título queda para los lectores de
            pantalla. */}
        <h1 className="sr-only">Portfolio Adelin</h1>

        <PortfoliosTabs
          spot={
            <PortfolioClient
              initialPositions={positions ?? []}
              isAdmin={isAdmin}
              registro={<UltimosMovimientos movimientos={(movimientos ?? []) as Movimiento[]} />}
            />
          }
          dca={
            <DcaClient
              compras={(compras ?? []) as CompraDCA[]}
              precioInicial={precioBtc}
              isAdmin={isAdmin}
            />
          }
        />

        {/* El descargo va DEBAJO de las posiciones, no encima: aquí es donde
            alguien acaba de ver qué compro y a qué precio, y es el momento en
            que hay que dejar claro que no es una recomendación. Es el mismo
            componente que la ficha pública, para que no digan cosas distintas. */}
        <section className="pb-franja pb-franja--lila pv-descargo">
          <div className="pb-in"><DisclaimerRiesgo variante="portfolio" /></div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
