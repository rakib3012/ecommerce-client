import Link from "next/link";
import {
  ArrowRight,
  Layers,
  ShieldCheck,
  Sparkles,
  Truck,
} from "lucide-react";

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

export function HomeHero() {
  return (
    <div className="relative overflow-hidden">
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-20 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          <div className="flex flex-col justify-between rounded-2xl border border-border/60 bg-card p-8 shadow-xs transition-all duration-200 hover:shadow-md md:col-span-7 md:p-10">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-secondary px-4 py-1.5 text-xs font-semibold tracking-wide text-secondary-foreground uppercase">
                <Sparkles className="size-3.5" aria-hidden="true" />
                <span>New Season · Bangladesh</span>
              </div>

              <h1 className="mt-6 text-4xl font-semibold tracking-tight text-card-foreground sm:text-5xl">
                Warm, tailored silhouettes crafted for everyday wear.
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                Discover breathable natural fabrics, sharp cuts, and effortless
                wardrobe staples designed for Bangladesh&apos;s climate.
              </p>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/shop"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-accent px-7 text-base font-semibold text-accent-foreground shadow-xs transition-opacity hover:opacity-90"
              >
                <span>Explore Collection</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link
                href="/register"
                className="inline-flex min-h-12 items-center justify-center rounded-xl border border-border/60 bg-background px-7 text-base font-semibold text-foreground transition-colors hover:bg-muted"
              >
                Create Account
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:col-span-5 md:grid-cols-1">
            <Link
              href="/shop"
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-border/60 bg-secondary p-6 shadow-xs transition-all duration-200 hover:shadow-md"
            >
              <span className="inline-flex w-fit rounded-full bg-card px-3 py-1 text-xs font-semibold text-card-foreground">
                Essentials
              </span>
              <div className="mt-6 transition-transform duration-500 group-hover:scale-[1.02]">
                <h2 className="text-xl font-semibold tracking-tight text-secondary-foreground">
                  Tailored Linen &amp; Cotton
                </h2>
                <p className="mt-1.5 text-sm text-secondary-foreground/80">
                  Clean-cut shirts, panjabis, and structured trousers built for
                  comfort.
                </p>
              </div>
            </Link>

            <div className="grid grid-cols-2 gap-6">
              <Link
                href="/shop"
                className="group flex flex-col justify-between rounded-2xl border border-border/60 bg-[var(--kpi-peach)] p-5 shadow-xs transition-all duration-200 hover:shadow-md"
              >
                <span className="text-xs font-semibold tracking-wider uppercase opacity-75">
                  Outerwear
                </span>
                <p className="mt-6 text-base font-semibold tracking-tight transition-transform duration-500 group-hover:scale-[1.03]">
                  Modern Layering
                </p>
              </Link>

              <Link
                href="/about"
                className="group flex flex-col justify-between rounded-2xl border border-border/60 bg-[var(--kpi-sky)] p-5 shadow-xs transition-all duration-200 hover:shadow-md"
              >
                <span className="text-xs font-semibold tracking-wider uppercase opacity-75">
                  Craft
                </span>
                <p className="mt-6 text-base font-semibold tracking-tight transition-transform duration-500 group-hover:scale-[1.03]">
                  Our Story
                </p>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border/60 bg-card/60">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
          {SERVICE_PILLARS.map((pillar) => {
            const IconComponent = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="flex items-start gap-4 rounded-2xl border border-border/60 bg-card p-6 shadow-xs"
              >
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-secondary text-secondary-foreground">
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
