import { NextResponse } from "next/server";

import { getAllArticles } from "@/lib/content";
import { ownerOnlyJson, requireOwner } from "@/lib/rbac";

export async function GET() {
  const auth = await requireOwner();
  const unauthorized = ownerOnlyJson(auth);
  if (unauthorized) return unauthorized;

  const articles = await getAllArticles({ includeDrafts: true });

  return NextResponse.json({
    role: auth.role,
    articles: articles.length,
    views: 0,
    publicWriteEndpoints: 0
  });
}
