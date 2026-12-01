import ReactMarkdown from "react-markdown"
import remarkGithubAlerts from "remark-gh-alerts"
import remarkGfm from "remark-gfm"
import type { ComponentPropsWithoutRef, ReactNode } from "react"
import { CodeBlock } from "@/components/CodeBlock.tsx"

type MarkdownCodeProps = ComponentPropsWithoutRef<"code"> & {
  inline?: boolean
  children?: ReactNode
}

// CodeBlock renders its own <pre>, so the wrapper <pre> must add no spacing.
function MarkdownPre({ children, ...props }: ComponentPropsWithoutRef<"pre">) {
  return (
    <pre style={{ padding: 0, margin: 0 }} {...props}>
      {children}
    </pre>
  )
}
function MarkdownTable({ node, ...props }: ComponentPropsWithoutRef<"table">) {
  return (
    <div className="overflow-x-auto max-w-full">
      <table
        className="[&_th:last-child]:min-w-[260px] [&_td:last-child]:min-w-[260px]"
        {...props}
      />
    </div>
  )
}

function MarkdownCode({ inline, className, children, ...props }: MarkdownCodeProps) {
  const match = /language-([\w-]+)/.exec(className || "")
  const isInline = inline ?? (!match && !String(children).includes("\n"))

  if (isInline) {
    return (
      <code className={className} {...props}>
        {children}
      </code>
    )
  }

  return (
    <CodeBlock
      language={match ? match[1] : "text"}
      code={String(children).replace(/\n$/, "")}
    />
  )
}

const remarkPlugins = [remarkGithubAlerts, remarkGfm]
const components = { pre: MarkdownPre, code: MarkdownCode, table: MarkdownTable,   }

export function MarkdownContent({ content }: { content: string }) {
  return (
    <ReactMarkdown remarkPlugins={remarkPlugins} components={components}>
      {content}
    </ReactMarkdown>
  )
}