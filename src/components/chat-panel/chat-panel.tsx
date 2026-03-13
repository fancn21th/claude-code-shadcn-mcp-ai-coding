import { ChatHeader } from "./chat-header"
import { MessageList } from "./message-list"
import { SuggestedQuestions } from "./suggested-questions"
import { ChatInput } from "./chat-input"
import { mockSources } from "@/mock/sources"
import type { ChatMessage } from "@/types"

interface ChatPanelProps {
  messages: ChatMessage[]
  isProcessing: boolean
  streamingMessageId: string | null
  streamingText: string
  onSend: (content: string) => void
  onConfirm: (blockId: string) => void
  onReject: (blockId: string) => void
}

export function ChatPanel({
  messages,
  isProcessing,
  streamingMessageId,
  streamingText,
  onSend,
  onConfirm,
  onReject,
}: ChatPanelProps) {
  const sourceCount = mockSources.filter(
    (s) => s.parseStatus === "completed"
  ).length

  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      <ChatHeader />
      <MessageList
        messages={messages}
        streamingMessageId={streamingMessageId}
        streamingText={streamingText}
        onConfirm={onConfirm}
        onReject={onReject}
      />
      <SuggestedQuestions onSend={onSend} disabled={isProcessing} />
      <ChatInput
        onSend={onSend}
        isProcessing={isProcessing}
        sourceCount={sourceCount}
      />
    </div>
  )
}
