"use client";

import { useState } from "react";
import SectionLabel from "@/components/ui/SectionLabel";

const svar: { q: string; a: React.ReactNode }[] = [
  {
    q: "Hvad gør JournalKlar helt konkret?",
    a: "Du skriver eller indtaler dine egne noter efter sessionen: observationer, temaer, interventioner, aftaler. JournalKlar strukturerer dem til et journaludkast baseret på journalføringskravene. Udkastet markerer tydeligt, hvis noget mangler din aktive stillingtagen. Du gennemgår, retter og overfører til dit eget journalsystem. Det er det.",
  },
  {
    q: "Optager JournalKlar mine sessioner?",
    a: "Nej. JournalKlar optager hverken lyd, video eller samtalen. Udgangspunktet er altid dine egne noter efter sessionen, ikke en optagelse af det fortrolige rum.",
  },
  {
    q: "Kan jeg indtale mine noter i stedet for at skrive dem?",
    a: "Ja. Diktering bruger din browsers egen tale-til-tekst. Hvor lyden bliver behandlet, afgør browseren og dit udstyr: afhængigt af fx Safari eller Chrome og af din enhed kan det ske hos Apple eller Google. JournalKlar modtager ikke lyden, kun den tekst, der kommer ud af dikteringen. Du bestemmer selv, hvad der dikteres.",
  },
  {
    q: "Kan jeg bruge JournalKlar sammen med mit nuværende journalsystem?",
    a: "Ja. JournalKlar er ikke integreret med andre systemer. Du kopierer eller overfører udkastet manuelt til dit eget journalsystem. Det er en bevidst beslutning: du beholder kontrollen og overblikket.",
  },
  {
    q: "Trænes AI-modellen på mine input?",
    a: "Nej. Den AI-model der genererer dine udkast, bruger ikke dit input til træning. Det er kontraktuelt fastsat med AWS, ikke bare en hensigtserklæring.",
  },
  {
    q: "Er der en gratis prøveperiode, og kræver den betalingskort?",
    a: "Ja, der er 30 dages gratis prøveperiode med fuld adgang til alle funktioner. Ingen betalingskort kræves for prøveperioden. Du opretter en konto, underskriver databehandleraftalen og er i gang.",
  },
  {
    q: "Hvem har ansvaret for journalen?",
    a: "Det har du. JournalKlar leverer et udkast, aldrig en færdig journal. Det er altid dig som psykolog der gennemgår, vurderer, retter og godkender, hvad der overføres til journalen. Det ansvar kan ikke delegeres til et værktøj.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="py-16 px-6 md:py-[120px] md:px-16">
      <div className="max-w-[1100px] mx-auto">
        <SectionLabel>Ofte stillede spørgsmål</SectionLabel>
        <h2 className="max-w-[520px]">De spørgsmål du allerede har.</h2>

        <div className="mt-12 max-w-[780px]">
          {svar.map(({ q, a }, i) => {
            const isOpen = open === i;
            return (
              <div
                key={q}
                className={i < svar.length - 1 ? "border-b border-sand" : ""}
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-6 py-7 text-left cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="font-sans text-[15px] font-normal text-evergreen leading-[1.5]">
                    {q}
                  </span>
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                    aria-hidden="true"
                    className={`flex-shrink-0 transition-transform duration-200 ${isOpen ? "rotate-45" : ""}`}
                  >
                    <line x1="7" y1="1" x2="7" y2="13" stroke="#1D3A2F" strokeWidth="1.3" strokeLinecap="round"/>
                    <line x1="1" y1="7" x2="13" y2="7" stroke="#1D3A2F" strokeWidth="1.3" strokeLinecap="round"/>
                  </svg>
                </button>
                {isOpen && (
                  <p className="font-sans text-[14px] font-light text-body leading-[1.7] pb-7 mt-0 mb-0">
                    {a}
                  </p>
                )}
              </div>
            );
          })}
          <div className="mt-8">
            <a
              href="/faq"
              className="font-sans text-[15px] font-normal text-evergreen hover:opacity-70 transition-opacity"
            >
              Se svar på flere spørgsmål →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
