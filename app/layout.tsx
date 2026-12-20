import type { Metadata } from "next";
import Script from "next/script";
import localFont from "next/font/local";
import "./globals.css";
import CookieBanner from "@/components/CookieBanner";
import SchemaOrg from "@/components/SchemaOrg";

// Skrifttyperne ligger i app/fonts og hentes ikke fra Google under bygning.
// Filerne er "latin"-delsættet (dækker æ, ø og å) og har den frie licens SIL OFL 1.1.
// Kilde: npm-pakkerne @fontsource/*. Se app/fonts/README.md.
const sourceSerif4 = localFont({
  src: [
    { path: "./fonts/source-serif-4-latin-300-normal.woff2", weight: "300", style: "normal" },
    { path: "./fonts/source-serif-4-latin-300-italic.woff2", weight: "300", style: "italic" },
    { path: "./fonts/source-serif-4-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/source-serif-4-latin-400-italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-source-serif",
  display: "swap",
});

const sourceSans3 = localFont({
  src: [
    { path: "./fonts/source-sans-3-latin-300-normal.woff2", weight: "300", style: "normal" },
    { path: "./fonts/source-sans-3-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/source-sans-3-latin-500-normal.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-source-sans",
  display: "swap",
});

// Designsystem v2. De to Source-fonte ovenfor bruges kun af sider, der endnu ikke er bygget om.
const schibstedGrotesk = localFont({
  src: [
    { path: "./fonts/schibsted-grotesk-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/schibsted-grotesk-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "./fonts/schibsted-grotesk-latin-800-normal.woff2", weight: "800", style: "normal" },
  ],
  variable: "--nf-grotesk",
  display: "swap",
});

const ptSerif = localFont({
  src: [
    { path: "./fonts/pt-serif-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/pt-serif-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
  variable: "--nf-ptserif",
  display: "swap",
});

const ibmPlexMono = localFont({
  src: [
    { path: "./fonts/ibm-plex-mono-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/ibm-plex-mono-latin-500-normal.woff2", weight: "500", style: "normal" },
  ],
  variable: "--nf-plexmono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.journalklar.dk"),
  alternates: {
    types: {
      "text/plain": "https://www.journalklar.dk/llms.txt",
    },
  },
  title: {
    default: "JournalKlar",
    template: "%s · JournalKlar",
  },
  description: "Journaludkast fra dine egne faglige noter. Uden optagelse af sessionen.",
  openGraph: {
    siteName: "JournalKlar",
    locale: "da_DK",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
  verification: {
    google: 'mnLKj6Vabzc2Zwq2gS9AuG2M0rSgQ3e5vRmGcTja7P8',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="da"
      className={`${sourceSerif4.variable} ${sourceSans3.variable} ${schibstedGrotesk.variable} ${ptSerif.variable} ${ibmPlexMono.variable} h-full antialiased`}
    >
      <head>
        <SchemaOrg />
        {/* Consent Mode v2: default denied, skal køre FØR GTM og GA4 */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('consent', 'default', {
                analytics_storage: 'denied',
                ad_storage: 'denied',
                ad_user_data: 'denied',
                ad_personalization: 'denied',
                wait_for_update: 500,
              });
              gtag('js', new Date());
            `,
          }}
        />
        {/* GA4 gtag.js: loader og config, kun hvis NEXT_PUBLIC_GA4_ID er sat */}
        {process.env.NEXT_PUBLIC_GA4_ID && (
          <>
            {/* eslint-disable-next-line @next/next/no-sync-scripts */}
            <script
              async
              src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA4_ID}`}
            />
            <script
              dangerouslySetInnerHTML={{
                __html: `gtag('config', '${process.env.NEXT_PUBLIC_GA4_ID}');`,
              }}
            />
          </>
        )}
      </head>
      <body className="min-h-full flex flex-col">
        {/* GTM noscript fallback: skal stå umiddelbart efter <body> */}
        {process.env.NEXT_PUBLIC_GTM_ID && (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${process.env.NEXT_PUBLIC_GTM_ID}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
            />
          </noscript>
        )}

        {children}

        {/* GTM loader: ikke i dev medmindre NEXT_PUBLIC_GTM_ID er sat i .env.local */}
        {process.env.NEXT_PUBLIC_GTM_ID && (
          <Script
            id="gtm-init"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `
                (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
                new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
                j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
                'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
                })(window,document,'script','dataLayer','${process.env.NEXT_PUBLIC_GTM_ID}');
              `,
            }}
          />
        )}

        <CookieBanner />
      </body>
    </html>
  );
}
