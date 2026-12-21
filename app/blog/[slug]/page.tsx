import { getAllArticles, getArticleBySlug } from '@/lib/blog'
import type { Metadata } from 'next'
import ArticleSchema from '@/components/blog/ArticleSchema'
import AuthorBox from '@/components/blog/AuthorBox'
import LaesOgsaa from '@/components/blog/LaesOgsaa'
import Nav from '@/components/sections/Nav'
import Footer from '@/components/sections/Footer'
import { MONO } from '@/components/pages/blocks'

export async function generateStaticParams() {
  return getAllArticles().map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const article = await getArticleBySlug(slug)
  const url = `https://www.journalklar.dk/blog/${slug}`

  return {
    title: article.title,
    description: article.seo_description,
    alternates: { canonical: url },
    openGraph: {
      title: article.title,
      description: article.seo_description,
      url,
      type: 'article',
    },
  }
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const article = await getArticleBySlug(slug)

  // Split at "## Kilder" — AuthorBox renders between brødtekst and kildeafsnit
  const sourcesMatch = article.contentHtml.match(/<h2[^>]*>\s*Kilder\s*<\/h2>/i)
  const splitIndex = sourcesMatch
    ? article.contentHtml.indexOf(sourcesMatch[0])
    : -1
  const mainHtml =
    splitIndex >= 0 ? article.contentHtml.slice(0, splitIndex) : article.contentHtml
  const sourcesHtml = splitIndex >= 0 ? article.contentHtml.slice(splitIndex) : null

  return (
    <>
      <Nav />
      <main className="bg-white">
        <ArticleSchema
          title={article.title}
          seo_description={article.seo_description}
          datePublished={article.datePublished}
          dateModified={article.dateModified}
          slug={slug}
        />

        <article className="max-w-[760px] mx-auto px-6 md:px-10 pt-14 pb-24 md:pt-20 md:pb-32">
          {/* HEADER */}
          <header className="mb-12 flex flex-col gap-6">
            <p className={`${MONO} m-0 text-[14px] text-text-muted`}>
              {article.dato}
              {article.opdateret && article.opdateret !== article.dato && (
                <> · opdateret {article.opdateret}</>
              )}
              {' · '}
              {article.laese_tid}
            </p>
            <h1 className="m-0 text-ink font-grotesk font-extrabold text-[clamp(34px,5vw,60px)] leading-[1.05] tracking-[-0.04em]">
              {article.title}
            </h1>
          </header>

          {/* BRØDTEKST */}
          <div
            className="article-prose"
            dangerouslySetInnerHTML={{ __html: mainHtml }}
          />

          {/* FORFATTERBOX */}
          <AuthorBox />

          {/* NOTE: IKKE JURIDISK RÅDGIVNING */}
          <p className="m-0 mt-8 font-ptserif text-[16px] leading-[1.5] text-text-muted">
            Artiklen er en faglig gennemgang af regler og kilder, ikke juridisk
            rådgivning. JournalKlars egne fortolkninger er markeret som
            fortolkninger. Er du i tvivl om din konkrete situation, så kontakt din
            faglige organisation, Styrelsen for Patientsikkerhed eller en advokat.
          </p>

          {/* KILDEAFSNIT */}
          {sourcesHtml && (
            <div
              className="article-prose article-sources"
              dangerouslySetInnerHTML={{ __html: sourcesHtml }}
            />
          )}

          {/* LÆS OGSÅ */}
          <LaesOgsaa currentSlug={slug} />
        </article>
      </main>
      <Footer />
    </>
  )
}
