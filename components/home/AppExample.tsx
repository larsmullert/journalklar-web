"use client";

import { useState } from "react";
import Mangler from "@/components/Mangler";

// Fiktive eksempler på de tre sessionstyper i appen. Udkastene følger journalpromptens regler
// (src/lib/system-prompt.ts i app-repoet): STAMDATA kun ved førstesamtale, [MANGLER] ved
// samtykke og videregivelse, [IKKE I DINE NOTER] ved noget, der typisk indgår, men ikke står i noterne.

type Part = { kind: "text" | "soft" | "mangler" | "ikke"; text: string };
type Case = { label: string; notes: string[]; draft: Part[][] };

const CASES: Case[] = [
  {
    label: "Førstesamtale",
    notes: [
      "Første gang. Kvinde, 41, lærer. Kommer selv, ingen henvisning.",
      "Sover 4-5 timer, vågner kl. 3 og tænker på arbejde. \"Jeg er på, også når jeg har fri.\" Siden efteråret. Ikke sygemeldt, men har overvejet det.",
      "Spurgt til selvmordstanker: nej.",
      "Vil gerne kunne sige fra og få sin søvn tilbage.",
      "Tænker vi starter med søvn og grænser, ca. 8 gange. Ses om 14 dage.",
      "Fortalt om tavshedspligt og journal.",
    ],
    draft: [
      [{ kind: "soft", text: "[STAMDATA: udfyldes i journalsystem, navn, CPR, psykologens navn/titel/arbejdssted, dato]" }],
      [{ kind: "soft", text: "[DATO]. Første samtale." }],
      [{ kind: "text", text: "Klienten er en 41-årig kvinde, der er lærer. Hun kommer selv, uden henvisning." }],
      [{ kind: "text", text: "Hun sover 4-5 timer, vågner kl. 3 og tænker på arbejde. Hun siger: »Jeg er på, også når jeg har fri.« Det har stået på siden efteråret. Hun er ikke sygemeldt, men har overvejet det." }],
      [{ kind: "text", text: "Der er spurgt til selvmordstanker, og klienten svarede nej." }],
      [{ kind: "text", text: "Klienten vil gerne kunne sige fra og få sin søvn tilbage." }],
      [{ kind: "ikke", text: "faglig vurdering" }],
      [
        { kind: "text", text: "Klienten er informeret om tavshedspligt og journalføring. " },
        { kind: "mangler", text: "samtykke til behandling samt information om oplysningspligt" },
      ],
      [{ kind: "text", text: "Psykologen tænker at starte med søvn og grænser, ca. otte sessioner. Næste session er om 14 dage." }],
    ],
  },
  {
    label: "Opfølgende",
    notes: [
      "3. gang, i klinikken.",
      "Sorg efter mors død i foråret. Har pakket to kasser i lejligheden sammen med sin søster. \"Det var første gang, vi grinede.\"",
      "Talte om skyld: at hun ikke nåede frem til hospitalet. Græd, blev i det.",
      "Skriver brev til mor til næste gang, hvis hun har lyst. Om 1 uge.",
    ],
    draft: [
      [{ kind: "soft", text: "[DATO]. Session 3, i klinikken." }],
      [{ kind: "text", text: "Klienten er i sorg efter sin mors død i foråret. Hun har pakket to kasser i lejligheden sammen med sin søster og siger: »Det var første gang, vi grinede.«" }],
      [{ kind: "text", text: "Der blev talt om skyld over, at hun ikke nåede frem til hospitalet. Klienten græd og blev i det." }],
      [{ kind: "ikke", text: "faglig vurdering" }],
      [{ kind: "text", text: "Til næste gang skriver klienten et brev til sin mor, hvis hun har lyst. Næste session er om en uge." }],
    ],
  },
  {
    label: "Afsluttende",
    notes: [
      "Sidste gang. 9 sessioner, marts til november. ACT.",
      "GAD-7: 16 → 6.",
      "Kører på motorvej igen, alene. \"Jeg er stadig nervøs, jeg gør det bare.\"",
      "Han er tilfreds med forløbet. Booster om 3 mdr., hvis han vil.",
      "Hans læge får et kort brev.",
    ],
    draft: [
      [{ kind: "soft", text: "[DATO]. Afsluttende session." }],
      [{ kind: "text", text: "Forløbet afsluttes efter ni sessioner fra marts til november med ACT." }],
      [{ kind: "text", text: "GAD-7 er gået fra 16 til 6." }],
      [{ kind: "text", text: "Klienten kører på motorvej igen, alene. Han siger: »Jeg er stadig nervøs, jeg gør det bare.« Klienten er tilfreds med forløbet." }],
      [{ kind: "text", text: "Der er mulighed for en boostersession om tre måneder, hvis klienten vil." }],
      [
        { kind: "text", text: "Klientens læge får et kort brev. " },
        { kind: "mangler", text: "grundlag for videregivelse" },
      ],
    ],
  },
];

