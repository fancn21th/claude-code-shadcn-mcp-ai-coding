import { useState, useRef, useEffect } from "react"

interface UseStreamingOptions {
  chunks: string[]
  speed?: number
  onComplete?: () => void
}

interface UseStreamingReturn {
  displayedText: string
  isStreaming: boolean
  start: () => void
  reset: () => void
}

export function useStreaming({
  chunks,
  speed = 80,
  onComplete,
}: UseStreamingOptions): UseStreamingReturn {
  const [displayedText, setDisplayedText] = useState("")
  const [isStreaming, setIsStreaming] = useState(false)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const indexRef = useRef(0)

  const start = () => {
    if (isStreaming) return
    setDisplayedText("")
    indexRef.current = 0
    setIsStreaming(true)

    intervalRef.current = setInterval(() => {
      if (indexRef.current >= chunks.length) {
        if (intervalRef.current) {
          clearInterval(intervalRef.current)
          intervalRef.current = null
        }
        setIsStreaming(false)
        onComplete?.()
        return
      }

      setDisplayedText((prev) => prev + chunks[indexRef.current])
      indexRef.current += 1
    }, speed)
  }

  const reset = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
    setDisplayedText("")
    setIsStreaming(false)
    indexRef.current = 0
  }

  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [])

  return { displayedText, isStreaming, start, reset }
}
