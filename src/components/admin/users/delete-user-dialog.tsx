"use client";

import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useDeleteUser } from "@/lib/hooks/api/users/mutate-user";
import type { UserAdminRecord } from "@/lib/types/user";

interface DeleteUserDialogProps {
  userToDelete: UserAdminRecord | null;
  onClose: () => void;
}

export function DeleteUserDialog({
  userToDelete,
  onClose,
}: DeleteUserDialogProps) {
  const deleteUserMutation = useDeleteUser();

  const handleConfirmDelete = async () => {
    if (!userToDelete) {
      return;
    }

    try {
      await deleteUserMutation.mutateAsync(userToDelete.id);
      onClose();
    } catch {
      // Displayed inline via deleteUserMutation.error
    }
  };

  return (
    <Dialog
      open={userToDelete !== null}
      onOpenChange={(nextOpen) => !nextOpen && onClose()}
    >
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Delete User</DialogTitle>
          <DialogDescription>
            Are you sure you want to delete{" "}
            <span className="font-semibold text-foreground">
              {userToDelete
                ? `${userToDelete.first_name} ${userToDelete.last_name} (${userToDelete.email})`
                : ""}
            </span>
            ? This action cannot be undone.
          </DialogDescription>
        </DialogHeader>

        {deleteUserMutation.error ? (
          <div
            role="alert"
            className="mt-4 rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm font-medium text-destructive"
          >
            {deleteUserMutation.error.message}
          </div>
        ) : null}

        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            disabled={deleteUserMutation.isPending}
            onClick={onClose}
            className="min-h-10 rounded-xl"
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="destructive"
            disabled={deleteUserMutation.isPending}
            onClick={() => void handleConfirmDelete()}
            className="min-h-10 rounded-xl"
          >
            {deleteUserMutation.isPending ? (
              <>
                <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                <span>Deleting...</span>
              </>
            ) : (
              <span>Delete user</span>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
