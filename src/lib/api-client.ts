interface FastApiValidationIssue {
  msg?: string;
}

interface FastApiErrorPayload {
  detail?: string | FastApiValidationIssue[];
  message?: string;
}

export function extractApiErrorMessage(
  payload: unknown,
  fallbackMessage: string
): string {
  if (!payload || typeof payload !== "object") {
    return fallbackMessage;
  }

  const errorPayload = payload as FastApiErrorPayload;

  if (typeof errorPayload.detail === "string" && errorPayload.detail.trim()) {
    return errorPayload.detail;
  }

  if (Array.isArray(errorPayload.detail) && errorPayload.detail.length > 0) {
    const firstMessage = errorPayload.detail[0]?.msg;
    if (typeof firstMessage === "string" && firstMessage.trim()) {
      return firstMessage;
    }
  }

  if (
    typeof errorPayload.message === "string" &&
    errorPayload.message.trim()
  ) {
    return errorPayload.message;
  }

  return fallbackMessage;
}

export async function apiProxyRequest<TResponse>(
  apiPath: string,
  init: RequestInit = {},
  fallbackErrorMessage = "Request failed. Please try again."
): Promise<TResponse> {
  const [rawPathname, rawQuery] = apiPath.split("?");
  const trimmedPathname = (
    rawPathname.startsWith("/") ? rawPathname : `/${rawPathname}`
  ).replace(/\/+$/, "");
  const normalizedPath = rawQuery
    ? `${trimmedPathname}?${rawQuery}`
    : trimmedPathname;
  const response = await fetch(`/api/proxy${normalizedPath}`, {
    ...init,
    credentials: "include",
    headers: {
      Accept: "application/json",
      ...(init.body ? { "Content-Type": "application/json" } : {}),
      ...init.headers,
    },
  });

  if (response.status === 204) {
    return undefined as TResponse;
  }

  const responseBody: unknown = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(extractApiErrorMessage(responseBody, fallbackErrorMessage));
  }

  return responseBody as TResponse;
}
