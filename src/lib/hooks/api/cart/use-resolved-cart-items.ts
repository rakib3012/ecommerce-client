import { useAllPublicProductImages } from "@/lib/hooks/api/products/get-product-details";
import { useProducts } from "@/lib/hooks/api/products/get-products";
import { useAllPublicProductVariants } from "@/lib/hooks/api/products/product-variants";
import type { CartItemSummary } from "@/lib/types/cart";
import type {
  Product,
  ProductVariant,
} from "@/lib/types/product";
import type { CartBagItem } from "@/stores/cart-store";

export interface ResolvedCartDisplay {
  title: string;
  slug: string | null;
  imageUrl: string | null;
  fabric: string | null;
  unitPrice: string;
  size: string | null;
  color: string | null;
  sku: string | null;
  stock: number | null;
  variant: ProductVariant | null;
  product: Product | null;
}

export function useResolvedCartCatalog(enabled = true) {
  const variantsQuery = useAllPublicProductVariants(enabled);
  const imagesQuery = useAllPublicProductImages();
  const productsQuery = useProducts({
    limit: 100,
    active_only: false,
  });

  const variantById = new Map<number, ProductVariant>();
  for (const variantRecord of variantsQuery.data ?? []) {
    variantById.set(variantRecord.id, variantRecord);
  }

  const productById = new Map<number, Product>();
  for (const productRecord of productsQuery.data ?? []) {
    productById.set(productRecord.id, productRecord);
  }

  const primaryImageByProductId = new Map<number, string>();
  const imageByVariantId = new Map<number, string>();
  for (const imageRecord of imagesQuery.data ?? []) {
    if (
      !primaryImageByProductId.has(imageRecord.product_id) ||
      imageRecord.is_primary
    ) {
      primaryImageByProductId.set(
        imageRecord.product_id,
        imageRecord.image_url
      );
    }
    if (
      typeof imageRecord.variant_id === "number" &&
      !imageByVariantId.has(imageRecord.variant_id)
    ) {
      imageByVariantId.set(imageRecord.variant_id, imageRecord.image_url);
    }
  }

  const resolveServerItem = (
    serverEntry: CartItemSummary,
    localItems: CartBagItem[]
  ): ResolvedCartDisplay => {
    const matchedLocal = localItems.find(
      (localEntry) => localEntry.variantId === serverEntry.variant_id
    );
    const matchedVariant = variantById.get(serverEntry.variant_id) ?? null;
    const matchedProduct = matchedVariant
      ? (productById.get(matchedVariant.product_id) ?? null)
      : null;

    const productPrice =
      matchedProduct?.sale_price &&
      Number(matchedProduct.sale_price) < Number(matchedProduct.base_price)
        ? matchedProduct.sale_price
        : matchedProduct?.base_price;

    const unitPrice =
      matchedVariant?.price_override &&
      !Number.isNaN(Number(matchedVariant.price_override))
        ? matchedVariant.price_override
        : productPrice ?? matchedLocal?.unitPrice ?? "0";

    const imageUrl =
      imageByVariantId.get(serverEntry.variant_id) ??
      (matchedProduct
        ? (primaryImageByProductId.get(matchedProduct.id) ?? null)
        : null) ??
      matchedLocal?.imageUrl ??
      null;

    return {
      title:
        matchedProduct?.title ??
        matchedLocal?.title ??
        `Variant #${serverEntry.variant_id}`,
      slug: matchedProduct?.slug ?? matchedLocal?.slug ?? null,
      imageUrl,
      fabric: matchedProduct?.fabric ?? matchedLocal?.fabric ?? null,
      unitPrice,
      size: matchedVariant?.size ?? matchedLocal?.selectedAttributes.Size ?? null,
      color:
        matchedVariant?.color ?? matchedLocal?.selectedAttributes.Color ?? null,
      sku: matchedVariant?.sku ?? matchedLocal?.selectedAttributes.SKU ?? null,
      stock: matchedVariant?.stock ?? null,
      variant: matchedVariant,
      product: matchedProduct,
    };
  };

  return {
    isLoading:
      variantsQuery.isLoading ||
      imagesQuery.isLoading ||
      productsQuery.isLoading,
    resolveServerItem,
  };
}
