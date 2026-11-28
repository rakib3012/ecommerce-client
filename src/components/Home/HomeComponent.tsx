import Link from "next/link";
import {
  ArrowRight,
  Layers,
  ShieldCheck,
  Sparkles,
  Truck,
} from "lucide-react";

const COLLECTION_HIGHLIGHTS = [
  {
    tag: "Essentials",
    title: "Tailored Everyday Wear",
    description:
      "Clean-cut linen shirts, structured trousers, and breathable cotton staples.",
    href: "/products",
  },
  {
    tag: "Outerwear",
    title: "Modern Layering",
    description:
      "Lightweight overshirts and structured jackets built for versatile styling.",
    href: "/products",
  },
  {
    tag: "Accessories",
    title: "Finishing Touches",
    description:
      "Minimalist leather goods and everyday carry designed to last.",
    href: "/products",
  },
];

const SERVICE_PILLARS = [
  {
    icon: Truck,
    title: "Bangladesh Delivery",
    detail:
      "Estimated 2 business days inside Dhaka and 4 business days nationwide.",
  },
  {
    icon: ShieldCheck,
    title: "Verified Checkout",
    detail:
      "Cash on Delivery and SSLCommerz prepaid options with transparent totals.",
  },
  {
    icon: Layers,
    title: "Size & Variant Clarity",
    detail:
      "Live size and color stock accuracy before you add items to your bag.",
  },
];

export default function HomeComponent() {
  return (
    <div className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-40 -z-10 flex justify-center overflow-hidden blur-3xl"
      >
        <div className="h-80 w-[44rem] rounded-full bg-gradient-to-tr from-indigo-500/25 via-violet-500/20 to-cyan-400/25 dark:from-indigo-600/30 dark:via-violet-500/25 dark:to-cyan-500/20" />
      </div>

      <section className="mx-auto max-w-7xl px-4 pt-14 pb-16 sm:px-6 sm:pt-20 sm:pb-24 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-xs font-semibold tracking-wide text-foreground uppercase shadow-xs">
            <Sparkles className="size-3.5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
            <span>New Season Drop · Bangladesh</span>
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
            Modern silhouettes crafted for everyday confidence.
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Discover elevated fashion essentials with breathable natural
            fabrics, sharp tailoring, and seamless doorstep delivery across
            Bangladesh.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/products"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-7 text-base font-semibold text-primary-foreground shadow-sm transition-all hover:opacity-90 sm:w-auto"
            >
              <span>Explore Collection</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href="/register"
              className="inline-flex min-h-12 w-full items-center justify-center rounded-full border border-border bg-card px-7 text-base font-semibold text-card-foreground transition-colors hover:bg-muted sm:w-auto"
            >
              Create Account
            </Link>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-5 md:grid-cols-3">
          {COLLECTION_HIGHLIGHTS.map((collection) => (
            <Link
              key={collection.title}
              href={collection.href}
              className="group flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-ring/50 hover:shadow-md"
            >
              <div>
                <span className="inline-flex rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">
                  {collection.tag}
                </span>
                <h2 className="mt-4 text-xl font-semibold tracking-tight text-card-foreground">
                  {collection.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {collection.description}
                </p>
              </div>
              <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-foreground transition-colors group-hover:text-blue-600 dark:group-hover:text-blue-400">
                <span>Browse category</span>
                <ArrowRight
                  className="size-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-t border-border bg-muted/40">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
          {SERVICE_PILLARS.map((pillar) => {
            const IconComponent = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5"
              >
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                  <IconComponent className="size-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-card-foreground">
                    {pillar.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {pillar.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
