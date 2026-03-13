import { FileText, ShieldCheck, Search, Mail } from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import type { QuickAction } from "@/types"

const iconMap: Record<string, LucideIcon> = {
  FileText,
  ShieldCheck,
  Search,
  Mail,
}

interface QuickActionsProps {
  actions: QuickAction[]
}

export function QuickActions({ actions }: QuickActionsProps) {
  return (
    <div>
      <h3 className="mb-3 text-sm font-semibold">快捷操作</h3>
      <div className="grid grid-cols-2 gap-3">
        {actions.map((action) => {
          const Icon = iconMap[action.icon] ?? FileText
          return (
            <Card
              key={action.id}
              className={cn(
                "cursor-pointer shadow-none transition-transform hover:scale-[1.02]",
                "hover:bg-accent"
              )}
            >
              <CardContent className="flex flex-col gap-2 px-3 py-3">
                <Icon className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="text-sm leading-none font-medium">
                    {action.label}
                  </p>
                  <p className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">
                    {action.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
