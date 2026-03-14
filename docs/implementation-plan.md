# 智能报告生成工作站 - 实现方案

> 本文档是给 Claude Code 的执行指南。请严格按照本文档的结构、命名、步骤顺序执行。
> 实现时需参考设计稿 `docs/requirement/1.jpg` 和需求文档 `docs/requirement/1.md`。
> 每完成一个 Step 后运行 `/simplify` skill 审查代码质量。

---

## 0. 前置约定

- 使用 `@/` 路径别名（已配置）
- 不加分号，双引号，尾随逗号 es5
- 用 `cn()` 合并 Tailwind class
- 使用 shadcn MCP 的 `get_add_command_for_items` 获取安装命令，然后通过 Bash 执行安装
- 所有组件都是客户端组件（无 RSC）
- 严格 TypeScript：不留未使用变量/参数
- **组件统一用命名导出**：`export function ComponentName()`，**不使用 `export default`**
- **mock 数据只在 `App.tsx` 顶层导入**，通过 props 向下传递给子组件，子组件不直接 import mock 文件
- **只安装实际用到的 shadcn 组件**，不预装未使用的组件
- **React key 使用稳定标识**：遍历 blocks/items 时用 `item.id` 或 `${msg.id}-${index}` 复合 key，不使用纯数组索引
- **删除等破坏性操作使用 shadcn AlertDialog**，不使用 `window.confirm()`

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
@shadcn/dialog
@shadcn/alert-dialog
@shadcn/input
@shadcn/collapsible
@shadcn/spinner
@shadcn/checkbox
```

Button 已安装，无需重复。

> **注意**：只安装上面列出的组件。如后续步骤需要额外组件，在用到时再安装。

---

## 2. 目标文件树

```
src/
├── App.tsx                          # 根组件，三栏布局，唯一导入 mock 数据的地方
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
│   └── use-chat.ts                  # 对话状态管理 hook（内含流式输出逻辑）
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
  selected: boolean // 勾选状态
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

