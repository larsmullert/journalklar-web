/* Grafiske elementer til tekstsiderne (forslag, december 2026).
   Alt er sort, hvid, grå og gul. Ingen skygger. Kun åbningsgrafikken nederst i filen bevæger sig,
   én gang, når den er synlig (se DESIGN.md § Motion). Animationerne ligger i app/globals.css. */

import type { CSSProperties, ReactNode } from "react";
import StartNaarSynlig from "./StartNaarSynlig";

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

/* ---------- Åbningsgrafik øverst på undersiderne ---------- */

/* Åbning med tekst til venstre og grafik helt ud til kanten til højre (under teksten på mobil). */
export function OpeningSplit({ dark = false, graphic, children }: { dark?: boolean; graphic: ReactNode; children: ReactNode }) {
  return (
    <div className={`grid grid-cols-1 lg:grid-cols-2 lg:min-h-[max(640px,38vw)] ${dark ? "" : "border-b-2 border-ink"}`}>
      <div className="flex flex-col justify-center gap-8 px-6 pt-14 pb-12 md:px-10 md:pt-20 lg:py-20 lg:pr-14 lg:pl-[max(40px,calc((100vw-1120px)/2+40px))]">
        {children}
      </div>
      <StartNaarSynlig className="relative overflow-hidden aspect-square md:aspect-[16/10] lg:aspect-auto">{graphic}</StartNaarSynlig>
    </div>
  );
}

const SVG = "absolute inset-0 block w-full h-full";
const INK = "var(--color-ink)";
const MARK = "var(--color-mark)";

/* x, y, bredde, højde på plads i udkastet, og forskydning (x, y, grader) og forsinkelse før det. */
const NOTELINJER = [
  [150,130,230,34,-60,150,-14,0.9],
  [150,204,330,18,40,-120,9,1.03],
  [150,238,360,18,-120,40,18,1.16],
  [150,272,250,18,130,60,-22,1.29],
  [150,336,350,18,-90,170,-8,1.42],
  [150,370,300,18,90,-190,14,1.55],
  [150,480,340,18,-60,-60,-17,1.68],
  [150,514,370,18,50,-330,7,1.81],
  [150,548,210,18,150,-150,24,1.94],
];

/* Sådan virker det: skæve notelinjer falder på plads i et udkast, og det manglende bliver markeret. */
export function NoterTilUdkast() {
  return (
    <svg viewBox="0 0 640 640" preserveAspectRatio="xMidYMin slice" role="img" aria-label="Skæve notelinjer falder på plads i et udkast. Ét felt er markeret: mangler." className={SVG}>
      <rect width="640" height="640" fill={MARK} />
      <rect x="90" y="70" width="480" height="640" fill="#fff" stroke={INK} strokeWidth="5" />
      {NOTELINJER.map(([x, y, w, h, dx, dy, r, d]) => (
        <rect
          key={y}
          x={x}
          y={y}
          width={w}
          height={h}
          fill={INK}
          className="jk-g-linje"
          style={{ "--x": `${dx}px`, "--y": `${dy}px`, "--r": `${r}deg`, "--d": `${d}s` } as CSSProperties}
        />
      ))}
      <g className="jk-g-ind" style={{ "--d": "3.1s" } as CSSProperties}>
        <rect x="150" y="410" width="250" height="48" fill={MARK} />
        <text x="166" y="445" fontSize="32" fill={INK} className="font-plexmono">mangler</text>
      </g>
    </svg>
  );
}

