"use client";

import * as React from "react";
import { ImagePlus, Info, Star, Trash2 } from "lucide-react";
import { SafeProductImage } from "@/components/shared/safe-product-image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export interface DraftProductImage {
  clientKey: string;
  persistedId?: number;
  imageUrl: string;
  altText: string;
  isPrimary: boolean;
}

interface ProductImageCardProps {
  images: DraftProductImage[];
  isDisabled: boolean;
  onAddImage: (imageUrl: string, altText: string) => void;
  onRemoveImage: (imageEntry: DraftProductImage) => void;
  onSelectPrimary: (imageEntry: DraftProductImage) => void;
}

export function ProductImageCard({
  images,
  isDisabled,
  onAddImage,
  onRemoveImage,
  onSelectPrimary,
}: ProductImageCardProps) {
  const [isUrlInputOpen, setIsUrlInputOpen] = React.useState(false);
  const [imageUrlInput, setImageUrlInput] = React.useState("");
  const [altTextInput, setAltTextInput] = React.useState("");
  const [urlErrorMessage, setUrlErrorMessage] = React.useState<string | null>(
    null
  );

  const handleConfirmAddImage = () => {
    const trimmedUrl = imageUrlInput.trim();
    if (!trimmedUrl) {
      setUrlErrorMessage("Please enter an image URL.");
      return;
    }

    if (trimmedUrl.length > 500) {
      setUrlErrorMessage("Image URL must be 500 characters or fewer.");
      return;
    }

    setUrlErrorMessage(null);
    onAddImage(trimmedUrl, altTextInput.trim());
    setImageUrlInput("");
    setAltTextInput("");
    setIsUrlInputOpen(false);
  };

  return (
    <section className="rounded-2xl border border-border/60 bg-card p-6 shadow-xs">
      <div className="flex items-center gap-2">
        <h2 className="text-base font-semibold text-card-foreground">
          Product Image
        </h2>
        <span
          title="Add product image URLs (HTTPS or relative asset URLs). The primary image highlights first."
          className="text-muted-foreground"
        >
          <Info className="size-4" aria-hidden="true" />
        </span>
      </div>

      {/* Preview grid matching reference design */}
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
        <button
          type="button"
          disabled={isDisabled}
          onClick={() => setIsUrlInputOpen((previousOpen) => !previousOpen)}
          className={cn(
            "flex aspect-square flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-accent bg-accent/10 p-3 text-center transition-colors hover:bg-accent/20 disabled:opacity-50",
            isUrlInputOpen && "ring-2 ring-ring"
          )}
        >
          <ImagePlus
            className="size-6 text-foreground/70"
            aria-hidden="true"
          />
          <span className="text-xs font-semibold text-foreground">
            Add Image URL
          </span>
        </button>

        {images.map((imageEntry) => (
          <div
            key={imageEntry.clientKey}
            className="group relative flex aspect-square items-center justify-center overflow-hidden rounded-2xl border border-border/60 bg-muted"
          >
            <SafeProductImage
              src={imageEntry.imageUrl}
              alt={imageEntry.altText || "Product preview"}
              fallbackText="Invalid Image URL"
              className="transition-transform duration-300 group-hover:scale-105"
            />

            <div className="absolute inset-x-0 top-0 flex items-center justify-between p-2">
              <button
                type="button"
                disabled={isDisabled}
                onClick={() => onSelectPrimary(imageEntry)}
                title={
                  imageEntry.isPrimary
                    ? "Primary image"
                    : "Set as primary image"
                }
                className={cn(
                  "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold backdrop-blur-xs transition-colors",
                  imageEntry.isPrimary
                    ? "bg-foreground text-background"
                    : "bg-background/85 text-foreground hover:bg-background"
                )}
              >
                <Star
                  className={cn(
                    "size-3",
                    imageEntry.isPrimary && "fill-current"
                  )}
                  aria-hidden="true"
                />
                <span>{imageEntry.isPrimary ? "Primary" : "Set"}</span>
              </button>
            </div>

            <div className="absolute inset-0 flex items-center justify-center bg-black/35 opacity-0 transition-opacity group-hover:opacity-100">
              <Button
                type="button"
                variant="secondary"
                size="xs"
                disabled={isDisabled}
                onClick={() => onRemoveImage(imageEntry)}
                className="gap-1 rounded-lg bg-card px-2.5 py-1 text-xs font-semibold text-destructive shadow-sm hover:bg-card"
              >
                <Trash2 className="size-3" aria-hidden="true" />
                <span>Remove</span>
              </Button>
            </div>
          </div>
        ))}
      </div>

      {/* Inline URL entry panel */}
      {isUrlInputOpen ? (
        <div className="mt-4 space-y-3 rounded-xl border border-border/60 bg-background p-4">
          <div className="space-y-1.5">
            <label
              htmlFor="product-image-url-input"
              className="text-xs font-semibold text-foreground"
            >
              Image URL
            </label>
            <Input
              id="product-image-url-input"
              type="url"
              value={imageUrlInput}
              onChange={(changeEvent) =>
                setImageUrlInput(changeEvent.target.value)
              }
              placeholder="https://example.com/images/t-shirt-front.jpg"
              disabled={isDisabled}
              className="h-10 rounded-xl bg-card text-sm"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="product-image-alt-input"
              className="text-xs font-semibold text-foreground"
            >
              Alt Text (Optional)
            </label>
            <Input
              id="product-image-alt-input"
              value={altTextInput}
              onChange={(changeEvent) =>
                setAltTextInput(changeEvent.target.value)
              }
              placeholder="Front view of cotton t-shirt"
              disabled={isDisabled}
              className="h-10 rounded-xl bg-card text-sm"
            />
          </div>

          {urlErrorMessage ? (
            <p className="text-xs font-medium text-destructive">
              {urlErrorMessage}
            </p>
          ) : null}

          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => {
                setIsUrlInputOpen(false);
                setUrlErrorMessage(null);
              }}
              className="rounded-xl"
            >
              Cancel
            </Button>
            <Button
              type="button"
              size="sm"
              onClick={handleConfirmAddImage}
              className="rounded-xl bg-accent font-semibold text-accent-foreground hover:opacity-90"
            >
              Add Image
            </Button>
          </div>
        </div>
      ) : null}
    </section>
  );
}
