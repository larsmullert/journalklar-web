import type { ReactNode } from "react";

/* Grafiske elementer til tekstsiderne (forslag, december 2026).
   Alt er sort, hvid, grå og gul. Ingen skygger, ingen bevægelse. */

/* Linjeret papir: tynde vandrette linjer som i en notesbog. Bruges som sektionsbaggrund. */
export const RULED_STYLE = {
  backgroundImage:
    "repeating-linear-gradient(to bottom, transparent 0, transparent 35px, rgba(17,17,17,0.07) 35px, rgba(17,17,17,0.07) 36px)",
} as const;

/* Indhold med en margin til højre, hvor noterne står (fra lg og op). På mobil står noten under teksten. */
export function WithMargin({ children, note }: { children: ReactNode; note: ReactNode }) {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_200px] lg:gap-12">
      <div className="min-w-0">{children}</div>
      <aside className="lg:border-l lg:border-rule-dark/40 lg:pl-5">{note}</aside>
    </div>
  );
}

/* En kort note i mono, som psykologen kunne have skrevet i kanten. */
export function MarginNote({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <p className={`m-0 font-plexmono text-[13px] leading-[1.6] ${dark ? "text-text-soft" : "text-text-muted"}`}>
      {children}
    </p>
  );
}

/* Et meget stort ord som typografisk skillelinje, fx "Du." og "Vi.". */
export function BigWord({ children }: { children: ReactNode }) {
  return (
    <div
      aria-hidden="true"
      className="font-grotesk font-extrabold text-[clamp(112px,17vw,232px)] leading-[0.8] tracking-[-0.055em] select-none"
    >
      {children}
    </div>
  );
}

/* Kæmpe klamme fra logoets K, som stille baggrundsgrafik på sorte sektioner. */
export function BigBracket({ side = "open", className = "" }: { side?: "open" | "close"; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 12 40"
      className={`pointer-events-none absolute ${className}`}
      style={side === "close" ? { transform: "scaleX(-1)" } : undefined}
    >
      <rect x="0" y="0" width="6" height="40" fill="currentColor" />
      <rect x="0" y="0" width="12" height="5.5" fill="currentColor" />
      <rect x="0" y="34.5" width="12" height="5.5" fill="currentColor" />
    </svg>
  );
}

/* Redigeringsspor: et ord streget over og et nyt sat ind. Viser "du retter, før du godkender". */
export function Redline({ before, del, ins, after }: { before: string; del: string; ins: string; after: string }) {
  return (
    <span>
      {before}
      <del className="text-rule-dark decoration-[2px]">{del}</del>{" "}
      <ins className="no-underline border-b-2 border-ink">{ins}</ins>
      {after}
    </span>
  );
}
