# 智能报告生成工作站 - 实现方案

> 本文档是给 Claude Sonnet 的执行指南。请严格按照本文档的结构、命名、步骤顺序执行。
> 实现时需参考设计稿 `docs/requirement/1.jpg` 和需求文档 `docs/requirement/1.md`。

---

## 0. 前置约定

- 使用 `@/` 路径别名（已配置）
- 不加分号，双引号，尾随逗号 es5
- 用 `cn()` 合并 Tailwind class
- 使用 shadcn MCP 的 `get_add_command_for_items` 获取安装命令，然后通过 Bash 执行安装
- 所有组件都是客户端组件（无 RSC）
- 严格 TypeScript：不留未使用变量/参数

---

## 1. 安装 shadcn 组件

通过 shadcn MCP 的 `get_add_command_for_items` 方法获取以下组件的安装命令并执行：

```
@shadcn/card
@shadcn/badge
@shadcn/avatar
@shadcn/scroll-area
@shadcn/separator
@shadcn/progress
@shadcn/skeleton
@shadcn/tooltip
@shadcn/dropdown-menu
@shadcn/dialog
@shadcn/input
@shadcn/collapsible
@shadcn/spinner
```

Button 已安装，无需重复。

---

## 2. 目标文件树

```
src/
├── App.tsx                          # 根组件，三栏布局
├── main.tsx                         # 入口（已有）
├── index.css                        # 全局样式（已有）
├── lib/
│   └── utils.ts                     # cn() 工具（已有）
├── types/
│   └── index.ts                     # 所有类型定义
├── mock/
│   ├── sources.ts                   # 文件来源 mock 数据
│   ├── messages.ts                  # 对话消息 mock 数据（含流式文本片段）
│   └── workspace.ts                 # 工作空间 mock 数据（报告、快捷操作）
├── hooks/
│   ├── use-streaming.ts             # 流式输出模拟 hook
│   └── use-chat.ts                  # 对话状态管理 hook
├── components/
│   ├── theme-provider.tsx           # （已有）
│   ├── ui/                          # shadcn 组件（已有 + 新安装）
│   ├── layout/
│   │   └── three-column-layout.tsx  # 三栏布局容器
│   ├── source-panel/
│   │   ├── source-panel.tsx         # 左侧面板主组件
│   │   ├── source-item.tsx          # 单个文件来源卡片
│   │   └── add-source-button.tsx    # 添加来源按钮
│   ├── chat-panel/
│   │   ├── chat-panel.tsx           # 中间面板主组件
│   │   ├── chat-header.tsx          # 对话顶部标题栏
│   │   ├── message-list.tsx         # 消息列表（滚动区域）
│   │   ├── message-bubble.tsx       # 单条消息气泡（用户/AI）
│   │   ├── streaming-text.tsx       # 流式文本渲染组件
│   │   ├── confirm-card.tsx         # 意图确认卡片
│   │   ├── task-checklist.tsx       # 待办清单卡片
│   │   ├── task-step.tsx            # 单个任务步骤（含工具调用）
│   │   ├── tool-call-item.tsx       # 工具调用状态行
│   │   ├── suggested-questions.tsx  # 推荐问题列表
│   │   └── chat-input.tsx           # 底部输入框
│   └── workspace-panel/
│       ├── workspace-panel.tsx      # 右侧面板主组件
│       ├── progress-card.tsx        # 工作目标进度卡片
│       ├── quick-actions.tsx        # 快捷操作矩阵
│       └── report-card.tsx          # 报告卡片（含预览/删除）
```

---

## 3. 类型定义 (`src/types/index.ts`)

```typescript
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

export type ThinkingStatus =
  | "thinking"
  | "completed"
  | "cancelled"
  | "failed"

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
export type MessageBlockType =
  | "text"
  | "confirm_card"
  | "task_checklist"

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

export type MessageBlock =
  | TextBlock
  | ConfirmCardBlock
  | TaskChecklistBlock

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
```

---

## 4. Mock 数据

### 4.1 `src/mock/sources.ts`

提供 3-5 个文件来源，覆盖 pdf / word / excel 三种类型，状态分别为 parsing / completed / failed。

```typescript
import type { SourceFile } from "@/types"

export const mockSources: SourceFile[] = [
  {
    id: "1",
    name: "临床试验报告_Phase3.pdf",
    type: "pdf",
    size: "2.4 MB",
    parseStatus: "completed",
  },
  {
    id: "2",
    name: "患者数据汇总.xlsx",
    type: "excel",
    size: "1.8 MB",
    parseStatus: "completed",
  },
  {
    id: "3",
    name: "文献综述_免疫治疗.pdf",
    type: "pdf",
    size: "5.1 MB",
    parseStatus: "parsing",
  },
  {
    id: "4",
    name: "研究方案_V2.docx",
    type: "word",
    size: "890 KB",
    parseStatus: "failed",
  },
]
```

