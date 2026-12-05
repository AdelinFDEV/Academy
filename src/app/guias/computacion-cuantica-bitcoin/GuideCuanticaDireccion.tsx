"use client";

import { useState } from "react";
import { KeyRound } from "lucide-react";
import Practica from "@/components/guias/Practica";

/**
 * «¿Está expuesta tu dirección?»: el lector dice cómo empieza su dirección y
 * si ha gastado alguna vez desde ella, y lee si su clave pública está a la
 * vista. No pide la dirección ni consulta nada: es la tabla de la guía,
 * aplicada a su caso.
 *
 * CASOS refleja cómo funciona Bitcoin en diciembre de 2026. Si se aprueba un
 * tipo de dirección nuevo (BIP 360), se añade aquí.
 */
type Tipo = "bc1q" | "legacy" | "bc1p" | "exchange";
type Estado = "bien" | "ojo" | "depende";

const TIPOS: { id: Tipo; nombre: string; pista: string }[] = [
  { id: "bc1q", nombre: "bc1q…", pista: "SegWit, la más habitual" },
  { id: "legacy", nombre: "1… o 3…", pista: "Las antiguas" },
  { id: "bc1p", nombre: "bc1p…", pista: "Taproot" },
  { id: "exchange", nombre: "En un exchange", pista: "No tengo dirección propia" },
];

interface Veredicto { estado: Estado; titulo: string; texto: string; que: string }

const ETIQUETA: Record<Estado, string> = { bien: "Clave escondida", ojo: "Clave a la vista", depende: "No depende de ti" };

function veredicto(tipo: Tipo, gastado: boolean): Veredicto {
  if (tipo === "exchange") {
    return {
      estado: "depende",
      titulo: "Lo decide quien guarda tus monedas",
      texto: "En un exchange no tienes una dirección tuya: tus bitcoin están mezclados con los de otros clientes en las carteras de la empresa. Que estén expuestos o no depende de cómo las gestione.",
      que: "Cuando existan direcciones resistentes, será el exchange quien tenga que mudarse. Tú solo puedes elegir uno serio, o guardar las monedas tú.",
    };
  }
  if (tipo === "bc1p") {
    return {
      estado: "ojo",
      titulo: "La clave pública está a la vista desde el principio",
      texto: "Una dirección Taproot contiene la propia clave pública, no su huella. Da igual que hayas gastado o no desde ella.",
      que: "Hoy no supone ningún peligro, porque no existe la máquina. Si te quedas más tranquilo, puedes recibir en una dirección bc1q, y estar atento a las direcciones nuevas cuando lleguen.",
    };
  }
  if (gastado) {
    return {
      estado: "ojo",
      titulo: "La clave pública quedó publicada al gastar",
      texto: "Al enviar desde esa dirección, la red necesitó tu clave pública para comprobar la firma, y ahí se quedó. Lo que sigas guardando o recibiendo en esa misma dirección ya no está escondido.",
      que: "Hoy no supone ningún peligro. La costumbre sana es recibir cada vez en una dirección nueva: tu cartera te la da sola al pulsar «Recibir».",
    };
  }
  return {
    estado: "bien",
    titulo: "La clave pública sigue escondida",
    texto: "La cadena solo guarda la huella de tu clave, y una huella no se puede deshacer. Sin la clave pública, el algoritmo de Shor no tiene de dónde partir.",
    que: "Es la situación más protegida que existe hoy. Se mantiene mientras no gastes desde esa dirección: cuando lo hagas, pasa el resto a una nueva.",
  };
}

export default function GuideCuanticaDireccion() {
  const [tipo, setTipo] = useState<Tipo>("bc1q");
  const [gastado, setGastado] = useState(false);
  const v = veredicto(tipo, gastado);
  const preguntaGasto = tipo === "bc1q" || tipo === "legacy";

  return (
    <Practica titulo="¿Está expuesta tu dirección?" icono={<KeyRound size={18} strokeWidth={2.4} />}>
      <div className="cq-dir">
        <fieldset className="cq-dir-grupo">
          <legend>¿Cómo empieza la dirección donde tienes tus bitcoin?</legend>
          <div className="cq-dir-opciones">
            {TIPOS.map((t) => (
              <button key={t.id} type="button" className="cq-dir-op" aria-pressed={tipo === t.id} onClick={() => setTipo(t.id)}>
                <b>{t.nombre}</b>
                <small>{t.pista}</small>
              </button>
            ))}
          </div>
        </fieldset>

        {preguntaGasto && (
          <fieldset className="cq-dir-grupo">
            <legend>¿Has enviado bitcoin alguna vez desde esa misma dirección?</legend>
            <div className="cq-dir-opciones cq-dir-opciones--dos">
              <button type="button" className="cq-dir-op" aria-pressed={!gastado} onClick={() => setGastado(false)}>
                <b>No, solo he recibido</b>
              </button>
              <button type="button" className="cq-dir-op" aria-pressed={gastado} onClick={() => setGastado(true)}>
                <b>Sí, y la sigo usando</b>
              </button>
            </div>
          </fieldset>
        )}

        <div className={`cq-dir-resultado cq-dir-resultado--${v.estado}`} aria-live="polite">
          <span className="cq-dir-etiqueta">{ETIQUETA[v.estado]}</span>
          <strong>{v.titulo}</strong>
          <p>{v.texto}</p>
          <p className="cq-dir-que">{v.que}</p>
        </div>
        <p className="cq-dir-nota">
          No escribas aquí tu dirección ni tu frase de recuperación: no hacen falta. Para saber cómo empieza,
          pulsa «Recibir» en tu cartera.
        </p>
      </div>
    </Practica>
  );
}
