"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import TwoFactorSettings from "@/components/TwoFactorSettings";
import ChangePasswordModal from "@/components/ChangePasswordModal";
import DeleteAccountModal from "@/components/DeleteAccountModal";
import Tecla from "@/components/cuaderno/Tecla";
import LogoutButton from "@/components/LogoutButton";
import { sonar } from "@/lib/sonidos";

/**
 * Las filas de «Mi perfil» que necesitan navegador: la verificación en dos
 * pasos, la contraseña, cerrar sesión y eliminar la cuenta. La lógica está en
 * `TwoFactorSettings`, `ChangePasswordModal` y `DeleteAccountModal`; aquí solo
 * se presentan. Los estilos, en perfil.css.
 */

/** La verificación en dos pasos. Sin activar, su botón es el amarillo. Al pulsar, despliega el asistente. */
export function Fila2FA({ activada }: { activada: boolean }) {
  const router = useRouter();
  const [abierta, setAbierta] = useState(false);

  return (
    <div>
      <div className="pf-fila">
        <span className="pf-fila-texto">
          <strong>
            Verificación en dos pasos
            {activada ? <span className="dn-chip dn-chip--sube">Activada</span> : <span className="dn-chip">Recomendado</span>}
          </strong>
          <span>
            {activada
              ? "Al entrar se te pide un código de tu app de autenticación."
              : "Además de la contraseña, un código de tu móvil al entrar. Si alguien la consigue, sigue sin poder entrar. Se activa en un minuto."}
          </span>
        </span>
        <Tecla
          color={activada || abierta ? "blanca" : "amarillo"}
          tamano="peq"
          className={activada || abierta ? "pb-tecla-linea" : undefined}
          onClick={() => {
            sonar(abierta ? "cerrar" : "abrir");
            setAbierta(!abierta);
          }}
          aria-expanded={abierta}
          aria-controls="pf-2fa-panel"
        >
          {abierta ? "Cerrar" : activada ? "Gestionar" : "Activar"}
        </Tecla>
      </div>
      {abierta && (
        <div className="pf-desplegado" id="pf-2fa-panel">
          <TwoFactorSettings onCambio={() => router.refresh()} />
        </div>
      )}
    </div>
  );
}

/** La contraseña: la fila abre su ventana. */
export function FilaPassword({ email }: { email: string }) {
  const [abierto, setAbierto] = useState(false);
  return (
    <div className="pf-fila">
      <span className="pf-fila-texto"><strong>Contraseña</strong><span>{email}</span></span>
      <Tecla color="blanca" tamano="peq" className="pb-tecla-linea" onClick={() => setAbierto(true)}>Cambiar</Tecla>
      {abierto && <ChangePasswordModal open onClose={() => setAbierto(false)} />}
    </div>
  );
}

/** Cerrar sesión en este dispositivo: el mismo LogoutButton de los menús, vestido de tecla. */
export function FilaSesion() {
  return (
    <div className="pf-fila">
      <span className="pf-fila-texto">
        <strong>Sesión</strong>
        <span>Sal de tu cuenta en este dispositivo. Tu progreso se queda guardado.</span>
      </span>
      <LogoutButton tecla={{ color: "blanca", tamano: "peq" }} className="pb-tecla-linea">Cerrar sesión</LogoutButton>
    </div>
  );
}

/** Eliminar la cuenta: la fila abre la ventana de confirmación. */
export function FilaEliminar({ esPremium }: { esPremium: boolean }) {
  const [abierto, setAbierto] = useState(false);
  return (
    <div className="pf-fila">
      <span className="pf-fila-texto">
        <strong className="dn-baja">Eliminar la cuenta</strong>
        <span>
          Borra tu perfil, tu progreso y tus datos para siempre
          {esPremium ? ", y cancela tu suscripción al instante" : ""}. No se puede deshacer.
        </span>
      </span>
      <Tecla color="blanca" tamano="peq" className="pb-tecla-linea pf-tecla-peligro" onClick={() => setAbierto(true)}>Eliminar</Tecla>
      {abierto && <DeleteAccountModal open onClose={() => setAbierto(false)} isPremium={esPremium} />}
    </div>
  );
}