### 4.2 `src/mock/messages.ts`

提供一段**预设对话流**，用于初始渲染和模拟。结构是 `ChatMessage[]`，包含：

1. 用户消息："请帮我基于上传的临床试验数据生成一份研究报告"
2. AI 回复（文本块）：先输出一段识别意图的文本
3. AI 回复（确认卡片块）：确认用户意图 — "检测到您需要生成临床研究报告，是否确认？"，status: "confirmed"
4. AI 回复（文本块）：确认后开始的过渡文本
5. AI 回复（待办清单块）：6 个步骤（确认模版 → 明确数据来源 → 解析模版 → 多源材料解析 → 任务编排 → 生成报告），前 3 个 success 状态且各带 1-2 个 tool，第 4 个 in_progress 带一个 calling 状态的 tool，后 2 个 pending

同时导出一个 `streamingTextChunks: string[]` 数组（约 10-15 个文本片段），用于模拟流式输出。内容主题为 AI 解释报告生成进度。

### 4.3 `src/mock/workspace.ts`

```typescript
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
```

---

## 5. Hooks

### 5.1 `src/hooks/use-streaming.ts`

模拟流式文本输出的 hook。

```typescript
interface UseStreamingOptions {
  chunks: string[]        // 待输出的文本片段数组
  speed?: number          // 每个片段间隔 ms，默认 80
  onComplete?: () => void // 全部输出完成回调
}

interface UseStreamingReturn {
  displayedText: string   // 当前已显示的文本
  isStreaming: boolean     // 是否正在输出
  start: () => void       // 开始流式输出
  reset: () => void       // 重置
}
```

实现要点：

- 使用 `useState` 存储当前已拼接的文本
- 使用 `useRef` 存储 interval id 和当前 chunk 索引
- `start()` 启动 `setInterval`，每次取下一个 chunk 追加到 displayedText
- 全部 chunk 输出完毕后 clearInterval 并调用 onComplete
- `reset()` 清空状态
- 组件卸载时 cleanup interval

### 5.2 `src/hooks/use-chat.ts`

管理对话状态的 hook。

```typescript
interface UseChatReturn {
  messages: ChatMessage[]
  isProcessing: boolean
  sendMessage: (content: string) => void
  confirmIntent: (blockId: string) => void
  rejectIntent: (blockId: string) => void
}
```

实现要点：

- 初始 messages 从 `mock/messages.ts` 加载
- `sendMessage`: 添加用户消息到列表，设置 isProcessing = true，1 秒后模拟 AI 回复（用 streamingTextChunks 做流式输出）
- `confirmIntent`: 找到对应 confirm_card block 将 status 改为 "confirmed"
- `rejectIntent`: 找到对应 confirm_card block 将 status 改为 "rejected"
- AI 回复完成后 isProcessing = false

---

## 6. 组件实现细节

### 6.1 三栏布局 (`components/layout/three-column-layout.tsx`)

```
┌──────────────────────────────────────────────────────────┐
│  TopBar: 标题 + 操作按钮                                   │
├────────────┬──────────────────────┬───────────────────────┤
│   Source   │    Interaction      │     Workspace         │
│   Panel    │    Panel            │     Panel             │
│  (280px)   │    (flex-1)         │     (320px)           │
│            │                     │                       │
└────────────┴──────────────────────┴───────────────────────┘
```

- 外层 `div` 使用 `h-screen flex flex-col`
- TopBar: `h-14 border-b flex items-center justify-between px-4`
  - 左侧：Logo 图标 + 报告标题 "Arctic Slumber: Two Polar Bears at Rest"（从 mock 读取）
  - 右侧：Button 组（创建笔记本、分享、设置）
- 内容区域：`flex flex-1 overflow-hidden`
  - 三个子面板分别传入，中间面板 flex-1

### 6.2 左侧面板 - Source Panel

**source-panel.tsx**

- Card 容器，`w-[280px] border-r flex flex-col`
- 顶部：标题 "来源" + 图标按钮
- AddSourceButton：虚线边框按钮 "+ 添加来源"，点击弹出文件选择 Dialog（仅 UI，不需要真正上传）
- ScrollArea 包裹文件列表
- 底部：搜索栏（参考设计稿的"在网络中搜索新来源"输入框）

**source-item.tsx**

