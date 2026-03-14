import { useState } from "react"
import { Circle, CheckCircle2, XCircle, ChevronDown } from "lucide-react"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { Spinner } from "@/components/ui/spinner"
import { ToolCallItem } from "./tool-call-item"
import { cn } from "@/lib/utils"
import type { TaskStep } from "@/types"

interface TaskStepProps {
  step: TaskStep
  isLast: boolean
}

export function TaskStepItem({ step, isLast }: TaskStepProps) {
  const [open, setOpen] = useState(step.status === "in_progress")

  return (
    <div className="relative">
      {/* Timeline line */}
      {!isLast && (
        <div className="absolute top-6 bottom-0 left-[11px] w-px bg-border" />
      )}

      <Collapsible open={open} onOpenChange={setOpen}>
        <CollapsibleTrigger asChild>
          <button className="group flex w-full items-center gap-2 rounded-md px-1 py-1.5 text-left hover:bg-accent/50">
            {/* Status icon */}
            <span className="shrink-0">
              {step.status === "pending" && (
                <Circle className="h-[22px] w-[22px] text-muted-foreground/40" />
              )}
              {step.status === "in_progress" && (
                <Spinner className="h-[22px] w-[22px] text-blue-500" />
              )}
              {step.status === "success" && (
                <CheckCircle2 className="h-[22px] w-[22px] text-green-500" />
              )}
              {step.status === "failed" && (
                <XCircle className="h-[22px] w-[22px] text-destructive" />
              )}
            </span>

            <span
              className={cn(
                "flex-1 text-sm",
                step.status === "pending" && "text-muted-foreground",
                step.status === "in_progress" && "font-medium text-blue-600",
                step.status === "success" && "text-foreground",
                step.status === "failed" && "text-destructive"
              )}
            >
              {step.title}
            </span>

            {step.tools.length > 0 && (
              <ChevronDown
                className={cn(
                  "h-3.5 w-3.5 text-muted-foreground transition-transform",
                  open && "rotate-180"
                )}
              />
            )}
          </button>
        </CollapsibleTrigger>

        {step.tools.length > 0 && (
          <CollapsibleContent>
            <div className="pb-1">
              {step.tools.map((tool) => (
                <ToolCallItem key={tool.id} tool={tool} />
              ))}
            </div>
          </CollapsibleContent>
        )}
      </Collapsible>
    </div>
  )
}
