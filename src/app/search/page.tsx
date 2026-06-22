import type { Metadata } from "next";

import { ArticleCard } from "@/components/article-card";
import { PageHeader } from "@/components/page-header";
import { SearchForm } from "@/components/search-form";
import { getAllTags, searchArticles } from "@/lib/content";

export const metadata: Metadata = {
  title: "搜索",
  description: "搜索 Psychology Journey 的文章标题、标签和正文内容。"
};

export const dynamic = "force-dynamic";

export default async function SearchPage({ searchParams }: { searchParams: { q?: string } }) {
  const query = (searchParams.q || "").trim().slice(0, 80);
  const results = await searchArticles(query);
  const tags = await getAllTags();

  return (
    <>
      <PageHeader
        description="支持搜索文章标题、标签和正文内容。"
        eyebrow="Search"
        title="全站搜索"
      />
      <section className="container py-10 md:py-14">
        <SearchForm query={query} />
        <div className="mt-5 flex flex-wrap gap-2">
          {tags.slice(0, 18).map((tag) => (
            <a
              className="rounded-md bg-muted px-2.5 py-1 text-xs text-muted-foreground hover:text-foreground"
              href={`/search?q=${encodeURIComponent(tag)}`}
              key={tag}
            >
              #{tag}
            </a>
          ))}
        </div>
        <div className="mt-10">
          <h2 className="text-xl font-semibold">
            {query ? `“${query}” 的搜索结果` : "请输入关键词"}
          </h2>
          {query ? (
            <p className="mt-2 text-sm text-muted-foreground">找到 {results.length} 篇相关文章。</p>
          ) : null}
          {query && results.length > 0 ? (
            <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {results.map((article) => (
                <ArticleCard article={article} key={article.slug} />
              ))}
            </div>
          ) : query ? (
            <div className="mt-6 rounded-md border bg-card p-8 text-sm leading-7 text-muted-foreground">
              暂无文章。
            </div>
          ) : null}
        </div>
      </section>
    </>
  );
}
