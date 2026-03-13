import type { ChatMessage } from "@/types"

export const mockMessages: ChatMessage[] = [
  {
    id: "msg-1",
    role: "user",
    blocks: [
      {
        type: "text",
        content: "请帮我基于上传的临床试验数据生成一份研究报告",
      },
    ],
    timestamp: Date.now() - 300000,
  },
  {
    id: "msg-2",
    role: "assistant",
    blocks: [
      {
        type: "text",
        content:
          "好的，我已检测到您上传了多个临床试验相关文档。让我先识别您的意图，以便提供最准确的帮助。",
      },
    ],
    timestamp: Date.now() - 290000,
  },
  {
    id: "msg-3",
    role: "assistant",
    blocks: [
      {
        type: "confirm_card",
        id: "confirm-1",
        title: "意图确认",
        description:
          "检测到您需要生成临床研究报告，将基于已上传的 Phase III 临床试验报告、患者数据汇总等文档，自动提取关键数据并生成结构化报告。是否确认？",
        status: "confirmed",
      },
    ],
    timestamp: Date.now() - 280000,
  },
  {
    id: "msg-4",
    role: "assistant",
    blocks: [
      {
        type: "text",
        content: "已确认。正在为您规划报告生成任务，请稍候...",
      },
    ],
    timestamp: Date.now() - 270000,
  },
  {
    id: "msg-5",
    role: "assistant",
    blocks: [
      {
        type: "task_checklist",
        thinkingStatus: "thinking",
        steps: [
          {
            id: "step-1",
            title: "确认模版",
            status: "success",
            tools: [
              {
                id: "tool-1-1",
                name: "template_selector",
                status: "success",
              },
              {
                id: "tool-1-2",
                name: "template_validator",
                status: "success",
              },
            ],
          },
          {
            id: "step-2",
            title: "明确数据来源",
            status: "success",
            tools: [
              {
                id: "tool-2-1",
                name: "source_analyzer",
                status: "success",
              },
            ],
          },
          {
            id: "step-3",
            title: "解析模版",
            status: "success",
            tools: [
              {
                id: "tool-3-1",
                name: "template_parser",
                status: "success",
              },
              {
                id: "tool-3-2",
                name: "schema_extractor",
                status: "success",
              },
            ],
          },
          {
            id: "step-4",
            title: "多源材料解析",
            status: "in_progress",
            tools: [
              {
                id: "tool-4-1",
                name: "document_reader",
                status: "calling",
              },
            ],
          },
          {
            id: "step-5",
            title: "任务编排",
            status: "pending",
            tools: [],
          },
          {
            id: "step-6",
            title: "生成报告",
            status: "pending",
            tools: [],
          },
        ],
      },
    ],
    timestamp: Date.now() - 260000,
  },
]

export const streamingTextChunks: string[] = [
  "正在处理您的请求，",
  "我会基于已上传的文档",
  "进行深度分析。",
  "**多源材料解析**阶段",
  "正在同步读取：",
  "临床试验报告 Phase3.pdf，",
  "患者数据汇总.xlsx，",
  "以及文献综述相关内容。",
  "数据提取完成后，",
  "将自动执行任务编排，",
  "整合所有关键数据指标，",
  "最终生成结构化的",
  "**临床研究报告**。",
  "整个过程预计需要约 2 分钟，",
  "请耐心等待。",
]
