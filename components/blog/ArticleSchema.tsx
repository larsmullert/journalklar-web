import { ORGANIZATION_ID, PERSON_ID } from '@/components/SchemaOrg'

interface Props {
  title: string
  seo_description: string
  datePublished: string
  dateModified: string
  slug: string
}

export default function ArticleSchema({ title, seo_description, datePublished, dateModified, slug }: Props) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description: seo_description,
    datePublished,
    dateModified,
    // Peger på de fælles beskrivelser i components/SchemaOrg.tsx
    author: { '@id': PERSON_ID },
    publisher: { '@id': ORGANIZATION_ID },
    url: `https://www.journalklar.dk/blog/${slug}`,
    inLanguage: 'da-DK',
    isPartOf: {
      '@type': 'Blog',
      name: 'JournalKlar — Faglige artikler',
      url: 'https://www.journalklar.dk/blog',
    },
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}
