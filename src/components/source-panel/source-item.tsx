import { FileText, FileSpreadsheet, File } from "lucide-react"
import { Checkbox } from "@/components/ui/checkbox"
import { cn } from "@/lib/utils"
import type { SourceFile } from "@/types"

interface SourceItemProps {
  source: SourceFile
  onToggle: (id: string) => void
}

const fileIcon = {
  pdf: <FileText className="h-4 w-4 shrink-0 text-red-500" />,
  excel: <FileSpreadsheet className="h-4 w-4 shrink-0 text-green-500" />,
  word: <File className="h-4 w-4 shrink-0 text-blue-500" />,
}

export function SourceItem({ source, onToggle }: SourceItemProps) {
  return (
    <div
      className={cn(
        "flex cursor-pointer items-center gap-2 rounded-md px-3 py-2 hover:bg-accent",
        source.selected && "bg-accent/50"
      )}
      onClick={() => onToggle(source.id)}
    >
      {fileIcon[source.type]}
      <span className="flex-1 truncate text-sm">{source.name}</span>
      <Checkbox
        checked={source.selected}
        onCheckedChange={() => onToggle(source.id)}
        onClick={(e) => e.stopPropagation()}
        className="shrink-0"
      />
    </div>
  )
}
