export type OrderStatus =
  | "PENDING_PAYMENT"
  | "CONFIRMED"
  | "PROCESSING"
  | "SHIPPED"
  | "DELIVERED"
  | "PAYMENT_FAILED"
  | "CANCELLED";

export type DeliveryZone = "INSIDE_DHAKA" | "OUTSIDE_DHAKA";

export type PaymentMethod = "COD" | "SSLCOMMERZ";

export type PaymentStatus = "UNPAID" | "PAID" | "FAILED" | "REFUNDED";

export interface ShippingAddressSnapshot {
  full_name: string;
  phone: string;
  district: string;
  area: string;
  address_line: string;
}

export interface OrderCheckoutItemInput {
  variant_id: number;
  quantity: number;
}

export interface OrderCreatePayload {
  address_id?: number | null;
  shipping_address_snapshot?: ShippingAddressSnapshot | null;
  delivery_zone: DeliveryZone;
  payment_method: PaymentMethod;
  coupon_code?: string | null;
  items?: OrderCheckoutItemInput[] | null;
  notes?: string | null;
}

export interface OrderItem {
  id: number;
  order_id: number;
  product_id: number;
  variant_id: number;
  product_title: string;
  sku: string;
  size: string;
  color: string;
  unit_price: string;
  quantity: number;
  line_total: string;
  created_at: string;
}

export interface Order {
  id: number;
  order_number: string;
  user_id: number | null;
  shipping_address_snapshot: Record<string, unknown>;
  delivery_zone: DeliveryZone;
  coupon_code: string | null;
  subtotal: string;
  discount_amount: string;
  delivery_fee: string;
  total_amount: string;
  payment_method: PaymentMethod;
  payment_status: PaymentStatus;
  status: OrderStatus;
  notes: string | null;
  items: OrderItem[];
  created_at: string;
  updated_at: string;
}

export interface OrderAdminListParams {
  status?: OrderStatus | null;
  skip?: number;
  limit?: number;
}

export interface OrderStatusUpdatePayload {
  status: OrderStatus;
}
