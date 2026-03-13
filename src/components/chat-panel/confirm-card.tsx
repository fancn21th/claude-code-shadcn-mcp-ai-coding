import { CheckCircle, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import type { ConfirmCardBlock } from "@/types"

interface ConfirmCardProps {
  block: ConfirmCardBlock
  onConfirm: () => void
  onReject: () => void
}

export function ConfirmCard({ block, onConfirm, onReject }: ConfirmCardProps) {
  const isFinalized =
    block.status === "confirmed" || block.status === "rejected"

  return (
    <div
      className={cn(
        "rounded-lg border border-l-4 border-l-amber-400 bg-amber-50/50 p-4 dark:bg-amber-950/20",
        "my-2"
      )}
    >
      <h4 className="mb-1 text-sm font-semibold">{block.title}</h4>
      <p className="mb-3 text-sm text-muted-foreground">{block.description}</p>
      <div className="flex items-center gap-2">
        {block.status === "confirmed" ? (
          <div className="flex items-center gap-1.5 text-sm text-green-600">
            <CheckCircle className="h-4 w-4" />
            已确认
          </div>
        ) : block.status === "rejected" ? (
          <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <X className="h-4 w-4" />
            已拒绝
          </div>
        ) : (
          <>
            <Button size="sm" disabled={isFinalized} onClick={onConfirm}>
              确认
            </Button>
            <Button
              size="sm"
              variant="outline"
              disabled={isFinalized}
              onClick={onReject}
            >
              取消
            </Button>
          </>
        )}
      </div>
    </div>
  )
}
