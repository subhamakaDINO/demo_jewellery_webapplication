"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, X, Tag, Gift, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { useCartStore } from "@/store/cart";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input, Textarea, Label } from "@/components/ui/input";
import { Reveal, TextReveal } from "@/components/experience/reveal";

const VALID_COUPONS: Record<string, number> = {
  AURELIA10: 0.1,
  WELCOME: 0.05,
  GOLD15: 0.15,
};

export function CartPageClient() {
  const {
    items,
    removeItem,
    updateQuantity,
    subtotal,
    couponCode,
    setCoupon,
  } = useCartStore();

  const [couponInput, setCouponInput] = useState(couponCode ?? "");
  const [giftMessages, setGiftMessages] = useState<Record<string, string>>({});

  useEffect(() => {
    const messages: Record<string, string> = {};
    items.forEach((item) => {
      if (item.giftMessage) messages[item.product.id] = item.giftMessage;
    });
    setGiftMessages(messages);
  }, [items]);

  const baseSubtotal = subtotal();
  const discountRate = couponCode ? VALID_COUPONS[couponCode] ?? 0 : 0;
  const discount = Math.round(baseSubtotal * discountRate);
  const giftWrapTotal = items.reduce(
    (sum, i) => sum + (i.giftWrap ? 2500 * i.quantity : 0),
    0
  );
  const total = baseSubtotal - discount + giftWrapTotal;

  const applyCoupon = () => {
    const code = couponInput.toUpperCase().trim();
    if (VALID_COUPONS[code]) {
      setCoupon(code);
      toast.success(`Coupon "${code}" applied`);
    } else {
      setCoupon(null);
      toast.error("Invalid coupon code");
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-5">
        <Reveal>
          <TextReveal
            text="Your bag awaits"
            as="h1"
            className="font-canela text-4xl md:text-5xl text-champagne mb-4"
          />
          <p className="text-soft-grey mb-8 max-w-md">
            Discover pieces crafted for forever. Your selections will appear
            here.
          </p>
          <Button asChild size="lg">
            <Link href="/collections">
              Explore Collections
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </Reveal>
      </div>
    );
  }

  return (
    <div className="grid gap-16 lg:grid-cols-[1fr_400px]">
      <div className="space-y-10">
        {items.map((item, i) => (
          <Reveal key={item.product.id} delay={i * 0.05}>
            <article className="flex gap-6 border-b border-white/5 pb-10">
              <Link
                href={`/products/${item.product.slug}`}
                className="relative h-36 w-28 shrink-0 overflow-hidden bg-charcoal"
              >
                <Image
                  src={item.product.images[0]}
                  alt={item.product.name}
                  fill
                  className="object-cover"
                  sizes="112px"
                />
              </Link>

              <div className="flex-1 min-w-0">
                <div className="flex justify-between gap-4">
                  <div>
                    <p className="text-[10px] tracking-[0.25em] uppercase text-gold mb-1">
                      {item.product.collection} · {item.product.purity}
                    </p>
                    <Link
                      href={`/products/${item.product.slug}`}
                      className="font-display text-lg text-champagne hover:text-gold transition-colors"
                    >
                      {item.product.name}
                    </Link>
                    {item.engraving && (
                      <p className="mt-1 text-xs text-soft-grey">
                        Engraving: &ldquo;{item.engraving}&rdquo;
                      </p>
                    )}
                    {item.giftWrap && (
                      <p className="mt-1 text-xs text-gold/80 flex items-center gap-1">
                        <Gift className="h-3 w-3" /> Gift wrapped
                      </p>
                    )}
                  </div>
                  <button
                    onClick={() => removeItem(item.product.id)}
                    className="text-soft-grey hover:text-gold shrink-0"
                    aria-label="Remove item"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <p className="mt-2 text-sm text-champagne">
                  {formatPrice(item.product.price)}
                </p>

                <div className="mt-4 flex items-center gap-4">
                  <div className="flex items-center border border-white/10">
                    <button
                      onClick={() =>
                        updateQuantity(item.product.id, item.quantity - 1)
                      }
                      className="p-2 text-soft-grey hover:text-gold"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="px-4 text-sm tabular-nums">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() =>
                        updateQuantity(item.product.id, item.quantity + 1)
                      }
                      className="p-2 text-soft-grey hover:text-gold"
                      aria-label="Increase quantity"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <span className="text-sm text-soft-grey">
                    {formatPrice(item.product.price * item.quantity)}
                  </span>
                </div>

                {item.giftWrap && (
                  <div className="mt-4">
                    <Label>Gift Message</Label>
                    <Textarea
                      placeholder="Add a personal note..."
                      value={giftMessages[item.product.id] ?? ""}
                      onChange={(e) =>
                        setGiftMessages((prev) => ({
                          ...prev,
                          [item.product.id]: e.target.value,
                        }))
                      }
                      className="mt-1 min-h-[80px]"
                    />
                  </div>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <aside className="lg:sticky lg:top-32 lg:self-start">
        <Reveal>
          <div className="border border-white/5 bg-charcoal/40 p-8">
            <h2 className="font-display text-xl text-champagne mb-6">
              Order Summary
            </h2>

            <div className="mb-6">
              <Label>Promo Code</Label>
              <div className="mt-2 flex gap-2">
                <Input
                  placeholder="Enter code"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  className="flex-1"
                />
                <Button variant="outline" size="sm" onClick={applyCoupon}>
                  <Tag className="h-3.5 w-3.5" />
                  Apply
                </Button>
              </div>
              {couponCode && (
                <p className="mt-2 text-xs text-gold">
                  {couponCode} applied —{" "}
                  {Math.round((VALID_COUPONS[couponCode] ?? 0) * 100)}% off
                </p>
              )}
            </div>

            <dl className="space-y-3 text-sm border-t border-white/5 pt-6">
              <div className="flex justify-between">
                <dt className="text-soft-grey">Subtotal</dt>
                <dd className="text-champagne">{formatPrice(baseSubtotal)}</dd>
              </div>
              {discount > 0 && (
                <div className="flex justify-between">
                  <dt className="text-soft-grey">Discount</dt>
                  <dd className="text-gold">−{formatPrice(discount)}</dd>
                </div>
              )}
              {giftWrapTotal > 0 && (
                <div className="flex justify-between">
                  <dt className="text-soft-grey">Gift Wrap</dt>
                  <dd className="text-champagne">{formatPrice(giftWrapTotal)}</dd>
                </div>
              )}
              <div className="flex justify-between">
                <dt className="text-soft-grey">Shipping</dt>
                <dd className="text-champagne">Complimentary</dd>
              </div>
              <div className="flex justify-between border-t border-white/5 pt-4 text-base">
                <dt className="text-champagne font-display">Total</dt>
                <dd className="text-champagne font-display">
                  {formatPrice(total)}
                </dd>
              </div>
            </dl>

            <Button asChild className="w-full mt-8" size="lg">
              <Link href="/checkout">
                Secure Checkout
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>

            <p className="mt-4 text-center text-[10px] tracking-wider text-soft-grey/70">
              Insured delivery · 14-day returns on unworn pieces
            </p>
          </div>
        </Reveal>
      </aside>
    </div>
  );
}
