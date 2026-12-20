/**
 * Kanonisk kilde: public/dpa-v1.2.txt
 * Tilgængelig på: journalklar.dk/dpa-v1.2.txt
 *
 * SHA-256 beregnet med: shasum -a 256 public/dpa-v1.2.txt
 *
 * VIGTIGT: Opdatér denne fil og public/dpa-v*.txt synkront ved enhver
 * revision af DPA-teksten. DPAAftaleContent.tsx skal afspejle samme indhold.
 * Bump version-nøglen ved juridisk væsentlige ændringer — bevar gamle versioner.
 */

// CURRENT_DPA defineres direkte — ikke via opslag — for at undgå
// build-fejl i Next.js's server/client module-graph.
export const CURRENT_DPA = {
  version: "1.2",
  effectiveDate: "2026-12",
  textPath: "/dpa-v1.2.txt",
  sha256: "7eea1e135b30d980d43e78d0c9f35503fb833075a1dcee8233d1d3001b622ce4",
} as const;

export const CURRENT_DPA_VERSION = CURRENT_DPA.version;

// Historisk register — bevar gamle versioner her ved fremtidige opdateringer.
export const DPA_VERSIONS = {
  "1.0": {
    version: "1.0",
    effectiveDate: "2026-05",
    textPath: "/dpa-v1.txt",
    sha256: "d562b9a5c8014e4a7bda21209ad58a0ab3dd7f500e537bb0acec611247205069",
  },
  "1.1": {
    version: "1.1",
    effectiveDate: "2026-12",
    textPath: "/dpa-v1.1.txt",
    sha256: "053e3f1277dbcb8ccc2f3d67a9785671b088d4521b8c1bcd84a66e8450e381b2",
  },
  "1.2": CURRENT_DPA,
} as const;
