import Link from 'next/link'
import MobileMenu from '@/components/sections/MobileMenu'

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

        <Link href="/" className="font-grotesk text-[22px] font-extrabold tracking-[-0.02em] text-white">
          JournalKlar
        </Link>

        <div className="flex items-center gap-5 md:gap-8">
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
            className="inline-flex items-center min-h-[44px] px-5 rounded-[4px] bg-mark text-ink font-grotesk text-[16px] font-medium hover:brightness-95 transition"
          >
            Start prøveperiode
          </a>
          <MobileMenu />
        </div>

      </div>
    </nav>
  )
}
