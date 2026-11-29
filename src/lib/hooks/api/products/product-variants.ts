import { useQuery } from "@tanstack/react-query";
import { apiProxyRequest } from "@/lib/api-client";
import { queryKeys } from "@/lib/query-keys";
import { getApiBaseUrl } from "@/lib/types/auth";
import type {
  ProductVariant,
  ProductVariantCreatePayload,
  ProductVariantListParams,
  ProductVariantUpdatePayload,
} from "@/lib/types/product";

function buildVariantQueryString(params: ProductVariantListParams): string {
  const searchParams = new URLSearchParams();
  if (typeof params.product_id === "number") {
    searchParams.set("product_id", String(params.product_id));
  }
  if (params.size) {
    searchParams.set("size", params.size);
  }
  if (params.color) {
    searchParams.set("color", params.color);
  }
  if (typeof params.in_stock === "boolean") {
    searchParams.set("in_stock", String(params.in_stock));
  }
  if (typeof params.active_only === "boolean") {
    searchParams.set("active_only", String(params.active_only));
  }
  if (typeof params.skip === "number") {
    searchParams.set("skip", String(params.skip));
  }
  if (typeof params.limit === "number") {
    searchParams.set("limit", String(params.limit));
  }
  return searchParams.toString();
}

export async function fetchPublicProductVariants(
  params: ProductVariantListParams = {}
): Promise<ProductVariant[]> {
  const queryString = buildVariantQueryString({
    active_only: params.active_only ?? true,
    limit: params.limit ?? 100,
    ...params,
  });
  const baseUrl = getApiBaseUrl();
  const response = await fetch(
    `${baseUrl}/api/v1/product-variants/${queryString ? `?${queryString}` : ""}`,
    { cache: "no-store" }
  );

  if (!response.ok) {
    return [];
  }

  const data = (await response.json()) as unknown;
  return Array.isArray(data) ? (data as ProductVariant[]) : [];
}

export function usePublicProductVariants(productId: number | null | undefined) {
  return useQuery({
    queryKey: queryKeys.products.variants(productId ?? 0, true),
    enabled: typeof productId === "number" && productId > 0,
    queryFn: () =>
      fetchPublicProductVariants({
        product_id: productId ?? undefined,
        active_only: true,
        limit: 100,
      }),
    staleTime: 30_000,
  });
}

export function useAllPublicProductVariants(enabled = true) {
  return useQuery({
    queryKey: queryKeys.products.allVariants(true),
    enabled,
    queryFn: () =>
      fetchPublicProductVariants({
        active_only: true,
        limit: 100,
      }),
    staleTime: 30_000,
  });
}

export function useAdminProductVariants(productId: number | null | undefined) {
  return useQuery({
    queryKey: queryKeys.products.variants(productId ?? 0, false),
    enabled: typeof productId === "number" && productId > 0,
    queryFn: async () => {
      const queryString = buildVariantQueryString({
        product_id: productId ?? undefined,
        active_only: false,
        limit: 100,
      });
      return apiProxyRequest<ProductVariant[]>(
        `/v1/product-variants?${queryString}`,
        { method: "GET" },
        "Failed to load product variants."
      );
    },
  });
}

export function useLowStockVariants(skip = 0, limit = 50, enabled = true) {
  return useQuery({
    queryKey: queryKeys.products.lowStockVariants(skip, limit),
    enabled,
    queryFn: () =>
      apiProxyRequest<ProductVariant[]>(
        `/v1/product-variants/admin/low-stock?skip=${skip}&limit=${limit}`,
        { method: "GET" },
        "Failed to load low-stock variants."
      ),
  });
}

export async function createProductVariant(
  payload: ProductVariantCreatePayload
): Promise<ProductVariant> {
  return apiProxyRequest<ProductVariant>(
    "/v1/product-variants",
    {
      method: "POST",
      body: JSON.stringify(payload),
    },
    "Failed to create product variant."
  );
}

export async function updateProductVariant(
  variantId: number,
  payload: ProductVariantUpdatePayload
): Promise<ProductVariant> {
  return apiProxyRequest<ProductVariant>(
    `/v1/product-variants/${variantId}`,
    {
      method: "PATCH",
      body: JSON.stringify(payload),
    },
    "Failed to update product variant."
  );
}

export async function deleteProductVariant(variantId: number): Promise<null> {
  return apiProxyRequest<null>(
    `/v1/product-variants/${variantId}`,
    { method: "DELETE" },
    "Failed to delete product variant."
  );
}
