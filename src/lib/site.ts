export const siteConfig = {
  name: "Psychology Journey",
  zhName: "从零学心理学",
  description: "用科学的方法理解自己与他人。记录系统学习心理学的过程，分享科学心理学知识与教学资源。",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://psychology-journey.vercel.app",
  author: "Psychology Journey",
  email: process.env.CONTACT_EMAIL || "",
  ogImage: "/og/default.svg",
  keywords: [
    "心理学",
    "普通心理学",
    "发展心理学",
    "社会心理学",
    "人格心理学",
    "异常心理学",
    "心理健康",
    "心理学实验",
    "心理学读书笔记",
    "教学资源"
  ],
  disclaimer:
    "本站仅用于科学心理学学习与科普，不提供心理诊断、医疗建议、心理治疗，也不宣称心理咨询资质。"
};

export const mainNavigation = [
  { title: "首页", href: "/" },
  { title: "关于我", href: "/about" },
  { title: "从零学心理学", href: "/learn" },
  { title: "经典实验", href: "/experiments" },
  { title: "课程PPT", href: "/course-ppt" },
  { title: "教学资源", href: "/teaching-resources" },
  { title: "文章归档", href: "/archive" },
  { title: "资源导航", href: "/resources" }
];

export const footerNavigation = [
  {
    title: "学习栏目",
    links: [
      { title: "普通心理学", href: "/general-psychology" },
      { title: "发展心理学", href: "/developmental-psychology" },
      { title: "社会心理学", href: "/social-psychology" },
      { title: "人格心理学", href: "/personality-psychology" },
      { title: "异常心理学", href: "/abnormal-psychology" }
    ]
  },
  {
    title: "资源",
    links: [
      { title: "心理健康", href: "/mental-health" },
      { title: "阅读笔记", href: "/reading-notes" },
      { title: "课程PPT", href: "/course-ppt" },
      { title: "教师备课资源", href: "/teaching-resources" },
      { title: "AI学习助手", href: "/ai-assistant" }
    ]
  },
  {
    title: "站点",
    links: [
      { title: "搜索", href: "/search" },
      { title: "RSS", href: "/rss.xml" },
      { title: "联系我们", href: "/contact" }
    ]
  }
];
