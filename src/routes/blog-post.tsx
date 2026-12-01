import type { Route } from "./+types/blog-post.ts"
import { BlogLayout } from "./blog-list"
import { buildMeta } from "../lib/seo"
import { getReadingTime } from "../lib/blog.ts"
import { loadPost } from "../lib/blog.server.ts"
import { buildPostMeta } from "../lib/blog-meta.ts"
import { ArticleJsonLd } from "@/components/blog/ArticleJsonLd.tsx"
import { PostHeader } from "@/components/blog/PostHeader.tsx"
import { MarkdownContent } from "@/components/blog/MarkdownContent.tsx"
import { AuthorCard } from "@/components/blog/AuthorCard.tsx"
import { ShareSidebar } from "@/components/blog/ShareSidebar.tsx"
import "./blog-post.css"

const ARTICLE_CLASSES =
  "px-2 prose prose-lg max-w-screen prose-pre:bg-background lg:max-w-3xl lg:px-6 py-20 prose-headings:font-display prose-headings:font-semibold prose-headings:tracking-[-0.03em] prose-headings:leading-tight prose-p:text-zinc-700 prose-p:leading-relaxed  prose-a:text-blue-600 dark:prose-invert"

export async function loader({ params }: Route.LoaderArgs) {
  return loadPost(params.slug)
}

export const meta: Route.MetaFunction = ({ data, params }) => {
  if (!data) {
    return buildMeta({
      title: "Article Not Found | Black Lotus",
      description: "The requested Black Lotus article could not be found.",
      path: `/blog/${params.slug ?? ""}`,
    })
  }

  return buildPostMeta(data)
}

export default function BlogPost({ loaderData }: Route.ComponentProps) {
  const { metadata, content, slug, excerpt } = loaderData

  return (
    <>
      <ArticleJsonLd metadata={metadata} slug={slug} excerpt={excerpt} />
      <BlogLayout>
        <div className="grid grid-cols-1 relative">
          <div className="mx-auto">
            <article className={ARTICLE_CLASSES}>
              <PostHeader
                metadata={metadata}
                readingTime={getReadingTime(content).text}
              />
              <MarkdownContent content={content} />
            </article>
            <AuthorCard metadata={metadata} />
          </div>

          <ShareSidebar title={metadata.title} />
        </div>
      </BlogLayout>
    </>
  )
}