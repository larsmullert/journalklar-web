import Nav from "@/components/sections/Nav";
import Footer from "@/components/sections/Footer";

export const metadata = {
  title: "Privatlivspolitik",
  description: "Privatlivspolitik for JournalKlar: vi behandler kontodata, abonnement og teknisk brugsmetadata. Klientindhold behandles ikke som journalindhold.",
  alternates: {
    canonical: "https://www.journalklar.dk/privatlivspolitik",
  },
  openGraph: {
    url: "https://www.journalklar.dk/privatlivspolitik",
  },
};

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-grotesk font-extrabold text-[26px] md:text-[30px] leading-[1.1] tracking-[-0.03em] text-ink mt-14 mb-5 border-t-2 border-ink pt-6">
      {children}
    </h2>
  );
}

function ContextHeading({ children }: { children: React.ReactNode }) {
  return (
    <div className="mt-14 mb-6 border-t-2 border-ink pt-5">
      <p className="font-plexmono text-[14px] text-text-muted m-0 mb-2">Gælder for</p>
      <h2 className="m-0 font-grotesk font-extrabold text-[clamp(28px,3.4vw,40px)] leading-[1.08] tracking-[-0.035em] text-ink">
        {children}
      </h2>
    </div>
  );
}

function SubHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="font-grotesk font-extrabold text-[19px] text-ink tracking-[-0.02em] mt-8 mb-3">
      {children}
    </h3>
  );
}

function Body({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-ptserif text-[18px] text-ink leading-[1.65] mb-4">
      {children}
    </p>
  );
}

function DataRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[160px_1fr] gap-4 py-3 border-b border-rule-dark">
      <span className="font-plexmono text-[13px] text-text-muted self-start pt-0.5">{label}</span>
      <span className="font-ptserif text-[16px] text-ink leading-[1.6]">{value}</span>
    </div>
  );
}

function DataTable({ children }: { children: React.ReactNode }) {
  return <div className="border-t border-rule-dark mb-6">{children}</div>;
}

