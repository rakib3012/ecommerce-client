export type ProductSortBy = "newest" | "price_asc" | "price_desc" | "rating";

export interface Product {
  id: number;
  category_id: number;
  title: string;
  slug: string;
  description: string | null;
  fabric: string | null;
  base_price: string;
  sale_price: string | null;
  is_active: boolean;
  rating_avg: string;
  rating_count: number;
  created_at: string;
  updated_at: string;
}

export interface ProductListParams {
  skip?: number;
  limit?: number;
  category_id?: number | null;
  search?: string;
  min_price?: string | number | null;
  max_price?: string | number | null;
  active_only?: boolean;
  sort_by?: ProductSortBy;
}
