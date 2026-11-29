import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiProxyRequest } from "@/lib/api-client";
import { queryKeys } from "@/lib/query-keys";
import type {
  UserAdminRecord,
  UserAdminUpdatePayload,
} from "@/lib/types/user";

export interface UpdateUserInput {
  userId: number;
  payload: UserAdminUpdatePayload;
}

const updateUser = async ({
  userId,
  payload,
}: UpdateUserInput): Promise<UserAdminRecord> => {
  return apiProxyRequest<UserAdminRecord>(
    `/v1/users/${userId}`,
    {
      method: "PATCH",
      body: JSON.stringify(payload),
    },
    "Failed to update user."
  );
};

const deleteUser = async (userId: number): Promise<void> => {
  return apiProxyRequest<void>(
    `/v1/users/${userId}`,
    {
      method: "DELETE",
    },
    "Failed to delete user."
  );
};

export function useUpdateUser() {
  const queryClient = useQueryClient();

  return useMutation<UserAdminRecord, Error, UpdateUserInput>({
    mutationKey: ["update-user"],
    mutationFn: updateUser,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.users.all });
      await queryClient.invalidateQueries({ queryKey: queryKeys.auth.me() });
    },
  });
}

export function useDeleteUser() {
  const queryClient = useQueryClient();

  return useMutation<void, Error, number>({
    mutationKey: ["delete-user"],
    mutationFn: deleteUser,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.users.all });
    },
  });
}
