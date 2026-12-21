import Link from 'next/link'
import { getAllArticles } from '@/lib/blog'
import { MONO } from '@/components/pages/blocks'

// "Læs også" i bunden af hver artikel: links til de andre artikler.
// Gør det lettere for både læsere og søgemaskiner at finde rundt mellem artiklerne,
// uden at ændre i selve artikelteksterne.
export default function LaesOgsaa({ currentSlug }: { currentSlug: string }) {
  const andre = getAllArticles().filter((a) => a.slug !== currentSlug)
  if (andre.length === 0) return null

  return (
    <nav aria-label="Andre artikler" className="mt-12 border-t-2 border-ink pt-8">
      <p className={`${MONO} m-0 mb-5 text-[14px] text-text-muted`}>Læs også</p>
      <ul className="m-0 p-0 list-none flex flex-col gap-4">
        {andre.map((a) => (
          <li key={a.slug}>
            <Link
              href={`/blog/${a.slug}`}
              className="font-grotesk font-extrabold text-[20px] md:text-[22px] leading-[1.25] tracking-[-0.02em] text-ink underline-offset-4 hover:underline"
            >
              {a.title}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
