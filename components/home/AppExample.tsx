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
      "Første samtale. Mand, 34. Henvist af læge pga. depression. Sygemeldt 3 mdr fra job som projektleder.",
      "Beskriver nedsat energi, søvnproblemer, tab af lyst. Haft det sådan ca. 6 mdr. Udløst af samlivskonflikt og høj arbejdsbelastning.",
      "Ingen selvmordsrisiko, spurgt direkte.",
      "Tidligere set psykolog for 5 år siden, god oplevelse. Motiveret for forløb.",
      "Aftalte KAT-baseret tilgang, 10 sessioner som udgangspunkt. Næste tid om 1 uge.",
      "Informeret om journalføring og rammer.",
    ],
    draft: [
      [{ kind: "soft", text: "[STAMDATA: udfyldes i journalsystem, navn, CPR, psykologens navn/titel/arbejdssted, dato]" }],
      [{ kind: "soft", text: "[DATO]. Første samtale." }],
      [{ kind: "text", text: "Klienten er en 34-årig mand henvist af egen læge på grund af depression. Han er aktuelt sygemeldt fra sit job som projektleder, sygemeldingen har varet tre måneder." }],
      [{ kind: "text", text: "Klienten beskriver nedsat energi, søvnproblemer og tab af lyst. Symptomerne har været til stede i ca. seks måneder og beskrives som udløst af en samlivskonflikt og høj arbejdsbelastning." }],
      [{ kind: "text", text: "Ingen selvmordsrisiko, spurgt direkte." }],
      [{ kind: "text", text: "Klienten har tidligere haft et psykologforløb for ca. fem år siden og beskriver det som en god oplevelse. Han er motiveret for forløbet." }],
      [
        { kind: "text", text: "Klienten er informeret om journalføring og rammerne for forløbet. " },
        { kind: "mangler", text: "samtykke samt information om tavshedspligt og oplysningspligt" },
      ],
      [{ kind: "text", text: "Der er aftalt en kognitiv adfærdsterapeutisk tilgang over ti sessioner som udgangspunkt. Næste session er aftalt om en uge." }],
    ],
  },
  {
    label: "Opfølgende",
    notes: [
      "Session 4 af 10. Video.",
      "Har lavet adfærdsaktivering: gåture 3 gange, men svært at komme ud den sidste uge. \"Jeg kunne mærke, det hjalp, når jeg først var ude.\" Sover lidt bedre.",
      "Arbejdede med aktivitetsplan for næste uge og automatiske tanker om at være doven.",
      "Virker mere energisk, god kontakt.",
      "Næste tid om 1 uge.",
    ],
    draft: [
      [{ kind: "text", text: "Fjerde session af planlagte ti. Sessionen foregik over video." }],
      [{ kind: "text", text: "Klienten har siden sidst gennemført adfærdsaktivering med gåture tre gange, men har haft svært ved at komme ud den seneste uge. Klienten beskriver: »Jeg kunne mærke, det hjalp, når jeg først var ude.« Klienten sover lidt bedre." }],
      [{ kind: "text", text: "I sessionen blev der arbejdet med en aktivitetsplan for den kommende uge samt med automatiske tanker om at være doven." }],
      [{ kind: "text", text: "Klienten fremstod mere energisk, og kontakten var god." }],
      [{ kind: "ikke", text: "faglig vurdering af progression" }],
      [{ kind: "text", text: "Næste session er aftalt om en uge." }],
    ],
  },
  {
    label: "Afsluttende",
    notes: [
      "Afslutning efter 10 sessioner over 4 mdr. KAT.",
      "PHQ-9 18 → 7.",
      "Tilbage på arbejde på deltid, 25 t/uge. Bruger selv aktivitetsplanen. \"Jeg har fået mig selv tilbage.\"",
      "Aftalt at han kontakter egen læge ved tilbagefald.",
      "Epikrise sendes til egen læge.",
    ],
    draft: [
      [{ kind: "text", text: "Forløbet afsluttes efter ti sessioner over fire måneder med kognitiv adfærdsterapi." }],
      [{ kind: "text", text: "PHQ-9 er gået fra 18 til 7." }],
      [{ kind: "text", text: "Klienten er tilbage på arbejde på deltid, 25 timer om ugen, og bruger selv aktivitetsplanen. Klienten beskriver: »Jeg har fået mig selv tilbage.«" }],
      [{ kind: "text", text: "Det er aftalt, at klienten kontakter egen læge ved tilbagefald." }],
      [
        { kind: "text", text: "Epikrise sendes til egen læge. " },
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
