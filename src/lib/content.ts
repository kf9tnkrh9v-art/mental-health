import fs from "fs";
import path from "path";

import { getCategory } from "@/lib/categories";
import { prisma } from "@/lib/db";

export type Article = {
  id?: string;
  slug: string;
  title: string;
  description: string;
  date: string;
  updated?: string;
  category: string;
  categoryTitle: string;
  tags: string[];
  author: string;
  readingTime: string;
  views: number;
  body: string;
  published?: boolean;
};

const articlesDirectory = path.join(process.cwd(), "content", "articles");

function parseList(value = "") {
  return value
    .replace(/^\[/, "")
    .replace(/\]$/, "")
    .split(",")
    .map((item) => item.trim().replace(/^["']|["']$/g, ""))
    .filter(Boolean);
}

function parseFrontmatter(fileContent: string) {
  if (!fileContent.startsWith("---")) {
    return { data: {}, body: fileContent };
  }

  const [, frontmatter = "", ...bodyParts] = fileContent.split("---");
  const data: Record<string, string | boolean | string[]> = {};

  frontmatter
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .forEach((line) => {
      const index = line.indexOf(":");
      if (index === -1) return;
      const key = line.slice(0, index).trim();
      const rawValue = line.slice(index + 1).trim();
      const value = rawValue.replace(/^["']|["']$/g, "");

      if (rawValue.startsWith("[") && rawValue.endsWith("]")) {
        data[key] = parseList(rawValue);
      } else if (value === "true" || value === "false") {
        data[key] = value === "true";
      } else {
        data[key] = value;
      }
    });

  return {
    data,
    body: bodyParts.join("---").trim()
  };
}

function readingTimeFor(body: string) {
  return `${Math.max(1, Math.ceil(body.trim().length / 500))}分钟`;
}

function categoryTitleFor(category: string) {
  return getCategory(category)?.title || "心理学";
}

function toFileArticle(fileName: string): Article {
  const slug = fileName.replace(/\.md$/, "");
  const filePath = path.join(articlesDirectory, fileName);
  const stats = fs.statSync(filePath);
  const fileContent = fs.readFileSync(filePath, "utf8");
  const { data, body } = parseFrontmatter(fileContent);
  const category = String(data.category || "general");
  const createdAt = stats.birthtimeMs > 0 ? stats.birthtime : stats.ctime;
  const updatedAt = stats.mtimeMs > 0 ? stats.mtime : undefined;

  return {
    slug,
    title: String(data.title || slug),
    description: String(data.description || ""),
    date: createdAt.toISOString(),
    updated: updatedAt ? updatedAt.toISOString() : undefined,
    category,
    categoryTitle: categoryTitleFor(category),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : parseList(String(data.tags || "")),
    author: String(data.author || "Psychology Journey"),
    readingTime: readingTimeFor(body),
    views: 0,
    body,
    published: true
  };
}

function getFileArticles() {
  if (!fs.existsSync(articlesDirectory)) return [];

  return fs
    .readdirSync(articlesDirectory)
    .filter((fileName) => fileName.endsWith(".md"))
    .map(toFileArticle);
}

async function getDatabaseArticles(includeDrafts = false) {
  try {
    const articles = await prisma.article.findMany({
      where: includeDrafts ? undefined : { published: true },
      orderBy: {
        createdAt: "desc"
      }
    });

    return articles.map<Article>((article) => ({
      id: article.id,
      slug: article.slug,
      title: article.title,
      description: article.description,
      date: article.createdAt.toISOString(),
      updated: article.updatedAt.toISOString(),
      category: article.category,
      categoryTitle: categoryTitleFor(article.category),
      tags: article.tags,
      author: article.author,
      readingTime: readingTimeFor(article.body),
      views: 0,
      body: article.body,
      published: article.published
    }));
  } catch {
    return [];
  }
}

export async function getAllArticles(options?: { includeDrafts?: boolean }) {
  const articles = [
    ...getFileArticles(),
    ...(await getDatabaseArticles(Boolean(options?.includeDrafts)))
  ];

  return articles.sort((a, b) => Number(new Date(b.date)) - Number(new Date(a.date)));
}

export async function getArticleBySlug(slug: string) {
  const articles = await getAllArticles();
  return articles.find((article) => article.slug === slug);
}

export async function getArticlesByCategory(category: string) {
  const articles = await getAllArticles();
  return articles.filter((article) => article.category === category);
}

export async function getPopularArticles(limit = 5) {
  const articles = await getAllArticles();
  return articles
    .filter((article) => article.views > 0)
    .sort((a, b) => b.views - a.views)
    .slice(0, limit);
}

export async function getRelatedArticles(article: Article, limit = 3) {
  const articles = await getAllArticles();
  return articles
    .filter((candidate) => candidate.slug !== article.slug)
    .map((candidate) => {
      const sharedTags = candidate.tags.filter((tag) => article.tags.includes(tag)).length;
      const categoryScore = candidate.category === article.category ? 2 : 0;
      return { candidate, score: sharedTags + categoryScore };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((item) => item.candidate);
}

export async function searchArticles(query: string) {
  const normalized = query.trim().slice(0, 80).toLowerCase();
  if (!normalized) return [];

  const articles = await getAllArticles();
  return articles.filter((article) => {
    const haystack = [
      article.title,
      article.description,
      article.categoryTitle,
      article.tags.join(" "),
      article.body
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(normalized);
  });
}

export async function getAllTags() {
  const articles = await getAllArticles();
  return Array.from(new Set(articles.flatMap((article) => article.tags))).sort();
}
