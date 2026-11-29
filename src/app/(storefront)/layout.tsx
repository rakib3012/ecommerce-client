import type { ReactNode } from "react";
import { Navbar } from "@/components/storefront/navbar";

export default function StorefrontLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />
      <main className="flex-1">{children}</main>
      <footer className="border-t border-border/60 bg-card/60">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-2 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p className="font-medium text-foreground">
            Atelier Dhaka — Contemporary Fashion &amp; Apparel
          </p>
          <p>Bangladesh Nationwide Delivery · Cash on Delivery &amp; Prepaid</p>
        </div>
      </footer>
    </div>
  );
}
