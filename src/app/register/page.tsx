import type { Metadata } from "next";
import RegisterComponent from "@/components/Register/RegisterComponent";

export const metadata: Metadata = {
  title: "Create Account",
  description: "Create a customer account at Atelier Dhaka.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function RegisterPage() {
  return <RegisterComponent />;
}
