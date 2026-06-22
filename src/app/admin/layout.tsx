import type { ReactNode } from "react";

import { requireOwner } from "@/lib/rbac";

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const auth = await requireOwner();

  if (!auth.ok) {
    return (
      <main className="container py-16">
        <h1 className="text-2xl font-semibold">{auth.status}</h1>
        <p className="mt-3 text-muted-foreground">{auth.message}</p>
      </main>
    );
  }

  return <>{children}</>;
}
