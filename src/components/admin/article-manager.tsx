"use client";

import { useMemo, useState } from "react";
import type { FormEvent } from "react";
import { Check, Pencil, Plus, Save, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { categories } from "@/lib/categories";
import type { Article } from "@/lib/content";

type ArticleFormState = {
  id?: string;
  title: string;
  slug: string;
  description: string;
  category: string;
  tags: string;
  body: string;
  published: boolean;
};

const emptyArticle: ArticleFormState = {
  title: "",
  slug: "",
  description: "",
  category: "general",
  tags: "",
  body: "",
  published: true
};

function toSlug(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

function fromArticle(article: Article): ArticleFormState {
  return {
    id: article.id,
    title: article.title,
    slug: article.slug,
    description: article.description,
    category: article.category,
    tags: article.tags.join(", "),
    body: article.body,
    published: Boolean(article.published)
  };
}

export function ArticleManager({ initialArticles }: { initialArticles: Article[] }) {
  const [articles, setArticles] = useState(initialArticles);
  const [form, setForm] = useState<ArticleFormState>(emptyArticle);
  const [status, setStatus] = useState("");

  const isEditing = Boolean(form.id);
  const selectedArticle = useMemo(() => articles.find((article) => article.id === form.id), [articles, form.id]);

  function update<K extends keyof ArticleFormState>(key: K, value: ArticleFormState[K]) {
    setForm((current) => ({
      ...current,
      [key]: value
    }));
  }

  function updateTitle(title: string) {
    setForm((current) => ({
      ...current,
      title,
      slug: current.id ? current.slug : toSlug(title)
    }));
  }

  async function refresh() {
    const response = await fetch("/api/admin/articles");
    if (!response.ok) return;
    const data = await response.json();
    setArticles(data.articles.map((article: any) => ({
      id: article.id,
      slug: article.slug,
      title: article.title,
      description: article.description,
      date: article.createdAt,
      updated: article.updatedAt,
      category: article.category,
      categoryTitle: categories.find((category) => category.slug === article.category)?.title || "心理学",
      tags: article.tags || [],
      author: article.author,
      readingTime: "1分钟",
      views: 0,
      body: article.body,
      published: article.published
    })));
  }

  async function saveArticle(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("保存中...");

    const payload = {
      title: form.title,
      slug: form.slug,
      description: form.description,
      category: form.category,
      tags: form.tags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
      body: form.body,
      published: form.published
    };

    const response = await fetch(form.id ? `/api/admin/articles/${form.id}` : "/api/admin/articles", {
      method: form.id ? "PUT" : "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      setStatus("保存失败，请检查 slug 是否重复，或字段是否完整。");
      return;
    }

    setStatus("已保存。");
    setForm(emptyArticle);
    await refresh();
  }

  async function deleteArticle() {
    if (!form.id) return;
    const confirmed = window.confirm("确定删除这篇文章吗？这个操作不可恢复。");
    if (!confirmed) return;

    setStatus("删除中...");
    const response = await fetch(`/api/admin/articles/${form.id}`, {
      method: "DELETE"
    });

    if (!response.ok) {
      setStatus("删除失败。");
      return;
    }

    setStatus("已删除。");
    setForm(emptyArticle);
    await refresh();
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[320px_minmax(0,1fr)]">
      <aside className="rounded-md border bg-card">
        <div className="flex items-center justify-between border-b p-4">
          <h2 className="font-semibold">文章列表</h2>
          <Button className="h-8 px-2" onClick={() => setForm(emptyArticle)} type="button" variant="outline">
            <Plus className="h-4 w-4" />
          </Button>
        </div>
        <div className="max-h-[680px] overflow-auto">
          {articles.length > 0 ? (
            articles.map((article) => (
              <button
                className="flex w-full items-start gap-3 border-b p-4 text-left last:border-b-0 hover:bg-muted/50"
                key={article.slug}
                onClick={() => setForm(fromArticle(article))}
                type="button"
              >
                <Pencil className="mt-1 h-4 w-4 shrink-0 text-primary" />
                <span>
                  <span className="block text-sm font-medium">{article.title}</span>
                  <span className="mt-1 block text-xs text-muted-foreground">
                    {article.slug} · {article.published ? "已发布" : "草稿"}
                  </span>
                </span>
              </button>
            ))
          ) : (
            <p className="p-5 text-sm text-muted-foreground">暂无文章。</p>
          )}
        </div>
      </aside>

      <form className="rounded-md border bg-card p-5" onSubmit={saveArticle}>
        <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-4">
          <div>
            <h2 className="text-lg font-semibold">{isEditing ? "编辑文章" : "新建文章"}</h2>
            {selectedArticle ? (
              <p className="mt-1 text-xs text-muted-foreground">正在编辑：{selectedArticle.slug}</p>
            ) : null}
          </div>
          <div className="flex gap-2">
            {isEditing ? (
              <Button onClick={deleteArticle} type="button" variant="outline">
                <Trash2 className="mr-2 h-4 w-4" />
                删除
              </Button>
            ) : null}
            <Button type="submit">
              <Save className="mr-2 h-4 w-4" />
              保存
            </Button>
          </div>
        </div>

        <div className="mt-5 grid gap-4">
          <label className="grid gap-2 text-sm font-medium">
            标题
            <Input value={form.title} onChange={(event) => updateTitle(event.target.value)} required />
          </label>
          <label className="grid gap-2 text-sm font-medium">
            URL Slug
            <Input
              pattern="[a-z0-9]+(-[a-z0-9]+)*"
              value={form.slug}
              onChange={(event) => update("slug", toSlug(event.target.value))}
              required
            />
          </label>
          <label className="grid gap-2 text-sm font-medium">
            摘要
            <Textarea value={form.description} onChange={(event) => update("description", event.target.value)} required />
          </label>
          <div className="grid gap-4 md:grid-cols-2">
            <label className="grid gap-2 text-sm font-medium">
              分类
              <select
                className="h-10 rounded-md border bg-background px-3 text-sm"
                value={form.category}
                onChange={(event) => update("category", event.target.value)}
              >
                {categories.map((category) => (
                  <option key={category.slug} value={category.slug}>
                    {category.title}
                  </option>
                ))}
              </select>
            </label>
            <label className="grid gap-2 text-sm font-medium">
              标签，用英文逗号分隔
              <Input value={form.tags} onChange={(event) => update("tags", event.target.value)} />
            </label>
          </div>
          <label className="grid gap-2 text-sm font-medium">
            正文 Markdown
            <Textarea
              className="min-h-[360px] font-mono"
              value={form.body}
              onChange={(event) => update("body", event.target.value)}
              required
            />
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input
              checked={form.published}
              className="h-4 w-4"
              onChange={(event) => update("published", event.target.checked)}
              type="checkbox"
            />
            发布文章
          </label>
          {status ? (
            <p className="inline-flex items-center gap-2 text-sm text-muted-foreground">
              <Check className="h-4 w-4 text-primary" />
              {status}
            </p>
          ) : null}
        </div>
      </form>
    </div>
  );
}
