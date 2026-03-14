interface SuggestedQuestionsProps {
  questions: string[]
  onSelect: (q: string) => void
}

export function SuggestedQuestions({
  questions,
  onSelect,
}: SuggestedQuestionsProps) {
  return (
    <div className="flex flex-col gap-2 px-6 pb-3">
      {questions.map((q) => (
        <button
          key={q}
          onClick={() => onSelect(q)}
          className="rounded-full border px-4 py-2.5 text-left text-sm transition-colors hover:bg-accent"
        >
          {q}
        </button>
      ))}
    </div>
  )
}
