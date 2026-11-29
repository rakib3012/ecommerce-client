import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiProxyRequest } from "@/lib/api-client";
import { queryKeys } from "@/lib/query-keys";
import type {
  Product,
  ProductCreatePayload,
  ProductUpdatePayload,
} from "@/lib/types/product";

export interface UpdateProductInput {
  productId: number;
  payload: ProductUpdatePayload;
}

const createProduct = async (
  payload: ProductCreatePayload
): Promise<Product> => {
  return apiProxyRequest<Product>(
    "/v1/products/",
    {
      method: "POST",
      body: JSON.stringify(payload),
    },
    "Failed to create product."
  );
};

const updateProduct = async ({
  productId,
  payload,
}: UpdateProductInput): Promise<Product> => {
  return apiProxyRequest<Product>(
    `/v1/products/${productId}`,
    {
      method: "PATCH",
      body: JSON.stringify(payload),
    },
    "Failed to update product."
  );
};

const deleteProduct = async (productId: number): Promise<void> => {
  return apiProxyRequest<void>(
    `/v1/products/${productId}`,
    {
      method: "DELETE",
    },
    "Failed to delete product."
  );
};

export function useCreateProduct() {
  const queryClient = useQueryClient();

  return useMutation<Product, Error, ProductCreatePayload>({
    mutationKey: ["create-product"],
    mutationFn: createProduct,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.products.all });
    },
  });
}

export function useUpdateProduct() {
  const queryClient = useQueryClient();

  return useMutation<Product, Error, UpdateProductInput>({
    mutationKey: ["update-product"],
    mutationFn: updateProduct,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.products.all });
    },
  });
}

export function useDeleteProduct() {
  const queryClient = useQueryClient();

  return useMutation<void, Error, number>({
    mutationKey: ["delete-product"],
    mutationFn: deleteProduct,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.products.all });
    },
  });
}
