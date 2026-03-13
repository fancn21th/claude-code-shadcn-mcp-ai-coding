import { useState, useRef } from "react"
import { SendHorizontal } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface ChatInputProps {
  onSend: (content: string) => void
  isProcessing?: boolean
  sourceCount?: number
}

export function ChatInput({
  onSend,
  isProcessing,
  sourceCount = 0,
}: ChatInputProps) {
  const [value, setValue] = useState("")
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const handleSend = () => {
    const trimmed = value.trim()
    if (!trimmed || isProcessing) return
    onSend(trimmed)
    setValue("")
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto"
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setValue(e.target.value)
    const ta = textareaRef.current
    if (ta) {
      ta.style.height = "auto"
      ta.style.height = `${ta.scrollHeight}px`
    }
  }

  return (
    <div className="shrink-0 border-t p-4">
      <div className="relative flex items-end gap-2 rounded-xl border bg-background px-3 py-2 shadow-sm focus-within:ring-1 focus-within:ring-ring">
        <textarea
          ref={textareaRef}
          value={value}
          onChange={handleInput}
          onKeyDown={handleKeyDown}
          disabled={isProcessing}
          placeholder="开始输入..."
          rows={1}
          className={cn(
            "flex-1 resize-none bg-transparent text-sm outline-none placeholder:text-muted-foreground",
            "max-h-[120px] min-h-[24px] py-0 leading-6",
            isProcessing && "cursor-not-allowed opacity-50"
          )}
        />
        <div className="flex shrink-0 items-center gap-2">
          {sourceCount > 0 && (
            <span className="text-xs whitespace-nowrap text-muted-foreground">
              {sourceCount} 个来源
            </span>
          )}
          <Button
            size="icon"
            className="h-7 w-7 shrink-0"
            disabled={!value.trim() || isProcessing}
            onClick={handleSend}
          >
            <SendHorizontal className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>
    </div>
  )
}
