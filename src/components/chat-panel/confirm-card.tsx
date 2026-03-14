import { CheckCircle, XCircle } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import type { ConfirmCardBlock } from "@/types"

interface ConfirmCardProps {
  block: ConfirmCardBlock
  onConfirm: (id: string) => void
  onReject: (id: string) => void
}

export function ConfirmCard({ block, onConfirm, onReject }: ConfirmCardProps) {
  const isFinalized = block.status !== "pending"

  return (
    <Card className="my-2 border-l-4 border-l-amber-400">
      <CardContent className="px-4 py-3">
        <p className="mb-1 text-sm font-medium">{block.title}</p>
        <p className="mb-3 text-sm text-muted-foreground">
          {block.description}
        </p>
        {isFinalized ? (
          <div className="flex items-center gap-1.5 text-sm">
            {block.status === "confirmed" ? (
              <>
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span className="font-medium text-green-600">已确认</span>
              </>
            ) : (
              <>
                <XCircle className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">已拒绝</span>
              </>
            )}
          </div>
        ) : (
          <div className="flex gap-2">
            <Button size="sm" onClick={() => onConfirm(block.id)}>
              确认
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => onReject(block.id)}
            >
              取消
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
