# JournalKlar — Design System (v2, december 2026)

Dette dokument er den autoritative designreference for alle frontend-ændringer
på journalklar.dk, i appen (app.journalklar.dk, repo `journalklar`) og i de mails, appen sender via
Resend. Læs det før du skriver én linje kode eller CSS.

Der findes kun én DESIGN.md, og det er denne (i repoet `journalklar-web`). Appens repo har en kort
henvisning hertil og sine egne kopier af farve- og fontværdierne i koden. Ændres en værdi her, skal
den også ændres i appen.

Afsnittene frem til "Udvidelse: app, mails og formularer" er skrevet til sitet. Udvidelsen beskriver,
hvad der gælder anderledes eller ekstra i appen, i mails og i formularer.

Præcedens: Ved konflikt med CLAUDE.md eller andre filer gælder DESIGN.md.

Status: Dette er designsystem v2. Det afløser det tidligere system (parchment, evergreen, orange,
Source Serif 4 + Source Sans 3). Systemet er tegnet som skitse i Claude Design ("D: Samlet forside")
og godkendt af Lars. Pr. december 2026 er hele sitet bygget om til v2, og de gamle fonte, farver og
komponenter er fjernet fra koden. Nye ændringer godkendes af Lars på en forhåndsvisning, før de går live.

---

## Produkt og målgruppe

JournalKlar er et fagligt journalværktøj til privatpraktiserende psykologer i Danmark. Psykologen
skriver eller dikterer sine egne noter efter sessionen. JournalKlar gør sekretærarbejdet og sætter
noterne op som et journaludkast. Psykologen vurderer, selekterer og godkender altid selv.

Målgruppen er autoriserede psykologer, 30–55 år. Mange ser en idé i teknologi og AI, men er
kritiske. De er vant til faglige dokumenter, ikke SaaS-produkter.

**Designets opgave:** Skab tillid. Vis faglighed. Reducer friktion. Imponér ikke.

---

## Æstetisk retning

**Tekst først, tung typografi, én markeringsfarve.** Siden skal ligne en faglig tekst med personlighed,
ikke et software-produkt og ikke noget, der er genereret af en AI.

Byggesten:
- store, tunge overskrifter i grotesk
- brødtekst og udkast i serif
- noter i monospace (det er dine rå noter, de må se rå ud)
- hvid og sort som grundflader, gul som eneste farve
- rigtigt produkt-indhold frem for illustration: et konkret eksempel, ikke pyntegrafik

Budskabet er "sekretær": brugeren skriver selv, JournalKlar sætter op. Det skal kunne ses i designet:
noter til venstre, udkast til højre.

---

## Hvad der gør, at det ikke ligner AI-genereret design

Disse valg er bevidst fravalgt, fordi de er blevet kendetegn for AI-genereret design, og fordi det
tidligere design ramte flere af dem:

- creme- eller beige baggrund
- serif i store overskrifter
- terrakotta, orange, leret rød eller salviegrøn som accent
- italic eller skiftende skrifttype på ét ord i en overskrift
- lille kicker-label med spatiering og versaler over overskrifter, og eyebrows over overskrifter i det hele taget
  (også små mono-etiketter som "FAQ" eller "Dokumentation" over en overskrift). Besluttet december 2026.
- kort med farvet streg i siden
- tickere og løbende bånd
- gradienter, glød, glasflader, tunge skygger

Brug ikke disse, heller ikke "bare lidt".

---

## Fonte

```
Overskrifter og UI:   Schibsted Grotesk
                      Vægte: 400, 500, 800
                      Bruges til: logo, H1, H2, kortoverskrifter, navigation, knapper, labels i appen

Brødtekst og udkast:  PT Serif
                      Vægte: 400, 700 (700 kun hvis nødvendigt)
                      Bruges til: brødtekst, journaludkast, citater, svar i FAQ

Noter og små labels:  IBM Plex Mono
                      Vægte: 400, 500
                      Bruges til: dine rå noter, små mærkater ("dine noter", "ex. moms pr. måned"),
                      tæller, fodnoter
```

