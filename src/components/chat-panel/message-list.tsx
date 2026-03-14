import { useEffect, useRef } from "react"
import { ScrollArea } from "@/components/ui/scroll-area"
import { MessageBubble } from "./message-bubble"
import type { ChatMessage } from "@/types"

interface MessageListProps {
  messages: ChatMessage[]
  streamingText: string
  streamingMessageId: string | null
  onConfirm: (blockId: string) => void
  onReject: (blockId: string) => void
}

export function MessageList({
  messages,
  streamingText,
  streamingMessageId,
  onConfirm,
  onReject,
}: MessageListProps) {
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages.length])

  useEffect(() => {
    if (streamingText) {
      bottomRef.current?.scrollIntoView({ behavior: "instant" as ScrollBehavior })
    }
  }, [streamingText])

  return (
    <ScrollArea className="flex-1">
      <div className="py-4">
        {messages.map((message) => (
          <MessageBubble
            key={message.id}
            message={message}
            isStreamingMessage={message.id === streamingMessageId}
            streamingText={streamingText}
            onConfirm={onConfirm}
            onReject={onReject}
          />
        ))}
        <div ref={bottomRef} />
      </div>
    </ScrollArea>
  )
}
