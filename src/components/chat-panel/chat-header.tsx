import { SlidersHorizontal, MoreHorizontal } from "lucide-react"
import { Button } from "@/components/ui/button"

interface ChatHeaderProps {
  title: string
}

export function ChatHeader({ title }: ChatHeaderProps) {
  return (
    <div className="flex shrink-0 items-center justify-between border-b px-6 py-3">
      <span className="text-sm font-semibold">{title}</span>
      <div className="flex items-center gap-1">
        <Button variant="ghost" size="icon">
          <SlidersHorizontal className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="icon">
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}
