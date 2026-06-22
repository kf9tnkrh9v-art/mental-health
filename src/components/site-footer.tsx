import Link from "next/link";

import { footerNavigation, siteConfig } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="container grid gap-10 py-12 md:grid-cols-[1.2fr_2fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-md bg-primary font-bold text-primary-foreground">
              Ψ
            </span>
            <div>
              <p className="text-sm font-semibold">{siteConfig.name}</p>
              <p className="text-xs text-muted-foreground">{siteConfig.zhName}</p>
            </div>
          </div>
          <p className="mt-4 max-w-md text-sm leading-7 text-muted-foreground">
            {siteConfig.description}
          </p>
        </div>
        <div className="grid gap-8 sm:grid-cols-3">
          {footerNavigation.map((section) => (
            <div key={section.title}>
              <h2 className="text-sm font-semibold">{section.title}</h2>
              <ul className="mt-3 space-y-2">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link className="text-sm text-muted-foreground hover:text-foreground" href={link.href}>
                      {link.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t">
        <div className="container flex flex-col gap-2 py-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <p>Scientific psychology learning platform.</p>
        </div>
      </div>
    </footer>
  );
}
