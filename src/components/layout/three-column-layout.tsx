import { BookOpen, Share2, Settings, LayoutGrid } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface ThreeColumnLayoutProps {
  sourcePanel: React.ReactNode
  chatPanel: React.ReactNode
  workspacePanel: React.ReactNode
  className?: string
}

export function ThreeColumnLayout({
  sourcePanel,
  chatPanel,
  workspacePanel,
  className,
}: ThreeColumnLayoutProps) {
  return (
    <div className={cn("flex h-screen flex-col overflow-hidden", className)}>
      {/* TopBar */}
      <div className="flex h-14 shrink-0 items-center justify-between border-b bg-background px-4">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary">
            <BookOpen className="h-4 w-4 text-primary-foreground" />
          </div>
          <span className="max-w-sm truncate text-base font-semibold">
            Arctic Slumber: Two Polar Bears at Rest
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Button size="sm" className="gap-1.5">
            <span className="text-base leading-none">+</span>
            创建笔记本
          </Button>
          <Button variant="ghost" size="sm" className="gap-1.5">
            <Share2 className="h-4 w-4" />
            分享
          </Button>
          <Button variant="ghost" size="sm" className="gap-1.5">
            <Settings className="h-4 w-4" />
            设置
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <LayoutGrid className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Content area */}
      <div className="flex flex-1 overflow-hidden">
        {sourcePanel}
        {chatPanel}
        {workspacePanel}
      </div>
    </div>
  )
}
