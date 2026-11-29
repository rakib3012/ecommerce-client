"use client";

import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useDeleteProduct } from "@/lib/hooks/api/products/mutate-product";
import type { Product } from "@/lib/types/product";

interface DeleteProductDialogProps {
  productToDelete: Product | null;
  onClose: () => void;
}

export function DeleteProductDialog({
  productToDelete,
  onClose,
}: DeleteProductDialogProps) {
  const deleteProductMutation = useDeleteProduct();

  const handleConfirmDelete = async () => {
    if (!productToDelete) {
      return;
    }

    try {
      await deleteProductMutation.mutateAsync(productToDelete.id);
      onClose();
    } catch {
      // Displayed inline via deleteProductMutation.error
    }
  };

  return (
    <Dialog
      open={productToDelete !== null}
      onOpenChange={(nextOpen) => !nextOpen && onClose()}
    >
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Delete Product</DialogTitle>
          <DialogDescription>
            Are you sure you want to delete{" "}
            <span className="font-semibold text-foreground">
              {productToDelete?.title}
            </span>
            ? This action cannot be undone.
          </DialogDescription>
        </DialogHeader>

        {deleteProductMutation.error ? (
          <div
            role="alert"
            className="mt-4 rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm font-medium text-destructive"
          >
            {deleteProductMutation.error.message}
          </div>
        ) : null}

        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            disabled={deleteProductMutation.isPending}
            onClick={onClose}
            className="min-h-10 rounded-xl"
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="destructive"
            disabled={deleteProductMutation.isPending}
            onClick={() => void handleConfirmDelete()}
            className="min-h-10 rounded-xl"
          >
            {deleteProductMutation.isPending ? (
              <>
                <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                <span>Deleting...</span>
              </>
            ) : (
              <span>Delete product</span>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
