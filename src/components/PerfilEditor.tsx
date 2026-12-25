"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import AvatarUsuario from "@/components/AvatarUsuario";
import Tecla from "@/components/cuaderno/Tecla";
import { sonar } from "@/lib/sonidos";
import { ALIAS_MAX, AVATARES, AVATAR_ADMIN, problemaDelAlias } from "@/lib/perfilPublico";

type Estado = { tipo: "nada" } | { tipo: "guardando" } | { tipo: "ok" } | { tipo: "error"; texto: string };

/**
 * El editor del perfil público: la foto, el alias y cómo se verá en el foro.
 *
 * Valida mientras se escribe con la misma regla que el servidor
 * (`@/lib/perfilPublico`), solo para avisar antes: quien decide es
 * /api/perfil. Al guardar refresca la página, y con ella la barra de arriba,
 * que enseña la foto nueva sin recargar.
 */
export default function PerfilEditor({
  inicial,
  aliasInicial,
  avatarInicial,
  diasParaCambiar,
  tieneAlias,
  esPremium,
  esAdmin = false,
  premiumDesde,
  activo,
}: {
  inicial: string;
  aliasInicial: string;
  avatarInicial: string | null;
  diasParaCambiar: number;
  tieneAlias: boolean;
  esPremium: boolean;
  /** Solo el admin puede llevar un alias como AdelinBTC. */
  esAdmin?: boolean;
  premiumDesde: string | null;
  activo: boolean;
}) {
  const router = useRouter();
  const [avatar, setAvatar] = useState<string | null>(avatarInicial);
  const [alias, setAlias] = useState(aliasInicial);
  const [estado, setEstado] = useState<Estado>({ tipo: "nada" });

  const limpio = alias.trim();
  const aliasCambiado = limpio !== aliasInicial;
  // Cambiar solo mayúsculas no gasta el plazo (igual que en el servidor).
  const cambiaIdentidad = aliasCambiado && limpio.toLowerCase() !== aliasInicial.toLowerCase();
  const bloqueadoPorPlazo = tieneAlias && diasParaCambiar > 0;
  const problema = limpio && aliasCambiado ? problemaDelAlias(limpio, { esAdmin }) : null;
  const hayCambios = aliasCambiado || avatar !== avatarInicial;
  const puedeGuardar =
    activo && hayCambios && estado.tipo !== "guardando" && !problema &&
    !(cambiaIdentidad && bloqueadoPorPlazo) && !(aliasCambiado && !limpio);

  async function guardar() {
    if (!puedeGuardar) return;
    setEstado({ tipo: "guardando" });
    const cuerpo: { alias?: string; avatar?: string | null } = {};
    if (aliasCambiado) cuerpo.alias = limpio;
    if (avatar !== avatarInicial) cuerpo.avatar = avatar;
    try {
      const r = await fetch("/api/perfil", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(cuerpo),
      });
      const datos = (await r.json().catch(() => ({}))) as { error?: string };
      if (!r.ok) {
        setEstado({ tipo: "error", texto: datos.error ?? "No se pudo guardar." });
        sonar("error");
        return;
      }
      setEstado({ tipo: "ok" });
      sonar("guardado");
      router.refresh();
    } catch {
      setEstado({ tipo: "error", texto: "Sin conexión. Inténtalo de nuevo." });
      sonar("error");
    }
  }

  const aliasVista = limpio && !problema ? limpio : aliasInicial || "tu_alias";

  // La foto real del admin solo se le ofrece a él (ver AVATAR_ADMIN). La última, sin foto: su inicial.
  const fotos: { id: string | null; nombre: string }[] = [
    ...(esAdmin ? [AVATAR_ADMIN, ...AVATARES] : AVATARES),
    { id: null, nombre: "Inicial" },
  ];
  const avisoAlias = !!problema || (cambiaIdentidad && bloqueadoPorPlazo);

  return (
    <div className="dn-hoja">
      <div className="pf-editor">
        <div className="pf-campos">
          {/* ── La foto ── */}
          <fieldset className="pf-foto-campo" disabled={!activo}>
            <legend>Foto de perfil</legend>
            <div className="pf-fotos" role="radiogroup" aria-label="Foto de perfil">
              {fotos.map((v) => (
                <button
                  key={v.id ?? "inicial"}
                  type="button"
                  role="radio"
                  aria-checked={avatar === v.id}
                  className="pf-opcion"
                  onClick={() => { sonar("elegir"); setAvatar(v.id); setEstado({ tipo: "nada" }); }}
                >
                  <AvatarUsuario avatar={v.id} inicial={inicial} className="pf-opcion-foto" />
                  {v.nombre}
                </button>
              ))}
            </div>
          </fieldset>

          {/* ── El alias ── */}
          <div className="dn-campo">
            <label htmlFor="pf-alias">Alias</label>
            <div className="pf-alias">
              <span aria-hidden="true">@</span>
              <input
                id="pf-alias"
                className="dn-entrada"
                type="text"
                inputMode="text"
                autoComplete="off"
                autoCapitalize="off"
                spellCheck={false}
                maxLength={ALIAS_MAX}
                placeholder="satoshi_21"
                value={alias}
                disabled={!activo}
                onChange={(e) => { setAlias(e.target.value.replace(/\s/g, "")); setEstado({ tipo: "nada" }); }}
                aria-describedby="pf-alias-ayuda"
                aria-invalid={!!problema}
              />
              <small>{limpio.length}/{ALIAS_MAX}</small>
            </div>
            <small id="pf-alias-ayuda" className={avisoAlias ? "pf-mal" : undefined}>
              {problema
                ?? (cambiaIdentidad && bloqueadoPorPlazo
                  ? `Podrás cambiarlo dentro de ${diasParaCambiar} ${diasParaCambiar === 1 ? "día" : "días"}.`
                  : tieneAlias
                    ? "Puedes cambiarlo una vez cada 30 días."
                    : "De 3 a 20 caracteres: letras sin tilde, números, _ y punto. Único en toda la web.")}
            </small>
          </div>
        </div>

        {/* ── Así te verán en el foro ── */}
        <div className="pf-vista">
          <p className="dn-rotulo">Así te verán en el foro</p>
          <AvatarUsuario avatar={avatar} inicial={(aliasVista.charAt(0) || inicial).toUpperCase()} className="pf-vista-foto" />
          <b>@{aliasVista}</b>
          <span className="dn-detalle">{esPremium ? <>Premium{premiumDesde ? ` desde ${premiumDesde}` : ""}</> : "Miembro"}</span>
        </div>
      </div>

      {/* ── Guardar ── */}
      <div className="pf-pie">
        <span role="status" aria-live="polite">
          {estado.tipo === "ok" && <b className="dn-sube">Cambios guardados</b>}
          {estado.tipo === "error" && <b className="dn-baja">{estado.texto}</b>}
          {estado.tipo === "nada" && hayCambios && "Tienes cambios sin guardar"}
        </span>
        <Tecla color="amarillo" onClick={guardar} disabled={!puedeGuardar}>
          {estado.tipo === "guardando" ? "Guardando…" : "Guardar cambios"}
        </Tecla>
      </div>
    </div>
  );
}
