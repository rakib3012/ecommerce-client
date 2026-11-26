import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Categories",
  description: "Explore apparel categories at Atelier Dhaka.",
};

export default function CategoriesPage() {
  return (
    <section className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-semibold tracking-tight text-foreground">
        Categories
      </h1>
      <p className="max-w-2xl text-base text-muted-foreground">
        Category collections will appear here once connected to the catalog
        endpoint.
      </p>
    </section>
  );
}
