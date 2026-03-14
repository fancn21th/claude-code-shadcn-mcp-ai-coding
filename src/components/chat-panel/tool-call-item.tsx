import { CheckCircle, XCircle } from "lucide-react"
import { Spinner } from "@/components/ui/spinner"
import { cn } from "@/lib/utils"
import type { ToolCall } from "@/types"

interface ToolCallItemProps {
  tool: ToolCall
}

export function ToolCallItem({ tool }: ToolCallItemProps) {
  return (
    <div className="flex items-center gap-2 py-1 pl-6">
      {tool.status === "calling" && (
        <Spinner className="h-3 w-3 shrink-0 text-blue-500" />
      )}
      {tool.status === "success" && (
        <CheckCircle className="h-3 w-3 shrink-0 text-green-500" />
      )}
      {tool.status === "failed" && (
        <XCircle className="h-3 w-3 shrink-0 text-destructive" />
      )}
      <span
        className={cn(
          "font-mono text-xs",
          tool.status === "calling" && "text-muted-foreground",
          tool.status === "success" && "text-muted-foreground",
          tool.status === "failed" && "text-destructive"
        )}
      >
        {tool.name}
      </span>
      <span
        className={cn(
          "ml-auto text-xs",
          tool.status === "calling" && "text-blue-500",
          tool.status === "success" && "text-green-500",
          tool.status === "failed" && "text-destructive"
        )}
      >
        {tool.status === "calling" && "调用中"}
        {tool.status === "success" && "成功"}
        {tool.status === "failed" && "失败"}
      </span>
    </div>
  )
}
