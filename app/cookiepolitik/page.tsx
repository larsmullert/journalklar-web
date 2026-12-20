import Nav from "@/components/sections/Nav";
import Footer from "@/components/sections/Footer";

export const metadata = {
  title: "Cookiepolitik",
  description: "Cookiepolitik for journalklar.dk: JournalKlar bruger kun nødvendige cookies til session og cookievalg. Ingen sporings- eller markeringscookies.",
  alternates: {
    canonical: "https://www.journalklar.dk/cookiepolitik",
  },
  openGraph: {
    url: "https://www.journalklar.dk/cookiepolitik",
  },
};

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-grotesk font-extrabold text-[26px] md:text-[30px] leading-[1.1] tracking-[-0.03em] text-ink mt-14 mb-5 border-t-2 border-ink pt-6">
      {children}
    </h2>
  );
}

function SubHeading({ children, badge }: { children: React.ReactNode; badge?: string }) {
  return (
    <div className="flex items-center gap-3 mt-8 mb-3">
      <span className="font-grotesk font-extrabold text-[19px] text-ink tracking-[-0.02em]">{children}</span>
      {badge && (
        <span className="font-plexmono text-[12px] text-text-muted border border-ink px-2 py-0.5">
          {badge}
        </span>
      )}
    </div>
  );
}

function Body({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-ptserif text-[18px] text-ink leading-[1.65] mb-4">
      {children}
    </p>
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

function CookieRow({ name, description }: { name: string; description: string }) {
  return (
    <div className="grid grid-cols-[160px_1fr] gap-4 py-3 border-b border-rule-dark">
      <code className="font-plexmono text-[13px] text-ink self-start pt-0.5">{name}</code>
      <span className="font-ptserif text-[16px] text-ink leading-[1.6]">{description}</span>
    </div>
  );
}

export default function CookiepolitikPage() {
  return (
    <>
      <Nav />
      <main>
        <section className="bg-white">
          <div className="max-w-[1120px] mx-auto px-6 md:px-10 pt-14 pb-20 md:pt-20 md:pb-[112px]">
            <div className="max-w-[680px]">

              <h1 className="m-0 mb-8 text-ink font-grotesk font-extrabold text-[clamp(38px,5.2vw,72px)] leading-[1.02] tracking-[-0.045em]">Cookiepolitik</h1>

              <p className="font-ptserif text-[20px] md:text-[22px] text-ink leading-[1.55] mb-4">
                Vi forsøger at holde det enkelt. Denne side forklarer præcist hvilke cookies
                journalklar.dk bruger, hvorfor, og hvad du kan gøre ved det.
              </p>
              <p className="font-ptserif text-[18px] text-ink leading-[1.65] mb-0">
                Cookies bruges KUN på journalklar.dk, marketingsitet.
                app.journalklar.dk sætter ingen cookies og tracker ingen besøgende.
              </p>

              <SectionHeading>Hvad er cookies?</SectionHeading>
              <Body>
                Cookies er små tekstfiler der gemmes i din browser når du besøger en hjemmeside.
                De kan bruges til at huske præferencer, forstå hvordan siden bruges, og måle
                effekten af markedsføring.
              </Body>

              <ContextHeading>journalklar.dk · marketingsitet</ContextHeading>

              <SubHeading badge="Altid aktiv">Nødvendige cookies</SubHeading>
              <div className="border-t border-rule-dark mb-4">
                <CookieRow
                  name="jk_consent"
                  description="Gemmer dit cookievalg lokalt i din browser. Ingen data sendes til vores server. Udløber efter 12 måneder."
                />
              </div>

              <SubHeading badge="Kræver samtykke">Statistikcookies</SubHeading>
              <Body>
                Hvis du accepterer statistikcookies, bruger vi Google Analytics 4 til at forstå
                hvordan journalklar.dk bruges: hvilke sider der besøges, hvor besøgende kommer
                fra, og hvor de forlader siden.
              </Body>
              <Body>
                <strong className="font-bold text-ink">Vigtigt:</strong> Google Analytics 4 er ikke en traditionel databehandler vi har fuld
                kontrol over. Google Ireland Limited er selvstændig dataansvarlig for en del af
                de data de indsamler. Du accepterer dermed også Googles egne betingelser.
              </Body>
              <Body>
                Data er anonymiserede. Google sletter data efter 14 måneder.
                Databehandler: Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland.
              </Body>
              <Body>Disse cookies sættes ikke før du har givet samtykke.</Body>

              <SubHeading badge="Kræver samtykke">Marketingcookies</SubHeading>
              <Body>
                Hvis du accepterer marketingcookies, kan vi måle effekten af annoncer på
                Google Ads og Meta. Vi bruger ikke marketingcookies til at opbygge profiler
                eller til retargeting, kun til at måle vores egne annoncer.
              </Body>
              <Body>
                Databehandlere (ved samtykke): Google Ireland Limited og Meta Platforms Ireland Limited.
              </Body>
              <Body>Disse cookies sættes ikke før du har givet samtykke.</Body>

              <ContextHeading>app.journalklar.dk · appen</ContextHeading>
              <SectionHeading>Hvad vi ikke gør</SectionHeading>
              <ul className="font-ptserif text-[18px] text-ink leading-[1.65] space-y-1 list-none p-0 mb-4">
                <li>— Vi bruger ikke cookies i JournalKlar-appen (app.journalklar.dk)</li>
                <li>— Vi sælger ikke data til tredjeparter</li>
                <li>— Vi bruger ikke cookies til at opbygge personprofiler</li>
              </ul>

              <SectionHeading>Google Consent Mode v2</SectionHeading>
              <Body>
                journalklar.dk bruger Google Consent Mode v2. Det betyder at Google som
                udgangspunkt ikke må sætte analyse- eller reklamecookies. Først når du
                aktivt accepterer de relevante kategorier opdateres tilladelsen.
              </Body>

              <SectionHeading>Sådan ændrer du dit valg</SectionHeading>
              <Body>
                Klik på "Cookieindstillinger" i bunden af siden når som helst.
                Du kan også slette cookies i din browser under indstillinger → privatliv → cookies.
              </Body>

              <SectionHeading>Kontakt</SectionHeading>
              <address className="font-ptserif text-[18px] text-ink leading-[1.65] not-italic">
                Lars Mullert<br />
                CVR: 35949542<br />
                Anneberghøj 1,1 · 9000 Aalborg<br />
                <a href="mailto:lars@journalklar.dk" className="text-ink underline underline-offset-4">
                  lars@journalklar.dk
                </a>
              </address>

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
