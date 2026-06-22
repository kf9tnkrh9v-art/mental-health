import { ArticleCard } from "@/components/article-card";
import { PageHeader } from "@/components/page-header";
import { SectionHeading } from "@/components/section-heading";
import type { Category } from "@/lib/categories";
import { getArticlesByCategory } from "@/lib/content";

type CategoryPageProps = {
  category: Category;
};

export async function CategoryPage({ category }: CategoryPageProps) {
  const articles = await getArticlesByCategory(category.slug);

  return (
    <>
      <PageHeader
        description={category.description}
        eyebrow="Psychology Journey"
        title={category.title}
      />
      <section className="container py-10 md:py-14">
        <SectionHeading
          description="按时间顺序持续更新，适合作为系统学习的章节入口。"
          title="栏目文章"
        />
        {articles.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-2">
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
