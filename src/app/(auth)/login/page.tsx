import { Suspense } from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { LoginForm } from "@/components/auth/login-form";
import {
  getDefaultDashboardPath,
  isRouteAllowedForRole,
  sanitizeReturnTo,
} from "@/lib/auth/permissions";
import { getCurrentUser } from "@/lib/auth/session";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Sign in to your Atelier Dhaka account.",
  robots: {
    index: false,
    follow: false,
  },
};

interface LoginPageProps {
  searchParams: Promise<{ registered?: string; returnTo?: string }>;
}

async function LoginContent({ searchParams }: LoginPageProps) {
  const resolvedSearchParams = await searchParams;
  const justRegistered = resolvedSearchParams.registered === "1";
  const safeReturnTo = sanitizeReturnTo(resolvedSearchParams.returnTo);

  const currentUser = await getCurrentUser();
  if (currentUser) {
    if (safeReturnTo) {
      if (isRouteAllowedForRole(safeReturnTo, currentUser.role)) {
        redirect(safeReturnTo);
      }
      redirect("/access-denied");
    }
    redirect(getDefaultDashboardPath(currentUser.role));
  }

  return (
    <LoginForm
      justRegistered={justRegistered}
      returnTo={safeReturnTo ?? undefined}
    />
  );
}

export default function LoginPage({ searchParams }: LoginPageProps) {
  return (
    <Suspense fallback={<LoginForm />}>
      <LoginContent searchParams={searchParams} />
    </Suspense>
  );
}
