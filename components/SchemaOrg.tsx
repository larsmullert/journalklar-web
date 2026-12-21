// Struktureret data (schema.org) for hele sitet. Lægges på alle sider via app/layout.tsx.
//
// Virksomheden, sitet, produktet og Lars beskrives hver kun ét sted, her. De har hver
// et fast "@id", så andre sider (fx artiklerne) kan pege på dem i stedet for at
// gentage oplysningerne. Ret fakta her, så de er ens overalt.

const BASE = "https://www.journalklar.dk";

export const ORGANIZATION_ID = `${BASE}/#organisation`;
export const WEBSITE_ID = `${BASE}/#website`;
export const SOFTWARE_ID = `${BASE}/#journalklar`;
export const PERSON_ID = `${BASE}/om#lars-mullert-pedersen`;

const graph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: "JournalKlar",
      url: BASE,
      logo: `${BASE}/logo/journalklar-ikon.svg`,
      email: "lars@journalklar.dk",
      founder: { "@id": PERSON_ID },
      areaServed: { "@type": "Country", name: "Danmark" },
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      name: "JournalKlar",
      url: BASE,
      inLanguage: "da-DK",
      publisher: { "@id": ORGANIZATION_ID },
    },
    {
      "@type": "SoftwareApplication",
      "@id": SOFTWARE_ID,
      name: "JournalKlar",
      url: BASE,
      description:
        "Journalværktøj til privatpraktiserende psykologer i Danmark. Strukturerer psykologens egne noter efter sessionen til et journaludkast efter BEK nr. 1361 af 24. november 2025. Ingen optagelse af sessionen. Psykologen gennemgår og godkender altid udkastet.",
      applicationCategory: "HealthApplication",
      operatingSystem: "Web",
      inLanguage: "da-DK",
      audience: {
        "@type": "Audience",
        audienceType: "Privatpraktiserende autoriserede psykologer i Danmark",
      },
      offers: {
        "@type": "Offer",
        price: "199",
        priceCurrency: "DKK",
        description: "Månedligt abonnement, ekskl. moms. 30 dages gratis prøveperiode. Ingen binding.",
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: "199",
          priceCurrency: "DKK",
          valueAddedTaxIncluded: false,
          billingDuration: "P1M",
        },
      },
      featureList: [
        "Ingen optagelse af sessionen",
        "Udgangspunktet er psykologens egne noter",
        "Journaludkast efter BEK 1361/2025",
        "Markerer manglende oplysninger",
        "Klientindhold gemmes ikke efter generering",
        "Server i Danmark",
      ],
      creator: { "@id": PERSON_ID },
      publisher: { "@id": ORGANIZATION_ID },
    },
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: "Lars Mullert Pedersen",
      jobTitle: "Psykolog og grundlægger af JournalKlar",
      description:
        "Psykolog i Region Nordjylland. Cand.psych., Aalborg Universitet 2025. Grundlægger af JournalKlar.",
      image: `${BASE}/lars-mullert-pedersen.jpg`,
      url: `${BASE}/om`,
      email: "lars@journalklar.dk",
      alumniOf: { "@type": "CollegeOrUniversity", name: "Aalborg Universitet" },
      worksFor: [
        { "@type": "Organization", name: "Region Nordjylland" },
        { "@id": ORGANIZATION_ID },
      ],
      address: { "@type": "PostalAddress", addressLocality: "Aalborg", addressCountry: "DK" },
    },
  ],
};

export default function SchemaOrg() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}
