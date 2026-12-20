# Skrifttyper (selvhostede)

Filerne her bruges af `app/layout.tsx` via `next/font/local`. De hentes ikke fra Google under bygning.

- Delsæt: latin (dækker æ, ø, å).
- Licens: SIL Open Font License 1.1 (må frit bruges og videredistribueres, også kommercielt).
- Kilde: npm-pakkerne `@fontsource/schibsted-grotesk`, `@fontsource/pt-serif`, `@fontsource/ibm-plex-mono`,
  `@fontsource/source-serif-4` og `@fontsource/source-sans-3`.
- Source Serif 4 og Source Sans 3 bruges kun af sider, der endnu ikke er bygget om til designsystem v2.

Skal der tilføjes en vægt eller en kursiv: hent den tilsvarende `latin-<vægt>-<normal|italic>.woff2` fra
samme pakke, læg den her, og tilføj den i `app/layout.tsx`.
