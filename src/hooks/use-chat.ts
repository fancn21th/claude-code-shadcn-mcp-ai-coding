import { useState, useRef, useCallback, useEffect } from "react"
import type { ChatMessage } from "@/types"
import { streamingTextChunks } from "@/mock/messages"

interface UseChatOptions {
  initialMessages: ChatMessage[]
}

interface UseChatReturn {
  messages: ChatMessage[]
  isProcessing: boolean
  streamingText: string
  streamingMessageId: string | null
  sendMessage: (content: string) => void
  confirmIntent: (blockId: string) => void
  rejectIntent: (blockId: string) => void
}

export function useChat({ initialMessages }: UseChatOptions): UseChatReturn {
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages)
  const [isProcessing, setIsProcessing] = useState(false)
  const [streamingText, setStreamingText] = useState("")
  const [streamingMessageId, setStreamingMessageId] = useState<string | null>(
    null
  )

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const chunkIndexRef = useRef(0)

  const stopStreaming = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }, [])

  useEffect(() => {
    return () => {
      stopStreaming()
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [stopStreaming])

  const startStreaming = useCallback(
    (messageId: string, onComplete: (fullText: string) => void) => {
      stopStreaming()
      chunkIndexRef.current = 0
      setStreamingText("")
      setStreamingMessageId(messageId)

      let accumulated = ""
      intervalRef.current = setInterval(() => {
        if (chunkIndexRef.current >= streamingTextChunks.length) {
          stopStreaming()
          setStreamingText("")
          setStreamingMessageId(null)
          setIsProcessing(false)
          onComplete(accumulated)
          return
        }
        const chunk = streamingTextChunks[chunkIndexRef.current]
        accumulated += chunk
        setStreamingText(accumulated)
        chunkIndexRef.current++
      }, 80)
    },
    [stopStreaming]
  )

  const sendMessage = useCallback(
    (content: string) => {
      if (isProcessing || !content.trim()) return

      const userMsg: ChatMessage = {
        id: `msg-${Date.now()}-user`,
        role: "user",
        blocks: [{ type: "text", content: content.trim() }],
        timestamp: Date.now(),
      }

      setMessages((prev) => [...prev, userMsg])
      setIsProcessing(true)

      const aiMsgId = `msg-${Date.now()}-ai`

      timeoutRef.current = setTimeout(() => {
        timeoutRef.current = null
        const aiMsg: ChatMessage = {
          id: aiMsgId,
          role: "assistant",
          sourceCount: 1,
          blocks: [{ type: "text", content: "" }],
          timestamp: Date.now(),
        }
        setMessages((prev) => [...prev, aiMsg])

        startStreaming(aiMsgId, (fullText) => {
          setMessages((prev) =>
            prev.map((m) =>
              m.id === aiMsgId
                ? {
                    ...m,
                    blocks: [{ type: "text", content: fullText }],
                  }
                : m
            )
          )
        })
      }, 1000)
    },
    [isProcessing, startStreaming]
  )

  const updateIntentStatus = useCallback(
    (blockId: string, status: "confirmed" | "rejected") => {
      setMessages((prev) =>
        prev.map((msg) => ({
          ...msg,
          blocks: msg.blocks.map((block) =>
            block.type === "confirm_card" && block.id === blockId
              ? { ...block, status }
              : block
          ),
        }))
      )
    },
    []
  )

  const confirmIntent = useCallback(
    (blockId: string) => updateIntentStatus(blockId, "confirmed"),
    [updateIntentStatus]
  )

  const rejectIntent = useCallback(
    (blockId: string) => updateIntentStatus(blockId, "rejected"),
    [updateIntentStatus]
  )

  return {
    messages,
    isProcessing,
    streamingText,
    streamingMessageId,
    sendMessage,
    confirmIntent,
    rejectIntent,
  }
}
