import { useQuery } from "@tanstack/react-query";
import { getApiBaseUrl } from "@/lib/types/auth";

export interface Category {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  image_url: string | null;
  parent_id: number | null;
  display_order: number;
  is_active: boolean;
}

export const fetchCategories = async (
  signal?: AbortSignal
): Promise<Category[]> => {
  const url = `${getApiBaseUrl()}/api/v1/categories/`;
  const response = await fetch(url, {
    method: "GET",
    headers: { Accept: "application/json" },
    signal,
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const errorMessage =
      data?.detail || data?.message || "Failed to load categories.";
    throw new Error(errorMessage);
  }

  return data as Category[];
};

export const useCategories = () => {
  return useQuery<Category[], Error>({
    queryKey: ["categories"],
    queryFn: ({ signal }) => fetchCategories(signal),
    staleTime: 5 * 60 * 1000,
  });
};

