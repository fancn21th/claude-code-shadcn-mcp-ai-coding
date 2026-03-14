import { NotebookPen, Sparkles } from "lucide-react"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { QuickActions } from "./quick-actions"
import { ReportList } from "./report-card"
import type { QuickAction, Report } from "@/types"

interface WorkspacePanelProps {
  quickActions: QuickAction[]
  reports: Report[]
  onDeleteReport: (id: string) => void
}

export function WorkspacePanel({
  quickActions,
  reports,
  onDeleteReport,
}: WorkspacePanelProps) {
  return (
    <div className="flex w-[320px] shrink-0 flex-col border-l">
      {/* Header */}
      <div className="flex shrink-0 items-center justify-between border-b px-4 py-3">
        <span className="text-sm font-semibold">Studio</span>
      </div>

      {/* Scrollable content */}
      <ScrollArea className="flex-1">
        {/* Quick actions grid */}
        <QuickActions actions={quickActions} />

        <Separator className="mx-3" />

        {/* Guide text */}
        <div className="flex flex-col items-center gap-2 px-6 py-8 text-center">
          <Sparkles className="h-8 w-8 text-primary" />
          <p className="text-sm font-medium text-primary">
            Studio 输出将保存在此处。
          </p>
          <p className="text-xs leading-relaxed text-muted-foreground">
            添加来源后，点击即可添加音频概览、学习指南、思维导图等！
          </p>
        </div>

        {/* Reports */}
        {reports.length > 0 && (
          <>
            <Separator className="mx-3" />
            <div className="px-3 py-3">
              <ReportList reports={reports} onDelete={onDeleteReport} />
            </div>
          </>
        )}
      </ScrollArea>

      {/* Add note button */}
      <div className="shrink-0 border-t p-3">
        <Button className="w-full gap-2 rounded-full">
          <NotebookPen className="h-4 w-4" />
          添加笔记
        </Button>
      </div>
    </div>
  )
}
