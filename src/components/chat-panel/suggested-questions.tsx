import { MessageSquare } from "lucide-react"

const SUGGESTED_QUESTIONS = [
  "请总结临床试验的主要发现和结论",
  "患者数据中有哪些显著的统计差异？",
  "报告生成完成后如何进行质量审查？",
]

interface SuggestedQuestionsProps {
  onSend: (question: string) => void
  disabled?: boolean
}

export function SuggestedQuestions({
  onSend,
  disabled,
}: SuggestedQuestionsProps) {
  return (
    <div className="space-y-1.5 px-4 pb-2">
      {SUGGESTED_QUESTIONS.map((question) => (
        <button
          key={question}
          onClick={() => onSend(question)}
          disabled={disabled}
          className="flex w-full items-center gap-2 rounded-lg border px-3 py-2 text-left text-sm transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:opacity-50"
        >
          <MessageSquare className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
          <span className="text-muted-foreground">{question}</span>
        </button>
      ))}
    </div>
  )
}
