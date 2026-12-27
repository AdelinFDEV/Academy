import React from "react";
import {
  Flame, Zap, Gem, Trophy,
  ListChecks, ShieldCheck, NotebookPen, Hourglass, CalendarCheck, TrendingUp, RefreshCw, GraduationCap, type LucideIcon,
  CalendarRange, Anchor, Crosshair, Footprints, Scale, Wind, Sun, Sigma, Mountain, CalendarDays,
  Calculator, Globe, Timer, Link as LinkIcon, Fuel, TicketCheck, Mail, Handshake, EyeOff, AtSign, GitFork, Coins,
  Dices, ArrowLeftRight, ScanEye, Package, Repeat2, MessagesSquare, Umbrella, BrainCircuit, Triangle, HeartPulse, FileCheck, Atom,
  Blocks, Boxes, ShieldHalf, CalendarClock, IdCard, ScrollText, Users, Dog, MessageSquareLock, Landmark, Ruler, ChartSpline, Ticket, ArrowRightLeft, Server, EyeClosed, Gavel, Bone, ScanText, Orbit, MoonStar, CakeSlice, Route, BadgeCheck, Vault, BadgePercent, Pickaxe, ListOrdered, MessageSquareDashed, Container, HardDrive, SmartphoneNfc, ScanBarcode, MailCheck, Radio, Layers2, ChartGantt,
} from "lucide-react";
import { GUIDES, TODAS_LAS_GUIAS, type GuideMeta } from "@/lib/guides";
import { MILESTONES, milestoneBadgeId } from "@/components/trading/tjStats";

/**
 * Los logros de la academia — fuente única.
 *
 * Vivían dentro de `components/Badges.tsx`, que es un componente de cliente, así
 * que ninguna página de servidor podía leerlos. El resultado: la tarjeta del
 * dashboard llevaba **su propia lista escrita a mano con seis**, cuando en total
 * hay dieciséis. Enseñaba "3/6" a quien tenía tres de dieciséis.
 *
 * Los de guía NO se escriben: salen de `GUIDES`, así que una guía nueva trae su
 * logro sola. Este archivo no lleva "use client" a propósito — es lo que permite
 * que lo lean tanto el componente de cliente como las páginas de servidor.
 */

export interface BadgeDef {
  id: string;
  label: string;
  condition: string;
  reward?: string;
  icon: React.ReactNode;
  bigIcon: React.ReactNode;
  special?: boolean;
  guideSlug?: string;
  guideTitle?: string;
  /** Logro de un curso: se gana al aprobar su examen final. Sale de `curso_certificados`. */
  cursoSlug?: string;
  /** Hito del Diario de Trading: se guarda un logro por nivel ("diario-racha-2"). */
  diario?: { family: string; levels: number };
  /** Logro de actividad: qué contador mide y cuánto hace falta. /api/badges decide con esto. */
  progress?: { stat: keyof BadgeStats; target: number; unit: string };
}

/**
 * Los contadores de actividad que calcula /api/badges. Solo la racha: los
 * logros de leer y guardar entradas se retiraron el 10-10-2026 con el sistema
 * de entradas (la web es solo guías).
 */
