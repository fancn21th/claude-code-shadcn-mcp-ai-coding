import { useState, useCallback, useMemo } from "react"
import { ThreeColumnLayout } from "@/components/layout/three-column-layout"
import { SourcePanel } from "@/components/source-panel/source-panel"
import { ChatPanel } from "@/components/chat-panel/chat-panel"
import { WorkspacePanel } from "@/components/workspace-panel/workspace-panel"
import { useChat } from "@/hooks/use-chat"
import { mockSources } from "@/mock/sources"
import { mockMessages } from "@/mock/messages"
import { mockQuickActions, mockReports } from "@/mock/workspace"
import type { Report, SourceFile } from "@/types"

const suggestedQuestions = [
  "这张关于两只北极熊在雪地里休息的照片传达了什么样的整体情感？",
  "环境背景与北极熊之间的互动是如何共同构建出安详宁静的视觉氛围？",
  "我们能从这两只处于静止状态的极地生物中发现哪些自然共处模式？",
]

export function App() {
  const [sources, setSources] = useState<SourceFile[]>(mockSources)
  const [reports, setReports] = useState<Report[]>(mockReports)

  const {
    messages,
    isProcessing,
    streamingText,
    streamingMessageId,
    sendMessage,
    confirmIntent,
    rejectIntent,
  } = useChat({ initialMessages: mockMessages })

  const handleToggleSource = useCallback((id: string) => {
    setSources((prev) =>
      prev.map((s) => (s.id === id ? { ...s, selected: !s.selected } : s))
    )
  }, [])

  const handleToggleAll = useCallback((selected: boolean) => {
    setSources((prev) => prev.map((s) => ({ ...s, selected })))
  }, [])

  const handleDeleteReport = useCallback((id: string) => {
    setReports((prev) => prev.filter((r) => r.id !== id))
  }, [])

  const selectedCount = useMemo(
    () => sources.filter((s) => s.selected).length,
    [sources]
  )

  return (
    <ThreeColumnLayout
      title="Arctic Slumber: Two Polar Bears at Rest"
      sourcePanel={
        <SourcePanel
          sources={sources}
          onToggleSource={handleToggleSource}
          onToggleAll={handleToggleAll}
        />
      }
      chatPanel={
        <ChatPanel
          messages={messages}
          isProcessing={isProcessing}
          streamingText={streamingText}
          streamingMessageId={streamingMessageId}
          sourceCount={selectedCount}
          suggestedQuestions={suggestedQuestions}
          onSendMessage={sendMessage}
          onConfirm={confirmIntent}
          onReject={rejectIntent}
        />
      }
      workspacePanel={
        <WorkspacePanel
          quickActions={mockQuickActions}
          reports={reports}
          onDeleteReport={handleDeleteReport}
        />
      }
    />
  )
}
