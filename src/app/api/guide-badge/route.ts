import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";
import { TODAS_LAS_GUIAS } from "@/lib/guides";

// Derived from GUIDES so every new guide's badge is valid automatically —
// no need to remember to whitelist it here.
const VALID_GUIDE_BADGES = new Set(TODAS_LAS_GUIAS.map((g) => g.badgeId));

export async function POST(req: Request) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { badge_id } = await req.json();
  if (!VALID_GUIDE_BADGES.has(badge_id)) {
    return NextResponse.json({ error: "Invalid badge" }, { status: 400 });
  }

  // Check if already unlocked
  const { data: existing } = await supabase
    .from("user_badges")
    .select("id")
    .eq("user_id", user.id)
    .eq("badge_id", badge_id)
    .single();

  if (existing) {
    return NextResponse.json({ success: true, alreadyHad: true });
  }

  const { error } = await supabase.from("user_badges").insert({ user_id: user.id, badge_id });
  if (error) {
    console.error("[guide-badge] insert failed:", error.message);
    return NextResponse.json({ error: "DB error" }, { status: 500 });
  }

  return NextResponse.json({ success: true, alreadyHad: false });
}

/**
 * ¿Tiene ya este logro de guía? (30-11-2026). Lo pregunta el quiz al cargar
 * (`GuideQuizBase`): quien ya lo consiguió ve el quiz como completado, con la
 * fecha, en vez de empezar de cero. Sin sesión, `tiene: false`.
 */
export async function GET(req: Request) {
  const badge_id = new URL(req.url).searchParams.get("badge_id") ?? "";
  if (!VALID_GUIDE_BADGES.has(badge_id)) {
    return NextResponse.json({ error: "Invalid badge" }, { status: 400 });
  }

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ tiene: false });

  const { data } = await supabase
    .from("user_badges")
    .select("unlocked_at")
    .eq("user_id", user.id)
    .eq("badge_id", badge_id)
    .maybeSingle();

  return NextResponse.json({ tiene: !!data, desde: data?.unlocked_at ?? null });
}
