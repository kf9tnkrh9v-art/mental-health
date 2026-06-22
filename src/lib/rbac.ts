import { getServerSession } from "next-auth";
import type { Session } from "next-auth";

import { authOptions } from "@/lib/auth";
import { ROLE_OWNER, ROLE_VISITOR, type Role } from "@/lib/roles";

type OwnerResult =
  | { ok: true; session: Session; role: typeof ROLE_OWNER }
  | { ok: false; status: 401 | 403; role: typeof ROLE_VISITOR; message: string };

export async function getCurrentRole(): Promise<Role> {
  const session = await getServerSession(authOptions);
  return session?.user?.role === ROLE_OWNER ? ROLE_OWNER : ROLE_VISITOR;
}

export async function requireOwner(): Promise<OwnerResult> {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    return {
      ok: false,
      status: 401,
      role: ROLE_VISITOR,
      message: "Unauthorized"
    };
  }

  if (session.user.role !== ROLE_OWNER) {
    return {
      ok: false,
      status: 403,
      role: ROLE_VISITOR,
      message: "Forbidden"
    };
  }

  return {
    ok: true,
    session,
    role: ROLE_OWNER
  };
}

export function ownerOnlyJson(result: OwnerResult) {
  if (result.ok) return null;
  return Response.json({ error: result.message }, { status: result.status });
}
