import { cn } from "@/lib/utils"

interface StreamingTextProps {
  text: string
  isStreaming?: boolean
  className?: string
}

function renderWithBold(text: string) {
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
  isStreaming,
  className,
}: StreamingTextProps) {
  return (
    <span className={cn("text-sm leading-relaxed", className)}>
      {renderWithBold(text)}
      {isStreaming && (
        <span className="streaming-cursor ml-0.5 inline-block h-[1em] w-[2px] bg-foreground align-middle" />
      )}
    </span>
  )
}
