import { useMutation } from "@tanstack/react-query";
import type { User } from "@/lib/types/auth";

export interface RegisterData {
  first_name: string;
  last_name: string;
  email: string;
  mobile: string;
  password: string;
}

export type RegisterResponse = User;

const fetchRegister = async (
  formData: RegisterData
): Promise<RegisterResponse> => {
  const baseUrl =
    process.env.NEXT_PUBLIC_API_BASE_URL || "http://127.0.0.1:8000";
  const url = `${baseUrl}/api/v1/users/register`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(formData),
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const detailMessage = Array.isArray(data?.detail)
      ? data.detail[0]?.msg
      : data?.detail;
    const errorMessage =
      detailMessage ||
      data?.message ||
      "Registration failed. Please check your details.";
    throw new Error(errorMessage);
  }

  return data as RegisterResponse;
};

export const useRegister = () => {
  return useMutation<RegisterResponse, Error, RegisterData>({
    mutationKey: ["register"],
    mutationFn: fetchRegister,
  });
};