function PartView({ part }: { part: Part }) {
  if (part.kind === "mangler") return <Mangler>{part.text}</Mangler>;
  if (part.kind === "ikke")
    return (
      <span className="border-b-[3px] border-mark">[IKKE I DINE NOTER: {part.text}, tilføj hvis relevant]</span>
    );
  if (part.kind === "soft") return <span className="text-text-muted">{part.text}</span>;
  return <>{part.text}</>;
}

export default function AppExample() {
  const [active, setActive] = useState(0);
  const c = CASES[active];
  const length = c.notes.join("\n").length;

  return (
    <div className="bg-white border border-ink">
      <div className="min-h-[56px] border-b border-ink flex items-center justify-between px-5 md:px-7" aria-hidden="true">
        <div className="font-grotesk font-extrabold text-[18px]">JournalKlar</div>
        <div className="flex gap-6 font-grotesk text-[15px] text-text-muted">
          <span className="hidden sm:inline">navn@eksempel.dk</span>
          <span className="text-ink font-medium">Log ud</span>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2">
        <div className="p-5 md:p-7 md:border-r border-ink flex flex-col gap-5 md:justify-between">
          <div className="flex flex-col gap-[10px]">
            <div className="font-grotesk text-[15px] font-medium" id="sessiontype-label">Sessiontype</div>
            <div className="flex flex-wrap gap-2" role="group" aria-labelledby="sessiontype-label">
              {CASES.map((x, i) => (
                <button
                  key={x.label}
                  type="button"
                  aria-pressed={i === active}
                  onClick={() => setActive(i)}
                  className={`px-[18px] py-[10px] border border-ink font-grotesk text-[16px] cursor-pointer transition-colors ${
                    i === active ? "bg-ink text-white" : "bg-white text-ink hover:bg-grey-100"
                  }`}
                >
                  {x.label}
                </button>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-[10px]">
            <div className="font-grotesk text-[15px] font-medium">Dine noter</div>
            <div className="border border-ink p-4 min-h-[300px] md:min-h-[360px] font-plexmono text-[13px] md:text-[14px] leading-[1.6] flex flex-col gap-[14px]">
              {c.notes.map((n) => (
                <div key={n}>{n}</div>
              ))}
            </div>
            <div className="flex justify-between font-plexmono text-[13px] text-text-muted" aria-hidden="true">
              <span>{length} / 10.000 tegn</span>
              <span className="text-ink">Dikter</span>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-6" aria-hidden="true">
            <span className="inline-flex items-center min-h-[52px] px-8 bg-ink text-white font-grotesk text-[18px] font-medium rounded-[4px]">
              Generér udkast
            </span>
            <span className="font-grotesk text-[16px] text-text-muted">Ryd alt</span>
          </div>
        </div>
        <div className="p-5 md:p-7 flex flex-col gap-3 border-t md:border-t-0 border-ink" aria-live="polite">
          <div className="font-grotesk text-[15px] font-medium">Journaludkast · {c.label.toLowerCase()}</div>
          <div className="font-ptserif text-[16px] leading-[1.55] flex flex-col gap-3">
            {c.draft.map((para, i) => (
              <div key={`${active}-${i}`}>
                {para.map((part, j) => (
                  <PartView key={j} part={part} />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
