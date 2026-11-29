"use client";

import * as React from "react";
import { Pencil, Trash2 } from "lucide-react";
import { DeleteUserDialog } from "@/components/admin/users/delete-user-dialog";
import { UserEditDialog } from "@/components/admin/users/user-edit-dialog";
import { StandardDataTable } from "@/components/shared/standard-data-table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useUsers } from "@/lib/hooks/api/users/get-users";
import type { UserAdminRecord } from "@/lib/types/user";
import { useAuthStore } from "@/stores/auth-store";

export function AdminUsersView() {
  const currentUser = useAuthStore((state) => state.currentUser);
  const [pageIndex, setPageIndex] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);

  const [editingUser, setEditingUser] = React.useState<UserAdminRecord | null>(
    null
  );
  const [userToDelete, setUserToDelete] =
    React.useState<UserAdminRecord | null>(null);

  const {
    data: users = [],
    isLoading,
    isError,
    error,
    refetch,
  } = useUsers({
    skip: pageIndex * rowsPerPage,
    limit: rowsPerPage,
  });

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            Users
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            View registered accounts, update user roles, and manage access.
          </p>
        </div>
      </div>

      <StandardDataTable
        recordLabel="users"
        currentCount={users.length}
        pageIndex={pageIndex}
        rowsPerPage={rowsPerPage}
        isLoading={isLoading}
        isError={isError}
        errorMessage={error?.message}
        hasNextPage={users.length >= rowsPerPage}
        emptyTitle="No users found"
        emptyDescription="No user records were returned for this page."
        onRowsPerPageChange={(nextSize) => {
          setPageIndex(0);
          setRowsPerPage(nextSize);
        }}
        onPageChange={setPageIndex}
        onRetry={() => void refetch()}
      >
        <Table>
          <TableHeader className="bg-muted/50">
            <TableRow>
              <TableHead>User</TableHead>
              <TableHead>Mobile</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Verified</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.map((userRecord) => {
              const isSelfAccount = currentUser?.id === userRecord.id;
              return (
                <TableRow key={userRecord.id}>
                  <TableCell>
                    <div>
                      <p className="font-semibold text-foreground">
                        {userRecord.first_name} {userRecord.last_name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {userRecord.email}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {userRecord.mobile}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        userRecord.role === "ADMIN" ? "default" : "secondary"
                      }
                    >
                      {userRecord.role}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={userRecord.is_active ? "success" : "destructive"}
                    >
                      {userRecord.is_active ? "Active" : "Inactive"}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={userRecord.is_verified ? "success" : "outline"}
                    >
                      {userRecord.is_verified ? "Verified" : "Unverified"}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="inline-flex items-center justify-end gap-1.5">
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        onClick={() => setEditingUser(userRecord)}
                        aria-label={`Edit ${userRecord.email}`}
                        className="rounded-lg"
                      >
                        <Pencil className="size-4" aria-hidden="true" />
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        disabled={isSelfAccount}
                        onClick={() => setUserToDelete(userRecord)}
                        aria-label={`Delete ${userRecord.email}`}
                        title={
                          isSelfAccount
                            ? "You cannot delete your active session account"
                            : "Delete user"
                        }
                        className="rounded-lg text-destructive hover:bg-destructive/10 hover:text-destructive"
                      >
                        <Trash2 className="size-4" aria-hidden="true" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </StandardDataTable>

      {editingUser ? (
        <UserEditDialog
          key={editingUser.id}
          editingUser={editingUser}
          isOpen={true}
          onClose={() => setEditingUser(null)}
        />
      ) : null}

      <DeleteUserDialog
        userToDelete={userToDelete}
        onClose={() => setUserToDelete(null)}
      />
    </div>
  );
}
