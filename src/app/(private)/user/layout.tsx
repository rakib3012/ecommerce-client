import { Suspense, type ReactNode } from "react";
import { UserShell } from "@/components/user/user-shell";
import { requireAuth } from "@/lib/auth/guards";

async function UserAuthGuard({ children }: { children: ReactNode }) {
  await requireAuth("/user/dashboard");
  return <UserShell>{children}</UserShell>;
}

export default function UserLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-background text-sm text-muted-foreground">
          Verifying access...
        </div>
      }
    >
      <UserAuthGuard>{children}</UserAuthGuard>
    </Suspense>
  );
}
