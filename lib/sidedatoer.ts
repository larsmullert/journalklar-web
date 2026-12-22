// Hvornår hver side sidst blev ændret. Bruges af sitemap'et (app/sitemap.ts).
//
// Søgemaskiner læser disse datoer for at vide, hvad der er nyt. De er kun noget værd,
// hvis de passer. Regel: når du ændrer en side, retter du også datoen her i samme
// pull request.
//
// Datoerne pr. 21. december 2026 er hentet fra GitHub-historikken (sidste ændring af
// sidens filer). Artiklerne har deres egen dato i frontmatter ("opdateret").

export const sidedatoer = {
  forside: "2026-12-21",
  blog: "2026-12-22",
  saadanVirker: "2026-12-21",
  om: "2026-12-20",
  tilgang: "2026-12-21",
  sikkerhed: "2026-12-21",
  faq: "2026-12-20",
  cookiepolitik: "2026-12-20",
  privatlivspolitik: "2026-12-20",
  databehandleraftale: "2026-12-20",
  handelsbetingelser: "2026-12-20",
  sammenligning: "2026-12-20",
} as const;
