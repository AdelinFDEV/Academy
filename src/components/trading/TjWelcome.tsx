"use client";

import { useMemo, useSyncExternalStore } from "react";
import { pctStr, pnlStr } from "./tjFormat";
import { periodReads, type Trade } from "./tjStats";
import AvatarUsuario from "@/components/AvatarUsuario";

const noSubscribe = () => () => {};

/**
 * El saludo depende de la hora del visitante, no de la del servidor. En el
 * servidor (y en la hidratación) sale «Hola»; en el navegador, el que toca.
 */
function useSaludo(): string {
  const hora = useSyncExternalStore(noSubscribe, () => new Date().getHours(), () => null);
  if (hora == null) return "Hola";
  if (hora >= 6 && hora < 14) return "Buenos días";
  if (hora >= 14 && hora < 21) return "Buenas tardes";
  return "Buenas noches";
}

/** La fecha de hoy, en el reloj del visitante. En el servidor no sale: allí es otra hora. */
const fechaDeHoy = () => new Date().toLocaleDateString("es-ES", { weekday: "long", day: "numeric", month: "long" });

const signo = (n: number) => (n > 0 ? "dn-sube" : n < 0 ? "dn-baja" : "");

/**
 * La portada del diario, en la franja de tinta: el nombre y el botón de apuntar,
 * el balance con su curva y una fila con la semana, el mes, el trimestre y el año.
 */
export default function TjWelcome({ name, avatar, trades, capital, now, balance, accion }: {
  name: string;
  /** La foto que eligió en «Mi perfil»: sale junto a su nombre si la eligió. */
  avatar: string | null;
  trades: Trade[];
  capital: number | null;
  now: Date;
  /** El balance de la cuenta (TjBalance). */
  balance: React.ReactNode;
  /** El botón de apuntar una operación, si ya se puede. */
  accion?: React.ReactNode;
}) {
  const saludo = useSaludo();
  const hoy = useSyncExternalStore(noSubscribe, fechaDeHoy, () => null);
  const periodos = useMemo(() => periodReads(trades, now), [trades, now]);
  // La fecha de la primera operación apuntada, «3 nov 2026». Es una fecha de
  // calendario (sin hora), así que se lee en UTC para que no se desplace.
  const primera = useMemo(() => {
    if (!trades.length) return null;
    const iso = trades.reduce((a, t) => (t.date < a ? t.date : a), trades[0].date).slice(0, 10);
    return new Date(iso + "T00:00:00Z").toLocaleDateString("es-ES", {
      day: "numeric", month: "short", year: "numeric", timeZone: "UTC",
    });
  }, [trades]);

  return (
    <>
      <header className="dn-cab">
        <div className="dj-quien">
          {avatar && <AvatarUsuario avatar={avatar} inicial={(name.charAt(0) || "U").toUpperCase()} className="dj-foto" />}
          <div>
            <h1 className="dn-h1">Diario de <span className="pb-color">{name}</span></h1>
            <p className="dn-sub">
              {saludo}{hoy && `, hoy es ${hoy}`}.
              {primera && ` ${trades.length} ${trades.length === 1 ? "operación apuntada" : "operaciones apuntadas"} desde el ${primera}.`}
            </p>
          </div>
        </div>
        {accion && <div className="dn-acciones dj-accion">{accion}</div>}
      </header>

      {balance}

      {trades.length > 0 && (
        <dl className="dn-cifras dj-cifras dj-periodos" aria-label="Tu operativa por periodos">
          {periodos.map(p => {
            const diff = p.pnl - p.prevPnl;
            // Comparar solo tiene sentido si hay operaciones en los dos periodos.
            const comparable = p.count > 0 && p.prevCount > 0;
            return (
              <div key={p.id}>
                <dt className="dn-rotulo"><b>{p.label}</b> <span className="dj-tramo">{p.sub.toLowerCase()}</span></dt>
                {p.count ? (
                  <>
                    <dd className={`dn-numero ${signo(p.pnl)}`}>{pnlStr(p.pnl)}</dd>
                    <dd className="dn-detalle">
                      {capital ? <><b>{pctStr((p.pnl / capital) * 100, true)}</b><span className="dj-ancho"> sobre tu capital</span><br /></> : null}
                      <span className="dj-junto">{p.count} {p.count === 1 ? "operación" : "operaciones"},</span> <span className="dj-junto">{Math.round(p.winRate)} % de acierto</span>
                      {comparable && (
                        <><br /><span className={signo(diff)} title={`El periodo anterior: ${pnlStr(p.prevPnl)}`}>
                          {diff > 0 ? "Mejor que el anterior" : diff < 0 ? "Peor que el anterior" : "Igual que el anterior"}
                        </span></>
                      )}
                    </dd>
                  </>
                ) : (
                  <dd className="dn-detalle">Sin operaciones</dd>
                )}
              </div>
            );
          })}
        </dl>
      )}
    </>
  );
}
