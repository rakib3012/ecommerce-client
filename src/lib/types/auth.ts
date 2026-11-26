export type UserRole = "CUSTOMER" | "ADMIN" | (string & {});

export interface User {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  mobile: string;
  role: UserRole;
  is_active: boolean;
  is_verified: boolean;
  created_at: string;
  updated_at: string;
}

export interface RegisterRequest {
  first_name: string;
  last_name: string;
  email: string;
  mobile: string;
  password: string;
}

export type RegisterResponse = User;

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  access_token: string;
  refresh_token: string;
  token_type: string;
  user: User;
}

export interface ValidationIssue {
  field: string;
  message: string;
}

export class ApiRequestError extends Error {
  readonly statusCode: number;
  readonly fieldErrors: ValidationIssue[];

  constructor(
    message: string,
    statusCode: number,
    fieldErrors: ValidationIssue[] = []
  ) {
    super(message);
    this.name = "ApiRequestError";
    this.statusCode = statusCode;
    this.fieldErrors = fieldErrors;
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export function isUserRecord(value: unknown): value is User {
  if (!isRecord(value)) {
    return false;
  }

  return (
    typeof value.id === "number" &&
    typeof value.first_name === "string" &&
    typeof value.last_name === "string" &&
    typeof value.email === "string" &&
    typeof value.mobile === "string" &&
    typeof value.role === "string" &&
    typeof value.is_active === "boolean" &&
    typeof value.is_verified === "boolean"
  );
}

export function extractApiError(
  payload: unknown,
  statusCode: number,
  fallbackMessage: string
): ApiRequestError {
  if (!isRecord(payload)) {
    return new ApiRequestError(fallbackMessage, statusCode);
  }

  if (Array.isArray(payload.detail)) {
    const fieldErrors: ValidationIssue[] = [];

    for (const detailEntry of payload.detail) {
      if (!isRecord(detailEntry)) {
        continue;
      }

      const rawMessage =
        typeof detailEntry.msg === "string" ? detailEntry.msg : fallbackMessage;
      const rawLocation = Array.isArray(detailEntry.loc)
        ? detailEntry.loc
        : [];
      const lastSegment = rawLocation[rawLocation.length - 1];
      const fieldName =
        typeof lastSegment === "string" ? lastSegment : "form";

      fieldErrors.push({
        field: fieldName,
        message: rawMessage,
      });
    }

    const firstMessage = fieldErrors[0]?.message ?? fallbackMessage;
    return new ApiRequestError(firstMessage, statusCode, fieldErrors);
  }

  if (typeof payload.detail === "string" && payload.detail.trim().length > 0) {
    return new ApiRequestError(payload.detail, statusCode);
  }

  if (typeof payload.message === "string" && payload.message.trim().length > 0) {
    return new ApiRequestError(payload.message, statusCode);
  }

  return new ApiRequestError(fallbackMessage, statusCode);
}

export function getApiBaseUrl(): string {
  const configuredBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL?.trim();
  if (configuredBaseUrl && configuredBaseUrl.length > 0) {
    return configuredBaseUrl.replace(/\/+$/, "");
  }

  return "http://127.0.0.1:8000";
}
