"use client";

import { useEffect, useState } from "react";
import { Eye, Check, X, Scan } from "lucide-react";
import BotonGuia from "@/components/guias/BotonGuia";
import { sonar } from "@/lib/sonidos";
import Practica from "@/components/guias/Practica";

type ScanState = "idle" | "scanning" | "verified" | "rejected";

export default function GuideOrbScanner() {
  const [state, setState] = useState<ScanState>("idle");
  const [progress, setProgress] = useState(0);
  const [isBot, setIsBot] = useState(false);

  useEffect(() => {
    if (state !== "scanning") return;
    const duration = isBot ? 900 : 2200;
    const startTime = performance.now();
    let raf: number;
    const tick = (now: number) => {
      const p = Math.min((now - startTime) / duration, 1);
      setProgress(Math.round(p * 100));
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else if (isBot) {
        // El resultado del escaneo que ha lanzado la persona: el bot no pasa.
        setState("rejected");
        sonar("fallo");
      } else {
        setState("verified");
        sonar("acierto");
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [state, isBot]);

  const start = (bot: boolean) => {
    setIsBot(bot);
    setProgress(0);
    setState("scanning");
  };

  const reset = () => {
    setState("idle");
    setProgress(0);
  };

  return (
    <Practica titulo="Ponte delante del Orb" hoja>
      <p className="wld-orb-pista">
          Prueba con un ojo de verdad y con una foto. Es una simulación: no usa tu cámara.
        </p>

      <div className="wld-orb-escena">
        <div className={`wld-orb-esfera wld-orb-esfera--${state}`} aria-hidden="true">
          <div className="wld-orb-anillo wld-orb-anillo-1" />
          <div className="wld-orb-anillo wld-orb-anillo-2" />
          <div className="wld-orb-anillo wld-orb-anillo-3" />
          {state === "scanning" && <div className="wld-orb-linea" />}
          <div className="wld-orb-nucleo">
            {state === "verified" ? (
              <Check size={30} strokeWidth={2.4} />
            ) : state === "rejected" ? (
              <X size={30} strokeWidth={2.4} />
            ) : (
              <Eye size={30} strokeWidth={1.8} />
            )}
          </div>
        </div>

        <div className="wld-orb-estado" role="status">
          {state === "idle" && <span>Esperando un ojo…</span>}
          {state === "scanning" && (
            <>
              <span>{isBot ? "Buscando señales de vida…" : "Leyendo el dibujo del iris…"}</span>
              <div className="wld-orb-pista-barra" aria-hidden="true">
                <div className="wld-orb-relleno" style={{ width: `${progress}%` }} />
              </div>
            </>
          )}
          {state === "verified" && (
            <div className="wld-orb-resultado wld-orb-resultado--ok">
              <span className="wld-orb-resultado-titulo"><Check size={14} aria-hidden="true" /> Persona única: carné concedido</span>
              <span className="wld-orb-resultado-detalle">Las fotos van cifradas a tu móvil y se borran del Orb</span>
              <span className="wld-orb-resultado-nota">El código del iris se queda, partido en trozos</span>
            </div>
          )}
          {state === "rejected" && (
            <div className="wld-orb-resultado wld-orb-resultado--ko">
              <span className="wld-orb-resultado-titulo"><X size={14} aria-hidden="true" /> Sin carné</span>
              <span className="wld-orb-resultado-detalle">Una foto plana no reacciona como un ojo vivo</span>
              <span className="wld-orb-resultado-nota">Así se frena a quien quiere mil cuentas</span>
            </div>
          )}
        </div>
      </div>

      <div className="wld-orb-mandos">
        {state === "idle" && (
          <>
            <BotonGuia onClick={() => start(false)}>
              <Scan size={18} aria-hidden="true" />
              Mirar al Orb
            </BotonGuia>
            <BotonGuia tipo="opcion" onClick={() => start(true)}>
              Enseñarle una foto
            </BotonGuia>
          </>
        )}
        {(state === "verified" || state === "rejected") && (
          <BotonGuia tipo="opcion" onClick={reset}>Probar otra vez</BotonGuia>
        )}
      </div>
    </Practica>
  );
}
