import type { Metadata } from "next";
import { Bot } from "lucide-react";

import { PageHeader } from "@/components/page-header";

export const metadata: Metadata = {
  title: "AI心理学学习助手",
  description: "预留未来 OpenAI API 接入的心理学学习助手。"
};

export default function AiAssistantPage() {
  return (
    <>
      <PageHeader
        description="未来可接入 OpenAI API，用于辅助整理心理学概念、生成学习提纲和文章问答。"
        eyebrow="AI Assistant"
        title="AI心理学学习助手"
      />
      <section className="container py-12 md:py-16">
        <div className="max-w-3xl rounded-md border bg-card p-6">
          <Bot className="h-8 w-8 text-primary" />
          <h2 className="mt-5 text-xl font-semibold">默认关闭</h2>
          <p className="mt-4 leading-8 text-muted-foreground">
            该模块已在项目结构中预留，但不会在未配置 API 和安全边界前提供心理咨询、诊断或治疗式对话。未来建议只用于学习辅助、概念解释、文章检索和课程内容整理。
          </p>
        </div>
      </section>
    </>
  );
}
