import { useState } from "react"
import { PanelRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { ProgressCard } from "./progress-card"
import { QuickActions } from "./quick-actions"
import { ReportCard } from "./report-card"
import { mockGoal, mockQuickActions, mockReports } from "@/mock/workspace"
import type { Report } from "@/types"

export function WorkspacePanel() {
  const [reports, setReports] = useState<Report[]>(mockReports)

  const handleDelete = (id: string) => {
    setReports((prev) => prev.filter((r) => r.id !== id))
  }

  return (
    <div className="flex w-[320px] shrink-0 flex-col border-l bg-background">
      {/* Header */}
      <div className="flex h-12 shrink-0 items-center justify-between px-4">
        <span className="text-sm font-semibold">Studio</span>
        <Button variant="ghost" size="icon" className="h-7 w-7">
          <PanelRight className="h-4 w-4" />
        </Button>
      </div>

      <Separator />

      {/* Content */}
      <ScrollArea className="flex-1">
        <div className="space-y-5 p-4">
          {/* Progress */}
          <ProgressCard goal={mockGoal} />

          {/* Quick Actions */}
          <QuickActions actions={mockQuickActions} />

          {/* Reports */}
          {reports.length > 0 && (
            <div>
              <h3 className="mb-3 text-sm font-semibold">已生成报告</h3>
              <div className="space-y-2">
                {reports.map((report) => (
                  <ReportCard
                    key={report.id}
                    report={report}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  )
}
