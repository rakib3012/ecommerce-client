import { z } from "zod";

const SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const productFormSchema = z.object({
  category_id: z
    .string()
    .trim()
    .min(1, "Category is required.")
    .refine(
      (value) => !Number.isNaN(Number(value)) && Number(value) > 0,
      "Please select a valid category."
    ),
  title: z
    .string()
    .trim()
    .min(1, "Product title is required.")
    .max(200, "Title must be 200 characters or fewer."),
  slug: z
    .string()
    .trim()
    .min(1, "Slug is required.")
    .max(220, "Slug must be 220 characters or fewer.")
    .regex(
      SLUG_REGEX,
      "Slug must contain lowercase letters, numbers, and hyphens only."
    ),
  description: z.string().trim().optional(),
  fabric: z
    .string()
    .trim()
    .max(120, "Fabric must be 120 characters or fewer.")
    .optional(),
  base_price: z
    .string()
    .trim()
    .min(1, "Base price is required.")
    .refine(
      (value) => !Number.isNaN(Number(value)) && Number(value) >= 0,
      "Base price must be 0 or greater."
    ),
  sale_price: z
    .string()
    .trim()
    .optional()
    .refine(
      (value) =>
        !value || (!Number.isNaN(Number(value)) && Number(value) >= 0),
      "Sale price must be 0 or greater."
    ),
  is_active: z.boolean(),
});

export type ProductFormValues = z.infer<typeof productFormSchema>;

export const userEditFormSchema = z.object({
  first_name: z
    .string()
    .trim()
    .min(1, "First name is required.")
    .max(100, "First name must be 100 characters or fewer."),
  last_name: z
    .string()
    .trim()
    .min(1, "Last name is required.")
    .max(100, "Last name must be 100 characters or fewer."),
  mobile: z
    .string()
    .trim()
    .min(1, "Mobile number is required.")
    .max(20, "Mobile number must be 20 characters or fewer."),
  role: z.enum(["CUSTOMER", "ADMIN", "OPERATOR"]),
  is_active: z.boolean(),
  is_verified: z.boolean(),
});

export type UserEditFormValues = z.infer<typeof userEditFormSchema>;

export const profileUpdateFormSchema = z.object({
  first_name: z
    .string()
    .trim()
    .min(1, "First name is required.")
    .max(100, "First name must be 100 characters or fewer."),
  last_name: z
    .string()
    .trim()
    .min(1, "Last name is required.")
    .max(100, "Last name must be 100 characters or fewer."),
  mobile: z
    .string()
    .trim()
    .min(1, "Mobile number is required.")
    .max(20, "Mobile number must be 20 characters or fewer."),
});

export type ProfileUpdateFormValues = z.infer<typeof profileUpdateFormSchema>;
