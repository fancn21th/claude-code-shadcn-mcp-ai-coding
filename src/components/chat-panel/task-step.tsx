import { useState } from "react"
import {
  Circle,
  CheckCircle2,
  XCircle,
  ChevronDown,
  ChevronRight,
} from "lucide-react"
import { Spinner } from "@/components/ui/spinner"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { ToolCallItem } from "./tool-call-item"
import { cn } from "@/lib/utils"
import type { TaskStep as TaskStepType } from "@/types"

interface TaskStepProps {
  step: TaskStepType
  isLast?: boolean
}

export function TaskStep({ step, isLast }: TaskStepProps) {
  const [open, setOpen] = useState(step.status === "in_progress")

  return (
    <div className={cn("relative flex gap-3", !isLast && "pb-1")}>
      {/* Timeline line */}
      {!isLast && (
        <div className="absolute top-5 bottom-0 left-[9px] w-[2px] bg-border" />
      )}

      {/* Status icon */}
      <div className="z-10 mt-0.5 shrink-0">
        {step.status === "pending" && (
          <Circle className="h-5 w-5 text-muted-foreground/40" />
        )}
        {step.status === "in_progress" && (
          <Spinner className="h-5 w-5 text-blue-500" />
        )}
        {step.status === "success" && (
          <CheckCircle2 className="h-5 w-5 text-green-500" />
        )}
        {step.status === "failed" && (
          <XCircle className="h-5 w-5 text-destructive" />
        )}
      </div>

      {/* Content */}
      <div className="min-w-0 flex-1">
        {step.tools.length > 0 ? (
          <Collapsible open={open} onOpenChange={setOpen}>
            <CollapsibleTrigger className="flex w-full items-center gap-1 text-left">
              <span
                className={cn(
                  "text-sm font-medium",
                  step.status === "pending" && "text-muted-foreground",
                  step.status === "in_progress" && "text-blue-600",
                  step.status === "success" && "text-foreground",
                  step.status === "failed" && "text-destructive"
                )}
              >
                {step.title}
              </span>
              {open ? (
                <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
              ) : (
                <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
              )}
            </CollapsibleTrigger>
            <CollapsibleContent className="mt-1 space-y-0.5">
              {step.tools.map((tool) => (
                <ToolCallItem key={tool.id} tool={tool} />
              ))}
            </CollapsibleContent>
          </Collapsible>
        ) : (
          <span
            className={cn(
              "text-sm font-medium",
              step.status === "pending" && "text-muted-foreground",
              step.status === "in_progress" && "text-blue-600",
              step.status === "success" && "text-foreground",
              step.status === "failed" && "text-destructive"
            )}
          >
            {step.title}
          </span>
        )}
      </div>
    </div>
  )
}
