import {
  FileText,
  FileSpreadsheet,
  File,
  CheckCircle,
  XCircle,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Spinner } from "@/components/ui/spinner"
import { cn } from "@/lib/utils"
import type { SourceFile } from "@/types"

interface SourceItemProps {
  file: SourceFile
  isSelected?: boolean
  onClick?: () => void
}

function FileIcon({ type }: { type: SourceFile["type"] }) {
  if (type === "pdf") {
    return <FileText className="h-5 w-5 shrink-0 text-red-500" />
  }
  if (type === "excel") {
    return <FileSpreadsheet className="h-5 w-5 shrink-0 text-green-600" />
  }
  return <File className="h-5 w-5 shrink-0 text-blue-500" />
}

function ParseStatusBadge({ status }: { status: SourceFile["parseStatus"] }) {
  if (status === "parsing") {
    return (
      <Badge variant="secondary" className="shrink-0 gap-1 text-xs">
        <Spinner className="h-3 w-3" />
        解析中
      </Badge>
    )
  }
  if (status === "completed") {
    return (
      <Badge
        variant="default"
        className="shrink-0 gap-1 bg-green-600 text-xs hover:bg-green-700"
      >
        <CheckCircle className="h-3 w-3" />
        已完成
      </Badge>
    )
  }
  return (
    <Badge variant="destructive" className="shrink-0 gap-1 text-xs">
      <XCircle className="h-3 w-3" />
      失败
    </Badge>
  )
}

export function SourceItem({ file, isSelected, onClick }: SourceItemProps) {
  return (
    <div
      className={cn(
        "flex cursor-pointer items-center gap-2 rounded-md px-2 py-2 transition-colors hover:bg-accent",
        isSelected && "bg-accent"
      )}
      onClick={onClick}
    >
      <FileIcon type={file.type} />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium">{file.name}</p>
        <p className="text-xs text-muted-foreground">{file.size}</p>
      </div>
      <ParseStatusBadge status={file.parseStatus} />
    </div>
  )
}
