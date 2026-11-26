"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useLogin } from "@/lib/hooks/api/auth/login";
import { useAuthStore } from "@/stores/auth-store";

interface LoginFormProps {
  justRegistered?: boolean;
}

export function LoginForm({ justRegistered = false }: LoginFormProps) {
  const router = useRouter();
  const loginMutation = useLogin();
  const setSession = useAuthStore((state) => state.setSession);

  const [loginEmail, setLoginEmail] = React.useState("");
  const [loginPassword, setLoginPassword] = React.useState("");
  const [isPasswordVisible, setIsPasswordVisible] = React.useState(false);
  const [validationMessage, setValidationMessage] = React.useState<
    string | null
  >(null);

  const handleLoginSubmit = async (
    submitEvent: React.FormEvent<HTMLFormElement>
  ) => {
    submitEvent.preventDefault();
    setValidationMessage(null);

    const trimmedEmail = loginEmail.trim();
    if (!trimmedEmail || !trimmedEmail.includes("@")) {
      setValidationMessage("Please enter a valid email address.");
      return;
    }

    if (loginPassword.length < 6) {
      setValidationMessage("Password must be at least 6 characters.");
      return;
    }

    try {
      const loginResult = await loginMutation.mutateAsync({
        email: trimmedEmail,
        password: loginPassword,
      });

      setSession(loginResult.user, loginResult.access_token);
      router.push("/");
    } catch {
      // Error state is exposed via loginMutation.error
    }
  };

  const activeErrorMessage =
    validationMessage ?? loginMutation.error?.message ?? null;

  return (
    <section
      aria-labelledby="login-heading"
      className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8"
    >
      <div className="mb-6 space-y-1.5">
        <h1
          id="login-heading"
          className="text-2xl font-semibold tracking-tight text-card-foreground"
        >
          Sign in to your account
        </h1>
        <p className="text-sm text-muted-foreground">
          Enter your email and password to continue.
        </p>
      </div>

      {justRegistered ? (
        <div
          role="status"
          className="mb-5 rounded-xl border border-border bg-secondary/60 px-4 py-3 text-sm text-secondary-foreground"
        >
          Account created successfully. Please sign in with your credentials.
        </div>
      ) : null}

      {activeErrorMessage ? (
        <div
          role="alert"
          className="mb-5 rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive"
        >
          {activeErrorMessage}
        </div>
      ) : null}

      <form onSubmit={handleLoginSubmit} noValidate className="space-y-5">
        <div className="space-y-2">
          <Label htmlFor="login-email" className="text-sm font-medium">
            Email address
          </Label>
          <Input
            id="login-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={loginEmail}
            onChange={(changeEvent) => setLoginEmail(changeEvent.target.value)}
            placeholder="you@example.com"
            disabled={loginMutation.isPending}
            aria-invalid={Boolean(activeErrorMessage)}
            className="min-h-11 text-base md:text-base"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="login-password" className="text-sm font-medium">
            Password
          </Label>
          <div className="relative">
            <Input
              id="login-password"
              name="password"
              type={isPasswordVisible ? "text" : "password"}
              autoComplete="current-password"
              required
              value={loginPassword}
              onChange={(changeEvent) =>
                setLoginPassword(changeEvent.target.value)
              }
              placeholder="Enter your password"
              disabled={loginMutation.isPending}
              aria-invalid={Boolean(activeErrorMessage)}
              className="min-h-11 pr-12 text-base md:text-base"
            />
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() =>
                setIsPasswordVisible((previousVisible) => !previousVisible)
              }
              aria-label={isPasswordVisible ? "Hide password" : "Show password"}
              className="absolute top-1/2 right-1 min-h-10 min-w-10 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              {isPasswordVisible ? (
                <EyeOff className="size-4" aria-hidden="true" />
              ) : (
                <Eye className="size-4" aria-hidden="true" />
              )}
            </Button>
          </div>
        </div>

        <Button
          type="submit"
          disabled={loginMutation.isPending}
          className="min-h-11 w-full text-base font-medium"
        >
          {loginMutation.isPending ? (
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
        New to Atelier Dhaka?{" "}
        <Link
          href="/register"
          className="font-medium text-foreground underline underline-offset-4 hover:text-primary"
        >
          Create an account
        </Link>
      </p>
    </section>
  );
}
