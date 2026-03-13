import { useState } from "react"
import { Plus, Upload } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"

export function AddSourceButton() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button
        variant="outline"
        className="w-full gap-1.5 border-dashed"
        onClick={() => setOpen(true)}
      >
        <Plus className="h-4 w-4" />
        添加来源
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>添加文件来源</DialogTitle>
            <DialogDescription>
              支持 PDF、Word、Excel 格式，最大 50MB
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col items-center justify-center gap-4 rounded-lg border-2 border-dashed py-8 text-muted-foreground">
            <Upload className="h-10 w-10" />
            <div className="text-center">
              <p className="font-medium text-foreground">拖拽文件到此处</p>
              <p className="text-sm">或点击选择文件</p>
            </div>
            <Button variant="outline" size="sm">
              选择文件
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
