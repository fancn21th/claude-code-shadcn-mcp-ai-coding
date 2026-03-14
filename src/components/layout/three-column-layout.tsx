import { Plus, Share2, Settings, LayoutGrid } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

interface ThreeColumnLayoutProps {
  title: string
  sourcePanel: React.ReactNode
  chatPanel: React.ReactNode
  workspacePanel: React.ReactNode
}

export function ThreeColumnLayout({
  title,
  sourcePanel,
  chatPanel,
  workspacePanel,
}: ThreeColumnLayoutProps) {
  return (
    <div className="flex h-screen flex-col overflow-hidden">
      {/* TopBar */}
      <header className="flex h-14 shrink-0 items-center justify-between border-b px-4">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
            A
          </div>
          <span className="max-w-[320px] truncate text-sm font-semibold">
            {title}
          </span>
        </div>
        <div className="flex items-center gap-1">
          <Button size="sm" className="gap-1.5 rounded-full">
            <Plus className="h-3.5 w-3.5" />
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
          <Button variant="ghost" size="icon">
            <LayoutGrid className="h-4 w-4" />
          </Button>
          <Avatar className="ml-1 h-8 w-8">
            <AvatarFallback className="text-xs">刚</AvatarFallback>
          </Avatar>
        </div>
      </header>

      {/* Content */}
      <div className="flex flex-1 overflow-hidden">
        {sourcePanel}
        {chatPanel}
        {workspacePanel}
      </div>
    </div>
  )
}
