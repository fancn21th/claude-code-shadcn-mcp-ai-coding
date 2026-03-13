import { CheckCircle, XCircle, Ban } from "lucide-react"
import { Spinner } from "@/components/ui/spinner"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TaskStep } from "./task-step"
import { cn } from "@/lib/utils"
import type { TaskChecklistBlock } from "@/types"

interface TaskChecklistProps {
  block: TaskChecklistBlock
}

function ThinkingStatusBadge({
  status,
}: {
  status: TaskChecklistBlock["thinkingStatus"]
}) {
  if (status === "thinking") {
    return (
      <Badge
        variant="secondary"
        className="gap-1 bg-blue-100 text-xs text-blue-700 dark:bg-blue-950 dark:text-blue-300"
      >
        <Spinner className="h-3 w-3" />
        思考中...
      </Badge>
    )
  }
  if (status === "completed") {
    return (
      <Badge
        variant="secondary"
        className="gap-1 bg-green-100 text-xs text-green-700 dark:bg-green-950 dark:text-green-300"
      >
        <CheckCircle className="h-3 w-3" />
        思考完成
      </Badge>
    )
  }
  if (status === "cancelled") {
    return (
      <Badge variant="secondary" className="gap-1 text-xs">
        <Ban className="h-3 w-3" />
        已取消
      </Badge>
    )
  }
  return (
    <Badge
      variant="secondary"
      className="gap-1 bg-red-100 text-xs text-red-700 dark:bg-red-950 dark:text-red-300"
    >
      <XCircle className="h-3 w-3" />
      思考失败
    </Badge>
  )
}

export function TaskChecklist({ block }: TaskChecklistProps) {
  return (
    <Card className={cn("my-2 shadow-none")}>
      <CardHeader className="px-4 pt-3 pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-semibold">任务清单</CardTitle>
          <ThinkingStatusBadge status={block.thinkingStatus} />
        </div>
      </CardHeader>
      <CardContent className="px-4 pb-3">
        <div className="space-y-2">
          {block.steps.map((step, index) => (
            <TaskStep
              key={step.id}
              step={step}
              isLast={index === block.steps.length - 1}
            />
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
