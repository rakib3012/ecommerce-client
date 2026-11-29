import { useQuery } from "@tanstack/react-query";
import { apiProxyRequest } from "@/lib/api-client";
import { queryKeys } from "@/lib/query-keys";
import type { UserAdminRecord, UserListParams } from "@/lib/types/user";

const fetchUsers = async (
  params: UserListParams = {},
  signal?: AbortSignal
): Promise<UserAdminRecord[]> => {
  const searchParams = new URLSearchParams();
  searchParams.set("skip", String(params.skip ?? 0));
  searchParams.set("limit", String(params.limit ?? 20));

  return apiProxyRequest<UserAdminRecord[]>(
    `/v1/users/?${searchParams.toString()}`,
    { method: "GET", signal },
    "Failed to load users."
  );
};

const fetchCurrentUserProfile = async (
  signal?: AbortSignal
): Promise<UserAdminRecord> => {
  return apiProxyRequest<UserAdminRecord>(
    "/v1/users/me",
    { method: "GET", signal },
    "Failed to load profile."
  );
};

export function useUsers(params: UserListParams = {}) {
  return useQuery<UserAdminRecord[], Error>({
    queryKey: queryKeys.users.list(params),
    queryFn: ({ signal }) => fetchUsers(params, signal),
  });
}

export function useCurrentUserProfile() {
  return useQuery<UserAdminRecord, Error>({
    queryKey: queryKeys.auth.me(),
    queryFn: ({ signal }) => fetchCurrentUserProfile(signal),
  });
}
