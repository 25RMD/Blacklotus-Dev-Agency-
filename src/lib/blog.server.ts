import fs from "node:fs"
import matter from "gray-matter"
import { createExcerpt, type PostFrontmatter } from "./blog"

const POSTS_DIR = "./src/content/posts"

/** Reads a markdown post from disk and splits it into frontmatter + body. */
export function loadPost(slug: string) {
  const file = fs.readFileSync(`${POSTS_DIR}/${slug}.md`, "utf-8")
  const { data, content } = matter(file)
  const metadata = data as PostFrontmatter

  return {
    metadata,
    content,
    slug,
    excerpt: metadata.excerpt || createExcerpt(content),
  }
}