"use client";

import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  checkoutAddressSchema,
  type CheckoutAddressFormValues,
} from "@/lib/schemas/checkout";
import { cn } from "@/lib/utils";

interface CheckoutAddressStepProps {
  initialValues: CheckoutAddressFormValues;
  onContinueToBilling: (addressValues: CheckoutAddressFormValues) => void;
}

export function CheckoutAddressStep({
  initialValues,
  onContinueToBilling,
}: CheckoutAddressStepProps) {
  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors },
  } = useForm<CheckoutAddressFormValues>({
    resolver: zodResolver(checkoutAddressSchema),
    defaultValues: initialValues,
  });

  const selectedDeliveryZone = useWatch({
    control,
    name: "delivery_zone",
  });

  return (
    <section className="rounded-2xl border border-border/60 bg-card p-6 shadow-xs sm:p-8">
      <div className="flex items-start gap-3 border-b border-border/60 pb-5">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-secondary text-secondary-foreground">
          <MapPin className="size-5" aria-hidden="true" />
        </div>
        <div>
          <h2 className="text-xl font-semibold tracking-tight text-card-foreground">
            Delivery Address
          </h2>
          <p className="mt-0.5 text-sm text-muted-foreground">
            Enter your phone number and shipping address to proceed to billing
            details.
          </p>
        </div>
      </div>

      <form
        onSubmit={handleSubmit(onContinueToBilling)}
        noValidate
        className="mt-6 space-y-5"
      >
        {/* Phone first per checkout standard */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="checkout-phone">Mobile Number</Label>
            <Input
              id="checkout-phone"
              type="tel"
              autoComplete="tel"
              placeholder="017XXXXXXXX"
              aria-invalid={Boolean(errors.phone)}
              className="h-11 rounded-xl bg-background"
              {...register("phone")}
            />
            {errors.phone?.message ? (
              <p className="text-xs font-medium text-destructive">
                {errors.phone.message}
              </p>
            ) : null}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="checkout-full-name">Full Name</Label>
            <Input
              id="checkout-full-name"
              autoComplete="name"
              placeholder="Rakib Hasan"
              aria-invalid={Boolean(errors.full_name)}
              className="h-11 rounded-xl bg-background"
              {...register("full_name")}
            />
            {errors.full_name?.message ? (
              <p className="text-xs font-medium text-destructive">
                {errors.full_name.message}
              </p>
            ) : null}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="checkout-district">District</Label>
            <Input
              id="checkout-district"
              placeholder="Dhaka"
              aria-invalid={Boolean(errors.district)}
              className="h-11 rounded-xl bg-background"
              {...register("district")}
            />
            {errors.district?.message ? (
              <p className="text-xs font-medium text-destructive">
                {errors.district.message}
              </p>
            ) : null}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="checkout-area">Area / Thana</Label>
            <Input
              id="checkout-area"
              placeholder="Dhanmondi / Banani"
              aria-invalid={Boolean(errors.area)}
              className="h-11 rounded-xl bg-background"
              {...register("area")}
            />
            {errors.area?.message ? (
              <p className="text-xs font-medium text-destructive">
                {errors.area.message}
              </p>
            ) : null}
          </div>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="checkout-address-line">Street Address / House</Label>
          <Input
            id="checkout-address-line"
            autoComplete="street-address"
            placeholder="House 12, Road 4, Block B"
            aria-invalid={Boolean(errors.address_line)}
            className="h-11 rounded-xl bg-background"
            {...register("address_line")}
          />
          {errors.address_line?.message ? (
            <p className="text-xs font-medium text-destructive">
              {errors.address_line.message}
            </p>
          ) : null}
        </div>

        <div className="space-y-2">
          <Label>Delivery Zone</Label>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {(
              [
                {
                  value: "INSIDE_DHAKA",
                  title: "Inside Dhaka",
                  eta: "Estimated 2 business days",
                },
                {
                  value: "OUTSIDE_DHAKA",
                  title: "Outside Dhaka",
                  eta: "Estimated 4 business days",
                },
              ] as const
            ).map((zoneOption) => {
              const isSelected = selectedDeliveryZone === zoneOption.value;
              return (
                <button
                  key={zoneOption.value}
                  type="button"
                  onClick={() =>
                    setValue("delivery_zone", zoneOption.value, {
                      shouldValidate: true,
                    })
                  }
                  className={cn(
                    "flex flex-col items-start rounded-xl border p-4 text-left transition-all",
                    isSelected
                      ? "border-foreground bg-secondary/70 ring-2 ring-ring"
                      : "border-border/60 bg-background hover:bg-muted/50"
                  )}
                >
                  <span className="text-sm font-semibold text-foreground">
                    {zoneOption.title}
                  </span>
                  <span className="mt-0.5 text-xs text-muted-foreground">
                    {zoneOption.eta}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="checkout-coupon">Coupon Code (Optional)</Label>
            <Input
              id="checkout-coupon"
              placeholder="SPRING10"
              className="h-11 rounded-xl bg-background uppercase"
              {...register("coupon_code")}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="checkout-notes">Order Note (Optional)</Label>
            <Textarea
              id="checkout-notes"
              rows={2}
              placeholder="Call before delivery..."
              className="min-h-11 rounded-xl bg-background"
              {...register("notes")}
            />
          </div>
        </div>

        <div className="flex justify-end border-t border-border/60 pt-5">
          <Button
            type="submit"
            className="min-h-12 gap-2 rounded-xl bg-accent px-7 text-sm font-semibold text-accent-foreground hover:opacity-90"
          >
            <span>Order Now</span>
            <ArrowRight className="size-4" aria-hidden="true" />
          </Button>
        </div>
      </form>
    </section>
  );
}
