/* Grafiske elementer til tekstsiderne (forslag, december 2026).
   Alt er sort, hvid, grå og gul. Ingen skygger, ingen bevægelse. */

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
