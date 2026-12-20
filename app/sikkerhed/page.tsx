import Link from "next/link";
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
  Marker,
} from "@/components/pages/blocks";

export const metadata = {
  title: "Datasikkerhed og GDPR for psykologpraksis",
  description:
    "Forstå præcist hvad der sker med dine noter. Ingen optagelse, ingen AI-træning, dansk server i Albertslund og databehandleraftale inkluderet.",
  alternates: {
    canonical: "https://www.journalklar.dk/sikkerhed",
  },
  openGraph: {
    title: "Datasikkerhed og GDPR for psykologpraksis · JournalKlar",
    description:
      "Forstå præcist hvad der sker med dine noter. Ingen optagelse, ingen AI-træning, dansk server i Albertslund og databehandleraftale inkluderet.",
    url: "https://www.journalklar.dk/sikkerhed",
  },
};

function Badge({ children, tone = "neutral" }: { children: React.ReactNode; tone?: "neutral" | "mark" | "outline" }) {
  const s = tone === "mark" ? "bg-mark text-ink" : tone === "outline" ? "border border-ink text-ink" : "bg-grey-200 text-text-muted";
  return <span className={`${MONO} inline-block text-[12px] px-2 py-[3px] ${s}`}>{children}</span>;
}

function Dash({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <li className="flex gap-3 font-ptserif text-[18px] leading-[1.45]">
      <span aria-hidden="true" className={dark ? "text-text-soft" : "text-text-muted"}>—</span>
      <span>{children}</span>
    </li>
  );
}

const H3_SM = "m-0 font-grotesk font-extrabold text-[22px] leading-[1.2] tracking-[-0.02em]";

// ─── Data ───────────────────────────────────────────────────────────────

const trustItems = [
  "Ingen optagelse af sessionen",
  "Ingen AI-træning på dine input",
  "Dansk server i Albertslund",
  "Journalnoter gemmes ikke efter generering",
];


const steps: { num: string; title: string; text: string; chip: string }[] = [
  {
    num: "1",
    title: "Du skriver dine noter",
    text: "Du indtaster de oplysninger, du vurderer er relevante for journaludkastet, umiddelbart efter sessionen.",
    chip: "Kun det du selv skriver ind",
  },
  {
    num: "2",
    title: "Noterne sendes krypteret",
    text: "Forbindelsen er beskyttet, så data ikke sendes åbent over nettet.",
    chip: "HTTPS · TLS 1.3",
  },
  {
    num: "3",
    title: "JournalKlar kontrollerer din adgang",
    text: "Systemet tjekker, at du er logget ind og at din konto har adgang til funktionen.",
    chip: "Session-tjek · Adgangskontrol",
  },
  {
    num: "4",
    title: "Noterne sendes til AI-behandling inden for EU",
    text: "En AI-model strukturerer dine noter til et journaludkast. Inputtet bruges kun til at generere, ikke til modeltræning.",
    chip: "AWS Bedrock Sonnet · EU",
  },
  {
    num: "5",
    title: "Udkastet kontrolleres for mulige AI-tilføjelser",
    text: "Et ekstra valideringstrin markerer formuleringer, der ikke tydeligt kan spores til dine noter.",
    chip: "Bedrock Haiku · Hallucinationsvalidering",
  },
  {
    num: "6",
    title: "Du får udkastet tilbage",
    text: "Udkastet vises i din browser. Klientindholdet gemmes ikke i JournalKlar efter genereringen.",
    chip: "No-cache · No-store · hukommelse ryddet",
  },
  {
    num: "7",
    title: "Kun teknisk brugsmetadata gemmes",
    text: "JournalKlar gemmer tidspunkt, svartid og tokenforbrug. Ikke klientnoter. Ikke journaludkast.",
    chip: "userId · svartid · tokens · flag_count",
  },
];

const transcriberItems = [
  "Optager hele sessionen",
  "Transskriberer samtalen",
  "AI'en vælger hvad der er fagligt vigtigt",
  "Mere data i omløb",
  "Fagligt ansvar uklart",
];

const journalklarItems = [
  "Du skriver dine egne noter",
  "Ingen lydoptagelse",
  "Du vælger hvad der er fagligt vigtigt",
  "Mindre data i omløb",
  "Fagligt ansvar hos dig",
];

