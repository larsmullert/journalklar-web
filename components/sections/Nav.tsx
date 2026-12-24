import Link from 'next/link'
import MobileMenu from '@/components/sections/MobileMenu'
import Logo from '@/components/Logo'

const links = [
  { label: 'Sådan virker det', href: '/saadan-virker-journalklar' },
  { label: 'Tilgang', href: '/tilgang' },
  { label: 'Sikkerhed', href: '/sikkerhed' },
  { label: 'Bag om', href: '/om' },
]

export default function Nav() {
  return (
    <nav className="sticky top-0 z-[500] bg-ink text-white">
      <div className="max-w-[1120px] mx-auto px-6 md:px-10 min-h-[72px] py-3 flex items-center justify-between gap-4">

        <Link href="/" aria-label="JournalKlar, til forsiden" className="block">
          <Logo onDark className="h-[28px] md:h-[32px] w-auto" />
        </Link>

        <div className="flex items-center gap-3 sm:gap-5 md:gap-8">
          {links.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              className="hidden md:block font-grotesk text-[16px] font-normal text-white hover:underline underline-offset-4"
            >
              {label}
            </a>
          ))}
          <a
            href="https://app.journalklar.dk"
            className="hidden md:block font-grotesk text-[16px] font-normal text-white hover:underline underline-offset-4"
          >
            Log ind
          </a>
          <a
            href="/tilmeld"
            data-track="cta-tilmeld"
            data-location="nav"
            className="max-[359px]:hidden inline-flex items-center min-h-[44px] px-3 sm:px-5 rounded-[4px] bg-mark text-ink font-grotesk text-[14px] sm:text-[16px] whitespace-nowrap font-medium hover:brightness-95 transition"
          >
            Start prøveperiode
          </a>
          <MobileMenu />
        </div>

      </div>
    </nav>
  )
}
