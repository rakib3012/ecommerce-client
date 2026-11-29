"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { Loader2, Plus, RefreshCw, Save } from "lucide-react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ProductAttributesCard,
  type DraftProductAttribute,
} from "@/components/admin/products/product-attributes-card";
import {
  ProductImageCard,
  type DraftProductImage,
} from "@/components/admin/products/product-image-card";
import {
  ProductVariantsCard,
  type DraftProductVariant,
} from "@/components/admin/products/product-variants-card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { Category } from "@/lib/hooks/api/categories/get-categories";
import { useCategories } from "@/lib/hooks/api/categories/get-categories";
import {
  useCreateProduct,
  useUpdateProduct,
} from "@/lib/hooks/api/products/mutate-product";
import {
  createProductAttribute,
  createProductImage,
  deleteProductAttribute,
  deleteProductImage,
  updateProductImage,
  useProductAttributes,
  useProductById,
  useProductImages,
} from "@/lib/hooks/api/products/product-media-attributes";
import {
  createProductVariant,
  deleteProductVariant,
  updateProductVariant,
  useAdminProductVariants,
} from "@/lib/hooks/api/products/product-variants";
import { queryKeys } from "@/lib/query-keys";
import {
  productFormSchema,
  type ProductFormValues,
} from "@/lib/schemas/admin";
import type {
  Product,
  ProductAttribute,
  ProductImage,
  ProductVariant,
} from "@/lib/types/product";

interface ProductEditorFormProps {
  categories: Category[];
  editingProduct?: Product | null;
  initialImages?: ProductImage[];
  initialAttributes?: ProductAttribute[];
  initialVariants?: ProductVariant[];
}

