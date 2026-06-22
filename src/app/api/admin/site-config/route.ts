import { NextResponse } from "next/server";

import { prisma } from "@/lib/db";
import { ownerOnlyJson, requireOwner } from "@/lib/rbac";
import { siteConfigInputSchema, stripDangerousHtml } from "@/lib/security";

export async function GET() {
  const auth = await requireOwner();
  const unauthorized = ownerOnlyJson(auth);
  if (unauthorized) return unauthorized;

  const settings = await prisma.siteSetting.findMany({
    orderBy: {
      key: "asc"
    }
  });

  return NextResponse.json({ settings });
}

export async function PATCH(request: Request) {
  const auth = await requireOwner();
  const unauthorized = ownerOnlyJson(auth);
  if (unauthorized) return unauthorized;

  const json = await request.json().catch(() => null);
  const parsed = siteConfigInputSchema.safeParse(json);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  }

  const setting = await prisma.siteSetting.upsert({
    where: {
      key: parsed.data.key
    },
    create: {
      key: parsed.data.key,
      value: stripDangerousHtml(parsed.data.value)
    },
    update: {
      value: stripDangerousHtml(parsed.data.value)
    }
  });

  return NextResponse.json({ setting });
}