Alle tre indlæses med `next/font/google`. Ingen andre fonte.

Åbent punkt: PT Serif er valgt, fordi den ikke er en typisk AI-standard. Den er ikke set renderet i
skitsen (skitsen viste en reserveskrift). Lars skal godkende den på den første forhåndsvisning. Kan
den ikke bruges, vælges en anden serif, og dette afsnit ændres.

### Typografi

```
Logo (header):  Ordmærket, se "Logo" nedenfor. 28px højt på mobil, 32px fra md og op.
Logo (footer):  Ordmærket på lys baggrund, 36px højt.
H1 (hero):      Schibsted Grotesk 800, clamp(44px, 5.6vw, 80px), line-height 0.98, tracking -0.045em
                Mobil: følger skærmbredden (28-44px), så "sekretærarbejdet." altid kan være der
H2 (sektion):   Schibsted Grotesk 800, clamp(36px, 4.4vw, 64px), line-height 1.05, tracking -0.03em
H2 (stor):      Schibsted Grotesk 800, clamp(48px, 6.1vw, 88px), line-height 1, tracking -0.04em
                (bruges til "Fire principper." og "Pris.")
Kortoverskrift: Schibsted Grotesk 800, 46px, line-height 1.05, tracking -0.03em
Rækketitel:     Schibsted Grotesk 500, 24–30px, line-height 1.25–1.3
Brødtekst:      PT Serif 400, 21px, line-height 1.6, max bredde 620px
Udkast:         PT Serif 400, 17–19px, line-height 1.55
Noter:          IBM Plex Mono 400, 15px, line-height 1.6–1.65
Små mærkater:   IBM Plex Mono 400/500, 13–15px, små bogstaver (ikke versaler, ingen spatiering)
```

Principper: store spring mellem niveauer. Overskrifter er tunge og stramme. Små mærkater står med små
bogstaver, aldrig versaler med spatiering. Ingen italic.

---

## Farver

```css
--ink:         #111111   /* Tekst, sorte flader, knapper, streger */
--paper:       #FFFFFF   /* Primær baggrund */
--grey-100:    #F0F0F0   /* Sektionsbaggrund (to stk. i rækkefølge må ikke ligge ved siden af hinanden) */
--grey-200:    #ECECEC   /* Kort */
--grey-300:    #E4E4E4   /* Footer */
--text-muted:  #595959   /* Sekundær tekst på hvid og lysegrå */
--text-soft:   #C9C9C9   /* Sekundær tekst på sort */
--rule-dark:   #8A8A8A   /* Streger på sort */
--mark:        #FFC24B   /* Eneste farve. Se nedenfor. */
```

`--mark` kan ændres på ét sted (tokenet). Alternativer, der er prøvet i skitsen: `#FF9A3D`, `#FFE066`,
`#C8F169`. Ingen er endeligt valgt ud over den nuværende.

### Brug af gul (`--mark`)

Gul er sidens eneste farve og bærer to ting:

1. **"Mangler"-markeringen.** Det, der mangler i noterne, markeres i udkastet med gul baggrund
   ("Mangler: kræver stillingtagen"). Det er produktets signatur.
2. **Brandfladen.** Hero, principkort #1, det gule prisKort og knappen "Start prøveperiode" i headeren.
3. **Sidens løfte i en overskrift (sparsomt).** Højst én gul markering pr. side, og kun på de få ord, der er
   sidens løfte. Test: hvilke tre ord ville du sige, hvis du kun måtte sige tre? Er der ikke et tydeligt svar,
   får siden ingen markering. Pr. december 2026 bruges den kun på /om ("med en psykolog bag") og /sikkerhed
   ("Fire løfter."). Besluttet af Lars 20. december 2026.

Gul bruges ikke til brødtekst, links eller tynde streger. Er der gult på gul (fx "mangler" i en gul
hero), skal markeringen sidde på hvid flade.

