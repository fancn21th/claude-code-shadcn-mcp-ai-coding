import type { Report, QuickAction, WorkspaceGoal } from "@/types"

export const mockGoal: WorkspaceGoal = {
  title: "临床试验报告生成",
  progress: 58,
  totalSteps: 6,
  completedSteps: 3,
}

export const mockQuickActions: QuickAction[] = [
  {
    id: "1",
    label: "报告模版",
    icon: "FileText",
    description: "选择或自定义报告模版",
    variant: "outline",
  },
  {
    id: "2",
    label: "质量审查",
    icon: "ShieldCheck",
    description: "对报告进行质量检查",
    variant: "outline",
  },
  {
    id: "3",
    label: "文档检索",
    icon: "Search",
    description: "在已上传文档中检索",
    variant: "outline",
  },
  {
    id: "4",
    label: "邮件通知",
    icon: "Mail",
    description: "发送报告完成通知",
    variant: "outline",
  },
]

export const mockReports: Report[] = [
  {
    id: "1",
    title: "Phase III 临床试验分析报告",
    status: "completed",
    createdAt: "2026-03-13 14:30",
  },
  {
    id: "2",
    title: "免疫治疗文献综述报告",
    status: "generating",
    createdAt: "2026-03-13 15:20",
    progress: 65,
  },
]
