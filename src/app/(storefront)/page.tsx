import type { Metadata } from "next";
import { HomeHero } from "@/components/storefront/home-hero";

export const metadata: Metadata = {
  title: "Home",
  description:
    "Explore curated seasonal apparel and fashion essentials at Atelier Dhaka.",
};

export default function StorefrontHomePage() {
  return <HomeHero />;
}
