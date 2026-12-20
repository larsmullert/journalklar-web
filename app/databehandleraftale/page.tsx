import Nav from "@/components/sections/Nav";
import Footer from "@/components/sections/Footer";
import PrintButton from "@/components/ui/PrintButton";
import DPAAftaleContent from "@/components/DPAAftaleContent";
import { CURRENT_DPA } from "@/lib/dpa-versions";

export const metadata = {
  title: "Databehandleraftale for psykologer",
  description: "GDPR-korrekt databehandleraftale til din psykologpraksis. Behandling sker inden for EU, server i Albertslund. Accepter online som ny abonnent.",
  alternates: {
    canonical: "https://www.journalklar.dk/databehandleraftale",
  },
  openGraph: {
    url: "https://www.journalklar.dk/databehandleraftale",
  },
};

export default function DatabehandleraftalePage() {
  return (
    <>
      <style>{`
        @media print {
          nav { display: none !important; }
          footer { display: none !important; }
          .print-hide { display: none !important; }
          body { font-size: 12px; }
        }
      `}</style>

      <Nav />
      <main>
        <section className="bg-white">
          <div className="max-w-[1120px] mx-auto px-6 md:px-10 pt-14 pb-20 md:pt-20 md:pb-[112px]">

            {/* Header row */}
            <div className="flex items-start justify-between gap-8 mb-10">
              <div>
                <p className="font-plexmono text-[14px] text-text-muted mb-4 m-0">
                  Databehandleraftale
                </p>
                <h1 className="m-0 mb-5 text-ink font-grotesk font-extrabold text-[clamp(34px,4.6vw,60px)] leading-[1.04] tracking-[-0.04em]">
                  Databehandleraftale mellem psykolog og JournalKlar
                </h1>
                <p className="font-ptserif text-[18px] text-text-muted leading-[1.55] m-0">
                  Indgås ved oprettelse af konto. Denne side viser den gældende version.
                </p>
              </div>
              <div className="print-hide flex-shrink-0 pt-2">
                <PrintButton />
              </div>
            </div>

            <DPAAftaleContent />

            {/* Dokumentfingeraftryk */}
            <div
              style={{
                marginTop: "56px",
                paddingTop: "24px",
                borderTop: "1px solid #8A8A8A",
                maxWidth: "720px",
              }}
            >
              <p style={{
                fontFamily: "var(--nf-ptserif), Georgia, serif",
                fontSize: "11px",
                fontWeight: 500,
                                color: "#595959",
                marginBottom: "12px",
              }}>
                Dokumentfingeraftryk
              </p>
              <p style={{
                fontFamily: "var(--nf-ptserif), Georgia, serif",
                fontSize: "13px",
                fontWeight: 400,
                color: "#111111",
                lineHeight: 1.7,
                marginBottom: "10px",
              }}>
                Den kanoniske kildekopi af denne aftale er en ren tekstfil. SHA-256-hashen
                nedenfor identificerer præcist det dokument du accepterer ved oprettelse af konto.
                Du kan verificere hashen ved at downloade filen og beregne den selv.
              </p>
              <div style={{
                display: "grid",
                gridTemplateColumns: "auto 1fr",
                gap: "6px 20px",
                fontFamily: "var(--nf-ptserif), Georgia, serif",
                fontSize: "13px",
              }}>
                <span style={{ fontWeight: 700, color: "#111111" }}>Version</span>
                <span style={{ fontWeight: 400, color: "#111111" }}>{CURRENT_DPA.version}</span>
                <span style={{ fontWeight: 700, color: "#111111" }}>SHA-256</span>
                <span style={{
                  fontFamily: "var(--nf-plexmono), ui-monospace, monospace",
                  fontSize: "12px",
                  fontWeight: 400,
                  color: "#111111",
                  wordBreak: "break-all",
                }}>
                  {CURRENT_DPA.sha256}
                </span>
                <span style={{ fontWeight: 700, color: "#111111" }}>Kildedokument</span>
                <span style={{ fontWeight: 400, color: "#111111" }}>
                  <a
                    href={CURRENT_DPA.textPath}
                    style={{
                      color: "#111111",
                      textDecoration: "underline",
                      textUnderlineOffset: "4px",
                    }}
                  >
                    journalklar.dk{CURRENT_DPA.textPath}
                  </a>
                </span>
              </div>
            </div>

          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
