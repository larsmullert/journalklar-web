import SectionLabel from "@/components/ui/SectionLabel";

export default function HvorforIkke() {
  return (
    <section className="bg-sand py-16 px-6 md:py-[120px] md:px-16">
      <div className="max-w-[720px] mx-auto">
        <SectionLabel>Hvorfor ikke bare transskribere</SectionLabel>
        <h2>Tidsbesparelsen er reel. Prisen er din efterbehandling.</h2>
        <p className="font-sans text-[16px] font-light text-body leading-[1.85] mb-5">
          AI-transskription sparer tid, og det er forståeligt, at den er attraktiv. Men værktøjer, der optager og transskriberer sessionen og selv laver udkastet, flytter det faglige valg fra dig til maskinen: hvad var vigtigt, og hvad skal med.
        </p>
        <p className="font-sans text-[16px] font-light text-body leading-[1.85] mb-5">
          Vi mener, at efterbehandlingen med dine egne ord er en del af fagligheden. Renskrivningen er ikke. Den må gerne udliciteres.
        </p>
        <p className="font-sans text-[16px] font-light text-body leading-[1.85] mb-0">
          Tænk på JournalKlar som en dygtig sekretær: du leverer den faglige vurdering, og JournalKlar sætter den op, så en kollega kan læse den, og så du selv kan om et halvt år.
        </p>
      </div>
    </section>
  );
}
