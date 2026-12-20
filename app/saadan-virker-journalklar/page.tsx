import Nav from "@/components/sections/Nav";
import Footer from "@/components/sections/Footer";
import Link from "next/link";
import {
  WRAP,
  SECTION_Y,
  MONO,
  H1,
  H2,
  H2_SMALL,
  LEAD,
  BODY,
  Marker,
  NumberCard,
  Row,
} from "@/components/pages/blocks";

export const metadata = {
  title: "Journaludkast fra egne noter: sådan virker det",
  description:
    "Fra egne noter til journaludkast i tre trin, uden oplæring. JournalKlar strukturerer dine noter efter kravene i BEK 1361. Altid et udkast til gennemsyn.",
  alternates: {
    canonical: "https://www.journalklar.dk/saadan-virker-journalklar",
  },
  openGraph: {
    title: "Journaludkast fra egne noter: sådan virker det · JournalKlar",
    description:
      "Fra egne noter til journaludkast i tre trin, uden oplæring. JournalKlar strukturerer dine noter efter kravene i BEK 1361. Altid et udkast til gennemsyn.",
    url: "https://www.journalklar.dk/saadan-virker-journalklar",
  },
};


const FRAME = "bg-white border-2 border-ink";
const FRAME_LABEL = `${MONO} text-[13px] text-text-muted mb-6 flex items-center gap-3`;
const TEXT_SM = "font-ptserif text-[16px] leading-[1.65]";

function AppTopBar() {
  return (
    <div className={`${MONO} bg-grey-200 border-b-2 border-ink px-4 py-[10px] text-[12px] text-text-muted`}>
      JournalKlar · Eksempelsession · Første samtale
    </div>
  );
}

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className={`${MONO} bg-mark text-ink text-[11px] px-2 py-[2px]`}>{children}</span>
  );
}

function MangleBadge() {
  return (
    <div className="bg-mark text-ink px-[18px] py-[14px] my-[18px]">
      <div className={`${MONO} text-[12px] mb-[5px]`}>Mangler: kræver stillingtagen</div>
      <div className="font-ptserif text-[15px] leading-[1.5]">
        Bekræft om informeret samtykke til tavshedspligt og oplysningspligt indgik i informationen.
      </div>
    </div>
  );
}

function RaaNoter() {
  return (
    <div className={`${TEXT_SM} flex flex-col gap-3`}>
      <p className="m-0">Første samtale. Mand, 34. Henvist af læge pga. depression. Sygemeldt 3 mdr fra job som projektleder.</p>
      <p className="m-0">Beskriver nedsat energi, søvnproblemer, tab af lyst. Haft det sådan ca 6 mdr. Udløst af samlivskonflikt og høj arbejdsbelastning.</p>
      <p className="m-0">Ingen selvmordsrisiko, spurgt direkte.</p>
      <p className="m-0">Tidligere set psykolog for 5 år siden, god oplevelse. Motiveret for forløb.</p>
      <p className="m-0">Aftalte KAT-baseret tilgang, 10 sessioner som udgangspunkt. Næste tid om 1 uge.</p>
      <p className="m-0">Informeret om journalføring og rammer.</p>
    </div>
  );
}

function JournalUdkast() {
  return (
    <>
      <div className={`${TEXT_SM} flex flex-col gap-[14px]`}>
        <p className="m-0 text-text-muted">[STAMDATA: Udfyldes i journalsystem, navn, CPR, psykologens navn/titel/arbejdssted, dato]</p>
        <p className="m-0">[DATO]. Første samtale.</p>
        <p className="m-0">
          Klienten er en 34-årig mand henvist af egen læge med henblik på
          behandling af depression. Han er aktuelt sygemeldt fra sit job som
          projektleder, sygemeldingen har varet tre måneder.
        </p>
        <p className="m-0">
          Klienten beskriver nedsat energi, søvnproblemer og tab af lyst.
          Symptomerne har været til stede i ca. seks måneder og beskrives som
          udløst af en samlivskonflikt og høj arbejdsbelastning.
        </p>
        <p className="m-0">Ingen selvmordsrisiko, spurgt direkte.</p>
        <p className="m-0">
          Klienten har tidligere haft et psykologforløb for ca. fem år siden og
          beskriver det som en god oplevelse. Han fremstår motiveret for det
          aktuelle forløb.
        </p>
        <p className="m-0">Klienten er informeret om journalføring og rammerne for forløbet.</p>
      </div>
      <MangleBadge />
      <div className={TEXT_SM}>
        <p className="m-0">
          Der er aftalt en kognitiv adfærdsterapeutisk tilgang over ti sessioner
          som udgangspunkt. Næste session er aftalt om en uge.
        </p>
      </div>
    </>
  );
}