Åbent punkt: Gul er både brandfarve og "mangler"-markering, så markeringen kan miste sin særlige betydning.
Hvis det viser sig at være et problem, bruges gul kun til "mangler", og brandfladerne bliver sorte,
grå eller hvide. Appen bruger i dag orange til "mangler"-markering og skiftes til gul, når appen
bygges om i sit eget repo. I appen bruges gul kun til "mangler" (se "Udvidelse: app, mails og formularer").

### Kontrast

Brødtekst og små mærkater skal have mindst 4,5:1. `--text-muted` (#595959) på hvid og på #F0F0F0 er
godkendt. `--text-soft` (#C9C9C9) på #111111 er godkendt. Kontrollér altid ny farvekombination.

---

## Flader og rytme

Sektionerne veksler mellem hvid, sort, lysegrå og gul. Rækkefølgen på forsiden:

```
Topbjælke   sort
Hero        gul
Øjeblikket  hvid
Sektion     sort
Tre skridt  hvid
Appen       lysegrå
Spørgsmål   hvid
Pris        sort (et gult og et hvidt kort)
Footer      grå (#E4E4E4)
```

De fire principper (hvid, kort i gul, sort, grå, hvid med ramme) ligger øverst på /tilgang.

To lysegrå sektioner må ikke ligge ved siden af hinanden.

---

## Spacing

```
--section-v:    104px   /* Lodret padding i sektioner (hero og pris er undtagelser) */
--section-h:    40px    /* Vandret padding / gutter */
--content-max:  1120px  /* Max bredde på indhold, inkl. gutter */
--text-max:     620px   /* Max bredde på ren tekst */
--gap-lg:       48px
--gap-md:       32px
--gap-sm:       16px
```

Hero: 64px øverst og 80px nederst (mobil: 48px og 56px), så vinduet har luft hele vejen rundt. Pris: 56px øverst og
48px nederst. Footer: 72px øverst.

Overskrift, knap og begyndelsen af eksemplet skal kunne ses uden at rulle på en almindelig skærm (cirka 830px
høj). Eksemplet er kort og vises i fuld højde på alle skærme. Det må ikke skæres af (besluttet december 2026).

---

## Geometri

Skarpe hjørner som udgangspunkt. Undtagelser, og kun disse:

```
Knapper:               4px
Kort (principper, pris): 16px
```

Ingen box-shadow. Ingen afrundede hjørner på sektioner, vinduer eller billeder.

---

## Komponenter

### Knapper
```
Primær (hvid/gul flade):  Sort baggrund (#111), hvid tekst. 22px, vægt 500, højde 64px, padding 0 36px
På sort flade:            Gul baggrund (--mark), sort tekst. 20px, vægt 500, højde 56px
Header:                   Gul baggrund, sort tekst, højde 44px, padding 0 20px
Radius:                   4px
Sekundær:                 Findes ikke som knap. Brug en tekstlink med understregning (mono, 15px).
```
Én knaptekst bruges til prøveperioden over hele sitet: **"Prøv gratis i 30 dage"** (i headeren:
**"Start prøveperiode"**).

### Hero-vindue (produkteksempel)
Hvidt vindue med 2px sort ramme. To kolonner adskilt af en 2px sort streg: venstre "dine noter" (mono),
højre "udkast til din godkendelse" (serif). På mobil står de under hinanden. Mærkat:
"dine noter · fiktivt eksempel".

Animation (kun ved indlæsning): noterne skrives linje for linje med blinkende markør, derefter toner
udkastet ind afsnit for afsnit, når den notelinje, de bygger på, er skrevet. Respekter
`prefers-reduced-motion`: ingen animation, alt vises med det samme.

### "Mangler"-blok
Gul baggrund (--mark), sort tekst. Øverst en mono-mærkat ("Mangler: kræver stillingtagen"), derefter
en serif-tekst. Det er sidens visuelle signatur. Brug den i produkteksempler, og aldrig som generisk
advarsel.

### Rækker (tre skridt, spørgsmål, pris)
Rækker adskilles af 1px streger (#111 på lys, #8A8A8A på sort). Titel til venstre i grotesk, tekst eller
mono-note til højre.

### Kort (principper og pris)
```
Radius:    16px
Padding:   36px (principper), 24px 28px (pris)
Farver:    gul / sort / lysegrå (#ECECEC) / hvid med 2px sort ramme
Indhold:   mono-nummer eller -mærkat øverst, stor grotesk-titel, kort serif-tekst nederst
```
Hvert kort har én idé. Ingen ikoner.

### App i samme stil
Appen vises som en hvid flade med 1px sort ramme: header med logo og log ud, sessiontype som knapper
(valgt = sort), notefelt i mono, tæller i mono, sort knap "Generér udkast", udkast i serif med
gul "mangler"-blok. Tre eksempler, ét pr. sessionstype.

### Logo
Besluttet af Lars 21. december 2026.
- Ordmærke: "Journal" i Libre Caslon Text 400 i 90 % af højden + "Klar" med gul markering. K'et er tegnet
  som en klamme "[" og et "<". "lar" står i Schibsted Grotesk 500, der har samme stregtykkelse som K'et.
- Fortællingen: "Journal" i en klassisk journal-/avisskrift, "Klar" i den rene grotesk: fra journal til renskrevet.
- Libre Caslon findes KUN inde i logoet (som former, ikke som webskrift). Den må ikke bruges andre steder.
  Licens: SIL Open Font License 1.1, som tillader brug i logoer.
- Ikon: K'et alene på en gul firkant. Bruges som ikon i browserfanen, ikke i menuen.
- Filer: components/Logo.tsx (bruges i menuen) og public/logo/ (svg til lys og mørk baggrund, ikon).
- Gul i logoet er brandflade (punkt 2 under "Brug af gul") og tæller ikke med i reglen om én markering pr. side.

### Header
Sort bjælke, minimum 72px. Ordmærket til venstre. Til højre: Sådan virker det, Tilgang, Sikkerhed, Bag om,
Log ind og gul knap "Start prøveperiode". Hvid tekst, 16px.

### Footer
Grå (#E4E4E4). Fire kolonner: tekstblok (logo og beskrivelse), produkt, journalklar, juridisk.
Kolonnetitler i mono med små bogstaver. Nederst en streg og en linje med ophavsret, CVR og "Bygget af
en psykolog i Aalborg". Ingen flag-emoji.

---

## Motion

Kun den, der er beskrevet her:
- hero-animationen ved indlæsning (se ovenfor)
- åbningsgrafikken øverst på /saadan-virker-journalklar, /tilgang og /sikkerhed: afspilles én gang, når
  der er svaret på cookieboksen, og grafikken er rullet ind på skærmen. Under 5 sekunder, derefter står den stille. Former i sort, hvid, grå og gul, der viser sidens pointe. Højst én pr. side.
  Respekterer `prefers-reduced-motion`
- diskret hover på knapper (lidt lysere eller mørkere flade)
- accordion på FAQ

**Aldrig:** andre scroll-animationer end åbningsgrafikken ovenfor (heller ikke fade-in ved scroll), scroll-jacking, parallax,
auto-play video, svævende elementer, glød eller pulse.

---

## Hvad der ikke må forekomme

**Fonte:** Alt andet end Schibsted Grotesk, PT Serif og IBM Plex Mono.

**Farver:** Alle farver ud over sort, hvid, grå og --mark. Især: creme/beige, terrakotta, orange som
accent, grøn, blå, lilla, gradienter.

**Komponenter:** Bento grids, glassmorphism, skygger, tre ens kort i række som feature-liste,
badge-spam, checkmark-lister i pris, "Anbefalet"-badges, ticker-bånd, kicker-labels i versaler.

**Ikoner:** Skjolde, låse, sparkle/magic, robotter, AI-noder, abstrakte netværksillustrationer.
Sikkerhed bevises med tekst, ikke ikoner.

**Copy-tone:** "Revolutionér", "Boost", "AI-rejse", "Magisk automatisering", "Fremtidens
psykologpraksis". Aldrig. Se CLAUDE.md for tone og forbudte sikkerhedsformuleringer.

---

# Udvidelse: app, mails og formularer

Tilføjet 20. december 2026. Principperne ovenfor gælder også her: samme tre fonte, samme farver, ingen
skygger, skarpe hjørner, ingen AI-standardvalg. Nedenfor står kun det, der er anderledes eller mangler.

Punkter mærket **(foreløbig)** er besluttet i princippet, men skal ses på en rigtig skærm, før de
regnes for endelige. Ændres de, rettes dette afsnit.

Rækkefølge for ombygningen:
1. Farve- og fontværdier i appen (ét sted i koden).
2. Mails (fælles layout `src/emails/_EmailBase.tsx`, som alle seks skabeloner bruger).
3. App-skærme én ad gangen: login, arbejdsfladen (noter og udkast), de øvrige sider, admin til sidst.
4. Tilmeldingssiden på sitet, når sitet alligevel bygges om.

Hvert trin godkendes af Lars på en forhåndsvisning, før det går live.

---

## Appen (app.journalklar.dk)

Appen er et arbejdsværktøj, ikke en forside. Den skal være rolig og tekst-tung. Den bruger de samme byggesten
som sitet, men i mindre skala og uden brandflader.

### Gul i appen

I appen betyder gul **kun** "mangler". Gul bruges ikke til knapper, flader, logo eller markering af valgt
tilstand. Det løser i appen det åbne punkt under "Brug af gul": markeringen beholder sin betydning der, hvor
psykologen arbejder.

Den nuværende orange markering (`orange-600`, `#E04500`) udgår helt.

### Markeringer i udkastet

Udkastet kan indeholde tre slags markeringer. For at holde teksten overskuelig står de lange klammer ikke
i visningen. I stedet står et lille nummer, der hvor markeringen hører til, og alle markeringer samles i en
liste under udkastet. Besluttet af Lars 20. december 2026; afprøvet på et udkast med alle tre slags.

```
[MANGLER: ...]              Bliver stående i teksten: hel gul baggrund (--mark), mono-mærkat "mangler" og
                            selve teksten i serif, efterfulgt af nummeret. Lovpligtigt, skal udfyldes.
[IKKE I DINE NOTER: ...]    Kun et lille mono-nummer med gul understregning (3px) i teksten. Står en eller
                            flere alene på en linje, får de mærkaten "ikke i dine noter" foran.
                            Fagligt valg, ikke en fejl.
[AI-tilføjet: ...]          Den formulering, valideringen har markeret, står i teksten med 1px sort ramme,
                            efterfulgt af et nummer i sort ramme. Skal gennemgås.
```

Numrene er fortløbende i den rækkefølge, markeringerne står i teksten. Nummeret har samme form som
markeringens type (gul flade, gul understregning, sort ramme), både i teksten og i listen.

**Opmærksomhedspunkter** (under udkastet): overskrift i grotesk 500, 18px, med antal i mono. Tre grupper i
fast rækkefølge: "Mangler" (skal udfyldes), "Ikke i dine noter" (overvej, hvis relevant), "AI-tilføjet"
(tjek formuleringen). Hvert punkt viser nummeret og teksten i serif og er et link til stedet i udkastet.
Tomme grupper vises ikke.

Visningen ændrer ikke udkastets tekst. Redigering ("Rediger") viser teksten med klammerne, som den er.

**"Kopiér alt" kopierer en ren tekst** med så lidt efterarbejde som muligt (besluttet af Lars 20. december 2026):
`[IKKE I DINE NOTER]` og `[STAMDATA]`-påmindelsen fjernes, `[AI-tilføjet: ...]` bliver til selve formuleringen,
"Bemærkning:"-linjer og markdown fjernes. `[MANGLER: ...]` og `[DATO]` bliver stående, fordi de skal udfyldes og ikke må forsvinde
ubemærket. Efter kopiering står der, hvor mange "mangler" der stadig er i teksten.
`[DATO]` er en pladsholder og ingen markering.

Implementering: `src/lib/draft-markings.ts` (`parseDraft` finder og nummererer markeringerne, `toCopyText` laver kopien; begge med tests) og
`src/components/DraftWorkspace.tsx` i appens repo.

### Typografi i appen

```
Logo:              Schibsted Grotesk 800, 20px, tracking -0.02em
Sidetitel:         Schibsted Grotesk 800, 28–32px, line-height 1.15, tracking -0.02em
Sektionstitel:     Schibsted Grotesk 500, 18–20px
UI-tekst/knapper:  Schibsted Grotesk 400/500, 15–16px
Forklarende tekst: PT Serif 400, 16–17px, line-height 1.55
Notefelt:          IBM Plex Mono 400, 15px, line-height 1.6
Udkast:            PT Serif 400, 17–18px, line-height 1.55
Mærkater/tæller:   IBM Plex Mono 400, 13px, små bogstaver
```

Ingen overskrift i appen er større end 32px.

### Flader og layout

- Baggrund hvid (`--paper`). Lysegrå (`--grey-100`) kun til at adskille felter, fx bag udkastet.
- Header: hvid med 1px sort streg i bunden (ikke sort bjælke som på sitet). Logo til venstre, "Log ud" som
  tekstlink til højre.
- Noter til venstre, udkast til højre på brede skærme. Under hinanden på mobil.
- Kun skarpe hjørner, også på felter. Knapper 4px.

### Knapper i appen

```
Primær:       Sort baggrund (#111), hvid tekst, 16px vægt 500, højde 48px, padding 0 24px, radius 4px
              Fx "Generér udkast", "Kopiér udkast", "Log ind"
Valgt/ikke valgt (fx sessiontype):
              Valgt = sort baggrund, hvid tekst. Ikke valgt = hvid baggrund, 1px sort ramme
Sekundær:     Tekstlink med understregning, mono 14–15px
Deaktiveret:  Grå baggrund (#ECECEC), tekst #595959, ingen hover
```

### Indlæsning

Ingen ikoner (heller ikke det nuværende psi-tegn) og ingen spinnere med farve. Brug en kort mono-tekst
("sætter dine noter op …"). Tekst må gerne skifte undervejs. Respekter `prefers-reduced-motion`.

### Admin-panelet

Kun Lars ser det. Det får de nye farver og fonte, og ikke mere. Ingen finpudsning.

---

## Formularer (både site og app)

Gælder tilmeldingen på sitet (`/tilmeld`, `/databehandleraftale/accepter`) og login, glemt adgangskode og
nulstil adgangskode i appen. De skal se ens ud begge steder.

```
Label:          Schibsted Grotesk 500, 15px, over feltet, altid synlig (aldrig kun placeholder)
Felt:           Hvid baggrund, 1px sort ramme (#111), skarpe hjørner, højde 48px,
                padding 0 14px, tekst Schibsted Grotesk 400 16px
Placeholder:    #595959 (skal klare 4,5:1)
Fokus:          2px sort ramme (ingen farvet glød, ingen skygge)
Hjælpetekst:    IBM Plex Mono 400, 13px, #595959, under feltet
Afkrydsning:    Firkantet boks 20px, 1px sort ramme, sort flueben når valgt. Teksten ved siden af i
                PT Serif 16px, links understreget
Knap:           Primær knap som ovenfor, fuld bredde på mobil
```

Alle felter skal kunne bruges med tastatur, og fokus skal altid kunne ses.

### Fejl uden rød (foreløbig)

Rød findes ikke i systemet. En fejl vises med form og tekst:

- Feltet får 2px sort ramme.
- Under feltet står fejlen i mono, 13px, sort (#111), indledt med "fejl:" (fx "fejl: adgangskoden er forkert").
- Fejl, der gælder hele formularen, står over knappen i en boks med 2px sort ramme og samme mono-tekst.
- Fejlteksten forbindes til feltet med `aria-describedby`, og feltet får `aria-invalid="true"`.

Gul bruges ikke til fejl. Gul betyder "mangler" i et udkast, ikke at brugeren har gjort noget forkert.

Skal ses på skærmen. Hvis fejl ikke er tydelige nok, er første skridt tykkere ramme eller større tekst, ikke
en ny farve.

### Bekræftelser

Fx "Tjek din mail" eller "Din adgangskode er ændret". Almindelig tekst på hvid flade med en grotesk titel.
Ingen grønne flueben og ingen ikoner.

---

## Mails (Resend)

Alle mails bygger på det fælles layout `src/emails/_EmailBase.tsx` i appens repo. Ændringer laves dér, så alle
seks mails følger med.

### Fonte i mails: bevidst afvigelse

Mails bruger **ikke** webfonte. Henter en mail skrifter udefra, kan mailprogrammet kontakte en fremmed server,
når mailen åbnes. Det passer ikke med JournalKlars løfte om dataminimering. Derfor bruges systemskrifter, der
ligner de tre fonte:

```
I stedet for Schibsted Grotesk:  -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif
I stedet for PT Serif:           Georgia, "Times New Roman", serif
I stedet for IBM Plex Mono:      "SFMono-Regular", Menlo, Consolas, "Courier New", monospace
```

Det er den eneste tilladte undtagelse fra "ingen andre fonte".

### Udtryk

```
Baggrund omkring mailen:  #F0F0F0
Brandbjælke øverst:       Gul (--mark), samme bredde som mailens flade, padding 28px 48px (24px på mobil).
                          Indeholder kun logoet.
Mailens flade:            Hvid, max 580px bred, padding 40px 48px (24px på mobil)
Logo:                     "JournalKlar" i grotesk-systemskrift, vægt 800, 20px, sort, i den gule bjælke.
                          Ingen billedfil.
Overskrift:               Grotesk-systemskrift, vægt 800, 26px, line-height 1.2, sort
Brødtekst:                Serif-systemskrift (Georgia), 17px, line-height 1.6, #111
Mærkater/fodnoter:        Mono-systemskrift, 13px, #595959, små bogstaver
Knap:                     Sort baggrund, hvid tekst, 16px vægt 500, padding 14px 28px, radius 4px
Streg:                    1px #111
Fod:                      Mono 13px, #595959: afsender, CVR og lars@journalklar.dk
```

Gul bruges i mails kun som brandflade i bjælken øverst, ligesom den gule hero øverst på sitet. Gul bruges ikke
til knapper, tekst, links eller markeringer i mails. (Besluttet af Lars 20. december 2026.)

Den nuværende orange "eyebrow" (lille label i versaler over overskriften) udgår. Den er på listen over
AI-standardvalg.

Mailprogrammer viser ikke altid runde hjørner (fx Outlook på Windows). En firkantet knap dér er acceptabel.

Fortsat gælder: ingen åbnings- eller klik-sporing, ingen billeder der hentes udefra, og mails holdes under
102 KB, så Gmail ikke klipper dem. Mørk tilstand: tekst og knap skal kunne læses, når mailprogrammet inverterer
farverne.

---

## Visuel test

Stil to spørgsmål om ethvert element:

1. Kunne dette bruges næsten uændret på et generisk AI SaaS-produkt, et B2B productivity-tool eller et
   amerikansk startup-produkt? Hvis ja: simplificér, fjern eller omformulér.
2. Ligner det noget, en AI ville vælge som standard (se listen "Hvad der gør, at det ikke ligner
   AI-genereret design")? Hvis ja: fjern det.

Det rigtige slutresultat er en side, der giver psykologen følelsen:

> "Det her forstår min praksis.
>  Det her prøver ikke at overtage mit ansvar.
>  Det her kan jeg godt undersøge nærmere."