const systemCards: {
  name: string;
  sub?: string;
  role: string;
  region: string;
  clientData: "midlertidigt" | "ingen";
}[] = [
  {
    name: "JournalKlar-app",
    role: "Generering, adgang og visning af journaludkast",
    region: "Danmark",
    clientData: "midlertidigt",
  },
  {
    name: "Bedrock Sonnet",
    sub: "AWS · AI-generering",
    role: "Omsætter dine noter til et struktureret journaludkast",
    region: "EU",
    clientData: "midlertidigt",
  },
  {
    name: "Bedrock Haiku",
    sub: "AWS · Validering",
    role: "Markerer formuleringer der ikke kan spores til dine noter",
    region: "EU",
    clientData: "midlertidigt",
  },
  {
    name: "PostgreSQL 16",
    sub: "Database",
    role: "Login, abonnement og teknisk brugsmetadata: ingen journalnoter",
    region: "GITC BasisVPS, Danmark",
    clientData: "ingen",
  },
  {
    name: "Alunta / Quickpay",
    sub: "Betaling",
    role: "Abonnementshåndtering og betalingstransaktioner",
    region: "EU · PCI DSS",
    clientData: "ingen",
  },
  {
    name: "GITC BasisVPS",
    sub: "Hosting · Albertslund",
    role: "Infrastruktur, drift og krypteret forbindelse. Klientindhold kun i serverens hukommelse under generering",
    region: "Danmark",
    clientData: "midlertidigt",
  },
];

const gemmerIkke = [
  "Rå journalnoter efter generering",
  "Journaludkast efter generering",
  "Lydoptagelser",
  "Transskriptioner",
  "Klientnavne som selvstændigt register",
  "Terapeutisk samtaleindhold",
];

const gemmes = [
  "Brugerprofil (navn, email)",
  "Login- og sessionsdata",
  "Abonnementsstatus",
  "Brugsmetadata (tidspunkt, svartid, tokenforbrug, flag-antal)",
  "Driftslogs uden klientindhold",
];

const leverandoerer: {
  navn: string;
  rolle: string;
  region: string;
  klientindhold: string;
  dokumentation: { tekst: string; href?: string };
}[] = [
  {
    navn: "GITC ApS",
    rolle: "App, database og infrastruktur",
    region: "Danmark",
    klientindhold: "Midlertidigt",
    dokumentation: {
      tekst: "Datacenter (Adeo Datacenter, Albertslund): ISAE 3402-revisionserklæring",
      href: "https://adeodc.dk/assets/pdf/ISAE-3402-2024.pdf",
    },
  },
  {
    navn: "Amazon Web Services EMEA SARL",
    rolle: "AI-generering (Sonnet) og validering (Haiku)",
    region: "EU",
    klientindhold: "Midlertidigt",
    dokumentation: {
      tekst: "Input bruges ikke til træning · behandling i EU",
      href: "https://aws.amazon.com/bedrock/security-privacy-responsible-ai",
    },
  },
  {
    navn: "Alunta ApS / Quickpay A/S",
    rolle: "Abonnement og betalingstransaktioner",
    region: "EU",
    klientindhold: "Ingen",
    dokumentation: {
      tekst: "PCI DSS",
    },
  },
  {
    navn: "Resend (Plus Five Five, Inc.)",
    rolle: "Mails om konto og abonnement",
    region: "EU",
    klientindhold: "Ingen",
    dokumentation: {
      tekst: "Afsendelse fra EU (Irland)",
    },
  },
];

// ─── Page ────────────────────────────────────────────────────────────────

const garantiTones = ["bg-mark text-ink", "bg-ink text-white border-2 border-white", "bg-grey-200 text-ink", "bg-white text-ink border-2 border-ink"];

