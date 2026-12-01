import { useState } from "react"
import SyntaxHighlighter from "react-syntax-highlighter/dist/esm/prism"
import { vs } from "react-syntax-highlighter/dist/esm/styles/prism"


export function CodeBlock({ language, code }: { language: string; code: string }) {
  const [copied, setCopied] = useState(false)
  const isShell = ["sh", "bash", "shell", "zsh"].includes(language.toLowerCase())

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div style={{ border: "1px solid #e5e7eb", borderRadius: "6px", overflow: "hidden" }}>
      {/* Top Bar showing language / terminal indicator + Copy button */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "2px 8px",
          backgroundColor:  "#f3f4f6",
          color:  "#4b5563",
          fontSize: "12px",
          fontFamily: "monospace",
        }}
      >
        <span>{isShell ? `$ (${language})` : language}</span>
        <button
          onClick={handleCopy}
          type="button"
          style={{
            background: "transparent",
            border: "none",
            color:  "#374151",
            cursor: "pointer",
            fontSize: "12px",
          }}
        >
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>

      <SyntaxHighlighter
        style={vs}
        language={language}
        PreTag="div"
        customStyle={{
            margin:0
        }}
      >
        {code}
      </SyntaxHighlighter>
    </div>
  )
}
