---
name: tanstack-query-hook-builder
description: >-
  Build typed TanStack Query hooks and API functions for FastAPI endpoints using the project API contract and secure authentication patterns.
---

# Skill — TanStack Query Hook Builder

## When to use

Any remote read/write to FastAPI: products, cart, wishlist, orders, checkout, reviews, admin queues and settings.

## Before coding

1. Read `docs/API_CONTRACT.md`.
2. Confirm exact endpoint, HTTP method, DTO, response, error and auth/CSRF requirements in OpenAPI.
3. Identify affected query keys and sensitive-data classification.
4. Follow existing repository hook pattern. Reference screenshots show a separated API function and typed hook; adapt safely, do not copy readable-cookie token extraction.

## Folder convention

```text
src/
  lib/api/client.ts
  lib/query/query-client.ts
  lib/query/query-keys.ts
  types/api/<domain>.ts
  hooks/api/<domain>/use-<action>.ts
```

Keep DTO and API functions in the repository's established equivalent location if it already exists.

## Simple, Human-Writable Hook Pattern (Preferred)

Keep API hooks direct, flat, and easy to read in one file (`src/lib/hooks/api/<domain>/<action>.ts`):

- Define clear request and response interfaces/types at the top.
- Write one plain `async` `fetch*` function using `fetch(...)`, `await response.json()`, and `if (!response.ok) throw new Error(...)`.
- Avoid heavy runtime `isRecord` guard chains or custom `ApiRequestError` class hierarchies unless a screen explicitly needs field-level error objects.
- Never log passwords, OTPs, or auth tokens in `console.error`.

```ts
import { useMutation } from "@tanstack/react-query";

export interface LoginData {
  email: string;
  password: string;
}

export interface LoginResponse {
  access_token: string;
  refresh_token: string;
  token_type: string;
  user: User;
}

const fetchLogin = async (formData: LoginData): Promise<LoginResponse> => {
  const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;
  const response = await fetch(`${baseUrl}/api/v1/users/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(formData),
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const errorMessage =
      data?.detail || data?.message || "Login failed. Please try again.";
    throw new Error(errorMessage);
  }

  return data;
};

export const useLogin = () => {
  return useMutation<LoginResponse, Error, LoginData>({
    mutationKey: ["login"],
    mutationFn: fetchLogin,
  });
};
```

## API client shape (for shared helpers when needed)

```ts
export async function apiRequest<TResponse>(
  path: string,
  init: RequestInit = {},
): Promise<TResponse> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers: {
      Accept: "application/json",
      ...(init.body ? { "Content-Type": "application/json" } : {}),
      ...init.headers,
    },
    // Add credentials: "include" only after backend cookie/CORS/CSRF setup is confirmed.
    signal: init.signal,
  });

  if (response.status === 204) return undefined as TResponse;

  const responseBody: unknown = await response.json().catch(() => null);
  if (!response.ok) {
    throw toApiError(response.status, responseBody);
  }
  return responseBody as TResponse;
}
```

This is a shape example, not a confirmed API response envelope. Avoid unsafe casts in production; narrow response/error schema using the actual OpenAPI contract. Do not add `credentials: include` or bearer headers without an approved auth decision.

## Query hook example

```ts
export function useProduct(slug: string) {
  return useQuery({
    queryKey: queryKeys.products.detail(slug),
    queryFn: ({ signal }) => getProduct(slug, signal),
    enabled: slug.length > 0,
  });
}
```

## Mutation hook example

```ts
export function useAddCartItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: addCartItem,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.cart.all });
    },
  });
}
```

## Rules

- Query keys are centralized, stable and non-sensitive.
- Pass AbortSignal through fetch.
- Handle 204, invalid JSON and API errors.
- Mutations invalidate all dependent queries; optimistic updates only with rollback.
- Do not optimistically set payment success, stock quantity or risk decision.
- No phone/address/OTP/token/recovery token in URL or query key.
- Avoid retrying non-idempotent writes unless API supports idempotency.
- Do not duplicate remote data in Zustand.
- Include MSW tests for success, empty, validation error, unauthorized, rate limit and network failure as relevant.

## Screenshot reference adaptation

The supplied examples show `fetchUsers`, `changePassword`, `fetchLogin`, typed payloads and `useQuery`/`useMutation`. Keep the separation and typed approach. Improve security: no JavaScript parsing of `document.cookie` for auth tokens; use the approved HttpOnly-cookie/BFF or explicitly approved token strategy.
