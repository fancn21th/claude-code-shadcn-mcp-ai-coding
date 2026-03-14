import { ChatHeader } from "./chat-header"
import { MessageList } from "./message-list"
import { SuggestedQuestions } from "./suggested-questions"
import { ChatInput } from "./chat-input"
import type { ChatMessage } from "@/types"

interface ChatPanelProps {
  messages: ChatMessage[]
  isProcessing: boolean
  streamingText: string
  streamingMessageId: string | null
  sourceCount: number
  suggestedQuestions: string[]
  onSendMessage: (content: string) => void
  onConfirm: (blockId: string) => void
  onReject: (blockId: string) => void
}

export function ChatPanel({
  messages,
  isProcessing,
  streamingText,
  streamingMessageId,
  sourceCount,
  suggestedQuestions,
  onSendMessage,
  onConfirm,
  onReject,
}: ChatPanelProps) {
  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      <ChatHeader title="对话" />
      <MessageList
        messages={messages}
        streamingText={streamingText}
        streamingMessageId={streamingMessageId}
        onConfirm={onConfirm}
        onReject={onReject}
      />
      <SuggestedQuestions
        questions={suggestedQuestions}
        onSelect={onSendMessage}
      />
      <ChatInput
        sourceCount={sourceCount}
        isProcessing={isProcessing}
        onSend={onSendMessage}
      />
    </div>
  )
}
