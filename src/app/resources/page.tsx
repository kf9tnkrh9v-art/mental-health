import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink } from "lucide-react";

import { PageHeader } from "@/components/page-header";

export const metadata: Metadata = {
  title: "资源导航",
  description: "心理学学习、教材、数据库和课程资源导航。"
};

const resources = [
  ["APA Dictionary of Psychology", "https://dictionary.apa.org/", "术语查询"],
  ["OpenStax Psychology", "https://openstax.org/details/books/psychology-2e", "免费教材"],
  ["Noba Project", "https://nobaproject.com/", "开放心理学模块"],
  ["PubMed", "https://pubmed.ncbi.nlm.nih.gov/", "医学与心理健康文献"],
  ["Google Scholar", "https://scholar.google.com/", "学术检索"],
  ["PsyArXiv", "https://osf.io/preprints/psyarxiv", "心理学预印本"]
];

export default function ResourcesPage() {
  return (
    <>
      <PageHeader
        description="整理适合心理学初学者、教师和教育工作者使用的公开学习资源。"
        eyebrow="Resources"
        title="资源导航"
      />
      <section className="container py-12 md:py-16">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {resources.map(([title, href, description]) => (
            <Link
              className="rounded-md border bg-card p-5 hover:border-primary/40"
              href={href}
              key={href}
              rel="noreferrer"
              target="_blank"
            >
              <ExternalLink className="h-5 w-5 text-primary" />
              <h2 className="mt-4 font-semibold">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
