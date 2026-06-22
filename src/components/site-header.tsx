"use client";

import Link from "next/link";
import { Menu, Search, X } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { mainNavigation, siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
      <div className="container flex h-16 items-center justify-between gap-4">
        <Link className="flex items-center gap-3" href="/" onClick={() => setOpen(false)}>
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-primary text-sm font-bold text-primary-foreground">
            Ψ
          </span>
          <span className="min-w-0">
            <span className="block text-sm font-semibold leading-tight">{siteConfig.name}</span>
            <span className="block text-xs text-muted-foreground">{siteConfig.zhName}</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {mainNavigation.map((item) => (
            <Link
              className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              href={item.href}
              key={item.href}
            >
              {item.title}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <Link
            className="hidden h-9 w-9 items-center justify-center rounded-md hover:bg-muted sm:inline-flex"
            href="/search"
            title="搜索"
          >
              <Search className="h-4 w-4" />
          </Link>
          <ThemeToggle />
          <Button
            aria-label="打开导航"
            className="h-9 w-9 px-0 lg:hidden"
            onClick={() => setOpen((value) => !value)}
            type="button"
            variant="ghost"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </Button>
        </div>
      </div>
      <div className={cn("border-t lg:hidden", open ? "block" : "hidden")}>
        <nav className="container grid gap-1 py-3">
          {mainNavigation.map((item) => (
            <Link
              className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
              href={item.href}
              key={item.href}
              onClick={() => setOpen(false)}
            >
              {item.title}
            </Link>
          ))}
          <Link
            className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
            href="/search"
            onClick={() => setOpen(false)}
          >
            搜索
          </Link>
        </nav>
      </div>
    </header>
  );
}
