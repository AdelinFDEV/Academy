import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { borrarCapturasDeOperacion, esUuid } from "@/lib/diarioCapturas";
import { NextResponse } from "next/server";

const RESULTS = ["win", "loss", "breakeven"] as const;
const NOTES_MAX = 150;
/** El nombre de una estrategia. El formulario corta las nuevas en 24 (30-11-2026);
 * aquí se admiten 60, el límite de antes, para poder editar las ya guardadas. */
const STRATEGY_MAX = 60;

async function getAuthenticatedPremiumUser() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { user: null, supabase };

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  const isPremium = profile?.role === "premium" || profile?.role === "admin";
  return { user: isPremium ? user : null, supabase };
}

interface TradeValues {
  date: string;
  pair: string;
  direction: string;
  risk_amount: number;
  expected_gain: number;
  pnl: number;
  real_pnl: number | null;
  result: string;
  strategy: string | null;
  notes: string | null;
}

type ParsedTrade =
  | { ok: false; error: string }
  | { ok: true; values: TradeValues };

type TradeResult = (typeof RESULTS)[number];

/** Estrecha un string cualquiera a uno de los tres resultados validos. */
function isTradeResult(v: string): v is TradeResult {
  return (RESULTS as readonly string[]).includes(v);
}

/** Cuerpo crudo del POST/PUT, antes de validar. Todo opcional: lo comprueba parseTradeBody. */
interface TradeBody {
  date?: string;
  pair?: string;
  direction?: string;
  risk_amount?: string;
  expected_gain?: string;
  result?: string;
  /** Opcional. Vacío o ausente = el P&L sale del plan, como siempre. */
  real_pnl?: string | number | null;
  strategy?: string | null;
  notes?: string | null;
}

function parseTradeBody(body: TradeBody): ParsedTrade {
  const { date, pair, direction, risk_amount, expected_gain, real_pnl, strategy, notes } = body;
  let { result } = body;

  if (!date || !pair || !direction || !risk_amount || !expected_gain || !result) {
    return { ok: false, error: "Faltan campos obligatorios" };
  }

  // El par es texto libre: el usuario puede operar algo que no está en la lista
  // de sugerencias. Solo se limpia y se acota.
  const par = String(pair).trim().replace(/\s+/g, " ").toUpperCase().slice(0, 30);
  if (!par) return { ok: false, error: "Escribe el par" };

  const risk = parseFloat(risk_amount);
  const gain = parseFloat(expected_gain);

  if (isNaN(risk) || risk < 0 || isNaN(gain) || gain < 0) {
    return { ok: false, error: "Riesgo asumido o ganancia esperada inválidos" };
  }

  // Con P&L real, el resultado lo decide su signo: una ganadora cerrada a mitad
  // de camino sigue siendo ganadora, y un stop con deslizamiento, perdedora.
  const hasReal = real_pnl != null && String(real_pnl).trim() !== "";
  const real = hasReal ? Number(String(real_pnl).trim()) : null;
  if (real != null && !Number.isFinite(real)) {
    return { ok: false, error: "P&L real inválido" };
  }
  if (real != null) result = real > 0 ? "win" : real < 0 ? "loss" : "breakeven";

  if (!isTradeResult(result)) {
    return { ok: false, error: "Resultado inválido" };
  }

  if (typeof strategy === "string" && strategy.trim().length > STRATEGY_MAX) {
    return { ok: false, error: `El nombre de la estrategia no puede superar ${STRATEGY_MAX} caracteres` };
  }

  if (typeof notes === "string" && notes.length > NOTES_MAX) {
    return { ok: false, error: `Las notas no pueden superar ${NOTES_MAX} caracteres` };
  }

  const pnl = real ?? (result === "win" ? gain : result === "loss" ? -risk : 0);

  return {
    ok: true,
    values: {
      date,
      pair: par,
      direction,
      risk_amount: risk,
      expected_gain: gain,
      pnl,
      real_pnl: real,
      result,
      strategy: strategy?.trim() || null,
      notes: notes?.trim() || null,
    },
  };
}

export async function GET() {
  const { user, supabase } = await getAuthenticatedPremiumUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { data, error } = await supabase
    .from("trades")
    .select("*")
    .eq("user_id", user.id)
    .order("date", { ascending: true })
    .order("created_at", { ascending: true });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}

export async function POST(req: Request) {
  const { user, supabase } = await getAuthenticatedPremiumUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  // El Diario no empieza sin capital inicial. La pantalla ya lo impide; esto es
  // para que tampoco se pueda saltar llamando a la API. La columna no se puede
  // leer con la clave de la sesión, por eso se usa el cliente de servicio.
  const { data: perfil } = await createAdminClient()
    .from("profiles")
    .select("trading_starting_capital")
    .eq("id", user.id)
    .single();
  if (!(Number(perfil?.trading_starting_capital) > 0)) {
    return NextResponse.json({ error: "Antes de apuntar una operación, define tu capital inicial." }, { status: 409 });
  }

  const body = await req.json();
  const parsed = parseTradeBody(body);
  if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 });

  const { data, error } = await supabase
    .from("trades")
    .insert({ user_id: user.id, ...parsed.values })
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}

export async function PATCH(req: Request) {
  const { user, supabase } = await getAuthenticatedPremiumUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const { id } = body;
  if (!id) return NextResponse.json({ error: "ID requerido" }, { status: 400 });

  const parsed = parseTradeBody(body);
  if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 });
  const values = parsed.values;

  const { data, error } = await supabase
    .from("trades")
    .update(values)
    .eq("id", id)
    .eq("user_id", user.id)
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}

export async function DELETE(req: Request) {
  const { user, supabase } = await getAuthenticatedPremiumUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await req.json();
  if (!id) return NextResponse.json({ error: "ID requerido" }, { status: 400 });

  const { error } = await supabase
    .from("trades")
    .delete()
    .eq("id", id)
    .eq("user_id", user.id);

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  // Sus capturas, si las tenía. La ruta lleva el id del usuario, así que aquí
  // nadie puede borrar las de otro.
  if (esUuid(id)) await borrarCapturasDeOperacion(user.id, id);
  return NextResponse.json({ ok: true });
}
