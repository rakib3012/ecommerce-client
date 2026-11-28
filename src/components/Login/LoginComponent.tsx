"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, Eye, EyeOff, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { BrandLogo } from "@/components/shared/brand-logo";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { useLogin } from "@/lib/hooks/api/auth/login";
import {
  getDefaultDashboardForRole,
  isRouteAllowedForRole,
  sanitizeReturnTo,
} from "@/lib/auth/routes";
import { loginSchema, type LoginFormValues } from "@/lib/schemas/auth";
import { useAuthStore } from "@/stores/auth-store";

interface LoginComponentProps {
  justRegistered?: boolean;
  returnTo?: string;
}

export default function LoginComponent({
  justRegistered = false,
  returnTo,
}: LoginComponentProps) {
  const router = useRouter();
  const loginMutation = useLogin();
  const setUser = useAuthStore((state) => state.setUser);
  const [isPasswordVisible, setIsPasswordVisible] = React.useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const isPending = isSubmitting || loginMutation.isPending;

  const onSubmit = async (formValues: LoginFormValues) => {
    try {
      const loginResponse = await loginMutation.mutateAsync({
        email: formValues.email,
        password: formValues.password,
      });

      setUser(loginResponse.user);

      const safeReturnTo = sanitizeReturnTo(returnTo);
      if (safeReturnTo) {
        if (isRouteAllowedForRole(safeReturnTo, loginResponse.user.role)) {
          router.push(safeReturnTo);
          router.refresh();
          return;
        }

        router.push("/access-denied");
        router.refresh();
        return;
      }

      router.push(getDefaultDashboardForRole(loginResponse.user.role));
      router.refresh();
    } catch {
      // Error message is displayed via loginMutation.error
    }
  };

  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-background text-foreground">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-40 -z-10 flex justify-center blur-3xl"
      >
        <div className="h-72 w-[36rem] rounded-full bg-gradient-to-tr from-blue-500/15 via-indigo-500/10 to-cyan-400/15" />
      </div>

      <header className="w-full border-b border-border/80 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link
            href="/home"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            <span>Back to store</span>
          </Link>
          <ThemeToggle />
        </div>
      </header>

      <main className="flex flex-1 items-center justify-center px-4 py-10 sm:px-6">
        <section
          aria-labelledby="login-heading"
          className="w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-lg shadow-black/5 sm:p-8 dark:shadow-black/30"
        >
          <div className="mb-6 flex flex-col items-start gap-4">
            <BrandLogo />
            <div className="space-y-1">
              <h1
                id="login-heading"
                className="text-2xl font-bold tracking-tight text-card-foreground"
              >
                Welcome back
              </h1>
              <p className="text-sm text-muted-foreground">
                Sign in with your email and password to continue.
              </p>
            </div>
          </div>

          {justRegistered ? (
            <div
              role="status"
              className="mb-5 rounded-xl border border-border bg-accent px-4 py-3 text-sm font-medium text-accent-foreground"
            >
              Account created successfully. Please sign in with your credentials.
            </div>
          ) : null}

          {loginMutation.error ? (
            <div
              role="alert"
              className="mb-5 rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm font-medium text-destructive"
            >
              {loginMutation.error.message}
            </div>
          ) : null}

          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="space-y-5"
          >
            <div className="space-y-2">
              <Label htmlFor="login-email" className="text-sm font-medium">
                Email address
              </Label>
              <Input
                id="login-email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                disabled={isPending}
                aria-invalid={Boolean(errors.email)}
                className="min-h-11 rounded-xl bg-background text-base md:text-sm"
                {...register("email")}
              />
              {errors.email?.message ? (
                <p className="text-xs font-medium text-destructive">
                  {errors.email.message}
                </p>
              ) : null}
            </div>

            <div className="space-y-2">
              <Label htmlFor="login-password" className="text-sm font-medium">
                Password
              </Label>
              <div className="relative">
                <Input
                  id="login-password"
                  type={isPasswordVisible ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  disabled={isPending}
                  aria-invalid={Boolean(errors.password)}
                  className="min-h-11 rounded-xl bg-background pr-12 text-base md:text-sm"
                  {...register("password")}
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() =>
                    setIsPasswordVisible((previousVisible) => !previousVisible)
                  }
                  aria-label={
                    isPasswordVisible ? "Hide password" : "Show password"
                  }
                  className="absolute top-1/2 right-1 min-h-9 min-w-9 -translate-y-1/2 rounded-lg text-muted-foreground hover:text-foreground"
                >
                  {isPasswordVisible ? (
                    <EyeOff className="size-4" aria-hidden="true" />
                  ) : (
                    <Eye className="size-4" aria-hidden="true" />
                  )}
                </Button>
              </div>
              {errors.password?.message ? (
                <p className="text-xs font-medium text-destructive">
                  {errors.password.message}
                </p>
              ) : null}
            </div>

            <Button
              type="submit"
              disabled={isPending}
              className="min-h-11 w-full rounded-xl bg-primary text-base font-semibold text-primary-foreground shadow-sm transition-all hover:opacity-90"
            >
              {isPending ? (
                <>
                  <Loader2
                    className="size-4 animate-spin"
                    aria-hidden="true"
                  />
                  <span>Signing in...</span>
                </>
              ) : (
                <span>Sign in</span>
              )}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            New here?{" "}
            <Link
              href="/register"
              className="font-semibold text-foreground underline underline-offset-4 hover:text-blue-600 dark:hover:text-blue-400"
            >
              Create an account
            </Link>
          </p>
        </section>
      </main>
    </div>
  );
}
