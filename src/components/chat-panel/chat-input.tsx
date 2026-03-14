import { useState, useRef, KeyboardEvent } from "react"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface ChatInputProps {
  sourceCount: number
  isProcessing: boolean
  onSend: (message: string) => void
}

export function ChatInput({
  sourceCount,
  isProcessing,
  onSend,
}: ChatInputProps) {
  const [value, setValue] = useState("")
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const handleSend = () => {
    if (!value.trim() || isProcessing) return
    onSend(value)
    setValue("")
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto"
    }
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const handleInput = () => {
    const el = textareaRef.current
    if (!el) return
    el.style.height = "auto"
    el.style.height = `${el.scrollHeight}px`
  }

  return (
    <div className="shrink-0 px-6 pb-5">
      <div
        className={cn(
          "flex items-end gap-3 rounded-full border bg-background px-4 py-2.5",
          isProcessing && "opacity-60"
        )}
      >
        <textarea
          ref={textareaRef}
          rows={1}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          onInput={handleInput}
          disabled={isProcessing}
          placeholder="开始输入..."
          className="max-h-40 flex-1 resize-none bg-transparent py-0.5 text-sm outline-none placeholder:text-muted-foreground"
        />
        <div className="flex shrink-0 items-center gap-2">
          <span className="text-xs whitespace-nowrap text-muted-foreground">
            {sourceCount} 个来源
          </span>
          <Button
            size="icon"
            className="h-7 w-7 shrink-0 rounded-full"
            disabled={!value.trim() || isProcessing}
            onClick={handleSend}
          >
            <ArrowRight className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>
    </div>
  )
}