export interface BadgeStats {
  maxStreak: number;
}
function PremiumCrownIcon({ size = 24 }: { size?: number }) {
  // El escalado lo resuelve el viewBox, no hace falta factor manual.
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* Outer ring */}
      <circle cx="12" cy="12" r="11" stroke="currentColor" strokeWidth="1.2" opacity="0.9"/>
      <circle cx="12" cy="10.5" r="0" fill="none"/>
      {/* Crown base */}
      <rect x="5.5" y="15" width="13" height="2.5" rx="0.8" fill="currentColor"/>
      {/* Crown body — 5 points */}
      <polygon points="5.5,15 5.5,10.5 8,12.5 10.5,7 12,5 13.5,7 16,12.5 18.5,10.5 18.5,15" fill="currentColor"/>
      {/* Center top gem */}
      <polygon points="12,5 10.8,7 12,7.8 13.2,7" fill="white" opacity="0.95"/>
      {/* Left gem */}
      <polygon points="5.5,10.5 6.8,11.5 8,10.5 6.8,9.5" fill="currentColor" opacity="0.6"/>
      {/* Right gem */}
      <polygon points="18.5,10.5 17.2,11.5 16,10.5 17.2,9.5" fill="currentColor" opacity="0.6"/>
      {/* Base gem center */}
      <circle cx="12" cy="16.3" r="0.9" fill="white" opacity="0.9"/>
      {/* Dot accents on ring */}
      <circle cx="12" cy="1.5" r="0.8" fill="currentColor"/>
      <circle cx="22.5" cy="12" r="0.8" fill="currentColor"/>
      <circle cx="12" cy="22.5" r="0.8" fill="currentColor"/>
      <circle cx="1.5" cy="12" r="0.8" fill="currentColor"/>
    </svg>
  );
}

function WorldcoinBadgeIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.5"/>
      <circle cx="12" cy="12" r="4.5" stroke="currentColor" strokeWidth="1.5"/>
      <circle cx="12" cy="12" r="1.6" fill="currentColor"/>
      <path d="M2.5 12h4M17.5 12h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  );
}

function RenderBadgeIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* Isometric cube — símbolo del renderizado 3D */}
      <path d="M12 2.5l8 4.5v9l-8 4.5-8-4.5v-9l8-4.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
      <path d="M4 7l8 4.5L20 7" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
      <path d="M12 11.5V21" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
      <circle cx="12" cy="11.5" r="1.4" fill="currentColor"/>
    </svg>
  );
}

function XrpBadgeIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* Red de validadores en consenso — tres nodos conectados de acuerdo */}
      <path d="M12 6.2 6 16M12 6.2 18 16M7 16.5h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <circle cx="12" cy="5" r="2.5" stroke="currentColor" strokeWidth="1.5"/>
      <circle cx="5.5" cy="17.5" r="2.5" stroke="currentColor" strokeWidth="1.5"/>
      <circle cx="18.5" cy="17.5" r="2.5" stroke="currentColor" strokeWidth="1.5"/>
      <circle cx="12" cy="5" r="0.9" fill="currentColor"/>
    </svg>
  );
}

function HyperliquidBadgeIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* Libro de órdenes — panel con niveles de asks/bids separados por el precio medio */}
      <rect x="3" y="3.5" width="18" height="17" rx="3" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M7 7.5h9M7 10h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M6 12h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.55"/>
      <path d="M7 14h8M7 16.5h5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  );
}

function BlockchainBadgeIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="1" y="8.5" width="6" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5"/>
      <rect x="8.5" y="1" width="7" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.5"/>
      <rect x="8.5" y="17" width="7" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.5"/>
      <rect x="17" y="8.5" width="6" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M7 12h1.5M15.5 12H17M12 7v1.5M12 15.5V17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <circle cx="12" cy="12" r="2" fill="currentColor" opacity="0.7"/>
    </svg>
  );
}

function PsicologiaBadgeIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* Un pulso agitado que se aplana: la emoción, regulada */}
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M4.5 12h2l1.4-4 2.2 8 1.6-5h1.6c.6 0 1-.1 1.5-.1H19.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="19.5" cy="11.9" r="1.1" fill="currentColor"/>
    </svg>
  );
}

/* ─── Las definiciones ─────────────────────────────────── */

