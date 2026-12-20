<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know
This version has breaking changes — APIs, conventions, and file structure
may all differ from your training data. Read the relevant guide in
node_modules/next/dist/docs/ before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Agentregel — JournalKlar Hjemmeside

## Obligatorisk inden kodeændringer
Læs disse filer inden du skriver én linje kode eller CSS:
1. DESIGN.md — autoritativ designreference. Gælder over CLAUDE.md ved konflikt.
2. CLAUDE.md — tech stack, tone, regler og produktfakta.

## Deploy
Alt arbejde sker på en gren og går via en pull request. Skub aldrig direkte til `main`:
Vercel lægger `main` live på journalklar.dk automatisk, uden anden kontrol.
Kør: git checkout -b [kort-navn] && git add . && git commit -m '[beskrivelse]' && git push -u origin [kort-navn]
Merge til `main` først når Lars har sagt ja i chatten og det automatiske check er grønt.
Kør ALDRIG: vercel deploy, vercel link, vercel pull

## Forbudte operationer
- Rør ikke filer i app.journalklar.dk fra dette repository
- Installer ikke UI-biblioteker (shadcn, radix, headless UI, etc.)
- Brug ikke andre fonte end Schibsted Grotesk, PT Serif og IBM Plex Mono (designsystem v2, se DESIGN.md)
- Tilføj ikke box-shadow på cards eller komponenter
- Tilføj ikke border-radius ud over 4px på knapper og 16px på principkort og priskort (se DESIGN.md § Geometri)
- Brug ikke andre farver end sort, hvid, grå og den ene markeringsfarve (--mark) (se DESIGN.md § Farver)
- Tilføj ikke scroll-animationer (se DESIGN.md § Motion)

## Inden commit
- Byg lokalt med `npm run build`, hvis du kan (kræver adgang til Google Fonts). Ellers er CI-checket på pull requesten kontrollen, og det skal være grønt.
- `npm run lint` har kendte fejl (33 pr. 2026-12-19). Ryd ikke op i dem uden at blive bedt om det, og tilføj ikke nye.
- Tjek at ingen ny kode bruger andre fonte end Schibsted Grotesk, PT Serif og IBM Plex Mono

## Filhierarki ved konflikt
DESIGN.md > CLAUDE.md > øvrige filer

## Kommunikation med Lars (ikke-teknisk ejer)
Lars er psykolog og grundlægger, ikke udvikler. Alt, han skal tage stilling til, forklares på
almindeligt dansk. Hver pull request bruger `.github/pull_request_template.md` og angiver risiko
(LAV/MELLEM/HØJ), hvad der er testet, og hvad der IKKE er testet. Giv højst 1-2 konkrete ting at
tjekke, aldrig "kig koden igennem". Sig tydeligt "det ved jeg ikke / har ikke kunnet teste".

