import Link from "next/link";

// Eksempel-indhold (fiktivt). Noterne er brudt i korte linjer, så skrive-animationen kan køre linje for linje.
const noteBlocks = [
  ["Første samtale. Mand, 34. Henvist af læge", "pga. depression. Sygemeldt 3 mdr fra job som"],
  ["projektleder. Beskriver nedsat energi,", "søvnproblemer, tab af lyst. Haft det sådan"],
  ["ca. 6 mdr. Udløst af samlivskonflikt og høj", "arbejdsbelastning. Ingen selvmordsrisiko,"],
  ["spurgt direkte. Tidligere set psykolog for 5"],
  ["år siden, god oplevelse. Motiveret for"],
  ["forløb. Aftalte KAT-baseret tilgang, 10", "sessioner som udgangspunkt. Næste tid om 1"],
  ["uge. Informeret om journalføring og rammer."],
];

const draftParagraphs: { cls: string; text: string; soft?: boolean }[] = [
  { cls: "jk-d1", text: "[STAMDATA: udfyldes i journalsystem, navn, CPR, psykologens navn/titel/arbejdssted, dato]", soft: true },
  { cls: "jk-d1", text: "[DATO]. Første samtale.", soft: true },
  { cls: "jk-d2", text: "Klienten er en 34-årig mand henvist af egen læge på grund af depression. Han er aktuelt sygemeldt fra sit job som projektleder, sygemeldingen har varet tre måneder." },
  { cls: "jk-d3", text: "Klienten beskriver nedsat energi, søvnproblemer og tab af lyst. Symptomerne har været til stede i ca. seks måneder og beskrives som udløst af en samlivskonflikt og høj arbejdsbelastning." },
  { cls: "jk-d4", text: "Ingen selvmordsrisiko, spurgt direkte." },
  { cls: "jk-d5", text: "Klienten har tidligere haft et psykologforløb for ca. fem år siden og beskriver det som en god oplevelse. Han er motiveret for forløbet." },
  { cls: "jk-d6", text: "Klienten er informeret om journalføring og rammerne for forløbet." },
];

export default function HomeHero() {
  return (
    <section className="bg-mark text-ink overflow-hidden">
      <div className="max-w-[1120px] mx-auto px-6 md:px-10 pt-12 md:pt-[72px] flex flex-col items-start gap-8">
        <h1 className="m-0 max-w-[1040px] font-grotesk font-extrabold text-ink text-[clamp(44px,6.1vw,88px)] leading-[0.98] tracking-[-0.045em]">
          Du skriver noterne. <br className="hidden md:block" />
          Vi tager sekretærarbejdet.
        </h1>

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
              {noteBlocks.map((lines, i) => (
                <div
                  key={i}
                  className={`jk-t${i + 1} ${i > 2 ? "hidden md:block" : ""} font-plexmono text-[13px] md:text-[15px] leading-[1.65] text-ink whitespace-nowrap`}
                >
                  {lines.map((l, j) => (
                    <span key={j}>
                      {l}
                      {j < lines.length - 1 && <br />}
                    </span>
                  ))}
                  {(i === noteBlocks.length - 1 || i === 2) && (
                    <span className={i === 2 ? "md:hidden" : "hidden md:inline"}>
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
                  className={`${p.cls} font-ptserif text-[17px] leading-[1.55] ${p.soft ? "text-text-muted" : "text-ink"}`}
                >
                  {p.text}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
