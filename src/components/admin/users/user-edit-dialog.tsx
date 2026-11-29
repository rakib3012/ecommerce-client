"use client";

import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useUpdateUser } from "@/lib/hooks/api/users/mutate-user";
import {
  userEditFormSchema,
  type UserEditFormValues,
} from "@/lib/schemas/admin";
import type { UserAdminRecord } from "@/lib/types/user";

interface UserEditDialogProps {
  editingUser: UserAdminRecord;
  isOpen: boolean;
  onClose: () => void;
}

export function UserEditDialog({
  editingUser,
  isOpen,
  onClose,
}: UserEditDialogProps) {
  const updateUserMutation = useUpdateUser();

  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors, isSubmitting },
  } = useForm<UserEditFormValues>({
    resolver: zodResolver(userEditFormSchema),
    defaultValues: {
      first_name: editingUser.first_name,
      last_name: editingUser.last_name,
      mobile: editingUser.mobile,
      role: editingUser.role,
      is_active: editingUser.is_active,
      is_verified: editingUser.is_verified,
    },
  });

  const isActiveChecked = useWatch({ control, name: "is_active" });
  const isVerifiedChecked = useWatch({ control, name: "is_verified" });
  const isPending = isSubmitting || updateUserMutation.isPending;

  const handleUserSubmit = async (formValues: UserEditFormValues) => {
    try {
      await updateUserMutation.mutateAsync({
        userId: editingUser.id,
        payload: {
          first_name: formValues.first_name.trim(),
          last_name: formValues.last_name.trim(),
          mobile: formValues.mobile.trim(),
          role: formValues.role,
          is_active: formValues.is_active,
          is_verified: formValues.is_verified,
        },
      });
      onClose();
    } catch {
      // Displayed inline via updateUserMutation.error
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={(nextOpen) => !nextOpen && onClose()}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Edit User</DialogTitle>
          <DialogDescription>
            Update details and role permissions for{" "}
            <span className="font-medium text-foreground">
              {editingUser.email}
            </span>
            .
          </DialogDescription>
        </DialogHeader>

        {updateUserMutation.error ? (
          <div
            role="alert"
            className="mt-4 rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm font-medium text-destructive"
          >
            {updateUserMutation.error.message}
          </div>
        ) : null}

        <form
          onSubmit={handleSubmit(handleUserSubmit)}
          noValidate
          className="mt-4 space-y-4"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="edit-user-first-name">First Name</Label>
              <Input
                id="edit-user-first-name"
                disabled={isPending}
                aria-invalid={Boolean(errors.first_name)}
                className="min-h-10 rounded-xl bg-background"
                {...register("first_name")}
              />
              {errors.first_name?.message ? (
                <p className="text-xs font-medium text-destructive">
                  {errors.first_name.message}
                </p>
              ) : null}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="edit-user-last-name">Last Name</Label>
              <Input
                id="edit-user-last-name"
                disabled={isPending}
                aria-invalid={Boolean(errors.last_name)}
                className="min-h-10 rounded-xl bg-background"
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
              <Label htmlFor="edit-user-mobile">Mobile</Label>
              <Input
                id="edit-user-mobile"
                disabled={isPending}
                aria-invalid={Boolean(errors.mobile)}
                className="min-h-10 rounded-xl bg-background"
                {...register("mobile")}
              />
              {errors.mobile?.message ? (
                <p className="text-xs font-medium text-destructive">
                  {errors.mobile.message}
                </p>
              ) : null}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="edit-user-role">Role</Label>
              <select
                id="edit-user-role"
                disabled={isPending}
                className="h-10 w-full rounded-xl border border-input bg-background px-3 text-sm text-foreground outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
                {...register("role")}
              >
                <option value="CUSTOMER">CUSTOMER</option>
                <option value="ADMIN">ADMIN</option>
                <option value="OPERATOR">OPERATOR</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap gap-6 pt-1">
            <label className="flex min-h-9 cursor-pointer items-center gap-2.5 text-sm font-medium text-foreground">
              <Checkbox
                checked={Boolean(isActiveChecked)}
                onCheckedChange={(checkedState) =>
                  setValue("is_active", Boolean(checkedState))
                }
                disabled={isPending}
              />
              <span>Active account</span>
            </label>

            <label className="flex min-h-9 cursor-pointer items-center gap-2.5 text-sm font-medium text-foreground">
              <Checkbox
                checked={Boolean(isVerifiedChecked)}
                onCheckedChange={(checkedState) =>
                  setValue("is_verified", Boolean(checkedState))
                }
                disabled={isPending}
              />
              <span>Verified</span>
            </label>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              disabled={isPending}
              onClick={onClose}
              className="min-h-10 rounded-xl"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isPending}
              className="min-h-10 rounded-xl bg-accent font-semibold text-accent-foreground hover:opacity-90"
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
                <span>Save changes</span>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