function Table({ headers, rows }: { headers: string[]; rows: string[][] }) {
  return (
    <div className="overflow-x-auto mb-6">
      <table className="w-full border-collapse font-ptserif text-[16px]">
        <thead>
          <tr className="border-b border-rule-dark">
            {headers.map((h) => (
              <th
                key={h}
                className="text-left font-plexmono font-normal text-text-muted text-[12px] py-3 pr-6 last:pr-0"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-b border-rule-dark last:border-0">
              {row.map((cell, j) => (
                <td key={j} className="text-ink leading-[1.55] py-3 pr-6 last:pr-0 align-top">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function PrivatlivspolitikPage() {
  return (
    <>
      <Nav />
      <main>
        <section className="bg-white">
          <div className="max-w-[1120px] mx-auto px-6 md:px-10 pt-14 pb-20 md:pt-20 md:pb-[112px]">
            <div className="max-w-[720px]">

              <h1 className="m-0 mb-8 text-ink font-grotesk font-extrabold text-[clamp(38px,5.2vw,72px)] leading-[1.02] tracking-[-0.045em]">Privatlivspolitik</h1>

              <p className="font-ptserif text-[20px] md:text-[22px] text-ink leading-[1.55] mb-4">
                Denne politik beskriver hvordan vi behandler personoplysninger i forbindelse
                med journalklar.dk og app.journalklar.dk. Vi behandler kun det vi har brug for,
                og vi sælger ikke data til tredjeparter.
              </p>
              <p className="font-ptserif text-[18px] text-ink leading-[1.65] mb-0">
                Et vigtigt skel: journalklar.dk (marketingsitet) og app.journalklar.dk (appen)
                behandler meget forskellig data, og involverer forskellige leverandører.
                Vi har forsøgt at gøre det tydeligt nedenfor.
              </p>

              {/* ── Dataansvarlig ── */}
              <SectionHeading>Dataansvarlig</SectionHeading>
              <address className="font-ptserif text-[18px] text-ink leading-[1.65] not-italic mb-4">
                Lars Mullert<br />
                CVR: 35949542<br />
                Anneberghøj 1,1<br />
                9000 Aalborg<br />
                Danmark<br />
                <a href="mailto:lars@journalklar.dk" className="text-ink underline underline-offset-4">
                  lars@journalklar.dk
                </a>
              </address>
              <Body>
                <strong className="font-bold text-ink">Bemærkning om appen:</strong> Når du som psykolog bruger JournalKlar til at strukturere
                noter om dine klienter, er du dataansvarlig for klientdata. JournalKlar er
                databehandler. Det reguleres af databehandleraftalen der underskrives ved oprettelse.
              </Body>

              {/* ── journalklar.dk ── */}
              <ContextHeading>journalklar.dk · marketingsitet</ContextHeading>

              <SubHeading>Besøgsstatistik</SubHeading>
              <DataTable>
                <DataRow label="Hvad" value="Anonymiserede besøgsdata (sidevisninger, trafikkilde, enhedstype)." />
                <DataRow label="Formål" value="Forstå hvordan marketingsitet bruges så vi kan forbedre det." />
                <DataRow label="Retsgrundlag" value="Samtykke (GDPR art. 6, stk. 1, litra a)." />
                <DataRow label="Opbevaring" value="14 måneder (styret af Google Analytics)." />
                <DataRow label="Bemærkning" value="Behandles kun hvis du har accepteret statistikcookies. Google Ireland Limited er delvist selvstændig dataansvarlig, ikke udelukkende vores databehandler." />
              </DataTable>

              <SubHeading>Tilmelding og betaling</SubHeading>
              <DataTable>
                <DataRow label="Hvad" value="Navn, e-mailadresse, betalingsoplysninger." />
                <DataRow label="Formål" value="Oprette og administrere abonnement, sende kvitteringer." />
                <DataRow label="Retsgrundlag" value="Opfyldelse af aftale (GDPR art. 6, stk. 1, litra b)." />
                <DataRow label="Opbevaring" value="Abonnementets varighed + 5 år (bogføringsloven)." />
                <DataRow label="Bemærkning" value="Kortoplysninger håndteres udelukkende af Quickpay og gemmes aldrig hos os." />
              </DataTable>

              <SubHeading>Direkte henvendelser</SubHeading>
              <DataTable>
                <DataRow label="Hvad" value="Navn og e-mailadresse når du skriver til os." />
                <DataRow label="Formål" value="Besvare henvendelsen." />
                <DataRow label="Retsgrundlag" value="Legitim interesse (GDPR art. 6, stk. 1, litra f)." />
                <DataRow label="Opbevaring" value="Slettes når henvendelsen er afsluttet og ikke længere relevant." />
              </DataTable>

              {/* ── Leverandører marketingsite ── */}
              <SectionHeading>Leverandører · journalklar.dk</SectionHeading>
              <Body>Følgende tredjepart modtager data i forbindelse med journalklar.dk:</Body>
              <Table
                headers={["Leverandør", "Formål", "Data", "Region"]}
                rows={[
                  ["Google Ireland Limited", "Besøgsstatistik (kun ved samtykke)", "Anonymiserede besøgsdata", "EU"],
                  ["Alunta ApS", "Abonnementsadministration", "Navn, email, abonnementsstatus", "Danmark"],
                  ["Quickpay A/S", "Betalingsformidling", "Betalingsoplysninger", "Danmark"],
                ]}
              />
              <Body>
                Google Ireland Limited er ikke en traditionel databehandler, de er delvist
                selvstændig dataansvarlig for data indsamlet via Google Analytics.
              </Body>

              {/* ── app.journalklar.dk ── */}
              <ContextHeading>app.journalklar.dk · appen</ContextHeading>

              <SubHeading>Journalnoter og udkast</SubHeading>
              <DataTable>
                <DataRow label="Hvad" value="De noter du selv skriver i appen." />
                <DataRow label="Formål" value="Generere et struktureret journaludkast." />
                <DataRow label="Retsgrundlag" value="Opfyldelse af aftale (GDPR art. 6, stk. 1, litra b)." />
                <DataRow label="Opbevaring" value="Ingen. Dine noter behandles og slettes uden logning. Klientindhold gemmes ikke, logges ikke og bruges ikke til AI-træning." />
              </DataTable>

              <SubHeading>Brugsmetadata</SubHeading>
              <DataTable>
                <DataRow label="Hvad" value="Tidspunkt, svartid, tokenforbrug, flag-antal." />
                <DataRow label="Formål" value="Drift, fejlfinding og fakturering." />
                <DataRow label="Retsgrundlag" value="Legitim interesse (GDPR art. 6, stk. 1, litra f)." />
                <DataRow label="Opbevaring" value="12 måneder." />
                <DataRow label="Bemærkning" value="Ingen klientindhold indgår i metadata." />
              </DataTable>

              <SubHeading>Brugerprofil</SubHeading>
              <DataTable>
                <DataRow label="Hvad" value="Navn, e-mailadresse, abonnementsstatus." />
                <DataRow label="Formål" value="Login, adgangskontrol og abonnementsstyring." />
                <DataRow label="Retsgrundlag" value="Opfyldelse af aftale (GDPR art. 6, stk. 1, litra b)." />
                <DataRow label="Opbevaring" value="Abonnementets varighed + 5 år (bogføringsloven)." />
              </DataTable>

              {/* ── Leverandører app ── */}
              <SectionHeading>Leverandører · app.journalklar.dk</SectionHeading>
              <Body>
                Følgende leverandører behandler data som en del af appen.
                Ingen af disse leverandører modtager data fra journalklar.dk (marketingsitet).
              </Body>
              <Table
                headers={["Leverandør", "Rolle", "Klientindhold", "Region"]}
                rows={[
                  ["GITC ApS", "Serverhosting, database, backup", "Ingen", "Albertslund, Danmark"],
                  ["UpCloud Oy (GITC's underleverandør)", "Krypteret backupkopi", "Ingen", "Lagring i Ballerup, Danmark"],
                  ["AWS EMEA SARL", "AI-behandling via Bedrock (EU)", "Midlertidigt under generering", "EU"],
                  ["Alunta ApS", "Abonnementsadministration", "Ingen", "Danmark"],
                  ["Quickpay A/S", "Betalingsformidling", "Ingen", "Danmark"],
                ]}
              />
              <Body>
                "Midlertidigt" betyder at klientindhold behandles under selve genereringen
                og ikke gemmes bagefter. AWS træner ikke modeller på input.
                Vi har databehandleraftaler med GITC, AWS og Alunta.
              </Body>

              {/* ── Rettigheder ── */}
              <SectionHeading>Dine rettigheder</SectionHeading>
              <Body>Du har efter GDPR ret til at:</Body>
              <ul className="font-ptserif text-[18px] text-ink leading-[1.65] space-y-1 list-none p-0 mb-4">
                <li>— Få indsigt i hvilke oplysninger vi har om dig</li>
                <li>— Få forkerte oplysninger rettet</li>
                <li>— Få oplysninger slettet (under visse betingelser)</li>
                <li>— Gøre indsigelse mod behandlingen</li>
                <li>— Trække samtykke tilbage (påvirker ikke tidligere lovlig behandling)</li>
                <li>— Klage til Datatilsynet:{" "}
                  <a href="https://www.datatilsynet.dk" target="_blank" rel="noopener noreferrer" className="text-ink underline underline-offset-4">
                    dt.dk
                  </a>
                </li>
              </ul>
              <Body>Henvendelser rettes til lars@journalklar.dk. Vi svarer inden 30 dage.</Body>

              {/* ── Cookies ── */}
              <SectionHeading>Cookies</SectionHeading>
              <Body>
                Vi bruger kun cookies på journalklar.dk, ikke i appen.
                Læs vores{" "}
                <a href="/cookiepolitik" className="text-ink underline underline-offset-4">
                  cookiepolitik
                </a>{" "}
                for detaljer.
              </Body>

              {/* ── Ændringer ── */}
              <SectionHeading>Ændringer</SectionHeading>
              <Body>
                Vi opdaterer denne politik hvis der sker ændringer i vores behandling.
                Den gældende version er altid tilgængelig på denne side.
              </Body>

              <p className="font-plexmono text-[13px] text-text-muted mt-12">
                Sidst opdateret: Maj 2026
              </p>

            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
