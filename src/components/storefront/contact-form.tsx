"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const contactSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name."),
  email: z
    .string()
    .trim()
    .min(1, "Email address is required.")
    .email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .min(10, "Please enter a valid phone number.")
    .max(15, "Phone number must be 15 characters or fewer."),
  subject: z.string().trim().min(3, "Please enter a subject."),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters long."),
});

type ContactFormValues = z.infer<typeof contactSchema>;

const CONTACT_CHANNELS = [
  {
    icon: MapPin,
    label: "Studio & Dispatch",
    value: "Banani, Dhaka 1213, Bangladesh",
  },
  {
    icon: Phone,
    label: "Customer Care",
    value: "+880 1700-000000",
  },
  {
    icon: Mail,
    label: "Email Support",
    value: "support@atelierdhaka.com",
  },
  {
    icon: Clock,
    label: "Support Hours",
    value: "Saturday – Thursday, 10:00 AM – 8:00 PM BST",
  },
];

export function ContactForm() {
  const [submittedSummary, setSubmittedSummary] = React.useState<string | null>(
    null
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    },
  });

  const handleContactSubmit = (formValues: ContactFormValues) => {
    setSubmittedSummary(
      `Thank you, ${formValues.fullName}. Your message regarding "${formValues.subject}" has been recorded for our support team.`
    );
    reset();
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-20 lg:px-8">
      <div className="max-w-2xl space-y-3">
        <p className="text-xs font-semibold tracking-widest text-muted-foreground uppercase">
          Get in Touch
        </p>
        <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
          Contact Atelier Dhaka
        </h1>
        <p className="text-base leading-relaxed text-muted-foreground">
          Questions about sizing, order delivery, or returns? Send us a message
          and our team will respond during business hours.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          {CONTACT_CHANNELS.map((channel) => {
            const IconComponent = channel.icon;
            return (
              <div
                key={channel.label}
                className="flex items-start gap-4 rounded-2xl border border-border/60 bg-card p-5 shadow-xs"
              >
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-secondary text-secondary-foreground">
                  <IconComponent className="size-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                    {channel.label}
                  </p>
                  <p className="mt-1 text-sm font-medium text-card-foreground">
                    {channel.value}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="rounded-2xl border border-border/60 bg-card p-6 shadow-xs sm:p-8 lg:col-span-7">
          <h2 className="text-xl font-semibold tracking-tight text-card-foreground">
            Send us a message
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Fill out the form below and we will get back to you soon.
          </p>

          {submittedSummary ? (
            <div
              role="status"
              className="mt-5 flex items-start gap-3 rounded-xl border border-border/60 bg-secondary px-4 py-3 text-sm font-medium text-secondary-foreground"
            >
              <CheckCircle2
                className="mt-0.5 size-4 shrink-0"
                aria-hidden="true"
              />
              <span>{submittedSummary}</span>
            </div>
          ) : null}

          <form
            onSubmit={handleSubmit(handleContactSubmit)}
            noValidate
            className="mt-6 space-y-4"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="contact-name" className="text-sm font-medium">
                  Full name
                </Label>
                <Input
                  id="contact-name"
                  type="text"
                  placeholder="Rakib Uzzaman"
                  aria-invalid={Boolean(errors.fullName)}
                  className="min-h-11 rounded-xl bg-background text-base md:text-sm"
                  {...register("fullName")}
                />
                {errors.fullName?.message ? (
                  <p className="text-xs font-medium text-destructive">
                    {errors.fullName.message}
                  </p>
                ) : null}
              </div>

              <div className="space-y-2">
                <Label htmlFor="contact-phone" className="text-sm font-medium">
                  Phone number
                </Label>
                <Input
                  id="contact-phone"
                  type="tel"
                  placeholder="017XXXXXXXX"
                  aria-invalid={Boolean(errors.phone)}
                  className="min-h-11 rounded-xl bg-background text-base md:text-sm"
                  {...register("phone")}
                />
                {errors.phone?.message ? (
                  <p className="text-xs font-medium text-destructive">
                    {errors.phone.message}
                  </p>
                ) : null}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="contact-email" className="text-sm font-medium">
                  Email address
                </Label>
                <Input
                  id="contact-email"
                  type="email"
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  className="min-h-11 rounded-xl bg-background text-base md:text-sm"
                  {...register("email")}
                />
                {errors.email?.message ? (
                  <p className="text-xs font-medium text-destructive">
                    {errors.email.message}
                  </p>
                ) : null}
              </div>

              <div className="space-y-2">
                <Label
                  htmlFor="contact-subject"
                  className="text-sm font-medium"
                >
                  Subject
                </Label>
                <Input
                  id="contact-subject"
                  type="text"
                  placeholder="Order inquiry or sizing help"
                  aria-invalid={Boolean(errors.subject)}
                  className="min-h-11 rounded-xl bg-background text-base md:text-sm"
                  {...register("subject")}
                />
                {errors.subject?.message ? (
                  <p className="text-xs font-medium text-destructive">
                    {errors.subject.message}
                  </p>
                ) : null}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="contact-message" className="text-sm font-medium">
                Message
              </Label>
              <textarea
                id="contact-message"
                rows={4}
                placeholder="Tell us how we can help..."
                aria-invalid={Boolean(errors.message)}
                className="w-full rounded-xl border border-input bg-background px-3 py-2.5 text-base transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-invalid:border-destructive md:text-sm"
                {...register("message")}
              />
              {errors.message?.message ? (
                <p className="text-xs font-medium text-destructive">
                  {errors.message.message}
                </p>
              ) : null}
            </div>

            <Button
              type="submit"
              disabled={isSubmitting}
              className="min-h-11 w-full rounded-xl bg-accent text-base font-semibold text-accent-foreground shadow-xs transition-opacity hover:opacity-90 sm:w-auto sm:px-8"
            >
              <Send className="size-4" aria-hidden="true" />
              <span>Send message</span>
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
