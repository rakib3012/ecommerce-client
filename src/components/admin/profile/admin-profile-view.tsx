"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, RefreshCw, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { normalizeUserRole } from "@/lib/auth/permissions";
import { useCurrentUserProfile } from "@/lib/hooks/api/users/get-users";
import { useUpdateUser } from "@/lib/hooks/api/users/mutate-user";
import {
  profileUpdateFormSchema,
  type ProfileUpdateFormValues,
} from "@/lib/schemas/admin";
import type { UserAdminRecord } from "@/lib/types/user";
import { useAuthStore } from "@/stores/auth-store";

interface AdminProfileFormProps {
  profileRecord: UserAdminRecord;
}

function AdminProfileForm({ profileRecord }: AdminProfileFormProps) {
  const setUser = useAuthStore((state) => state.setUser);
  const updateUserMutation = useUpdateUser();
  const [hasSavedNotice, setHasSavedNotice] = React.useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<ProfileUpdateFormValues>({
    resolver: zodResolver(profileUpdateFormSchema),
    defaultValues: {
      first_name: profileRecord.first_name,
      last_name: profileRecord.last_name,
      mobile: profileRecord.mobile,
    },
  });

  const isPending = isSubmitting || updateUserMutation.isPending;

  const handleProfileSubmit = async (formValues: ProfileUpdateFormValues) => {
    setHasSavedNotice(false);
    try {
      const updatedUser = await updateUserMutation.mutateAsync({
        userId: profileRecord.id,
        payload: {
          first_name: formValues.first_name.trim(),
          last_name: formValues.last_name.trim(),
          mobile: formValues.mobile.trim(),
        },
      });

      const normalizedRole = normalizeUserRole(updatedUser.role);
      if (normalizedRole) {
        setUser({
          id: updatedUser.id,
          first_name: updatedUser.first_name,
          last_name: updatedUser.last_name,
          email: updatedUser.email,
          mobile: updatedUser.mobile,
          role: normalizedRole,
          is_active: updatedUser.is_active,
          is_verified: updatedUser.is_verified,
        });
      }

      setHasSavedNotice(true);
    } catch {
      // Displayed inline via updateUserMutation.error
    }
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <section className="rounded-2xl border border-border/60 bg-card p-6 shadow-xs lg:col-span-4">
        <div className="flex items-center gap-4">
          <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-secondary text-xl font-bold text-secondary-foreground">
            {profileRecord.first_name[0]?.toUpperCase() ?? "A"}
          </div>
          <div className="min-w-0">
            <h2 className="truncate text-lg font-semibold text-card-foreground">
              {profileRecord.first_name} {profileRecord.last_name}
            </h2>
            <p className="truncate text-xs text-muted-foreground">
              {profileRecord.email}
            </p>
          </div>
        </div>

        <dl className="mt-6 space-y-3 border-t border-border/60 pt-5 text-sm">
          <div className="flex items-center justify-between gap-2">
            <dt className="text-muted-foreground">Role</dt>
            <dd>
              <Badge variant="default" className="gap-1">
                <ShieldCheck className="size-3" aria-hidden="true" />
                <span>{profileRecord.role}</span>
              </Badge>
            </dd>
          </div>
          <div className="flex items-center justify-between gap-2">
            <dt className="text-muted-foreground">Status</dt>
            <dd>
              <Badge
                variant={profileRecord.is_active ? "success" : "destructive"}
              >
                {profileRecord.is_active ? "Active" : "Inactive"}
              </Badge>
            </dd>
          </div>
          <div className="flex items-center justify-between gap-2">
            <dt className="text-muted-foreground">Verified</dt>
            <dd>
              <Badge variant={profileRecord.is_verified ? "success" : "outline"}>
                {profileRecord.is_verified ? "Verified" : "Pending"}
              </Badge>
            </dd>
          </div>
          <div className="flex items-center justify-between gap-2">
            <dt className="text-muted-foreground">Member Since</dt>
            <dd className="font-medium text-foreground">
              {new Date(profileRecord.created_at).toLocaleDateString("en-BD")}
            </dd>
          </div>
        </dl>
      </section>

      <section className="rounded-2xl border border-border/60 bg-card p-6 shadow-xs lg:col-span-8">
        <div className="border-b border-border/60 pb-4">
          <h2 className="text-lg font-semibold text-card-foreground">
            Account Details
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Update your contact name and mobile number.
          </p>
        </div>

        {hasSavedNotice ? (
          <div
            role="status"
            className="mt-5 flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm font-medium text-emerald-700 dark:text-emerald-300"
          >
            <CheckCircle2 className="size-4 shrink-0" aria-hidden="true" />
            <span>Profile details updated successfully.</span>
          </div>
        ) : null}

        {updateUserMutation.error ? (
          <div
            role="alert"
            className="mt-5 rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm font-medium text-destructive"
          >
            {updateUserMutation.error.message}
          </div>
        ) : null}

        <form
          onSubmit={handleSubmit(handleProfileSubmit)}
          noValidate
          className="mt-5 space-y-5"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="profile-first-name">First Name</Label>
              <Input
                id="profile-first-name"
                disabled={isPending}
                aria-invalid={Boolean(errors.first_name)}
                className="min-h-11 rounded-xl bg-background"
                {...register("first_name")}
              />
              {errors.first_name?.message ? (
                <p className="text-xs font-medium text-destructive">
                  {errors.first_name.message}
                </p>
              ) : null}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="profile-last-name">Last Name</Label>
              <Input
                id="profile-last-name"
                disabled={isPending}
                aria-invalid={Boolean(errors.last_name)}
                className="min-h-11 rounded-xl bg-background"
                {...register("last_name")}
              />
              {errors.last_name?.message ? (
                <p className="text-xs font-medium text-destructive">
                  {errors.last_name.message}
                </p>
              ) : null}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="profile-email">Email Address (Read-only)</Label>
              <Input
                id="profile-email"
                type="email"
                value={profileRecord.email}
                readOnly
                disabled
                className="min-h-11 rounded-xl bg-muted/60"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="profile-mobile">Mobile Number</Label>
              <Input
                id="profile-mobile"
                disabled={isPending}
                aria-invalid={Boolean(errors.mobile)}
                className="min-h-11 rounded-xl bg-background"
                {...register("mobile")}
              />
              {errors.mobile?.message ? (
                <p className="text-xs font-medium text-destructive">
                  {errors.mobile.message}
                </p>
              ) : null}
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <Button
              type="submit"
              disabled={isPending || !isDirty}
              className="min-h-11 rounded-xl bg-accent px-6 font-semibold text-accent-foreground hover:opacity-90"
            >
              {isPending ? (
                <>
                  <Loader2
                    className="size-4 animate-spin"
                    aria-hidden="true"
                  />
                  <span>Saving...</span>
                </>
              ) : (
                <span>Save Profile</span>
              )}
            </Button>
          </div>
        </form>
      </section>
    </div>
  );
}

export function AdminProfileView() {
  const {
    data: profileRecord,
    isLoading,
    isError,
    error,
    refetch,
  } = useCurrentUserProfile();

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          My Profile
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Review and update your personal admin account information.
        </p>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="h-64 animate-pulse rounded-2xl border border-border/60 bg-card lg:col-span-4" />
          <div className="h-64 animate-pulse rounded-2xl border border-border/60 bg-card lg:col-span-8" />
        </div>
      ) : isError || !profileRecord ? (
        <div
          role="alert"
          className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-destructive/40 bg-destructive/5 px-6 py-12 text-center"
        >
          <p className="text-sm font-medium text-destructive">
            {error?.message || "Unable to load profile details."}
          </p>
          <Button
            type="button"
            variant="outline"
            onClick={() => void refetch()}
            className="min-h-10 gap-2 rounded-xl"
          >
            <RefreshCw className="size-4" aria-hidden="true" />
            <span>Retry</span>
          </Button>
        </div>
      ) : (
        <AdminProfileForm
          key={`${profileRecord.id}-${profileRecord.updated_at}`}
          profileRecord={profileRecord}
        />
      )}
    </div>
  );
}
