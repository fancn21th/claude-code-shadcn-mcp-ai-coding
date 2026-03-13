import { useState, useCallback } from "react"
import type { ChatMessage } from "@/types"
import { mockMessages, streamingTextChunks } from "@/mock/messages"

interface UseChatReturn {
  messages: ChatMessage[]
  isProcessing: boolean
  streamingMessageId: string | null
  streamingText: string
  sendMessage: (content: string) => void
  confirmIntent: (blockId: string) => void
  rejectIntent: (blockId: string) => void
  setStreamingText: (text: string) => void
  setStreamingMessageId: (id: string | null) => void
}

export function useChat(): UseChatReturn {
  const [messages, setMessages] = useState<ChatMessage[]>(mockMessages)
  const [isProcessing, setIsProcessing] = useState(false)
  const [streamingMessageId, setStreamingMessageId] = useState<string | null>(
    null
  )
  const [streamingText, setStreamingText] = useState("")

  const sendMessage = useCallback(
    (content: string) => {
      if (!content.trim() || isProcessing) return

      const userMessage: ChatMessage = {
        id: `msg-${Date.now()}`,
        role: "user",
        blocks: [{ type: "text", content }],
        timestamp: Date.now(),
      }

      setMessages((prev) => [...prev, userMessage])
      setIsProcessing(true)

      setTimeout(() => {
        const aiMessageId = `msg-${Date.now()}-ai`
        const aiMessage: ChatMessage = {
          id: aiMessageId,
          role: "assistant",
          blocks: [{ type: "text", content: "" }],
          timestamp: Date.now(),
        }

        setMessages((prev) => [...prev, aiMessage])
        setStreamingMessageId(aiMessageId)
        setStreamingText("")

        let index = 0
        let accumulated = ""
        const interval = setInterval(() => {
          if (index >= streamingTextChunks.length) {
            clearInterval(interval)
            setStreamingMessageId(null)
            setIsProcessing(false)
            setMessages((prev) =>
              prev.map((msg) =>
                msg.id === aiMessageId
                  ? {
                      ...msg,
                      blocks: [{ type: "text", content: accumulated }],
                    }
                  : msg
              )
            )
            return
          }

          accumulated += streamingTextChunks[index]
          setStreamingText(accumulated)
          index += 1
        }, 80)
      }, 1000)
    },
    [isProcessing]
  )

  const confirmIntent = useCallback((blockId: string) => {
    setMessages((prev) =>
      prev.map((msg) => ({
        ...msg,
        blocks: msg.blocks.map((block) => {
          if (block.type === "confirm_card" && block.id === blockId) {
            return { ...block, status: "confirmed" as const }
          }
          return block
        }),
      }))
    )
  }, [])

  const rejectIntent = useCallback((blockId: string) => {
    setMessages((prev) =>
      prev.map((msg) => ({
        ...msg,
        blocks: msg.blocks.map((block) => {
          if (block.type === "confirm_card" && block.id === blockId) {
            return { ...block, status: "rejected" as const }
          }
          return block
        }),
      }))
    )
  }, [])

  return {
    messages,
    isProcessing,
    streamingMessageId,
    streamingText,
    sendMessage,
    confirmIntent,
    rejectIntent,
    setStreamingText,
    setStreamingMessageId,
  }
}
