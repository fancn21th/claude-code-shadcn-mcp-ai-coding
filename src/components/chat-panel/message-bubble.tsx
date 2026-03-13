import { Bot } from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { StreamingText } from "./streaming-text"
import { ConfirmCard } from "./confirm-card"
import { TaskChecklist } from "./task-checklist"
import type { ChatMessage } from "@/types"

interface MessageBubbleProps {
  message: ChatMessage
  isStreamingMessage?: boolean
  streamingText?: string
  onConfirm: (blockId: string) => void
  onReject: (blockId: string) => void
}

export function MessageBubble({
  message,
  isStreamingMessage,
  streamingText,
  onConfirm,
  onReject,
}: MessageBubbleProps) {
  const isUser = message.role === "user"

  if (isUser) {
    return (
      <div className="flex justify-end px-4 py-1">
        <div className="max-w-[75%] rounded-2xl bg-muted px-4 py-2.5">
          {message.blocks.map((block, i) => {
            if (block.type === "text") {
              return (
                <p
                  key={i}
                  className="text-sm leading-relaxed whitespace-pre-wrap"
                >
                  {block.content}
                </p>
              )
            }
            return null
          })}
        </div>
      </div>
    )
  }

  return (
    <div className="flex gap-3 px-4 py-1">
      <Avatar className="mt-0.5 h-8 w-8 shrink-0">
        <AvatarFallback className="bg-primary text-xs text-primary-foreground">
          <Bot className="h-4 w-4" />
        </AvatarFallback>
      </Avatar>
      <div className="max-w-[85%] min-w-0 flex-1">
        {message.blocks.map((block, i) => {
          if (block.type === "text") {
            const displayText =
              isStreamingMessage && i === message.blocks.length - 1
                ? (streamingText ?? block.content)
                : block.content

            return (
              <StreamingText
                key={i}
                text={displayText}
                isStreaming={
                  isStreamingMessage && i === message.blocks.length - 1
                }
                className="block"
              />
            )
          }
          if (block.type === "confirm_card") {
            return (
              <ConfirmCard
                key={i}
                block={block}
                onConfirm={() => onConfirm(block.id)}
                onReject={() => onReject(block.id)}
              />
            )
          }
          if (block.type === "task_checklist") {
            return <TaskChecklist key={i} block={block} />
          }
          return null
        })}
      </div>
    </div>
  )
}
