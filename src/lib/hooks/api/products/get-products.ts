import { useQuery } from "@tanstack/react-query";
import { getApiBaseUrl } from "@/lib/types/auth";
import type { Product, ProductListParams } from "@/lib/types/product";

export const fetchProducts = async (
  params: ProductListParams = {},
  signal?: AbortSignal
): Promise<Product[]> => {
  const searchParams = new URLSearchParams();

  searchParams.set("skip", String(params.skip ?? 0));
  searchParams.set("limit", String(params.limit ?? 20));
  searchParams.set("active_only", String(params.active_only ?? true));
  searchParams.set("sort_by", params.sort_by ?? "newest");

  if (params.category_id !== undefined && params.category_id !== null) {
    searchParams.set("category_id", String(params.category_id));
  }

  if (params.search && params.search.trim().length > 0) {
    searchParams.set("search", params.search.trim());
  }

  if (
    params.min_price !== undefined &&
    params.min_price !== null &&
    String(params.min_price).trim().length > 0
  ) {
    searchParams.set("min_price", String(params.min_price).trim());
  }

  if (
    params.max_price !== undefined &&
    params.max_price !== null &&
    String(params.max_price).trim().length > 0
  ) {
    searchParams.set("max_price", String(params.max_price).trim());
  }

  const url = `${getApiBaseUrl()}/api/v1/products/?${searchParams.toString()}`;
  const response = await fetch(url, {
    method: "GET",
    headers: { Accept: "application/json" },
    signal,
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const errorMessage =
      data?.detail || data?.message || "Failed to load products.";
    throw new Error(errorMessage);
  }

  return data as Product[];
};

export const useProducts = (params: ProductListParams = {}) => {
  return useQuery<Product[], Error>({
    queryKey: ["products", params],
    queryFn: ({ signal }) => fetchProducts(params, signal),
  });
};

export const fetchProductBySlug = async (
  slug: string,
  signal?: AbortSignal
): Promise<Product> => {
  const url = `${getApiBaseUrl()}/api/v1/products/slug/${encodeURIComponent(slug)}`;
  const response = await fetch(url, {
    method: "GET",
    headers: { Accept: "application/json" },
    signal,
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const errorMessage =
      data?.detail || data?.message || "Failed to load product details.";
    throw new Error(errorMessage);
  }

  return data as Product;
};

export const useProductBySlug = (slug: string) => {
  return useQuery<Product, Error>({
    queryKey: ["product", slug],
    queryFn: ({ signal }) => fetchProductBySlug(slug, signal),
    enabled: slug.trim().length > 0,
  });
};
