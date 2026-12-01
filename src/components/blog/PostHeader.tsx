import { formatPostDate, type PostFrontmatter } from "../../lib/blog"

type PostHeaderProps = {
  metadata: PostFrontmatter
  readingTime: string
}

export function PostHeader({ metadata, readingTime }: PostHeaderProps) {
  return (
    <>
      <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-zinc-500">
        {metadata.category}
      </span>

      <h1>{metadata.title}</h1>

      <div className="flex items-center gap-4 text-[11px] uppercase tracking-[0.16em] text-zinc-400">
        <p>{formatPostDate(metadata.date)}</p>
        <span>•</span>
        <p>{readingTime}</p>
      </div>

      {metadata.image && (
        <div className="w-full overflow-hidden">
          <img
            src={metadata.image}
            alt={metadata.title}
            className="w-full h-auto object-cover max-h-[500px] m-0"
          />
        </div>
      )}
    </>
  )
}