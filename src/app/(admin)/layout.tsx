import { Suspense, type ReactNode } from "react";
import { AdminLayoutFrame } from "@/app/(admin)/_admin-frame";
import { ADMIN_CONSOLE_ROLES } from "@/lib/auth/permissions";
import { requireRole } from "@/lib/auth/session";

async function AdminAuthGuard({ children }: { children: ReactNode }) {
  await requireRole(ADMIN_CONSOLE_ROLES, "/admin");
  return <AdminLayoutFrame>{children}</AdminLayoutFrame>;
}

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-background text-sm text-muted-foreground">
          Verifying access...
        </div>
      }
    >
      <AdminAuthGuard>{children}</AdminAuthGuard>
    </Suspense>
  );
}
