import type { Metadata } from "next";
import Link from "next/link";

import { PageHeader } from "@/components/page-header";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "联系我们",
  description: "联系 Psychology Journey。"
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        description="欢迎交流心理学学习、教学资源、课件整理和内容合作。"
        eyebrow="Contact"
        title="联系我们"
      />
      <section className="container py-12 md:py-16">
        <div className="max-w-2xl rounded-md border bg-card p-6">
          {siteConfig.email ? (
            <>
              <h2 className="text-xl font-semibold">联系邮箱</h2>
              <p className="mt-4 text-muted-foreground">
                <Link className="text-primary underline-offset-4 hover:underline" href={`mailto:${siteConfig.email}`}>
                  {siteConfig.email}
                </Link>
              </p>
            </>
          ) : (
            <p className="text-muted-foreground">本站暂不提供公开联系渠道。</p>
          )}
          <p className="mt-5 text-sm leading-7 text-muted-foreground">
            如果你正在经历明显痛苦、危机或可能伤害自己或他人的情况，请优先联系当地紧急服务或合格医疗专业人士。本站不是危机干预渠道。
          </p>
        </div>
      </section>
    </>
  );
}
