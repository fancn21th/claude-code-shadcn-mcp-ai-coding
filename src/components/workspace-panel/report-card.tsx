import { Trash2, Eye } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import type { Report } from "@/types"

interface ReportCardProps {
  report: Report
  onDelete: (id: string) => void
}

export function ReportCard({ report, onDelete }: ReportCardProps) {
  return (
    <Card className="mb-3">
      <CardContent className="px-4 py-3">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">{report.title}</p>
            <p className="mt-0.5 text-xs text-muted-foreground">
              {report.createdAt}
            </p>
          </div>
          {report.status === "generating" && (
            <Badge variant="secondary" className="shrink-0 text-xs">
              生成中
            </Badge>
          )}
          {report.status === "failed" && (
            <Badge variant="destructive" className="shrink-0 text-xs">
              失败
            </Badge>
          )}
        </div>

        {report.status === "generating" && report.progress != null && (
          <div className="mt-2">
            <Progress value={report.progress} className="h-1.5" />
            <p className="mt-1 text-xs text-muted-foreground">
              {report.progress}%
            </p>
          </div>
        )}

        {report.status === "completed" && (
          <div className="mt-3 flex gap-2">
            <Dialog>
              <DialogTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  className="h-7 gap-1.5 text-xs"
                >
                  <Eye className="h-3 w-3" />
                  预览
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>{report.title}</DialogTitle>
                </DialogHeader>
                <div className="py-8 text-center text-sm text-muted-foreground">
                  报告内容预览占位
                </div>
              </DialogContent>
            </Dialog>

            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-7 gap-1.5 text-xs text-muted-foreground"
                >
                  <Trash2 className="h-3 w-3" />
                  删除
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>确认删除报告？</AlertDialogTitle>
                  <AlertDialogDescription>
                    此操作不可撤销，将永久删除「{report.title}」。
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>取消</AlertDialogCancel>
                  <AlertDialogAction onClick={() => onDelete(report.id)}>
                    确认删除
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        )}

        {report.status === "failed" && (
          <Button variant="outline" size="sm" className="mt-3 h-7 text-xs">
            重试
          </Button>
        )}
      </CardContent>
    </Card>
  )
}

interface ReportListProps {
  reports: Report[]
  onDelete: (id: string) => void
}

export function ReportList({ reports, onDelete }: ReportListProps) {
  if (reports.length === 0) return null

  return (
    <div>
      <p className="mb-2 px-1 text-xs font-medium text-muted-foreground">
        已生成报告
      </p>
      {reports.map((report) => (
        <ReportCard key={report.id} report={report} onDelete={onDelete} />
      ))}
    </div>
  )
}
