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
    timestamp: 1741824600000,
  },
  {
    id: "msg-2",
    role: "assistant",
    sourceCount: 1,
    blocks: [
      {
        type: "text",
        content:
          "我已识别您的意图：您需要基于已上传的**Phase III 临床试验数据**生成一份结构化的研究报告。在开始之前，请确认以下任务描述。",
      },
      {
        type: "confirm_card",
        id: "confirm-1",
        title: "确认任务：生成临床研究报告",
        description:
          "将基于已上传的 4 个数据来源，生成一份包含试验设计、患者数据统计、文献综述及研究结论的完整临床研究报告。",
        status: "confirmed",
      },
      {
        type: "text",
        content: "已确认。开始规划任务流程，请稍候……",
      },
      {
        type: "task_checklist",
        thinkingStatus: "thinking",
        steps: [
          {
            id: "step-1",
            title: "确认报告模版",
            status: "success",
            tools: [
              {
                id: "tool-1-1",
                name: "get_report_templates",
                status: "success",
              },
              {
                id: "tool-1-2",
                name: "validate_template_schema",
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
                name: "list_uploaded_files",
                status: "success",
              },
            ],
          },
          {
            id: "step-3",
            title: "解析报告模版",
            status: "success",
            tools: [
              {
                id: "tool-3-1",
                name: "parse_template_structure",
                status: "success",
              },
              {
                id: "tool-3-2",
                name: "extract_section_requirements",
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
                name: "parse_pdf_document",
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
    timestamp: 1741824660000,
  },
]

export const streamingTextChunks: string[] = [
  "正在",
  "对多源",
  "材料进行",
  "**深度解析**",
  "……\n\n",
  "已完成对 ",
  "「临床试验报告_Phase3.pdf」",
  " 的解析，",
  "提取到 **47** 个关键数据节点。\n",
  "正在解析",
  "「患者数据汇总.xlsx」",
  "，共 **312** 条患者记录……\n",
  "数据清洗中，",
  "预计还需 **10** 秒完成。",
]
