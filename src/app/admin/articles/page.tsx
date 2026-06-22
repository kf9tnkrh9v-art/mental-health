import type { Metadata } from "next";

import { ArticleManager } from "@/components/admin/article-manager";
import { PageHeader } from "@/components/page-header";
import { getAllArticles } from "@/lib/content";
import { requireOwner } from "@/lib/rbac";

export const metadata: Metadata = {
  title: "文章管理",
  description: "站长文章管理。"
};

export const dynamic = "force-dynamic";

export default async function AdminArticlesPage() {
  await requireOwner();
  const articles = await getAllArticles({ includeDrafts: true });

  return (
    <>
      <PageHeader
        description="在这里新建、编辑、发布、存草稿或删除文章。所有保存操作都只允许 ROLE_OWNER 执行。"
        eyebrow="Admin"
        title="文章管理"
      />
      <section className="container py-12 md:py-16">
        <ArticleManager initialArticles={articles} />
      </section>
    </>
  );
}
