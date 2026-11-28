import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Layers, MapPin, ShieldCheck, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Atelier Dhaka — contemporary fashion and apparel crafted for everyday comfort in Bangladesh.",
};

const BRAND_VALUES = [
  {
    icon: Layers,
    title: "Breathable Fabrics",
    description:
      "Selected cotton, linen blends, and structured weaves chosen for Bangladesh's climate and all-day comfort.",
  },
  {
    icon: ShieldCheck,
    title: "Honest Availability",
    description:
      "Live size and color stock accuracy with transparent pricing, delivery estimates, and zero hidden fees.",
  },
  {
    icon: MapPin,
    title: "Nationwide Reach",
    description:
      "Estimated 2-business-day delivery inside Dhaka and 4 business days across Bangladesh with COD and prepaid options.",
  },
];

export default function AboutPage() {
  return (
    <div className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-40 -z-10 flex justify-center blur-3xl"
      >
        <div className="h-72 w-[40rem] rounded-full bg-gradient-to-tr from-indigo-500/20 via-violet-500/15 to-cyan-400/20" />
      </div>

      <section className="mx-auto max-w-7xl px-4 pt-14 pb-16 sm:px-6 sm:pt-20 lg:px-8">
        <div className="max-w-3xl space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-xs font-semibold tracking-wide text-foreground uppercase shadow-xs">
            <Sparkles
              className="size-3.5 text-indigo-600 dark:text-indigo-400"
              aria-hidden="true"
            />
            <span>Our Story</span>
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Designed in Dhaka for modern everyday wardrobes.
          </h1>

          <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
            Atelier Dhaka brings together clean silhouettes, durable stitching,
            and climate-friendly textiles in a single-store fashion experience
            built around clarity, fair pricing, and dependable delivery across
            Bangladesh.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {BRAND_VALUES.map((valueItem) => {
            const IconComponent = valueItem.icon;
            return (
              <article
                key={valueItem.title}
                className="rounded-2xl border border-border bg-card p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-ring/50 hover:shadow-md"
              >
                <div className="flex size-11 items-center justify-center rounded-xl bg-secondary text-secondary-foreground">
                  <IconComponent className="size-5" aria-hidden="true" />
                </div>
                <h2 className="mt-4 text-lg font-semibold tracking-tight text-card-foreground">
                  {valueItem.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {valueItem.description}
                </p>
              </article>
            );
          })}
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-2xl border border-border bg-card p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="space-y-1">
            <h2 className="text-xl font-semibold tracking-tight text-card-foreground">
              Have a question about sizing or an order?
            </h2>
            <p className="text-sm text-muted-foreground">
              Explore the collection or reach out directly to our Dhaka support
              team.
            </p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Link
              href="/products"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-xs transition-opacity hover:opacity-90"
            >
              <span>Shop Collection</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-11 items-center justify-center rounded-xl border border-border bg-background px-5 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
