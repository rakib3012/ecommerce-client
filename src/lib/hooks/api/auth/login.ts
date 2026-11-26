import { useMutation } from "@tanstack/react-query";
import {
  ApiRequestError,
  extractApiError,
  getApiBaseUrl,
  isUserRecord,
  type LoginRequest,
  type LoginResponse,
} from "@/lib/types/auth";

function isLoginResponse(payload: unknown): payload is LoginResponse {
  if (typeof payload !== "object" || payload === null) {
    return false;
  }

  const candidate = payload as Record<string, unknown>;
  return (
    typeof candidate.access_token === "string" &&
    typeof candidate.refresh_token === "string" &&
    typeof candidate.token_type === "string" &&
    isUserRecord(candidate.user)
  );
}

export async function loginUser(
  loginCredentials: LoginRequest
): Promise<LoginResponse> {
  const endpointUrl = `${getApiBaseUrl()}/api/v1/users/login`;

  const response = await fetch(endpointUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    credentials: "include",
    body: JSON.stringify(loginCredentials),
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
      "Unable to sign in. Please check your email and password."
    );
  }

  if (!isLoginResponse(parsedPayload)) {
    throw new ApiRequestError(
      "Unexpected response from authentication service.",
      response.status
    );
  }

  return parsedPayload;
}

export function useLogin() {
  return useMutation<LoginResponse, ApiRequestError, LoginRequest>({
    mutationFn: loginUser,
  });
}