- 每个文件展示：文件类型图标（用 lucide-react 的 `FileText` / `FileSpreadsheet` / `File` 图标） + 文件名 + 大小
- 右侧：ParseStatus Badge
  - parsing: `<Badge variant="secondary">` + Spinner 图标 + "解析中"
  - completed: `<Badge variant="default">` + CheckCircle 图标 + "已完成"（绿色背景用 `className`）
  - failed: `<Badge variant="destructive">` + "失败"
- hover 时高亮，选中态用 `bg-accent`

### 6.3 中间面板 - Chat Panel

**chat-panel.tsx**

- `flex flex-col flex-1` 结构
- 组成：ChatHeader + MessageList + SuggestedQuestions + ChatInput

**chat-header.tsx**

- 显示报告主题标题 + 设置/更多按钮
- 参考设计稿的 "对话" 标题 + 过滤/更多图标

**message-list.tsx**

- ScrollArea 包裹，`flex-1 overflow-y-auto`
- 遍历 `messages` 渲染 MessageBubble
- 新消息时自动滚动到底部（useEffect + scrollIntoView）

**message-bubble.tsx**

- 根据 `role` 区分样式：
  - user: 右对齐，`bg-muted` 圆角卡片，无头像
  - assistant: 左对齐，带 Avatar（使用 🐼 emoji 或 Bot 图标），内容区较宽
- 遍历 `blocks` 数组渲染不同内容：
  - `text` → StreamingText 或普通文本（根据是否为最新消息且 isStreaming）
  - `confirm_card` → ConfirmCard
  - `task_checklist` → TaskChecklist

**streaming-text.tsx**

- 接收 `text: string` 和 `isStreaming: boolean`
- 渲染文本内容，若 isStreaming 在末尾显示闪烁光标 `|`（用 CSS animation）
- 支持 markdown 中的 **加粗** 文本（简单的正则替换为 `<strong>` 即可）

**confirm-card.tsx**

- `Card` 组件，带黄色/amber 左边框
- 标题 + 描述文本
- 底部两个按钮："确认" (primary) / "取消" (outline)
- status = "confirmed" 时按钮变灰禁用，显示 "已确认" ✓
- status = "rejected" 时显示 "已拒绝"

**task-checklist.tsx**

- Card 容器，标题 "任务清单"
- 右上角显示 ThinkingStatus badge：
  - thinking: 蓝色 + Spinner "思考中..."
  - completed: 绿色 "思考完成"
  - cancelled: 灰色 "已取消"
  - failed: 红色 "思考失败"
- 内部渲染 TaskStep 列表

**task-step.tsx**

- 使用 Collapsible 包裹，可展开/收起
- 左侧状态图标：
  - pending: 灰色圆圈 `Circle`
  - in_progress: 蓝色 Spinner
  - success: 绿色 `CheckCircle2`
  - failed: 红色 `XCircle`
- 标题文本，状态不同颜色
- 展开后显示 ToolCallItem 列表
- 步骤之间用竖线连接（左侧用 `border-l-2` 模拟时间线效果）

**tool-call-item.tsx**

- 缩进显示在 step 内部
- 图标 + 工具名称 + 状态标签
  - calling: Spinner + "调用中"
  - success: CheckCircle + "成功"（绿色）
  - failed: XCircle + "失败"（红色）
- 整行较小字体 `text-sm text-muted-foreground`

**suggested-questions.tsx**

- 在消息列表下方、输入框上方
- 3 个可点击的问题条目，圆角边框，hover 高亮
- 点击后调用 `sendMessage` 发送该问题

**chat-input.tsx**

- 底部固定，`border-t p-4`
- 内部：一个输入区域和发送按钮
- 使用 `<textarea>` (或 Input) + Button (SendHorizontal icon)
- 左下角显示 "X 个来源" 标签
- 支持 Enter 发送（Shift+Enter 换行）
- isProcessing 时 disable 输入

### 6.4 右侧面板 - Workspace Panel

**workspace-panel.tsx**

- `w-[320px] border-l flex flex-col`
- 顶部标题 "Studio" + 图标按钮
- ScrollArea 包裹内容
- 三个区块：ProgressCard → QuickActions → ReportCard 列表

**progress-card.tsx**

- Card 组件
- 标题 + 进度百分比
- shadcn Progress 组件显示进度条
- 文本描述 "已完成 X/Y 步骤"

**quick-actions.tsx**

- 2x2 网格布局 `grid grid-cols-2 gap-3`
- 每个格子是一个可点击的 Card（小卡片）
- 展示图标（从 lucide-react 动态渲染）+ 标签
- 参考设计稿中右侧的 "音频概览 / 视频概览 / 思维导图 / 报告 / 闪卡 / 测验 / 信息图 / 演示文稿" 网格
- 但根据需求文档映射到：报告模版 / 质量审查 / 文档检索 / 邮件通知
- hover 时轻微放大 `hover:scale-[1.02] transition-transform`

