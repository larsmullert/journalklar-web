import Link from "next/link";
import CookieSettingsButton from "@/components/ui/CookieSettingsButton";
import Logo from "@/components/Logo";

const produkt = [
  { label: "Sådan virker det", href: "/saadan-virker-journalklar" },
  { label: "Priser", href: "/#pris" },
  { label: "FAQ", href: "/faq" },
];

const journalklar = [
  { label: "Tilgang", href: "/tilgang" },
  { label: "Bag om", href: "/om" },
  { label: "Sikkerhed", href: "/sikkerhed" },
  { label: "Artikler", href: "/blog" },
];

const juridisk = [
  { label: "Privatlivspolitik", href: "/privatlivspolitik" },
  { label: "Handelsbetingelser", href: "/handelsbetingelser" },
  { label: "Databehandleraftale", href: "/databehandleraftale" },
  { label: "Cookiepolitik", href: "/cookiepolitik" },
];

function ColLabel({ children }: { children: React.ReactNode }) {
  return <div className="font-plexmono text-[13px] font-normal text-ink mb-[14px]">{children}</div>;
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} className="block font-grotesk text-[17px] font-normal text-ink no-underline hover:underline underline-offset-4 leading-[1.5]">
      {children}
    </a>
  );
}

export default function Footer() {
  return (
    <footer className="bg-grey-300 text-ink">
      <div className="max-w-[1120px] mx-auto px-6 md:px-10 pt-[72px] pb-8 grid grid-cols-2 gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr] md:gap-12">

        <div className="col-span-2 md:col-span-1">
          <Link href="/" aria-label="JournalKlar, til forsiden" className="inline-block mb-5">
            <Logo className="h-[36px] w-auto" />
          </Link>
          <p className="font-ptserif text-[17px] leading-[1.5] max-w-[320px] m-0">
            Et specialiseret journalværktøj til privatpraktiserende psykologer.
            Bygget og drevet fra Danmark.
          </p>
        </div>

        <div>
          <ColLabel>produkt</ColLabel>
          <div className="flex flex-col gap-[10px]">
            {produkt.map(({ label, href }) => (
              <FooterLink key={label} href={href}>{label}</FooterLink>
            ))}
          </div>
        </div>

        <div>
          <ColLabel>journalklar</ColLabel>
          <div className="flex flex-col gap-[10px]">
            {journalklar.map(({ label, href }) => (
              <FooterLink key={label} href={href}>{label}</FooterLink>
            ))}
          </div>
        </div>

        <div>
          <ColLabel>juridisk</ColLabel>
          <div className="flex flex-col gap-[10px]">
            {juridisk.map(({ label, href }) => (
              <FooterLink key={label} href={href}>{label}</FooterLink>
            ))}
            <CookieSettingsButton />
          </div>
        </div>

      </div>

      <div className="max-w-[1120px] mx-auto px-6 md:px-10 pb-10">
        <div className="border-t border-ink pt-5 flex flex-col gap-2 md:flex-row md:justify-between font-plexmono text-[13px]">
          <span>© 2026 JournalKlar · CVR: 35949542 · Aalborg, Danmark</span>
          <span>Bygget af en psykolog. I Danmark <span role="img" aria-label="Dansk flag">🇩🇰</span></span>
        </div>
      </div>
    </footer>
  );
}
