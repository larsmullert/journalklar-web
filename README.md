# JournalKlar — Marketing Site

Marketing site for [journalklar.dk](https://www.journalklar.dk).
Et specialiseret journalværktøj til privatpraktiserende psykologer i Danmark.

## Tech stack
- Next.js 16 (App Router) · TypeScript · Tailwind CSS
- Google Fonts: Source Serif 4 + Source Sans 3
- Hosting: Vercel (auto-deploy via GitHub)

## Local dev
npm install
npm run dev
# → http://localhost:3000

## Nøgledokumentation
- CLAUDE.md — tech stack, designsystem, tone og regler for dette projekt
- DESIGN.md — autoritativ designreference (farver, typografi, komponenter)
- DESIGN_LOG.md — historisk log over designbeslutninger og ændringer
- AGENTS.md — workflow-regler for autonome agenter

## Sidestruktur
/ · /tilgang · /sikkerhed · /saadan-virker-journalklar · /om · /faq · /blog
/ai-journalforingsvaerktoj-sammenligning · /privatlivspolitik · /databehandleraftale
/handelsbetingelser · /cookiepolitik · tilmelding: /tilmeld, /bekraeftelse

## Deploy
Alt arbejde sker på en gren og går via en pull request. Vercel auto-deployer `main` til journalklar.dk,
så skub aldrig direkte til `main`. Hver pull request får en prøveadresse fra Vercel.
Kør aldrig vercel deploy eller vercel link direkte.

## Kontakt
lars@journalklar.dk
