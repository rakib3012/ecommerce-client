import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shop",
  description: "Browse seasonal apparel and fashion essentials at Atelier Dhaka.",
};

export default function ProductsPage() {
  return (
    <section className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-semibold tracking-tight text-foreground">
        Shop Collection
      </h1>
      <p className="max-w-2xl text-base text-muted-foreground">
        Catalog browsing will appear here once connected to the product
        endpoint.
      </p>
    </section>
  );
}
