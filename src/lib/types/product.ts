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

export interface ProductCreatePayload {
  category_id: number;
  title: string;
  slug: string;
  description?: string | null;
  fabric?: string | null;
  base_price: number | string;
  sale_price?: number | string | null;
  is_active?: boolean;
}

export interface ProductUpdatePayload {
  category_id?: number | null;
  title?: string | null;
  slug?: string | null;
  description?: string | null;
  fabric?: string | null;
  base_price?: number | string | null;
  sale_price?: number | string | null;
  is_active?: boolean | null;
}

export interface ProductImage {
  id: number;
  product_id: number;
  variant_id: number | null;
  image_url: string;
  alt_text: string | null;
  display_order: number;
  is_primary: boolean;
  created_at: string;
}

export interface ProductImageCreatePayload {
  product_id: number;
  variant_id?: number | null;
  image_url: string;
  alt_text?: string | null;
  display_order?: number;
  is_primary?: boolean;
}

export interface ProductImageUpdatePayload {
  variant_id?: number | null;
  image_url?: string | null;
  alt_text?: string | null;
  display_order?: number | null;
  is_primary?: boolean | null;
}

export interface ProductAttribute {
  id: number;
  product_id: number;
  attribute_name: string;
  attribute_value: string;
  display_order: number;
  created_at: string;
}

export interface ProductAttributeCreatePayload {
  product_id: number;
  attribute_name: string;
  attribute_value: string;
  display_order?: number;
}

export interface ProductAttributeUpdatePayload {
  attribute_name?: string | null;
  attribute_value?: string | null;
  display_order?: number | null;
}

export interface ProductVariant {
  id: number;
  product_id: number;
  sku: string;
  size: string;
  color: string;
  color_hex: string | null;
  price_override: string | null;
  stock: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface ProductVariantCreatePayload {
  product_id: number;
  sku: string;
  size: string;
  color: string;
  color_hex?: string | null;
  price_override?: number | string | null;
  stock?: number;
  is_active?: boolean;
}

export interface ProductVariantUpdatePayload {
  sku?: string | null;
  size?: string | null;
  color?: string | null;
  color_hex?: string | null;
  price_override?: number | string | null;
  stock?: number | null;
  is_active?: boolean | null;
}

export interface ProductVariantListParams {
  product_id?: number;
  size?: string;
  color?: string;
  in_stock?: boolean;
  active_only?: boolean;
  skip?: number;
  limit?: number;
}
