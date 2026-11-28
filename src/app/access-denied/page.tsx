import type { Metadata } from "next";
import Link from "next/link";
import { ShieldAlert } from "lucide-react";

export const metadata: Metadata = {
  title: "Access Denied",
  description: "You do not have permission to access this resource.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AccessDeniedPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background px-4 py-12 text-center text-foreground">
      <section className="w-full max-w-md rounded-2xl border border-border bg-card p-8 shadow-sm">
        <div className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-destructive/10 text-destructive">
          <ShieldAlert className="size-6" aria-hidden="true" />
        </div>
        <p className="mt-4 text-xs font-semibold tracking-widest text-destructive uppercase">
          403 · Access Denied
        </p>
        <h1 className="mt-2 text-2xl font-bold tracking-tight text-card-foreground">
          You are not authorized to view this page
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Your current account role does not have permission to access the
          requested route.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/home"
            className="inline-flex min-h-11 items-center justify-center rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            Go to Home
          </Link>
          <Link
            href="/user/dashboard"
            className="inline-flex min-h-11 items-center justify-center rounded-xl border border-border bg-background px-5 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
          >
            My Dashboard
          </Link>
        </div>
      </section>
    </main>
  );
}
