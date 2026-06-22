import { NextResponse } from "next/server";

import { prisma } from "@/lib/db";
import { ownerOnlyJson, requireOwner } from "@/lib/rbac";
import { articleInputSchema, sanitizePlainText } from "@/lib/security";

function sanitizeArticleInput(input: unknown) {
  const parsed = articleInputSchema.safeParse(input);
  if (!parsed.success) return parsed;

  return {
    success: true as const,
    data: {
      ...parsed.data,
      title: sanitizePlainText(parsed.data.title),
      description: sanitizePlainText(parsed.data.description),
      tags: parsed.data.tags.map(sanitizePlainText).filter(Boolean),
      body: parsed.data.body
    }
  };
}

export async function GET() {
  const auth = await requireOwner();
  const unauthorized = ownerOnlyJson(auth);
  if (unauthorized) return unauthorized;

  const articles = await prisma.article.findMany({
    orderBy: {
      createdAt: "desc"
    }
  });

  return NextResponse.json({ articles });
}

export async function POST(request: Request) {
  const auth = await requireOwner();
  const unauthorized = ownerOnlyJson(auth);
  if (unauthorized) return unauthorized;

  const json = await request.json().catch(() => null);
  const parsed = sanitizeArticleInput(json);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid article input" }, { status: 400 });
  }

  try {
    const article = await prisma.article.create({
      data: parsed.data
    });

    return NextResponse.json({ article }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Unable to create article" }, { status: 409 });
  }
}