/* x, y, bredde, forsinkelse, valgt (1) eller ej (0). */
const ORD = [
  [-30,22,128,2.43,0], [112,22,128,1.89,0], [254,22,160,1.55,0], [428,22,160,1.92,0],
  [602,22,160,2.33,0], [-30,61,44,1.88,0], [28,61,70,1.42,0], [112,61,44,2.07,0],
  [170,61,128,2.55,0], [312,61,160,2.15,0], [486,61,160,1.32,0], [-30,100,160,1.38,0],
  [144,100,128,2.7,1], [286,100,70,2.44,0], [370,100,160,1.34,0], [544,100,128,1.72,0],
  [-30,139,160,2.4,0], [144,139,160,1.6,0], [318,139,96,1.95,0], [428,139,44,1.89,0],
  [486,139,96,1.83,0], [596,139,160,2.59,0], [-30,178,44,2.22,0], [28,178,96,2.29,0],
  [138,178,160,2.7,1], [312,178,96,1.34,0], [422,178,160,2.3,0], [596,178,128,1.44,0],
  [-30,217,96,1.8,0], [80,217,44,2.4,0], [138,217,44,1.58,0], [196,217,44,1.91,0],
  [254,217,128,1.85,0], [396,217,160,2.12,0], [570,217,96,1.74,0], [-30,256,96,1.73,0],
  [80,256,128,2.29,0], [222,256,44,1.47,0], [280,256,44,1.31,0], [338,256,128,2.34,0],
  [480,256,70,2.19,0], [564,256,70,1.88,0], [-30,295,128,2.7,1], [112,295,70,1.84,0],
  [196,295,128,1.45,0], [338,295,128,2.59,0], [480,295,44,1.65,0], [538,295,160,1.7,0],
  [-30,334,44,1.57,0], [28,334,128,2.59,0], [170,334,160,2.13,0], [344,334,44,1.35,0],
  [402,334,70,1.58,0], [486,334,96,1.31,0], [596,334,160,1.73,0], [-30,373,96,1.8,0],
  [80,373,128,2.7,1], [222,373,44,1.57,0], [280,373,70,1.32,0], [364,373,96,1.78,0],
  [474,373,128,1.47,0], [616,373,160,1.93,0], [-30,412,160,1.48,0], [144,412,128,1.54,0],
  [286,412,70,1.7,0], [370,412,70,2.36,0], [454,412,70,2.24,0], [538,412,70,2.26,0],
  [622,412,160,1.56,0], [-30,451,128,2.45,0], [112,451,160,1.4,0], [286,451,44,1.43,0],
  [344,451,44,1.97,0], [402,451,96,1.61,0], [512,451,128,1.63,0], [-30,490,160,1.94,0],
  [144,490,160,2.7,1], [318,490,70,2.51,0], [402,490,44,1.46,0], [460,490,128,2.03,0],
  [602,490,160,2.1,0], [-30,529,96,1.58,0], [80,529,70,2.27,0], [164,529,44,1.65,0],
  [222,529,128,1.62,0], [364,529,44,1.53,0], [422,529,96,1.99,0], [532,529,70,1.42,0],
  [616,529,70,2.46,0], [-30,568,96,2.15,0], [80,568,160,2.06,0], [254,568,70,2.07,0],
  [338,568,44,1.92,0], [396,568,96,2.21,0], [506,568,44,1.33,0], [564,568,44,1.93,0],
  [622,568,96,1.71,0], [-30,607,44,1.4,0], [28,607,160,1.78,0], [202,607,44,2.47,0],
  [260,607,70,2.33,0], [344,607,96,1.76,0], [454,607,128,2.47,0], [596,607,128,2.53,0],
];

/* Tilgang: alt det sagte træder tilbage, og kun det valgte bliver stående. */
export function Udvaelgelse() {
  return (
    <svg viewBox="0 0 640 640" preserveAspectRatio="xMidYMid slice" role="img" aria-label="En væg af ord, hvor fem er valgt ud og resten er trådt i baggrunden." className={SVG}>
      <rect width="640" height="640" fill={INK} />
      {ORD.map(([x, y, w, d, valgt]) => (
        <rect
          key={`${x}-${y}`}
          x={x}
          y={y}
          width={w}
          height="22"
          className="jk-g-ord"
          style={{ fill: valgt ? MARK : "#333", "--d": `${d}s` } as CSSProperties}
        />
      ))}
    </svg>
  );
}

/* Sikkerhed: arket kører gennem serveren og ud igen, og der ligger ikke noget tilbage. */
export function TomServer() {
  return (
    <svg viewBox="0 0 640 640" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Et ark har været igennem en server og er kommet ud igen. Tilbage står: gemte noter: 0." className={SVG}>
      <rect x="150" y="110" width="340" height="420" fill="none" stroke="#fff" strokeWidth="6" />
      <g className="jk-g-ind" style={{ "--d": "3.6s" } as CSSProperties}>
        <rect x="235" y="170" width="170" height="220" fill="none" stroke="#8a8a8a" strokeWidth="4" strokeDasharray="14 12" />
        <text x="174" y="470" fontSize="25" fill="#fff" className="font-plexmono">gemte noter: 0</text>
      </g>
      <g className="jk-g-ark">
        <rect width="170" height="220" fill="#fff" />
        {[70, 120, 104, 122, 60].map((w, i) => (
          <rect key={i} x="24" y={30 + i * 32} width={w} height="12" fill={INK} />
        ))}
        <rect x="24" y="186" width="92" height="20" fill={MARK} className="jk-g-ind" style={{ "--d": "1.9s" } as CSSProperties} />
      </g>
    </svg>
  );
}
