import { seo, toAbsoluteUrl } from "../../lib/seo"
import {
  DEFAULT_AUTHOR,
  parseTags,
  toIsoDate,
  type PostFrontmatter,
} from "../../lib/blog"

type ArticleJsonLdProps = {
  metadata: PostFrontmatter
  slug: string
  excerpt: string
}

export function ArticleJsonLd({ metadata, slug, excerpt }: ArticleJsonLdProps) {
  const tags = parseTags(metadata.tags)

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: metadata.title,
    description: excerpt,
    image: toAbsoluteUrl(metadata.image || seo.defaultOgImage),
    datePublished: toIsoDate(metadata.date),
    articleSection: metadata.category,
    keywords: tags.length ? tags.join(", ") : undefined,
    author: {
      "@type": "Person",
      name: metadata.author || DEFAULT_AUTHOR,
    },
    publisher: {
      "@type": "Organization",
      name: seo.siteName,
      logo: {
        "@type": "ImageObject",
        url: `${seo.siteUrl}/logo.png`,
      },
    },
    mainEntityOfPage: `${seo.siteUrl}/blog/${slug}`,
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        // Escape "<" so a title can never close the script tag early.
        __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
      }}
    />
  )
}