import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/sections/Nav";
import Footer from "@/components/sections/Footer";
import SectionLabel from "@/components/ui/SectionLabel";

const PAGE_UPDATED = "2026-06-15";
const PAGE_UPDATED_DISPLAY = "15. juni 2026";
const PAGE_URL =
  "https://www.journalklar.dk/ai-journalforingsvaerktoj-sammenligning";

export const metadata: Metadata = {
  title: "AI-værktøjer til journalføring for psykologer i Danmark",
  description:
    "Overblik over AI-værktøjer til journalføring for psykologer i Danmark, arbejdsgang, optagelse, datalokation og pris. Opdateres løbende.",
  robots: { index: true, follow: true },
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title:
      "AI-værktøjer til journalføring for psykologer i Danmark · JournalKlar",
    description:
      "Overblik over AI-værktøjer til journalføring for psykologer i Danmark, arbejdsgang, optagelse, datalokation og pris. Opdateres løbende.",
    url: PAGE_URL,
    type: "website",
  },
};

// ─── JSON-LD ───────────────────────────────────────────────────────────────

const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "AI-værktøjer til journalføring for psykologer i Danmark",
  description:
    "Overblik over AI-værktøjer til journalføring for psykologer i Danmark, arbejdsgang, optagelse, datalokation og pris. Opdateres løbende.",
  url: PAGE_URL,
  datePublished: "2026-06-01",
  dateModified: PAGE_UPDATED,
  isPartOf: {
    "@type": "WebSite",
    name: "JournalKlar",
    url: "https://www.journalklar.dk",
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Hvilke AI-værktøjer til journalføring er bygget specifikt til psykologer i Danmark?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "TerapeutBooking AI-assistent og Voicare har dedikerede sider eller skabeloner målrettet psykologer, og Notathuset er udviklet specifikt til psykologer. JournalKlar er ligeledes psykologspecifikt. De øvrige værktøjer på denne side er bredere sundhedsfaglige platforme, hvor psykologer er én af flere målgrupper.",
      },
    },
    {
      "@type": "Question",
      name: "Hvad er forskellen på et værktøj der optager sessionen, og et der strukturerer egne noter?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Optagelsesbaserede værktøjer transskriberer hele samtalen og lader AI'en udlede et udkast derfra. Værktøjer baseret på egne noter eller diktering tager udgangspunkt i det, du selv allerede har valgt at sige eller skrive efter sessionen, og strukturerer det.",
      },
    },
    {
      "@type": "Question",
      name: "Er der AI-værktøjer der specifikt forholder sig til BEK 1361?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Kun i begrænset omfang. De gennemgåede værktøjer henviser generelt til GDPR og sundhedslovgivning, og enkelte nævner Psykologloven og Journalføringsbekendtgørelsen, men ingen af dem forholder sig specifikt til BEK 1361 eller den specifikke overgang for psykologer pr. 1. januar 2026.",
      },
    },
    {
      "@type": "Question",
      name: "Hvor længe opbevares lydoptagelser typisk?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Det varierer fra værktøj til værktøj. Nogle oplyser at lyd aldrig lagres permanent, andre sletter efter få timer, og andre igen opbevarer i op til 90 dage. Tjek altid den enkelte udbyders egne oplysninger, da dette kan ændre sig.",
      },
    },
    {
      "@type": "Question",
      name: "Skal jeg informere mine klienter om, at jeg bruger AI til journalføring?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Dette er ikke entydigt reguleret i BEK 1361. Flere udbydere tilbyder informationsmateriale til klienter, og spørgsmålet hænger sammen med den generelle oplysningspligt om behandling af personoplysninger efter GDPR.",
      },
    },
  ],
};

const itemListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "AI-værktøjer til journalføring for psykologer i Danmark",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "JournalKlar", url: "https://www.journalklar.dk/" },
    { "@type": "ListItem", position: 2, name: "Stenoly", url: "https://stenoly.ai" },
    { "@type": "ListItem", position: 3, name: "TerapeutBooking AI-assistent", url: "https://info.terapeutbooking.dk/da-dk/ai-assistent" },
    { "@type": "ListItem", position: 4, name: "Carelog", url: "https://www.carelog.dk" },
    { "@type": "ListItem", position: 5, name: "Voicare", url: "https://voicare.ai/da/psykolog" },
    { "@type": "ListItem", position: 6, name: "Noteless", url: "https://noteless.dk" },
    { "@type": "ListItem", position: 7, name: "Kaddio AI", url: "https://kaddio.com/dk/ai" },
    { "@type": "ListItem", position: 8, name: "Skribler", url: "https://www.skribler.dk" },
    { "@type": "ListItem", position: 9, name: "People's Doctor", url: "https://peoplesdoctor.com" },
    { "@type": "ListItem", position: 10, name: "Kira AI", url: "https://kiraai.dk" },
    { "@type": "ListItem", position: 11, name: "Notathuset", url: "https://www.notathuset.dk" },
    { "@type": "ListItem", position: 12, name: "DokuDok", url: "https://dokudok.dk" },
  ],
};

// ─── Tabeldata ─────────────────────────────────────────────────────────────

const tableRows = [
  {
    name: "JournalKlar",
    isJournalKlar: true,
    optager: "Nej. Egne noter eller diktering",
    data: "Danmark (Scannet, Skanderborg) + EU (AWS Bedrock, Frankfurt). Ingen klientdata gemmes eller logges",
    maalgruppe: "Psykologspecifik",
    pris: "199 kr/md eller 1.999 kr/år. 30 dages gratis prøve",
  },
  {
    name: "Stenoly",
    isJournalKlar: false,
    optager: "Ja (ambient), eller fri diktering",
    data: "EØS-hosting. GDPR. Klasse I medicinsk udstyr (EU MDR)",
    maalgruppe: "Bred klinisk, primært læger. Findes på dansk",
    pris: "14 dages gratis prøve. Pris ikke offentligt oplyst",
  },
  {
    name: "TerapeutBooking AI-assistent",
    isJournalKlar: false,
    optager: "Ja (transskription), eller diktering",
    data: "EU. Ingen lyd gemmes, kun realtidsbehandling",
    maalgruppe: "Bred, stort psykolog-segment",
    pris: "299 kr/md ved årlig betaling, 349 kr/md ved månedlig. Kræver abonnement på TerapeutBooking (EasyPractice)",
  },
  {
    name: "Carelog",
    isJournalKlar: false,
    optager: "Ja",
    data: "EU. D-mærket. Automatisk sletning og permanent slettefunktion",
    maalgruppe: "Bred sundhedsfaglig, inkl. psykologer",
    pris: "349 kr/md pr. medarbejder (299 kr ved over 5), 14 dages gratis",
  },
  {
    name: "Voicare",
    isJournalKlar: false,
    optager: "Ja",
    data: "EU. Ende-til-ende-kryptering. Data ikke brugt til AI-træning",
    maalgruppe: "Bred, med dedikeret psykologside",
    pris: "299 kr/md efter gratis prøve",
  },
  {
    name: "Noteless",
    isJournalKlar: false,
    optager: "Ja (tale til tekst)",
    data: "EU (Azure). Slettes automatisk efter 24 timer. CE-mærket medicinsk udstyr",
    maalgruppe: "Bred, primært læger. Integration med bl.a. XMO",
    pris: "Ikke offentligt oplyst, kontaktbaseret",
  },
  {
    name: "Kaddio AI",
    isJournalKlar: false,
    optager: "Ja, eller diktering",
    data: "EU (svensk platform). Oplyser EU AI Act-overholdelse",
    maalgruppe: "Bred praksisplatform (booking, fakturering, journal)",
    pris: "AI-modul 99 kr/md, kræver Kaddio-abonnement (basispakke fra 267 kr/md)",
  },
  {
    name: "Skribler",
    isJournalKlar: false,
    optager: "Ja",
    data: "EU (ISO 27001 og SOC 2). AES-256. Slettes efter 4 timer",
    maalgruppe: "Bred sundhedsfaglig (læger, kiropraktorer, fysioterapeuter m.fl.), psykologer ikke nævnt",
    pris: "299 kr/md eller 2.999 kr/år, 1 måned gratis",
  },
  {
    name: "People's Doctor",
    isJournalKlar: false,
    optager: "Ja",
    data: "EU. Lydoptagelser slettes efter op til 90 dage",
    maalgruppe: "Bred klinik (læger, kiropraktorer, fysioterapeuter)",
    pris: "Gratis (Clinic Basic) / 349 kr pr. bruger/md (Pro) / 549 kr (Premium)",
  },
  {
    name: "Kira AI",
    isJournalKlar: false,
    optager: "Ja, transskription",
    data: "Kontaktbaseret, ikke offentligt specificeret",
    maalgruppe: "Primært social- og plejesektor. Psykolog er én af flere fagsider",
    pris: "Ikke offentligt oplyst, kontaktbaseret",
  },
  {
    name: "Notathuset",
    isJournalKlar: false,
    optager: "Ja (optager og transskriberer)",
    data: "EU (Supabase, Frankfurt). Obligatorisk anonymisering før AI. Data isoleret pr. bruger (RLS). 1-års autosletning",
    maalgruppe: "Psykologspecifik, tidlig fase",
    pris: "25 til 99 kr/md, gratis prøve",
  },
  {
    name: "DokuDok",
    isJournalKlar: false,
    optager: "Ikke offentligt beskrevet",
    data: "Ikke offentligt oplyst",
    maalgruppe: "Bred sundhedsfaglig",
    pris: "Ikke oplyst",
  },
];

