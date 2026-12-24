import Link from "next/link";
import Mangler from "@/components/Mangler";

// Eksempel-indhold (fiktivt). Udkastet følger journalpromptens regler: kun det, der står i noterne,
// og [MANGLER] ved videregivelse uden grundlag. Hver linje skrives for sig, én ad gangen.
// LINE_START: første linje starter efter 0,5 s; LINE_STEP: tid fra én linje starter til den næste.
const LINE_START = 0.5;
const LINE_STEP = 1.1;
const noteLines = [
  "5. gang, video.",
  "har taget bussen 2 gange.",
  "\"det var slemt, men jeg blev.\"",
  "øvede at blive i uroen uden at tjekke puls.",
  "vurderer hun er klar til sværere øvelser.",
  "jeg ringede til hendes læge om medicinen.",
  "til næste gang: bus i myldretiden.",
];
const lineDelay = (i: number) => LINE_START + LINE_STEP * i;
// Et afsnit i udkastet toner frem, når den notelinje, det bygger på, er skrevet færdig.
const afterLine = (i: number) => lineDelay(i) + 1.1;

const draftParagraphs: { after: number; text: string; soft?: boolean; mangler?: string }[] = [
  { after: 0, text: "[DATO]. Session 5, over video.", soft: true },
  { after: 2, text: "Klienten har taget bussen to gange og siger: »Det var slemt, men jeg blev.«" },
  { after: 3, text: "Der blev øvet at blive i uroen uden at tjekke puls." },
  { after: 4, text: "Psykologen vurderer, at klienten er klar til sværere øvelser." },
  { after: 5, text: "Psykologen har ringet til klientens læge om medicinen.", mangler: "grundlag for videregivelse" },
  { after: 6, text: "Til næste gang tager klienten bussen i myldretiden." },
];

export default function HomeHero() {
  return (
    <section className="bg-mark text-ink overflow-hidden">
      <div className="max-w-[1120px] mx-auto px-6 md:px-10 pt-12 pb-14 md:pt-16 md:pb-20 flex flex-col items-start gap-8">
        <h1 className="m-0 max-w-[1040px] font-grotesk font-extrabold text-ink text-[clamp(28px,calc((100vw_-_48px)/8.6),44px)] md:text-[clamp(44px,5.6vw,80px)] leading-[0.98] tracking-[-0.045em]">
          Du skriver noterne. <br className="hidden md:block" />
          Vi tager sekretærarbejdet.
        </h1>
        <p className="m-0 -mt-2 max-w-[720px] font-ptserif text-[20px] md:text-[24px] leading-[1.45] text-ink">
          Journaludkast til privatpraktiserende psykologer, lavet ud fra dine egne noter. Ingen optagelse af sessionen.
        </p>

        <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
          <Link
            href="/tilmeld"
            data-track="cta-tilmeld"
            data-location="hero"
            className="inline-flex items-center min-h-[64px] px-7 sm:px-9 rounded-[4px] bg-ink text-white font-grotesk text-[22px] font-medium hover:bg-[#2a2a2a] transition-colors"
          >
            Prøv gratis i 30 dage
          </Link>
          <span className="font-plexmono text-[15px]">herefter 199 kr. ex. moms pr. måned</span>
        </div>

        {/* Produkt-eksempel. Vises i fuld højde på alle skærme, så intet bliver skåret af. */}
        <div className="w-full mt-4 border-2 border-ink bg-white grid grid-cols-1 md:grid-cols-2">
          <div className="p-5 md:px-9 md:py-8 border-b-2 md:border-b-0 md:border-r-2 border-ink">
            <div className="font-plexmono text-[13px] text-text-muted mb-4">dine noter · fiktivt eksempel</div>
            <div className="flex flex-col gap-[10px]">
              {noteLines.map((line, i) => (
                <div
                  key={i}
                  style={{ animationDelay: `${lineDelay(i)}s` }}
                  className="jk-line font-plexmono text-[14px] md:text-[15px] leading-[1.55] text-ink"
                >
                  {line}
                  {i === noteLines.length - 1 && <span className="jk-caret ml-1" aria-hidden="true" />}
                </div>
              ))}
            </div>
          </div>

          <div className="p-5 md:px-9 md:py-8">
            <div className="font-plexmono text-[13px] text-text-muted mb-4">udkast til din godkendelse</div>
            <div className="flex flex-col gap-[10px]">
              {draftParagraphs.map((p, i) => (
                <div
                  key={i}
                  style={{ animationDelay: `${afterLine(p.after)}s` }}
                  className={`jk-draft font-ptserif text-[17px] leading-[1.5] ${p.soft ? "text-text-muted" : "text-ink"}`}
                >
                  {p.text}
                  {p.mangler && <> <Mangler>{p.mangler}</Mangler></>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
