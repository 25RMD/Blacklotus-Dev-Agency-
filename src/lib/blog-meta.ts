import type { MetaDescriptor } from "react-router"
import { buildMeta, seo, toAbsoluteUrl } from "./seo"
import {
  DEFAULT_AUTHOR,
  getReadingTime,
  parseTags,
  toIsoDate,
  type PostFrontmatter,
} from "./blog.ts"

type PostMetaInput = {
  metadata: PostFrontmatter
  content: string
  slug: string
  excerpt: string
}

/** Identifies a meta tag so a later one can replace an earlier one. */
function metaKey(descriptor: MetaDescriptor): string | undefined {
  const d = descriptor as Record<string, unknown>
  if ("title" in d) return "title"
  if ("property" in d) return `property:${d.property}`
  if ("name" in d) return `name:${d.name}`
  return undefined
}

/**
 * Appends `overrides` to `base`, dropping any tag in `base` that the overrides
 * redefine. This guarantees we never emit duplicate og:* / twitter:* tags,
 * whatever `buildMeta` already outputs.
 */
function mergeMeta(base: MetaDescriptor[], overrides: MetaDescriptor[]) {
  const overridden = new Set(overrides.map(metaKey).filter(Boolean))
  return [...base.filter((d) => !overridden.has(metaKey(d))), ...overrides]
}

const property = (name: string, content?: string): MetaDescriptor[] =>
  content ? [{ property: name, content }] : []

const name = (n: string, content?: string): MetaDescriptor[] =>
  content ? [{ name: n, content }] : []

export function buildPostMeta({ metadata, content, slug, excerpt }: PostMetaInput) {
  const tags = parseTags(metadata.tags)
  const author = metadata.author || DEFAULT_AUTHOR
  const url = `${seo.siteUrl}/blog/${slug}`
  const image = toAbsoluteUrl(metadata.image || seo.defaultOgImage)
  const publishedTime = toIsoDate(metadata.date)

  // Page <title>, description, canonical, keywords etc. still come from buildMeta.
  const base = buildMeta({
    title: `${metadata.title} | Black Lotus Engineering Blog`,
    description: excerpt,
    path: `/blog/${slug}`,
    image,
    type: "article",
    keywords: [
      metadata.title,
      ...tags,
      "engineering blog nigeria",
      "software development article africa",
      "black lotus blog",
    ],
  }) as MetaDescriptor[]

  const social: MetaDescriptor[] = [
    // Open Graph: Facebook, WhatsApp, LinkedIn, Slack, Telegram, iMessage
    ...property("og:type", "article"),
    ...property("og:site_name", seo.siteName),
    ...property("og:url", url),
    ...property("og:title", metadata.title),
    ...property("og:description", excerpt),
    ...property("og:image", image),
    ...property("og:image:alt", metadata.title),

    // Article specifics
    ...property("article:published_time", publishedTime),
    ...property("article:author", author),
    ...property("article:section", metadata.category),
    ...tags.flatMap((tag) => property("article:tag", tag)),

    // X / Twitter
    ...name("twitter:card", "summary_large_image"),
    ...name("twitter:title", metadata.title),
    ...name("twitter:description", excerpt),
    ...name("twitter:image", image),
    ...name("twitter:image:alt", metadata.title),
    ...name("twitter:label1", "Written by"),
    ...name("twitter:data1", author),
    ...name("twitter:label2", "Reading time"),
    ...name("twitter:data2", getReadingTime(content).text),
  ]

  return mergeMeta(base, social)
}