import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/sections/Nav";
import Footer from "@/components/sections/Footer";
import { MONO, H1, H2_SMALL, Marker } from "@/components/pages/blocks";

const PAGE_UPDATED = "2026-12-20";
const PAGE_UPDATED_DISPLAY = "20. december 2026";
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
        text: "Voicare har en dedikeret side for psykologer, og Notathuset beskriver sig som udviklet til psykologer. JournalKlar er ligeledes psykologspecifikt. Carelog, Skribler, People's Doctor og Kira AI nævner psykologer blandt flere faggrupper. De øvrige værktøjer på denne side er bredere sundhedsfaglige platforme, hvor psykologer ikke nævnes særskilt.",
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
        text: "Kun i begrænset omfang. De gennemgåede værktøjer henviser generelt til GDPR og sundhedslovgivning, og enkelte nævner Psykologloven og journalføringsbekendtgørelsen (BEK 1361) ved navn, men vi har ikke fundet nogen, der beskriver, hvordan deres udkast er bygget op efter den, eller forholder sig til overgangen for psykologer pr. 1. januar 2026.",
      },
    },
    {
      "@type": "Question",
      name: "Hvor længe opbevares lydoptagelser typisk?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Det varierer fra værktøj til værktøj. Nogle oplyser at lyd aldrig gemmes, andre sletter lyd og transskription efter få timer eller et døgn, og andre igen opbevarer transskriptioner i op til 90 dage. Tjek altid den enkelte udbyders egne oplysninger, da dette kan ændre sig.",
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
    { "@type": "ListItem", position: 6, name: "Noteless", url: "https://www.noteless.com/en" },
    { "@type": "ListItem", position: 7, name: "Kaddio AI", url: "https://kaddio.com/dk/ai" },
    { "@type": "ListItem", position: 8, name: "Skribler", url: "https://www.skribler.dk" },
    { "@type": "ListItem", position: 9, name: "People's Doctor", url: "https://peoplesclinic.ai" },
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
    optager: "Nej · egne noter",
    data: "Danmark + EU · klientindhold gemmes ikke efter generering",
    maalgruppe: "Psykologspecifik",
    pris: "199 kr/md ekskl. moms. 30 dages gratis prøve",
  },
  {
    name: "Stenoly",
    isJournalKlar: false,
    optager: "Ja · ambient el. diktering",
    data: "EØS · MDR klasse I",
    maalgruppe: "Bred · primært læger",
    pris: "14 dages gratis prøve. Pris ikke offentligt oplyst",
  },
  {
    name: "TerapeutBooking AI-assistent",
    isJournalKlar: false,
    optager: "Ja · transskription el. diktering",
    data: "EU · ingen lyd gemt",
    maalgruppe: "Bred · terapeuter og klinikker",
    pris: "299 kr/md ved årlig betaling, 349 kr/md ved månedlig. 14 dages gratis prøve. En del af TerapeutBooking (EasyPractice)",
  },
  {
    name: "Carelog",
    isJournalKlar: false,
    optager: "Ja · transskriberer i realtid",
    data: "EU (Azure, Sverige) · D-mærket · ingen lyd gemt",
    maalgruppe: "Bred · inkl. psykologer",
    pris: "49 USD pr. bruger/md ekskl. moms (39 USD ved 5 eller flere). Gratis prøve, længde ikke oplyst",
  },
  {
    name: "Voicare",
    isJournalKlar: false,
    optager: "Ja",
    data: "E2E-kryptering · hosting ikke oplyst på psykologsiden",
    maalgruppe: "Bred · psykologside",
    pris: "Ikke oplyst på psykologsiden. Gratis prøve uden kreditkort",
  },
  {
    name: "Noteless",
    isJournalKlar: false,
    optager: "Ikke oplyst på forsiden",
    data: "Ikke oplyst på forsiden (juni 2026: EU/Azure, sletning 24t)",
    maalgruppe: "Bred · læger, fysioterapeuter, klinikker",
    pris: "Ikke oplyst. Gratis prøve, længde ikke oplyst",
  },
  {
    name: "Kaddio AI",
    isJournalKlar: false,
    optager: "Ja · optagelse eller diktering",
    data: "Hosting ikke oplyst · selvoplyst EU AI Act, GDPR, MDR kl. I",
    maalgruppe: "Bred praksisplatform",
    pris: "AI-modul 99 kr/bruger/md. Kaddio Pro 267 kr/bruger/md ekskl. moms, uklart om AI indgår. 1 måned gratis",
  },
  {
    name: "Skribler",
    isJournalKlar: false,
    optager: "Ja · eller diktering efter besøget",
    data: "EU · lyd slettes efter transskription, noter efter 4t",
    maalgruppe: "Bred · psykologer nævnt blandt 11 faggrupper",
    pris: "Kampagne til 30. apr. 2027: 199 kr/md eller 1.999 kr/år inkl. moms, derefter 299 kr/md eller 2.999 kr/år. 1 måned gratis",
  },
  {
    name: "People's Doctor",
    isJournalKlar: false,
    optager: "Ja · eller diktering",
    data: "AI kører i Danmark · transskription slettes efter op til 90d",
    maalgruppe: "Bred · psykologer nævnt blandt flere",
    pris: "349 eller 199 kr pr. licens/md (almen praksis), moms ikke oplyst. 30 dages gratis. Begrænset gratis version",
  },
  {
    name: "Kira AI",
    isJournalKlar: false,
    optager: "Ja · optager eller diktering",
    data: "Ikke oplyst",
    maalgruppe: "Primært social/pleje · psykolog nævnt",
    pris: "Ikke oplyst. Gratis prøve",
  },
  {
    name: "Notathuset",
    isJournalKlar: false,
    optager: "Ja · optager og transskriberer",
    data: "EU (Mistral, Paris) · anonymiseret · 365 dages sletning (oplyst juni 2026, ikke genbekræftet)",
    maalgruppe: "Psykologspecifik",
    pris: "Gratis Free-plan. Øvrige priser, se udbyder (oplyst juni 2026, ikke genbekræftet)",
  },
  {
    name: "DokuDok",
    isJournalKlar: false,
    optager: "Ja · optager og transskriberer",
    data: "EU · lyd og transskription slettes efter 24t",
    maalgruppe: "Bred sundhedsfaglig · psykologer nævnes ikke",
    pris: "14 dages gratis uden kreditkort. Pris ikke oplyst på forsiden",
  },
];

