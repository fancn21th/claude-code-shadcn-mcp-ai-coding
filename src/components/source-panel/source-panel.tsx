import { useState } from "react"
import { Search, Globe, Sparkles, ChevronDown, ArrowRight } from "lucide-react"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Separator } from "@/components/ui/separator"
import { AddSourceButton } from "./add-source-button"
import { SourceItem } from "./source-item"
import type { SourceFile } from "@/types"

interface SourcePanelProps {
  sources: SourceFile[]
  onToggleSource: (id: string) => void
  onToggleAll: (selected: boolean) => void
}

export function SourcePanel({
  sources,
  onToggleSource,
  onToggleAll,
}: SourcePanelProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const allSelected = sources.length > 0 && sources.every((s) => s.selected)
  const someSelected = sources.some((s) => s.selected)

  return (
    <div className="flex w-[280px] shrink-0 flex-col border-r">
      {/* Header */}
      <div className="flex items-center justify-between border-b px-4 py-3">
        <span className="text-sm font-semibold">来源</span>
      </div>

      <div className="flex flex-col gap-3 p-3">
        {/* Add source */}
        <AddSourceButton />

        {/* Deep Research */}
        <div className="flex items-start gap-2 rounded-lg bg-purple-50 p-3 dark:bg-purple-950/20">
          <Search className="mt-0.5 h-4 w-4 shrink-0 text-purple-600" />
          <p className="text-xs leading-snug font-medium text-purple-600">
            试用 Deep Research，获取深度报告和新来源！
          </p>
        </div>

        {/* Search bar */}
        <div className="flex flex-col gap-2">
          <div className="relative">
            <Search className="absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
            <Input
              className="h-8 rounded-full pl-8 text-sm"
              placeholder="在网络中搜索新来源"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-1.5">
            <Button
              variant="outline"
              size="sm"
              className="h-7 gap-1 rounded-full px-2.5 text-xs"
            >
              <Globe className="h-3 w-3" />
              Web
              <ChevronDown className="h-3 w-3" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="h-7 gap-1 rounded-full px-2.5 text-xs"
            >
              <Sparkles className="h-3 w-3" />
              Fast Research
              <ChevronDown className="h-3 w-3" />
            </Button>
            <Button
              size="icon"
              className="ml-auto h-7 w-7 shrink-0 rounded-full"
            >
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
      </div>

      <Separator />

      {/* Select all */}
      <div className="flex items-center justify-between px-3 py-2">
        <span className="text-sm text-muted-foreground">选择所有来源</span>
        <Checkbox
          checked={allSelected || (someSelected ? "indeterminate" : false)}
          onCheckedChange={(checked) => onToggleAll(!!checked)}
        />
      </div>

      {/* File list */}
      <ScrollArea className="flex-1">
        <div className="px-1 py-1">
          {sources.map((source) => (
            <SourceItem
              key={source.id}
              source={source}
              onToggle={onToggleSource}
            />
          ))}
        </div>
      </ScrollArea>
    </div>
  )
}
