import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/stores/auth-store";

const fetchLogout = async (): Promise<void> => {
  const response = await fetch("/api/auth/logout", {
    method: "POST",
    credentials: "include",
  });

  if (!response.ok) {
    throw new Error("Unable to complete sign out.");
  }
};

export const useLogout = () => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const clearSession = useAuthStore((state) => state.clearSession);

  return useMutation<void, Error, void>({
    mutationKey: ["logout"],
    mutationFn: fetchLogout,
    onSettled: () => {
      clearSession();
      queryClient.clear();
      router.push("/home");
      router.refresh();
    },
  });
};
