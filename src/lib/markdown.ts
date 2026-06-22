import { marked } from "marked";

import { stripDangerousHtml } from "@/lib/security";

marked.use({
  gfm: true,
  breaks: false
});

function escapeRawHtml(markdown: string) {
  return markdown.replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export function markdownToHtml(markdown: string) {
  const html = marked.parse(escapeRawHtml(markdown), { async: false }) as string;
  return stripDangerousHtml(html);
}
