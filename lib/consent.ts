export type ConsentState = {
  version: 1;
  timestamp: string;
  necessary: true;
  statistics: boolean;
  marketing: boolean;
};

const CONSENT_KEY = "jk_consent";

// Sendes på window, når brugeren har svaret på cookieboksen (uanset svaret). Bruges kun til at starte
// undersidernes grafik, når boksen er væk.
export const CONSENT_GEMT = "jk-samtykke-gemt";

export function getConsent(): ConsentState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(CONSENT_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

// Marketingcookies bruges ikke (december 2026). Feltet "marketing" bevares i den gemte
// værdi af hensyn til tidligere valg, men det er altid false, og annoncer-tilladelser
// sendes altid som "denied".
export function saveConsent(statistics: boolean): void {
  const state: ConsentState = {
    version: 1,
    timestamp: new Date().toISOString(),
    necessary: true,
    statistics,
    marketing: false,
  };
  localStorage.setItem(CONSENT_KEY, JSON.stringify(state));
  applyConsentMode(statistics);
  window.dispatchEvent(new Event(CONSENT_GEMT));
}

export function applyConsentMode(statistics: boolean): void {
  if (typeof window === "undefined" || typeof (window as any).gtag !== "function") return;
  (window as any).gtag("consent", "update", {
    analytics_storage: statistics ? "granted" : "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
}
