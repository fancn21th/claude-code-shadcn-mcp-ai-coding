// ============ 文件来源 ============
export type FileType = "pdf" | "word" | "excel"
export type ParseStatus = "parsing" | "completed" | "failed"

export interface SourceFile {
  id: string
  name: string
  type: FileType
  size: string
  parseStatus: ParseStatus
}

// ============ 对话消息 ============
export type MessageRole = "user" | "assistant"

export type ThinkingStatus = "thinking" | "completed" | "cancelled" | "failed"

export type ToolCallStatus = "calling" | "success" | "failed"
export type StepStatus = "pending" | "in_progress" | "success" | "failed"

export interface ToolCall {
  id: string
  name: string
  status: ToolCallStatus
}

export interface TaskStep {
  id: string
  title: string
  status: StepStatus
  tools: ToolCall[]
}

// 消息内容的不同块类型
export type MessageBlockType = "text" | "confirm_card" | "task_checklist"

export interface TextBlock {
  type: "text"
  content: string
}

export interface ConfirmCardBlock {
  type: "confirm_card"
  id: string
  title: string
  description: string
  status: "pending" | "confirmed" | "rejected"
}

export interface TaskChecklistBlock {
  type: "task_checklist"
  thinkingStatus: ThinkingStatus
  steps: TaskStep[]
}

export type MessageBlock = TextBlock | ConfirmCardBlock | TaskChecklistBlock

export interface ChatMessage {
  id: string
  role: MessageRole
  blocks: MessageBlock[]
  timestamp: number
}

// ============ 工作空间 ============
export type ReportStatus = "generating" | "completed" | "failed"

export interface Report {
  id: string
  title: string
  status: ReportStatus
  createdAt: string
  progress?: number
}

export interface QuickAction {
  id: string
  label: string
  icon: string // lucide icon name
  description: string
  variant: "default" | "destructive" | "outline" | "secondary"
}

export interface WorkspaceGoal {
  title: string
  progress: number
  totalSteps: number
  completedSteps: number
}
