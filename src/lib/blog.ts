/**
 * Pure helpers for blog posts. Safe to import on both server and client.
 * (Anything that touches the file system lives in `blog.server.ts`.)
 */

export type PostFrontmatter = {
  title: string
  date: string | Date
  image?: string
  category?: string
  /** Comma separated string ("Backend, Databases") or a YAML list. */
  tags?: string | string[]
  author?: string
  authorImage?: string
  authorBio?: string
  /** Optional hand-written description used for SEO / social previews. */
  excerpt?: string
}

export const DEFAULT_AUTHOR = "Black Lotus Team"
export const DEFAULT_AUTHOR_BIO =
  "Engineering at Black Lotus. Building high-performance digital experiences across Africa."

export const createExcerpt = (content: string) =>
  content
    .replace(/^---[\s\S]*?---/, "")
    .replace(/`{1,3}[\s\S]*?`{1,3}/g, " ")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[#>*_-]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 160)

export function getReadingTime(text: string, wordsPerMinute = 200) {
  const words = text.trim().split(/\s+/).length
  const minutes = Math.ceil(words / wordsPerMinute)

  return {
    words,
    minutes,
    text: `${minutes} min read`,
  }
}

/** "Backend, Databases" | ["Backend", "Databases"] -> ["Backend", "Databases"] */
export function parseTags(tags: PostFrontmatter["tags"]): string[] {
  const list = Array.isArray(tags) ? tags : (tags ?? "").split(",")
  return list.map((tag) => String(tag).trim()).filter(Boolean)
}

/** ISO string for structured data / meta tags, or undefined if the date is invalid. */
export function toIsoDate(value: PostFrontmatter["date"]): string | undefined {
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? undefined : date.toISOString()
}

export function formatPostDate(value: PostFrontmatter["date"]) {
  return new Date(value).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  })
}