---
name: form-validation
description: >-
  Build type-safe forms using React Hook Form, Zod, @hookform/resolvers/zod, shadcn/ui Base UI inputs, and TanStack Query mutations.
---

# Skill — Form Handling & Zod Validation

## Stack & Conventions
- **Form State:** `react-hook-form`
- **Validation:** `zod` + `@hookform/resolvers/zod`
- **UI Primitives:** Installed shadcn/ui `Input`, `Label`, `Button` (`src/components/ui/`)
- **Accessibility:** `min-h-11` touch targets, `text-base md:text-sm`, `aria-invalid`, `role="alert"` for server errors, and `noValidate` on `<form>` so Zod owns validation messages.
- **No Single-Letter Variables:** Use `formValues`, `submitEvent`, `fieldError`.

## Standard Pattern

1. **Define Zod schema in `src/lib/schemas/<domain>.ts`:**
```ts
import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().trim().min(1, "Email is required.").email("Invalid email."),
  password: z.string().min(6, "Password must be at least 6 characters."),
});

export type LoginFormValues = z.infer<typeof loginSchema>;
```

2. **Wire `useForm` + `zodResolver` in the Client Component:**
```tsx
const {
  register,
  handleSubmit,
  formState: { errors, isSubmitting },
} = useForm<LoginFormValues>({
  resolver: zodResolver(loginSchema),
  defaultValues: { email: "", password: "" },
});
```

3. **Disable inputs and submit button during `isSubmitting || mutation.isPending`** to prevent duplicate submissions, and display `mutation.error?.message` in a `role="alert"` banner.
