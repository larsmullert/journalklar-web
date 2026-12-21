import type { Metadata } from "next";
import Nav from "@/components/sections/Nav";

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
