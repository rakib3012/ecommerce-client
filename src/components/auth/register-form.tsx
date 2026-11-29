"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { BrandLogo } from "@/components/shared/brand-logo";
import { useRegister } from "@/lib/hooks/api/auth/register";
import {
  registerSchema,
  type RegisterFormValues,
} from "@/lib/schemas/auth";

export function RegisterForm() {
  const router = useRouter();
  const registerMutation = useRegister();
  const [isPasswordVisible, setIsPasswordVisible] = React.useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      first_name: "",
      last_name: "",
      email: "",
      mobile: "",
      password: "",
    },
  });

  const isPending = isSubmitting || registerMutation.isPending;

  const handleRegisterSubmit = async (formValues: RegisterFormValues) => {
    try {
      await registerMutation.mutateAsync({
        first_name: formValues.first_name,
        last_name: formValues.last_name,
        email: formValues.email,
        mobile: formValues.mobile,
        password: formValues.password,
      });

      router.push("/login?registered=1");
    } catch {
      // Error message is displayed via registerMutation.error
    }
  };

  return (
    <section
      aria-labelledby="register-heading"
      className="w-full max-w-md rounded-2xl border border-border/60 bg-card p-6 shadow-xs sm:p-8"
    >
      <div className="mb-6 flex flex-col items-start gap-4">
        <BrandLogo />
        <div className="space-y-1">
          <h1
            id="register-heading"
            className="text-2xl font-semibold tracking-tight text-card-foreground"
          >
            Create your account
          </h1>
          <p className="text-sm text-muted-foreground">
            Join for faster checkout and real-time order tracking.
          </p>
        </div>
      </div>

      {registerMutation.error ? (
        <div
          role="alert"
          className="mb-5 rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm font-medium text-destructive"
        >
          {registerMutation.error.message}
        </div>
      ) : null}

      <form
        onSubmit={handleSubmit(handleRegisterSubmit)}
        noValidate
        className="space-y-4"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label
              htmlFor="register-first-name"
              className="text-sm font-medium"
            >
              First name
            </Label>
            <Input
              id="register-first-name"
              type="text"
              autoComplete="given-name"
              placeholder="Rakib"
              disabled={isPending}
              aria-invalid={Boolean(errors.first_name)}
              className="min-h-11 rounded-xl bg-background text-base md:text-sm"
              {...register("first_name")}
            />
            {errors.first_name?.message ? (
              <p className="text-xs font-medium text-destructive">
                {errors.first_name.message}
              </p>
            ) : null}
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="register-last-name"
              className="text-sm font-medium"
            >
              Last name
            </Label>
            <Input
              id="register-last-name"
              type="text"
              autoComplete="family-name"
              placeholder="Uzzaman"
              disabled={isPending}
              aria-invalid={Boolean(errors.last_name)}
              className="min-h-11 rounded-xl bg-background text-base md:text-sm"
              {...register("last_name")}
            />
            {errors.last_name?.message ? (
              <p className="text-xs font-medium text-destructive">
                {errors.last_name.message}
              </p>
            ) : null}
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="register-email" className="text-sm font-medium">
            Email address
          </Label>
          <Input
            id="register-email"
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
          <Label htmlFor="register-mobile" className="text-sm font-medium">
            Mobile number
          </Label>
          <Input
            id="register-mobile"
            type="tel"
            autoComplete="tel"
            placeholder="017XXXXXXXX"
            disabled={isPending}
            aria-invalid={Boolean(errors.mobile)}
            className="min-h-11 rounded-xl bg-background text-base md:text-sm"
            {...register("mobile")}
          />
          {errors.mobile?.message ? (
            <p className="text-xs font-medium text-destructive">
              {errors.mobile.message}
            </p>
          ) : null}
        </div>

        <div className="space-y-2">
          <Label htmlFor="register-password" className="text-sm font-medium">
            Password
          </Label>
          <div className="relative">
            <Input
              id="register-password"
              type={isPasswordVisible ? "text" : "password"}
              autoComplete="new-password"
              placeholder="Minimum 8 characters"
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
          className="mt-2 min-h-11 w-full rounded-xl bg-accent text-base font-semibold text-accent-foreground shadow-xs transition-opacity hover:opacity-90"
        >
          {isPending ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              <span>Creating account...</span>
            </>
          ) : (
            <span>Create account</span>
          )}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-semibold text-foreground underline underline-offset-4"
        >
          Sign in
        </Link>
      </p>
    </section>
  );
}
