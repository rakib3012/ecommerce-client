import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Heart, MapPin, ShoppingBag } from "lucide-react";
import { requirePermission } from "@/lib/auth/guards";

export const metadata: Metadata = {
  title: "My Dashboard",
  description: "Customer account overview, orders, and saved preferences.",
  robots: {
    index: false,
    follow: false,
  },
};

const CUSTOMER_CARDS = [
  {
    icon: ShoppingBag,
    title: "Recent Orders",
    value: "—",
    description:
      "No orders loaded yet. Browse the store to place your first order.",
    href: "/shop",
    cta: "Browse Shop",
  },
  {
    icon: Heart,
    title: "Saved Wishlist",
    value: "—",
    description: "Save your favorite pieces to revisit sizes and restocks.",
    href: "/shop",
    cta: "Explore Items",
  },
  {
    icon: MapPin,
    title: "Delivery Addresses",
    value: "—",
    description: "Manage your Dhaka and nationwide shipping addresses.",
    href: "/home",
    cta: "Back to Home",
  },
];

async function ProtectedUserDashboard() {
  const currentUser = await requirePermission(
    "customer:read",
    "/user/dashboard"
  );

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="space-y-1">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Welcome, {currentUser.first_name}
        </h1>
        <p className="text-sm text-muted-foreground">
          Manage your orders, delivery addresses, and account details.
        </p>
      </div>

      <section className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {CUSTOMER_CARDS.map((card) => {
          const IconComponent = card.icon;
          return (
            <article
              key={card.title}
              className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-xs"
            >
              <div>
                <div className="flex size-10 items-center justify-center rounded-xl bg-secondary text-secondary-foreground">
                  <IconComponent className="size-5" aria-hidden="true" />
                </div>
                <h2 className="mt-4 text-base font-semibold text-card-foreground">
                  {card.title}
                </h2>
                <p className="mt-1 text-2xl font-bold text-foreground">
                  {card.value}
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  {card.description}
                </p>
              </div>
              <Link
                href={card.href}
                className="mt-5 inline-flex min-h-10 items-center justify-center rounded-xl border border-border bg-background px-4 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
              >
                {card.cta}
              </Link>
            </article>
          );
        })}
      </section>
    </div>
  );
}

export default function UserDashboardPage() {
  return (
    <Suspense
      fallback={
        <div className="py-12 text-center text-sm text-muted-foreground">
          Loading dashboard...
        </div>
      }
    >
      <ProtectedUserDashboard />
    </Suspense>
  );
}
