import SectionLabel from "@/components/ui/SectionLabel";

const trin = [
  {
    num: "01",
    title: "Skriv eller indtal",
    text: "Observationer, temaer, interventioner, aftaler. Som den psykolog du er, umiddelbart efter sessionen. Indtaling bruger din browsers egen tale-til-tekst.",
  },
  {
    num: "02",
    title: "JournalKlar sætter op",
    text: "Dine noter bliver til et udkast efter journalføringsbekendtgørelsen (BEK 1361/2025). Det er sat op til ikke at tilføje noget, du ikke selv har sagt, og til at markere det, der mangler. Du læser alligevel altid igennem.",
  },
  {
    num: "03",
    title: "Du godkender",
    text: "Du læser igennem, retter og overfører til dit eget journalsystem. Det er altid et udkast. Du afgør, hvad der bliver til journal.",
  },
];

export default function SaadanVirkerDet() {
  return (
    <section id="hvordan" className="py-16 px-6 md:py-[120px] md:px-16">
      <div className="max-w-[1100px] mx-auto">
        <SectionLabel>Sådan virker det</SectionLabel>
        <h2>Tre trin. Ingen oplæring</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 border border-sand mt-12">
          {trin.map(({ num, title, text }, i) => (
            <div
              key={num}
              className={`relative bg-white px-10 py-12 ${i < trin.length - 1 ? "border-b border-sand md:border-b-0 md:border-r md:border-r-sand" : ""}`}
            >
              {i < trin.length - 1 && (
                <span className="hidden md:block absolute top-[50px] -right-[14px] font-sans text-[16px] text-muted-light z-[1] select-none">→</span>
              )}
              <div className="font-serif text-[52px] font-light text-evergreen opacity-[0.18] leading-none mb-[22px]">
                {num}
              </div>
              <div className="font-sans text-[15px] font-normal text-evergreen mb-[10px]">
                {title}
              </div>
              <p className="font-sans text-[14px] font-light text-body leading-[1.7] mb-0">
                {text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
