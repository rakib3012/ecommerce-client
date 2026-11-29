import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiProxyRequest } from "@/lib/api-client";
import { queryKeys } from "@/lib/query-keys";
import type {
  Product,
  ProductAttribute,
  ProductAttributeCreatePayload,
  ProductImage,
  ProductImageCreatePayload,
  ProductImageUpdatePayload,
} from "@/lib/types/product";

export const createProductImage = async (
  payload: ProductImageCreatePayload
): Promise<ProductImage> => {
  return apiProxyRequest<ProductImage>(
    "/v1/product-images/",
    {
      method: "POST",
      body: JSON.stringify(payload),
    },
    "Failed to add product image."
  );
};

export const updateProductImage = async (
  imageId: number,
  payload: ProductImageUpdatePayload
): Promise<ProductImage> => {
  return apiProxyRequest<ProductImage>(
    `/v1/product-images/${imageId}`,
    {
      method: "PATCH",
      body: JSON.stringify(payload),
    },
    "Failed to update product image."
  );
};

export const deleteProductImage = async (imageId: number): Promise<void> => {
  return apiProxyRequest<void>(
    `/v1/product-images/${imageId}`,
    { method: "DELETE" },
    "Failed to remove product image."
  );
};

export const createProductAttribute = async (
  payload: ProductAttributeCreatePayload
): Promise<ProductAttribute> => {
  return apiProxyRequest<ProductAttribute>(
    "/v1/product-attributes/",
    {
      method: "POST",
      body: JSON.stringify(payload),
    },
    "Failed to add product attribute."
  );
};

export const deleteProductAttribute = async (
  attributeId: number
): Promise<void> => {
  return apiProxyRequest<void>(
    `/v1/product-attributes/${attributeId}`,
    { method: "DELETE" },
    "Failed to remove product attribute."
  );
};

export function useProductById(productId: number | null) {
  return useQuery<Product, Error>({
    queryKey: queryKeys.products.byId(productId ?? 0),
    queryFn: ({ signal }) =>
      apiProxyRequest<Product>(
        `/v1/products/${productId}`,
        { method: "GET", signal },
        "Failed to load product."
      ),
    enabled: productId !== null && productId > 0,
  });
}

export function useProductImages(productId: number | null) {
  return useQuery<ProductImage[], Error>({
    queryKey: queryKeys.products.images(productId ?? 0),
    queryFn: ({ signal }) =>
      apiProxyRequest<ProductImage[]>(
        `/v1/product-images/?product_id=${productId}&limit=100`,
        { method: "GET", signal },
        "Failed to load product images."
      ),
    enabled: productId !== null && productId > 0,
  });
}

export function useProductAttributes(productId: number | null) {
  return useQuery<ProductAttribute[], Error>({
    queryKey: queryKeys.products.attributes(productId ?? 0),
    queryFn: ({ signal }) =>
      apiProxyRequest<ProductAttribute[]>(
        `/v1/product-attributes/?product_id=${productId}&limit=100`,
        { method: "GET", signal },
        "Failed to load product attributes."
      ),
    enabled: productId !== null && productId > 0,
  });
}

export function useDeleteProductImage(productId: number) {
  const queryClient = useQueryClient();
  return useMutation<void, Error, number>({
    mutationKey: ["delete-product-image", productId],
    mutationFn: deleteProductImage,
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: queryKeys.products.images(productId),
      });
    },
  });
}

export function useDeleteProductAttribute(productId: number) {
  const queryClient = useQueryClient();
  return useMutation<void, Error, number>({
    mutationKey: ["delete-product-attribute", productId],
    mutationFn: deleteProductAttribute,
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: queryKeys.products.attributes(productId),
      });
    },
  });
}
