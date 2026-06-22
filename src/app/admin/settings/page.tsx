import type { Metadata } from "next";

import { PageHeader } from "@/components/page-header";
import { requireOwner } from "@/lib/rbac";

export const metadata: Metadata = {
  title: "网站配置",
  description: "站长网站配置管理。"
};

export default async function AdminSettingsPage() {
  await requireOwner();

  return (
    <>
      <PageHeader
        description="网站配置 API 使用 ROLE_OWNER 校验、输入验证、Prisma 参数化查询和 CSRF 防护。"
        eyebrow="Admin"
        title="网站配置"
      />
      <section className="container py-12 md:py-16">
        <div className="rounded-md border bg-card p-8 text-sm leading-7 text-muted-foreground">
          配置接口：GET/PATCH /api/admin/site-config。请仅在站长后台或受信任管理工具中调用。
        </div>
      </section>
    </>
  );
}
