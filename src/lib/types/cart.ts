export interface CartItemSummary {
  id: number;
  variant_id: number;
  quantity: number;
  created_at: string;
  updated_at: string;
}

export interface CartResponse {
  id: number;
  user_id: number | null;
  session_id: string | null;
  items: CartItemSummary[];
  created_at: string;
  updated_at: string;
}

export interface CartItemResponse {
  id: number;
  cart_id: number;
  variant_id: number;
  quantity: number;
  created_at: string;
  updated_at: string;
}

export interface CartItemCreatePayload {
  variant_id: number;
  quantity?: number;
}

export interface CartItemUpdatePayload {
  quantity: number;
}