export const BADGE_DEFS: BadgeDef[] = [
  {
    id: "first-premium",
    label: "Miembro Fundador",
    condition: "Realizaste tu primer pago Premium en AdelinBTC Academy",
    reward: "Para siempre en tu perfil: apoyaste el proyecto desde el principio",
    icon: <PremiumCrownIcon size={24} />,
    bigIcon: <PremiumCrownIcon size={48} />,
    special: true,
  },
  {
    id: "streak3",
    label: "Constante",
    condition: "Entra 3 días seguidos a la academia",
    icon: <Flame size={24} aria-hidden="true" />,
    bigIcon: <Flame size={48} aria-hidden="true" />,
    progress: { stat: "maxStreak", target: 3, unit: "días seguidos" },
  },
  {
    id: "streak7",
    label: "Dedicado",
    condition: "Mantén una racha de 7 días consecutivos",
    icon: <Zap size={24} aria-hidden="true" />,
    bigIcon: <Zap size={48} aria-hidden="true" />,
    progress: { stat: "maxStreak", target: 7, unit: "días seguidos" },
  },
  {
    id: "streak30",
    label: "Imparable",
    condition: "Consigue 30 días consecutivos en la academia",
    reward: "Tu perfil lucirá una ★ dorada junto a tu nombre en tu academia",
    icon: <Gem size={24} aria-hidden="true" />,
    bigIcon: <Gem size={48} aria-hidden="true" />,
    special: true,
    progress: { stat: "maxStreak", target: 30, unit: "días seguidos" },
  },
];