// ─── Værktøjsbeskrivelser ──────────────────────────────────────────────────

const toolDetails = [
  {
    name: "Stenoly",
    href: "https://stenoly.ai",
    sourceLabel: "stenoly.ai",
    text: "En klinisk scribe der lytter med under konsultationen og skriver et udkast i behandlerens egen stil, klar til gennemlæsning og rettelse inden patienten forlader rummet. Tilbyder også fri diktering på flere sprog samt specialetilpassede skabeloner. Er bredt klinisk og henvender sig primært til læger, men findes på dansk. Psykologer nævnes ikke på forsiden. Oplyser hosting i EØS, GDPR-overholdelse og registrering som klasse I medicinsk udstyr efter EU's forordning for medicinsk udstyr (MDR). Gratis prøveperiode på 14 dage. Pris er ikke offentligt oplyst.",
  },
  {
    name: "TerapeutBooking AI-assistent",
    href: "https://info.terapeutbooking.dk/da-dk/ai-assistent",
    sourceLabel: "info.terapeutbooking.dk/da-dk/ai-assistent",
    text: "Indbygget AI-funktion i journalsystemet TerapeutBooking (EasyPractice). Tilbyder optagelse af sessionen med automatisk transskription og diktering som grundlag for et udkast. Leverandøren oplyser, at ingen lyd gemmes, og at data behandles på europæiske servere. Transskriptioner og udkast gemmes i TerapeutBooking, og en slettefrist er ikke oplyst. Siden henvender sig til terapeuter og klinikker og nævner skabeloner til fysioterapeuter; psykologer nævnes ikke særskilt. Prisen er 299 kr/md ved årlig betaling og 349 kr/md ved månedlig, med 14 dages gratis prøve. Om AI-assistenten kan bruges uden TerapeutBooking, fremgår ikke af siden.",
  },
  {
    name: "Carelog",
    href: "https://www.carelog.dk",
    sourceLabel: "carelog.dk (og carelog.dk/security)",
    text: "Optager og transskriberer konsultationer i realtid til et journaludkast. Markedsfører sig bredt mod sundhedsprofessionelle; psykologer nævnes i udtalelserne, og Dansk Psykolog Forening vises som kunde. Oplyser, at lyd behandles i små bidder i kortvarig hukommelse og ikke gemmes, at noter og klientdata gemmes krypteret lokalt på brugerens egen enhed, og at al behandling sker i EU med midlertidig lagring på private Azure-servere i Sverige. Har D-mærket og en ISAE 3000-erklæring fra en uafhængig revisor. Oplyser, at hverken Carelog eller tredjeparter bruger data til modeltræning. Prisen er 49 USD pr. bruger pr. måned ekskl. moms (39 USD ved fem eller flere ansatte), og der er en gratis prøve, hvis længde ikke er oplyst.",
  },
  {
    name: "Voicare",
    href: "https://voicare.ai/da/psykolog",
    sourceLabel: "voicare.ai/da/psykolog",
    text: "Har en dedikeret side for psykologer og henvender sig til dem. Brugeren starter optagelsen, og værktøjet lytter med under konsultationen og laver journalnotater ud fra samtalen. Oplyser ende-til-ende-kryptering. Psykologsiden oplyser ikke, hvor data hostes, hvor længe de opbevares eller om de bruges til AI-træning, og viser ingen pris; der nævnes en prøveperiode uden kreditkort. De viste udtalelser stammer fra læger, fysioterapeuter og en reumatolog. I juni 2026 var oplyst EU-hosting, at data ikke bruges til AI-træning, en pris på 299 kr/md og en henvisning til Psykologloven og Journalføringsbekendtgørelsen. Det kunne ikke genfindes på siden ved tjek i december 2026.",
  },
  {
    name: "Noteless",
    href: "https://www.noteless.com/en",
    sourceLabel: "noteless.com/en",
    text: "AI-assistent til sundhedssektoren i Norden. noteless.dk videresender nu til noteless.com/en, hvor kategorierne Læger, Fysioterapeuter og Klinikker nævnes, og psykologer ikke nævnes. Forsiden har en gratis prøve, men oplyser ikke pris, hosting eller sletning. I juni 2026 var oplyst integration til journalsystemet XMO, behandling på Azure-servere i EU og EØS, automatisk sletning efter 24 timer og registrering som CE-mærket medicinsk udstyr. Det kunne ikke genfindes på siden ved tjek i december 2026.",
  },
  {
    name: "Kaddio AI",
    href: "https://kaddio.com/dk/ai",
    sourceLabel: "kaddio.com/dk/ai",
    text: "En bredere praksisplatform (booking, fakturering, journal, kommunikation) med svensk oprindelse, hvor AI er ét modul blandt flere. Siden oplyser, at AI-modulet kan lytte til samtaler eller diktering, både fysisk og via video, og journalføre ud fra det. Oplyser overholdelse af EU AI Act, GDPR og MDR klasse I uden at nævne certificeringsorgan. Hosting og sletning er ikke oplyst på siden. Kaddio AI koster 99 kr pr. bruger pr. måned, og Kaddio Pro oplyses til 267 kr pr. bruger pr. måned ekskl. moms; siden er ikke tydelig på, om AI indgår i den pris. Der er en måneds gratis prøve. Siden nævner ikke en målgruppe direkte, men psykologer optræder i udtalelserne.",
  },
  {
    name: "Skribler",
    href: "https://www.skribler.dk",
    sourceLabel: "skribler.dk",
    text: "AI-assistent til journalskrivning for en bred gruppe af sundhedsprofessionelle. På leverandørens egen side nævnes 11 faggrupper, herunder psykologer. Kan optage hele konsultationen eller bruges til diktering efter besøget, og optagelsen kan sættes på pause. Oplyser AES-256-kryptering og servere i EU, at lyd slettes efter transskription, og at noter slettes efter 4 timer. Der nævnes ingen certificeringer på forsiden. Prisen er i en kampagne frem til 30. april 2027 199 kr/md eller 1.999 kr/år inkl. moms og stiger derefter til 299 kr/md eller 2.999 kr/år. Første måned er gratis uden betalingsoplysninger.",
  },
  {
    name: "People's Doctor",
    href: "https://peoplesclinic.ai",
    sourceLabel: "peoplesclinic.ai",
    text: "Bred AI-notatløsning til klinikker. peoplesdoctor.com videresender nu til peoplesclinic.ai. Siden oplyser, at AI'en kører i Danmark, at transskriptioner slettes efter op til 90 dage, at kundedata aldrig bruges til at træne AI, og at løsningen er GDPR- og AI Act-compliant med databehandleraftale fra første dag. Den optager samtalen og kan også modtage diktering. Som målgrupper nævnes praktiserende læger, speciallæger, fysioterapeuter, kiropraktorer, psykologer og terapeuter. Prisen er 349 kr eller 199 kr pr. licens pr. måned for Clinic til almen praksis; siden skelner ikke tydeligt mellem årlig og månedlig betaling og oplyser ikke moms. Der er en tilpasset plan til klinikker uden oplyst pris, 30 dages gratis prøve og en begrænset gratis version (Clinic BASIC).",
  },
  {
    name: "Kira AI",
    href: "https://kiraai.dk",
    sourceLabel: "kiraai.dk",
    text: "AI-dokumentationsassistent med tyngdepunkt i social- og plejesektoren (botilbud, hjemmepleje), hvor dokumentation typisk følger andre standarder (VUM 2.0, FSIII) end sundhedsfaglig journalføring. Siden oplyser, at man kan diktere eller optage samtaler, og at Kira transskriberer lyden og udarbejder dokumentation. Psykolog er nævnt blandt flere faggrupper. Pris, hosting og sletning er ikke oplyst, og der nævnes ingen certificeringer. Der er en gratis prøve, hvis længde ikke er oplyst.",
  },
  {
    name: "Notathuset",
    href: "https://www.notathuset.dk",
    sourceLabel: "notathuset.dk",
    text: "Et dokumentationsværktøj udviklet af en autoriseret psykolog, beskrevet som klinisk dokumentationsstøtte og faglig sparring for psykologer. Værktøjet kan optage eller transskribere samtaler ud fra en optagelse eller en uploadet lydfil og lave udkast til journalnotater i brugerens egen faglige stil, og kan desuden lave udkast til erklæringer samt give sparring og supervision. Udbyderen oplyste i juni 2026 EU-hosting, at databehandling og AI sker hos Mistral i Paris, at anonymisering er obligatorisk før AI-behandling, ende-til-ende-kryptering, rollebaseret adgangskontrol og obligatorisk tofaktor-login. Notathuset beskriver sig selv som ikke et journalsystem og opbevarer kun notatet i 365 dage. Der tilbydes en gratis Free-plan med adgang til alle funktioner uden kreditkort. Ved tjek i december 2026 kunne udbyderens sider ikke aflæses ud over titel og beskrivelse, så oplysningerne her stammer fra juni 2026 og er ikke genbekræftet.",
  },
  {
    name: "DokuDok",
    href: "https://dokudok.dk",
    sourceLabel: "dokudok.dk",
    text: "Beskriver sig som AI-drevet journalføring for sundhedsprofessionelle i Danmark. Den optager samtalen og transskriberer den til et udkast til journalnotat. Oplyser, at patientdata behandles i EU, at lyd og transskription slettes efter 24 timer (opbevaring af det færdige notat er ikke oplyst), og at der findes databehandleraftale og DPIA-materiale. Der nævnes ingen certificeringer. 14 dages gratis prøve uden kreditkort og binding; priser fremgår ikke af forsiden. Psykologer nævnes ikke, og eksemplerne handler om læger og klinikejere.",
  },
];