// 消息内容的不同块类型（通过 discriminated union 区分，无需单独的 type 枚举）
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
  color: string // Tailwind text color class, e.g. "text-purple-500"
  beta?: boolean // 是否显示 "Beta 版" Badge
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
    selected: true,
  },
  {
    id: "2",
    name: "患者数据汇总.xlsx",
    type: "excel",
    size: "1.8 MB",
    parseStatus: "completed",
    selected: true,
  },
  {
    id: "3",
    name: "文献综述_免疫治疗.pdf",
    type: "pdf",
    size: "5.1 MB",
    parseStatus: "parsing",
    selected: false,
  },
  {
    id: "4",
    name: "研究方案_V2.docx",
    type: "word",
    size: "890 KB",
    parseStatus: "failed",
    selected: false,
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
```

---

## 5. Hooks

### 5.1 `src/hooks/use-chat.ts`

管理对话状态的 hook，**内含流式输出逻辑**（不单独拆分 `use-streaming` hook，避免死代码）。

```typescript
interface UseChatReturn {
  messages: ChatMessage[]
  isProcessing: boolean
  streamingText: string        // 当前流式输出的文本
  streamingMessageId: string | null  // 正在流式输出的消息 ID
  sendMessage: (content: string) => void
  confirmIntent: (blockId: string) => void
  rejectIntent: (blockId: string) => void
}
```

实现要点：

- 初始 messages 从 `mock/messages.ts` 加载（通过参数传入，不直接 import mock）
- 流式输出逻辑内置：使用 `useState` 存储 `streamingText`，`useRef` 存储 interval id 和 chunk 索引
- `sendMessage`: 添加用户消息到列表，设置 isProcessing = true，1 秒后模拟 AI 回复（用 streamingTextChunks 做流式输出）
- 流式输出完成后将 streamingText 合并到消息的 text block 中，清空流式状态
- `confirmIntent`: 找到对应 confirm_card block 将 status 改为 "confirmed"
- `rejectIntent`: 找到对应 confirm_card block 将 status 改为 "rejected"
- AI 回复完成后 isProcessing = false
- 组件卸载时 cleanup interval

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
  - 左侧：Logo 图标（圆形品牌 icon）+ 报告标题 "Arctic Slumber: Two Polar Bears at Rest"（从 mock 读取）
  - 右侧 Button 组（`flex items-center gap-2`）：
    1. "+ 创建笔记本" 按钮（`variant="default" rounded-full`，蓝色背景白字）
    2. "分享" 按钮（`Share2` icon + 文本，`variant="ghost"`）
    3. "设置" 按钮（`Settings` icon + 文本，`variant="ghost"`）
    4. 九宫格菜单按钮（`LayoutGrid` icon，`variant="ghost" size="icon"`）
    5. 用户头像（`Avatar` 组件，显示用户名首字母或 emoji，圆形 `w-8 h-8`）
- 内容区域：`flex flex-1 overflow-hidden`
  - 三个子面板分别传入，中间面板 flex-1

### 6.2 左侧面板 - Source Panel

**source-panel.tsx**

- Card 容器，`w-[280px] border-r flex flex-col`
- 顶部：标题 "来源" + 图标按钮（复制/展开）
- AddSourceButton：虚线边框按钮 "+ 添加来源"，点击弹出文件选择 Dialog（仅 UI，不需要真正上传）
- Deep Research 入口：紫色高亮链接行，左侧 `Search` 图标（紫色），文本 "试用 Deep Research，获取深度报告和新来源！"（`text-purple-600 font-medium text-sm`），有浅紫色背景 `bg-purple-50 dark:bg-purple-950/20 rounded-lg p-3`
- 搜索栏区域：
  - 搜索图标 + `Input` placeholder "在网络中搜索新来源"
  - 下方两个下拉筛选 Chip：`Globe` icon + "Web" 下拉、`Sparkles` icon + "Fast Research" 下拉（用 Button variant="outline" 模拟，带 `ChevronDown` icon）
  - 右侧发送箭头按钮 (`ArrowRight` icon, 圆形 `rounded-full`)
- "选择所有来源" 行：文本 + 右侧 `Checkbox`（shadcn checkbox）
- ScrollArea 包裹文件列表

**source-item.tsx**

- 每个文件展示：文件类型图标（用 lucide-react 的 `FileText` / `FileSpreadsheet` / `File` 图标） + 文件名
- 右侧：`Checkbox`（勾选框），选中态显示蓝色勾选（还原设计稿的勾选交互）
- hover 时高亮 `hover:bg-accent`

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
  - assistant: 左对齐，带 Avatar（使用 🐼 emoji），内容区较宽
- AI 消息标题下方显示 "X 个来源" 小灰字标签（`text-sm text-muted-foreground`）
- 遍历 `blocks` 数组渲染不同内容（key 使用 `${message.id}-block-${index}` 复合 key）：
  - `text` → StreamingText 或普通文本（根据是否为最新消息且 isStreaming）
  - `confirm_card` → ConfirmCard
  - `task_checklist` → TaskChecklist
- AI 消息底部操作栏 `message-actions`：
  - "保存到笔记" 按钮（`Pin` icon + 文本，`variant="outline" size="sm" rounded-full`）
  - 复制按钮（`Copy` icon，`variant="ghost" size="icon-sm"`）
  - 点赞按钮（`ThumbsUp` icon，`variant="ghost" size="icon-sm"`）
  - 点踩按钮（`ThumbsDown` icon，`variant="ghost" size="icon-sm"`）
  - 按钮排成一行，中间用 `Separator orientation="vertical"` 分隔保存按钮和其他按钮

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

- 底部固定，`p-4`
- 圆角胶囊形输入框容器：`rounded-full border bg-background flex items-center px-4 py-2`
- 内部布局：左侧 `<textarea>` 自适应高度（单行时为胶囊形，多行自动展开），placeholder "开始输入..."
- 右侧区域：`text-sm text-muted-foreground` 显示 "X 个来源" + 圆形发送按钮（`ArrowRight` icon，`rounded-full bg-primary text-primary-foreground`）
- 支持 Enter 发送（Shift+Enter 换行）
- isProcessing 时 disable 输入

### 6.4 右侧面板 - Workspace Panel

**workspace-panel.tsx**

- `w-[320px] border-l flex flex-col`
- 顶部标题 "Studio" + 图标按钮（复制/展开）
- ScrollArea 包裹内容
- 区块顺序：QuickActions → 引导文案 → ReportCard 列表
- 底部固定："添加笔记" 按钮（`NotebookPen` icon + "添加笔记" 文本，`bg-primary text-primary-foreground rounded-full px-6`）

**引导文案区域**（在 quick-actions 下方、report 列表上方）：
- 居中显示 sparkle 图标（`Sparkles`，`text-primary`）
- 文本 "Studio 输出将保存在此处。"（`text-primary font-medium`）
- 副文本 "添加来源后，点击即可添加音频概览、学习指南、思维导图等！"（`text-sm text-muted-foreground text-center`）

**progress-card.tsx**

- Card 组件
- 标题 + 进度百分比
- shadcn Progress 组件显示进度条
- 文本描述 "已完成 X/Y 步骤"

**quick-actions.tsx**

- 4x2 网格布局 `grid grid-cols-2 gap-3`，共 8 个功能卡片（还原设计稿）
- 每个卡片结构：左侧彩色图标 + 功能名称，右上角有小编辑图标（`Pencil` icon，`text-muted-foreground`）
- 8 个功能项（对应设计稿）：
  1. 音频概览 (`AudioLines`, 紫色 `text-purple-500`)
  2. 视频概览 (`Video`, 蓝色 `text-blue-500`)
  3. 思维导图 (`GitBranch`, 绿色 `text-green-500`)
  4. 报告 (`FileUp`, 蓝色 `text-blue-500`)
  5. 闪卡 (`Zap`, 黄色 `text-yellow-500`)
  6. 测验 (`CheckSquare`, 绿色 `text-green-500`)
  7. 信息图 (`BarChart3`, 橙色 `text-orange-500`)，带 "Beta 版" Badge
  8. 演示文稿 (`Presentation`, 蓝色 `text-blue-500`)，带 "Beta 版" Badge
- hover 时轻微放大 `hover:scale-[1.02] transition-transform`

**report-card.tsx**

- 每个 Report 一个 Card
- 标题 + 创建时间
- status = "generating"：显示 Progress 条 + 百分比
- status = "completed"：显示 "预览" / "删除" 按钮
- status = "failed"：显示错误状态 + "重试" 按钮
- "删除" 使用 shadcn `AlertDialog` 进行二次确认（不使用 `window.confirm()`，保持 UI 风格统一）
- 点击"预览"弹出 Dialog 显示报告标题（简单占位）

---

## 7. 实现步骤（按顺序执行）

> 每完成一个 Step 后，运行 `npm run typecheck` 和 `npm run lint` 确保无错误，然后执行 `/simplify` skill 审查代码质量。

### Step 1: 安装 shadcn 组件

使用 shadcn MCP 获取安装命令并批量安装第 1 节列出的所有组件。

### Step 2: 创建类型定义

创建 `src/types/index.ts`，写入第 3 节的所有类型。删除未使用的 `MessageBlockType` 类型（discriminated union 已通过 `MessageBlock` 实现，无需冗余类型）。

### Step 3: 创建 Mock 数据

按第 4 节创建三个 mock 文件。注意 `messages.ts` 中的 `streamingTextChunks` 要包含 10-15 个文本片段。

### Step 4: 创建 Hook

按第 5 节实现 `use-chat.ts`（流式输出逻辑内置，不单独创建 `use-streaming.ts`）。

### Step 5: 创建布局组件

实现 `three-column-layout.tsx` 和 TopBar。

### Step 6: 实现 Source Panel

按 6.2 节实现左侧面板所有组件。组件通过 props 接收 `sources: SourceFile[]`，不直接 import mock 数据。

### Step 7: 实现 Chat Panel

按 6.3 节的顺序实现（先 chat-panel → chat-header → message-list → message-bubble → streaming-text → confirm-card → task-checklist → task-step → tool-call-item → suggested-questions → chat-input）。

### Step 8: 实现 Workspace Panel

按 6.4 节实现右侧面板所有组件。report-card 的删除操作使用 AlertDialog。

### Step 9: 组装 App.tsx

在 App.tsx 中：

- 导入所有 mock 数据（`mockSources`、`mockMessages`、`mockGoal`、`mockQuickActions`、`mockReports`）
- 调用 `useChat` hook 管理对话状态
- 组装三栏布局，通过 props 将数据传递给各面板组件
- 使用命名导出 `export function App()`，移除多余的 `export default`
- 更新 `main.tsx` 使用命名导入：`import { App } from "./App"`
- 清理 `src/assets/react.svg` 未使用的默认资源文件

### Step 10: 验证和调整

- 运行 `npm run typecheck` 确保无类型错误
- 运行 `npm run lint` 确保无 lint 错误
- 运行 `npm run dev` 确认页面正常渲染
- 对照设计稿 `docs/requirement/1.jpg` 微调间距、颜色、布局
- 执行 `/simplify` 做最终代码质量审查

---

## 8. 关键交互流程说明

### 8.1 模拟对话流程

用户在输入框键入文本 → 点击发送 → 消息出现在消息列表 → 1 秒后 AI 开始流式回复 → 流式完成后消息固定。

### 8.2 流式输出实现

`useChat` hook 内置流式输出逻辑，通过 `streamingText` 和 `streamingMessageId` 控制文本逐片段显示。`StreamingText` 组件接收当前 `displayedText` 和 `isStreaming` 状态，末尾闪烁光标用 CSS：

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
- 文件类型图标颜色区分：PDF 红色 `text-red-500`、Word 蓝色 `text-blue-500`、Excel 绿色 `text-green-500`
- 消息气泡：用户消息无背景、AI 消息无背景，AI 消息带左侧 Avatar
- AI 消息操作栏："保存到笔记" 按钮为 `rounded-full border` 样式，图标按钮为 `variant="ghost"`
- 确认卡片：左边框 `border-l-4 border-amber-400`
- 任务步骤时间线：用 `relative` + `before:` 伪元素（或简单的 border-l）画竖线
- 输入框：圆角胶囊 `rounded-full`，内嵌发送按钮
- 右侧快捷操作卡片：每个图标用对应的 Tailwind 文本色（purple/blue/green/yellow/orange）
- Deep Research 入口：浅紫色背景 `bg-purple-50 dark:bg-purple-950/20`，文字紫色
- 顶栏 "创建笔记本" 按钮：`rounded-full` 蓝色实心样式

---

## 10. 注意事项

1. **不要安装额外依赖**：lucide-react、radix-ui、cva、clsx、tailwind-merge 已在 package.json 中
2. **图标统一用 lucide-react**：`import { IconName } from "lucide-react"`
3. **不写单元测试**：项目未配置测试框架
4. **不创建路由**：单页面应用，一个页面搞定
5. **不做真实文件上传**：添加来源按钮仅弹出 Dialog UI
6. **组件导出用命名导出**：`export function ComponentName()` 而不是 `export default`
7. **mock 数据只在 App.tsx 导入**：子组件通过 props 接收数据，方便后续替换为真实 API
8. **只安装用到的 shadcn 组件**：不预装，需要时再通过 MCP 安装
9. **React key 用稳定标识**：使用 `item.id` 或复合 key，不使用纯数组索引
10. **破坏性操作用 AlertDialog**：删除等操作不使用 `window.confirm()`
11. **每完成一个 Step 运行 `/simplify` skill** 审查代码质量
