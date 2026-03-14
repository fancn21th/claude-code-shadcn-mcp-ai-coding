import { memo } from "react"
import { Pin, Copy, ThumbsUp, ThumbsDown } from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { StreamingText } from "./streaming-text"
import { ConfirmCard } from "./confirm-card"
import { TaskChecklist } from "./task-checklist"
import type { ChatMessage } from "@/types"

interface MessageBubbleProps {
  message: ChatMessage
  isStreamingMessage: boolean
  streamingText: string
  onConfirm: (blockId: string) => void
  onReject: (blockId: string) => void
}

export const MessageBubble = memo(function MessageBubble({
  message,
  isStreamingMessage,
  streamingText,
  onConfirm,
  onReject,
}: MessageBubbleProps) {
  if (message.role === "user") {
    const textBlock = message.blocks.find((b) => b.type === "text")
    return (
      <div className="flex justify-end px-6 py-3">
        <div className="max-w-[75%] rounded-2xl bg-muted px-4 py-2.5">
          <p className="text-sm">
            {textBlock?.type === "text" ? textBlock.content : ""}
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="px-6 py-3">
      {/* AI Avatar */}
      <div className="flex items-start gap-3">
        <Avatar className="mt-0.5 h-8 w-8 shrink-0">
          <AvatarFallback className="text-base">🐼</AvatarFallback>
        </Avatar>
        <div className="min-w-0 flex-1">
          {message.sourceCount != null && (
            <p className="mb-2 text-xs text-muted-foreground">
              {message.sourceCount} 个来源
            </p>
          )}

          {/* Blocks */}
          {(() => {
            const lastTextIdx = message.blocks.reduce(
              (last, block, i) => (block.type === "text" ? i : last),
              -1
            )
            return message.blocks.map((block, i) => {
              const key = `${message.id}-block-${i}`
              if (block.type === "text") {
                const isLastTextBlock = i === lastTextIdx
                const displayText =
                  isStreamingMessage && isLastTextBlock
                    ? streamingText
                    : block.content
                return (
                  <StreamingText
                    key={key}
                    text={displayText}
                    isStreaming={isStreamingMessage && isLastTextBlock}
                    className="mb-2 block"
                  />
                )
              }
              if (block.type === "confirm_card") {
                return (
                  <ConfirmCard
                    key={key}
                    block={block}
                    onConfirm={onConfirm}
                    onReject={onReject}
                  />
                )
              }
              if (block.type === "task_checklist") {
                return <TaskChecklist key={key} block={block} />
              }
              return null
            })
          })()}

          {/* Action bar */}
          {!isStreamingMessage && (
            <div className="mt-3 flex items-center gap-1">
              <Button
                variant="outline"
                size="sm"
                className="h-7 gap-1.5 rounded-full text-xs"
              >
                <Pin className="h-3 w-3" />
                保存到笔记
              </Button>
              <Separator orientation="vertical" className="mx-1 h-5" />
              <Button variant="ghost" size="icon" className="h-7 w-7">
                <Copy className="h-3.5 w-3.5" />
              </Button>
              <Button variant="ghost" size="icon" className="h-7 w-7">
                <ThumbsUp className="h-3.5 w-3.5" />
              </Button>
              <Button variant="ghost" size="icon" className="h-7 w-7">
                <ThumbsDown className="h-3.5 w-3.5" />
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
})
