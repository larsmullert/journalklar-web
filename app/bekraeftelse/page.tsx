export default function BekraeftelsePage() {
  return (
    <main style={{ minHeight: "100vh", backgroundColor: "#FFFFFF" }}>

      {/* Minimal header — samme som /tilmeld */}
      <div style={{ borderBottom: "1px solid #8A8A8A", padding: "20px 24px" }}>
        <a
          href="/"
          style={{
            fontFamily: "var(--nf-grotesk), system-ui, sans-serif",
            fontSize: "19px",
            fontWeight: 800,
            color: "#111111",
            textDecoration: "none",
            letterSpacing: "-0.02em",
          }}
        >
          JournalKlar
        </a>
      </div>

      <div style={{ maxWidth: "540px", margin: "0 auto", padding: "60px 24px 80px" }}>

        {/* Eyebrow */}
        <p style={{
          fontFamily: "var(--nf-ptserif), Georgia, serif",
          fontSize: "11px",
          fontWeight: 700,
          letterSpacing: 0,
          textTransform: "none",
          color: "#111111",
          marginBottom: "12px",
        }}>
          Konto oprettet
        </p>

        {/* Heading */}
        <h1 style={{
          fontFamily: "var(--nf-grotesk), system-ui, sans-serif",
          fontSize: "clamp(28px, 3.5vw, 40px)",
          fontWeight: 800,
          color: "#111111",
          lineHeight: 1.2,
          marginBottom: "28px",
        }}>
          Tjek din mail
        </h1>

        {/* Body */}
        <p style={{
          fontFamily: "var(--nf-ptserif), Georgia, serif",
          fontSize: "16px",
          fontWeight: 400,
          color: "#111111",
          lineHeight: 1.85,
          marginBottom: "16px",
        }}>
          Du har fået en mail med et link. Klik på det for at aktivere din konto. Kan du ikke
          finde mailen, så kig i spam eller reklamer – den første lander der af og til.
        </p>

        <p style={{
          fontFamily: "var(--nf-ptserif), Georgia, serif",
          fontSize: "16px",
          fontWeight: 400,
          color: "#111111",
          lineHeight: 1.85,
          marginBottom: "16px",
        }}>
          Når kontoen er aktiveret, logger du ind på{" "}
          <a
            href="https://app.journalklar.dk"
            style={{
              color: "#111111",
              borderBottom: "1px solid #111111",
              textDecoration: "none",
            }}
          >
            app.journalklar.dk
          </a>
          .
        </p>

        <p style={{
          fontFamily: "var(--nf-ptserif), Georgia, serif",
          fontSize: "16px",
          fontWeight: 400,
          color: "#111111",
          lineHeight: 1.85,
          marginBottom: "16px",
        }}>
          De første 30 dage er gratis, og der er ingen binding. En uge før prøveperioden
          slutter, får du en mail.
        </p>

        <p style={{
          fontFamily: "var(--nf-ptserif), Georgia, serif",
          fontSize: "16px",
          fontWeight: 400,
          color: "#111111",
          lineHeight: 1.85,
          marginBottom: "0",
        }}>
          Undervejs skriver jeg måske og spørger, hvordan det går. Svar, hvis du har lyst. Har
          du spørgsmål før da, så skriv til{" "}
          <a
            href="mailto:lars@journalklar.dk"
            style={{
              color: "#111111",
              borderBottom: "1px solid #111111",
              textDecoration: "none",
            }}
          >
            lars@journalklar.dk
          </a>
          .
        </p>

        {/* Sign-off */}
        <div style={{ marginTop: "40px" }}>
          <p style={{
            fontFamily: "var(--nf-ptserif), Georgia, serif",
            fontSize: "15px",
            fontWeight: 400,
            color: "#595959",
            lineHeight: 1.7,
            marginBottom: "16px",
          }}>
            Med venlig hilsen
          </p>
          <p style={{
            fontFamily: "var(--nf-grotesk), system-ui, sans-serif",
            fontSize: "17px",
            fontWeight: 800,
            color: "#111111",
            lineHeight: 1.4,
            marginBottom: "4px",
          }}>
            Lars Mullert Pedersen
          </p>
          <p style={{
            fontFamily: "var(--nf-ptserif), Georgia, serif",
            fontSize: "14px",
            fontWeight: 400,
            color: "#595959",
            lineHeight: 1.6,
          }}>
            Psykolog og grundlægger af JournalKlar
          </p>
        </div>

      </div>
    </main>
  );
}
