import type { Metadata } from "next";

import type { Article } from "@/lib/content";
import { siteConfig } from "@/lib/site";
import { absoluteUrl } from "@/lib/utils";

export function defaultMetadata(): Metadata {
  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      default: `${siteConfig.zhName} | ${siteConfig.name}`,
      template: `%s | ${siteConfig.name}`
    },
    description: siteConfig.description,
    keywords: siteConfig.keywords,
    authors: [{ name: siteConfig.author }],
    alternates: {
      canonical: "/",
      types: {
        "application/rss+xml": absoluteUrl("/rss.xml")
      }
    },
    openGraph: {
      type: "website",
      locale: "zh_CN",
      url: siteConfig.url,
      title: `${siteConfig.zhName} | ${siteConfig.name}`,
      description: siteConfig.description,
      siteName: siteConfig.name,
      images: [
        {
          url: absoluteUrl(siteConfig.ogImage),
          width: 1200,
          height: 630,
          alt: siteConfig.zhName
        }
      ]
    },
    twitter: {
      card: "summary_large_image",
      title: `${siteConfig.zhName} | ${siteConfig.name}`,
      description: siteConfig.description,
      images: [absoluteUrl(siteConfig.ogImage)]
    }
  };
}

export function articleMetadata(article: Article): Metadata {
  const url = absoluteUrl(`/articles/${article.slug}`);

  return {
    title: article.title,
    description: article.description,
    alternates: {
      canonical: url
    },
    openGraph: {
      type: "article",
      locale: "zh_CN",
      url,
      title: article.title,
      description: article.description,
      publishedTime: article.date,
      modifiedTime: article.updated || article.date,
      authors: [article.author],
      tags: article.tags,
      images: [
        {
          url: absoluteUrl(siteConfig.ogImage),
          width: 1200,
          height: 630,
          alt: article.title
        }
      ]
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.description,
      images: [absoluteUrl(siteConfig.ogImage)]
    }
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    alternateName: siteConfig.zhName,
    url: siteConfig.url,
    description: siteConfig.description,
    inLanguage: "zh-CN",
    potentialAction: {
      "@type": "SearchAction",
      target: `${siteConfig.url}/search?q={search_term_string}`,
      "query-input": "required name=search_term_string"
    }
  };
}

export function articleJsonLd(article: Article) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    author: {
      "@type": "Person",
      name: article.author
    },
    datePublished: article.date,
    dateModified: article.updated || article.date,
    mainEntityOfPage: absoluteUrl(`/articles/${article.slug}`),
    image: absoluteUrl(siteConfig.ogImage),
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl("/logo.svg")
      }
    }
  };
}
