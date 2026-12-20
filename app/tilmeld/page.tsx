"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { CURRENT_DPA } from "@/lib/dpa-versions";

type FormState = "idle" | "submitting" | "error";
type ApiErrorCode =
  | "EMAIL_EXISTS"
  | "RATE_LIMITED"
  | "MISSING_FIELDS"
  | "ERR_EMAIL"
  | "ERR_SIGNUP"
  | "UNKNOWN";

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "10px 14px",
  fontFamily: "var(--nf-ptserif), Georgia, serif",
  fontSize: "15px",
  fontWeight: 400,
  color: "#111111",
  backgroundColor: "#FFFFFF",
  border: "2px solid #111111",
  outline: "none",
  boxSizing: "border-box",
  borderRadius: 0,
};

const labelStyle: React.CSSProperties = {
  display: "block",
  fontFamily: "var(--nf-grotesk), system-ui, sans-serif",
  fontSize: "14px",
  fontWeight: 700,
  color: "#111111",
  marginBottom: "6px",
};

function errorMessage(code: ApiErrorCode): React.ReactNode {
  switch (code) {
    case "EMAIL_EXISTS":
      return (
        <>
          Der er allerede oprettet en konto med denne e-mail.{" "}
          <a
            href="https://app.journalklar.dk"
            style={{ color: "#111111", borderBottom: "1px solid #111111", textDecoration: "none" }}
          >
            Log ind her
          </a>
          .
        </>
      );
    case "RATE_LIMITED":
      return "Du har forsøgt for mange gange. Prøv igen om en time.";
    case "MISSING_FIELDS":
      return "Udfyld venligst alle felter.";
    case "ERR_EMAIL":
      return "Din konto er oprettet, men vi kunne ikke sende bekræftelsesmailen. Kontakt os på lars@journalklar.dk.";
    default:
      return "Noget gik galt. Prøv igen, eller kontakt os på lars@journalklar.dk.";
  }
}