export default function SikkerhedPage() {
  return (
    <>
      <Nav />
      <main>
        {/* 1. Åbning */}
        <section className="bg-ink text-white">
          <div className={`${WRAP} pt-14 pb-16 md:pt-20 md:pb-[88px] flex flex-col gap-12`}>
            <div className="flex flex-col gap-8 max-w-[1000px]">
              <div className={`${MONO} text-[14px] text-text-soft`}>Data og fortrolighed</div>
              <h1 className={`${H1} text-white`}>
                Sikkerhed, fortrolighed og data <Marker dark>på jordnær dansk</Marker>
              </h1>
              <p className={`${LEAD} max-w-[760px]`}>
                JournalKlar er bygget til psykologer, der arbejder med fortrolige klientoplysninger. Du skal kunne forstå, hvad der sker med dine data, ikke bare have tillid til, at vi håndterer det.
              </p>
            </div>
            <div className="flex flex-col gap-5">
              <div className={`${MONO} text-[14px] text-text-soft`}>Fire garantier</div>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
                {trustItems.map((item, i) => (
                  <div
                    key={item}
                    className={`${garantiTones[i]} rounded-2xl p-6 min-h-[160px] flex items-end font-grotesk font-extrabold text-[24px] leading-[1.1] tracking-[-0.03em]`}
                  >
                    {item}
                  </div>
                ))}
              </div>
              <p className={`${MONO} m-0 text-[13px] text-text-soft`}>Drift i Danmark · AI-behandling i EU</p>
            </div>
            <div className="border-t border-rule-dark pt-8 max-w-[760px] flex flex-col gap-3">
              <p className="m-0 font-ptserif text-[22px] leading-[1.5]">
                &ldquo;Det her er vores forsøg på at gøre det ordentligt. Vi håber, det mærkes.&rdquo;
              </p>
              <p className={`${MONO} m-0 text-[14px] text-text-soft`}>Lars Mullert Pedersen, grundlægger af JournalKlar</p>
            </div>
          </div>
        </section>

        {/* 2. Dataminimering */}
        <section className="bg-white">
          <div className={`${WRAP} ${SECTION_Y} flex flex-col gap-10`}>
            <div className="flex flex-col gap-5 max-w-[820px]">
              <h2 className={`${H2} text-ink`}>JournalKlar optager <Marker>ikke samtalen.</Marker></h2>
              <p className={LEAD}>Mange AI-værktøjer til sundhedsfaglig dokumentation starter med at optage eller transskribere hele samtalen. JournalKlar er bygget anderledes.</p>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="bg-ink text-white rounded-2xl p-7 md:p-8 flex flex-col gap-6">
                <div className={`${MONO} text-[14px] text-text-soft`}>JournalKlar</div>
                <ul className="m-0 p-0 list-none flex flex-col gap-4">
                  {journalklarItems.map((item) => (
                    <Dash key={item} dark>{item}</Dash>
                  ))}
                </ul>
              </div>
              <div className="bg-white text-ink border-2 border-ink rounded-2xl p-7 md:p-8 flex flex-col gap-6">
                <div className={`${MONO} text-[14px] text-text-muted`}>Transskriptionsbaseret AI</div>
                <ul className="m-0 p-0 list-none flex flex-col gap-4">
                  {transcriberItems.map((item) => (
                    <Dash key={item}>{item}</Dash>
                  ))}
                </ul>
              </div>
            </div>
            <p className="m-0 max-w-[900px] font-grotesk font-extrabold text-[clamp(24px,2.6vw,36px)] leading-[1.15] tracking-[-0.03em] text-ink">
              Det er ikke kun et teknisk valg. Det er et psykologfagligt valg om dataminimering, fagligt ansvar og respekt for klientens fortrolighed.
            </p>
          </div>
        </section>

        {/* 3. Der er ikke noget at hacke */}
        <section className="bg-ink text-white">
          <div className={`${WRAP} ${SECTION_Y} flex flex-col gap-10`}>
            <div className={`${MONO} text-[14px] text-text-soft`}>Ingen data at hacke</div>
            <h2 className={`${H2} text-white`}>Der er ikke noget at hacke.</h2>
            <div className="max-w-[760px] flex flex-col gap-5">
              <p className={BODY}>De fleste datasikkerhedsproblemer opstår fordi følsomme oplysninger er gemt et sted. Hos en leverandør, i en database, i en log.</p>
              <p className={BODY}>JournalKlar er bygget anderledes.</p>
              <p className={BODY}>Dine noter sendes til JournalKlar for at generere et udkast. Når udkastet er leveret, fjernes klientindholdet fra serveren. Der er ingen database med journalnotater. Der er ingen log med klientoplysninger. Klientindhold gemmes ikke som journalindhold efter generering.</p>
              <p className={BODY}>Den mest effektive beskyttelse af klientoplysninger er JournalKlars tilgang: at undlade at gemme dem.</p>
            </div>
          </div>
        </section>

        {/* 4. Verificerbar beskyttelse */}
        <section className="bg-grey-200">
          <div className={`${WRAP} ${SECTION_Y} flex flex-col gap-10`}>
            <div className="flex flex-col gap-4">
              <div className={`${MONO} text-[14px] text-text-muted`}>Verificerbar beskyttelse</div>
              <h2 className={`${H2_SMALL}`}>Sådan ved du, at det passer</h2>
            </div>
            <div className="max-w-[760px] flex flex-col gap-5">
              <p className={BODY}>Du skal ikke bare tage vores ord for det. De vigtigste løfter på denne side, at dine noter fjernes efter hver generering, at der ikke ligger klientindhold i logfiler, og at forsøg på at manipulere systemet afvises inden noterne sendes videre, er bygget ind som faste, automatiske tjek i koden.</p>
              <p className={BODY}>Tjekkene køres hver gang JournalKlar opdateres. Beskyttelsen afhænger altså ikke af, om nogen husker at gøre det rigtigt i en travl hverdag. Den er en del af måden systemet er bygget på.</p>
            </div>
          </div>
        </section>

        {/* 5. Hvad sker der */}
        <section id="noter" className="bg-white">
          <div className={`${WRAP} ${SECTION_Y} flex flex-col gap-10`}>
            <div className="flex flex-col gap-5 max-w-[820px]">
              <h2 className={`${H2_SMALL}`}>Hvad sker der, når du genererer et journaludkast?</h2>
              <p className={LEAD}>
                Syv trin: fra du skriver dine noter til udkastet er genereret og klientindholdet er fjernet fra serveren.
              </p>
            </div>
            <ol className="m-0 p-0 list-none">
              {steps.map(({ num, title, text, chip }) => (
                <li key={num} className="border-t-2 border-ink py-6 flex flex-col gap-3 md:flex-row md:gap-x-10">
                  <div className="flex gap-5 md:flex-[1_1_380px]">
                    <span className={`${MONO} text-[15px] font-medium bg-mark text-ink w-8 h-8 shrink-0 flex items-center justify-center`}>{num}</span>
                    <h3 className="m-0 text-ink font-grotesk font-extrabold text-[22px] md:text-[24px] leading-[1.2] tracking-[-0.025em]">{title}</h3>
                  </div>
                  <div className="md:flex-[1.3_1_380px] flex flex-col gap-3">
                    <p className="m-0 font-ptserif text-[18px] leading-[1.55]">{text}</p>
                    <span className={`${MONO} text-[13px] text-text-muted`}>{chip}</span>
                  </div>
                </li>
              ))}
              <li className="border-t-2 border-ink" />
            </ol>
          </div>
        </section>

        {/* 6. Opbevaring */}
        <section className="bg-grey-200">
          <div className={`${WRAP} ${SECTION_Y} flex flex-col gap-10`}>
            <h2 className={`${H2_SMALL}`}>Hvad gemmes, og hvad gemmes ikke?</h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="bg-mark text-ink rounded-2xl p-7 md:p-8 flex flex-col gap-6">
                <div className={`${MONO} text-[14px]`}>Gemmes ikke</div>
                <ul className="m-0 p-0 list-none flex flex-col gap-4">
                  {gemmerIkke.map((item) => (
                    <Dash key={item}>{item}</Dash>
                  ))}
                </ul>
              </div>
              <div className="bg-white text-ink border-2 border-ink rounded-2xl p-7 md:p-8 flex flex-col gap-6">
                <div className={`${MONO} text-[14px] text-text-muted`}>Gemmes</div>
                <ul className="m-0 p-0 list-none flex flex-col gap-4">
                  {gemmes.map((item) => (
                    <Dash key={item}>{item}</Dash>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 7. Systemoverblik */}
        <section className="bg-white">
          <div className={`${WRAP} ${SECTION_Y} flex flex-col gap-10`}>
            <div className="flex flex-col gap-5 max-w-[820px]">
              <h2 className={`${H2_SMALL}`}>Hvem rører data?</h2>
              <p className={LEAD}>De systemer der behandler data, hvad de bruges til, og om klientindhold indgår.</p>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {systemCards.map((card) => (
                <div key={card.name} className="border-2 border-ink rounded-2xl p-6 md:p-7 flex flex-col gap-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className={`${H3_SM} text-ink`}>{card.name}</div>
                      {card.sub && <div className={`${MONO} text-[13px] text-text-muted mt-1`}>{card.sub}</div>}
                    </div>
                    <Badge tone={card.clientData === "ingen" ? "neutral" : "mark"}>
                      {card.clientData === "ingen" ? "Ingen" : "Midlertidigt"}
                    </Badge>
                  </div>
                  <p className="m-0 font-ptserif text-[17px] leading-[1.5]">{card.role}</p>
                  <div className={`${MONO} text-[13px] text-text-muted`}>{card.region}</div>
                </div>
              ))}
            </div>
            <p className={`${MONO} m-0 text-[13px] text-text-muted`}>
              &quot;Midlertidigt&quot; indikerer at klientindhold behandles under selve genereringen og ikke gemmes bagefter.
            </p>
          </div>
        </section>

        {/* 8. Underleverandører */}
        <section className="bg-grey-200">
          <div className={`${WRAP} ${SECTION_Y} flex flex-col gap-10`}>
            <div className="flex flex-col gap-5 max-w-[820px]">
              <div className={`${MONO} text-[14px] text-text-muted`}>Leverandørgennemgang</div>
              <h2 className={`${H2_SMALL}`}>Underleverandører</h2>
              <p className={LEAD}>To leverandører behandler klientindhold som en del af JournalKlar: GITC (drift) og AWS (selve AI-genereringen). Hverken Alunta, Quickpay eller Resend modtager klientoplysninger. Certificeringer og vilkår kan verificeres direkte hos leverandøren via linkene nedenfor.</p>
            </div>
            <div className="overflow-x-auto">
              <div className="min-w-[760px] bg-white border-2 border-ink">
                <div className="grid grid-cols-[1.8fr_2.2fr_1.2fr_1fr_1.8fr]">
                  {["Leverandør", "Rolle", "Region", "Klientindhold", "Dokumentation"].map((h) => (
                    <div key={h} className={`${MONO} px-5 py-3 text-[12px] text-text-muted bg-grey-200`}>{h}</div>
                  ))}
                </div>
                {leverandoerer.map((row) => (
                  <div key={row.navn} className="grid grid-cols-[1.8fr_2.2fr_1.2fr_1fr_1.8fr] border-t-2 border-ink">
                    <div className="px-5 py-4 font-grotesk font-extrabold text-[16px] leading-[1.3] text-ink">{row.navn}</div>
                    <div className="px-5 py-4 font-ptserif text-[16px] leading-[1.5]">{row.rolle}</div>
                    <div className="px-5 py-4"><Badge>{row.region}</Badge></div>
                    <div className="px-5 py-4"><Badge tone={row.klientindhold === "Ingen" ? "neutral" : "mark"}>{row.klientindhold}</Badge></div>
                    <div className="px-5 py-4 font-ptserif text-[15px] leading-[1.5]">
                      {row.dokumentation.href ? (
                        <a href={row.dokumentation.href} target="_blank" rel="noopener noreferrer" className="text-ink underline underline-offset-4">
                          {row.dokumentation.tekst}
                        </a>
                      ) : (
                        <span className="text-text-muted">{row.dokumentation.tekst}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <p className={`${MONO} m-0 text-[13px] text-text-muted max-w-[760px]`}>
              ISAE 3402 er en uafhængig revisionserklæring, ikke en certificering. Erklæringen omfatter datacenteret (Adeo Datacenter), ikke GITC som selskab.
            </p>
          </div>
        </section>

        {/* 9. Dokumentation */}
        <section id="databehandleraftale" className="bg-mark text-ink">
          <div className={`${WRAP} py-16 md:py-20 flex flex-col gap-8`}>
            <div className={`${MONO} text-[14px]`}>Dokumentation</div>
            <h2 className={`${H2} text-ink max-w-[1000px]`}>Databehandleraftalen underskrives inden brug.</h2>
            <div className="max-w-[760px] flex flex-col gap-5">
              <p className={BODY}>Inden du går i gang med JournalKlar, underskrives en databehandleraftale. Den beskriver præcist, hvad der sker med data, og hvad der ikke sker.</p>
              <p className={BODY}>Aftalen dækker: behandlingsformål, datatyper, behandlingsgrundlag (GDPR art. 28), underleverandørernes rolle, opbevaringsperiode og slettepolitik. Du kan vise den til din fagforening eller den du samarbejder med om GDPR.</p>
            </div>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
              <Link
                href="/databehandleraftale"
                className="inline-flex items-center min-h-[56px] px-8 rounded bg-ink text-white font-grotesk font-medium text-[18px] no-underline"
              >
                Læs databehandleraftalen
              </Link>
              <Link href="/faq" className={`${MONO} text-[15px] text-ink underline underline-offset-4`}>
                Har du spørgsmål? Se alle svar →
              </Link>
            </div>
            <p className={`${MONO} m-0 text-[13px]`}>Senest opdateret: december 2026</p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