function toKebabSlug(titleText: string): string {
  return titleText
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

function computeDiscountPercentage(
  basePriceInput: string,
  salePriceInput: string | undefined
): number | null {
  if (!salePriceInput) {
    return null;
  }
  const baseValue = Number(basePriceInput);
  const saleValue = Number(salePriceInput);
  if (
    Number.isNaN(baseValue) ||
    Number.isNaN(saleValue) ||
    baseValue <= 0 ||
    saleValue >= baseValue
  ) {
    return null;
  }
  return Math.round(((baseValue - saleValue) / baseValue) * 100);
}

function buildInitialImages(initialImages: ProductImage[]): DraftProductImage[] {
  return initialImages.map((imageRecord) => ({
    clientKey: `persisted-img-${imageRecord.id}`,
    persistedId: imageRecord.id,
    imageUrl: imageRecord.image_url,
    altText: imageRecord.alt_text ?? "",
    isPrimary: imageRecord.is_primary,
  }));
}

function buildInitialAttributes(
  initialAttributes: ProductAttribute[]
): DraftProductAttribute[] {
  return initialAttributes.map((attributeRecord) => ({
    clientKey: `persisted-attr-${attributeRecord.id}`,
    persistedId: attributeRecord.id,
    attributeName: attributeRecord.attribute_name,
    attributeValue: attributeRecord.attribute_value,
  }));
}

function buildInitialVariants(
  initialVariants: ProductVariant[]
): DraftProductVariant[] {
  return initialVariants.map((variantRecord) => ({
    localKey: `persisted-var-${variantRecord.id}`,
    id: variantRecord.id,
    sku: variantRecord.sku,
    size: variantRecord.size,
    color: variantRecord.color,
    color_hex: variantRecord.color_hex ?? "",
    price_override: variantRecord.price_override ?? "",
    stock: String(variantRecord.stock),
    is_active: variantRecord.is_active,
  }));
}

function resolveInitialParentId(
  categories: Category[],
  categoryId: number | undefined
): string {
  if (!categoryId) {
    const firstRoot =
      categories.find((category) => category.parent_id === null) ??
      categories[0];
    return firstRoot ? String(firstRoot.id) : "";
  }
  const matchedCategory = categories.find(
    (category) => category.id === categoryId
  );
  if (matchedCategory?.parent_id) {
    return String(matchedCategory.parent_id);
  }
  return String(categoryId);
}

function ProductEditorForm({
  categories,
  editingProduct = null,
  initialImages = [],
  initialAttributes = [],
  initialVariants = [],
}: ProductEditorFormProps) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const createProductMutation = useCreateProduct();
  const updateProductMutation = useUpdateProduct();

  const isEditing = editingProduct !== null;

  const [images, setImages] = React.useState<DraftProductImage[]>(() =>
    buildInitialImages(initialImages)
  );
  const [removedImageIds, setRemovedImageIds] = React.useState<number[]>([]);
  const [attributes, setAttributes] = React.useState<DraftProductAttribute[]>(
    () => buildInitialAttributes(initialAttributes)
  );
  const [removedAttributeIds, setRemovedAttributeIds] = React.useState<
    number[]
  >([]);
  const [variants, setVariants] = React.useState<DraftProductVariant[]>(() =>
    buildInitialVariants(initialVariants)
  );
  const [removedVariantIds, setRemovedVariantIds] = React.useState<number[]>(
    []
  );
  const [submissionError, setSubmissionError] = React.useState<string | null>(
    null
  );
  const [isSavingExtras, setIsSavingExtras] = React.useState(false);

  const rootCategories = categories.filter(
    (category) => category.parent_id === null
  );
  const displayParentCategories =
    rootCategories.length > 0 ? rootCategories : categories;

  const initialParentId = resolveInitialParentId(
    categories,
    editingProduct?.category_id
  );
  const [selectedParentCategoryId, setSelectedParentCategoryId] =
    React.useState<string>(initialParentId);

  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors, isSubmitting },
  } = useForm<ProductFormValues>({
    resolver: zodResolver(productFormSchema),
    defaultValues: {
      category_id: editingProduct
        ? String(editingProduct.category_id)
        : initialParentId,
      title: editingProduct?.title ?? "",
      slug: editingProduct?.slug ?? "",
      description: editingProduct?.description ?? "",
      fabric: editingProduct?.fabric ?? "",
      base_price: editingProduct?.base_price ?? "",
      sale_price: editingProduct?.sale_price ?? "",
      is_active: editingProduct?.is_active ?? true,
    },
  });

  const watchedTitle = useWatch({ control, name: "title" });
  const watchedBasePrice = useWatch({ control, name: "base_price" });
  const watchedSalePrice = useWatch({ control, name: "sale_price" });
  const watchedIsActive = useWatch({ control, name: "is_active" });

  const childCategories = categories.filter(
    (category) =>
      selectedParentCategoryId !== "" &&
      category.parent_id === Number(selectedParentCategoryId)
  );

  const discountPercentage = computeDiscountPercentage(
    watchedBasePrice ?? "",
    watchedSalePrice
  );

  const isPending =
    isSubmitting ||
    isSavingExtras ||
    createProductMutation.isPending ||
    updateProductMutation.isPending;

  const handleParentCategoryChange = (nextParentId: string) => {
    setSelectedParentCategoryId(nextParentId);
    const firstChild = categories.find(
      (category) => category.parent_id === Number(nextParentId)
    );
    setValue("category_id", firstChild ? String(firstChild.id) : nextParentId, {
      shouldValidate: true,
    });
  };

  const handleTitleChange = (
    changeEvent: React.ChangeEvent<HTMLInputElement>
  ) => {
    const nextTitle = changeEvent.target.value;
    setValue("title", nextTitle, { shouldValidate: true });
    if (!isEditing) {
      setValue("slug", toKebabSlug(nextTitle), { shouldValidate: true });
    }
  };

  const handleAddImage = (imageUrl: string, altText: string) => {
    setImages((previousImages) => [
      ...previousImages,
      {
        clientKey: `draft-img-${Date.now()}-${previousImages.length}`,
        imageUrl,
        altText,
        isPrimary: previousImages.length === 0,
      },
    ]);
  };

  const handleRemoveImage = (targetEntry: DraftProductImage) => {
    if (targetEntry.persistedId !== undefined) {
      const persistedId = targetEntry.persistedId;
      setRemovedImageIds((previousIds) => [...previousIds, persistedId]);
    }

    setImages((previousImages) => {
      const remaining = previousImages.filter(
        (imageEntry) => imageEntry.clientKey !== targetEntry.clientKey
      );
      if (targetEntry.isPrimary && remaining.length > 0) {
        remaining[0] = { ...remaining[0], isPrimary: true };
      }
      return remaining;
    });
  };

  const handleSelectPrimaryImage = (targetEntry: DraftProductImage) => {
    setImages((previousImages) =>
      previousImages.map((imageEntry) => ({
        ...imageEntry,
        isPrimary: imageEntry.clientKey === targetEntry.clientKey,
      }))
    );
  };

  const handleAddAttribute = (
    attributeName: string,
    attributeValue: string
  ) => {
    setAttributes((previousAttributes) => [
      ...previousAttributes,
      {
        clientKey: `draft-attr-${Date.now()}-${previousAttributes.length}`,
        attributeName,
        attributeValue,
      },
    ]);
  };

  const handleRemoveAttribute = (targetEntry: DraftProductAttribute) => {
    if (targetEntry.persistedId !== undefined) {
      const persistedId = targetEntry.persistedId;
      setRemovedAttributeIds((previousIds) => [...previousIds, persistedId]);
    }
    setAttributes((previousAttributes) =>
      previousAttributes.filter(
        (attributeEntry) => attributeEntry.clientKey !== targetEntry.clientKey
      )
    );
  };

  const handleAddVariant = (draft: Omit<DraftProductVariant, "localKey">) => {
    setVariants((previousVariants) => [
      ...previousVariants,
      {
        ...draft,
        localKey: `draft-var-${Date.now()}-${previousVariants.length}`,
      },
    ]);
  };

  const handleUpdateVariant = (
    localKey: string,
    patch: Partial<DraftProductVariant>
  ) => {
    setVariants((previousVariants) =>
      previousVariants.map((variantEntry) =>
        variantEntry.localKey === localKey
          ? { ...variantEntry, ...patch }
          : variantEntry
      )
    );
  };

  const handleRemoveVariant = (localKey: string) => {
    const targetVariant = variants.find((entry) => entry.localKey === localKey);
    if (targetVariant?.id !== undefined) {
      const persistedVariantId = targetVariant.id;
      setRemovedVariantIds((previousIds) => [
        ...previousIds,
        persistedVariantId,
      ]);
    }
    setVariants((previousVariants) =>
      previousVariants.filter((entry) => entry.localKey !== localKey)
    );
  };

  const persistProductAndRelations = async (
    formValues: ProductFormValues,
    overrideActive?: boolean
  ) => {
    setSubmissionError(null);
    setIsSavingExtras(true);

    const trimmedDescription = formValues.description?.trim() ?? "";
    const trimmedFabric = formValues.fabric?.trim() ?? "";
    const trimmedSalePrice = formValues.sale_price?.trim() ?? "";
    const effectiveCategoryId =
      Number(formValues.category_id) || Number(selectedParentCategoryId);

    const payload = {
      category_id: effectiveCategoryId,
      title: formValues.title.trim(),
      slug: formValues.slug.trim(),
      description: trimmedDescription.length > 0 ? trimmedDescription : null,
      fabric: trimmedFabric.length > 0 ? trimmedFabric : null,
      base_price: formValues.base_price.trim(),
      sale_price: trimmedSalePrice.length > 0 ? trimmedSalePrice : null,
      is_active:
        overrideActive !== undefined ? overrideActive : formValues.is_active,
    };

    try {
      const savedProduct = editingProduct
        ? await updateProductMutation.mutateAsync({
            productId: editingProduct.id,
            payload,
          })
        : await createProductMutation.mutateAsync(payload);

      await Promise.all([
        ...removedImageIds.map((imageId) => deleteProductImage(imageId)),
        ...removedAttributeIds.map((attributeId) =>
          deleteProductAttribute(attributeId)
        ),
        ...removedVariantIds.map((variantId) =>
          deleteProductVariant(variantId)
        ),
      ]);

      await Promise.all([
        ...images.map((imageEntry, positionIndex) => {
          if (imageEntry.persistedId !== undefined) {
            return updateProductImage(imageEntry.persistedId, {
              display_order: positionIndex,
              is_primary: imageEntry.isPrimary,
            });
          }
          return createProductImage({
            product_id: savedProduct.id,
            image_url: imageEntry.imageUrl,
            alt_text: imageEntry.altText || null,
            display_order: positionIndex,
            is_primary: imageEntry.isPrimary,
          });
        }),
        ...attributes
          .filter((attributeEntry) => attributeEntry.persistedId === undefined)
          .map((attributeEntry, positionIndex) =>
            createProductAttribute({
              product_id: savedProduct.id,
              attribute_name: attributeEntry.attributeName,
              attribute_value: attributeEntry.attributeValue,
              display_order: positionIndex,
            })
          ),
        ...variants.map((variantEntry) => {
          const parsedStock = Math.max(
            0,
            Number.parseInt(variantEntry.stock, 10) || 0
          );
          const trimmedHex = variantEntry.color_hex.trim();
          const normalizedHex = /^#[0-9A-Fa-f]{6}$/.test(trimmedHex)
            ? trimmedHex
            : null;
          const trimmedOverride = variantEntry.price_override.trim();
          const normalizedOverride =
            trimmedOverride.length > 0 ? trimmedOverride : null;

          if (variantEntry.id !== undefined) {
            return updateProductVariant(variantEntry.id, {
              sku: variantEntry.sku.trim(),
              size: variantEntry.size.trim(),
              color: variantEntry.color.trim(),
              color_hex: normalizedHex,
              price_override: normalizedOverride,
              stock: parsedStock,
              is_active: variantEntry.is_active,
            });
          }

          return createProductVariant({
            product_id: savedProduct.id,
            sku: variantEntry.sku.trim(),
            size: variantEntry.size.trim(),
            color: variantEntry.color.trim(),
            color_hex: normalizedHex,
            price_override: normalizedOverride,
            stock: parsedStock,
            is_active: variantEntry.is_active,
          });
        }),
      ]);

      await queryClient.invalidateQueries({ queryKey: queryKeys.products.all });
      router.push("/admin/products");
      router.refresh();
    } catch (caughtError) {
      setSubmissionError(
        caughtError instanceof Error
          ? caughtError.message
          : "Unable to save product."
      );
    } finally {
      setIsSavingExtras(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit((formValues) =>
        persistProductAndRelations(formValues)
      )}
      noValidate
      className="mx-auto max-w-6xl space-y-6"
    >
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          {isEditing ? "Edit Product" : "Add New Product"}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {isEditing
            ? "Update product details, pricing, images, and attributes."
            : "Add a new product to your store."}
        </p>
      </div>

      {submissionError ? (
        <div
          role="alert"
          className="rounded-2xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm font-medium text-destructive"
        >
          {submissionError}
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Left Column */}
        <div className="space-y-6">
          <section className="rounded-2xl border border-border/60 bg-card p-6 shadow-xs">
            <h2 className="text-base font-semibold text-card-foreground">
              Name and Description
            </h2>

            <div className="mt-4 space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="editor-product-title">Product Name</Label>
                <Input
                  id="editor-product-title"
                  placeholder="Premium Half Sleeve T-Shirt - Brooklyn Fleece"
                  disabled={isPending}
                  aria-invalid={Boolean(errors.title)}
                  className="h-11 rounded-xl bg-background"
                  {...register("title", { onChange: handleTitleChange })}
                />
                {errors.title?.message ? (
                  <p className="text-xs font-medium text-destructive">
                    {errors.title.message}
                  </p>
                ) : null}
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <Label htmlFor="editor-product-slug">URL Slug</Label>
                  <button
                    type="button"
                    onClick={() => {
                      const generatedSlug = toKebabSlug(watchedTitle ?? "");
                      if (generatedSlug) {
                        setValue("slug", generatedSlug, {
                          shouldValidate: true,
                        });
                      }
                    }}
                    className="text-xs font-medium text-muted-foreground underline underline-offset-2 hover:text-foreground"
                  >
                    Generate from name
                  </button>
                </div>
                <Input
                  id="editor-product-slug"
                  placeholder="premium-half-sleeve-t-shirt"
                  disabled={isPending}
                  aria-invalid={Boolean(errors.slug)}
                  className="h-10 rounded-xl bg-background font-mono text-xs"
                  {...register("slug")}
                />
                {errors.slug?.message ? (
                  <p className="text-xs font-medium text-destructive">
                    {errors.slug.message}
                  </p>
                ) : null}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="editor-product-description">
                  Product Description
                </Label>
                <Textarea
                  id="editor-product-description"
                  rows={5}
                  placeholder="Describe fit, fabric blend, colour, and care instructions..."
                  disabled={isPending}
                  className="min-h-32 rounded-xl bg-background"
                  {...register("description")}
                />
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-border/60 bg-card p-6 shadow-xs">
            <h2 className="text-base font-semibold text-card-foreground">
              Category
            </h2>

            <div className="mt-4 space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="editor-parent-category">Product Category</Label>
                <select
                  id="editor-parent-category"
                  value={selectedParentCategoryId}
                  disabled={isPending}
                  onChange={(changeEvent) =>
                    handleParentCategoryChange(changeEvent.target.value)
                  }
                  className="h-11 w-full rounded-xl border border-input bg-background px-3 text-sm text-foreground outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
                >
                  <option value="">Select category</option>
                  {displayParentCategories.map((category) => (
                    <option key={category.id} value={String(category.id)}>
                      {category.name}
                    </option>
                  ))}
                </select>
                {errors.category_id?.message ? (
                  <p className="text-xs font-medium text-destructive">
                    {errors.category_id.message}
                  </p>
                ) : null}
              </div>

              {childCategories.length > 0 ? (
                <div className="space-y-1.5">
                  <Label htmlFor="editor-sub-category">
                    Product Sub-Category
                  </Label>
                  <select
                    id="editor-sub-category"
                    disabled={isPending}
                    className="h-11 w-full rounded-xl border border-input bg-background px-3 text-sm text-foreground outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
                    {...register("category_id")}
                  >
                    <option value={selectedParentCategoryId}>
                      All under parent category
                    </option>
                    {childCategories.map((subCategory) => (
                      <option
                        key={subCategory.id}
                        value={String(subCategory.id)}
                      >
                        {subCategory.name}
                      </option>
                    ))}
                  </select>
                </div>
              ) : null}
            </div>
          </section>

          <ProductVariantsCard
            productTitle={watchedTitle ?? ""}
            basePrice={watchedBasePrice ?? ""}
            variants={variants}
            onAddVariant={handleAddVariant}
            onUpdateVariant={handleUpdateVariant}
            onRemoveVariant={handleRemoveVariant}
          />

          <ProductAttributesCard
            attributes={attributes}
            isDisabled={isPending}
            onAddAttribute={handleAddAttribute}
            onRemoveAttribute={handleRemoveAttribute}
          />
        </div>

        {/* Right Column */}
        <div className="flex flex-col justify-between gap-6">
          <div className="space-y-6">
            <section className="rounded-2xl border border-border/60 bg-card p-6 shadow-xs">
              <h2 className="text-base font-semibold text-card-foreground">
                Product Details
              </h2>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="editor-product-fabric">Fabric</Label>
                  <Input
                    id="editor-product-fabric"
                    placeholder="100% Cotton"
                    disabled={isPending}
                    aria-invalid={Boolean(errors.fabric)}
                    className="h-11 rounded-xl bg-background"
                    {...register("fabric")}
                  />
                  {errors.fabric?.message ? (
                    <p className="text-xs font-medium text-destructive">
                      {errors.fabric.message}
                    </p>
                  ) : null}
                </div>

                <div className="flex flex-col justify-end pb-1">
                  <label className="flex h-11 cursor-pointer items-center gap-2.5 rounded-xl border border-input bg-background px-3.5 text-sm font-medium text-foreground">
                    <Checkbox
                      checked={Boolean(watchedIsActive)}
                      onCheckedChange={(checkedState) =>
                        setValue("is_active", Boolean(checkedState))
                      }
                      disabled={isPending}
                    />
                    <span>Active in Storefront</span>
                  </label>
                </div>
              </div>
            </section>

            <section className="rounded-2xl border border-border/60 bg-card p-6 shadow-xs">
              <h2 className="text-base font-semibold text-card-foreground">
                Product Pricing
              </h2>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="editor-base-price">Base Price (৳)</Label>
                  <Input
                    id="editor-base-price"
                    type="number"
                    min={0}
                    step="0.01"
                    placeholder="1250"
                    disabled={isPending}
                    aria-invalid={Boolean(errors.base_price)}
                    className="h-11 rounded-xl bg-background"
                    {...register("base_price")}
                  />
                  {errors.base_price?.message ? (
                    <p className="text-xs font-medium text-destructive">
                      {errors.base_price.message}
                    </p>
                  ) : null}
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="editor-sale-price">
                    Sale Price (Optional)
                  </Label>
                  <Input
                    id="editor-sale-price"
                    type="number"
                    min={0}
                    step="0.01"
                    placeholder="990"
                    disabled={isPending}
                    aria-invalid={Boolean(errors.sale_price)}
                    className="h-11 rounded-xl bg-background"
                    {...register("sale_price")}
                  />
                  {errors.sale_price?.message ? (
                    <p className="text-xs font-medium text-destructive">
                      {errors.sale_price.message}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between rounded-xl border border-border/60 bg-background px-4 py-2.5 text-sm">
                <span className="text-muted-foreground">
                  Calculated Discount
                </span>
                <span className="font-semibold text-foreground">
                  {discountPercentage !== null
                    ? `${discountPercentage}% OFF`
                    : "No discount"}
                </span>
              </div>
            </section>

            <ProductImageCard
              images={images}
              isDisabled={isPending}
              onAddImage={handleAddImage}
              onRemoveImage={handleRemoveImage}
              onSelectPrimary={handleSelectPrimaryImage}
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              disabled={isPending}
              onClick={() =>
                void handleSubmit((formValues) =>
                  persistProductAndRelations(formValues, false)
                )()
              }
              className="min-h-11 gap-2 rounded-xl bg-card px-4 font-semibold"
            >
              <Save className="size-4" aria-hidden="true" />
              <span>Save as Draft</span>
            </Button>

            <div className="flex items-center gap-2.5">
              <Link
                href="/admin/products"
                className="inline-flex min-h-11 items-center justify-center rounded-xl border border-border/60 bg-card px-4 text-sm font-medium text-foreground transition-colors hover:bg-muted"
              >
                Cancel
              </Link>
              <Button
                type="submit"
                disabled={isPending}
                className="min-h-11 gap-2 rounded-xl bg-accent px-5 font-semibold text-accent-foreground hover:opacity-90"
              >
                {isPending ? (
                  <>
                    <Loader2
                      className="size-4 animate-spin"
                      aria-hidden="true"
                    />
                    <span>{isEditing ? "Saving..." : "Creating..."}</span>
                  </>
                ) : (
                  <>
                    <Plus className="size-4" aria-hidden="true" />
                    <span>{isEditing ? "Save Product" : "Add Product"}</span>
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}

export function AdminNewProductView() {
  const {
    data: categories,
    isLoading,
    isError,
    error,
    refetch,
  } = useCategories();

  if (isLoading) {
    return (
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="h-10 w-60 animate-pulse rounded-xl bg-card" />
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="h-96 animate-pulse rounded-2xl border border-border/60 bg-card" />
          <div className="h-96 animate-pulse rounded-2xl border border-border/60 bg-card" />
        </div>
      </div>
    );
  }

  if (isError || !categories) {
    return (
      <div
        role="alert"
        className="mx-auto flex max-w-xl flex-col items-center gap-3 rounded-2xl border border-destructive/40 bg-destructive/5 p-8 text-center"
      >
        <p className="text-sm font-medium text-destructive">
          {error?.message || "Failed to load categories."}
        </p>
        <Button
          type="button"
          variant="outline"
          onClick={() => void refetch()}
          className="gap-2 rounded-xl"
        >
          <RefreshCw className="size-4" aria-hidden="true" />
          <span>Retry</span>
        </Button>
      </div>
    );
  }

  return <ProductEditorForm key="new-product-form" categories={categories} />;
}

export function AdminEditProductView({ productId }: { productId: number }) {
  const categoriesQuery = useCategories();
  const productQuery = useProductById(productId);
  const imagesQuery = useProductImages(productId);
  const attributesQuery = useProductAttributes(productId);
  const variantsQuery = useAdminProductVariants(productId);

  const isLoading =
    categoriesQuery.isLoading ||
    productQuery.isLoading ||
    imagesQuery.isLoading ||
    attributesQuery.isLoading ||
    variantsQuery.isLoading;

  const isError = categoriesQuery.isError || productQuery.isError;
  const errorMessage =
    productQuery.error?.message || categoriesQuery.error?.message;

  if (isLoading) {
    return (
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="h-10 w-60 animate-pulse rounded-xl bg-card" />
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="h-96 animate-pulse rounded-2xl border border-border/60 bg-card" />
          <div className="h-96 animate-pulse rounded-2xl border border-border/60 bg-card" />
        </div>
      </div>
    );
  }

  if (isError || !productQuery.data || !categoriesQuery.data) {
    return (
      <div
        role="alert"
        className="mx-auto flex max-w-xl flex-col items-center gap-3 rounded-2xl border border-destructive/40 bg-destructive/5 p-8 text-center"
      >
        <p className="text-sm font-medium text-destructive">
          {errorMessage || "Unable to load product editor."}
        </p>
        <Button
          type="button"
          variant="outline"
          onClick={() => {
            void categoriesQuery.refetch();
            void productQuery.refetch();
            void variantsQuery.refetch();
          }}
          className="gap-2 rounded-xl"
        >
          <RefreshCw className="size-4" aria-hidden="true" />
          <span>Retry</span>
        </Button>
      </div>
    );
  }

  return (
    <ProductEditorForm
      key={`edit-${productQuery.data.id}-${productQuery.data.updated_at}`}
      categories={categoriesQuery.data}
      editingProduct={productQuery.data}
      initialImages={imagesQuery.data ?? []}
      initialAttributes={attributesQuery.data ?? []}
      initialVariants={variantsQuery.data ?? []}
    />
  );
}
