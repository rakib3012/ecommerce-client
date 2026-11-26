import { useMutation } from "@tanstack/react-query";
import {
  ApiRequestError,
  extractApiError,
  getApiBaseUrl,
  isUserRecord,
  type RegisterRequest,
  type RegisterResponse,
} from "@/lib/types/auth";

export async function registerUser(
  registerPayload: RegisterRequest
): Promise<RegisterResponse> {
  const endpointUrl = `${getApiBaseUrl()}/api/v1/users/register`;

  const response = await fetch(endpointUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    credentials: "include",
    body: JSON.stringify(registerPayload),
  });

  let parsedPayload: unknown = null;
  try {
    parsedPayload = await response.json();
  } catch {
    parsedPayload = null;
  }

  if (!response.ok) {
    throw extractApiError(
      parsedPayload,
      response.status,
      "Unable to create your account. Please check your details and try again."
    );
  }

  if (!isUserRecord(parsedPayload)) {
    throw new ApiRequestError(
      "Unexpected response from registration service.",
      response.status
    );
  }

  return parsedPayload;
}

export function useRegister() {
  return useMutation<RegisterResponse, ApiRequestError, RegisterRequest>({
    mutationFn: registerUser,
  });
}
