import { z } from "zod";

export const checkoutAddressSchema = z.object({
  phone: z
    .string()
    .trim()
    .min(10, "Mobile number must be at least 10 digits.")
    .max(20, "Mobile number must be 20 characters or fewer.")
    .regex(/^[0-9+\-\s]+$/, "Please enter a valid Bangladesh mobile number."),
  full_name: z
    .string()
    .trim()
    .min(2, "Recipient full name is required.")
    .max(120, "Name must be 120 characters or fewer."),
  district: z
    .string()
    .trim()
    .min(2, "District is required.")
    .max(80, "District must be 80 characters or fewer."),
  area: z
    .string()
    .trim()
    .min(2, "Area / Thana is required.")
    .max(100, "Area must be 100 characters or fewer."),
  address_line: z
    .string()
    .trim()
    .min(5, "Full delivery address is required.")
    .max(300, "Address must be 300 characters or fewer."),
  delivery_zone: z.enum(["INSIDE_DHAKA", "OUTSIDE_DHAKA"]),
  coupon_code: z
    .string()
    .trim()
    .max(60, "Coupon code must be 60 characters or fewer.")
    .optional(),
  notes: z
    .string()
    .trim()
    .max(1000, "Order notes must be 1000 characters or fewer.")
    .optional(),
});

export type CheckoutAddressFormValues = z.infer<typeof checkoutAddressSchema>;