function StepLabel({ children }: { children: React.ReactNode }) {
  return <div className={`${MONO} text-[14px] text-text-muted mb-4`}>{children}</div>;
}

const H3 = "m-0 text-ink font-grotesk font-extrabold text-[clamp(26px,2.8vw,38px)] leading-[1.1] tracking-[-0.035em]";

// ─── Page ────────────────────────────────────────────────────────────────

export default function SaadanVirkerDetPage() {
  return (
    <>
      <Nav />
      <main>
        {/* Åbning */}
        <section className="bg-white">
          <div className={`${WRAP} pt-14 pb-16 md:pt-20 md:pb-[88px] flex flex-col gap-10 md:flex-row md:gap-16 md:items-stretch`}>
            <div className="md:flex-[1.5_1_0] flex flex-col gap-9">
              <div className={`${MONO} text-[14px] text-text-muted`}>Sådan virker det</div>
              <h1 className={H1}>
                Fra dine noter til et journaludkast. <Marker>På få minutter.</Marker>
              </h1>
              <p className={LEAD}>JournalKlar er bygget til at passe ind i det du allerede gør efter en session. Du skriver dine noter. JournalKlar strukturerer dem. Du godkender udkastet og overfører til dit journalsystem.</p>
            </div>
            <div className="md:flex-[1_1_0] bg-ink text-white rounded-2xl p-7 md:p-8 flex flex-col gap-6">
              <div className={`${MONO} text-[14px] text-text-soft`}>I praksis</div>
              <ul className="m-0 p-0 list-none flex flex-col gap-4">
                {[
                  "Journaludkast umiddelbart efter sessionen","Skriv eller tal som psykolog, ikke som sekretær","Struktureret efter journalføringsbekendtgørelsen","Manglende oplysninger markeret automatisk","Du kopierer til dit eget journalsystem","Intet klientindhold gemmes",
                ].map((item) => (
                  <li key={item} className="flex gap-3 font-ptserif text-[18px] leading-[1.45]">
                    <span aria-hidden="true">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Arbejdsgangen */}
        <section className="bg-grey-200">
          <div className={`${WRAP} py-14 md:py-[72px] flex flex-col gap-5`}>
            <h2 className={`${H2} text-ink`}>Tre trin. <Marker>Ingen oplæring.</Marker></h2>
            <p className={LEAD}>Det tager to minutter at lære. Derefter er det bare en del af din arbejdsdag.</p>
          </div>
        </section>

        {/* Trin 1 */}
        <section className="bg-white">
          <div className={`${WRAP} ${SECTION_Y} grid grid-cols-1 gap-10 md:grid-cols-[2fr_3fr] md:gap-14 items-start`}>
            <div className="flex flex-col gap-5">
              <StepLabel>Du skriver</StepLabel>
              <h3 className={H3}>Du skriver dine noter som du plejer.</h3>
              <p className={BODY}>Umiddelbart efter sessionen skriver eller indtaler du det du som psykolog vurderer er vigtigt: observationer, temaer, intervention, aftaler, plan. Skriv som psykolog, ikke som sekretær. Du skal ikke være din egen sekretær, det er JournalKlars arbejde. Det er dine faglige noter, ikke en færdig journal.</p>
              <p className={BODY}>Diktering er ikke det samme som at optage sessionen. Når du dikterer, taler du dine egne noter ind efter sessionen er slut. Ingen optager samtalen. Ingen lytter med.</p>
            </div>
            <div className={FRAME}>
              <AppTopBar />
              <div className="px-6 py-8 md:px-8 md:py-9">
                <div className={FRAME_LABEL}>Rånoter efter sessionen</div>
                <RaaNoter />
              </div>
            </div>
          </div>
        </section>

        {/* Trin 2 */}
        <section className="bg-grey-100">
          <div className={`${WRAP} ${SECTION_Y} grid grid-cols-1 gap-10 md:grid-cols-[2fr_3fr] md:gap-14 items-start`}>
            <div className="flex flex-col gap-5">
              <StepLabel>JournalKlar strukturerer</StepLabel>
              <h3 className={H3}>JournalKlar omsætter dine noter til et struktureret journaludkast.</h3>
              <p className={BODY}>Dine noter omsættes til et journaludkast baseret på journalføringsbekendtgørelsens krav. Manglende oplysninger markeres tydeligt, så du aktivt tager stilling.</p>
              <p className={BODY}>Inden du ser udkastet, kører JournalKlar et ekstra sikkerhedstrin. Noget vi har døbt et &lsquo;hallucinationstjek&rsquo;. Det markerer formuleringer der ikke tydeligt kan spores til dine rånoter. Det sker lynhurtigt, så det er ikke noget du lægger mærke til.</p>
            </div>
            <div className={FRAME}>
              <AppTopBar />
              <div className="px-6 py-8 md:px-8 md:py-9">
                <div className={FRAME_LABEL}>
                  Journaludkast <Badge>Til godkendelse</Badge>
                </div>
                <JournalUdkast />
              </div>
            </div>
          </div>
        </section>

        {/* Trin 3 */}
        <section className="bg-white">
          <div className={`${WRAP} ${SECTION_Y} flex flex-col gap-10`}>
            <div className="max-w-[760px] flex flex-col gap-5">
              <StepLabel>Du godkender</StepLabel>
              <h3 className={H3}>Du læser igennem, retter og overfører til dit journalsystem.</h3>
              <p className={BODY}>Udkastet er altid et udgangspunkt, aldrig en færdig journal. Du afgør hvad der bliver til journal. Når du er tilfreds, kopierer du udkastet over i dit eget journalsystem.</p>
              <p className={BODY}>JournalKlar gemmer ikke udkastet efter du har lukket siden.</p>
            </div>
            <div className={FRAME}>
              <AppTopBar />
              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="hidden md:block px-8 py-9 border-r-2 border-ink">
                  <div className={FRAME_LABEL}>Rånoter efter sessionen</div>
                  <RaaNoter />
                </div>
                <div className="px-6 py-8 md:px-8 md:py-9">
                  <div className={FRAME_LABEL}>
                    Journaludkast <Badge>Til godkendelse</Badge>
                  </div>
                  <JournalUdkast />
                </div>
              </div>
            </div>
            <p className={`${MONO} m-0 text-[13px] text-text-muted`}>Eksemplet er anonymiseret og konstrueret. JournalKlar skriver ikke journalen for dig: det laver et udkast, som du vurderer, redigerer og godkender.</p>
          </div>
        </section>

        {/* Et muligt workflow */}
        <section className="bg-grey-200">
          <div className={`${WRAP} ${SECTION_Y} flex flex-col gap-10`}>
            <h2 className={`${H2_SMALL} text-ink`}>En dag med fire til seks sessioner.</h2>
            <p className={`${LEAD} max-w-[820px]`}>Psykologers journalføringsflow er meget forskelligt. Her er ét forslag til hvordan JournalKlar kan passe ind i en travl dag, ikke som en anbefaling, men som et konkret eksempel på hvad der kan fungere.</p>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              <NumberCard n="1" tone="mark">
                <h3 className="m-0 text-inherit font-grotesk font-extrabold text-[22px] leading-[1.2] tracking-[-0.02em] mb-3">Umiddelbart efter hver session (2–3 min)</h3>
                <p className="m-0 font-ptserif font-normal text-[16px] leading-[1.6] tracking-normal">Du har måske 10–15 minutter inden næste klient. Du åbner JournalKlar, skriver eller indtaler dine noter fra sessionen mens de stadig er friske, og genererer et udkast. Det gemmes ikke i JournalKlar, men du kan kopiere det direkte over i dit journalsystem som en kladde.</p>
              </NumberCard>
              <NumberCard n="2" tone="ink">
                <h3 className="m-0 text-inherit font-grotesk font-extrabold text-[22px] leading-[1.2] tracking-[-0.02em] mb-3">Sidst på dagen (15–20 min)</h3>
                <p className="m-0 font-ptserif font-normal text-[16px] leading-[1.6] tracking-normal">Når alle sessioner er færdige, har du allerede et udkast til hver journal liggende i dit journalsystem. I stedet for at skulle huske og rekonstruere seks sessioner fra bunden, gennemgår du, justerer og godkender dem én ad gangen. Det der mangler er allerede markeret.</p>
              </NumberCard>
              <NumberCard n="3" tone="outline">
                <h3 className="m-0 text-inherit font-grotesk font-extrabold text-[22px] leading-[1.2] tracking-[-0.02em] mb-3">Resultatet</h3>
                <p className="m-0 font-ptserif font-normal text-[16px] leading-[1.6] tracking-normal">To minutter pr. session umiddelbart efter. Én samlet gennemgang sidst på dagen. Journalerne skrives på den dag sessionen fandt sted, hvilket er i overensstemmelse med Dansk Psykologforenings anbefalinger om løbende journalføring.</p>
              </NumberCard>
            </div>
          </div>
        </section>

        {/* Vigtigt at vide */}
        <section className="bg-ink text-white">
          <div className={`${WRAP} ${SECTION_Y} flex flex-col gap-8`}>
            <div className={`${MONO} text-[14px] text-text-soft`}>Vigtigt at vide</div>
            <h2 className={`${H2} text-white max-w-[1000px]`}>
              <Marker dark>JournalKlar skriver ikke journalen for dig.</Marker>
            </h2>
            <div className="max-w-[760px] flex flex-col gap-5">
              <p className={BODY}>Outputtet hedder altid &lsquo;udkast&rsquo;. JournalKlar strukturerer det du selv har skrevet, det erstatter ikke din faglige vurdering, dit kliniske blik eller dit ansvar for den endelige journal.</p>
              <p className={BODY}>Det er en bevidst afgrænsning. Ikke en begrænsning.</p>
            </div>
          </div>
        </section>

        {/* Under motorhjelmen */}
        <section className="bg-white">
          <div className={`${WRAP} ${SECTION_Y} flex flex-col gap-10`}>
            <h2 className={`${H2_SMALL} text-ink`}>Hvad sker der præcist?</h2>
            <div className="flex flex-col">
              <Row title="1. Du skriver">Dine noter sendes krypteret til JournalKlars server i Albertslund.</Row>
              <Row title="2. AI strukturerer">En AI-model omsætter dine noter til et journaludkast. Inputtet bruges kun til at generere, ikke til modeltræning. JournalKlars bearbejdning tager typisk 10–15 sekunder.</Row>
              <div className="border-t-2 border-ink py-8 flex flex-col gap-4 max-w-[900px]">
                <div className={`${MONO} text-[14px] text-text-muted`}>Kollegatesten</div>
                <p className="m-0 font-grotesk font-extrabold text-[clamp(22px,2.4vw,32px)] leading-[1.2] tracking-[-0.03em]">
                  <Marker>&ldquo;Hvad ville en kollega have brug for at vide, hvis de skulle overtage behandlingen af denne klient i morgen? Hverken mere eller mindre.&rdquo;</Marker>
                </p>
                <p className="m-0 font-ptserif text-[18px] leading-[1.55] font-bold">Det er det spørgsmål der styrer hvad JournalKlar skriver, og ikke skriver.</p>
                <p className={BODY}>Dine egne noter er skrevet til dig. Korte, præcise, i din egen forkortelse, og de virker, fordi du selv var i rummet. En journal har en anden opgave. Den skal kunne læses af en, der ikke var der: en kollega, der overtager, dig selv om seks måneder, klienten, der beder om indsigt. JournalKlar laver det skift for dig, fra noter skrevet til dig selv, til en journal, andre kan følge. Ikke ved at tilføje noget. Ved at sætte det, du allerede har skrevet, op, så det kan læses.</p>
              </div>
              <Row title="3. Hallucinationstjek">Et ekstra trin markerer formuleringer der ikke kan spores til dine noter.</Row>
              <Row title="4. Intet gemmes" href="/sikkerhed" linkText="Læs den fulde tekniske gennemgang">Klientindholdet fjernes fra serveren umiddelbart efter du modtager udkastet.</Row>
              <div className="border-t-2 border-ink" />
            </div>
          </div>
        </section>

        {/* Afslutning */}
        <section className="bg-mark text-ink">
          <div className={`${WRAP} py-16 md:py-20 flex flex-col gap-8`}>
            <h2 className={`${H2} text-ink`}>Prøv det i 30 dage.</h2>
            <p className={`${LEAD} max-w-[620px]`}>Det tager to minutter at komme i gang. Ingen binding. Ingen betalingskort ved opstart.</p>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
              <Link
                href="/#pris"
                className="inline-flex items-center min-h-[56px] px-8 rounded bg-ink text-white font-grotesk font-medium text-[18px] no-underline"
              >
                Prøv gratis i 30 dage
              </Link>
              <Link href="/sikkerhed" className={`${MONO} text-[15px] text-ink underline underline-offset-4`}>
                Spørgsmål om sikkerhed og data →
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
