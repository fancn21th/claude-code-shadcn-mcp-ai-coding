import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Spinner } from "@/components/ui/spinner"
import { TaskStepItem } from "./task-step"
import type { TaskChecklistBlock } from "@/types"

interface TaskChecklistProps {
  block: TaskChecklistBlock
}

const thinkingStatusConfig = {
  thinking: {
    label: "思考中...",
    className:
      "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300",
    icon: <Spinner className="h-3 w-3" />,
  },
  completed: {
    label: "思考完成",
    className:
      "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300",
    icon: null,
  },
  cancelled: {
    label: "已取消",
    className: "bg-muted text-muted-foreground",
    icon: null,
  },
  failed: {
    label: "思考失败",
    className: "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300",
    icon: null,
  },
}

export function TaskChecklist({ block }: TaskChecklistProps) {
  const statusCfg = thinkingStatusConfig[block.thinkingStatus]

  return (
    <Card className="my-2">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 px-4 py-3">
        <span className="text-sm font-medium">任务清单</span>
        <Badge variant="secondary" className={statusCfg.className}>
          {statusCfg.icon && <span className="mr-1">{statusCfg.icon}</span>}
          {statusCfg.label}
        </Badge>
      </CardHeader>
      <CardContent className="px-4 pb-3">
        {block.steps.map((step, i) => (
          <TaskStepItem
            key={step.id}
            step={step}
            isLast={i === block.steps.length - 1}
          />
        ))}
      </CardContent>
    </Card>
  )
}