export default function TilmeldPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [organizationName, setOrganizationName] = useState("");
  const [password, setPassword] = useState("");
  const [dpaAccepted, setDpaAccepted] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [state, setState] = useState<FormState>("idle");
  const [apiError, setApiError] = useState<ApiErrorCode | null>(null);

  const canSubmit =
    state !== "submitting" &&
    email.trim().length > 0 &&
    organizationName.trim().length > 0 &&
    password.length >= 8 &&
    dpaAccepted &&
    termsAccepted;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!canSubmit) return;

    setState("submitting");
    setApiError(null);

    try {
      const res = await fetch("/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          password,
          organizationName: organizationName.trim(),
          dpaVersion: CURRENT_DPA.version,
          dpaDocHash: CURRENT_DPA.sha256,
        }),
      });

      const data = await res.json();

      if (res.status === 201) {
        router.push("/bekraeftelse");
        return;
      }

      const code = (data?.error ?? "UNKNOWN") as ApiErrorCode;
      setApiError(code);
      setState("error");
    } catch {
      setApiError("UNKNOWN");
      setState("error");
    }
  }

  return (
    <main style={{ minHeight: "100vh", backgroundColor: "#FFFFFF" }}>

      {/* Minimal header — ingen fuld Nav på formularskærmbilleder */}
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

      <div style={{ maxWidth: "480px", margin: "0 auto", padding: "60px 24px 80px" }}>

        {/* ─── Formular ─────────────────────────────────────────────── */}
        <>
            <p style={{
              fontFamily: "var(--nf-ptserif), Georgia, serif",
              fontSize: "11px",
              fontWeight: 700,
              letterSpacing: 0,
              textTransform: "none",
              color: "#111111",
              marginBottom: "12px",
            }}>
              Opret konto
            </p>

            <h1 style={{
              fontFamily: "var(--nf-grotesk), system-ui, sans-serif",
              fontSize: "clamp(26px, 3.5vw, 36px)",
              fontWeight: 800,
              color: "#111111",
              lineHeight: 1.2,
              marginBottom: "12px",
            }}>
              Kom i gang
            </h1>

            <p style={{
              fontFamily: "var(--nf-ptserif), Georgia, serif",
              fontSize: "15px",
              fontWeight: 400,
              color: "#111111",
              lineHeight: 1.8,
              marginBottom: "40px",
            }}>
              30 dages fuld adgang. Ingen betalingskort kræves.
            </p>

            <form onSubmit={handleSubmit} noValidate>

              {/* E-mail */}
              <div style={{ marginBottom: "18px" }}>
                <label htmlFor="email" style={labelStyle}>
                  E-mail <span style={{ color: "#111111" }}>*</span>
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="din@email.dk"
                  required
                  autoComplete="email"
                  style={inputStyle}
                />
              </div>

              {/* Praksisnavn */}
              <div style={{ marginBottom: "18px" }}>
                <label htmlFor="organizationName" style={labelStyle}>
                  Praksisnavn <span style={{ color: "#111111" }}>*</span>
                </label>
                <input
                  id="organizationName"
                  type="text"
                  value={organizationName}
                  onChange={(e) => setOrganizationName(e.target.value)}
                  placeholder="Psykologpraksis Andersen"
                  required
                  autoComplete="organization"
                  style={inputStyle}
                />
                <p style={{
                  fontFamily: "var(--nf-ptserif), Georgia, serif",
                  fontSize: "12px",
                  fontWeight: 400,
                  color: "#595959",
                  marginTop: "5px",
                }}>
                  Navnet på din klinik eller enkeltmandsvirksomhed
                </p>
              </div>

              {/* Adgangskode */}
              <div style={{ marginBottom: "28px" }}>
                <label htmlFor="password" style={labelStyle}>
                  Adgangskode <span style={{ color: "#111111" }}>*</span>
                </label>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimum 8 tegn"
                  required
                  autoComplete="new-password"
                  style={inputStyle}
                />
              </div>

              {/* DPA-checkbox */}
              <label style={{
                display: "flex",
                alignItems: "flex-start",
                gap: "12px",
                cursor: "pointer",
                marginBottom: "16px",
              }}>
                <input
                  type="checkbox"
                  checked={dpaAccepted}
                  onChange={(e) => setDpaAccepted(e.target.checked)}
                  style={{
                    marginTop: "3px",
                    width: "16px",
                    height: "16px",
                    flexShrink: 0,
                    accentColor: "#111111",
                  }}
                />
                <span style={{
                  fontFamily: "var(--nf-ptserif), Georgia, serif",
                  fontSize: "14px",
                  fontWeight: 400,
                  color: "#111111",
                  lineHeight: 1.7,
                }}>
                  Jeg har læst og accepterer{" "}
                  <a
                    href="/databehandleraftale"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      color: "#111111",
                      borderBottom: "1px solid #111111",
                      textDecoration: "none",
                    }}
                  >
                    databehandleraftalen
                  </a>
                  {": den beskriver hvordan vi håndterer dine oplysninger som databehandler"}
                </span>
              </label>

              {/* Handelsbetingelser-checkbox */}
              <label style={{
                display: "flex",
                alignItems: "flex-start",
                gap: "12px",
                cursor: "pointer",
                marginBottom: "32px",
              }}>
                <input
                  type="checkbox"
                  checked={termsAccepted}
                  onChange={(e) => setTermsAccepted(e.target.checked)}
                  style={{
                    marginTop: "3px",
                    width: "16px",
                    height: "16px",
                    flexShrink: 0,
                    accentColor: "#111111",
                  }}
                />
                <span style={{
                  fontFamily: "var(--nf-ptserif), Georgia, serif",
                  fontSize: "14px",
                  fontWeight: 400,
                  color: "#111111",
                  lineHeight: 1.7,
                }}>
                  Jeg accepterer{" "}
                  <a
                    href="/handelsbetingelser"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      color: "#111111",
                      borderBottom: "1px solid #111111",
                      textDecoration: "none",
                    }}
                  >
                    handelsbetingelserne
                  </a>
                  {" "}for brug af JournalKlar
                </span>
              </label>

              {/* Fejlbesked */}
              {state === "error" && apiError && (
                <div style={{
                  backgroundColor: "#FFC24B",
                  border: "2px solid #111111",
                  padding: "12px 16px",
                  marginBottom: "20px",
                }}>
                  <p style={{
                    fontFamily: "var(--nf-ptserif), Georgia, serif",
                    fontSize: "14px",
                    fontWeight: 400,
                    color: "#111111",
                    lineHeight: 1.65,
                    margin: 0,
                  }}>
                    {errorMessage(apiError)}
                  </p>
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={!canSubmit}
                style={{
                  width: "100%",
                  fontFamily: "var(--nf-grotesk), system-ui, sans-serif",
                  fontSize: "17px",
                  fontWeight: 500,
                  padding: "15px 30px",
                  backgroundColor: canSubmit ? "#111111" : "#E4E4E4",
                  color: canSubmit ? "#FFFFFF" : "#595959",
                  border: "none",
                  borderRadius: 4,
                  cursor: canSubmit ? "pointer" : "not-allowed",
                  lineHeight: 1.4,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "10px",
                }}
              >
                {state === "submitting" ? (
                  "Opretter konto…"
                ) : (
                  <>
                    Start din gratis prøveperiode
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                      <line x1="1" y1="6" x2="11" y2="6" stroke="currentColor" strokeWidth="1.3" />
                      <polyline points="7.5,2.5 11,6 7.5,9.5" stroke="currentColor" strokeWidth="1.3" fill="none" />
                    </svg>
                  </>
                )}
              </button>

              <p style={{
                fontFamily: "var(--nf-ptserif), Georgia, serif",
                fontSize: "13px",
                fontWeight: 400,
                color: "#595959",
                textAlign: "center",
                marginTop: "12px",
              }}>
                Ingen betalingskort kræves · 30 dage gratis adgang
              </p>

            </form>
          </>
      </div>
    </main>
  );
}
