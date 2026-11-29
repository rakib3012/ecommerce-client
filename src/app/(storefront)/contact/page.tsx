import type { Metadata } from "next";
import { ContactForm } from "@/components/storefront/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Atelier Dhaka for sizing help, order tracking, and customer support.",
};

export default function ContactPage() {
  return <ContactForm />;
}
