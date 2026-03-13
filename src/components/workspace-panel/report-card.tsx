import { useState } from "react"
import { Eye, Trash2, RefreshCw, Loader2 } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { cn } from "@/lib/utils"
import type { Report } from "@/types"

interface ReportCardProps {
  report: Report
  onDelete?: (id: string) => void
  onRetry?: (id: string) => void
}

export function ReportCard({ report, onDelete, onRetry }: ReportCardProps) {
  const [previewOpen, setPreviewOpen] = useState(false)

  return (
    <>
      <Card className={cn("shadow-none")}>
        <CardContent className="px-4 py-3">
          <div className="mb-2 flex items-start gap-2">
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{report.title}</p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {report.createdAt}
              </p>
            </div>
            {report.status === "completed" && (
              <Badge
                variant="secondary"
                className="shrink-0 bg-green-100 text-xs text-green-700 dark:bg-green-950 dark:text-green-300"
              >
                已完成
              </Badge>
            )}
            {report.status === "generating" && (
              <Badge
                variant="secondary"
                className="shrink-0 gap-1 bg-blue-100 text-xs text-blue-700 dark:bg-blue-950 dark:text-blue-300"
              >
                <Loader2 className="h-3 w-3 animate-spin" />
                生成中
              </Badge>
            )}
            {report.status === "failed" && (
              <Badge variant="destructive" className="shrink-0 text-xs">
                失败
              </Badge>
            )}
          </div>

          {report.status === "generating" && report.progress !== undefined && (
            <div className="mb-2 space-y-1">
              <Progress value={report.progress} className="h-1.5" />
              <p className="text-right text-xs text-muted-foreground">
                {report.progress}%
              </p>
            </div>
          )}

          <div className="flex items-center gap-2">
            {report.status === "completed" && (
              <>
                <Button
                  size="sm"
                  variant="outline"
                  className="h-7 gap-1 text-xs"
                  onClick={() => setPreviewOpen(true)}
                >
                  <Eye className="h-3.5 w-3.5" />
                  预览
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  className="h-7 gap-1 text-xs text-destructive hover:text-destructive"
                  onClick={() => {
                    if (window.confirm("确认删除此报告？")) {
                      onDelete?.(report.id)
                    }
                  }}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  删除
                </Button>
              </>
            )}
            {report.status === "failed" && (
              <Button
                size="sm"
                variant="outline"
                className="h-7 gap-1 text-xs"
                onClick={() => onRetry?.(report.id)}
              >
                <RefreshCw className="h-3.5 w-3.5" />
                重试
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      <Dialog open={previewOpen} onOpenChange={setPreviewOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{report.title}</DialogTitle>
            <DialogDescription>报告预览</DialogDescription>
          </DialogHeader>
          <div className="flex min-h-[200px] items-center justify-center rounded-lg border bg-muted/30">
            <p className="text-sm text-muted-foreground">
              报告内容预览区域（此处为占位）
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
