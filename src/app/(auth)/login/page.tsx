import { Suspense } from "react";
import type { Metadata } from "next";
import { LoginForm } from "@/components/Login/LoginComponent";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Sign in to your Atelier Dhaka account.",
  robots: {
    index: false,
    follow: false,
  },
};

interface LoginPageProps {
  searchParams: Promise<{ registered?: string }>;
}

async function LoginContent({ searchParams }: LoginPageProps) {
  const resolvedSearchParams = await searchParams;
  const justRegistered = resolvedSearchParams.registered === "1";

  return <LoginForm justRegistered={justRegistered} />;
}

export default function LoginPage({ searchParams }: LoginPageProps) {
  return (
    <Suspense fallback={<LoginForm />}>
      <LoginContent searchParams={searchParams} />
    </Suspense>
  );
}
