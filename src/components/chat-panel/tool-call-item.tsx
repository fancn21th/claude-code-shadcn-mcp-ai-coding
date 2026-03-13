import { CheckCircle, XCircle } from "lucide-react"
import { Spinner } from "@/components/ui/spinner"
import { cn } from "@/lib/utils"
import type { ToolCall } from "@/types"

interface ToolCallItemProps {
  tool: ToolCall
}

export function ToolCallItem({ tool }: ToolCallItemProps) {
  return (
    <div className="ml-6 flex items-center gap-2 py-0.5 text-xs text-muted-foreground">
      {tool.status === "calling" && (
        <>
          <Spinner className="h-3 w-3 shrink-0" />
          <span className="font-mono">{tool.name}</span>
          <span className="text-blue-500">调用中</span>
        </>
      )}
      {tool.status === "success" && (
        <>
          <CheckCircle className={cn("h-3 w-3 shrink-0 text-green-500")} />
          <span className="font-mono">{tool.name}</span>
          <span className="text-green-500">成功</span>
        </>
      )}
      {tool.status === "failed" && (
        <>
          <XCircle className="h-3 w-3 shrink-0 text-destructive" />
          <span className="font-mono">{tool.name}</span>
          <span className="text-destructive">失败</span>
        </>
      )}
    </div>
  )
}
