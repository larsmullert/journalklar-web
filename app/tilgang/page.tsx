import Nav from "@/components/sections/Nav";
import Footer from "@/components/sections/Footer";
import {
  WRAP,
  SECTION_Y,
  MONO,
  H1,
  H2,
  H2_SMALL,
  LEAD,
  BODY,
  Columns,
  Row,
} from "@/components/pages/blocks";
import { RULED_STYLE, WithMargin, MarginNote, BigWord, BigBracket, Redline } from "@/components/pages/graphics";

export const metadata = {
  title: "AI og journalføring: psykologens ansvar",
  description:
    "Journalføring med AI kræver et fagligt fundament. JournalKlar arbejder post-session: dine egne noter, aldrig optagelse, altid et udkast klar til godkendelse.",
  alternates: {
    canonical: "https://www.journalklar.dk/tilgang",
  },
  openGraph: {
    title: "AI og journalføring: psykologens ansvar · JournalKlar",
    description:
      "Journalføring med AI kræver et fagligt fundament. JournalKlar arbejder post-session: dine egne noter, aldrig optagelse, altid et udkast klar til godkendelse.",
    url: "https://www.journalklar.dk/tilgang",
  },
};

// ─── Data ───────────────────────────────────────────────────────────────

const videreLinks = [
  {
    title: "Sådan virker det",
    text: "Se arbejdsgangen fra egne noter til journaludkast.",
    linkText: "Se arbejdsgangen",
    href: "/saadan-virker-journalklar",
  },
  {
    title: "Sikkerhed og data",
    text: "Læs hvordan JournalKlar behandler klientindhold, underleverandører og databehandleraftale.",
    linkText: "Læs om sikkerhed",
    href: "/sikkerhed",
  },
  {
    title: "Om JournalKlar",
    text: "Læs om Lars Mullert Pedersen, psykologen bag JournalKlar.",
    linkText: "Læs om JournalKlar",
    href: "/om",
  },
  {
    title: "Journalføring som faglig efterbehandling",
    text: "Om § 13, klinisk selektion og hvad det indebærer at journalføringen starter med psykologens egne noter.",
    linkText: "Læs artikel",
    href: "/blog/journalfoering-faglig-efterbehandling",
  },
];

// ─── Page ────────────────────────────────────────────────────────────────

