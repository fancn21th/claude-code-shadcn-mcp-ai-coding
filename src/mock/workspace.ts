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
    label: "音频概览",
    icon: "AudioLines",
    description: "生成音频内容概览",
    color: "text-purple-500",
  },
  {
    id: "2",
    label: "视频概览",
    icon: "Video",
    description: "生成视频内容概览",
    color: "text-blue-500",
  },
  {
    id: "3",
    label: "思维导图",
    icon: "GitBranch",
    description: "生成思维导图",
    color: "text-green-500",
  },
  {
    id: "4",
    label: "报告",
    icon: "FileUp",
    description: "生成结构化报告",
    color: "text-blue-500",
  },
  {
    id: "5",
    label: "闪卡",
    icon: "Zap",
    description: "生成闪卡",
    color: "text-yellow-500",
  },
  {
    id: "6",
    label: "测验",
    icon: "CheckSquare",
    description: "生成测验题目",
    color: "text-green-500",
  },
  {
    id: "7",
    label: "信息图",
    icon: "BarChart3",
    description: "生成信息图表",
    color: "text-orange-500",
    beta: true,
  },
  {
    id: "8",
    label: "演示文稿",
    icon: "Presentation",
    description: "生成演示文稿",
    color: "text-blue-500",
    beta: true,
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
