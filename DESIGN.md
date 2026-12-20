# JournalKlar — Design System (v2, december 2026)

Dette dokument er den autoritative designreference for alle frontend-ændringer
på journalklar.dk. Læs det før du skriver én linje kode eller CSS.

Præcedens: Ved konflikt med CLAUDE.md eller andre filer gælder DESIGN.md.

Status: Dette er designsystem v2. Det afløser det tidligere system (parchment, evergreen, orange,
Source Serif 4 + Source Sans 3). Systemet er tegnet som skitse i Claude Design ("D: Samlet forside")
og godkendt af Lars i princippet. Sitet er endnu ikke bygget om: indtil en side er bygget om, ser den
stadig ud som før. Sider bygges om én ad gangen, og hver ny side godkendes af Lars på en forhåndsvisning,
før den går live.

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
- lille kicker-label med spatiering og versaler over overskrifter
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
Logo:           Schibsted Grotesk 800, 22px (header), 26px (footer), tracking -0.02em
H1 (hero):      Schibsted Grotesk 800, clamp(44px, 6.1vw, 88px), line-height 0.98, tracking -0.045em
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

Gul bruges ikke til brødtekst, links eller tynde streger. Er der gult på gul (fx "mangler" i en gul
hero), skal markeringen sidde på hvid flade.

Åbent punkt: Gul er både brandfarve og "mangler"-markering, så markeringen kan miste sin særlige betydning.
Hvis det viser sig at være et problem, bruges gul kun til "mangler", og brandfladerne bliver sorte,
grå eller hvide. Appen bruger i dag orange til "mangler"-markering og skiftes til gul, når appen
bygges om i sit eget repo.

### Kontrast

Brødtekst og små mærkater skal have mindst 4,5:1. `--text-muted` (#595959) på hvid og på #F0F0F0 er
godkendt. `--text-soft` (#C9C9C9) på #111111 er godkendt. Kontrollér altid ny farvekombination.

---

## Flader og rytme

Sektionerne veksler mellem hvid, sort, lysegrå og gul. Rækkefølgen på forsiden:

```
Topbjælke   sort
Hero        gul
Sektion     sort
Tre skridt  hvid
Appen       lysegrå
Spørgsmål   hvid
Principper  hvid (kort i gul, sort, grå, hvid med ramme)
Pris        sort (et gult og et hvidt kort)
Footer      grå (#E4E4E4)
```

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

Hero: 72px øverst, ingen padding i bunden (vinduet løber ud af hero'ens kant). Pris: 56px øverst og
48px nederst. Footer: 72px øverst.

Hero skal passe above the fold på en almindelig skærm (cirka 830px høj). Eksemplet er derfor skåret af i
bunden af hero'en. Det fulde eksempel vises i "Samme stil i appen".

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
højre "udkast til din godkendelse" (serif). Vinduet løber ud af hero'ens bund og er skåret af. Mærkat:
"dine noter · fiktivt eksempel".

Animation (kun ved indlæsning): noterne skrives linje for linje med blinkende markør, derefter toner
udkastet ind afsnit for afsnit, og "mangler"-blokken får gul markering til sidst. Respekter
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
gul "mangler"-blok. Eksemplet er det samme som i hero'en.

### Header
Sort bjælke, minimum 72px. Logo til venstre. Til højre: Sådan virker det, Tilgang, Sikkerhed, Bag om,
Log ind og gul knap "Start prøveperiode". Hvid tekst, 16px.

### Footer
Grå (#E4E4E4). Fire kolonner: tekstblok (logo og beskrivelse), produkt, journalklar, juridisk.
Kolonnetitler i mono med små bogstaver. Nederst en streg og en linje med ophavsret, CVR og "Bygget af
en psykolog · i Danmark". Ingen flag-emoji.

---

## Motion

Kun den, der er beskrevet her:
- hero-animationen ved indlæsning (se ovenfor)
- diskret hover på knapper (lidt lysere eller mørkere flade)
- accordion på FAQ

**Aldrig:** scroll-animationer af nogen art (heller ikke fade-in ved scroll), scroll-jacking, parallax,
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
