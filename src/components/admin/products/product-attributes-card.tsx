"use client";

import * as React from "react";
import { Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export interface DraftProductAttribute {
  clientKey: string;
  persistedId?: number;
  attributeName: string;
  attributeValue: string;
}

interface ProductAttributesCardProps {
  attributes: DraftProductAttribute[];
  isDisabled: boolean;
  onAddAttribute: (attributeName: string, attributeValue: string) => void;
  onRemoveAttribute: (attributeEntry: DraftProductAttribute) => void;
}

export function ProductAttributesCard({
  attributes,
  isDisabled,
  onAddAttribute,
  onRemoveAttribute,
}: ProductAttributesCardProps) {
  const [attributeNameInput, setAttributeNameInput] = React.useState("");
  const [attributeValueInput, setAttributeValueInput] = React.useState("");
  const [attributeError, setAttributeError] = React.useState<string | null>(
    null
  );

  const handleConfirmAddAttribute = () => {
    const trimmedName = attributeNameInput.trim();
    const trimmedValue = attributeValueInput.trim();

    if (!trimmedName || !trimmedValue) {
      setAttributeError("Both attribute name and value are required.");
      return;
    }

    setAttributeError(null);
    onAddAttribute(trimmedName, trimmedValue);
    setAttributeNameInput("");
    setAttributeValueInput("");
  };

  return (
    <section className="rounded-2xl border border-border/60 bg-card p-6 shadow-xs">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-base font-semibold text-card-foreground">
          Product Attributes
        </h2>
        <span className="text-xs text-muted-foreground">
          {attributes.length} {attributes.length === 1 ? "item" : "items"}
        </span>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label
            htmlFor="product-attribute-name"
            className="text-xs font-medium text-muted-foreground"
          >
            Attribute Name
          </label>
          <Input
            id="product-attribute-name"
            value={attributeNameInput}
            onChange={(changeEvent) =>
              setAttributeNameInput(changeEvent.target.value)
            }
            placeholder="Brand, Size, Color..."
            disabled={isDisabled}
            className="h-10 rounded-xl bg-background text-sm"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="product-attribute-value"
            className="text-xs font-medium text-muted-foreground"
          >
            Attribute Value
          </label>
          <div className="flex gap-2">
            <Input
              id="product-attribute-value"
              value={attributeValueInput}
              onChange={(changeEvent) =>
                setAttributeValueInput(changeEvent.target.value)
              }
              placeholder="Medium, Black & White..."
              disabled={isDisabled}
              className="h-10 rounded-xl bg-background text-sm"
            />
            <Button
              type="button"
              variant="outline"
              disabled={isDisabled}
              onClick={handleConfirmAddAttribute}
              aria-label="Add attribute"
              className="h-10 shrink-0 rounded-xl px-3"
            >
              <Plus className="size-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </div>

      {attributeError ? (
        <p className="mt-2 text-xs font-medium text-destructive">
          {attributeError}
        </p>
      ) : null}

      {attributes.length > 0 ? (
        <ul className="mt-4 space-y-2">
          {attributes.map((attributeEntry) => (
            <li
              key={attributeEntry.clientKey}
              className="flex items-center justify-between gap-3 rounded-xl border border-border/60 bg-background px-3.5 py-2 text-sm"
            >
              <div className="min-w-0">
                <span className="font-semibold text-foreground">
                  {attributeEntry.attributeName}:
                </span>{" "}
                <span className="text-muted-foreground">
                  {attributeEntry.attributeValue}
                </span>
              </div>
              <button
                type="button"
                disabled={isDisabled}
                onClick={() => onRemoveAttribute(attributeEntry)}
                aria-label={`Remove ${attributeEntry.attributeName}`}
                className="inline-flex size-7 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-destructive"
              >
                <X className="size-3.5" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-4 text-xs text-muted-foreground">
          Add attributes like Brand, Size, Color, or Fit notes.
        </p>
      )}
    </section>
  );
}
