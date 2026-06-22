import { z } from "zod";

const categories = [
  "general",
  "developmental",
  "social",
  "personality",
  "abnormal",
  "mental-health",
  "experiments",
  "reading",
  "ppt",
  "teaching"
] as const;

export const articleInputSchema = z.object({
  title: z.string().trim().min(1).max(160),
  slug: z
    .string()
    .trim()
    .min(1)
    .max(160)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  description: z.string().trim().min(1).max(500),
  category: z.enum(categories),
  tags: z.array(z.string().trim().min(1).max(40)).max(12).default([]),
  body: z.string().trim().min(1).max(100_000),
  published: z.boolean().default(true)
});

export const siteConfigInputSchema = z.object({
  key: z
    .string()
    .trim()
    .min(1)
    .max(80)
    .regex(/^[a-zA-Z0-9_.-]+$/),
  value: z.string().trim().max(5000)
});

export function stripDangerousHtml(value: string) {
  return value
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?>[\s\S]*?<\/style>/gi, "")
    .replace(/\son\w+=(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/\s(href|src)=("|\')\s*javascript:[\s\S]*?\2/gi, ' $1="#"')
    .replace(/\s(href|src)=("|\')\s*data:(?!image\/(?:png|jpeg|gif|webp|svg\+xml);)/gi, ' $1="#"');
}

export function sanitizePlainText(value: string) {
  return stripDangerousHtml(value).replace(/[<>]/g, "").trim();
}