**report-card.tsx**

- 每个 Report 一个 Card
- 标题 + 创建时间
- status = "generating"：显示 Progress 条 + 百分比
- status = "completed"：显示 "预览" / "删除" 按钮
- status = "failed"：显示错误状态 + "重试" 按钮
- "删除" 用 AlertDialog 确认（可选，简单实现用 confirm 也行）
- 点击"预览"弹出 Dialog 显示报告标题（简单占位）

---

## 7. 实现步骤（按顺序执行）

### Step 1: 安装 shadcn 组件

使用 shadcn MCP 获取安装命令并批量安装第 1 节列出的所有组件。

### Step 2: 创建类型定义

创建 `src/types/index.ts`，写入第 3 节的所有类型。

### Step 3: 创建 Mock 数据

按第 4 节创建三个 mock 文件。注意 `messages.ts` 中的 `streamingTextChunks` 要包含 10-15 个文本片段。

### Step 4: 创建 Hooks

按第 5 节实现 `use-streaming.ts` 和 `use-chat.ts`。

### Step 5: 创建布局组件

实现 `three-column-layout.tsx` 和 TopBar。

### Step 6: 实现 Source Panel

按 6.2 节实现左侧面板所有组件。

### Step 7: 实现 Chat Panel

按 6.3 节的顺序实现（先 chat-panel → chat-header → message-list → message-bubble → streaming-text → confirm-card → task-checklist → task-step → tool-call-item → suggested-questions → chat-input）。

### Step 8: 实现 Workspace Panel

按 6.4 节实现右侧面板所有组件。

### Step 9: 组装 App.tsx

在 App.tsx 中组装三栏布局，传入三个面板组件，连接 `useChat` hook。

### Step 10: 验证和调整

- 运行 `npm run typecheck` 确保无类型错误
- 运行 `npm run lint` 确保无 lint 错误
- 运行 `npm run dev` 确认页面正常渲染
- 对照设计稿 `docs/requirement/1.jpg` 微调间距、颜色、布局

---

## 8. 关键交互流程说明

### 8.1 模拟对话流程

用户在输入框键入文本 → 点击发送 → 消息出现在消息列表 → 1 秒后 AI 开始流式回复 → 流式完成后消息固定。

### 8.2 流式输出实现

`useStreaming` hook 控制文本逐片段显示。`StreamingText` 组件接收当前 `displayedText` 和 `isStreaming` 状态，末尾闪烁光标用 CSS：

```css
@keyframes blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
}
```

将这个动画加入 `src/index.css` 的 `@layer base` 中。

### 8.3 确认卡片交互

confirm_card 块的 "确认"/"取消" 按钮调用 `useChat` 的 `confirmIntent` / `rejectIntent`。初始渲染时 mock 数据中已有一个 confirmed 状态的卡片（展示已确认态），在任务清单执行过程中可能弹出新的 pending 状态卡片。

### 8.4 任务清单动画

任务清单步骤用 Collapsible 展开/收起。当前 in_progress 的步骤默认展开，已完成的默认收起。使用 `tw-animate-css` 提供的动画类做展开过渡。

---

## 9. 样式要点

- 整体页面 `h-screen overflow-hidden`，不出现页面级滚动条
- 三栏各自内部独立滚动（用 ScrollArea）
- 配色使用 shadcn 默认主题变量，不自定义颜色
- 文件类型图标颜色区分：PDF 红色、Word 蓝色、Excel 绿色（用 Tailwind 的 `text-red-500` 等）
- 消息气泡：用户消息 `bg-muted rounded-2xl`，AI 消息无背景
- 确认卡片：左边框 `border-l-4 border-amber-400`
- 任务步骤时间线：用 `relative` + `before:` 伪元素（或简单的 border-l）画竖线

---

## 10. 注意事项

1. **不要安装额外依赖**：lucide-react、radix-ui、cva、clsx、tailwind-merge 已在 package.json 中
2. **图标统一用 lucide-react**：`import { IconName } from "lucide-react"`
3. **不写单元测试**：项目未配置测试框架
4. **不创建路由**：单页面应用，一个页面搞定
5. **不做真实文件上传**：添加来源按钮仅弹出 Dialog UI
6. **组件导出用命名导出**：`export function ComponentName()` 而不是 `export default`
7. **每完成一个 Step 就运行 `npm run typecheck`** 确保不累积类型错误
