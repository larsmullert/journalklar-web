import Link from "next/link";
import Mangler from "@/components/Mangler";
import AppExample from "@/components/home/AppExample";

const H2 = "m-0 font-grotesk font-extrabold text-[clamp(30px,9.6vw,36px)] md:text-[clamp(36px,4.4vw,64px)] leading-[1.05] tracking-[-0.03em]";
const H2_BIG = "m-0 text-ink font-grotesk font-extrabold text-[clamp(48px,6.1vw,88px)] leading-none tracking-[-0.04em]";
const WRAP = "max-w-[1120px] mx-auto px-6 md:px-10";
const SECTION_Y = "py-16 md:py-[104px]";
const BODY = "m-0 font-ptserif text-[19px] md:text-[21px] leading-[1.6]";
const MONO = "font-plexmono";

/* Øjeblikket efter sessionen. De syv linjer er noterne i heroens eksempel. */
export function HomeMoment() {
  return (
    <section className="bg-white text-ink">
      <div className={`${WRAP} ${SECTION_Y}`}>
        <p className="m-0 max-w-[900px] font-ptserif text-[26px] md:text-[40px] leading-[1.35]">
          Klienten er gået. Den næste kommer om ti minutter. Du har syv linjer på en blok, og resten har du stadig i
          hovedet.
        </p>
        <p className="m-0 mt-6 md:mt-8 font-grotesk font-extrabold text-[22px] md:text-[30px] leading-[1.2] tracking-[-0.02em]">
          Det er her, JournalKlar begynder.
        </p>
      </div>
    </section>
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
        </div>
      </div>
    </section>
  );
}

/* 3. Tre skridt */
const steps = [
  { title: "Du skriver eller dikterer dine noter.", note: "stikord eller hvordan du plejer" },
  { title: "JournalKlar sætter dem op som journaludkast.", note: "sat op efter bekendtgørelsen" },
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
              <div className="flex-[1_1_560px] font-grotesk text-[24px] md:text-[30px] leading-[1.25] font-medium">{s.title}</div>
              <div className={`flex-[0_1_260px] ${MONO} text-[14px] text-text-muted`}>{s.note}</div>
            </div>
          ))}
        </div>
        <p className={`${BODY} max-w-[620px]`}>
          <span className="block">Det, der mangler i dine noter, markeres i udkastet, som her:</span>
          <span className="block my-2"><Mangler>samtykke til behandling samt information om oplysningspligt</Mangler></span>
          <span className="block">Du afgør selv, om og hvad der skal stå.</span>
        </p>
      </div>
    </section>
  );
}

/* 4. Samme stil i appen */

export function HomeApp() {
  return (
    <section className="bg-grey-100 text-ink">
      <div className={`${WRAP} ${SECTION_Y} flex flex-col gap-8`}>
        <h2 className={`${H2} text-ink`}>Samme stil i appen.</h2>
        <AppExample />
        <div className={`${MONO} text-[13px] text-text-muted`}>Fiktive eksempler. Vælg en sessionstype for at se et andet eksempel.</div>
      </div>
    </section>
  );
}

/* 5. Hvad er du usikker på? */
const questions = [
  {
    q: "Optager I sessionen?",
    a: "Nej. Du skriver eller dikterer selv dine noter bagefter. Diktering kører i browseren, men hvordan lyden præcis behandles, afhænger af din browser.",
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
        <div className="flex flex-wrap gap-x-10 gap-y-3">
          <Link href="/faq" className={`${MONO} text-[15px] underline underline-offset-4`}>
            Flere spørgsmål og svar
          </Link>
          <Link href="/sikkerhed" className={`${MONO} text-[15px] underline underline-offset-4`}>
            Den tekniske side, til dig der vil se det hele
          </Link>
        </div>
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
      <div className={`${WRAP} ${SECTION_Y} flex flex-col gap-10 border-t border-ink`}>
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
        <div className={`${MONO} text-[14px] text-text-soft`}>
          ingen binding · intet betalingskort ved opstart · databehandleraftale inkluderet
        </div>
      </div>
    </section>
  );
}
