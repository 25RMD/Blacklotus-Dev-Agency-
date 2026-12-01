import { User } from "lucide-react"
import {
  DEFAULT_AUTHOR,
  DEFAULT_AUTHOR_BIO,
  type PostFrontmatter,
} from "../../lib/blog"

type AuthorCardProps = {
  metadata: Pick<PostFrontmatter, "author" | "authorImage" | "authorBio">
}

export function AuthorCard({ metadata }: AuthorCardProps) {
  return (
    <div className="px-2 mt-10 mb-30 pt-10 border-t border-zinc-200 flex items-center gap-2 md:gap-6">
      <div className="min-w-15 w-20 h-20 bg-zinc-100 rounded-full flex items-center justify-center overflow-hidden">
        {metadata.authorImage ? (
          <img
            src={metadata.authorImage}
            alt={metadata.author}
            className="w-full"
          />
        ) : (
          <User className="w-10 h-10 text-zinc-300" />
        )}
      </div>
      <div>
        <h4 className="text-[10px] font-medium uppercase tracking-[0.18em] text-zinc-500">
          Written by
        </h4>
        <h3 className="text-2xl font-display font-semibold tracking-[-0.02em] text-black mt-1">
          {metadata.author || DEFAULT_AUTHOR}
        </h3>
        <p className="text-[15px] leading-relaxed text-zinc-600 mt-2 max-w-md">
          {metadata.authorBio || DEFAULT_AUTHOR_BIO}
        </p>
      </div>
    </div>
  )
}