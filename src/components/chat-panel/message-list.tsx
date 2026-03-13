import { useEffect, useRef } from "react"
import { ScrollArea } from "@/components/ui/scroll-area"
import { MessageBubble } from "./message-bubble"
import type { ChatMessage } from "@/types"

interface MessageListProps {
  messages: ChatMessage[]
  streamingMessageId: string | null
  streamingText: string
  onConfirm: (blockId: string) => void
  onReject: (blockId: string) => void
}

export function MessageList({
  messages,
  streamingMessageId,
  streamingText,
  onConfirm,
  onReject,
}: MessageListProps) {
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages, streamingText])

  return (
    <ScrollArea className="flex-1">
      <div className="space-y-2 py-4">
        {messages.map((message) => (
          <MessageBubble
            key={message.id}
            message={message}
            isStreamingMessage={message.id === streamingMessageId}
            streamingText={
              message.id === streamingMessageId ? streamingText : undefined
            }
            onConfirm={onConfirm}
            onReject={onReject}
          />
        ))}
        <div ref={bottomRef} />
      </div>
    </ScrollArea>
  )
}
