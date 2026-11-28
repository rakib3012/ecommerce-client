import type { Metadata } from "next";
import ContactComponent from "@/components/Contact/ContactComponent";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Atelier Dhaka for sizing help, order tracking, and customer support.",
};

export default function ContactPage() {
  return <ContactComponent />;
}
