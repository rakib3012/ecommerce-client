"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { BrandLogo } from "@/components/shared/brand-logo";
import { useLogin } from "@/lib/hooks/api/auth/login";
import { mergeGuestCartSession } from "@/lib/hooks/api/cart/use-cart";
import { queryKeys } from "@/lib/query-keys";
import {
  getDefaultDashboardPath,
  isRouteAllowedForRole,
  sanitizeReturnTo,
} from "@/lib/auth/permissions";
import { loginSchema, type LoginFormValues } from "@/lib/schemas/auth";
import { useAuthStore } from "@/stores/auth-store";

interface LoginFormProps {
  justRegistered?: boolean;
  returnTo?: string;
}

export function LoginForm({
  justRegistered = false,
  returnTo,
}: LoginFormProps) {
  const router = useRouter();
  const queryClient = useQueryClient();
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

  const handleLoginSubmit = async (formValues: LoginFormValues) => {
    try {
      const loginResponse = await loginMutation.mutateAsync({
        email: formValues.email,
        password: formValues.password,
      });

      setUser(loginResponse.user);
      await mergeGuestCartSession().catch(() => null);
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: queryKeys.cart.all }),
        queryClient.invalidateQueries({ queryKey: queryKeys.wishlist.all }),
      ]);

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

      router.push(getDefaultDashboardPath(loginResponse.user.role));
      router.refresh();
    } catch {
      // Error message is displayed via loginMutation.error
    }
  };

  return (
    <section
      aria-labelledby="login-heading"
      className="w-full max-w-md rounded-2xl border border-border/60 bg-card p-6 shadow-xs sm:p-8"
    >
      <div className="mb-6 flex flex-col items-start gap-4">
        <BrandLogo />
        <div className="space-y-1">
          <h1
            id="login-heading"
            className="text-2xl font-semibold tracking-tight text-card-foreground"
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
          className="mb-5 rounded-xl border border-border/60 bg-secondary px-4 py-3 text-sm font-medium text-secondary-foreground"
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
        onSubmit={handleSubmit(handleLoginSubmit)}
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
              aria-label={isPasswordVisible ? "Hide password" : "Show password"}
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
          className="min-h-11 w-full rounded-xl bg-accent text-base font-semibold text-accent-foreground shadow-xs transition-opacity hover:opacity-90"
        >
          {isPending ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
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
          className="font-semibold text-foreground underline underline-offset-4"
        >
          Create an account
        </Link>
      </p>
    </section>
  );
}