// Icono propio por guía — añade una entrada aquí si quieres un icono a medida
// para una guía nueva. Si no se registra ninguno, se usa un trofeo genérico,
// así que toda guía nueva en GUIDES aparece en Logros aunque no tenga icono propio.
const GUIDE_BADGE_ICON_BY_SLUG: Record<string, (size: number) => React.ReactNode> = {
  "que-es-la-blockchain": (size) => <BlockchainBadgeIcon size={size} />,
  "worldcoin": (size) => <WorldcoinBadgeIcon size={size} />,
  "render": (size) => <RenderBadgeIcon size={size} />,
  "hyperliquid": (size) => <HyperliquidBadgeIcon size={size} />,
  "xrp": (size) => <XrpBadgeIcon size={size} />,
  "como-hacer-un-diario-de-trading": (size) => <DiarioGuiaBadgeIcon size={size} />,
  // El resto, con un icono de lucide que diga lo que dice su nombre (30-11-2026,
  // pedido por el admin: «los iconos de los logros siempre deben tener sentido»;
  // antes caían todos en el trofeo genérico). Una guía nueva tiene que añadir aquí
  // el suyo.
  "fiscalidad-cripto-espana": (size) => <Calculator size={size} aria-hidden="true" />, // Cuentas Claras
  "ethereum": (size) => <Globe size={size} aria-hidden="true" />,                    // Ordenador Mundial
  "solana": (size) => <Timer size={size} aria-hidden="true" />,                      // A Contrarreloj
  "cardano": (size) => <Hourglass size={size} aria-hidden="true" />,                 // Delegador Paciente
  "computacion-cuantica-bitcoin": (size) => <Atom size={size} aria-hidden="true" />, // Guardián Poscuántico
  "chainlink": (size) => <LinkIcon size={size} aria-hidden="true" />,               // Mensajero Fiable
  "bnb": (size) => <Fuel size={size} aria-hidden="true" />,                          // Combustible de la Casa
  "tron": (size) => <TicketCheck size={size} aria-hidden="true" />,                  // Peaje Pagado
  "monero": (size) => <Mail size={size} aria-hidden="true" />,                       // Sobre Cerrado
  "stellar": (size) => <Handshake size={size} aria-hidden="true" />,                 // Línea de Confianza
  "criptomonedas-poscuanticas": (size) => <ListChecks size={size} aria-hidden="true" />, // Cinco de Catorce
  "zcash": (size) => <EyeOff size={size} aria-hidden="true" />,                      // Prueba Silenciosa
  "near": (size) => <AtSign size={size} aria-hidden="true" />,                       // Nombre Propio
  "bitcoin-cash": (size) => <GitFork size={size} aria-hidden="true" />,              // Rama Partida
  "litecoin": (size) => <Coins size={size} aria-hidden="true" />,                    // Plata Digital
  "avalanche": (size) => <Dices size={size} aria-hidden="true" />,                   // Veinte al Azar
  "uniswap": (size) => <ArrowLeftRight size={size} aria-hidden="true" />,            // Producto Constante
  "canton": (size) => <ScanEye size={size} aria-hidden="true" />,                    // Vista Reservada
  "sui": (size) => <Package size={size} aria-hidden="true" />,                       // Objeto Propio
  "toncoin": (size) => <Repeat2 size={size} aria-hidden="true" />,                   // Vuelta al Gram
  "hedera": (size) => <MessagesSquare size={size} aria-hidden="true" />,             // Rumor Ordenado
  "rain": (size) => <Umbrella size={size} aria-hidden="true" />,                     // Paraguas Abierto
  "bittensor": (size) => <BrainCircuit size={size} aria-hidden="true" />,            // Mente Distribuida
  "ethena": (size) => <Triangle size={size} aria-hidden="true" />,                   // Delta Cero
  "aave": (size) => <HeartPulse size={size} aria-hidden="true" />,                   // Lejos del Uno (el factor de salud)
  "quant": (size) => <FileCheck size={size} aria-hidden="true" />,                   // Licencia en Regla
  "bitcoin": (size) => <Blocks size={size} aria-hidden="true" />,                    // Bloque Génesis
  "polkadot": (size) => <ShieldHalf size={size} aria-hidden="true" />,               // Seguridad Compartida
  "arbitrum": (size) => <CalendarClock size={size} aria-hidden="true" />,            // Siete Días
  "polygon": (size) => <IdCard size={size} aria-hidden="true" />,                    // Cambio de Nombre
  "ondo": (size) => <ScrollText size={size} aria-hidden="true" />,                   // Letra del Tesoro
  "kaspa": (size) => <Boxes size={size} aria-hidden="true" />,                       // Diez por Segundo
  "pi-network": (size) => <Users size={size} aria-hidden="true" />,                  // Círculo de Confianza
  "dogecoin": (size) => <Dog size={size} aria-hidden="true" />,  // Perro Guardián
  "venice": (size) => <MessageSquareLock size={size} aria-hidden="true" />,  // Sin Registro
  "just": (size) => <Landmark size={size} aria-hidden="true" />,  // Pilar de TRON
  "morpho": (size) => <Ruler size={size} aria-hidden="true" />,  // Mercado a Medida
  "pump-fun": (size) => <ChartSpline size={size} aria-hidden="true" />,  // Curva Completa
  "aptos": (size) => <ChartGantt size={size} aria-hidden="true" />,  // Bloque Paralelo
  "stacks": (size) => <Layers2 size={size} aria-hidden="true" />,  // Capa de Bitcoin
  "pyth-network": (size) => <Radio size={size} aria-hidden="true" />,  // Precio en Directo
  "layerzero": (size) => <MailCheck size={size} aria-hidden="true" />,  // Mensaje Entregado
  "vechain": (size) => <ScanBarcode size={size} aria-hidden="true" />,  // Rastro Verificado
  "dash": (size) => <SmartphoneNfc size={size} aria-hidden="true" />,  // Pago al Instante
  "filecoin": (size) => <HardDrive size={size} aria-hidden="true" />,  // Disco Compartido
  "xdc": (size) => <Container size={size} aria-hidden="true" />,  // Comercio Mundial
  "beldex": (size) => <MessageSquareDashed size={size} aria-hidden="true" />,  // Mensaje Oculto
  "injective": (size) => <ListOrdered size={size} aria-hidden="true" />,  // Libro de Órdenes
  "pearl": (size) => <Pickaxe size={size} aria-hidden="true" />,  // Trabajo Útil
  "lighter": (size) => <BadgePercent size={size} aria-hidden="true" />,  // Comisión Cero
  "mantle": (size) => <Vault size={size} aria-hidden="true" />,  // Tesorería Abierta
  "starknet": (size) => <BadgeCheck size={size} aria-hidden="true" />,  // Prueba Matemática
  "jupiter": (size) => <Route size={size} aria-hidden="true" />,  // Mejor Ruta
  "pancakeswap": (size) => <CakeSlice size={size} aria-hidden="true" />,  // Tortitas Contadas
  "midnight": (size) => <MoonStar size={size} aria-hidden="true" />,  // Secreto Demostrable
  "cosmos": (size) => <Orbit size={size} aria-hidden="true" />,  // Red de Redes
  "pepe": (size) => <ScanText size={size} aria-hidden="true" />,  // Letra Pequeña
  "shiba-inu": (size) => <Bone size={size} aria-hidden="true" />,  // Contador de Ceros
  "ethereum-classic": (size) => <Gavel size={size} aria-hidden="true" />,  // El Código Manda
  "aster": (size) => <EyeClosed size={size} aria-hidden="true" />,  // Órdenes Ocultas
  "internet-computer": (size) => <Server size={size} aria-hidden="true" />,  // Ordenador Mundial
  "sky": (size) => <ArrowRightLeft size={size} aria-hidden="true" />,  // Cambio de Guardia
  "algorand": (size) => <Ticket size={size} aria-hidden="true" />,  // Sorteo Secreto
};

function DiarioGuiaBadgeIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* Un cuaderno abierto con una curva que sube: la bitácora al día */}
      <path d="M3.5 5.5c2.6-.9 5.4-.7 8.5 1 3.1-1.7 5.9-1.9 8.5-1v13c-2.6-.9-5.4-.7-8.5 1-3.1-1.7-5.9-1.9-8.5-1v-13Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
      <path d="M12 6.5v13" stroke="currentColor" strokeWidth="1.5"/>
      <path d="m14.2 14.6 1.7-1.9 1.4 1 1.7-2.4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function SeguridadBadgeIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* Un escudo con una cerradura: la caja fuerte de tus criptomonedas */}
      <path d="M12 2.5 4.5 5.5v6c0 4.6 3.2 8.4 7.5 10 4.3-1.6 7.5-5.4 7.5-10v-6L12 2.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
      <rect x="8.75" y="10.5" width="6.5" height="5.5" rx="1.2" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M10.25 10.5V9a1.75 1.75 0 0 1 3.5 0v1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <circle cx="12" cy="13.2" r="0.9" fill="currentColor"/>
    </svg>
  );
}

function DatosBadgeIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* Una lupa sobre tres barras: leer los datos, no solo el precio */}
      <path d="M4 19.5V15M8 19.5v-8M12 19.5v-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <circle cx="14.5" cy="9" r="5" stroke="currentColor" strokeWidth="1.5"/>
      <path d="m18.2 12.7 3.3 3.3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M12.6 9.6 14 8l1.2 1.1 1.4-1.7" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function PasoFirmeBadgeIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* Una escalera de peldaños iguales y una moneda arriba: la misma compra, mes tras mes */}
      <path d="M3 20.5h4.5V16H12v-4.5h4.5V7H21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="7.5" cy="6.5" r="3.5" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M7.5 5v3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  );
}

function MargenBadgeIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* Una balanza desequilibrada: poco dinero a un lado, mucha posición al otro */}
      <path d="M12 4v16M8 20h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M4.5 8.5 19.5 5.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M2.5 14.5 4.5 8.5l2 6a2.1 2.1 0 0 1-4 0Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
      <path d="M16.5 13.5 19.5 5.5l3 8a3.1 3.1 0 0 1-6 0Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
    </svg>
  );
}

function GraficoLimpioBadgeIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* Tres velas y nada más: un gráfico sin líneas de sobra */}
      <path d="M5.5 5v2.5M5.5 15.5V19" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <rect x="3.5" y="7.5" width="4" height="8" rx="1" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M12 8.5V11M12 17v2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <rect x="10" y="11" width="4" height="6" rx="1" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M18.5 3.5V6M18.5 13v3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <rect x="16.5" y="6" width="4" height="7" rx="1" fill="currentColor" stroke="currentColor" strokeWidth="1.5"/>
    </svg>
  );
}

function RendimientoRealBadgeIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* Dos vasos comunicantes: el rendimiento de uno sale siempre de otro */}
      <path d="M4 4.5v12a2.5 2.5 0 0 0 2.5 2.5h11a2.5 2.5 0 0 0 2.5-2.5v-12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M9 4.5v9.5h6V4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M4 10.5h5M15 10.5h5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  );
}

function ContribuyenteBadgeIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* Una declaración con su visto bueno: presentada y en regla */}
      <path d="M6.5 3h8l4 4v12.5a1.5 1.5 0 0 1-1.5 1.5h-10.5a1.5 1.5 0 0 1-1.5-1.5v-15A1.5 1.5 0 0 1 6.5 3Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
      <path d="M14.5 3v4h4" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
      <path d="M8.5 10.5h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M8.75 15.25l2.25 2.25 4.25-4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

// Icono propio por curso. Sin entrada, el birrete genérico.
const CURSO_BADGE_ICON_BY_SLUG: Record<string, (size: number) => React.ReactNode> = {
  "psicologia-del-trading": (size) => <PsicologiaBadgeIcon size={size} />,
  "seguridad-cripto": (size) => <SeguridadBadgeIcon size={size} />,
  "coinmarketcap-y-coingecko": (size) => <DatosBadgeIcon size={size} />,
  "bitcoin-y-dca": (size) => <PasoFirmeBadgeIcon size={size} />,
  "futuros-y-apalancamiento": (size) => <MargenBadgeIcon size={size} />,
  "analisis-tecnico-sin-humo": (size) => <GraficoLimpioBadgeIcon size={size} />,
  "defi-y-stablecoins": (size) => <RendimientoRealBadgeIcon size={size} />,
  "fiscalidad-cripto-espana": (size) => <ContribuyenteBadgeIcon size={size} />,
};

export function iconoCurso(slug: string, size: number): React.ReactNode {
  const propio = CURSO_BADGE_ICON_BY_SLUG[slug];
  return propio ? propio(size) : <GraduationCap size={size} aria-hidden="true" />;
}

// Derivado de GUIDES (fuente única de verdad) — cada guía nueva con su
// `badge`/`badgeId` aparece aquí automáticamente, sin tocar este archivo.
function logroDeGuia(g: GuideMeta): BadgeDef {
  const iconFor = GUIDE_BADGE_ICON_BY_SLUG[g.slug] ?? ((size: number) => <Trophy size={size} aria-hidden="true" />);
  return {
    id: g.badgeId,
    label: g.badge,
    condition: `Completa el quiz de "${g.title}" con puntuación perfecta`,
    icon: iconFor(24),
    bigIcon: iconFor(48),
    special: true,
    guideSlug: g.slug,
    guideTitle: g.title,
  };
}

export const GUIDE_BADGE_DEFS: BadgeDef[] = GUIDES.map(logroDeGuia);

/**
 * Con los logros de las guías que aún esperan en `BORRADORES`. Solo para
 * reconocer un logro recién ganado (el aviso de desbloqueo): una guía que el
 * admin ha publicado desde el panel ya da su logro antes de ascender a `GUIDES`.
 * La vitrina usa `GUIDE_BADGE_DEFS`, para no anunciar guías sin publicar.
 */
export const GUIDE_BADGE_DEFS_TODAS: BadgeDef[] = TODAS_LAS_GUIAS.map(logroDeGuia);

// Los hitos del Diario de Trading. Salen de MILESTONES (tjStats.ts), la misma
// definición que usa el diario: un hito nuevo allí aparece aquí solo.
export const DIARIO_ICONS: Record<string, LucideIcon> = {
  arranque: Footprints,
  ratio: Scale,
  calma: Wind,
  verdes: Sun,
  ventaja: Sigma,
  maximos: Mountain,
  trimestres: CalendarDays,
  muestra: ListChecks,
  disciplina: ShieldCheck,
  porque: NotebookPen,
  revancha: Hourglass,
  meses: CalendarCheck,
  rentabilidad: TrendingUp,
  recuperacion: RefreshCw,
  semanas: CalendarRange,
  control: Anchor,
  objetivo: Crosshair,
};

