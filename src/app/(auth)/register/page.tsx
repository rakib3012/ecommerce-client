import { Suspense } from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { RegisterForm } from "@/components/auth/register-form";
import { getDefaultDashboardPath } from "@/lib/auth/permissions";
import { getCurrentUser } from "@/lib/auth/session";

export const metadata: Metadata = {
  title: "Create Account",
  description: "Create a customer account at Atelier Dhaka.",
  robots: {
    index: false,
    follow: false,
  },
};

async function RegisterContent() {
  const currentUser = await getCurrentUser();
  if (currentUser) {
    redirect(getDefaultDashboardPath(currentUser.role));
  }

  return <RegisterForm />;
}

export default function RegisterPage() {
  return (
    <Suspense fallback={<RegisterForm />}>
      <RegisterContent />
    </Suspense>
  );
}
