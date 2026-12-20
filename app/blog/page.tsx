import { getAllArticles } from '@/lib/blog'
import type { Metadata } from 'next'
import Link from 'next/link'
import Nav from '@/components/sections/Nav'
import Footer from '@/components/sections/Footer'
import { WRAP, MONO, H1, Marker } from '@/components/pages/blocks'

export const metadata: Metadata = {
  title: 'Journalføring og AI: artikler til psykologer',
  description: 'Faglige artikler om journalføring, BEK 1361, GDPR og AI-assisterede journalnotater til privatpraktiserende psykologer i Danmark.',
  alternates: {
    canonical: 'https://www.journalklar.dk/blog',
  },
  openGraph: {
    title: 'Journalføring og AI: artikler til psykologer · JournalKlar',
    description: 'Faglige artikler om journalføring, BEK 1361, GDPR og AI-assisterede journalnotater til privatpraktiserende psykologer i Danmark.',
    url: 'https://www.journalklar.dk/blog',
    type: 'website',
  },
}

export default function BlogPage() {
  const articles = getAllArticles()

  return (
    <>
      <Nav />
      <main>
        <section className="bg-white">
          <div className={`${WRAP} pt-14 pb-12 md:pt-20 md:pb-16 flex flex-col gap-8`}>
            <div className={`${MONO} text-[14px] text-text-muted`}>Faglige artikler</div>
            <h1 className={`${H1} max-w-[1000px]`}>
              Viden om <Marker>journalføring og AI</Marker>
            </h1>
          </div>
        </section>

        <section className="bg-white">
          <div className={`${WRAP} pb-20 md:pb-[112px]`}>
            <div>
              {articles.map((article) => (
                <Link
                  key={article.slug}
                  href={`/blog/${article.slug}`}
                  className="border-t-2 border-ink py-8 flex flex-col gap-3 md:flex-row md:gap-x-12 text-ink no-underline"
                >
                  <div className={`${MONO} md:flex-[0_0_220px] text-[14px] text-text-muted`}>
                    {article.dato} · {article.laese_tid}
                  </div>
                  <div className="md:flex-1 flex flex-col gap-3">
                    <h2 className="m-0 text-ink font-grotesk font-extrabold text-[clamp(24px,2.6vw,36px)] leading-[1.12] tracking-[-0.035em]">
                      {article.title}
                    </h2>
                    <p className="m-0 font-ptserif text-[18px] leading-[1.55]">{article.seo_description}</p>
                  </div>
                </Link>
              ))}
              <div className="border-t-2 border-ink" />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
