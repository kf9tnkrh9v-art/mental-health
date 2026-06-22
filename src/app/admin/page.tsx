import type { Metadata } from "next";
import Link from "next/link";
import { BarChart3, FileText, Settings, ShieldCheck, Upload } from "lucide-react";

import { PageHeader } from "@/components/page-header";
import { getAllArticles } from "@/lib/content";
import { requireOwner } from "@/lib/rbac";

export const metadata: Metadata = {
  title: "后台",
  description: "站长后台，仅 ROLE_OWNER 可访问。"
};

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  await requireOwner();
  const articles = await getAllArticles({ includeDrafts: true });

  const cards = [
    { icon: FileText, title: "创建文章", description: "站长可创建、编辑和删除文章。", href: "/admin/articles" },
    { icon: Upload, title: "上传资源", description: "站长可上传教学资源和 PPT。", href: "/admin/resources" },
    { icon: Settings, title: "网站配置", description: "站长可管理站点配置。", href: "/admin/settings" },
    { icon: BarChart3, title: "统计", description: "站长可查看网站统计。", href: "/admin/stats" }
  ];

  return (
    <>
      <PageHeader
        description="这是站长后台入口。所有后台页面和管理 API 都要求 ROLE_OWNER。"
        eyebrow="Owner Admin"
        title="后台"
      />
      <section className="container py-12 md:py-16">
        <div className="mb-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-md border bg-card p-5">
            <ShieldCheck className="h-5 w-5 text-primary" />
            <p className="mt-4 text-sm text-muted-foreground">当前角色</p>
            <p className="mt-1 text-xl font-semibold">ROLE_OWNER</p>
          </div>
          <div className="rounded-md border bg-card p-5">
            <FileText className="h-5 w-5 text-primary" />
            <p className="mt-4 text-sm text-muted-foreground">真实文章数量</p>
            <p className="mt-1 text-xl font-semibold">{articles.length}</p>
          </div>
          <div className="rounded-md border bg-card p-5">
            <BarChart3 className="h-5 w-5 text-primary" />
            <p className="mt-4 text-sm text-muted-foreground">公开写入入口</p>
            <p className="mt-1 text-xl font-semibold">0</p>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {cards.map((card) => (
            <Link className="rounded-md border bg-card p-5 hover:border-primary/40" href={card.href} key={card.href}>
              <card.icon className="h-5 w-5 text-primary" />
              <h2 className="mt-4 text-lg font-semibold">{card.title}</h2>
              <p className="mt-2 text-sm leading-7 text-muted-foreground">{card.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
