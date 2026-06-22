import Link from "next/link";
import { ArrowRight, BarChart3, BookOpen, FlaskConical, Map, Newspaper, Star } from "lucide-react";

import { ArticleCard } from "@/components/article-card";
import { CategoryGrid } from "@/components/category-grid";
import { RevenuePreview } from "@/components/revenue-preview";
import { SectionHeading } from "@/components/section-heading";
import { buttonVariants } from "@/components/ui/button";
import { categories } from "@/lib/categories";
import { getAllArticles, getPopularArticles } from "@/lib/content";
import { cn } from "@/lib/utils";

const roadmap = [
  "心理学是什么：研究对象、方法与证据等级",
  "普通心理学：感知觉、学习、记忆、情绪与动机",
  "发展与社会心理学：人在时间和关系中的变化",
  "人格与异常心理学：个体差异、分类体系与伦理边界",
  "阅读经典教材、整理实验、形成可复用教学资源"
];

export const dynamic = "force-dynamic";

function EmptyArticles() {
  return (
    <div className="rounded-md border bg-card p-8 text-sm leading-7 text-muted-foreground">
      暂无文章。
    </div>
  );
}

export default async function HomePage() {
  const allArticles = await getAllArticles();
  const latestArticles = allArticles.slice(0, 6);
  const experimentArticles = allArticles.filter((article) => article.category === "experiments").slice(0, 3);
  const popularArticles = await getPopularArticles(5);
  const totalViews = 0;
  const stats = [
    { Icon: Newspaper, label: "文章数量", value: `${allArticles.length}` },
    { Icon: BookOpen, label: "栏目数量", value: `${categories.length}` },
    { Icon: FlaskConical, label: "经典实验文章", value: `${allArticles.filter((article) => article.category === "experiments").length}` },
    { Icon: BarChart3, label: "累计阅读", value: `${totalViews}` }
  ];

  return (
    <>
      <section className="border-b">
        <div className="container grid gap-10 py-16 md:grid-cols-[1.2fr_0.8fr] md:py-24">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Scientific Psychology Learning Platform
            </p>
            <h1 className="max-w-3xl text-4xl font-semibold tracking-tight md:text-6xl">从零学心理学</h1>
            <p className="mt-5 max-w-2xl text-lg leading-9 text-muted-foreground md:text-xl">
              用科学的方法理解自己与他人
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link className={buttonVariants({ size: "lg" })} href="/learn">
                开始学习
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
              <Link className={buttonVariants({ variant: "outline", size: "lg" })} href="/archive">
                阅读最新文章
              </Link>
            </div>
          </div>
          <div className="grid content-start gap-3 rounded-md border bg-muted/35 p-5">
            {[
              ["学习定位", "科学心理学，不做诊断，不替代医疗建议"],
              ["适合读者", "初学者、大学生、教师、教育工作者"],
              ["更新方向", "文章、经典实验、PPT、备课资源、读书笔记"]
            ].map(([label, value]) => (
              <div className="rounded-md bg-background p-4" key={label}>
                <p className="text-xs font-medium text-primary">{label}</p>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container py-12 md:py-16">
        <SectionHeading description="按真实创建时间排序，适合跟随学习进度连续阅读。" title="最新文章" />
        {latestArticles.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {latestArticles.map((article) => (
              <ArticleCard article={article} key={article.slug} />
            ))}
          </div>
        ) : (
          <EmptyArticles />
        )}
      </section>

      <section className="border-y bg-muted/30">
        <div className="container grid gap-10 py-12 md:grid-cols-[1fr_0.85fr] md:py-16">
          <div>
            <SectionHeading description="以学科框架组织内容，便于持续沉淀。" title="心理学分类导航" />
            <CategoryGrid />
          </div>
          <div>
            <SectionHeading description="从零开始的学习路线，会随着真实内容更新继续细化。" title="学习路线图" />
            <ol className="space-y-3">
              {roadmap.map((item, index) => (
                <li className="flex gap-3 rounded-md border bg-card p-4" key={item}>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-primary text-xs font-semibold text-primary-foreground">
                    {index + 1}
                  </span>
                  <span className="text-sm leading-7 text-muted-foreground">{item}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="container grid gap-10 py-12 md:grid-cols-[1fr_0.8fr] md:py-16">
        <div>
          <SectionHeading description="仅展示已经发布的真实文章。" title="经典实验推荐" />
          {experimentArticles.length > 0 ? (
            <div className="grid gap-4">
              {experimentArticles.map((article) => (
                <ArticleCard article={article} compact key={article.slug} />
              ))}
            </div>
          ) : (
            <EmptyArticles />
          )}
        </div>
        <div className="space-y-8">
          <div>
            <SectionHeading description="阅读量不会由访客写入，当前默认为 0。" title="热门文章" />
            {popularArticles.length > 0 ? (
              <div className="rounded-md border bg-card">
                {popularArticles.map((article, index) => (
                  <Link
                    className="flex items-start gap-3 border-b p-4 last:border-b-0 hover:bg-muted/50"
                    href={`/articles/${article.slug}`}
                    key={article.slug}
                  >
                    <span className="mt-1 text-sm font-semibold text-primary">{index + 1}</span>
                    <span>
                      <span className="block text-sm font-medium">{article.title}</span>
                      <span className="mt-1 block text-xs text-muted-foreground">{article.views} 次阅读</span>
                    </span>
                  </Link>
                ))}
              </div>
            ) : (
              <EmptyArticles />
            )}
          </div>
          <RevenuePreview />
        </div>
      </section>

      <section className="border-t bg-muted/30">
        <div className="container grid gap-4 py-10 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map(({ Icon, label, value }) => (
            <div className="rounded-md border bg-card p-5" key={label}>
              <Icon className="h-5 w-5 text-primary" />
              <p className="mt-4 text-sm text-muted-foreground">{label}</p>
              <p className="mt-1 text-2xl font-semibold">{value}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container py-12 md:py-16">
        <div className="grid gap-5 md:grid-cols-3">
          <Link className={cn("rounded-md border bg-card p-5 hover:border-primary/40")} href="/resources">
            <Map className="h-5 w-5 text-primary" />
            <h2 className="mt-4 font-semibold">资源导航</h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">整理教材、课程、数据库和学术资源入口。</p>
          </Link>
          <Link className="rounded-md border bg-card p-5 hover:border-primary/40" href="/reading-notes">
            <BookOpen className="h-5 w-5 text-primary" />
            <h2 className="mt-4 font-semibold">阅读推荐</h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">记录教材、专著与论文的阅读路径。</p>
          </Link>
          <Link className="rounded-md border bg-card p-5 hover:border-primary/40" href="/ai-assistant">
            <Star className="h-5 w-5 text-primary" />
            <h2 className="mt-4 font-semibold">AI学习助手</h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">预留未来 OpenAI API 接入能力。</p>
          </Link>
        </div>
      </section>
    </>
  );
}
