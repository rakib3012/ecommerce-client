import { useMutation } from "@tanstack/react-query";
import type { LoginRequest, LoginSessionResponse } from "@/lib/types/auth";

export type LoginData = LoginRequest;
export type LoginResponse = LoginSessionResponse;

const fetchLogin = async (formData: LoginData): Promise<LoginResponse> => {
  const response = await fetch("/api/auth/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(formData),
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const errorMessage =
      data?.message || "Login failed. Please check your credentials.";
    throw new Error(errorMessage);
  }

  return data as LoginResponse;
};

export const useLogin = () => {
  return useMutation<LoginResponse, Error, LoginData>({
    mutationKey: ["login"],
    mutationFn: fetchLogin,
  });
};
