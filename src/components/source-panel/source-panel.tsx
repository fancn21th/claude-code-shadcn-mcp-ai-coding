import { useState } from "react"
import { PanelLeft, Globe, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { AddSourceButton } from "./add-source-button"
import { SourceItem } from "./source-item"
import { mockSources } from "@/mock/sources"

export function SourcePanel() {
  const [selectedId, setSelectedId] = useState<string | null>(null)

  return (
    <div className="flex w-[280px] shrink-0 flex-col border-r bg-background">
      {/* Header */}
      <div className="flex h-12 shrink-0 items-center justify-between px-4">
        <span className="text-sm font-semibold">来源</span>
        <Button variant="ghost" size="icon" className="h-7 w-7">
          <PanelLeft className="h-4 w-4" />
        </Button>
      </div>

      <Separator />

      {/* Add source button */}
      <div className="p-3">
        <AddSourceButton />
      </div>

      {/* Source list */}
      <ScrollArea className="flex-1 px-2">
        <div className="space-y-0.5 py-1">
          {mockSources.map((file) => (
            <SourceItem
              key={file.id}
              file={file}
              isSelected={selectedId === file.id}
              onClick={() =>
                setSelectedId(selectedId === file.id ? null : file.id)
              }
            />
          ))}
        </div>
      </ScrollArea>

      <Separator />

      {/* Search bar */}
      <div className="p-3">
        <div className="relative">
          <Globe className="absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="在网络中搜索新来源"
            className="h-8 pl-8 text-xs"
          />
          <Button
            size="icon"
            variant="ghost"
            className="absolute top-0 right-0 h-8 w-8"
          >
            <Search className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>
    </div>
  )
}
