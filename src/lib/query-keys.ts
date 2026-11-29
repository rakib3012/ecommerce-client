import type { ProductListParams } from "@/lib/types/product";
import type { OrderAdminListParams } from "@/lib/types/order";
import type { UserListParams } from "@/lib/types/user";

export const queryKeys = {
  auth: {
    all: ["auth"] as const,
    me: () => [...queryKeys.auth.all, "me"] as const,
  },
  categories: {
    all: ["categories"] as const,
    list: () => [...queryKeys.categories.all, "list"] as const,
  },
  products: {
    all: ["products"] as const,
    lists: () => [...queryKeys.products.all, "list"] as const,
    list: (filters: ProductListParams) =>
      [...queryKeys.products.lists(), filters] as const,
    detail: (slug: string) =>
      [...queryKeys.products.all, "detail", slug] as const,
    byId: (productId: number) =>
      [...queryKeys.products.all, "by-id", productId] as const,
    images: (productId: number) =>
      [...queryKeys.products.all, "images", productId] as const,
    attributes: (productId: number) =>
      [...queryKeys.products.all, "attributes", productId] as const,
    variants: (productId: number, activeOnly = false) =>
      [...queryKeys.products.all, "variants", productId, activeOnly] as const,
    allVariants: (activeOnly = true) =>
      [...queryKeys.products.all, "all-variants", activeOnly] as const,
    lowStockVariants: (skip = 0, limit = 50) =>
      [...queryKeys.products.all, "low-stock-variants", skip, limit] as const,
  },
  cart: {
    all: ["cart"] as const,
    detail: () => [...queryKeys.cart.all, "detail"] as const,
    items: () => [...queryKeys.cart.all, "items"] as const,
  },
  wishlist: {
    all: ["wishlist"] as const,
    list: () => [...queryKeys.wishlist.all, "list"] as const,
  },
  users: {
    all: ["users"] as const,
    lists: () => [...queryKeys.users.all, "list"] as const,
    list: (filters: UserListParams) =>
      [...queryKeys.users.lists(), filters] as const,
    detail: (userId: number) =>
      [...queryKeys.users.all, "detail", userId] as const,
  },
  orders: {
    all: ["orders"] as const,
    myList: () => [...queryKeys.orders.all, "my-list"] as const,
    adminLists: () => [...queryKeys.orders.all, "admin-list"] as const,
    adminList: (filters: OrderAdminListParams) =>
      [...queryKeys.orders.adminLists(), filters] as const,
    detail: (orderId: number) =>
      [...queryKeys.orders.all, "detail", orderId] as const,
  },
} as const;
