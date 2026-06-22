export type Category = {
  slug: string;
  title: string;
  description: string;
  href: string;
  accent: string;
};

export const categories: Category[] = [
  {
    slug: "general",
    title: "普通心理学",
    description: "感知觉、学习、记忆、动机、情绪与认知等心理学基础。",
    href: "/general-psychology",
    accent: "blue"
  },
  {
    slug: "developmental",
    title: "发展心理学",
    description: "从儿童到老年的心理发展、依恋、认知与社会化。",
    href: "/developmental-psychology",
    accent: "green"
  },
  {
    slug: "social",
    title: "社会心理学",
    description: "态度、从众、偏见、人际关系与群体影响。",
    href: "/social-psychology",
    accent: "violet"
  },
  {
    slug: "personality",
    title: "人格心理学",
    description: "人格理论、特质模型、自我与个体差异。",
    href: "/personality-psychology",
    accent: "amber"
  },
  {
    slug: "abnormal",
    title: "异常心理学",
    description: "以科学和伦理边界理解心理障碍分类与研究方法。",
    href: "/abnormal-psychology",
    accent: "rose"
  },
  {
    slug: "mental-health",
    title: "心理健康",
    description: "压力、睡眠、情绪调节和日常心理健康教育。",
    href: "/mental-health",
    accent: "cyan"
  },
  {
    slug: "experiments",
    title: "经典实验",
    description: "心理学史中的关键实验、方法、争议与启发。",
    href: "/experiments",
    accent: "indigo"
  },
  {
    slug: "reading",
    title: "阅读笔记",
    description: "教材、专著、论文和通识读物的结构化笔记。",
    href: "/reading-notes",
    accent: "slate"
  },
  {
    slug: "ppt",
    title: "课程PPT",
    description: "心理学课程讲义、课件结构和展示模板。",
    href: "/course-ppt",
    accent: "sky"
  },
  {
    slug: "teaching",
    title: "教学资源",
    description: "教师备课、课堂活动、案例讨论和学习任务设计。",
    href: "/teaching-resources",
    accent: "emerald"
  }
];

export function getCategory(slug: string) {
  return categories.find((category) => category.slug === slug);
}
