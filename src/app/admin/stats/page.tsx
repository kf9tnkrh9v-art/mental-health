import type { Metadata } from "next";
import { FileText } from "lucide-react";

import { PageHeader } from "@/components/page-header";
import { getAllArticles } from "@/lib/content";
import { requireOwner } from "@/lib/rbac";

export const metadata: Metadata = {
  title: "网站统计",
  description: "站长网站统计。"
};

export const dynamic = "force-dynamic";

export default async function AdminStatsPage() {
  await requireOwner();
  const articles = await getAllArticles({ includeDrafts: true });

  return (
    <>
      <PageHeader
        description="统计页面仅 ROLE_OWNER 可访问。访客阅读不会写入数据库。"
        eyebrow="Admin"
        title="网站统计"
      />
      <section className="container py-12 md:py-16">
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-md border bg-card p-5">
            <FileText className="h-5 w-5 text-primary" />
            <p className="mt-4 text-sm text-muted-foreground">文章数量</p>
            <p className="mt-1 text-xl font-semibold">{articles.length}</p>
          </div>
        </div>
      </section>
    </>
  );
}
