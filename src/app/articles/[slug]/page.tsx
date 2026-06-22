import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { ArticleCard } from "@/components/article-card";
import { getCategory } from "@/lib/categories";
import { articleMetadata, articleJsonLd } from "@/lib/seo";
import { getArticleBySlug, getRelatedArticles } from "@/lib/content";
import { markdownToHtml } from "@/lib/markdown";
import { formatDate } from "@/lib/utils";

type ArticlePageProps = {
  params: {
    slug: string;
  };
};

export const dynamic = "force-dynamic";
export const dynamicParams = true;

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const article = await getArticleBySlug(params.slug);
  if (!article) return {};
  return articleMetadata(article);
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const article = await getArticleBySlug(params.slug);
  if (!article) notFound();

  const html = markdownToHtml(article.body);
  const related = await getRelatedArticles(article);
  const categoryHref = getCategory(article.category)?.href || `/search?q=${article.categoryTitle}`;

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd(article)) }}
      />
      <header className="border-b bg-muted/30">
        <div className="container max-w-4xl py-12 md:py-16">
          <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            <Link className="font-medium text-primary hover:underline" href={categoryHref}>
              {article.categoryTitle}
            </Link>
            <span>{formatDate(article.date)}</span>
            <span>{article.readingTime}</span>
            <span>{article.views} 次阅读</span>
          </div>
          <h1 className="mt-5 text-3xl font-semibold leading-tight tracking-tight md:text-5xl">
            {article.title}
          </h1>
          <p className="mt-5 text-lg leading-9 text-muted-foreground">{article.description}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {article.tags.map((tag) => (
              <Link
                className="rounded-md bg-background px-2.5 py-1 text-xs text-muted-foreground hover:text-foreground"
                href={`/search?q=${encodeURIComponent(tag)}`}
                key={tag}
              >
                #{tag}
              </Link>
            ))}
          </div>
        </div>
      </header>
      <div className="container grid max-w-5xl gap-10 py-10 md:grid-cols-[minmax(0,1fr)_260px] md:py-14">
        <div>
          <div className="prose-psychology" dangerouslySetInnerHTML={{ __html: html }} />
        </div>
        <aside className="space-y-5">
          <div className="rounded-md border bg-card p-4">
            <h2 className="text-sm font-semibold">内容边界</h2>
            <p className="mt-2 text-xs leading-6 text-muted-foreground">
              本文仅用于心理学学习与科普，不构成诊断、治疗或医疗建议。
            </p>
          </div>
          <div className="rounded-md border bg-card p-4">
            <h2 className="text-sm font-semibold">相关文章</h2>
            <div className="mt-3 space-y-3">
              {related.map((item) => (
                <Link className="block text-sm leading-6 hover:text-primary" href={`/articles/${item.slug}`} key={item.slug}>
                  {item.title}
                </Link>
              ))}
              {related.length === 0 ? (
                <p className="text-sm leading-6 text-muted-foreground">暂无相关文章。</p>
              ) : null}
            </div>
          </div>
        </aside>
      </div>
      {related.length > 0 ? (
        <section className="border-t bg-muted/30">
          <div className="container py-10">
            <h2 className="mb-5 text-xl font-semibold">继续阅读</h2>
            <div className="grid gap-5 md:grid-cols-3">
              {related.map((item) => (
                <ArticleCard article={item} compact key={item.slug} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </article>
  );
}
