import type { Metadata } from "next";

import { ArticleCard } from "@/components/article-card";
import { PageHeader } from "@/components/page-header";
import { getAllArticles } from "@/lib/content";

export const metadata: Metadata = {
  title: "文章归档",
  description: "Psychology Journey 全部文章归档。"
};

export const dynamic = "force-dynamic";

export default async function ArchivePage() {
  const articles = await getAllArticles();

  return (
    <>
      <PageHeader
        description="所有文章按发布时间排序，适合回看学习路径和持续更新的内容。"
        eyebrow="Archive"
        title="文章归档"
      />
      <section className="container py-12 md:py-16">
        {articles.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <ArticleCard article={article} key={article.slug} />
            ))}
          </div>
        ) : (
          <div className="rounded-md border bg-card p-8 text-sm leading-7 text-muted-foreground">
            暂无文章。
          </div>
        )}
      </section>
    </>
  );
}
