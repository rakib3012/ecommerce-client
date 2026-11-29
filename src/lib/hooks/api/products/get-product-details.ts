import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "@/lib/query-keys";
import { getApiBaseUrl } from "@/lib/types/auth";
import type { ProductAttribute, ProductImage } from "@/lib/types/product";

export const fetchPublicProductImages = async (
  productId: number,
  signal?: AbortSignal
): Promise<ProductImage[]> => {
  const url = `${getApiBaseUrl()}/api/v1/product-images/?product_id=${productId}&limit=100`;
  const response = await fetch(url, {
    method: "GET",
    headers: { Accept: "application/json" },
    signal,
  });

  if (!response.ok) {
    throw new Error("Failed to load product images.");
  }

  return (await response.json()) as ProductImage[];
};

export const fetchAllPublicProductImages = async (
  signal?: AbortSignal
): Promise<ProductImage[]> => {
  const url = `${getApiBaseUrl()}/api/v1/product-images/?limit=100`;
  const response = await fetch(url, {
    method: "GET",
    headers: { Accept: "application/json" },
    signal,
  });

  if (!response.ok) {
    return [];
  }

  return (await response.json()) as ProductImage[];
};

export const fetchPublicProductAttributes = async (
  productId: number,
  signal?: AbortSignal
): Promise<ProductAttribute[]> => {
  const url = `${getApiBaseUrl()}/api/v1/product-attributes/?product_id=${productId}&limit=100`;
  const response = await fetch(url, {
    method: "GET",
    headers: { Accept: "application/json" },
    signal,
  });

  if (!response.ok) {
    throw new Error("Failed to load product attributes.");
  }

  return (await response.json()) as ProductAttribute[];
};

export function usePublicProductImages(productId: number | null) {
  return useQuery<ProductImage[], Error>({
    queryKey: queryKeys.products.images(productId ?? 0),
    queryFn: ({ signal }) => fetchPublicProductImages(productId ?? 0, signal),
    enabled: productId !== null && productId > 0,
  });
}

export function useAllPublicProductImages() {
  return useQuery<ProductImage[], Error>({
    queryKey: [...queryKeys.products.all, "all-images"] as const,
    queryFn: ({ signal }) => fetchAllPublicProductImages(signal),
    staleTime: 60 * 1000,
  });
}

export function usePublicProductAttributes(productId: number | null) {
  return useQuery<ProductAttribute[], Error>({
    queryKey: queryKeys.products.attributes(productId ?? 0),
    queryFn: ({ signal }) =>
      fetchPublicProductAttributes(productId ?? 0, signal),
    enabled: productId !== null && productId > 0,
  });
}
