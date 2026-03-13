import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import type { WorkspaceGoal } from "@/types"

interface ProgressCardProps {
  goal: WorkspaceGoal
}

export function ProgressCard({ goal }: ProgressCardProps) {
  return (
    <Card className="shadow-none">
      <CardHeader className="px-4 pt-4 pb-2">
        <CardTitle className="text-sm font-semibold">{goal.title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2 px-4 pb-4">
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">
            已完成 {goal.completedSteps}/{goal.totalSteps} 步骤
          </span>
          <span className="text-sm font-semibold">{goal.progress}%</span>
        </div>
        <Progress value={goal.progress} className="h-2" />
      </CardContent>
    </Card>
  )
}