// ─── Sub-komponenter ───────────────────────────────────────────────────────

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
      className="font-plexmono text-[13px] text-ink underline underline-offset-4"
    >
      {children}
    </a>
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
      <main className="text-ink">
        {/* ── 1. Intro ───────────────────────────────────────────────── */}
        <section className="bg-white">
          <div className="max-w-[1120px] mx-auto px-6 md:px-10 py-14 md:py-[80px]">
            <div className={`${MONO} text-[14px] text-text-muted mb-5`}>Ressourceside</div>
            <h1 className={`${H1} max-w-[1000px] mb-8`}>
              AI-værktøjer til journalføring <Marker>for psykologer i Danmark</Marker>
            </h1>
            <div className="max-w-[760px]">
              <p className="font-ptserif text-[18px] leading-[1.6] mb-6">
                Der findes i dag en række AI-værktøjer rettet mod journalføring i sundhedssektoren, nogle bredt, nogle specifikt mod psykologer. Denne side giver et overblik for dig der er privatpraktiserende psykolog i Danmark og overvejer AI som en del af din dokumentation.
              </p>
              <div className="bg-mark text-ink rounded-2xl px-7 py-6 mb-6">
                <div className="font-plexmono text-[13px] mb-3">
                  Det korte svar
                </div>
                <p className="font-ptserif text-[18px] leading-[1.6] m-0">
                  De fleste værktøjer på markedet optager hele sessionen og lader AI&apos;en udlede et journalnotat fra optagelsen. De adskiller sig først og fremmest på, hvor data behandles, og hvor længe lyd opbevares. Et mindre antal værktøjer tager i stedet udgangspunkt i de noter, psykologen selv skriver eller dikterer efter sessionen. Den vigtigste forskel mellem værktøjerne er altså ikke prisen, men hvornår i processen det faglige skøn kommer ind.
                </p>
              </div>
              <p className="font-ptserif text-[17px] leading-[1.6] text-text-muted">
                Siden er ikke en anmeldelse eller en rangliste. Den beskriver, hvad de enkelte værktøjer selv oplyser om sig selv, med kilde og dato for, hvornår oplysningen sidst er kontrolleret. Priser og funktioner ændrer sig ofte i denne branche. Kontakt altid udbyderen direkte for at bekræfte aktuelle vilkår, før du vælger.
              </p>
            </div>
          </div>
        </section>
        {/* ── 2. Oversigtstabel ──────────────────────────────────────── */}
        <section className="bg-grey-200">
          <div className="max-w-[1120px] mx-auto px-6 md:px-10 py-14 md:py-[80px]">
            <div className={`${MONO} text-[14px] text-text-muted mb-5`}>Overblik</div>
            <h2 className={`${H2_SMALL} max-w-[440px]`}>12 værktøjer sammenlignet</h2>
            <p className="font-plexmono text-[12px] text-text-muted text-right mt-8 mb-3">
              Oplysningerne kontrolleres periodisk. Senest december 2026.
            </p>
            <div className="overflow-x-auto -mx-6 px-6 md:mx-0 md:px-0">
              <table className="w-full min-w-[760px] border-collapse">
                <thead>
                  <tr className="border-b-2 border-ink">
                    {[
                      "Værktøj",
                      "Optager session?",
                      "Data og lokation",
                      "Målgruppe",
                      "Pris (vejledende)",
                    ].map((h) => (
                      <th
                        key={h}
                        className="text-left py-3 pr-5 font-plexmono font-normal text-[12px] text-text-muted pb-4 last:pr-0"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tableRows.map((row, i) => (
                    <tr
                      key={row.name}
                      className={`border-b border-rule-dark ${
                        row.isJournalKlar
                          ? "bg-mark"
                          : i % 2 === 1
                          ? "bg-grey-100"
                          : ""
                      }`}
                    >
                      <td
                        className={`py-5 pr-5 text-[15px] font-grotesk align-top ${
                          row.isJournalKlar
                            ? "font-extrabold text-ink"
                            : "font-bold text-ink"
                        }`}
                      >
                        {row.name}
                      </td>
                      <td className="py-5 pr-5 text-[15px] font-ptserif leading-[1.45] align-top">
                        {row.optager}
                      </td>
                      <td className="py-5 pr-5 text-[15px] font-ptserif leading-[1.45] align-top">
                        {row.data}
                      </td>
                      <td className="py-5 pr-5 text-[15px] font-ptserif leading-[1.45] align-top">
                        {row.maalgruppe}
                      </td>
                      <td className="py-5 text-[15px] font-ptserif leading-[1.45] align-top">
                        {row.pris}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="font-plexmono text-[13px] text-text-muted mt-6 max-w-[720px] leading-[1.7]">
              Priserne er gengivet, som udbyderne selv oplyser dem. Nogle er inklusive moms, andre eksklusive, og nogle er oplyst i USD uden omregning. JournalKlars pris er ekskl. moms.
            </p>
            <p className="font-plexmono text-[13px] text-text-muted mt-4 max-w-[720px] leading-[1.7]">
              <span className="font-bold text-ink">CareNote</span> er ikke medtaget i tabellen. Værktøjet udbydes pt. til salg som en færdigudviklet SaaS-platform, og vi kan derfor ikke bekræfte, at det er i aktiv, selvstændig drift. Vi anbefaler ikke et værktøj, hvis aktive drift vi ikke kan bekræfte.
            </p>
          </div>
        </section>
        {/* ── 3. Kort om hvert værktøj ───────────────────────────────── */}
        <section className="bg-white">
          <div className="max-w-[1120px] mx-auto px-6 md:px-10 py-14 md:py-[80px]">
            <div className={`${MONO} text-[14px] text-text-muted mb-5`}>Kort om hvert værktøj</div>
            <h2 className={`${H2_SMALL} max-w-[480px]`}>Hvad udbyderen oplyser om sig selv</h2>
            <div className="mt-10 max-w-[760px] flex flex-col gap-10">
              {toolDetails.map((tool) => (
                <div key={tool.name}>
                  <h3 className="m-0 mb-3 text-ink font-grotesk font-extrabold text-[24px] leading-[1.15] tracking-[-0.03em]">{tool.name}</h3>
                  <p className="font-ptserif text-[18px] leading-[1.6] mb-3">
                    {tool.text}
                  </p>
                  <p className="font-plexmono text-[13px] text-text-muted m-0">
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
        {/* ── 4. Spørgsmål der er værd at stille ────────────────────── */}
        <section className="bg-grey-200">
          <div className="max-w-[1120px] mx-auto px-6 md:px-10 py-14 md:py-[80px]">
            <div className={`${MONO} text-[14px] text-text-muted mb-5`}>Spørgsmål at stille</div>
            <h2 className={`${H2_SMALL} max-w-[600px]`}>
              Spørgsmål der er værd at stille, uanset hvilket værktøj du overvejer
            </h2>
            <div className="mt-10 max-w-[760px] flex flex-col gap-8">

              <div>
                <p className="text-ink font-grotesk font-extrabold text-[20px] leading-[1.2] tracking-[-0.02em] mb-2">
                  Hvor i processen sker den kliniske selektion?
                </p>
                <p className="font-ptserif text-[18px] leading-[1.6] m-0">
                  Nogle værktøjer optager hele sessionen og lader AI&apos;en udlede, hvad der er klinisk relevant. Andre tager udgangspunkt i de noter, du selv allerede har valgt at skrive eller sige højt efter sessionen. Det er en forskel i, hvornår dit faglige skøn kommer ind i processen, ikke kun en forskel i arbejdsgang. Bemærk at flere optagelsesbaserede værktøjer også tilbyder diktering som mulighed, mens enkelte værktøjer slet ikke optager.
                </p>
              </div>

              <div>
                <p className="text-ink font-grotesk font-extrabold text-[20px] leading-[1.2] tracking-[-0.02em] mb-2">
                  Hvor behandles data, og hvor længe opbevares lydoptagelser?
                </p>
                <p className="font-ptserif text-[18px] leading-[1.6] m-0">
                  Opbevaringstider og datalokation varierer markant. Nogle værktøjer gemmer aldrig lyd, andre sletter lyd og transskription efter få timer eller et døgn, andre igen opbevarer transskriptioner i op til 90 dage. Hvis et værktøj optager dine sessioner, er dette en central databeskyttelsesvurdering.
                </p>
              </div>

              <div>
                <p className="text-ink font-grotesk font-extrabold text-[20px] leading-[1.2] tracking-[-0.02em] mb-2">
                  Er værktøjet bygget til dansk sundhedsret, eller tilpasset til den bagefter?
                </p>
                <p className="font-ptserif text-[18px] leading-[1.6] m-0">
                  De fleste værktøjer henviser til GDPR og generelle sundhedsfaglige standarder. Få forholder sig specifikt til, at psykologer fra 1. januar 2026 er omfattet af BEK 1361, eller til overgangsreglerne for forløb startet før den dato.
                </p>
              </div>

              <div>
                <p className="text-ink font-grotesk font-extrabold text-[20px] leading-[1.2] tracking-[-0.02em] mb-2">
                  Er værktøjet psykologspecifikt, eller er psykologer én målgruppe blandt mange?
                </p>
                <p className="font-ptserif text-[18px] leading-[1.6] m-0">
                  Bred sundhedsfaglig tilpasning kan betyde, at skabeloner og sprogbrug er udviklet med andre faggrupper som primært fokus.
                </p>
              </div>

            </div>
          </div>
        </section>
        {/* ── 5. Hvor JournalKlar passer ind ────────────────────────── */}
        <section className="bg-white">
          <div className="max-w-[1120px] mx-auto px-6 md:px-10 py-14 md:py-[80px]">
            <div className={`${MONO} text-[14px] text-text-muted mb-5`}>Hvor JournalKlar passer ind</div>
            <h2 className={`${H2_SMALL} max-w-[520px]`}>Post-session, ikke optagelsesbaseret</h2>
            <div className="mt-8 max-w-[760px]">
              <p className="font-ptserif text-[18px] leading-[1.6] mb-5">
                JournalKlar tager udgangspunkt i dine egne noter eller diktering og strukturerer dem til et journaludkast med BEK 1361 som ramme. Det er en bevidst forskel fra de optagelsesbaserede værktøjer på denne side: hos JournalKlar er optagelse af sessionen slet ikke en del af værktøjet. Selektionen af, hvad der er klinisk relevant, sker hos dig, før AI&apos;en ser materialet.
              </p>
              <p className="font-ptserif text-[18px] leading-[1.6] mb-8">
                Flere af de øvrige værktøjer tilbyder diktering ved siden af optagelse. Forskellen er, at de er optagelsesbaserede som produkt, hvor JournalKlar ikke er det. Du kan altid diktere dine noter, men der er ingen mikrofon der lytter med til sessionen.
              </p>
              <Link
                href="/tilgang"
                className="inline-flex items-center min-h-[56px] px-8 rounded bg-ink text-white font-grotesk font-medium text-[18px] no-underline"
              >
                Læs mere om tilgangen
              </Link>
            </div>
          </div>
        </section>
        {/* ── 6. Ofte stillede spørgsmål ────────────────────────────── */}
        <section className="bg-grey-200">
          <div className="max-w-[1120px] mx-auto px-6 md:px-10 py-14 md:py-[80px]">
            <div className={`${MONO} text-[14px] text-text-muted mb-5`}>Ofte stillede spørgsmål</div>
            <h2 className={`${H2_SMALL} max-w-[440px]`}>Spørgsmål og svar</h2>
            <div className="mt-10 max-w-[760px] flex flex-col gap-8">

              <div>
                <p className="text-ink font-grotesk font-extrabold text-[20px] leading-[1.2] tracking-[-0.02em] mb-2">
                  Hvilke AI-værktøjer til journalføring er bygget specifikt til psykologer i Danmark?
                </p>
                <p className="font-ptserif text-[18px] leading-[1.6] m-0">
                  Voicare har en dedikeret side for psykologer, og Notathuset beskriver sig som udviklet til psykologer. JournalKlar er ligeledes psykologspecifikt. Carelog, Skribler, People&apos;s Doctor og Kira AI nævner psykologer blandt flere faggrupper. De øvrige værktøjer på denne side er bredere sundhedsfaglige platforme, hvor psykologer ikke nævnes særskilt.
                </p>
              </div>

              <div>
                <p className="text-ink font-grotesk font-extrabold text-[20px] leading-[1.2] tracking-[-0.02em] mb-2">
                  Hvad er forskellen på et værktøj der optager sessionen, og et der strukturerer egne noter?
                </p>
                <p className="font-ptserif text-[18px] leading-[1.6] m-0">
                  Optagelsesbaserede værktøjer transskriberer hele samtalen og lader AI&apos;en udlede et udkast derfra. Værktøjer baseret på egne noter eller diktering tager udgangspunkt i det, du selv allerede har valgt at sige eller skrive efter sessionen, og strukturerer det.
                </p>
              </div>

              <div>
                <p className="text-ink font-grotesk font-extrabold text-[20px] leading-[1.2] tracking-[-0.02em] mb-2">
                  Er der AI-værktøjer der specifikt forholder sig til BEK 1361?
                </p>
                <p className="font-ptserif text-[18px] leading-[1.6] m-0">
                  Kun i begrænset omfang. De gennemgåede værktøjer henviser generelt til GDPR og sundhedslovgivning, og enkelte nævner Psykologloven og journalføringsbekendtgørelsen (BEK 1361) ved navn, men vi har ikke fundet nogen, der beskriver, hvordan deres udkast er bygget op efter den, eller forholder sig til overgangen for psykologer pr. 1. januar 2026.
                </p>
              </div>

              <div>
                <p className="text-ink font-grotesk font-extrabold text-[20px] leading-[1.2] tracking-[-0.02em] mb-2">
                  Hvor længe opbevares lydoptagelser typisk?
                </p>
                <p className="font-ptserif text-[18px] leading-[1.6] m-0">
                  Det varierer fra værktøj til værktøj. Nogle oplyser at lyd aldrig gemmes, andre sletter lyd og transskription efter få timer eller et døgn, og andre igen opbevarer transskriptioner i op til 90 dage. Tjek altid den enkelte udbyders egne oplysninger, da dette kan ændre sig.
                </p>
              </div>

              <div>
                <p className="text-ink font-grotesk font-extrabold text-[20px] leading-[1.2] tracking-[-0.02em] mb-2">
                  Skal jeg informere mine klienter om, at jeg bruger AI til journalføring?
                </p>
                <p className="font-ptserif text-[18px] leading-[1.6] m-0">
                  Dette er ikke entydigt reguleret i BEK 1361. Flere udbydere tilbyder informationsmateriale til klienter, og spørgsmålet hænger sammen med den generelle oplysningspligt om behandling af personoplysninger efter GDPR.
                </p>
              </div>

            </div>
          </div>
        </section>
        {/* ── 7. Metode og opdatering ────────────────────────────────── */}
        <section className="bg-white">
          <div className="max-w-[1120px] mx-auto px-6 md:px-10 py-14 md:py-[80px]">
            <div className={`${MONO} text-[14px] text-text-muted mb-5`}>Metode og opdatering</div>
            <div className="max-w-[760px]">
              <p className="font-ptserif text-[18px] leading-[1.6] mb-8">
                Oplysningerne på denne side er indsamlet fra de pågældende virksomheders egne hjemmesider og offentligt tilgængelige sider. Vi har ikke testet værktøjerne, og priser kan variere efter aftaletype, antal brugere og eventuelle kampagner. Linjen over tabellen angiver, hvornår oplysningerne sidst er kontrolleret samlet. Er du udbyder og mener, at en oplysning er forkert eller forældet, er du velkommen til at kontakte os, så retter vi den.
              </p>
              <div className="border-t-2 border-ink pt-6">
                <p className="font-plexmono text-[14px] text-ink mb-3">
                  Opdateringslog
                </p>
                <p className="font-ptserif text-[16px] text-text-muted leading-[1.6] mb-5">
                  December 2026, alle værktøjer gennemgået igen på udbydernes egne sider. Ændret bl.a.: Carelog (pris nu i USD, hosting og sletning oplyst), Skribler (kampagnepris, psykologer nu nævnt), People&apos;s Doctor (ny adresse og nye priser), Kaddio, TerapeutBooking og DokuDok. Oplysninger fra juni, der ikke kunne genfindes, er markeret som sådan og ikke slettet. Juni 2026, side oprettet. 12 værktøjer i oversigten. Optagelses- og datakolonne tilføjet. CareNote udeladt, da værktøjet udbydes til salg og aktiv drift ikke kan bekræftes.
                </p>
                <p className="font-plexmono text-[12px] text-text-muted">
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
