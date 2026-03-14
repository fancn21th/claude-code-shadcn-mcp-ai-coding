import { useMemo } from "react"
import { cn } from "@/lib/utils"

interface StreamingTextProps {
  text: string
  isStreaming?: boolean
  className?: string
}

function renderBoldText(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/)
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={i}>{part.slice(2, -2)}</strong>
    }
    return <span key={i}>{part}</span>
  })
}

export function StreamingText({
  text,
  isStreaming = false,
  className,
}: StreamingTextProps) {
  const lines = useMemo(() => text.split("\n"), [text])

  return (
    <span
      className={cn("text-sm leading-relaxed whitespace-pre-wrap", className)}
    >
      {lines.map((line, i) => (
        <span key={i}>
          {renderBoldText(line)}
          {i < lines.length - 1 && <br />}
        </span>
      ))}
      {isStreaming && (
        <span className="ml-0.5 inline-block h-4 w-0.5 animate-[blink_1s_ease-in-out_infinite] bg-foreground align-middle" />
      )}
    </span>
  )
}
