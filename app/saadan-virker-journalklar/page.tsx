import Nav from "@/components/sections/Nav";
import Mangler from "@/components/Mangler";
import Footer from "@/components/sections/Footer";
import Link from "next/link";
import {
  WRAP,
  SECTION_Y,
  MONO,
  H1_SPLIT,
  H2,
  H2_SMALL,
  LEAD,
  BODY,
  Row,
} from "@/components/pages/blocks";
import { OpeningSplit, NoterTilUdkast } from "@/components/pages/graphics";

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

// Samme fiktive førstesamtale som i app-eksemplet på forsiden (components/home/AppExample.tsx).
function RaaNoter() {
  return (
    <div className={`${TEXT_SM} flex flex-col gap-3`}>
      <p className="m-0">Første gang. Kvinde, 41, lærer. Kommer selv, ingen henvisning.</p>
      <p className="m-0">Sover 4-5 timer, vågner kl. 3 og tænker på arbejde. &quot;Jeg er på, også når jeg har fri.&quot; Siden efteråret. Ikke sygemeldt, men har overvejet det.</p>
      <p className="m-0">Spurgt til selvmordstanker: nej.</p>
      <p className="m-0">Vil gerne kunne sige fra og få sin søvn tilbage.</p>
      <p className="m-0">Tænker vi starter med søvn og grænser, ca. 8 gange. Ses om 14 dage.</p>
      <p className="m-0">Fortalt om tavshedspligt og journal.</p>
    </div>
  );
}

function JournalUdkast() {
  return (
    <div className={`${TEXT_SM} flex flex-col gap-[14px]`}>
      <p className="m-0 text-text-muted">[STAMDATA: udfyldes i journalsystem, navn, CPR, psykologens navn/titel/arbejdssted, dato]</p>
      <p className="m-0 text-text-muted">[DATO]. Første samtale.</p>
      <p className="m-0">Klienten er en 41-årig kvinde, der er lærer. Hun kommer selv, uden henvisning.</p>
      <p className="m-0">
        Hun sover 4-5 timer, vågner kl. 3 og tænker på arbejde. Hun siger: »Jeg er på, også når jeg har fri.« Det har
        stået på siden efteråret. Hun er ikke sygemeldt, men har overvejet det.
      </p>
      <p className="m-0">Der er spurgt til selvmordstanker, og klienten svarede nej.</p>
      <p className="m-0">Klienten vil gerne kunne sige fra og få sin søvn tilbage.</p>
      <p className="m-0">
        <span className="border-b-[3px] border-mark">[IKKE I DINE NOTER: faglig vurdering, tilføj hvis relevant]</span>
      </p>
      <p className="m-0">
        Klienten er informeret om tavshedspligt og journalføring.{" "}
        <Mangler>samtykke til behandling samt information om oplysningspligt</Mangler>
      </p>
      <p className="m-0">
        Psykologen tænker at starte med søvn og grænser, ca. otte sessioner. Næste session er om 14 dage.
      </p>
    </div>
  );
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
          <OpeningSplit graphic={<NoterTilUdkast />}>
              <h1 className={H1_SPLIT}>
                Fra dine noter til et journaludkast.
              </h1>
              <p className={LEAD}>JournalKlar er bygget til at passe ind i det du allerede gør efter en session. Du skriver dine noter. JournalKlar strukturerer dem. Du godkender udkastet og overfører til dit journalsystem.</p>
          </OpeningSplit>
        </section>

        {/* Trin 1 */}
        <section className="bg-grey-100">
          <div className={`${WRAP} ${SECTION_Y} grid grid-cols-1 gap-10 md:grid-cols-[2fr_3fr] md:gap-14 items-start`}>
            <div className="flex flex-col gap-5">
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
        <section className="bg-white">
          <div className={`${WRAP} ${SECTION_Y} grid grid-cols-1 gap-10 md:grid-cols-[2fr_3fr] md:gap-14 items-start`}>
            <div className="flex flex-col gap-5">
              <h3 className={H3}>JournalKlar omsætter dine noter til et struktureret journaludkast.</h3>
              <p className={BODY}>Dine noter omsættes til et journaludkast baseret på journalføringsbekendtgørelsens krav. Manglende oplysninger markeres tydeligt, så du aktivt tager stilling.</p>
              <p className={BODY}>Inden du ser udkastet, kører JournalKlar et ekstra sikkerhedstrin. Vi kalder det et hallucinationstjek. Det markerer formuleringer, der ikke tydeligt kan spores til dine rånoter.</p>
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
        <section className="bg-grey-100">
          <div className={`${WRAP} ${SECTION_Y} flex flex-col gap-10`}>
            <div className="max-w-[760px] flex flex-col gap-5">
              <h3 className={H3}>Du læser igennem, retter og overfører til dit journalsystem.</h3>
              <p className={BODY}>Udkastet er altid et udgangspunkt, aldrig en færdig journal. Du afgør hvad der bliver til journal. Når du er tilfreds, kopierer du udkastet over i dit eget journalsystem.</p>
              <p className={BODY}>Udkastet findes kun på siden i din browser. Lukker eller genindlæser du siden, er det væk. På serveren er klientindholdet fjernet, så snart udkastet er sendt til dig.</p>
            </div>
            <p className={`${MONO} m-0 text-[13px] text-text-muted`}>Eksemplerne ovenfor er konstrueret og fiktive.</p>
          </div>
        </section>

        {/* Vigtigt at vide */}
        <section className="bg-ink text-white">
          <div className={`${WRAP} ${SECTION_Y} flex flex-col gap-8`}>
            <h2 className={`${H2} text-white max-w-[1000px]`}>
              JournalKlar skriver ikke journalen for dig.
            </h2>
            <div className="max-w-[760px] flex flex-col gap-5">
              <p className={BODY}>Outputtet hedder altid &quot;udkast&quot;. JournalKlar strukturerer det du selv har skrevet, det erstatter ikke din faglige vurdering, dit kliniske blik eller dit ansvar for den endelige journal.</p>
              <p className={BODY}>Det er et bevidst valg.</p>
            </div>
          </div>
        </section>

        {/* Under motorhjelmen */}
        <section className="bg-white">
          <div className={`${WRAP} ${SECTION_Y} flex flex-col gap-10`}>
            <h2 className={`${H2_SMALL} text-ink`}>Hvad sker der præcist?</h2>
            <div className="flex flex-col">
              <Row title="1. Du skriver">Dine noter sendes krypteret til JournalKlars server i Albertslund.</Row>
              <Row title="2. AI strukturerer">En AI-model omsætter dine noter til et journaludkast. Inputtet bruges kun til at generere, ikke til modeltræning.</Row>
              <Row title="3. Hallucinationstjek">Et ekstra trin markerer formuleringer der ikke kan spores til dine noter.</Row>
              <Row title="4. Fjernet fra serveren" href="/sikkerhed" linkText="Læs den fulde tekniske gennemgang">Klientindholdet fjernes fra serveren umiddelbart efter du modtager udkastet.</Row>
              <div className="border-t-2 border-ink" />
            </div>
          </div>
        </section>

        {/* Afslutning */}
        <section className="bg-mark text-ink">
          <div className={`${WRAP} py-16 md:py-20 flex flex-col gap-8`}>
            <h2 className={`${H2} text-ink`}>Prøv det i 30 dage.</h2>
            <p className={`${LEAD} max-w-[620px]`}>Ingen binding. Intet betalingskort ved opstart.</p>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
              <Link
                href="/tilmeld"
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
