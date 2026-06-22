import { NextResponse } from "next/server";

import { prisma } from "@/lib/db";
import { ownerOnlyJson, requireOwner } from "@/lib/rbac";
import { articleInputSchema, sanitizePlainText } from "@/lib/security";

type RouteParams = {
  params: {
    id: string;
  };
};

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

async function updateArticle(request: Request, { params }: RouteParams) {
  const auth = await requireOwner();
  const unauthorized = ownerOnlyJson(auth);
  if (unauthorized) return unauthorized;

  const json = await request.json().catch(() => null);
  const parsed = sanitizeArticleInput(json);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid article input" }, { status: 400 });
  }

  try {
    const article = await prisma.article.update({
      where: {
        id: params.id
      },
      data: parsed.data
    });

    return NextResponse.json({ article });
  } catch {
    return NextResponse.json({ error: "Unable to update article" }, { status: 404 });
  }
}

export async function PUT(request: Request, context: RouteParams) {
  return updateArticle(request, context);
}

export async function PATCH(request: Request, context: RouteParams) {
  return updateArticle(request, context);
}

export async function DELETE(_request: Request, { params }: RouteParams) {
  const auth = await requireOwner();
  const unauthorized = ownerOnlyJson(auth);
  if (unauthorized) return unauthorized;

  try {
    await prisma.article.delete({
      where: {
        id: params.id
      }
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Unable to delete article" }, { status: 404 });
  }
}
