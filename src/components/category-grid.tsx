import Link from "next/link";
import { BookOpen, FlaskConical, GraduationCap, Library, NotebookTabs } from "lucide-react";

import { categories } from "@/lib/categories";

const icons = [BookOpen, GraduationCap, FlaskConical, NotebookTabs, Library];

export function CategoryGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {categories.map((category, index) => {
        const Icon = icons[index % icons.length];
        return (
          <Link
            className="group rounded-md border bg-card p-5 shadow-subtle transition-colors hover:border-primary/40"
            href={category.href}
            key={category.slug}
          >
            <Icon className="h-5 w-5 text-primary" />
            <h3 className="mt-4 text-base font-semibold group-hover:text-primary">{category.title}</h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{category.description}</p>
          </Link>
        );
      })}
    </div>
  );
}
