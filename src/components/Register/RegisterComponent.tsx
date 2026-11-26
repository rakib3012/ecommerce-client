"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useRegister } from "@/lib/hooks/api/auth/register";
import { ApiRequestError } from "@/lib/types/auth";

export function RegisterForm() {
  const router = useRouter();
  const registerMutation = useRegister();

  const [firstName, setFirstName] = React.useState("");
  const [lastName, setLastName] = React.useState("");
  const [emailAddress, setEmailAddress] = React.useState("");
  const [mobileNumber, setMobileNumber] = React.useState("");
  const [accountPassword, setAccountPassword] = React.useState("");
  const [isPasswordVisible, setIsPasswordVisible] = React.useState(false);
  const [validationMessage, setValidationMessage] = React.useState<
    string | null
  >(null);

  const fieldErrorMap = React.useMemo(() => {
    const errorLookup = new Map<string, string>();
    if (registerMutation.error instanceof ApiRequestError) {
      for (const issue of registerMutation.error.fieldErrors) {
        if (!errorLookup.has(issue.field)) {
          errorLookup.set(issue.field, issue.message);
        }
      }
    }
    return errorLookup;
  }, [registerMutation.error]);

  const handleRegisterSubmit = async (
    submitEvent: React.FormEvent<HTMLFormElement>
  ) => {
    submitEvent.preventDefault();
    setValidationMessage(null);

    const trimmedFirstName = firstName.trim();
    const trimmedLastName = lastName.trim();
    const trimmedEmail = emailAddress.trim();
    const trimmedMobile = mobileNumber.trim();

    if (!trimmedFirstName || !trimmedLastName) {
      setValidationMessage("Please enter your first and last name.");
      return;
    }

    if (!trimmedEmail || !trimmedEmail.includes("@")) {
      setValidationMessage("Please enter a valid email address.");
      return;
    }

    if (trimmedMobile.length < 10) {
      setValidationMessage("Please enter a valid mobile number.");
      return;
    }

    if (accountPassword.length < 8) {
      setValidationMessage("Password must be at least 8 characters long.");
      return;
    }

    try {
      await registerMutation.mutateAsync({
        first_name: trimmedFirstName,
        last_name: trimmedLastName,
        email: trimmedEmail,
        mobile: trimmedMobile,
        password: accountPassword,
      });

      router.push("/login?registered=1");
    } catch {
      // Error state is exposed via registerMutation.error
    }
  };

  const activeErrorMessage =
    validationMessage ?? registerMutation.error?.message ?? null;

  return (
    <section
      aria-labelledby="register-heading"
      className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8"
    >
      <div className="mb-6 space-y-1.5">
        <h1
          id="register-heading"
          className="text-2xl font-semibold tracking-tight text-card-foreground"
        >
          Create your account
        </h1>
        <p className="text-sm text-muted-foreground">
          Join Atelier Dhaka for faster checkout and order tracking.
        </p>
      </div>

      {activeErrorMessage ? (
        <div
          role="alert"
          className="mb-5 rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive"
        >
          {activeErrorMessage}
        </div>
      ) : null}

      <form onSubmit={handleRegisterSubmit} noValidate className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="register-first-name" className="text-sm font-medium">
              First name
            </Label>
            <Input
              id="register-first-name"
              name="first_name"
              type="text"
              autoComplete="given-name"
              required
              value={firstName}
              onChange={(changeEvent) => setFirstName(changeEvent.target.value)}
              placeholder="Rakib"
              disabled={registerMutation.isPending}
              aria-invalid={fieldErrorMap.has("first_name")}
              className="min-h-11 text-base md:text-base"
            />
            {fieldErrorMap.get("first_name") ? (
              <p className="text-xs text-destructive">
                {fieldErrorMap.get("first_name")}
              </p>
            ) : null}
          </div>

          <div className="space-y-2">
            <Label htmlFor="register-last-name" className="text-sm font-medium">
              Last name
            </Label>
            <Input
              id="register-last-name"
              name="last_name"
              type="text"
              autoComplete="family-name"
              required
              value={lastName}
              onChange={(changeEvent) => setLastName(changeEvent.target.value)}
              placeholder="Uzzaman"
              disabled={registerMutation.isPending}
              aria-invalid={fieldErrorMap.has("last_name")}
              className="min-h-11 text-base md:text-base"
            />
            {fieldErrorMap.get("last_name") ? (
              <p className="text-xs text-destructive">
                {fieldErrorMap.get("last_name")}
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
            name="email"
            type="email"
            autoComplete="email"
            required
            value={emailAddress}
            onChange={(changeEvent) =>
              setEmailAddress(changeEvent.target.value)
            }
            placeholder="you@example.com"
            disabled={registerMutation.isPending}
            aria-invalid={fieldErrorMap.has("email")}
            className="min-h-11 text-base md:text-base"
          />
          {fieldErrorMap.get("email") ? (
            <p className="text-xs text-destructive">
              {fieldErrorMap.get("email")}
            </p>
          ) : null}
        </div>

        <div className="space-y-2">
          <Label htmlFor="register-mobile" className="text-sm font-medium">
            Mobile number
          </Label>
          <Input
            id="register-mobile"
            name="mobile"
            type="tel"
            autoComplete="tel"
            required
            value={mobileNumber}
            onChange={(changeEvent) =>
              setMobileNumber(changeEvent.target.value)
            }
            placeholder="017XXXXXXXX"
            disabled={registerMutation.isPending}
            aria-invalid={fieldErrorMap.has("mobile")}
            className="min-h-11 text-base md:text-base"
          />
          {fieldErrorMap.get("mobile") ? (
            <p className="text-xs text-destructive">
              {fieldErrorMap.get("mobile")}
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
              name="password"
              type={isPasswordVisible ? "text" : "password"}
              autoComplete="new-password"
              required
              minLength={8}
              value={accountPassword}
              onChange={(changeEvent) =>
                setAccountPassword(changeEvent.target.value)
              }
              placeholder="Minimum 8 characters"
              disabled={registerMutation.isPending}
              aria-invalid={fieldErrorMap.has("password")}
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
          {fieldErrorMap.get("password") ? (
            <p className="text-xs text-destructive">
              {fieldErrorMap.get("password")}
            </p>
          ) : null}
        </div>

        <Button
          type="submit"
          disabled={registerMutation.isPending}
          className="mt-2 min-h-11 w-full text-base font-medium"
        >
          {registerMutation.isPending ? (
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
          className="font-medium text-foreground underline underline-offset-4 hover:text-primary"
        >
          Sign in
        </Link>
      </p>
    </section>
  );
}