/** Los hitos del Diario. El súper hito («vivir del trading») lleva el trofeo, como los que no tienen icono propio. */
export const DIARIO_BADGE_DEFS: BadgeDef[] = MILESTONES.map((m) => {
  const Icon = DIARIO_ICONS[m.id] ?? Trophy;
  if (m.group === "leyenda") {
    return {
      id: `diario-${m.id}`,
      label: m.title,
      condition: `${m.desc}. Niveles: ${m.tiers.map(m.format).join(" · ")}.`,
      icon: <Trophy size={24} aria-hidden="true" />,
      bigIcon: <Trophy size={48} aria-hidden="true" />,
      diario: { family: m.id, levels: m.tiers.length },
      special: true,
    };
  }
  return {
    id: `diario-${m.id}`,
    label: m.title,
    condition: `${m.desc}. Niveles: ${m.tiers.map(m.format).join(" · ")}${m.needsCapital ? " (necesita tu capital inicial)" : ""}.`,
    icon: <Icon size={24} aria-hidden="true" />,
    bigIcon: <Icon size={48} aria-hidden="true" />,
    diario: { family: m.id, levels: m.tiers.length },
  };
});

/** Nivel alcanzado en un hito del diario, según los logros guardados. */
export function diarioLevel(earned: Set<string>, badge: BadgeDef): number {
  if (!badge.diario) return 0;
  let level = 0;
  for (let i = 1; i <= badge.diario.levels; i++) if (earned.has(milestoneBadgeId(badge.diario.family, i))) level = i;
  return level;
}

/** Un hito del diario cuenta como logro conseguido desde su primer nivel. */
export function isEarned(earned: Set<string>, badge: BadgeDef): boolean {
  return badge.diario ? diarioLevel(earned, badge) > 0 : earned.has(badge.id);
}

/** Lo que hace falta de un curso para su logro (lo trae `logrosDeCursos`, de `@/lib/cursos`). */
export interface LogroCurso {
  slug: string;
  titulo: string;
  logro: string;
  conseguido: { fecha: string; nota: number } | null;
}

/** El logro de un curso: se gana al aprobar su examen final. Su id es `curso-<slug>`. */
export function logroDeCurso(c: Pick<LogroCurso, "slug" | "titulo" | "logro">): BadgeDef {
  return {
    id: `curso-${c.slug}`,
    label: c.logro,
    condition: `Aprueba el examen final del curso «${c.titulo}»`,
    icon: iconoCurso(c.slug, 24),
    bigIcon: iconoCurso(c.slug, 48),
    cursoSlug: c.slug,
  };
}

/**
 * 🔴 LA ÚNICA CUENTA DE LOGROS DE LA WEB (23-11-2026). El dashboard decía 31 y
 * «Mis logros» 39 porque cada uno sumaba a su manera (al dashboard le faltaban
 * los de los cursos). Toda cifra de «X de Y logros» sale de aquí:
 *
 *   actividad + uno por guía publicada + uno por curso publicado + los hitos
 *   del Diario de Trading (que también son logros).
 *
 * Cuentan todos para todo el mundo (26-12-2026, pedido por el admin: «que se
 * vea todo»): los del diario y los de los cursos piden Premium, y a quien no
 * lo tiene se le enseñan bloqueados, no se le esconden. `earned` lleva los ids
 * de `user_badges` y, por cada certificado, `curso-<slug>`.
 */
export function coleccionDeLogros(
  earned: Set<string>,
  cursos: Pick<LogroCurso, "slug" | "titulo" | "logro">[],
): { defs: BadgeDef[]; total: number; conseguidos: number } {
  const defs = [
    ...BADGE_DEFS,
    ...GUIDE_BADGE_DEFS,
    ...cursos.map(logroDeCurso),
    ...DIARIO_BADGE_DEFS,
  ];
  return { defs, total: defs.length, conseguidos: defs.filter((b) => isEarned(earned, b)).length };
}

/** Los de `user_badges`: actividad, guías e hitos del diario. Para el total, `coleccionDeLogros`. */
export const LOGROS: BadgeDef[] = [...BADGE_DEFS, ...GUIDE_BADGE_DEFS, ...DIARIO_BADGE_DEFS];
