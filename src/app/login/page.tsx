import { Suspense } from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import LoginComponent from "@/components/Login/LoginComponent";
import {
  getDefaultDashboardForRole,
  isRouteAllowedForRole,
  sanitizeReturnTo,
} from "@/lib/auth/routes";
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
    redirect(getDefaultDashboardForRole(currentUser.role));
  }

  return (
    <LoginComponent
      justRegistered={justRegistered}
      returnTo={safeReturnTo ?? undefined}
    />
  );
}

export default function LoginPage({ searchParams }: LoginPageProps) {
  return (
    <Suspense fallback={<LoginComponent />}>
      <LoginContent searchParams={searchParams} />
    </Suspense>
  );
}
