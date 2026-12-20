function DPASection({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ marginTop: "40px", marginBottom: "16px", paddingBottom: "8px", borderBottom: "2px solid #111111" }}>
      <h2 style={{ fontSize: "26px", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.12, color: "#111111", fontFamily: "var(--nf-grotesk), system-ui, sans-serif", margin: 0 }}>
        {children}
      </h2>
    </div>
  );
}

function SubLabel({ children }: { children: React.ReactNode }) {
  return (
    <p style={{ fontFamily: "var(--nf-grotesk), system-ui, sans-serif", fontSize: "17px", fontWeight: 800, color: "#111111", letterSpacing: "-0.01em", marginBottom: "6px", marginTop: "20px" }}>
      {children}
    </p>
  );
}

function Body({ children }: { children: React.ReactNode }) {
  return (
    <p style={{ fontFamily: "var(--nf-ptserif), Georgia, serif", fontSize: "18px", fontWeight: 400, color: "#111111", lineHeight: 1.65, marginBottom: "12px" }}>
      {children}
    </p>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul style={{ fontFamily: "var(--nf-ptserif), Georgia, serif", fontSize: "18px", fontWeight: 400, color: "#111111", lineHeight: 1.65, listStyle: "none", padding: 0, marginBottom: "12px" }}>
      {items.map((item, i) => (
        <li key={i} style={{ marginBottom: "4px" }}>— {item}</li>
      ))}
    </ul>
  );
}

function DataRow({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "160px 1fr", gap: "16px", padding: "10px 0", borderBottom: "1px solid #8A8A8A" }}>
      <span style={{ fontFamily: "var(--nf-plexmono), ui-monospace, monospace", fontSize: "13px", fontWeight: 400, color: "#595959" }}>{label}</span>
      <span style={{ fontFamily: "var(--nf-ptserif), Georgia, serif", fontSize: "16px", fontWeight: 400, color: "#111111", lineHeight: 1.6 }}>{value}</span>
    </div>
  );
}

