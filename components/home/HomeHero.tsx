import Link from "next/link";
import Mangler from "@/components/Mangler";

// Eksempel-indhold (fiktivt). Hver linje skrives for sig, én ad gangen.
// LINE_START: første linje starter efter 0,5 s; LINE_STEP: tid fra én linje starter til den næste.
const LINE_START = 0.5;
const LINE_STEP = 1.1;
const noteLines = [
  "Første samtale. Mand, 34. Henvist af læge",
  "pga. depression. Sygemeldt 3 mdr fra job som",
  "projektleder. Beskriver nedsat energi,",
  "søvnproblemer, tab af lyst. Haft det sådan",
  "ca. 6 mdr. Udløst af samlivskonflikt og høj",
  "arbejdsbelastning. Ingen selvmordsrisiko,",
  "spurgt direkte. Tidligere set psykolog for 5",
  "år siden, god oplevelse. Motiveret for",
  "forløb. Aftalte KAT-baseret tilgang, 10",
  "sessioner som udgangspunkt. Næste tid om 1",
  "uge. Informeret om journalføring og rammer.",
];
// På mobil vises kun de første linjer (resten er skåret væk alligevel).
const MOBILE_LAST_LINE = 5;
const lineDelay = (i: number) => LINE_START + LINE_STEP * i;
// Et afsnit i udkastet toner frem, når den notelinje, det bygger på, er skrevet færdig.
const afterLine = (i: number) => lineDelay(i) + 1.1;

const draftParagraphs: { after: number; text: string; soft?: boolean; mangler?: boolean }[] = [
  { after: 0, text: "[STAMDATA: udfyldes i journalsystem, navn, CPR, psykologens navn/titel/arbejdssted, dato]", soft: true },
  { after: 0, text: "[DATO]. Første samtale.", soft: true },
  // Mangleren dukker op til sidst, når noterne er skrevet færdig, men står øverst, så den kan ses i vinduet.
  { after: 10, text: "samtykke samt information om tavshedspligt og oplysningspligt", mangler: true },
  { after: 2, text: "Klienten er en 34-årig mand henvist af egen læge på grund af depression. Han er aktuelt sygemeldt fra sit job som projektleder, sygemeldingen har varet tre måneder." },
  { after: 5, text: "Klienten beskriver nedsat energi, søvnproblemer og tab af lyst. Symptomerne har været til stede i ca. seks måneder og beskrives som udløst af en samlivskonflikt og høj arbejdsbelastning." },
  { after: 6, text: "Ingen selvmordsrisiko, spurgt direkte." },
  { after: 8, text: "Klienten har tidligere haft et psykologforløb for ca. fem år siden og beskriver det som en god oplevelse. Han er motiveret for forløbet." },
  { after: 10, text: "Klienten er informeret om journalføring og rammerne for forløbet." },
];

export default function HomeHero() {
  return (
    <section className="bg-mark text-ink overflow-hidden">
      <div className="max-w-[1120px] mx-auto px-6 md:px-10 pt-12 md:pt-[72px] flex flex-col items-start gap-8">
        <h1 className="m-0 max-w-[1040px] font-grotesk font-extrabold text-ink text-[clamp(44px,6.1vw,88px)] leading-[0.98] tracking-[-0.045em]">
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
            className="inline-flex items-center min-h-[64px] px-9 rounded-[4px] bg-ink text-white font-grotesk text-[22px] font-medium hover:bg-[#2a2a2a] transition-colors"
          >
            Prøv gratis i 30 dage
          </Link>
          <span className="font-plexmono text-[15px]">herefter 199 kr. ex. moms pr. måned</span>
        </div>

        {/* Produkt-eksempel, skåret af i bunden af hero'en */}
        <div className="w-full mt-4 h-[440px] md:h-[340px] overflow-hidden border-2 border-b-0 border-ink bg-white">
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="p-6 md:px-9 md:py-8 md:border-r-2 border-ink flex flex-col gap-0">
              <div className="font-plexmono text-[13px] text-text-muted mb-3">dine noter · fiktivt eksempel</div>
              {noteLines.map((line, i) => (
                <div
                  key={i}
                  style={{ animationDelay: `${lineDelay(i)}s` }}
                  className={`jk-line ${i > MOBILE_LAST_LINE ? "hidden md:block" : ""} font-plexmono text-[13px] md:text-[15px] leading-[1.65] text-ink whitespace-nowrap`}
                >
                  {line}
                  {(i === noteLines.length - 1 || i === MOBILE_LAST_LINE) && (
                    <span className={i === MOBILE_LAST_LINE ? "md:hidden" : "hidden md:inline"}>
                      <span className="jk-caret ml-1" aria-hidden="true" />
                    </span>
                  )}
                </div>
              ))}
            </div>

            <div className="flex p-6 md:px-9 md:py-8 flex-col gap-[14px] border-t-2 md:border-t-0 border-ink">
              <div className="font-plexmono text-[13px] text-text-muted mb-2">udkast til din godkendelse</div>
              {draftParagraphs.map((p, i) => (
                <div
                  key={i}
                  style={{ animationDelay: `${afterLine(p.after)}s` }}
                  className={`${p.mangler ? "jk-insert" : "jk-draft"} font-ptserif text-[17px] leading-[1.55] ${p.soft ? "text-text-muted" : "text-ink"}`}
                >
                  {p.mangler ? <Mangler>{p.text}</Mangler> : p.text}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
