import { Navbar } from "@/components/Navbar/Navbar";
import type { ReactNode } from "react";

export default function StorefrontLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">{children}</main>
      <footer className="border-t border-border bg-card/60">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-2 px-4 py-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p>Atelier Dhaka — Bangladesh Fashion &amp; Apparel</p>
          <p>Crafted for everyday wear.</p>
        </div>
      </footer>
    </div>
  );
}
