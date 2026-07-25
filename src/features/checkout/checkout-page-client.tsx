"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ChevronLeft,
  ChevronRight,
  CreditCard,
  Smartphone,
  Check,
} from "lucide-react";
import { toast } from "sonner";
import { checkoutSchema, type CheckoutInput } from "@/lib/validations";
import { useCartStore } from "@/store/cart";
import { formatPrice, cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input, Textarea, Label } from "@/components/ui/input";
import { Reveal, TextReveal } from "@/components/experience/reveal";

const STEPS = ["Details", "Payment", "Review"] as const;

const PAYMENT_METHODS = [
  {
    value: "stripe" as const,
    label: "Credit / Debit Card",
    description: "Visa, Mastercard, Amex via Stripe",
    icon: CreditCard,
  },
  {
    value: "razorpay" as const,
    label: "Razorpay",
    description: "UPI, Net Banking, Wallets",
    icon: Smartphone,
  },
  {
    value: "apple_pay" as const,
    label: "Apple Pay",
    description: "Fast checkout with Apple Pay",
    icon: Smartphone,
  },
  {
    value: "google_pay" as const,
    label: "Google Pay",
    description: "Fast checkout with Google Pay",
    icon: Smartphone,
  },
];

export function CheckoutPageClient() {
  const router = useRouter();
  const { items, subtotal, clearCart } = useCartStore();
  const [step, setStep] = useState(0);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    trigger,
    formState: { errors },
  } = useForm<CheckoutInput>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      billingSame: true,
      giftWrap: false,
      paymentMethod: "stripe",
      shipping: { country: "India" },
    },
  });

  const paymentMethod = watch("paymentMethod");
  const billingSame = watch("billingSame");
  const total = subtotal();

  if (items.length === 0) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center text-center">
        <p className="font-canela text-2xl text-champagne mb-4">
          Your bag is empty
        </p>
        <Button asChild>
          <Link href="/collections">Continue Shopping</Link>
        </Button>
      </div>
    );
  }

  const nextStep = async () => {
    if (step === 0) {
      const valid = await trigger(["email", "phone", "shipping"]);
      if (!valid) return;
    }
    if (step === 1) {
      const valid = await trigger(["paymentMethod"]);
      if (!valid) return;
    }
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
  };

  const prevStep = () => setStep((s) => Math.max(s - 1, 0));

  const onSubmit = (data: CheckoutInput) => {
    toast.success("Order placed successfully", {
      description: `Confirmation sent to ${data.email}`,
    });
    clearCart();
    router.push("/");
  };

  return (
    <div>
      {/* Step indicator */}
      <div className="mb-12 flex items-center justify-center gap-2 md:gap-4">
        {STEPS.map((label, i) => (
          <div key={label} className="flex items-center gap-2 md:gap-4">
            <div
              className={cn(
                "flex h-8 w-8 items-center justify-center text-xs border transition-colors",
                i <= step
                  ? "border-gold bg-gold/10 text-gold"
                  : "border-white/10 text-soft-grey"
              )}
            >
              {i < step ? <Check className="h-3.5 w-3.5" /> : i + 1}
            </div>
            <span
              className={cn(
                "hidden sm:block text-xs tracking-[0.2em] uppercase",
                i <= step ? "text-champagne" : "text-soft-grey"
              )}
            >
              {label}
            </span>
            {i < STEPS.length - 1 && (
              <div
                className={cn(
                  "h-px w-8 md:w-16",
                  i < step ? "bg-gold" : "bg-white/10"
                )}
              />
            )}
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="grid gap-16 lg:grid-cols-[1fr_380px]">
          <div>
            {step === 0 && (
              <Reveal className="space-y-8">
                <div>
                  <h2 className="font-display text-xl text-champagne mb-6">
                    Contact Information
                  </h2>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" type="email" {...register("email")} />
                      {errors.email && (
                        <p className="mt-1 text-xs text-red-400">
                          {errors.email.message}
                        </p>
                      )}
                    </div>
                    <div className="sm:col-span-2">
                      <Label htmlFor="phone">Phone</Label>
                      <Input id="phone" type="tel" {...register("phone")} />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-red-400">
                          {errors.phone.message}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                <div>
                  <h2 className="font-display text-xl text-champagne mb-6">
                    Shipping Address
                  </h2>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <Label htmlFor="fullName">Full Name</Label>
                      <Input
                        id="fullName"
                        {...register("shipping.fullName")}
                      />
                      {errors.shipping?.fullName && (
                        <p className="mt-1 text-xs text-red-400">
                          {errors.shipping.fullName.message}
                        </p>
                      )}
                    </div>
                    <div className="sm:col-span-2">
                      <Label htmlFor="line1">Address Line 1</Label>
                      <Input id="line1" {...register("shipping.line1")} />
                      {errors.shipping?.line1 && (
                        <p className="mt-1 text-xs text-red-400">
                          {errors.shipping.line1.message}
                        </p>
                      )}
                    </div>
                    <div className="sm:col-span-2">
                      <Label htmlFor="line2">Address Line 2 (Optional)</Label>
                      <Input id="line2" {...register("shipping.line2")} />
                    </div>
                    <div>
                      <Label htmlFor="city">City</Label>
                      <Input id="city" {...register("shipping.city")} />
                      {errors.shipping?.city && (
                        <p className="mt-1 text-xs text-red-400">
                          {errors.shipping.city.message}
                        </p>
                      )}
                    </div>
                    <div>
                      <Label htmlFor="state">State</Label>
                      <Input id="state" {...register("shipping.state")} />
                      {errors.shipping?.state && (
                        <p className="mt-1 text-xs text-red-400">
                          {errors.shipping.state.message}
                        </p>
                      )}
                    </div>
                    <div>
                      <Label htmlFor="postalCode">Postal Code</Label>
                      <Input
                        id="postalCode"
                        {...register("shipping.postalCode")}
                      />
                      {errors.shipping?.postalCode && (
                        <p className="mt-1 text-xs text-red-400">
                          {errors.shipping.postalCode.message}
                        </p>
                      )}
                    </div>
                    <div>
                      <Label htmlFor="country">Country</Label>
                      <Input id="country" {...register("shipping.country")} />
                      {errors.shipping?.country && (
                        <p className="mt-1 text-xs text-red-400">
                          {errors.shipping.country.message}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={billingSame}
                    onChange={(e) => setValue("billingSame", e.target.checked)}
                    className="accent-gold"
                  />
                  <span className="text-sm text-soft-grey">
                    Billing address same as shipping
                  </span>
                </label>

                <div className="border-t border-white/5 pt-8">
                  <label className="flex items-center gap-3 cursor-pointer mb-4">
                    <input
                      type="checkbox"
                      {...register("giftWrap")}
                      className="accent-gold"
                    />
                    <span className="text-sm text-champagne">
                      Add signature gift wrap (+ ₹2,500)
                    </span>
                  </label>
                  <Label>Gift Message (Optional)</Label>
                  <Textarea
                    {...register("giftMessage")}
                    placeholder="Your personal message..."
                    className="mt-2"
                  />
                </div>
              </Reveal>
            )}

            {step === 1 && (
              <Reveal>
                <h2 className="font-display text-xl text-champagne mb-6">
                  Payment Method
                </h2>
                <div className="space-y-3">
                  {PAYMENT_METHODS.map((method) => (
                    <label
                      key={method.value}
                      className={cn(
                        "flex items-center gap-4 border p-5 cursor-pointer transition-colors",
                        paymentMethod === method.value
                          ? "border-gold bg-gold/5"
                          : "border-white/10 hover:border-gold/30"
                      )}
                    >
                      <input
                        type="radio"
                        value={method.value}
                        {...register("paymentMethod")}
                        className="accent-gold"
                      />
                      <method.icon className="h-5 w-5 text-gold shrink-0" />
                      <div>
                        <p className="text-sm text-champagne">{method.label}</p>
                        <p className="text-xs text-soft-grey">
                          {method.description}
                        </p>
                      </div>
                    </label>
                  ))}
                </div>
                <p className="mt-6 text-xs text-soft-grey/70">
                  Payment processing is scaffolded. Connect Stripe, Razorpay, or
                  wallet providers to enable live transactions.
                </p>
              </Reveal>
            )}

            {step === 2 && (
              <Reveal className="space-y-6">
                <h2 className="font-display text-xl text-champagne mb-6">
                  Review Your Order
                </h2>
                <ul className="space-y-4">
                  {items.map((item) => (
                    <li
                      key={item.product.id}
                      className="flex gap-4 border-b border-white/5 pb-4"
                    >
                      <div className="relative h-16 w-14 shrink-0 bg-charcoal overflow-hidden">
                        <Image
                          src={item.product.images[0]}
                          alt={item.product.name}
                          fill
                          className="object-cover"
                          sizes="56px"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-champagne truncate">
                          {item.product.name}
                        </p>
                        <p className="text-xs text-soft-grey">
                          Qty {item.quantity}
                          {item.engraving && ` · Engraved`}
                          {item.giftWrap && ` · Gift wrapped`}
                        </p>
                      </div>
                      <p className="text-sm text-champagne shrink-0">
                        {formatPrice(item.product.price * item.quantity)}
                      </p>
                    </li>
                  ))}
                </ul>
                <div className="text-sm text-soft-grey space-y-2 pt-4">
                  <p>
                    <span className="text-gold">Email:</span> {watch("email")}
                  </p>
                  <p>
                    <span className="text-gold">Phone:</span> {watch("phone")}
                  </p>
                  <p>
                    <span className="text-gold">Ship to:</span>{" "}
                    {watch("shipping.fullName")}, {watch("shipping.line1")},{" "}
                    {watch("shipping.city")}
                  </p>
                  <p>
                    <span className="text-gold">Payment:</span>{" "}
                    {
                      PAYMENT_METHODS.find((m) => m.value === paymentMethod)
                        ?.label
                    }
                  </p>
                </div>
              </Reveal>
            )}

            <div className="mt-10 flex gap-4">
              {step > 0 && (
                <Button type="button" variant="outline" onClick={prevStep}>
                  <ChevronLeft className="h-4 w-4" />
                  Back
                </Button>
              )}
              {step < STEPS.length - 1 ? (
                <Button type="button" onClick={nextStep} className="flex-1">
                  Continue
                  <ChevronRight className="h-4 w-4" />
                </Button>
              ) : (
                <Button type="submit" className="flex-1" size="lg">
                  Place Order · {formatPrice(total)}
                </Button>
              )}
            </div>
          </div>

          <aside className="lg:sticky lg:top-32 lg:self-start">
            <Reveal>
              <div className="border border-white/5 bg-charcoal/40 p-6">
                <h3 className="font-display text-lg text-champagne mb-4">
                  Order Summary
                </h3>
                <ul className="space-y-3 mb-6 max-h-48 overflow-y-auto scrollbar-thin">
                  {items.map((item) => (
                    <li
                      key={item.product.id}
                      className="flex justify-between text-sm gap-4"
                    >
                      <span className="text-soft-grey truncate">
                        {item.product.name} × {item.quantity}
                      </span>
                      <span className="text-champagne shrink-0">
                        {formatPrice(item.product.price * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>
                <dl className="space-y-2 text-sm border-t border-white/5 pt-4">
                  <div className="flex justify-between">
                    <dt className="text-soft-grey">Subtotal</dt>
                    <dd className="text-champagne">{formatPrice(total)}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-soft-grey">Shipping</dt>
                    <dd className="text-champagne">Complimentary</dd>
                  </div>
                  <div className="flex justify-between border-t border-white/5 pt-3 text-base">
                    <dt className="font-display text-champagne">Total</dt>
                    <dd className="font-display text-champagne">
                      {formatPrice(total)}
                    </dd>
                  </div>
                </dl>
              </div>
            </Reveal>
          </aside>
        </div>
      </form>
    </div>
  );
}

export function CheckoutPageHeader() {
  return (
    <header className="mb-12 md:mb-16">
      <Reveal>
        <p className="text-[11px] tracking-[0.35em] uppercase text-gold mb-4">
          Secure Checkout
        </p>
      </Reveal>
      <TextReveal
        text="Complete Your Order"
        as="h1"
        className="font-canela text-4xl md:text-5xl text-champagne"
      />
    </header>
  );
}