export default function TilgangPage() {
  return (
    <>
      <Nav />
      <main>
        {/* 1. Åbning */}
        <section className="bg-white">
          <div className={`${WRAP} pt-14 pb-16 md:pt-20 md:pb-[88px] flex flex-col gap-9`}>
            <h1 className={`${H1} max-w-[1040px]`}>
              AI må gerne hjælpe med journalføring, men ikke alt bør automatiseres.
            </h1>
            <WithMargin note={<MarginNote>første selektion: min<br />opsætning: deres</MarginNote>}>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-[1.2fr_1fr] md:gap-16 max-w-[1040px]">
              <p className={LEAD}>
                JournalKlar er bygget ud fra et enkelt fagligt standpunkt: AI kan godt hjælpe psykologer med struktur,
                overblik og formulering, men den første faglige selektion skal blive hos psykologen.
              </p>
              <p className={BODY}>
                Derfor optager JournalKlar ikke sessionen. Værktøjet transskriberer ikke samtalen. Det starter med dine
                egne noter efter sessionen.
              </p>
            </div>
            </WithMargin>
          </div>
        </section>

        {/* 2. To AI-veje */}
        <section className="relative overflow-hidden bg-ink text-white">
          <BigBracket className="text-[#1c1c1c] h-[120%] -top-[10%] right-[-2%] md:right-[4%]" />
          <div className={`relative ${WRAP} ${SECTION_Y} flex flex-col gap-10`}>
            <h2 className={`${H2} text-white max-w-[980px]`}>
              Der findes mere end én måde at bruge AI i journalføring.
            </h2>
            <Columns>
              <div className="flex flex-col gap-5">
                <p className={BODY}>
                  Mange AI-værktøjer til sundhedsfaglig dokumentation starter med at optage eller transskribere
                  samtalen. Psykologen får derefter et færdigt forslag, som kan redigeres bagefter.
                </p>
                <p className={BODY}>Det er en effektiv arbejdsgang, og vi forstår godt, hvorfor den er tiltrækkende.</p>
                <p className={BODY}>
                  Når næste klient venter, og journalen kan være klar på få minutter, er det svært ikke at se værdien.
                </p>
                <p className={BODY}>JournalKlar bygger bare på en anden præmis.</p>
              </div>
              <div className="flex flex-col gap-5">
                <p className={BODY}>
                  I psykologisk praksis handler journalføring ikke kun om at fastholde, hvad der blev sagt. Det handler
                  også om at vurdere, hvad der var fagligt relevant. Hvad der skal med. Hvad der skal udelades. Hvad der
                  skal formuleres nøgternt, præcist og forsvarligt.
                </p>
                <p className={`${MONO} text-[15px] leading-[1.6] text-text-soft border-t border-rule-dark pt-4`}>
                  JournalKlar er bygget til at bruge AI på en måde, hvor psykologens faglige skøn bliver ved med
                  at komme først.
                </p>
              </div>
            </Columns>
            <p className="m-0 max-w-[900px] font-grotesk font-extrabold text-[clamp(28px,3.6vw,48px)] leading-[1.1] tracking-[-0.035em]">
              Den vurdering bør ikke starte i en transskription. Den bør starte hos psykologen.
            </p>
          </div>
        </section>

        {/* 3. Faglig efterbehandling */}
        <section className="bg-grey-200" style={RULED_STYLE}>
          <div className={`${WRAP} ${SECTION_Y} flex flex-col gap-10`}>
            <BigWord>Du.</BigWord>
            <h2 className={`${H2} text-ink max-w-[1000px]`}>
              Det vigtigste arbejde sker ikke nødvendigvis i selve formuleringen. Det sker i udvælgelsen.
            </h2>
            <WithMargin note={<MarginNote>pause · affekt · undgåelse · timing<br /><br />hvad skal med?<br />hvad skal ikke?</MarginNote>}>
            <Columns>
              <p className={BODY}>
                Efter en session ved psykologen mere, end der kan stå i journalen. Der har været ord, pauser, skift i
                kontakt, affekt, undgåelser, timing, kropslig uro, tilbageholdenhed, fremskridt, gentagelser og små
                forskydninger, som først får betydning, når de holdes op imod forløbet som helhed.
              </p>
              <p className={BODY}>
                Ikke alt skal journalføres. Noget er klinisk centralt. Noget er kontekst. Noget er vigtigt i relationen,
                men ikke nødvendigvis relevant i journalen. Noget skal formuleres varsomt. Noget skal udelades.
              </p>
            </Columns>
            </WithMargin>
            <p className="m-0 max-w-[900px] font-grotesk font-extrabold text-[clamp(26px,3.2vw,44px)] leading-[1.12] tracking-[-0.035em]">
              Det er dig, der destillerer, vælger og foretager den første faglige bearbejdning.
            </p>
            <Columns>
              <p className={BODY}>
                JournalKlar hjælper først bagefter. Når du har skrevet eller indtalt dine egne noter, kan systemet
                hjælpe med at strukturere dem til et journaludkast.
              </p>
              <div className="flex flex-col gap-5">
                <p className={BODY}>Det er ikke fordi AI ikke kan formulere. Det kan den godt.</p>
                <p className={BODY}>Spørgsmålet er, hvem der skal vælge, hvad der er værd at formulere.</p>
              </div>
            </Columns>
          </div>
        </section>

        {/* 4. Ingen optagelse */}
        <section className="bg-white">
          <div className={`${WRAP} ${SECTION_Y} flex flex-col gap-10`}>
            <h2 className={`${H2} text-ink max-w-[900px]`}>Vi har ikke bygget JournalKlar til at lytte med.</h2>
            <WithMargin note={<MarginNote>intet lydspor<br />kun mine egne ord, bagefter</MarginNote>}>
            <Columns>
              <div className="flex flex-col gap-5">
                <p className={BODY}>
                  JournalKlar optager ikke sessionen, og det er et bevidst valg.
                </p>
                <p className={BODY}>
                  Den psykologiske samtale er et fortroligt rum. Ikke bare fordi der bliver sagt følsomme ting, men
                  fordi rummet i sig selv er en del af arbejdet.
                </p>
                <p className={BODY}>
                  Når et system optager hele samtalen, bliver alt potentielt til data: det relevante, det irrelevante,
                  det foreløbige, det sårbare, det misforståelige og det, som aldrig skulle have været journalført.
                </p>
                <p className={BODY}>JournalKlar arbejder med mindre.</p>
              </div>
              <div className="flex flex-col gap-5">
                <p className={BODY}>
                  Det arbejder kun med det, psykologen selv vælger at skrive eller indtale efter sessionen.
                </p>
                <p className={BODY}>
                  Diktering sker, efter sessionen er slut. Det er psykologens egne ord, ikke det fortrolige rum.
                </p>
                <p className={BODY}>
                  Det betyder, at den første afgrænsning sker før AI-behandlingen, ikke bagefter.
                </p>
                <p className={BODY}>
                  Det samme gælder for klientoplysninger generelt: JournalKlar behandler dem i det tidsrum det tager at
                  generere udkastet. Ikke længere.
                </p>
              </div>
            </Columns>
            </WithMargin>
          </div>
        </section>

        {/* 5. Sådan er JournalKlar instrueret */}
        <section className="bg-grey-200" style={RULED_STYLE}>
          <div className={`${WRAP} ${SECTION_Y} flex flex-col gap-10`}>
            <BigWord>Vi.</BigWord>
            <h2 className={`${H2} text-ink max-w-[900px]`}>Sådan er JournalKlar instrueret.</h2>
            <p className={`${LEAD} max-w-[820px]`}>
              Når du sender dine noter til JournalKlar, modtager systemet ikke bare dine noter. Det modtager også præcise
              faglige instruktioner der beskriver hvad JournalKlar skal gøre, hvad det ikke må gøre og hvilke principper
              der styrer outputtet.
            </p>
            <div className="flex flex-col">
              <Row title="Kollegatesten">
                JournalKlar skriver efter ét spørgsmål: hvad ville en kollega have brug for at vide, hvis de skulle
                overtage behandlingen af denne klient i morgen? Hverken mere eller mindre.
              </Row>
              <Row title="Klientgenkendelighed">
                Har du skrevet klientens egne ord og udtryk, bevares de. JournalKlar oversætter dem ikke til klinisk sprog.
              </Row>
              <Row title="Bøjning: ikke oversættelse">
                JournalKlar må gerne bøje dine ord fra talesprog til skriftsprog. Det må ikke oversætte din kliniske
                vurdering til noget andet.
              </Row>
              <Row title="Markering af mangler">
                <p className="m-0 mb-4">
                  Nogle oplysninger er juridisk nødvendige. Informeret samtykke. Grundlag for videregivelse. Stamdata.
                  Mangler de, markerer JournalKlar det tydeligt med [MANGLER]: det kræver din aktive stillingtagen.
                </p>
                <p className="m-0">
                  Andre oplysninger indgår typisk i en session, men fraværet kan være et bevidst fagligt valg. En faglig
                  vurdering. En behandlingsplan-status. Her skriver JournalKlar [IKKE I DINE NOTER]: ikke som en fejl,
                  men som en påmindelse. Du afgør om det skal med.
                </p>
              </Row>
              <div className="border-t-2 border-ink" />
            </div>
          </div>
        </section>

        {/* 6. Standpunktet */}
        <section className="relative overflow-hidden bg-ink text-white">
          <BigBracket side="close" className="text-[#1c1c1c] h-[120%] -top-[10%] left-[-2%] md:left-[4%]" />
          <div className={`relative ${WRAP} ${SECTION_Y} flex flex-col gap-10`}>
            <h2 className={`${H2} text-white max-w-[980px]`}>
              Vi vil gerne bruge AI. Bare ikke ukritisk.
            </h2>
            <Columns>
              <div className="flex flex-col gap-5">
                <p className={BODY}>JournalKlar er bygget, fordi AI kan gøre noget reelt nyttigt for psykologer.</p>
                <p className={BODY}>
                  Det kan spare tid. Det kan skabe struktur. Det kan mindske friktion i en dokumentationsopgave, som
                  mange oplever som tung, gentagende og svær at få gjort ordentligt i en travl hverdag.
                </p>
                <p className={`${BODY} font-bold`}>Men effektivitet er ikke et neutralt mål.</p>
                <p className={BODY}>
                  Når et værktøj gør det meget let at sige &quot;godt nok&quot;, skal vi være særligt opmærksomme på,
                  hvilke dele af arbejdet der bliver lettere at springe over.
                </p>
              </div>
              <div className="flex flex-col gap-5">
                <p className={BODY}>
                  I journalføring er den faglige efterbehandling ikke en luksus. Den er en del af arbejdet.
                </p>
                <p className={BODY}>
                  Derfor har vi bygget JournalKlar sådan, at AI først kommer ind efter psykologens egen selektion.
                </p>
                <p className={BODY}>
                  Ikke for at gøre journalføring automatisk. <strong>Men for at gøre det lettere at gøre ordentligt.</strong>
                </p>
              </div>
            </Columns>
            <p className="m-0 max-w-[900px] font-grotesk font-extrabold text-[clamp(26px,3.2vw,44px)] leading-[1.12] tracking-[-0.035em]">
              Det, JournalKlar leverer, er altid et udkast. Vurderingen og beslutningen er din.
            </p>
          </div>
        </section>

        {/* 7. Arbejdsdelingen */}
        <section className="bg-mark text-ink">
          <div className={`${WRAP} py-16 md:py-20 flex flex-col gap-8 md:flex-row md:items-end md:gap-16`}>
            <div className="md:flex-[1.3_1_560px] flex flex-col gap-5">
              <div className="font-grotesk font-extrabold text-[clamp(44px,5.4vw,76px)] leading-[0.98] tracking-[-0.045em]">
                Du vurderer.
                <br />
                Vi sætter op.
              </div>
            </div>
            <div className="md:flex-[1_1_380px] flex flex-col gap-4">
              <p className={BODY}>Psykologens faglige skøn kommer først. Opsætningen kommer bagefter.</p>
              <p className={BODY}>
                Det er arbejdsdelingen mellem en psykolog og en dygtig sekretær. Sekretæren vælger ikke for dig. Formulerer
                den noget, du ikke selv har skrevet, bliver det markeret, så du kan tjekke det. Sekretæren tager det, du har vurderet, og sætter det rigtigt op. Den
                faglige selektion bliver hos dig. Opsætningen bliver vores.
              </p>
              <div className="bg-white border-2 border-ink px-5 py-4 mt-2">
                <p className="m-0 font-ptserif text-[18px] leading-[1.6]">
                  <Redline before="Klienten er " del="meget motiveret" ins="motiveret" after=" for forløbet." />
                </p>
                <p className="m-0 mt-2 font-plexmono text-[13px] text-text-muted">du retter, før du godkender</p>
              </div>
            </div>
          </div>
        </section>

        {/* 8. Videre læsning */}
        <section className="bg-white">
          <div className={`${WRAP} py-16 md:py-20 flex flex-col gap-7`}>
            <h2 className={H2_SMALL}>Undersøg selv, hvordan JournalKlar er bygget.</h2>
            <div className="flex flex-col">
              {videreLinks.map(({ title, text, linkText, href }) => (
                <Row key={title} title={title} href={href} linkText={linkText}>
                  {text}
                </Row>
              ))}
              <div className="border-t-2 border-ink" />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
