import { useState } from "react"
import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

export function AddSourceButton() {
  const [open, setOpen] = useState(false)

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          className="w-full gap-2 border-dashed text-muted-foreground hover:text-foreground"
        >
          <Plus className="h-4 w-4" />
          添加来源
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>添加数据来源</DialogTitle>
        </DialogHeader>
        <div className="flex h-32 flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed text-sm text-muted-foreground">
          <Plus className="h-6 w-6" />
          点击或拖拽文件至此处
          <span className="text-xs">支持 PDF、Word、Excel 格式</span>
        </div>
      </DialogContent>
    </Dialog>
  )
}
