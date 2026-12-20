import Link from "next/link";

const H2 = "m-0 font-grotesk font-extrabold text-[clamp(36px,4.4vw,64px)] leading-[1.05] tracking-[-0.03em]";
const H2_BIG = "m-0 text-ink font-grotesk font-extrabold text-[clamp(48px,6.1vw,88px)] leading-none tracking-[-0.04em]";
const WRAP = "max-w-[1120px] mx-auto px-6 md:px-10";
const SECTION_Y = "py-16 md:py-[104px]";
const BODY = "m-0 font-ptserif text-[19px] md:text-[21px] leading-[1.6]";
const MONO = "font-plexmono";

function Mangler({ children, label = "Mangler: kræver stillingtagen" }: { children: React.ReactNode; label?: string }) {
  return (
    <div className="bg-mark text-ink px-4 py-[14px]">
      <div className={`${MONO} text-[12px] md:text-[13px] font-medium mb-[6px]`}>{label}</div>
      <div className="font-ptserif text-[16px] md:text-[17px] leading-[1.5]">{children}</div>
    </div>
  );
}

/* 2. Sort sektion: hvorfor ikke transskribere */
export function HomeStatement() {
  return (
    <section className="bg-ink text-white">
      <div className={`${WRAP} ${SECTION_Y} flex flex-col gap-10`}>
        <h2 className={`${H2} max-w-[900px] text-white`}>
          Sekretærarbejdet kan du overlade til andre. <br className="hidden md:block" />
          Efterbehandlingen burde du ikke.
        </h2>
        <div className="flex flex-wrap items-start gap-x-20 gap-y-12">
          <div className="flex-[1_1_520px] max-w-[620px] flex flex-col gap-[22px]">
            <div className={`${MONO} text-[14px] text-text-soft`}>Af Lars Mullert Pedersen, psykolog</div>
            <p className={BODY}>
              Et værktøj, der lytter med og skriver hele sessionen om til et udkast, er hurtigt. Men så er det maskinen,
              der har valgt, hvad der blev sagt, og du har ikke selv været inde i materialet, før journalen står der.
            </p>
            <p className={BODY}>
              JournalKlar er bygget til den anden rækkefølge. Du tænker sessionen igennem og skriver eller dikterer dine
              egne noter. Bagefter sætter JournalKlar dem op som journaludkast. Det er dig, der vurderer, hvad der er
              klinisk relevant.
            </p>
          </div>
          <div className={`flex-[0_1_260px] flex flex-col gap-7 ${MONO} text-[14px] leading-[1.5] text-text-soft`}>
            <div className="border-t border-rule-dark pt-[10px]">ingen optagelse af sessionen</div>
            <div className="border-t border-rule-dark pt-[10px]">dine egne ord er udgangspunktet</div>
            <div className="border-t border-rule-dark pt-[10px]">du godkender altid selv</div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* 3. Tre skridt */
const steps = [
  { title: "Du skriver eller dikterer dine noter.", note: "stikord eller hvordan du plejer" },
  { title: "JournalKlar sætter dem op som journaludkast.", note: "sekretærarbejdet" },
  { title: "Du gennemgår, retter og godkender.", note: "det er altid et udkast" },
];

export function HomeSteps() {
  return (
    <section id="sadan" className="bg-white text-ink">
      <div className={`${WRAP} ${SECTION_Y} flex flex-col gap-12`}>
        <h2 className={`${H2} text-ink`}>Tre skridt, og det sidste er dit.</h2>
        <div className="flex flex-col">
          {steps.map((s, i) => (
            <div
              key={s.title}
              className={`flex flex-wrap items-baseline gap-x-10 gap-y-2 py-[26px] border-t border-ink ${i === steps.length - 1 ? "border-b" : ""}`}
            >
              <div className="flex-[1_1_420px] font-grotesk text-[24px] md:text-[30px] leading-[1.25] font-medium">{s.title}</div>
              <div className={`flex-[0_1_300px] ${MONO} text-[14px] text-text-muted`}>{s.note}</div>
            </div>
          ))}
        </div>
        <p className={`${BODY} max-w-[620px]`}>
          Det, der mangler i dine noter, markeres i udkastet, som her:{" "}
          <span className="bg-mark px-[6px] py-[2px] [box-decoration-break:clone]">Mangler: din vurdering af risiko.</span>{" "}
          Du afgør selv, om og hvad der skal stå.
        </p>
      </div>
    </section>
  );
}

/* 4. Samme stil i appen */
const appNotes = [
  "Første samtale. Mand, 34. Henvist af læge pga. depression. Sygemeldt 3 mdr fra job som projektleder.",
  "Beskriver nedsat energi, søvnproblemer, tab af lyst. Haft det sådan ca. 6 mdr. Udløst af samlivskonflikt og høj arbejdsbelastning.",
  "Ingen selvmordsrisiko, spurgt direkte.",
  "Tidligere set psykolog for 5 år siden, god oplevelse. Motiveret for forløb.",
  "Aftalte KAT-baseret tilgang, 10 sessioner som udgangspunkt. Næste tid om 1 uge.",
  "Informeret om journalføring og rammer.",
];
const appNotesLength = appNotes.join("\n").length;

export function HomeApp() {
  return (
    <section className="bg-grey-100 text-ink">
      <div className={`${WRAP} py-16 md:py-[88px] flex flex-col gap-8`}>
        <h2 className={`${H2} text-ink`}>Samme stil i appen.</h2>
        <div className="bg-white border border-ink" aria-hidden="true">
          <div className="min-h-[56px] border-b border-ink flex items-center justify-between px-5 md:px-7">
            <div className="font-grotesk font-extrabold text-[18px]">JournalKlar</div>
            <div className="flex gap-6 font-grotesk text-[15px] text-text-muted">
              <span className="hidden sm:inline">navn@eksempel.dk</span>
              <span className="text-ink font-medium">Log ud</span>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="p-5 md:p-7 md:border-r border-ink flex flex-col gap-5">
              <div className="flex flex-col gap-[10px]">
                <div className="font-grotesk text-[15px] font-medium">Sessiontype</div>
                <div className="flex flex-wrap gap-2">
                  <span className="px-[18px] py-[10px] border border-ink bg-ink text-white font-grotesk text-[16px]">Førstesamtale</span>
                  <span className="px-[18px] py-[10px] border border-ink font-grotesk text-[16px]">Opfølgende</span>
                  <span className="px-[18px] py-[10px] border border-ink font-grotesk text-[16px]">Afsluttende</span>
                </div>
              </div>
              <div className="flex flex-col gap-[10px]">
                <div className="font-grotesk text-[15px] font-medium">Dine noter</div>
                <div className={`border border-ink p-4 min-h-[300px] md:min-h-[360px] ${MONO} text-[13px] md:text-[14px] leading-[1.6] flex flex-col gap-[14px]`}>
                  {appNotes.map((n) => (
                    <div key={n}>{n}</div>
                  ))}
                </div>
                <div className={`flex justify-between ${MONO} text-[13px] text-text-muted`}>
                  <span>{appNotesLength} / 10.000 tegn</span>
                  <span className="text-ink">Dikter</span>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-6">
                <span className="inline-flex items-center min-h-[52px] px-8 bg-ink text-white font-grotesk text-[18px] font-medium rounded-[4px]">
                  Generér udkast
                </span>
                <span className="font-grotesk text-[16px] text-text-muted">Ryd alt</span>
              </div>
            </div>
            <div className="p-5 md:p-7 flex flex-col gap-3 border-t md:border-t-0 border-ink">
              <div className="font-grotesk text-[15px] font-medium">Journaludkast</div>
              <div className="font-ptserif text-[16px] leading-[1.55] flex flex-col gap-3">
                <div className="text-text-muted">[STAMDATA: udfyldes i journalsystem, navn, CPR, psykologens navn/titel/arbejdssted, dato]</div>
                <div className="text-text-muted">[DATO]. Første samtale.</div>
                <div>Klienten er en 34-årig mand henvist af egen læge med henblik på behandling af depression. Han er aktuelt sygemeldt fra sit job som projektleder, sygemeldingen har varet tre måneder.</div>
                <div>Klienten beskriver nedsat energi, søvnproblemer og tab af lyst. Symptomerne har været til stede i ca. seks måneder og beskrives som udløst af en samlivskonflikt og høj arbejdsbelastning.</div>
                <div>Ingen selvmordsrisiko, spurgt direkte.</div>
                <div>Klienten har tidligere haft et psykologforløb for ca. fem år siden og beskriver det som en god oplevelse. Han fremstår motiveret for det aktuelle forløb.</div>
                <div>Klienten er informeret om journalføring og rammerne for forløbet.</div>
                <Mangler>Bekræft om informeret samtykke til tavshedspligt og oplysningspligt indgik i informationen.</Mangler>
                <div>Der er aftalt en kognitiv adfærdsterapeutisk tilgang over ti sessioner som udgangspunkt. Næste session er aftalt om en uge.</div>
              </div>
            </div>
          </div>
        </div>
        <div className={`${MONO} text-[13px] text-text-muted`}>Fiktivt eksempel.</div>
      </div>
    </section>
  );
}

/* 5. Hvad er du usikker på? */
const questions = [
  {
    q: "Optager I sessionen?",
    a: "Nej. Du skriver eller dikterer selv dine noter bagefter. Diktering kører i browseren, men lyden kan behandles af Apple eller Google, afhængigt af din browser.",
  },
  { q: "Trænes AI'en på mine noter?", a: "Nej. Dine input bruges ikke til modeltræning." },
  { q: "Hvor bliver mine noter behandlet?", a: "Klientindhold behandles inden for EU. Resten står på siden om sikkerhed." },
  { q: "Er det en færdig journal?", a: "Nej. Det er et udkast, som du gennemgår og godkender." },
];

export function HomeQuestions() {
  return (
    <section id="usikker" className="bg-white text-ink">
      <div className={`${WRAP} ${SECTION_Y} flex flex-col gap-12`}>
        <h2 className={`${H2} text-ink`}>Hvad er du usikker på?</h2>
        <div className="flex flex-col">
          {questions.map((x, i) => (
            <div
              key={x.q}
              className={`flex flex-wrap gap-x-12 gap-y-2 py-6 border-t border-ink ${i === questions.length - 1 ? "border-b" : ""}`}
            >
              <div className="flex-[1_1_380px] font-grotesk text-[22px] md:text-[24px] leading-[1.3] font-medium">{x.q}</div>
              <div className="flex-[1_1_380px] font-ptserif text-[18px] md:text-[20px] leading-[1.55]">{x.a}</div>
            </div>
          ))}
        </div>
        <Link href="/sikkerhed" className={`self-start ${MONO} text-[15px] underline underline-offset-4`}>
          Den tekniske side, til dig der vil se det hele
        </Link>
      </div>
    </section>
  );
}

/* 6. Fire principper */
const principles = [
  { n: "#1", title: "Du skriver. Vi sætter op.", text: "Dine noter er altid udgangspunktet. JournalKlar sætter dem op mod bekendtgørelsens krav.", cls: "bg-mark text-ink" },
  { n: "#2", title: "Skønnet er dit.", text: "Hvad der er klinisk relevant, afgør du. Det, der mangler, bliver markeret.", cls: "bg-ink text-white" },
  { n: "#3", title: "Vi optager ikke sessionen.", text: "JournalKlar arbejder kun med det, du selv skriver eller dikterer bagefter.", cls: "bg-grey-200 text-ink" },
  { n: "#4", title: "Det er altid et udkast.", text: "Du gennemgår, retter og godkender. Ansvaret for journalen er dit.", cls: "bg-white text-ink border-2 border-ink" },
];

export function HomePrinciples() {
  return (
    <section className="bg-white text-ink">
      <div className={`${WRAP} pt-16 md:pt-24 pb-16 md:pb-24 flex flex-col gap-10`}>
        <div className="flex flex-col gap-5">
          <h2 className={H2_BIG}>Fire principper.</h2>
          <p className="m-0 max-w-[620px] font-ptserif text-[20px] md:text-[22px] leading-[1.55]">
            JournalKlar er lavet af en psykolog, til psykologer. Det her er det, vi holder fast i, når vi bygger det.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {principles.map((p) => (
            <div key={p.n} className={`${p.cls} min-h-[300px] md:min-h-[340px] box-border p-7 md:p-9 rounded-2xl flex flex-col justify-between gap-8`}>
              <div className={`${MONO} text-[16px] font-medium`}>{p.n}</div>
              <div className="flex flex-col gap-[14px]">
                <div className="font-grotesk font-extrabold text-[34px] md:text-[46px] leading-[1.05] tracking-[-0.03em]">{p.title}</div>
                <div className="font-ptserif text-[19px] md:text-[20px] leading-[1.5]">{p.text}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 7. Pris */
export function HomePris() {
  return (
    <section id="pris" className="bg-ink text-white">
      <div className={`${WRAP} pt-14 pb-12 flex flex-col gap-7`}>
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
          <h2 className="m-0 font-grotesk font-extrabold text-[clamp(40px,4.4vw,64px)] leading-none tracking-[-0.04em] text-white">Pris.</h2>
          <Link
            href="/tilmeld"
            data-track="cta-tilmeld"
            data-location="pris"
            className="inline-flex items-center min-h-[56px] px-8 rounded-[4px] bg-mark text-ink font-grotesk text-[20px] font-medium hover:brightness-95 transition"
          >
            Prøv gratis i 30 dage
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-2xl bg-mark text-ink px-7 py-6 flex flex-col gap-5">
            <div className={`${MONO} text-[15px] font-medium`}>De første 30 dage</div>
            <div className="font-grotesk font-extrabold text-[clamp(48px,5vw,72px)] leading-[0.95] tracking-[-0.045em]">Gratis</div>
          </div>
          <div className="rounded-2xl bg-white text-ink px-7 py-6 flex flex-col gap-5">
            <div className={`${MONO} text-[15px] font-medium`}>Herefter</div>
            <div className="flex flex-wrap items-baseline gap-x-[14px] gap-y-1">
              <span className="font-grotesk font-extrabold text-[clamp(48px,5vw,72px)] leading-[0.95] tracking-[-0.045em]">199 kr.</span>
              <span className={`${MONO} text-[15px]`}>ex. moms pr. måned</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
