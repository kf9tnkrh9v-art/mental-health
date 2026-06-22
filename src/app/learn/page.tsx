import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";

import { ArticleCard } from "@/components/article-card";
import { CategoryGrid } from "@/components/category-grid";
import { LearningPathUnlock } from "@/components/learning-path-unlock";
import { PageHeader } from "@/components/page-header";
import { SectionHeading } from "@/components/section-heading";
import { categories } from "@/lib/categories";
import { getAllArticles } from "@/lib/content";

export const metadata: Metadata = {
  title: "从零学心理学",
  description: "从心理学研究方法到主要分支的系统学习路线。"
};

export const dynamic = "force-dynamic";

export default async function LearnPage() {
  const articles = await getAllArticles();

  return (
    <>
      <PageHeader
        description="把心理学当作一门科学来学习：先理解研究方法，再进入普通、发展、社会、人格、异常与健康心理学。"
        eyebrow="Learning Path"
        title="从零学心理学"
      />
      <section className="container py-12 md:py-16">
        <SectionHeading title="学习路线" description="建议按顺序建立基础，再根据兴趣进入专题。" />
        <div className="grid gap-4 md:grid-cols-2">
          {categories.slice(0, 6).map((category, index) => (
            <Link className="rounded-md border bg-card p-5 hover:border-primary/40" href={category.href} key={category.slug}>
              <p className="text-xs font-semibold text-primary">阶段 {index + 1}</p>
              <h2 className="mt-3 text-lg font-semibold">{category.title}</h2>
              <p className="mt-2 text-sm leading-7 text-muted-foreground">{category.description}</p>
              <span className="mt-4 inline-flex items-center text-sm text-primary">
                进入栏目
                <ArrowRight className="ml-1 h-4 w-4" />
              </span>
            </Link>
          ))}
        </div>
      </section>
      <section className="border-y bg-muted/30">
        <div className="container py-12 md:py-16">
          <SectionHeading
            title="小结考试与解锁"
            description="考试结果只保存在当前浏览器，不会向服务器提交数据。通过本小节后，下一小节会解锁。"
          />
          <LearningPathUnlock />
        </div>
      </section>
      <section className="border-y bg-muted/30">
        <div className="container py-12 md:py-16">
          <SectionHeading title="全部分类" description="这些栏目都已经接入 Markdown 文章系统。" />
          <CategoryGrid />
        </div>
      </section>
      <section className="container py-12 md:py-16">
        <SectionHeading title="推荐从这里开始" description="适合第一轮阅读的文章。" />
        {articles.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {articles.slice(0, 6).map((article) => (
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