// ─── Værktøjsbeskrivelser ──────────────────────────────────────────────────

const toolDetails = [
  {
    name: "Stenoly",
    href: "https://stenoly.ai",
    sourceLabel: "stenoly.ai",
    text: "En klinisk scribe der lytter med under konsultationen og skriver et udkast i behandlerens egen stil, klar til gennemlæsning og rettelse inden patienten forlader rummet. Tilbyder også fri diktering på flere sprog samt specialetilpassede skabeloner. Er bredt klinisk og henvender sig primært til læger, men findes på dansk. Oplyser hosting i EØS, GDPR-overholdelse og registrering som klasse I medicinsk udstyr efter EU's forordning for medicinsk udstyr (MDR). Gratis prøveperiode på 14 dage. Pris er ikke offentligt oplyst.",
  },
  {
    name: "TerapeutBooking AI-assistent",
    href: "https://info.terapeutbooking.dk/da-dk/ai-assistent",
    sourceLabel: "info.terapeutbooking.dk/da-dk/ai-assistent",
    text: "Indbygget AI-funktion i journalsystemet TerapeutBooking (EasyPractice), som mange privatpraktiserende allerede bruger til booking og journal. Tilbyder optagelse af sessionen, diktering, eller en kombination, som grundlag for et udkast. Leverandøren oplyser, at ingen lyd gemmes, at lydoptagelsen kun behandles i realtid, og at data behandles på europæiske servere. AI-assistenten kan også tilpasse udkast til den enkelte psykologs metode og stil. AI-assistenten er en del af TerapeutBooking (EasyPractice) og forudsætter abonnement på systemet. Prisen er 299 kr/md ved årlig betaling og 349 kr/md ved månedlig.",
  },
  {
    name: "Carelog",
    href: "https://www.carelog.dk",
    sourceLabel: "carelog.dk",
    text: "Optager og transskriberer konsultationer til et journaludkast. Markedsfører sig bredt mod sundhedsprofessionelle, inklusive psykologer, og har D-mærket, en dansk dataetisk certificering. Tilbyder automatisk sletning og en funktion til permanent sletning af data.",
  },
  {
    name: "Voicare",
    href: "https://voicare.ai/da/psykolog",
    sourceLabel: "voicare.ai/da/psykolog",
    text: "Har en dedikeret side for psykologer og beskriver sin AI som udviklet til at understøtte dansk faglig struktur (anamnese, aktuel problemstilling, psykisk status, plan). Optager sessionen og genererer et struktureret notat. Oplyser EU-hosting, ende-til-ende-kryptering og at data ikke bruges til AI-træning. Værktøjet henviser til Psykologloven og Journalføringsbekendtgørelsen som sin retlige ramme. Bemærk at en del af de viste anmeldelser stammer fra læger og fysioterapeuter. Voicare oplyser en pris på 299 kr/md efter en gratis prøveperiode.",
  },
  {
    name: "Noteless",
    href: "https://noteless.dk",
    sourceLabel: "noteless.dk",
    text: "Bredt anvendt AI-assistent i den nordiske sundhedssektor med integration til bl.a. journalsystemet XMO. Data behandles på Azure-servere i EU og EØS, og notater oplyses slettet automatisk efter 24 timer. Registreret som CE-mærket medicinsk udstyr. Primært rettet mod læger, ikke specifikt mod psykologer. Pris er ikke offentligt oplyst og oplyses ved kontakt.",
  },
  {
    name: "Kaddio AI",
    href: "https://kaddio.com/dk/ai",
    sourceLabel: "kaddio.com/dk/ai",
    text: "En bredere praksisplatform (booking, fakturering, journal, kommunikation) med svensk oprindelse, hvor AI er ét modul blandt flere. AI-modulet understøtter både optagelse og diktering og omdannes til notater i brugerens egne skabeloner. Oplyser overholdelse af EU AI Act. AI-modulet koster 99 kr/md og forudsætter et Kaddio-abonnement, hvor basispakken starter ved 267 kr/md.",
  },
  {
    name: "Skribler",
    href: "https://www.skribler.dk",
    sourceLabel: "skribler.dk",
    text: "AI-assistent til journalskrivning bygget til en bred gruppe af sundhedsprofessionelle. På leverandørens egen side nævnes læger, kiropraktorer, jordemødre, osteopater, fysioterapeuter og sygeplejersker, men ikke psykologer specifikt. Optager og transskriberer samtalen. Oplyser AES-256-kryptering, ISO 27001- og SOC 2-certificerede europæiske datacentre, og at data slettes efter 4 timer.",
  },
  {
    name: "People's Doctor",
    href: "https://peoplesdoctor.com",
    sourceLabel: "peoplesdoctor.com",
    text: 'Bred AI-notatløsning til klinikker med en gratis grundplan (Clinic Basic), der blandt andet inkluderer en skabelon til "psych note". Betalte planer tilføjer attester, henvisninger og et AI-assistent-lag. Oplyser at data behandles i EU, at lydoptagelser slettes efter op til 90 dage, og at løsningen er bygget til at opfylde GDPR og EU\'s AI-forordning.',
  },
  {
    name: "Kira AI",
    href: "https://kiraai.dk",
    sourceLabel: "kiraai.dk",
    text: "AI-dokumentationsassistent med tyngdepunkt i social- og plejesektoren (botilbud, hjemmepleje), hvor dokumentation typisk følger andre standarder (VUM 2.0, FSIII) end sundhedsfaglig journalføring. Har en side målrettet psykologer, men ingen offentligt oplyst pris. Kontakt er nødvendigt.",
  },
  {
    name: "Notathuset",
    href: "https://www.notathuset.dk",
    sourceLabel: "notathuset.dk",
    text: "Et tidligt-fase værktøj udviklet af en autoriseret psykolog, beskrevet som klinisk dokumentationsstøtte og faglig sparring for psykologer. Værktøjet kan optage og transskribere samtaler og lave udkast til journalnotater ud fra brugerens egne skabeloner, og kan også lave udkast til epikriser og erklæringer samt give faglig sparring. Udbyderen oplyser, at data gemmes i EU (Supabase, Frankfurt), at anonymisering er obligatorisk før AI-behandling, at klientdata isoleres pr. bruger, og at der føres audit-log. Notathuset beskriver sig selv som ikke et journalsystem (data autosletes ét år efter sidste kontakt), ikke et diagnoseværktøj og ikke et behandlingsværktøj. Pris oplyses fra 25 til 99 kr/md med gratis prøveperiode. Oplysningerne stammer primært fra stifterens egne opslag, og der er fortsat begrænset offentligt tilgængelig dokumentation.",
  },
  {
    name: "DokuDok",
    href: "https://dokudok.dk",
    sourceLabel: "dokudok.dk",
    text: "En nyere dansk virksomhed (stiftet 2024) der beskriver sig som AI-drevet journalføring for sundhedsprofessionelle generelt. Der er på nuværende tidspunkt begrænset offentligt indhold tilgængeligt om produktets specifikke funktioner, sikkerhed eller pris.",
  },
];

