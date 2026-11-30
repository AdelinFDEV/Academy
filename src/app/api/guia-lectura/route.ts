import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

/**
 * El progreso de lectura de una guía (30-11-2026): los apartados que el
 * alumno ha confirmado con «Lo he leído». Tabla: scripts/create-guia-lectura.sql.
 * Lo usa GuiaIndice. Sin sesión, GET responde `conCuenta: false` y el
 * progreso se queda en el navegador.
 */

const SLUG = /^[a-z0-9-]{1,80}$/;
const SECCION = /^[a-z0-9-]{1,60}$/;
const MAX_SECCIONES = 40;

export async function GET(req: Request) {
  const slug = new URL(req.url).searchParams.get("slug") ?? "";
  if (!SLUG.test(slug)) return NextResponse.json({ error: "Guía inválida" }, { status: 400 });

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ conCuenta: false, secciones: [] });

  const { data, error } = await supabase
    .from("guia_lectura")
    .select("secciones")
    .eq("user_id", user.id)
    .eq("guide_slug", slug)
    .maybeSingle();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  return NextResponse.json({ conCuenta: true, secciones: data?.secciones ?? [] });
}

interface Body {
  slug?: unknown;
  secciones?: unknown;
}

/** Guarda la lista entera de apartados leídos de una guía. Vacía, borra la fila. */
export async function PUT(req: Request) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  let body: Body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Petición inválida" }, { status: 400 });
  }

  const { slug, secciones } = body;
  if (typeof slug !== "string" || !SLUG.test(slug)) {
    return NextResponse.json({ error: "Guía inválida" }, { status: 400 });
  }
  if (
    !Array.isArray(secciones) ||
    secciones.length > MAX_SECCIONES ||
    !secciones.every((s): s is string => typeof s === "string" && SECCION.test(s))
  ) {
    return NextResponse.json({ error: "Apartados inválidos" }, { status: 400 });
  }
  const lista = [...new Set(secciones)];

  if (!lista.length) {
    const { error } = await supabase.from("guia_lectura").delete().eq("user_id", user.id).eq("guide_slug", slug);
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ secciones: [] });
  }

  const { error } = await supabase
    .from("guia_lectura")
    .upsert(
      { user_id: user.id, guide_slug: slug, secciones: lista, updated_at: new Date().toISOString() },
      { onConflict: "user_id,guide_slug" },
    );
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ secciones: lista });
}
