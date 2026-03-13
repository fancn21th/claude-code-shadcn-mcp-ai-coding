import { ThreeColumnLayout } from "@/components/layout/three-column-layout"
import { SourcePanel } from "@/components/source-panel/source-panel"
import { ChatPanel } from "@/components/chat-panel/chat-panel"
import { WorkspacePanel } from "@/components/workspace-panel/workspace-panel"
import { useChat } from "@/hooks/use-chat"

export function App() {
  const {
    messages,
    isProcessing,
    streamingMessageId,
    streamingText,
    sendMessage,
    confirmIntent,
    rejectIntent,
  } = useChat()

  return (
    <ThreeColumnLayout
      sourcePanel={<SourcePanel />}
      chatPanel={
        <ChatPanel
          messages={messages}
          isProcessing={isProcessing}
          streamingMessageId={streamingMessageId}
          streamingText={streamingText}
          onSend={sendMessage}
          onConfirm={confirmIntent}
          onReject={rejectIntent}
        />
      }
      workspacePanel={<WorkspacePanel />}
    />
  )
}

export default App
