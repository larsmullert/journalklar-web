import type { Metadata } from "next";
import Nav from "@/components/sections/Nav";

function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

const softwareApplicationSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "JournalKlar",
  "applicationCategory": "HealthApplication",
  "operatingSystem": "Web",
  "description": "AI-assisteret journalværktøj til privatpraktiserende psykologer i Danmark. Strukturerer psykologens egne noter til journaludkast efter BEK 1361/2025.",
  "url": "https://www.journalklar.dk",
  "inLanguage": "da-DK",
  "author": {
    "@type": "Person",
    "name": "Lars Mullert Pedersen",
  },
  "offers": {
    "@type": "Offer",
    "price": "199",
    "priceCurrency": "DKK",
    "priceSpecification": {
      "@type": "UnitPriceSpecification",
      "billingIncrement": 1,
      "unitCode": "MON",
    },
  },
};
import HomeHero from "@/components/home/HomeHero";
import {
  HomeStatement,
  HomeSteps,
  HomeApp,
  HomeQuestions,
  HomePrinciples,
  HomePris,
} from "@/components/home/HomeSections";
import Footer from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: { absolute: "JournalKlar: AI-journalnotat til psykologer" },
  description:
    "AI-journalnotat til psykologer: skriv egne noter efter sessionen, og få et struktureret udkast klar til gennemsyn. Ingen optagelse af sessionen. Fra 199 kr./md.",
  alternates: {
    canonical: "https://www.journalklar.dk",
  },
  openGraph: {
    title: "JournalKlar: AI-journalnotat til psykologer",
    description:
      "AI-journalnotat til psykologer: skriv egne noter efter sessionen, og få et struktureret udkast klar til gennemsyn. Ingen optagelse af sessionen. Fra 199 kr./md.",
    url: "https://www.journalklar.dk",
  },
};

export default function Home() {
  return (
    <>
      <JsonLd data={softwareApplicationSchema} />
      <Nav />
      <main className="flex-1">
        <HomeHero />
        <HomeStatement />
        <HomeSteps />
        <HomeApp />
        <HomeQuestions />
        <HomePrinciples />
        <HomePris />
      </main>
      <Footer />
    </>
  );
}
