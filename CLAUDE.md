# CLAUDE.md — JournalKlar Hjemmeside

## Hvad vi bygger

Marketing-site for JournalKlar.dk. Ingen database og ingen auth. Siden har tilmeldingsflowet (`/tilmeld`,
`/databehandleraftale/accepter`, `/bekraeftelse`), og én API-rute, `/api/signup`, der videresender tilmeldinger til
appen på app.journalklar.dk. Statistik via GTM/GA4.

---

## Tech stack

```
Next.js 16 (App Router)
TypeScript
Tailwind CSS (konfigureret med custom tokens)
Google Fonts: Schibsted Grotesk + PT Serif + IBM Plex Mono (via next/font/google)
Vercel (hosting)
```

Ingen UI-biblioteker. Ingen animations-biblioteker. Byg komponenterne direkte.

---

## Designsystem

Se DESIGN.md for den autoritative og fulde designreference (designsystem v2, december 2026):
typografi, farver, spacing, komponenter og forbudte valg. Ved enhver konflikt mellem CLAUDE.md og
DESIGN.md gælder DESIGN.md.

Status: Sitet bygges om til v2 én side ad gangen. En side, der endnu ikke er bygget om, bruger stadig det
gamle system (parchment, evergreen, Source Serif 4 + Source Sans 3), indtil den er godkendt og bygget.
Nye og ombyggede sider følger kun v2.

Kort fortalt:
- Farver: sort (#111111), hvid, grå, og én markeringsfarve (gul, --mark). Aldrig creme, orange, grøn.
- Fonte: Schibsted Grotesk (overskrifter, UI), PT Serif (tekst, udkast), IBM Plex Mono (noter, små mærkater)
- Hjørner: skarpe. Undtagelser: knapper 4px, principkort og priskort 16px.
- Ingen skygger. Ingen scroll-animationer.

---
## Responsivt design

Siden skal fungere på både desktop og mobil. Brug Tailwind breakpoints — md: for tablet og lg: for desktop. Aldrig hardkodede pixel-bredder på layout-elementer. Tommelfingerregler:

Grids: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
Padding: px-6 md:px-12 lg:px-16
Typografi: brug de eksisterende clamp()-størrelser på h1/h2 — de skalerer automatisk
Nav: mobil burger-menu eller collapsed links under md:
Screenshot-preview og app-illustration: fuld bredde på mobil, centreret på desktop

---

## Referencefiler

Bemærk: Mappen /reference findes ikke i repoet pr. 2026-12-19 (den lå formentlig kun lokalt). Henvisningerne
nedenfor er derfor ikke i brug, før filerne genskabes.

Filer i /reference er inspirations- og analysefiler. De er ikke bindende krav.

Brug dem kun, når den aktuelle opgave eksplicit handler om deres emne:
- design-review.md bruges ved design- og UI-opgaver
- sikkerhed-analyse.md bruges ved /sikkerhed, data, GDPR og trust-copy
- journalklar-flows.html bruges kun ved teknisk gennemgang, dataflow og arkitektur
- mockup-v2.html bruges som visuel reference, ikke som sandhed for copy eller sikkerhedsclaims

Ved konflikt gælder:
1. Den aktuelle prompt
2. CLAUDE.md
3. Relevante filer i /reference
4. Ældre mockups og tidligere copy

---

## Sidestruktur

```
Nav
Hero                ← headline + sub + trust marker + CTA + screenshot-preview
Genkendelse         ← problemet psykologen kender
Tillid              ← hvem står bag
SaadanVirkerDet     ← 3-trins grid
Sikkerhed           ← dataflow-illustration + tekst
IPraksis            ← app-illustration med eksempelindhold
Afgrænsning         ← hvad produktet ikke er
PrisOgCTA           ← pris + primær CTA
Footer
```

Alle sider er bygget. Sitestruktur (pr. 2026-12-19, se `app/` for den aktuelle):
/ (forside) · /tilgang · /sikkerhed · /saadan-virker-journalklar
· /om · /faq · /blog (og /blog/[slug]) · /ai-journalforingsvaerktoj-sammenligning
· /privatlivspolitik · /databehandleraftale · /handelsbetingelser · /cookiepolitik
Tilmelding: /tilmeld · /databehandleraftale/accepter · /bekraeftelse

/manifest eksisterer ikke i navigationen og er ikke live.
/gdpr eksisterer ikke — juridiske sider hedder /privatlivspolitik,
/databehandleraftale og /cookiepolitik.

### Filstruktur

```
/app
  layout.tsx
  page.tsx
  /om/page.tsx
  /tilgang/page.tsx
  /sikkerhed/page.tsx
  /saadan-virker-journalklar/page.tsx
  /faq/page.tsx
  /privatlivspolitik/page.tsx
  /databehandleraftale/page.tsx
  /cookiepolitik/page.tsx
/components
  /sections
    Nav.tsx · Hero.tsx · Genkendelse.tsx · Tillid.tsx
    SaadanVirkerDet.tsx · Sikkerhed.tsx · IPraksis.tsx
    Afgrænsning.tsx · PrisOgCTA.tsx · Footer.tsx
  /ui
    Button.tsx · SectionLabel.tsx · Divider.tsx
    AppFrame.tsx · DataFlow.tsx
/lib
  constants.ts
```

---

## Produktfakta

```
Produkt:       AI-assisteret journalnotatværktøj til psykologer i privatpraksis
Målgruppe:     Privatpraktiserende psykologer i Danmark
Lovgrundlag:   BEK nr. 1361 af 24/11/2025
Kerneforskel:  Post-session only — ingen optagelse eller transcription under session
AI-lag:        AWS Bedrock eu-central-1.
               Dine input bruges ikke til modeltræning.
               Klientindhold gemmes ikke efter generering (hverken i database eller logfiler).
               Underleverandører beskrives på /sikkerhed.

Hosting:       GITC BasisVPS, Albertslund
Pris:          199 kr./md. (ekskl. moms). Ingen årsplan (besluttet december 2026)
Prøveperiode:  30 dage gratis
```

---

## Tone

Siden skal føles som en psykolog der forklarer sit arbejde til en kollega.

Må gerne: faglig, rolig, ærlig, varm, præcis, dansk.
Må ikke: startup-agtig, oversælgende, klinisk kold, engelsk-farvet.
Aldrig: "kraftfuld", "revolutionerende", "seamless", unødvendige adjektiver.

---

## Regler

- Farver, flader, hjørner og motion følger DESIGN.md (v2). Ingen scroll-animationer, ingen parallax, ingen auto-play.
- Ingen eksterne UI-biblioteker
- Ingen billeder — illustrationer er HTML/SVG
- Hvis der ikke er leveret konkret copy, brug [PLACEHOLDER]. Hvis promptet indeholder færdig copy, skal den bruges

---

## Forbudte sikkerhedsformuleringer

Brug ikke:
- 100 % sikker
- ingen tredjeparter
- intet gemmes nogensinde
- ingen data gemmes
- dine data forlader aldrig Europa
- automatisk og uden undtagelse

Brug hellere:
- klientindhold gemmes ikke efter generering, hverken i database eller logfiler
- dine input bruges ikke til modeltræning
- klientindhold behandles inden for EU
- teknisk brugsmetadata kan gemmes uden klientindhold

---

## Deploy

Alt arbejde sker på en gren og går via en pull request (se AGENTS.md). Skub aldrig direkte til `main`: Vercel
auto-deployer `main` til journalklar.dk uden anden kontrol. Brug aldrig Vercel CLI. Kør aldrig vercel link eller vercel deploy.
Merge først når Lars har sagt ja, og CI-checket er grønt.