function Table({ headers, rows }: { headers: string[]; rows: string[][] }) {
  return (
    <div style={{ overflowX: "auto", marginBottom: "16px" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", fontFamily: "var(--nf-ptserif), Georgia, serif", fontSize: "16px" }}>
        <thead>
          <tr style={{ borderBottom: "1px solid #8A8A8A" }}>
            {headers.map((h) => (
              <th key={h} style={{ textAlign: "left", fontFamily: "var(--nf-plexmono), ui-monospace, monospace", fontWeight: 400, color: "#595959", fontSize: "12px", padding: "10px 16px 10px 0", opacity: 0.7 }}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} style={{ borderBottom: i < rows.length - 1 ? "1px solid #8A8A8A" : "none" }}>
              {row.map((cell, j) => (
                <td key={j} style={{ fontWeight: 400, color: "#111111", lineHeight: 1.55, padding: "10px 16px 10px 0", verticalAlign: "top" }}>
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

export default function DPAAftaleContent() {
  return (
    <div style={{ maxWidth: "720px" }}>

      {/* Parterne */}
      <DPASection>Parterne</DPASection>

      <SubLabel>Dataansvarlig</SubLabel>
      <Body>Den psykolog der opretter og anvender en JournalKlar-konto. Herefter kaldet "den dataansvarlige".</Body>

      <SubLabel>Databehandler</SubLabel>
      <div style={{ borderTop: "1px solid #8A8A8A" }}>
        <DataRow label="Navn" value="Lars Mullert" />
        <DataRow label="CVR" value="35949542" />
        <DataRow label="Adresse" value="Anneberghøj 1,1, 9000 Aalborg, Danmark" />
        <DataRow label="E-mail" value="lars@journalklar.dk" />
      </div>
      <Body>Herefter kaldet "databehandleren".</Body>

      {/* 1 */}
      <DPASection>1. Baggrund og formål</DPASection>
      <Body>
        Databehandleren stiller JournalKlar til rådighed: et AI-assisteret værktøj der hjælper
        privatpraktiserende psykologer med at strukturere egne noter til journaludkast i
        overensstemmelse med BEK nr. 1361 af 24/11/2025.
      </Body>
      <Body>
        I forbindelse med brug af JournalKlar behandler databehandleren personoplysninger på vegne
        af den dataansvarlige. Denne aftale regulerer vilkårene for denne behandling i
        overensstemmelse med GDPR artikel 28.
      </Body>

      {/* 2 */}
      <DPASection>2. Behandlingens genstand og varighed</DPASection>

      <SubLabel>Genstand</SubLabel>
      <Body>
        Databehandleren behandler de rånoter og kliniske oplysninger som den dataansvarlige selv
        skriver ind i JournalKlar med henblik på generering af et struktureret journaludkast.
      </Body>

      <SubLabel>Varighed</SubLabel>
      <Body>
        Aftalen er gældende så længe den dataansvarlige har et aktivt abonnement på JournalKlar.
        Ved opsigelse ophører aftalen automatisk.
      </Body>

      {/* 3 */}
      <DPASection>3. Behandlingens karakter og formål</DPASection>

      <SubLabel>Karakter</SubLabel>
      <Body>
        AI-assisteret strukturering af psykologens egne kliniske noter til et journaludkast.
        Behandlingen sker i RAM og klientindhold gemmes ikke efter generering.
      </Body>

      <SubLabel>Formål</SubLabel>
      <Body>
        At reducere den administrative byrde ved journalføring for den dataansvarlige, uden at den
        dataansvarliges kliniske selektion og faglige ansvar overtages af et automatiseret system.
      </Body>

      {/* 4 */}
      <DPASection>4. Type af personoplysninger og kategorier af registrerede</DPASection>

      <SubLabel>Type af personoplysninger</SubLabel>
      <Body>
        Kliniske oplysninger om psykologens klienter, herunder potentielt helbredsoplysninger og
        andre særligt følsomme personoplysninger i henhold til GDPR artikel 9.
      </Body>

      <SubLabel>Kategorier af registrerede</SubLabel>
      <Body>Klienter hos den dataansvarlige psykolog.</Body>

      <Body>
        <strong style={{ fontWeight: 700, color: "#111111" }}>Bemærkning:</strong> Databehandleren opfordrer den dataansvarlige til at anvende
        dataminimering, dvs. kun at skrive de oplysninger ind i JournalKlar der er nødvendige for
        at generere et fagligt forsvarligt journaludkast.
      </Body>

      {/* 5 */}
      <DPASection>5. Den dataansvarliges instruks</DPASection>
      <Body>
        Databehandleren må alene behandle personoplysninger efter dokumenteret instruks fra den
        dataansvarlige.
      </Body>

      <SubLabel>Den dataansvarliges instruks er</SubLabel>
      <BulletList items={[
        "At strukturere de indskrevne noter til et journaludkast",
        "At markere manglende oplysninger med [MANGLER: ...]",
        "At returnere udkastet til den dataansvarlige",
        "At slette klientindholdet umiddelbart efter generering",
      ]} />

      <SubLabel>Databehandleren må ikke</SubLabel>
      <BulletList items={[
        "Gemme, logge eller persistere rånoter eller journaludkast",
        "Anvende klientindhold til træning af AI-modeller",
        "Videregive klientindhold til tredjeparter",
        "Behandle klientindhold til andre formål end journaludkastgenerering",
      ]} />

      {/* 6 */}
      <DPASection>6. Fortrolighed</DPASection>
      <Body>
        Databehandleren sikrer at personer med adgang til personoplysninger er underlagt
        tavshedspligt. Databehandleren er forpligtet til ikke at videregive oplysninger om den
        dataansvarliges klienter til uvedkommende.
      </Body>

      {/* 7 */}
      <DPASection>7. Sikkerhed</DPASection>
      <Body>
        Databehandleren træffer i henhold til GDPR artikel 32 passende tekniske og organisatoriske
        foranstaltninger, herunder:
      </Body>
      <BulletList items={[
        "Klientindhold behandles udelukkende i RAM og slettes via try/finally cleanup efter hver generering, aldrig skrevet til disk eller database",
        "Forbindelser beskyttet med HTTPS/TLS 1.3",
        "Input valideres og saniteres inden AI-behandling",
        "Adgangskontrol med bcrypt-hashede adgangskoder og session-tokens",
        "PostgreSQL query-logging deaktiveret for genereringsrequests",
        "Response headers: no-cache, no-store, must-revalidate",
        "AI-behandling sker inden for EU (AWS Bedrock med EU-inferensprofil; forespørgsler sendes fra eu-central-1, Frankfurt, og kan behandles i andre EU-regioner)",
        "Serverinfrastruktur: GITC ApS, datacenter i Albertslund, Danmark (Adeo Datacenter, som har en ISAE 3402-revisionserklæring)",
      ]} />

      {/* 8 */}
      <DPASection>8. Underdatabehandlere</DPASection>
      <Body>
        Databehandleren anvender følgende underdatabehandlere til behandling af klientindhold:
      </Body>
      <Table
        headers={["Underdatabehandler", "Rolle", "Region", "Klientindhold"]}
        rows={[
          ["GITC ApS", "Serverhosting og backup", "Albertslund, Danmark", "Behandles kun midlertidigt i serverens hukommelse og gemmes ikke"],
          ["UpCloud Oy (underleverandør hos GITC)", "Opbevaring af GITC's krypterede backupkopi", "Finland (selskab); lagring i Ballerup, Danmark", "Ingen klientindhold gemmes. Kopien indeholder kontooplysninger og teknisk metadata"],
          ["Amazon Web Services EMEA SARL", "AI-behandling via Bedrock (EU-inferensprofil)", "EU", "Midlertidigt under generering, træner ikke modeller"],
        ]}
      />
      <Body>
        Følgende leverandører er tilknyttet konto, abonnement og betaling og modtager IKKE klientindhold:
      </Body>
      <Table
        headers={["Leverandør", "Rolle", "Region"]}
        rows={[
          ["Alunta ApS", "Abonnementsadministration", "Danmark"],
          ["Quickpay A/S", "Betalingsformidling", "Danmark"],
          ["Resend (Plus Five Five, Inc.)", "Afsendelse af mails om konto og abonnement", "EU (afsendelse fra Irland)"],
        ]}
      />
      <Body>
        Databehandleren har indgået databehandleraftaler med GITC ApS og Amazon Web Services EMEA SARL. GITC ApS har indgået aftale med UpCloud Oy.
      </Body>
      <Body>
        Ved ændringer i underdatabehandlere varsles den dataansvarlige pr. e-mail til den adresse,
        kontoen er oprettet med, med mindst 30 dages varsel. Spørgsmål og indsigelser sendes til
        lars@journalklar.dk. Den dataansvarlige kan i denne periode gøre indsigelse. Fortsættes
        brugen af JournalKlar efter fristens udløb anses ændringen for accepteret.
      </Body>

      {/* 9 */}
      <DPASection>9. Den registreredes rettigheder</DPASection>
      <Body>
        Databehandleren bistår den dataansvarlige med at besvare anmodninger fra registrerede
        (klienter) efter GDPR kapitel III, fx om indsigt og sletning, jf. artikel 28, stk. 3, litra e.
        Databehandleren bistår desuden med forpligtelserne i artikel 32-36 om sikkerhed, brud på
        persondatasikkerheden og konsekvensanalyse, jf. litra f.
      </Body>
      <Body>
        Da klientindhold ikke gemmes efter generering, vil JournalKlar i de fleste tilfælde ikke
        have data at udlevere eller slette ud over brugsmetadata uden klientidentifikation.
      </Body>

      {/* 10 */}
      <DPASection>10. Sletning ved ophør</DPASection>
      <Body>Ved opsigelse af abonnement:</Body>
      <BulletList items={[
        "Brugerprofil og teknisk metadata slettes 30 dage efter opsigelse",
        "Klientindhold er aldrig gemt og kan ikke slettes (eksisterer ikke)",
        "Betalingsdata opbevares i 5 år i henhold til bogføringsloven",
      ]} />
      <Body>
        Den dataansvarlige kan anmode om øjeblikkelig sletning af brugerprofil ved at skrive til
        lars@journalklar.dk.
      </Body>

      {/* 11 */}
      <DPASection>11. Audit og dokumentation</DPASection>
      <Body>
        Databehandleren stiller de oplysninger til rådighed der er nødvendige for at påvise
        overholdelse af artikel 28, og giver mulighed for audit og inspektion foretaget af den
        dataansvarlige eller en af denne bemyndiget revisor med rimeligt varsel.
      </Body>

      {/* 12 */}
      <DPASection>12. Lovvalg og tvister</DPASection>
      <Body>
        Aftalen er underlagt dansk ret. Tvister søges løst i mindelighed. Kan parterne ikke nå til
        enighed, afgøres tvisten ved de danske domstole med Aalborg Byret som værneting.
      </Body>
      <Body>
        Klager over behandling af personoplysninger kan indgives til Datatilsynet:{" "}
        <a href="https://www.datatilsynet.dk" target="_blank" rel="noopener noreferrer" style={{ color: "#111111", textDecoration: "underline", textUnderlineOffset: "4px" }}>
          dt.dk
        </a>
      </Body>

      {/* Versionering */}
      <DPASection>Versionering</DPASection>
      <div style={{ borderTop: "1px solid #8A8A8A" }}>
        <DataRow label="Version" value="1.2" />
        <DataRow label="Ikrafttrædelse" value="December 2026" />
        <DataRow label="Opdateres" value="Ved væsentlige ændringer i behandling eller underdatabehandlere." />
      </div>

    </div>
  );
}
