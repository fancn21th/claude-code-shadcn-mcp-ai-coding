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
