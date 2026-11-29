"use client";

import { useState } from "react";
import { Layers, Plus, Sparkles, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export interface DraftProductVariant {
  localKey: string;
  id?: number;
  sku: string;
  size: string;
  color: string;
  color_hex: string;
  price_override: string;
  stock: string;
  is_active: boolean;
}

interface ProductVariantsCardProps {
  productTitle: string;
  basePrice: string;
  variants: DraftProductVariant[];
  onAddVariant: (draft: Omit<DraftProductVariant, "localKey">) => void;
  onUpdateVariant: (
    localKey: string,
    patch: Partial<DraftProductVariant>
  ) => void;
  onRemoveVariant: (localKey: string) => void;
}

const HEX_COLOR_PATTERN = /^#[0-9A-Fa-f]{6}$/;
const QUICK_SIZE_OPTIONS = ["S", "M", "L", "XL", "XXL", "Free Size"] as const;

function toSkuToken(rawValue: string, fallback: string): string {
  const cleaned = rawValue
    .trim()
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return cleaned.slice(0, 12) || fallback;
}

export function buildSuggestedSku(
  productTitle: string,
  size: string,
  color: string,
  indexHint = 1
): string {
  const titlePart = toSkuToken(productTitle, "ITEM").slice(0, 8);
  const sizePart = toSkuToken(size, "STD").slice(0, 5);
  const colorPart = toSkuToken(color, "DEF").slice(0, 6);
  const suffix = String(indexHint).padStart(2, "0");
  return `${titlePart}-${sizePart}-${colorPart}-${suffix}`;
}

export function ProductVariantsCard({
  productTitle,
  basePrice,
  variants,
  onAddVariant,
  onUpdateVariant,
  onRemoveVariant,
}: ProductVariantsCardProps) {
  const [sku, setSku] = useState("");
  const [size, setSize] = useState("M");
  const [color, setColor] = useState("Black");
  const [colorHex, setColorHex] = useState("#1C1917");
  const [stock, setStock] = useState("10");
  const [priceOverride, setPriceOverride] = useState("");
  const [isActive, setIsActive] = useState(true);
  const [draftError, setDraftError] = useState<string | null>(null);

  const handleAutoSku = () => {
    setSku(buildSuggestedSku(productTitle, size, color, variants.length + 1));
    setDraftError(null);
  };

  const handleAddDraft = () => {
    const trimmedSize = size.trim();
    const trimmedColor = color.trim();
    const trimmedHex = colorHex.trim();
    const resolvedSku =
      sku.trim() ||
      buildSuggestedSku(
        productTitle,
        trimmedSize,
        trimmedColor,
        variants.length + 1
      );

    if (!trimmedSize) {
      setDraftError("Variant size is required (e.g., S, M, L, XL).");
      return;
    }
    if (!trimmedColor) {
      setDraftError("Variant color is required (e.g., Black, Ivory).");
      return;
    }
    if (trimmedHex && !HEX_COLOR_PATTERN.test(trimmedHex)) {
      setDraftError("Color hex must match #RRGGBB format (e.g., #1C1917).");
      return;
    }

    const parsedStock = Number.parseInt(stock, 10);
    if (Number.isNaN(parsedStock) || parsedStock < 0) {
      setDraftError("Stock must be 0 or greater.");
      return;
    }

    const trimmedOverride = priceOverride.trim();
    if (trimmedOverride) {
      const parsedOverride = Number.parseFloat(trimmedOverride);
      if (Number.isNaN(parsedOverride) || parsedOverride < 0) {
        setDraftError("Price override must be a valid non-negative number.");
        return;
      }
    }

    const duplicateSku = variants.some(
      (entry) => entry.sku.trim().toLowerCase() === resolvedSku.toLowerCase()
    );
    if (duplicateSku) {
      setDraftError(`SKU "${resolvedSku}" already exists in this product.`);
      return;
    }

    setDraftError(null);
    onAddVariant({
      sku: resolvedSku,
      size: trimmedSize,
      color: trimmedColor,
      color_hex: trimmedHex,
      price_override: trimmedOverride,
      stock: String(parsedStock),
      is_active: isActive,
    });

    setSku("");
    setPriceOverride("");
  };

  return (
    <div className="rounded-2xl border border-border/70 bg-card p-6 shadow-xs">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h2 className="flex items-center gap-2 text-base font-semibold tracking-tight text-foreground">
            <Layers className="size-4 text-primary" />
            Manage Stock &amp; Variants
          </h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Required by Cart &amp; Orders. Add SKU, size, color, and live stock
            counts.
          </p>
        </div>
        <span className="rounded-full bg-secondary px-2.5 py-0.5 text-[11px] font-medium text-secondary-foreground">
          {variants.length} variant{variants.length === 1 ? "" : "s"}
        </span>
      </div>

      <div className="mt-4 space-y-3 rounded-xl border border-border/70 bg-muted/25 p-4">
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <div className="mb-1 flex items-center justify-between gap-2">
              <label className="text-xs font-medium text-muted-foreground">
                SKU *
              </label>
              <button
                type="button"
                onClick={handleAutoSku}
                className="inline-flex items-center gap-1 text-[11px] font-medium text-primary hover:underline"
              >
                <Sparkles className="size-3" />
                Auto-SKU
              </button>
            </div>
            <Input
              value={sku}
              onChange={(event) => setSku(event.target.value)}
              placeholder={buildSuggestedSku(
                productTitle,
                size,
                color,
                variants.length + 1
              )}
              className="h-9 rounded-xl font-mono text-xs"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-muted-foreground">
              Stock Quantity *
            </label>
            <Input
              type="number"
              min={0}
              value={stock}
              onChange={(event) => setStock(event.target.value)}
              placeholder="10"
              className="h-9 rounded-xl text-xs"
            />
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-medium text-muted-foreground">
              Size *
            </label>
            <Input
              value={size}
              onChange={(event) => setSize(event.target.value)}
              placeholder="M"
              className="h-9 rounded-xl text-xs"
            />
            <div className="mt-1.5 flex flex-wrap gap-1">
              {QUICK_SIZE_OPTIONS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setSize(preset)}
                  className={cn(
                    "rounded-md border px-2 py-0.5 text-[10px] font-medium transition-colors",
                    size.trim().toLowerCase() === preset.toLowerCase()
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border/70 bg-background text-muted-foreground hover:text-foreground"
                  )}
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-muted-foreground">
              Color &amp; Swatch *
            </label>
            <div className="flex items-center gap-2">
              <Input
                value={color}
                onChange={(event) => setColor(event.target.value)}
                placeholder="Black"
                className="h-9 flex-1 rounded-xl text-xs"
              />
              <input
                type="color"
                aria-label="Pick swatch color"
                value={
                  HEX_COLOR_PATTERN.test(colorHex.trim())
                    ? colorHex.trim()
                    : "#1C1917"
                }
                onChange={(event) =>
                  setColorHex(event.target.value.toUpperCase())
                }
                className="h-9 w-9 cursor-pointer rounded-lg border border-border/70 bg-background p-0.5"
              />
              <Input
                value={colorHex}
                onChange={(event) => setColorHex(event.target.value)}
                placeholder="#1C1917"
                className="h-9 w-24 rounded-xl font-mono text-xs"
              />
            </div>
          </div>
        </div>

        <div className="grid items-end gap-3 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-medium text-muted-foreground">
              Price Override (৳ optional)
            </label>
            <Input
              type="number"
              min={0}
              step="0.01"
              value={priceOverride}
              onChange={(event) => setPriceOverride(event.target.value)}
              placeholder={
                basePrice ? `Base: ৳${basePrice}` : "Use product price"
              }
              className="h-9 rounded-xl text-xs"
            />
          </div>

          <div className="flex items-center justify-between gap-3">
            <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-foreground">
              <input
                type="checkbox"
                checked={isActive}
                onChange={(event) => setIsActive(event.target.checked)}
                className="size-4 rounded border-border accent-primary"
              />
              Variant active
            </label>

            <Button
              type="button"
              size="sm"
              variant="secondary"
              onClick={handleAddDraft}
              className="rounded-full"
            >
              <Plus className="size-3.5" />
              Add Variant
            </Button>
          </div>
        </div>

        {draftError ? (
          <p className="text-xs text-destructive">{draftError}</p>
        ) : null}
      </div>

      {variants.length > 0 ? (
        <div className="mt-4 space-y-2.5">
          {variants.map((variant) => {
            const parsedHex = HEX_COLOR_PATTERN.test(variant.color_hex.trim())
              ? variant.color_hex.trim()
              : null;
            return (
              <div
                key={variant.localKey}
                className="rounded-xl border border-border/70 bg-background/70 p-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {parsedHex ? (
                      <span
                        className="size-3.5 rounded-full border border-border/80"
                        style={{ backgroundColor: parsedHex }}
                      />
                    ) : null}
                    <span className="font-mono text-xs font-semibold text-foreground">
                      {variant.sku}
                    </span>
                    <span className="rounded-full bg-muted px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
                      {variant.size} · {variant.color}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <label className="inline-flex cursor-pointer items-center gap-1.5 text-[11px] text-muted-foreground">
                      <input
                        type="checkbox"
                        checked={variant.is_active}
                        onChange={(event) =>
                          onUpdateVariant(variant.localKey, {
                            is_active: event.target.checked,
                          })
                        }
                        className="size-3.5 rounded border-border accent-primary"
                      />
                      Active
                    </label>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      onClick={() => onRemoveVariant(variant.localKey)}
                      aria-label={`Remove variant ${variant.sku}`}
                      className="text-muted-foreground hover:text-destructive"
                    >
                      <Trash2 className="size-3.5" />
                    </Button>
                  </div>
                </div>

                <div className="mt-2.5 grid gap-2 sm:grid-cols-4">
                  <div>
                    <label className="mb-1 block text-[10px] font-medium text-muted-foreground">
                      SKU
                    </label>
                    <Input
                      value={variant.sku}
                      onChange={(event) =>
                        onUpdateVariant(variant.localKey, {
                          sku: event.target.value,
                        })
                      }
                      className="h-8 rounded-lg font-mono text-xs"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[10px] font-medium text-muted-foreground">
                      Size
                    </label>
                    <Input
                      value={variant.size}
                      onChange={(event) =>
                        onUpdateVariant(variant.localKey, {
                          size: event.target.value,
                        })
                      }
                      className="h-8 rounded-lg text-xs"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[10px] font-medium text-muted-foreground">
                      Stock
                    </label>
                    <Input
                      type="number"
                      min={0}
                      value={variant.stock}
                      onChange={(event) =>
                        onUpdateVariant(variant.localKey, {
                          stock: event.target.value,
                        })
                      }
                      className="h-8 rounded-lg text-xs"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[10px] font-medium text-muted-foreground">
                      Price Override
                    </label>
                    <Input
                      type="number"
                      min={0}
                      step="0.01"
                      value={variant.price_override}
                      onChange={(event) =>
                        onUpdateVariant(variant.localKey, {
                          price_override: event.target.value,
                        })
                      }
                      placeholder="Base"
                      className="h-8 rounded-lg text-xs"
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <p className="mt-3 rounded-xl border border-dashed border-border/80 bg-muted/20 px-4 py-3 text-xs text-muted-foreground">
          No variants added yet. Customers need at least one active in-stock
          variant to add this product to cart and place orders.
        </p>
      )}
    </div>
  );
}
