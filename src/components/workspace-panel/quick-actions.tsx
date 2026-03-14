import {
  AudioLines,
  BarChart3,
  CheckSquare,
  FileUp,
  GitBranch,
  Pencil,
  Presentation,
  Video,
  Zap,
  type LucideProps,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import type { QuickAction } from "@/types"

type IconComponent = React.ComponentType<LucideProps>

const iconMap: Record<string, IconComponent> = {
  AudioLines,
  BarChart3,
  CheckSquare,
  FileUp,
  GitBranch,
  Presentation,
  Video,
  Zap,
}

interface QuickActionsProps {
  actions: QuickAction[]
}

export function QuickActions({ actions }: QuickActionsProps) {
  return (
    <div className="grid grid-cols-2 gap-2 px-3 py-3">
      {actions.map((action) => {
        const Icon = iconMap[action.icon]
        return (
          <Card
            key={action.id}
            className="cursor-pointer transition-transform hover:scale-[1.02] hover:shadow-sm"
          >
            <CardContent className="relative p-3">
              <button className="absolute top-2 right-2 text-muted-foreground hover:text-foreground">
                <Pencil className="h-3 w-3" />
              </button>
              {Icon && (
                <Icon className={cn("mb-1.5 h-5 w-5", action.color)} />
              )}
              <p className="text-xs leading-tight font-medium">{action.label}</p>
              {action.beta && (
                <Badge
                  variant="secondary"
                  className="mt-1 h-4 px-1 py-0 text-[10px]"
                >
                  Beta 版
                </Badge>
              )}
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
