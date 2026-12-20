import Nav from "@/components/sections/Nav";
import Footer from "@/components/sections/Footer";
import Link from "next/link";
import Image from "next/image";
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
  Columns,
  Row,
} from "@/components/pages/blocks";

function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Lars Mullert Pedersen",
  "jobTitle": "Psykolog og grundlægger",
  "description": "Psykolog i Region Nordjylland. Cand.psych., Aalborg Universitet 2025. Grundlægger af JournalKlar.",
  "image": "https://www.journalklar.dk/lars-mullert-pedersen.jpg",
  "url": "https://www.journalklar.dk/om",
  "email": "lars@journalklar.dk",
  "alumniOf": {
    "@type": "CollegeOrUniversity",
    "name": "Aalborg Universitet",
  },
  "worksFor": [
    {
      "@type": "Organization",
      "name": "Region Nordjylland",
    },
    {
      "@type": "Organization",
      "name": "JournalKlar",
      "url": "https://www.journalklar.dk",
    },
  ],
};

export const metadata = {
  title: { absolute: "Om JournalKlar: psykolog bag produktet" },
  description:
    "JournalKlar er bygget af Lars Mullert Pedersen, cand.psych. fra Aalborg Universitet. Et journalnotatværktøj lavet af en psykolog til psykologer.",
  alternates: {
    canonical: "https://www.journalklar.dk/om",
  },
  openGraph: {
    title: "Om JournalKlar: psykolog bag produktet",
    description:
      "JournalKlar er bygget af Lars Mullert Pedersen, cand.psych. fra Aalborg Universitet. Et journalnotatværktøj lavet af en psykolog til psykologer.",
    url: "https://www.journalklar.dk/om",
  },
};

// ─── Data ───────────────────────────────────────────────────────────────

const gennemsigtighed = [
  {
    title: "Tilgang",
    text: "Læs JournalKlars faglige tilgang til AI og journalføring.",
    href: "/tilgang",
  },
  {
    title: "Sikkerhed",
    text: "Se hvordan klientindhold, drift og underleverandører håndteres.",
    href: "/sikkerhed",
  },
  {
    title: "FAQ",
    text: "Få svar på de mest praktiske og kritiske spørgsmål.",
    href: "/faq",
  },
  {
    title: "Kontakt",
    text: "Skriv direkte, hvis noget er uklart.",
    href: "mailto:lars@journalklar.dk",
  },
  {
    title: "Artikler",
    text: "Faglige gennemgange af journalføringskrav, BEK 1361 og AI i psykologpraksis.",
    href: "/blog",
    linkText: "Læs artikler",
  },
];

// ─── Page ────────────────────────────────────────────────────────────────

