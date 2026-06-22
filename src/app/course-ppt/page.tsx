import type { Metadata } from "next";

import { CategoryPage } from "@/components/category-page";
import { categories } from "@/lib/categories";

const category = categories.find((item) => item.slug === "ppt")!;

export const metadata: Metadata = {
  title: category.title,
  description: category.description
};

export const dynamic = "force-dynamic";

export default function CoursePptPage() {
  return <CategoryPage category={category} />;
}
