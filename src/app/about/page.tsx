import type { Metadata } from "next";

import { PageHeader } from "@/components/page-header";
import { RevenuePreview } from "@/components/revenue-preview";

export const metadata: Metadata = {
  title: "关于我",
  description: "了解 Psychology Journey 的创建背景、学习定位和内容边界。"
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        description="我是金融学背景，目前从事教育工作，正在系统学习心理学。本网站用于记录学习过程与分享科学心理学知识。"
        eyebrow="About"
        title="关于我"
      />
      <section className="container grid gap-8 py-12 md:grid-cols-[1fr_0.8fr] md:py-16">
        <div className="space-y-6">
          <div className="rounded-md border bg-card p-6">
            <h2 className="text-xl font-semibold">为什么建立这个网站</h2>
            <p className="mt-4 leading-8 text-muted-foreground">
              Psychology Journey 是一个从零开始学习心理学的长期项目。我希望用稳定、清晰、可追溯的方式，把学习过程整理成文章、笔记、课件和教学资源，帮助自己形成系统理解，也让其他初学者更容易进入科学心理学。
            </p>
          </div>
          <div className="rounded-md border bg-card p-6">
            <h2 className="text-xl font-semibold">内容边界</h2>
            <p className="mt-4 leading-8 text-muted-foreground">
              本站只做学习记录、知识科普和教学资料整理，不提供心理诊断，不提供医疗建议，不提供心理治疗，也不宣称心理咨询资质。涉及心理健康主题时，会尽量区分科普、研究、教育和专业医疗服务之间的边界。
            </p>
          </div>
          <div className="rounded-md border bg-card p-6">
            <h2 className="text-xl font-semibold">未来方向</h2>
            <p className="mt-4 leading-8 text-muted-foreground">
              第一阶段建立个人品牌与内容平台；第二阶段持续积累心理学学习内容；第三阶段在不破坏专业边界的前提下，探索会员、课程、PPT、教学资源和打赏等收入方式。
            </p>
          </div>
        </div>
        <aside className="space-y-6">
          <div className="rounded-md border bg-muted/30 p-6">
            <h2 className="text-base font-semibold">站点定位</h2>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-muted-foreground">
              <li>科学心理学学习平台</li>
              <li>个人学习过程记录</li>
              <li>心理学科普与教学资源整理</li>
              <li>面向初学者、学生、教师和教育工作者</li>
            </ul>
          </div>
          <RevenuePreview />
        </aside>
      </section>
    </>
  );
}