// ─── Sub-komponenter ───────────────────────────────────────────────────────

function Divider() {
  return <hr className="border-none border-t border-sand m-0" />;
}

function ExternalLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      rel="nofollow noopener"
      target="_blank"
      className="font-sans text-[13px] font-normal text-evergreen border-b border-evergreen/30 pb-[1px] hover:border-evergreen transition-colors"
    >
      {children}
    </a>
  );
}

function ArrowRight() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden="true"
      className="flex-shrink-0"
    >
      <line x1="1" y1="6" x2="11" y2="6" stroke="currentColor" strokeWidth="1.3" />
      <polyline points="7.5,2.5 11,6 7.5,9.5" stroke="currentColor" strokeWidth="1.3" fill="none" />
    </svg>
  );
}

// ─── Side ──────────────────────────────────────────────────────────────────

export default function AIJournalforingsvaerktojSammenligningPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />

      <Nav />
      <main>

        {/* ── 1. Intro ───────────────────────────────────────────────── */}
        <section className="py-16 px-6 md:pt-[100px] md:pb-[80px] md:px-16">
          <div className="max-w-[1100px] mx-auto">
            <SectionLabel>Ressourceside</SectionLabel>
            <h1 className="max-w-[700px] mb-8">
              AI-værktøjer til journalføring for psykologer i Danmark
            </h1>
            <div className="max-w-[760px]">
              <p className="font-sans text-[16px] font-light text-body leading-[1.85] mb-6">
                Der findes i dag en række AI-værktøjer rettet mod journalføring i sundhedssektoren, nogle bredt, nogle specifikt mod psykologer. Denne side giver et overblik for dig der er privatpraktiserende psykolog i Danmark og overvejer AI som en del af din dokumentation.
              </p>
              <div className="border border-sand bg-sand/60 px-7 py-6 mb-6">
                <div className="font-sans text-[11px] font-medium tracking-[0.12em] uppercase text-orange mb-3">
                  Det korte svar
                </div>
                <p className="font-sans text-[15px] font-light text-body leading-[1.85] m-0">
                  De fleste værktøjer på markedet optager hele sessionen og lader AI&apos;en udlede et journalnotat fra optagelsen. De adskiller sig først og fremmest på, hvor data behandles, og hvor længe lyd opbevares. Et mindre antal værktøjer tager i stedet udgangspunkt i de noter, psykologen selv skriver eller dikterer efter sessionen. Den vigtigste forskel mellem værktøjerne er altså ikke prisen, men hvornår i processen det faglige skøn kommer ind.
                </p>
              </div>
              <p className="font-sans text-[15px] font-light text-muted leading-[1.85]">
                Siden er ikke en anmeldelse eller en rangliste. Den beskriver, hvad de enkelte værktøjer selv oplyser om sig selv, med kilde og dato for, hvornår oplysningen sidst er kontrolleret. Priser og funktioner ændrer sig ofte i denne branche. Kontakt altid udbyderen direkte for at bekræfte aktuelle vilkår, før du vælger.
              </p>
            </div>
          </div>
        </section>

        <Divider />

        {/* ── 2. Oversigtstabel ──────────────────────────────────────── */}
        <section className="bg-sand py-16 px-6 md:py-[80px] md:px-16">
          <div className="max-w-[1100px] mx-auto">
            <SectionLabel>Overblik</SectionLabel>
            <h2 className="max-w-[440px]">12 værktøjer sammenlignet</h2>
            <div className="overflow-x-auto -mx-6 px-6 md:mx-0 md:px-0 mt-8">
              <table className="w-full min-w-[760px] border-collapse font-sans">
                <thead>
                  <tr className="border-b-2 border-evergreen/20">
                    {[
                      "Værktøj",
                      "Optager session?",
                      "Data og lokation",
                      "Målgruppe",
                      "Pris (vejledende)",
                      "Verificeret",
                    ].map((h) => (
                      <th
                        key={h}
                        className="text-left py-3 pr-5 font-medium text-[11px] tracking-[0.12em] uppercase text-muted pb-4 last:pr-0"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tableRows.map((row) => (
                    <tr
                      key={row.name}
                      className={`border-b border-sand ${
                        row.isJournalKlar ? "bg-evergreen/5" : ""
                      }`}
                    >
                      <td
                        className={`py-4 pr-5 text-[13px] align-top ${
                          row.isJournalKlar
                            ? "font-medium text-evergreen"
                            : "font-normal text-evergreen"
                        }`}
                      >
                        {row.name}
                      </td>
                      <td className="py-4 pr-5 text-[13px] font-light text-body align-top">
                        {row.optager}
                      </td>
                      <td className="py-4 pr-5 text-[13px] font-light text-body align-top">
                        {row.data}
                      </td>
                      <td className="py-4 pr-5 text-[13px] font-light text-body align-top">
                        {row.maalgruppe}
                      </td>
                      <td className="py-4 pr-5 text-[13px] font-light text-body align-top">
                        {row.pris}
                      </td>
                      <td className="py-4 text-[13px] font-light text-muted align-top whitespace-nowrap">
                        jun 2026
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="font-sans text-[13px] font-light text-muted mt-6 max-w-[720px] leading-[1.75]">
              <span className="font-normal text-body">CareNote</span> er ikke medtaget i tabellen. Værktøjet udbydes pt. til salg som en færdigudviklet SaaS-platform, og vi kan derfor ikke bekræfte, at det er i aktiv, selvstændig drift. Vi anbefaler ikke et værktøj, hvis aktive drift vi ikke kan bekræfte.
            </p>
          </div>
        </section>

        <Divider />

        {/* ── 3. Kort om hvert værktøj ───────────────────────────────── */}
        <section className="py-16 px-6 md:py-[80px] md:px-16">
          <div className="max-w-[1100px] mx-auto">
            <SectionLabel>Kort om hvert værktøj</SectionLabel>
            <h2 className="max-w-[480px]">Hvad udbyderen oplyser om sig selv</h2>
            <div className="mt-10 max-w-[760px] flex flex-col gap-10">
              {toolDetails.map((tool) => (
                <div key={tool.name}>
                  <h3 className="mb-3">{tool.name}</h3>
                  <p className="font-sans text-[16px] font-light text-body leading-[1.85] mb-3">
                    {tool.text}
                  </p>
                  <p className="font-sans text-[13px] font-light text-muted m-0">
                    Kilde:{" "}
                    <ExternalLink href={tool.href}>
                      {tool.sourceLabel}
                    </ExternalLink>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Divider />

        {/* ── 4. Spørgsmål der er værd at stille ────────────────────── */}
        <section className="bg-sand py-16 px-6 md:py-[80px] md:px-16">
          <div className="max-w-[1100px] mx-auto">
            <SectionLabel>Spørgsmål at stille</SectionLabel>
            <h2 className="max-w-[600px]">
              Spørgsmål der er værd at stille, uanset hvilket værktøj du overvejer
            </h2>
            <div className="mt-10 max-w-[760px] flex flex-col gap-8">

              <div>
                <p className="font-sans text-[15px] font-medium text-evergreen mb-2">
                  Hvor i processen sker den kliniske selektion?
                </p>
                <p className="font-sans text-[16px] font-light text-body leading-[1.85] m-0">
                  Nogle værktøjer optager hele sessionen og lader AI&apos;en udlede, hvad der er klinisk relevant. Andre tager udgangspunkt i de noter, du selv allerede har valgt at skrive eller sige højt efter sessionen. Det er en forskel i, hvornår dit faglige skøn kommer ind i processen, ikke kun en forskel i arbejdsgang. Bemærk at flere optagelsesbaserede værktøjer også tilbyder diktering som mulighed, mens enkelte værktøjer slet ikke optager.
                </p>
              </div>

              <div>
                <p className="font-sans text-[15px] font-medium text-evergreen mb-2">
                  Hvor behandles data, og hvor længe opbevares lydoptagelser?
                </p>
                <p className="font-sans text-[16px] font-light text-body leading-[1.85] m-0">
                  Opbevaringstider og datalokation varierer markant. Nogle værktøjer lagrer aldrig lyd permanent, andre sletter efter få timer, andre igen opbevarer i op til 90 dage. Hvis et værktøj optager dine sessioner, er dette en central databeskyttelsesvurdering.
                </p>
              </div>

              <div>
                <p className="font-sans text-[15px] font-medium text-evergreen mb-2">
                  Er værktøjet bygget til dansk sundhedsret, eller tilpasset til den bagefter?
                </p>
                <p className="font-sans text-[16px] font-light text-body leading-[1.85] m-0">
                  De fleste værktøjer henviser til GDPR og generelle sundhedsfaglige standarder. Få forholder sig specifikt til, at psykologer fra 1. januar 2026 er omfattet af BEK 1361, eller til overgangsreglerne for forløb startet før den dato.
                </p>
              </div>

              <div>
                <p className="font-sans text-[15px] font-medium text-evergreen mb-2">
                  Er værktøjet psykologspecifikt, eller er psykologer én målgruppe blandt mange?
                </p>
                <p className="font-sans text-[16px] font-light text-body leading-[1.85] m-0">
                  Bred sundhedsfaglig tilpasning kan betyde, at skabeloner og sprogbrug er udviklet med andre faggrupper som primært fokus.
                </p>
              </div>

            </div>
          </div>
        </section>

        <Divider />

        {/* ── 5. Hvor JournalKlar passer ind ────────────────────────── */}
        <section className="py-16 px-6 md:py-[80px] md:px-16">
          <div className="max-w-[1100px] mx-auto">
            <SectionLabel>Hvor JournalKlar passer ind</SectionLabel>
            <h2 className="max-w-[520px]">Post-session, ikke optagelsesbaseret</h2>
            <div className="mt-8 max-w-[760px]">
              <p className="font-sans text-[16px] font-light text-body leading-[1.85] mb-5">
                JournalKlar tager udgangspunkt i dine egne noter eller diktering og strukturerer dem til et journaludkast med BEK 1361 som ramme. Det er en bevidst forskel fra de optagelsesbaserede værktøjer på denne side: hos JournalKlar er optagelse af sessionen slet ikke en del af værktøjet. Selektionen af, hvad der er klinisk relevant, sker hos dig, før AI&apos;en ser materialet.
              </p>
              <p className="font-sans text-[16px] font-light text-body leading-[1.85] mb-8">
                Flere af de øvrige værktøjer tilbyder diktering ved siden af optagelse. Forskellen er, at de er optagelsesbaserede som produkt, hvor JournalKlar ikke er det. Du kan altid diktere dine noter, men der er ingen mikrofon der lytter med til sessionen.
              </p>
              <Link
                href="/tilgang"
                className="inline-flex items-center gap-2 font-sans text-[14px] font-normal text-evergreen border-b border-evergreen/30 pb-[2px] hover:border-evergreen transition-colors"
              >
                Læs mere om tilgangen
                <ArrowRight />
              </Link>
            </div>
          </div>
        </section>

        <Divider />

        {/* ── 6. Ofte stillede spørgsmål ────────────────────────────── */}
        <section className="bg-sand py-16 px-6 md:py-[80px] md:px-16">
          <div className="max-w-[1100px] mx-auto">
            <SectionLabel>Ofte stillede spørgsmål</SectionLabel>
            <h2 className="max-w-[440px]">Spørgsmål og svar</h2>
            <div className="mt-10 max-w-[760px] flex flex-col gap-8">

              <div>
                <p className="font-sans text-[15px] font-medium text-evergreen mb-2">
                  Hvilke AI-værktøjer til journalføring er bygget specifikt til psykologer i Danmark?
                </p>
                <p className="font-sans text-[16px] font-light text-body leading-[1.85] m-0">
                  TerapeutBooking AI-assistent og Voicare har dedikerede sider eller skabeloner målrettet psykologer, og Notathuset er udviklet specifikt til psykologer. JournalKlar er ligeledes psykologspecifikt. De øvrige værktøjer på denne side er bredere sundhedsfaglige platforme, hvor psykologer er én af flere målgrupper.
                </p>
              </div>

              <div>
                <p className="font-sans text-[15px] font-medium text-evergreen mb-2">
                  Hvad er forskellen på et værktøj der optager sessionen, og et der strukturerer egne noter?
                </p>
                <p className="font-sans text-[16px] font-light text-body leading-[1.85] m-0">
                  Optagelsesbaserede værktøjer transskriberer hele samtalen og lader AI&apos;en udlede et udkast derfra. Værktøjer baseret på egne noter eller diktering tager udgangspunkt i det, du selv allerede har valgt at sige eller skrive efter sessionen, og strukturerer det.
                </p>
              </div>

              <div>
                <p className="font-sans text-[15px] font-medium text-evergreen mb-2">
                  Er der AI-værktøjer der specifikt forholder sig til BEK 1361?
                </p>
                <p className="font-sans text-[16px] font-light text-body leading-[1.85] m-0">
                  Kun i begrænset omfang. De gennemgåede værktøjer henviser generelt til GDPR og sundhedslovgivning, og enkelte nævner Psykologloven og Journalføringsbekendtgørelsen, men ingen af dem forholder sig specifikt til BEK 1361 eller den specifikke overgang for psykologer pr. 1. januar 2026.
                </p>
              </div>

              <div>
                <p className="font-sans text-[15px] font-medium text-evergreen mb-2">
                  Hvor længe opbevares lydoptagelser typisk?
                </p>
                <p className="font-sans text-[16px] font-light text-body leading-[1.85] m-0">
                  Det varierer fra værktøj til værktøj. Nogle oplyser at lyd aldrig lagres permanent, andre sletter efter få timer, og andre igen opbevarer i op til 90 dage. Tjek altid den enkelte udbyders egne oplysninger, da dette kan ændre sig.
                </p>
              </div>

              <div>
                <p className="font-sans text-[15px] font-medium text-evergreen mb-2">
                  Skal jeg informere mine klienter om, at jeg bruger AI til journalføring?
                </p>
                <p className="font-sans text-[16px] font-light text-body leading-[1.85] m-0">
                  Dette er ikke entydigt reguleret i BEK 1361. Flere udbydere tilbyder informationsmateriale til klienter, og spørgsmålet hænger sammen med den generelle oplysningspligt om behandling af personoplysninger efter GDPR.
                </p>
              </div>

            </div>
          </div>
        </section>

        <Divider />

        {/* ── 7. Metode og opdatering ────────────────────────────────── */}
        <section className="py-16 px-6 md:py-[80px] md:px-16">
          <div className="max-w-[1100px] mx-auto">
            <SectionLabel>Metode og opdatering</SectionLabel>
            <div className="max-w-[760px]">
              <p className="font-sans text-[16px] font-light text-body leading-[1.85] mb-8">
                Oplysningerne på denne side er indsamlet fra de pågældende virksomheders egne hjemmesider og offentligt tilgængelige sider. Vi har ikke testet værktøjerne, og priser kan variere efter aftaletype, antal brugere og eventuelle kampagner. Siden gennemgås løbende, og &quot;verificeret&quot; angiver, hvornår den enkelte oplysning sidst er kontrolleret. Er du udbyder og mener, at en oplysning er forkert eller forældet, er du velkommen til at kontakte os, så retter vi den.
              </p>
              <div className="border-t border-sand pt-6">
                <p className="font-sans text-[13px] font-medium text-body mb-3">
                  Opdateringslog
                </p>
                <p className="font-sans text-[13px] font-light text-muted leading-[1.75] mb-5">
                  Juni 2026, side oprettet. 12 værktøjer i oversigten. Optagelses- og datakolonne tilføjet. CareNote udeladt, da værktøjet udbydes til salg og aktiv drift ikke kan bekræftes.
                </p>
                <p className="font-sans text-[12px] font-light text-muted-light">
                  Sidst opdateret: {PAGE_UPDATED_DISPLAY}
                </p>
              </div>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
