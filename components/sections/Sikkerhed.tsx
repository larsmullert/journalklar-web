import SectionLabel from "@/components/ui/SectionLabel";

const linjer = [
  "Dine noter gemmes ikke som journalindhold hos os, når udkastet er lavet.",
  "Dine input bruges ikke til at træne modellen.",
  "Appen kører på en dansk server i Albertslund. AI-behandlingen sker via AWS inden for EU.",
  "En databehandleraftale er med fra dag ét.",
];

export default function Sikkerhed() {
  return (
    <section id="sikkerhed" className="bg-evergreen py-16 px-6 md:py-[120px] md:px-16">
      <div className="max-w-[1100px] mx-auto">
        <SectionLabel>Er det trygt?</SectionLabel>
        <h2 className="text-parchment">Det er bygget til at være det.</h2>

        <ul className="mt-10 max-w-[720px] list-none p-0 m-0 flex flex-col gap-4">
          {linjer.map((linje) => (
            <li
              key={linje}
              className="flex items-start gap-3 font-sans text-[16px] font-light text-parchment/90 leading-[1.7]"
            >
              <span className="mt-[13px] block w-[14px] h-px bg-parchment/50 flex-shrink-0" aria-hidden="true" />
              <span>{linje}</span>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
          <a
            href="/sikkerhed"
            className="font-sans text-[14px] font-normal text-parchment border-b border-parchment/30 pb-[2px] hover:border-parchment transition-colors"
          >
            Den tekniske gennemgang
          </a>
          <a
            href="/databehandleraftale"
            className="font-sans text-[14px] font-normal text-parchment border-b border-parchment/30 pb-[2px] hover:border-parchment transition-colors"
          >
            Databehandleraftalen
          </a>
        </div>
      </div>
    </section>
  );
}
