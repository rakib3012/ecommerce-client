import type { Metadata } from "next";
import HomeComponent from "@/components/Home/HomeComponent";

export const metadata: Metadata = {
  title: "Home",
  description:
    "Explore curated seasonal apparel and fashion essentials at Atelier Dhaka.",
};

export default function HomePage() {
  return <HomeComponent />;
}
