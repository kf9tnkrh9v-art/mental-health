import type { Metadata } from "next";

import { PageHeader } from "@/components/page-header";
import { requireOwner } from "@/lib/rbac";

export const metadata: Metadata = {
  title: "资源管理",
  description: "站长资源管理。"
};

export default async function AdminResourcesPage() {
  await requireOwner();

  return (
    <>
      <PageHeader
        description="上传资源权限仅属于 ROLE_OWNER。当前未开放访客上传入口。"
        eyebrow="Admin"
        title="资源管理"
      />
      <section className="container py-12 md:py-16">
        <div className="rounded-md border bg-card p-8 text-sm leading-7 text-muted-foreground">
          资源上传功能已纳入站长权限模型，未对访客开放。
        </div>
      </section>
    </>
  );
}
