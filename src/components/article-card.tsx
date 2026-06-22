import Link from "next/link";
import { ArrowUpRight, Eye } from "lucide-react";

import { getCategory } from "@/lib/categories";
import type { Article } from "@/lib/content";
import { formatDate } from "@/lib/utils";

type ArticleCardProps = {
  article: Article;
  compact?: boolean;
};

export function ArticleCard({ article, compact = false }: ArticleCardProps) {
  const categoryHref = getCategory(article.category)?.href || `/search?q=${article.category}`;

  return (
    <article className="group rounded-md border bg-card p-5 shadow-subtle transition-colors hover:border-primary/40">
      <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
        <Link className="font-medium text-primary hover:underline" href={categoryHref}>
          {article.categoryTitle}
        </Link>
        <span>{formatDate(article.date)}</span>
        <span>{article.readingTime}</span>
      </div>
      <h2 className={compact ? "mt-3 text-base font-semibold leading-7" : "mt-3 text-xl font-semibold leading-8"}>
        <Link className="inline-flex items-start gap-1 hover:text-primary" href={`/articles/${article.slug}`}>
          {article.title}
          <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 opacity-0 transition-opacity group-hover:opacity-100" />
        </Link>
      </h2>
      <p className={compact ? "mt-2 line-clamp-2 text-sm leading-6 text-muted-foreground" : "mt-3 line-clamp-3 text-sm leading-7 text-muted-foreground"}>
        {article.description}
      </p>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {article.tags.slice(0, 3).map((tag) => (
            <Link
              className="rounded-md bg-muted px-2 py-1 text-xs text-muted-foreground hover:text-foreground"
              href={`/search?q=${encodeURIComponent(tag)}`}
              key={tag}
            >
              #{tag}
            </Link>
          ))}
        </div>
        <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
          <Eye className="h-3.5 w-3.5" />
          {article.views}
        </span>
      </div>
    </article>
  );
}