export default function OmPage() {
  return (
    <>
      <JsonLd data={personSchema} />
      <Nav />
      <main>
        {/* 1. Åbning */}
        <section className="bg-white">
          <div className={`${WRAP} pt-14 pb-16 md:pt-20 md:pb-[88px] flex flex-col gap-10`}>
            <div className="flex flex-col gap-9 md:flex-row md:items-stretch md:gap-16">
              <div className="md:flex-[1.5_1_0] flex flex-col gap-9">
                <div className={`${MONO} text-[14px] text-text-muted`}>Psykologen bag værktøjet</div>
                <h1 className={H1}>
                  Et dansk fagværktøj <Marker>med en psykolog bag.</Marker>
                </h1>
                <p className={LEAD}>
                  JournalKlar er udviklet af Lars Mullert Pedersen, psykolog, som et specialiseret værktøj til privatpraktiserende psykologers journalføringsarbejde.
                </p>
              </div>
              <div className="md:flex-[1_1_0] bg-ink text-white rounded-2xl overflow-hidden flex flex-col">
                <Image
                  src="/lars-mullert-pedersen.jpg"
                  alt="Lars Mullert Pedersen"
                  width={1000}
                  height={1333}
                  priority
                  sizes="(min-width: 768px) 420px, 100vw"
                  className="block w-full h-auto"
                />
                <div className="flex flex-col gap-1 p-7 md:p-8">
                  <div className="font-grotesk font-extrabold text-[22px] tracking-[-0.02em]">Lars Mullert Pedersen</div>
                  <div className={`${MONO} text-[14px] leading-[1.6] text-text-soft`}>Psykolog i Region Nordjylland</div>
                  <div className={`${MONO} text-[14px] leading-[1.6] text-text-soft`}>Cand.psych., Aalborg Universitet</div>
                  <div className={`${MONO} text-[14px] leading-[1.6] text-text-soft`}>Grundlægger af JournalKlar</div>
                  <div className={`${MONO} text-[14px] leading-[1.6] text-text-soft`}>Aalborg, Danmark</div>
                </div>
              </div>
            </div>
            <p className={`${MONO} m-0 text-[14px] text-text-muted`}>
              Ingen optagelse af sessionen · Server i Albertslund · Altid et udkast
            </p>
          </div>
        </section>

        {/* 2. Personen bag */}
        <section className="bg-ink text-white">
          <div className={`${WRAP} ${SECTION_Y} flex flex-col gap-10`}>
            <h2 className={`${H2} text-white max-w-[900px]`}>Jeg er psykolog, og uddannet bager.</h2>
            <Columns>
              <div className="flex flex-col gap-5">
                <p className={BODY}>Jeg er uddannet bager, men fik melallergi. Derfor skulle jeg skifte karriere, og efter forskellige erfaringer fra arbejdslivet, endte jeg som psykolog.</p>
                <p className={BODY}>Det har ikke været den lige vej, men alligevel hænger det sammen.</p>
                <p className={BODY}>I bagerfaget lærer man hurtigt, at gode hjælpemidler ikke erstatter faglig fornemmelse. En maskine kan ælte. En ovn kan holde temperaturen. En opskrift kan give retning. Men den faglige vurdering ligger stadig i hænderne, blikket og erfaringen: hvordan dejen føles, hvordan den hæver, hvornår noget er klar, og hvornår man skal justere.</p>
                <p className={BODY}>Den erfaring har fulgt mig.</p>
              </div>
              <div className="flex flex-col gap-5">
                <p className={BODY}>Teknologi kan være en stor hjælp. Men den skal placeres rigtigt. Det gælder også i psykologisk praksis.</p>
                <p className={BODY}>Jeg har selv oplevet, hvor brugbar AI kan være til afgrænsede opgaver. Når opgaven er tydelig og ansvaret for vurderingen stadig ligger hos mennesket, kan AI være et stærkt arbejdsredskab.</p>
                <p className={BODY}>Men jeg blev kritisk, da jeg begyndte at se AI-journalværktøjer hvor hele sessionen optages, transskriberes og bearbejdes af en model der udvælger det vigtige fra en fortrolig terapeutisk samtale.</p>
                <p className={BODY}>Ikke kun på grund af datasikkerhed. Men fordi det rejser et fagligt spørgsmål:</p>
              </div>
            </Columns>
            <div className="flex flex-col gap-5 max-w-[900px]">
              <p className="m-0 font-grotesk font-extrabold text-[clamp(28px,3.6vw,48px)] leading-[1.1] tracking-[-0.035em]">
                <Marker dark>Hvem skal lave den faglige vurdering og udvælgelse af, hvad der var vigtigt i samtalen?</Marker>
              </p>
              <p className="m-0 font-ptserif text-[20px] leading-[1.6]">Det skal du, selvfølgelig. Det er derfor JournalKlar starter med dine noter.</p>
            </div>
          </div>
        </section>

        {/* 3. Hvorfor JournalKlar findes */}
        <section className="bg-grey-200">
          <div className={`${WRAP} ${SECTION_Y} flex flex-col gap-10`}>
            <h2 className={`${H2_SMALL} max-w-[1000px]`}>
              Vi er blevet dårligere til at finde vej, fordi vi bruger GPS. Vi er blevet dårligere til hovedregning, fordi vi bruger lommeregner.
            </h2>
            <Columns>
              <div className="flex flex-col gap-5">
                <p className={BODY}>Det er ikke et argument mod teknologi. Men det er et spørgsmål vi bør stille til AI i psykologers journalarbejde.</p>
                <p className={BODY}>En klassisk tech-founder ser journalføring som et effektiviseringsproblem, der gælder alle sundhedsfagpersoner. Jeg kan ikke sige, hvad der er rigtigt for andre fag, men for psykologer er efterbehandlingen af en session (der hvor du samler op, udvælger og formulerer din forståelse af klienten) ikke sekretærarbejde. Det er faglig efterbehandling. Det er en faglig muskel, vi ikke bevidst bør lade sygne hen.</p>
              </div>
              <div className="flex flex-col gap-5">
                <p className="m-0 font-grotesk font-extrabold text-[clamp(24px,2.6vw,34px)] leading-[1.15] tracking-[-0.03em]">
                  Derfor starter JournalKlar med dine egne noter. Ikke med en optagelse.
                </p>
              </div>
            </Columns>
          </div>
        </section>

        {/* 4. Gennemsigtighed */}
        <section className="bg-white">
          <div className={`${WRAP} ${SECTION_Y} flex flex-col gap-8`}>
            <h2 className={`${H2_SMALL} max-w-[900px]`}>Det skal være nemt at finde ud af, hvem du køber noget af.</h2>
            <p className={`${LEAD} max-w-[820px]`}>Når man bruger et AI-værktøj i psykologisk praksis bør afsenderen ikke være uklar. Du kan læse om den faglige tilgang, sikkerheden og databehandlingen, og du er altid velkommen til at skrive direkte, hvis noget er uklart.</p>
            <div className="flex flex-col">
              {gennemsigtighed.map(({ title, text, href, linkText = "Læs mere" }) => (
                <Row key={title} title={title} href={href} linkText={linkText}>
                  {text}
                </Row>
              ))}
              <div className="border-t-2 border-ink" />
            </div>
          </div>
        </section>

        {/* 5. Afslutning */}
        <section className="bg-mark text-ink">
          <div className={`${WRAP} py-16 md:py-20 flex flex-col gap-8`}>
            <div className={`${MONO} text-[14px]`}>Afslutning</div>
            <h2 className={`${H2} text-ink max-w-[900px]`}>Bygget tæt på den praksis det skal bruges i.</h2>
            <div className="max-w-[760px] flex flex-col gap-5">
              <p className="m-0 font-ptserif text-[clamp(20px,2.2vw,26px)] leading-[1.5]">&ldquo;Jeg har ikke bygget JournalKlar for at gøre journalføring automatisk. Jeg har udviklet systemet, fordi jeg mener, at vi har brug for værktøjer, der tager både dokumentationsbyrden og psykologfagligheden alvorligt, på samme tid.&rdquo;</p>
              <p className={`${MONO} m-0 text-[15px]`}>Lars Mullert Pedersen</p>
            </div>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
              <Link
                href="/tilgang"
                className="inline-flex items-center min-h-[56px] px-8 rounded bg-ink text-white font-grotesk font-medium text-[18px] no-underline"
              >
                Læs tilgangen
              </Link>
              <Link href="/sikkerhed" className={`${MONO} text-[15px] text-ink underline underline-offset-4`}>
                Se sikkerhed og data →
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
