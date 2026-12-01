import { useEffect, useState } from "react"
import { Twitter, Linkedin, Link as LinkIcon, type LucideIcon } from "lucide-react"

function ShareIcon({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <button className="text-zinc-400 hover:text-black transition-colors">
      <Icon className="w-5 h-5" />
    </button>
  )
}

export function ShareSidebar({ title }: { title: string }) {
  const [blogUrl, setBlogUrl] = useState<string>()

  useEffect(() => {
    setBlogUrl(window.location.toString())
  }, [])

  return (
    <aside className="hidden lg:block lg:col-span-1 lg:col-start-11">
      <div className="sticky top-32 flex flex-col gap-8 items-center py-4">
        <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-zinc-400 ">
          Share
        </span>

        <a href={`https://twitter.com/share?text=${encodeURIComponent(title)}&url=${blogUrl}`}>
          <ShareIcon icon={Twitter} />
        </a>

        <a href={`https://www.linkedin.com/shareArticle/?mini=true&url=${blogUrl}`}>
          <ShareIcon icon={Linkedin} />
        </a>

        <a
          href={blogUrl}
          onClick={(event) => {
            event.preventDefault()
            if (!event.currentTarget.href) return

            navigator.clipboard.writeText(event.currentTarget.href).then(
              () => console.log("Copied!"),
              () => console.log("Copy error")
            )
          }}
        >
          <ShareIcon icon={LinkIcon} />
        </a>
      </div>
    </aside>
  )
}